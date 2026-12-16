'use strict';

const samples = Object.assign(window.samples,window.avReview.samples);
let view = 'both';
const byId = id => document.getElementById(id);
const audio = byId('audio');
const video = byId('video');
const player = byId('player');
let showPicture = true;
let framePending = false;
const seek = byId('seek');
const groups = [
  ['视听联合描述', ['V3','V2','V1']],
  ['OmniCapBench · 盲听', ['O4', 'O3']],
  ['LongCapBench', ['L1', 'L2']],
  ['官方标签错配', ['O1', 'O2']]
];
let key, sample, selected, playingFrame;
let entries = [];
const node = (tag, text, className) => {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  if (className) el.className = className;
  return el;
};
const time = value => value.toFixed(3).replace(/0$/, '');
const rangeText = (a, b) => time(a) + ' – ' + time(b) + ' s';

for (const [name, ids] of groups) {
  byId('menu').append(node('h3', name));
  const group = node('optgroup');
  group.label = name;
  for (const id of ids) {
    const item = samples[id];
    const button = node('button', undefined, 'sample');
    button.append(node('b', id), node('strong', item.title), node('small', item.duration.toFixed(2) + ' s'));
    button.dataset.id = id;
    button.onclick = () => { location.hash = id; };
    byId('menu').append(button);
    group.append(new Option(id + ' · ' + item.title + ' · ' + item.duration.toFixed(2) + ' s', id));
  }
  byId('choose').append(group);
}
byId('choose').onchange = event => { location.hash = event.target.value; };

function reference(event, index) {
  const original = event.original;
  const fields = original ? original.attributes : event.content;
  const [start, end] = event.window_seconds || event.time_range;
  const type = original ? fields.type : event.type;
  const kind = {dialogue:'对白', sfx:'音效', music:'音乐', speech:'语音', sound_event:'声音'}[type] || type;
  const id = original ? '原数组 #' + event.index_0based : event.event_id;
  const attributes = original ? {'原轨时间':rangeText(original.start, original.end), ...fields} : fields;
  return {
    start, end, kind:kind + ' · ' + id, text:sample.notes[index],
    transcript:fields.line || fields['文字转写'] || fields.description,
    attributes, clipped:original && (original.start < 600 || original.end > 620)
  };
}

function makeEntry(row, column, level) {
  const {start, end, kind, text, transcript, attributes} = row;
  const article = node('article', undefined, 'event');
  const heading = node('div', undefined, 'eventHead');
  const stamp = node('button', rangeText(start, end), 'stamp');
  const description = '播放' + kind + ' ' + stamp.textContent;
  stamp.setAttribute('aria-label', description);
  heading.append(stamp, node('span', kind));
  if (row.medium) heading.insertBefore(node('span',row.medium==='sound'?'声音':'画面','medium '+row.medium),heading.lastChild);
  article.append(heading, node('p', text));
  if (transcript) article.append(node('p', transcript, 'transcript'));
  if (attributes) {
    const details = node('details');
    const summary = row.clipped ? '全部属性 · 原事件跨越切点' : '原文与全部属性';
    const fields = node('dl');
    for (const [name, value] of Object.entries(attributes)) {
      const pair = node('div');
      pair.append(node('dt', name), node('dd', value));
      fields.append(pair);
    }
    details.append(node('summary', summary), fields);
    article.append(details);
  }
  byId(column+'List').append(article);
  const bar = node('button');
  bar.classList.toggle('sonic',row.medium==='sound');
  bar.title = description + ' · ' + text;
  bar.setAttribute('aria-label', description);
  bar.style.left = start / sample.duration * 100 + '%';
  bar.style.width = (Math.min(end, sample.duration) - start) / sample.duration * 100 + '%';
  byId(column+'Track').append(bar);
  stamp.onclick = bar.onclick = () => playInterval(start, end, stamp);
  return {start, end, article, bar, level, column};
}

function renderRows(column, rows) {
  const list = byId(column+'List');
  list.replaceChildren();
  byId(column+'Track').replaceChildren();
  byId(column+'Count').textContent = rows.length + ' 条';
  const ends = [];
  const rendered = rows.map(row => {
    let level = ends.findIndex(end => row.start >= end);
    if (level === -1) level = ends.length;
    ends[level] = row.end;
    return makeEntry(row, column, level);
  });
  for (const entry of rendered) {
    entry.bar.style.top = 100 * entry.level / ends.length + '%';
    entry.bar.style.height = 100 / ends.length + '%';
  }
  entries.push(...rendered);
  list.scrollTop = 0;
}

function drawWave() {
  if (!sample) return;
  const canvas = byId('wave');
  const width = canvas.clientWidth, height = canvas.clientHeight;
  const pixel = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * pixel);
  canvas.height = Math.round(height * pixel);
  const ctx = canvas.getContext('2d');
  ctx.scale(pixel, pixel);
  const bars = Math.max(1, Math.floor(width / 3));
  const step = width / bars;
  ctx.fillStyle = '#9eb9c9';
  for (let i = 0; i < bars; i++) {
    const from = Math.floor(i * sample.peaks.length / bars);
    const to = Math.max(from+1, Math.floor((i+1) * sample.peaks.length / bars));
    const size = Math.max(2, Math.max(...sample.peaks.slice(from, to)) / 100 * (height-6));
    ctx.fillRect(i*step, (height-size)/2, Math.max(1, step-1.1), size);
  }
  const ticks = byId('ticks');
  ticks.replaceChildren();
  const spacing = [1,2,3,4,5,10,15,20,30,45,60].find(n => n * width / sample.duration >= 65) || 60;
  function tick(t, label) {
    const mark = node('span', label);
    mark.style.left = t / sample.duration * 100 + '%';
    ticks.append(mark);
  }
  for (let t = 0; t < sample.duration; t += spacing) {
    if (!t || (sample.duration - t) * width / sample.duration >= 64) tick(t, t + 's');
  }
  tick(sample.duration, sample.duration.toFixed(2) + 's');
}

function highlight(position, forceFollow = false) {
  const ratio = Math.max(0, Math.min(1, position / sample.duration));
  byId('now').textContent = position.toFixed(2);
  byId('cursor').style.left = ratio*100 + '%';
  seek.value = position;
  const targets = {};
  for (const entry of entries) {
    const active = entry.start <= position && position < entry.end && position < sample.duration;
    const changed = entry.article.classList.contains('active') !== active;
    if (changed) {
      entry.article.classList.toggle('active', active);
      entry.bar.classList.toggle('on', active);
    }
    if (active && (changed || forceFollow)) {
      const target = targets[entry.column];
      const chosen = selected && entry.article.contains(selected.origin);
      if (!target || chosen || (!target.chosen && entry.end - entry.start < target.duration)) {
        targets[entry.column] = {article:entry.article, duration:entry.end - entry.start, chosen};
      }
    }
  }
  if (!byId('follow').checked) return;
  for (const {article:target} of Object.values(targets)) {
    const parent = target.parentElement;
    const box = parent.getBoundingClientRect(), rect = target.getBoundingClientRect();
    if (rect.top < box.top || rect.bottom > box.bottom) {
      parent.scrollTop += rect.top - box.top - 8;
    }
  }
}

function changeSelection(interval) {
  selected = interval;
  const mark = byId('selection');
  mark.hidden = byId('clear').hidden = !interval;
  if (interval) {
    mark.style.left = interval.start / sample.duration * 100 + '%';
    mark.style.width = (interval.end - interval.start) / sample.duration * 100 + '%';
  }
  for (const clip of byId('clips').children) clip.classList.toggle('on', interval?.origin === clip);
  byId('notice').textContent = interval ? '选段 ' + rangeText(interval.start, interval.end) : '';
}

function positionAt(seconds) {
  invalidateStart();
  audio.currentTime = Math.min(Math.max(seconds, 0), sample.duration);
  highlight(audio.currentTime, true);
  syncPicture(true);
}

// Keep the WAV used for the annotations as the only audible clock.
function syncPicture(force = false) {
  if (byId('picture').hidden || !video.readyState || video.error) return;
  const position = Math.min(audio.currentTime, video.duration);
  const drift = Math.abs(video.currentTime - position);
  if ((force && drift > 0.045) || (!video.seeking && drift > 0.12)) video.currentTime = position;
  if (positioning || audio.paused || audio.ended || audio.readyState < 3 || position >= video.duration) {
    video.pause();
    return;
  }
  if (video.paused && !framePending) {
    framePending = true;
    video.play().catch(error => {
      if (error.name !== 'AbortError') byId('videoStatus').textContent = '可通过“原视频”单独查看画面';
    }).finally(() => { framePending = false; });
  }
}

function setPictureVisibility() {
  const visible = Boolean(sample.ref.video_path && showPicture);
  player.classList.toggle('withVideo', visible);
  byId('picture').hidden = !visible;
  byId('showVideo').textContent = visible ? '隐藏画面' : '显示画面';
  byId('showVideo').setAttribute('aria-pressed', String(visible));
  if (visible) syncPicture(true);
  else video.pause();
}

function loadPicture() {
  video.pause();
  if (sample.poster) video.poster = sample.poster;
  else video.removeAttribute('poster');
  video.removeAttribute('src');
  video.load();
  player.classList.remove('large');
  byId('expand').textContent = '放大';
  byId('expand').setAttribute('aria-label', '放大画面');
  const path = sample.ref.video_path;
  byId('videoTools').hidden = byId('original').hidden = !path;
  byId('videoStatus').textContent = '';
  if (path) {
    const filename = path.split('/').pop();
    byId('original').href = './video/' + filename;
    byId('videoStatus').textContent = '正在载入原视频…';
    video.muted = true;
    video.src = byId('original').href;
    video.defaultPlaybackRate = video.playbackRate = Number(byId('speed').value);
    video.setAttribute('aria-label', key + ' ' + sample.title + ' · 原视频画面');
  }
  setPictureVisibility();
}

video.onloadeddata = () => {
  byId('videoStatus').textContent = '';
  syncPicture(true);
};
video.onerror = () => {
  if (video.hasAttribute('src')) byId('videoStatus').textContent = '画面载入失败，可点“原视频”查看或继续听音频。';
};
byId('showVideo').onclick = () => {
  showPicture = !showPicture;
  setPictureVisibility();
};
byId('videoPlay').onclick = toggle;
byId('expand').onclick = event => {
  const large = player.classList.toggle('large');
  event.currentTarget.textContent = large ? '还原' : '放大';
  event.currentTarget.setAttribute('aria-label', large ? '还原画面' : '放大画面');
};

let playRevision=0;
let positioning=false;
function invalidateStart(){
  playRevision++;
  positioning=false;
}
function cue(el,signal){
  if((el.readyState>=3&&!el.seeking)||el.error)return Promise.resolve();
  return new Promise(resolve=>{
    const ready=()=>{
      if(!signal.aborted && !el.error && (el.seeking||el.readyState<3))return;
      resolve();
    };
    for(const evt of ['seeked','canplay','error'])el.addEventListener(evt,ready,{signal});
    signal.addEventListener('abort',ready,{once:true});
    ready();
  });
}
async function play(){
  const request=++playRevision;
  const useVideo=!byId('picture').hidden && !video.error;
  if(useVideo&&audio.paused){
    // Decode the requested frame before starting either clock. Fall back
    // to the audio-only player if the picture cannot be fetched promptly.
    positioning=true;
    if(video.readyState && !video.seeking && Math.abs(video.currentTime-audio.currentTime)>0.05)
      video.currentTime=Math.min(audio.currentTime,video.duration);
    const ctl=new AbortController();
    const limit=setTimeout(()=>ctl.abort(),1500);
    try {
      await Promise.all([cue(video,ctl.signal),cue(audio,ctl.signal)]);
    }finally{clearTimeout(limit);ctl.abort()}
    if(request!==playRevision)return;
    positioning=false;
  }
  try{
    if(useVideo&&video.readyState>=2&&!byId('picture').hidden)video.play().catch(()=>{});
    await audio.play();
  }catch(error){
    if(request===playRevision && error.name!=='AbortError'){
      video.pause();byId('notice').textContent='播放未能开始，请重新点击播放或下载音频。';
    }
  }
}
function playInterval(start, end, origin) {
  audio.pause();video.pause();
  changeSelection({start, end:Math.min(end, sample.duration), origin});
  positionAt(start);
  play();
}

function repeatEnabled() {
  return byId('repeat').getAttribute('aria-pressed') === 'true';
}

function updateTime() {
  if (!audio.paused && selected && audio.currentTime >= selected.end) {
    if (repeatEnabled()) {
      positionAt(selected.start);
    } else {
      audio.pause();
      audio.currentTime = selected.end;
    }
  }
  highlight(audio.currentTime);
  syncPicture();
}

function animate() {
  updateTime();
  if (!audio.paused) playingFrame = requestAnimationFrame(animate);
}

function toggle() {
  if(positioning){invalidateStart();return;}
  if (!audio.paused) return audio.pause();
  if (selected && (audio.currentTime >= selected.end - 0.001 || audio.currentTime < selected.start)) {
    positionAt(selected.start);
  } else if (audio.ended) {
    positionAt(0);
  }
  play();
}

audio.onplay = () => {
  byId('toggle').classList.add('playing');
  byId('toggle').setAttribute('aria-label', '暂停');
  cancelAnimationFrame(playingFrame);
  animate();
};
audio.onpause = () => {
  video.pause();
  cancelAnimationFrame(playingFrame);
  byId('toggle').classList.remove('playing');
  byId('toggle').setAttribute('aria-label', '播放');
};
audio.ontimeupdate = updateTime;
audio.onplaying = () => syncPicture();
audio.onwaiting = () => video.pause();
audio.onseeked = () => syncPicture();
audio.onratechange = () => { video.playbackRate = audio.playbackRate; };
audio.onended = () => {
  if (repeatEnabled()) {
    positionAt(selected?.start || 0);
    play();
  }
};
audio.onerror = () => { byId('notice').textContent = '音频加载失败，请检查网络或尝试下载音频。'; };
byId('toggle').onclick = toggle;
byId('reset').onclick = () => { changeSelection(null); positionAt(0); play(); };
byId('clear').onclick = () => { changeSelection(null); };
byId('speed').onchange = event => {
  audio.defaultPlaybackRate = audio.playbackRate = Number(event.target.value);
};
byId('repeat').onclick = event => event.currentTarget.setAttribute('aria-pressed', String(!repeatEnabled()));
byId('follow').onchange = () => highlight(audio.currentTime, true);
seek.oninput = () => { changeSelection(null); positionAt(Number(seek.value)); };
document.addEventListener('keydown', event => {
  if (event.code !== 'Space' || event.repeat || byId('dialog').open) return;
  if (event.target.closest('input,select,button,summary,a,textarea')) return;
  event.preventDefault();
  toggle();
});

function showDialog(title, content) {
  byId('modalTitle').textContent = title;
  byId('modalBody').replaceChildren(content);
  byId('dialog').showModal();
  byId('dialog').scrollTop = 0;
}
byId('close').onclick = () => byId('dialog').close();
byId('about').onclick = () => showDialog('数据与说明', byId('method').content.cloneNode(true));
byId('compare').onclick = () => {
  const body = node('div');
  body.append(node('p', sample.focus));
  if (sample.comparison.length) {
    const wrapper = node('div', undefined, 'tableWrap');
    const table = node('table');
    sample.comparison.forEach((fields, index) => {
      const row = node('tr');
      for (const text of fields) row.append(node(index === 0 ? 'th' : 'td', text));
      table.append(row);
    });
    wrapper.append(table);
    body.append(wrapper);
  }
  const notes = {
    O3:'S1 的台词按连续英文字母或数字拆分后，71 个单元顺序一致。参考中的最后一个事件结束于 24.50 秒，超过实际音轨约 0.07 秒。',
    O4:'请留意人声下的刮擦。盲听记录中的低频嗡声来源不明，不能把它的持续时间算作识别到耙子的时间。',
    L1:'旁白与音乐有多条重叠标注。参考事件的下标从 0 开始，跨越切点的台词只核对片段内的部分。',
    L2:'原音乐事件覆盖原轨 569.188 至 645.000 秒。这 20 秒位于音乐内部，只能比较覆盖和属性。',
  };
  body.append(node('p', sample.note || notes[key] || ''));
  const evidence = window.avReview.audit[key];
  const link = (url,title) => {const a=node('a',title); a.href=url; a.target='_blank'; a.rel='noopener';return a};
  if (evidence) {
    body.append(node('h3','源文件复核'),node('p','按完整路径匹配，两个官方清单中的三类标注逐项一致。重新下载的固定版本、当前公开版、站点和本地视频的 SHA-256 相同。官方标签与视频内容的冲突在上游发布文件中已存在。'));
    body.append(node('p',evidence.extra,'proof'));
    const d=node('div',undefined,'evidence');
    d.append(node('p','上游条目 '+evidence.upstream_id),node('p','视频 SHA-256 '+evidence.sha));
    const links=node('p',undefined,'proof');
    links.append(link(evidence.url,'官方视频 ↗'),link(evidence.up,'上游说明 ↗'),link('./labels/download_audit.json','校验记录 ↗'));
    if(key==='O1') links.append(link(evidence.url.replace('000012.mp4','000100.mp4'),'交叉样本 000100 ↗'));
    body.append(d,links,node('p','现有证据不能确定具体错配环节。保留原标签，复核前不计入准确率。'));
  }
  if(sample.av)body.append(node('p','时间以片头为零点。标签摘述用于并排阅读，子镜头和声音的原文可在左栏展开。数值用于定位片段，不能用这几例估计整体表现。'));
  showDialog(key + ' · ' + sample.title, body);
};

function renderComparison(){
  entries=[];
  if (!sample.av){
    renderRows('ref', sample.ref.events.map(reference));
    renderRows('blind', sample.blind.map(([start,end,kind,text]) => ({start,end,kind,text})));
    return;
  }
  const refs=[],ours=[];
  const add=(rows,medium)=>rows.forEach(([start,end,kind,text])=>ours.push({start,end,kind,text,medium}));
  if(view!=='sound'){
    sample.shots.forEach((v,i)=>{
      const [start,end]=v.time_range;
      const attributes={'镜头衔接':v.shot_transfer};
      v.visual_description.forEach((sub,j)=>{
        attributes['#'+(j+1)+' · '+rangeText(...sub.sub_shot_time)]=sub.sub_shot_content;
      });
      attributes['关联声音']=v.active_events.map(x=>typeof x==='string'?x:JSON.stringify(x)).join(' / ')||'无';
      refs.push({start,end,medium:'visual',kind:'镜头 '+(i+1),text:sample.visual[i],attributes});
    });
    add(sample.prediction.visual,'visual');
  }
  if(view!=='visual'){
    sample.ref.events.forEach((e,i)=>{
      const row=reference(e,i); row.medium='sound';
      if(e.type==='music'||e.type==='sfx')row.transcript='';
      refs.push(row);
    });
    add(sample.prediction.sound,'sound');
  }
  const sort=(a,b)=>a.start-b.start;
  renderRows('ref',refs.sort(sort));
  renderRows('blind',ours.sort(sort));
  for(const el of byId('views').children)el.setAttribute('aria-pressed',String(el.dataset.view===view));
}
byId('views').onclick=event=>{
  const el=event.target.closest('button');
  if(!el||view===el.dataset.view)return;
  view=el.dataset.view;
  changeSelection(null);
  renderComparison();
  highlight(audio.currentTime,true);
};
byId('entities').onclick=()=>{
  const root=node('div'),pair=node('div',undefined,'entityPair');
  const left=node('div'),right=node('div');
  left.append(node('h3','官方实体 · '+sample.entities.length+' 个'));
  right.append(node('h3','独立观察'));
  for(const [id,description] of sample.entities){
    const p=node('p');p.append(node('small',id),document.createTextNode(description));left.append(p);
  }
  for(const text of sample.prediction.entities)right.append(node('p',text));
  pair.append(left,right);
  root.append(pair,node('p','左侧按原标的对象编号列出中文摘要，右侧按当时的观察分组。未给画外说话人强行指定画内身份。'));
  showDialog(key+' · 人物、物体与场景',root);
};

function loadSample() {
  invalidateStart();
  const id = location.hash.slice(1);
  key = Object.hasOwn(samples, id) ? id : 'V3';
  sample = samples[key];
  view = 'both';
  if(window.avReview.audit[key])Object.assign(sample,window.avReview.audit[key]);
  byId('avTools').hidden=!sample.av;
  player.classList.toggle('avmode',Boolean(sample.av));
  if(sample.av)showPicture=true;
  document.querySelector('.pane.blind h3').textContent=sample.av?'独立视听描述':'盲听标注';
  document.querySelector('.laneNames span+span').textContent=sample.av?'视听描述':'盲听标注';
  byId('movieMode').textContent=sample.av?'实色表示画面，斜纹表示声音。两类标注可重叠。':'原视频画面与盲听录音同步播放';
  if(byId('dialog').open)byId('dialog').close();
  const isLong = key.startsWith('L');
  const flagged = ['O1', 'O2'].includes(key);
  const dataset = isLong ? 'LongCapBench-TAC-Long' : 'OmniCapBench';
  const source = isLong ? '原轨 600–620 s' : sample.ref.video_path.split('/').pop();
  audio.pause();
  cancelAnimationFrame(playingFrame);
  byId('choose').value = key;
  for (const button of document.querySelectorAll('.sample')) {
    button.setAttribute('aria-current', String(button.dataset.id === key));
  }
  byId('source').textContent = [key, dataset, source, flagged ? '官方标签错配' : sample.av ? '视听联合描述' : '纯音频盲听'].filter(Boolean).join(' · ');
  byId('title').textContent = sample.title;
  document.title = key + ' ' + sample.title + ' · 音视频时间轴对照 · CaptionJev';
  byId('wav').download = key + '.wav';
  byId('json').download = key + '_reference.json';
  byId('wav').href = window.localAssets?.[key + '.wav'] || './audio/' + key + '.wav';
  byId('json').href = window.localAssets?.[key + '_reference.json'] || './labels/' + key + '_reference.json';
  if(sample.av || flagged){
    byId('json').download=key+'_full.json';
    byId('json').href='./labels/'+key+'_full.json';
  }
  byId('json').textContent=(sample.av || flagged)?'完整原标 JSON ↓':'原始 JSON ↓';
  byId('reset').textContent=sample.av?'从头播':'从头听';
  byId('cutLabel').textContent=sample.av?'看重点':'重点复听';
  audio.src = byId('wav').href;
  audio.load();
  audio.playbackRate = Number(byId('speed').value);
  loadPicture();
  byId('duration').textContent = sample.duration.toFixed(2);
  seek.max = sample.duration;
  byId('focus').textContent = sample.focus;
  byId('focus').parentElement.classList.toggle('flag', flagged);
  byId('compare').firstChild.textContent = flagged ? '核查记录 ' : '详细对照 ';
  const clips = byId('clips');
  clips.replaceChildren();
  for (const [start,end,label] of sample.clips) {
    const button = node('button', label);
    button.title = rangeText(start,end);
    button.onclick = () => playInterval(start,end,button);
    clips.append(button);
  }
  changeSelection(null);
  renderComparison();
  const media = {L1:'《私人订制》解说', L2:'《A Star Is Born》（1937）'};
  const credit = byId('provenance');
  credit.textContent = dataset + ' · ' + sample.ref.source + ' 第 ' + sample.ref.line_1based + ' 行 · ' +
    (media[key] || sample.ref.video_path) + ' · ';
  const link = node('a', '查看数据源 ↗');
  link.href = 'https://huggingface.co/datasets/' + (isLong ? 'JinchuanTian/LongCapBench-TAC-Long' : 'OmniCapBench/OmniCapBench');
  link.target = '_blank';
  link.rel = 'noopener';
  credit.append(link);
  drawWave();
  highlight(0);
}
window.addEventListener('hashchange', loadSample);
new ResizeObserver(drawWave).observe(byId('plot'));
loadSample();
