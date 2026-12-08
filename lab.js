'use strict';
const items = window.CAPTIONJEV_EXAMPLES;
const get = id => document.getElementById(id);
const el = (tag, text, cls) => {
  const out = document.createElement(tag);
  if (text !== undefined) out.textContent = text;
  if (cls) out.className = cls;
  return out;
};
const link = (name, url) => {
  const a = el('a', name, 'ext');
  a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
  return a;
};
const letter = index => String.fromCharCode(65 + index);
const probability = value => {
  if (value === 0 || value === 1) return (value * 100).toFixed(0) + '%';
  if (value < .000001) return (value * 100).toExponential(2) + '%';
  return (value * 100).toFixed(value < .0001 || value > .9999 ? 6 : 2) + '%';
};
const featured = items.find(x => x.key === 'heldout_speaker_count_multiaudio_strict_800');
let active, featuredPlayer;
const tracks = [];
function stopFeatured() {
  if (featuredPlayer) {
    featuredPlayer.onended = null;
    featuredPlayer.onerror = null;
    featuredPlayer.pause();
    featuredPlayer = null;
  }
  for (const track of tracks) track.classList.remove('live');
  get('playFeatured').textContent = '▷ 连续试听';
}
function playNext(index) {
  stopFeatured();
  if (index >= featured.audio.length) return;
  for (const a of document.querySelectorAll('article audio')) a.pause();
  const player = new Audio(featured.audio[index].src);
  featuredPlayer = player;
  player.onended = () => playNext(index + 1);
  const fail = () => { stopFeatured(); get('playStatus').textContent = '播放失败，请打开题目后逐段试听。'; };
  player.onerror = fail;
  tracks[index].classList.add('live');
  get('playFeatured').textContent = '■ 停止试听';
  get('playStatus').textContent = '正在播放第 ' + (index + 1) + ' 段';
  player.play().catch(() => { if (featuredPlayer === player) fail(); });
}
function renderMenu() {
  const menu = get('menu'); menu.replaceChildren();
  const group = get('suite').value;
  for (const row of items.filter(x => !group || x.group === group)) {
    const b = el('button',row.title);
    b.type = 'button'; b.setAttribute('aria-pressed',String(active === row));
    b.onclick = () => { select(row); if (matchMedia('(max-width:780px)').matches) get('detail').scrollIntoView({block:'start'}); };
    menu.append(b);
  }
}
function select(row) {
  if (!row) return;
  active = row;
  stopFeatured(); renderMenu();
  history.replaceState(null,'','#sample='+encodeURIComponent(row.key));
  get('kind').textContent = row.group;
  get('length').textContent = row.seconds.toFixed(2) + ' s';
  get('title').textContent = row.title;
  const plain = row.prompt.split(/^\s*A[.．、]\s/m)[0].replace(/<audio>/g,'').replace(/^.*音频片段\d+：\s*$/gm,'').replace(/^\s*(选项|Options)[:：]\s*$/gm,'').trim();
  get('question').textContent = plain;
  get('prompt').textContent = row.prompt;
  get('exact').open = false;
  const clips = get('clips'); clips.replaceChildren();
  for (const [i, clip] of row.audio.entries()) {
    const box = el('div', undefined, 'clip');
    const name = clip.label || (row.audio.length > 1 ? '第 '+(i+1)+' 段' : '当前录音');
    const audio = el('audio'); audio.controls = true; audio.preload = 'none'; audio.src = clip.src;
    audio.setAttribute('aria-label',name+' · '+row.title);
    audio.onplay = () => { stopFeatured(); for (const other of clips.querySelectorAll('audio')) if (audio !== other) other.pause(); };
    box.append(el('label',name),audio); clips.append(box);
  }
  if (row.source.embed) {
    const iframe = el('iframe'); iframe.loading = 'lazy'; iframe.referrerPolicy='strict-origin-when-cross-origin';
    iframe.src = row.source.embed; iframe.title = '原视频选段 · 前 11 秒';
    iframe.allowFullscreen = true; clips.append(iframe,link('在原平台试听前 11 秒',row.source.terms));
  }
  if (row.source.viewer) {
    const button=el('button','载入作者提供的原音','listenExternal');
    const state=el('span','','credit'); state.setAttribute('role','status');
    clips.append(button,state,link('打开作者数据页的同一道题',row.source.viewer));
    button.onclick=async () => {
      button.disabled=true; state.textContent='正在从数据集读取此题音频…';
      try {
        const view=new URL(row.source.viewer);
        const [repo,location]=view.pathname.split('/viewer/');
        const [config,split]=location.split('/');
        const offset=Number(view.searchParams.get('row'));
        if (view.hostname!=='huggingface.co' || !Number.isInteger(offset)) throw Error('source');
        const api=new URL('https://datasets-server.huggingface.co/rows');
        api.search=new URLSearchParams({dataset:repo.replace('/datasets/',''),config,split,offset,length:1}).toString();
        const response=await fetch(api,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(15000)});
        if(!response.ok) throw Error('response');
        const json=await response.json(), result=json.rows[0];
        if(result.row_idx!==offset) throw Error('row');
        if (row.source.expectedId) {
          const meta=JSON.parse(result.row.other_attributes);
          if(meta.id!==row.source.expectedId) throw Error('Unexpected sample');
        }
        const field=result.row[row.source.audioField || 'audio'];
        const url=Array.isArray(field)?field[0]?.src:field?.src;
        if(!url || new URL(url).protocol!=='https:') throw Error('audio');
        const audio=el('audio'); audio.controls=true; audio.preload='metadata'; audio.src=url;
        audio.setAttribute('aria-label',row.title+' 官方音频'); audio.style.width='100%';
        audio.onplay=stopFeatured;
        button.replaceWith(audio); state.textContent='';
        audio.onerror=()=>{state.textContent='此处无法播放，可打开下方作者页面试听。';};
      } catch {
        state.textContent='当前网络无法载入原音，可打开下方作者页面试听。'; button.disabled=false;
      }
    };
  }
  const scores = get('scores'); scores.replaceChildren();
  for (const [i, option] of row.options.entries()) {
    const c = letter(i), best = c === row.answer, gold = row.gold.includes(c);
    const line = el('div',undefined,'scoreline');
    const words = el('span'); words.append(el('span',c,'letter'),document.createTextNode(option));
    if (gold || best) words.append(el('span',[best && '模型首选',gold && '参考答案'].filter(Boolean).join(' · '),'badge'));
    line.append(words,el('span',probability(row.probs[i]),'num'));
    const meter = el('div',undefined,'barbg'), fill = el('i'); fill.style.width = (100*row.probs[i])+'%'; meter.append(fill);
    const bar = el('div',undefined,best?'score best':'score'); bar.append(line,meter); scores.append(bar);
  }
  const credit = get('credit'); credit.replaceChildren();
  if (row.note) credit.append(el('p',row.note));
  credit.append('来源 ',row.source.url ? link(row.source.source,row.source.url) : row.source.source,' · ',row.source.terms ? link(row.source.license,row.source.terms) : row.source.license);
  if (row.source.clips) credit.append(el('div','录音编号 '+ row.source.clips));
  for (const [name, url] of row.source.more || []) credit.append(' · ',link(name,url));
  credit.append(el('div','题目 ID '+row.id));
}
const suite = get('suite'), groups = [...new Set(items.map(x => x.group))];
for (const group of ['',...groups]) {
  const opt = el('option',group || '全部类别'); opt.value = group; suite.append(opt);
}
suite.onchange = () => select(items.find(x => !suite.value || x.group === suite.value));
get('summary').textContent = groups.length+' 类能力 · '+items.length+' 道可试听示例';
get('featuredTime').textContent = featured.audio.length+' 段 / '+featured.seconds.toFixed(2)+' s';
for (const audio of featured.audio) {
  const track = el('div',undefined,'track');
  for (let i=0;i<audio.peaks.length;i+=2) {
    const line = el('i'); line.style.height = Math.max(3,Math.max(audio.peaks[i],audio.peaks[i+1]||0)*94)+'%'; track.append(line);
  }
  get('waves').append(track); tracks.push(track);
}
get('playFeatured').onclick = () => featuredPlayer ? stopFeatured() : playNext(0);
get('openFeatured').onclick = () => {suite.value=''; select(featured); get('lab').scrollIntoView();};
const key = location.hash.startsWith('#sample=') ? location.hash.slice(8) : '';
select(items.find(x => x.key===key) || featured);
if (key) requestAnimationFrame(() => get('lab').scrollIntoView({behavior:'instant'}));
