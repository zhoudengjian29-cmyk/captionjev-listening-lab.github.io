# CaptionJev 音频决策试听手册

共 20 道展示题。每道题保留原始问法、选项顺序和本次推理的所有候选概率。点击音频即可逐段试听。测评示例从答对的题目中遴选；另有明确标记的自编展示题。单题概率表示模型在本题候选之间的相对偏好。

## 阅读方法

候选概率使用实际推理的逐题结果。概率在同题各选项内归一化；最高项是模型回答，参考答案来自测评标注或注明的展示情境。音频均按题中占位符的出现顺序排列。

| 题目 | 模型首选 | 候选内概率 |
|---|---|---:|
| [多段录音里有几个人](#ex-heldout-speaker-count-multiaudio-strict-800) | C. 3 人 / 3 unique speakers | 97.87% |
| [当前和历史是同一个人吗](#ex-heldout-same-speaker-multiaudio-strict-800) | B. 是，同一位说话人 / yes, the same speaker | 99.59% |
| [当前是第几位说话人](#ex-relative-speaker-identity-800) | A. other | 97.38% |
| [设备导向型语音检查](#ex-business-directedness-no-current-asr) | B. 是，当前声音属于本次与AI助手的交互 | 99.98% |
| [说话人是成年人还是未成年人](#ex-heldout-minor-vs-adult-800) | A. 未成年人（18岁以下） / minor (under 18) | 99.98% |
| [主声音的性别判断](#ex-heldout-primary-voice-gender-800) | B. 男性 / male | 99.81% |
| [背景噪声的干扰程度](#ex-noise-interference-ordinal-800) | A. 纯净 | 97.17% |
| [语音里有背景噪声吗](#ex-heldout-background-noise-presence-400) | B. 有背景噪声 / background noise present | 85.20% |
| [语音里有背景音乐吗](#ex-heldout-background-music-presence-400) | B. 有背景音乐 / background music present | 99.72% |
| [听辨情绪](#ex-heldout-emotion4-800) | A. sad / 悲伤 | 77.68% |
| [词义与语气冲突时判断态度](#ex-public1035-LISTEN-EMM) | C. ridicule | 45.49% |
| [说话方式（EARS）](#ex-duplex-EARS) | B. 小声耳语 | 99.91% |
| [中文重音强调了什么](#ex-mandarin-focus) | B. 张昊是昨晚而不是今晚做烤肉 | 99.25% |
| [英文重音如何改变意思](#ex-public1035-StressTest) | B. The group may have confirmed a different date, not this one. | 91.49% |
| [普通话韵律如何消解歧义](#ex-public1035-MSPB) | A. 他喜欢大象和马 | 98.99% |
| [一段录音的说话人数](#ex-mmsu) | C. 3 people | 97.60% |
| [从声音推断活动](#ex-mmar) | C. Playing hide and seek | 95.44% |
| [乐器类别识别](#ex-instrument) | C. Classical Guitar | 98.81% |
| [环境声识别](#ex-sound-scene) | B. Traffic street | 99.46% |
| [听说话人的意图](#ex-public-intent) | B. Express gratitude | 99.98% |

<a id="ex-heldout-speaker-count-multiaudio-strict-800"></a>

## 多段录音里有几个人

题目 ID 　`specialist-test-v1:multi_clip_unique_speaker_count_1_to_4:562870e4cade512a5a4b71`

**模型收到的题目**

```text
音频片段1：<audio>
音频片段2：<audio>
音频片段3：<audio>

综合所有片段，一共有多少位不同的说话人？同一人在多段中出现只计一次。

选项：
A. 2 人 / 2 unique speakers
B. 1 人 / 1 unique speaker
C. 3 人 / 3 unique speakers
D. 4 人 / 4 unique speakers

请只回答正确选项的字母。
```

**按模型输入顺序试听**

- [第 1 段 · 2.33 秒](audio/heldout_speaker_count_multiaudio_strict_800-1.wav)
- [第 2 段 · 3.16 秒](audio/heldout_speaker_count_multiaudio_strict_800-2.wav)
- [第 3 段 · 9.61 秒](audio/heldout_speaker_count_multiaudio_strict_800-3.wav)

| 选项 | 候选内容 | 概率 | 判定 |
|---|---|---:|---|
| A | 2 人 / 2 unique speakers | 1.09% |  |
| B | 1 人 / 1 unique speaker | 0.08% |  |
| C | 3 人 / 3 unique speakers | 97.87% | 模型首选、参考答案 |
| D | 4 人 / 4 unique speakers | 0.96% |  |

来源 [speechocean762 · Zhang 等、Speechocean、清华大学](https://www.openslr.org/101/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · 030600042, 036310063, 096010009

三段来自三位有独立语料编号的朗读者，顺序为 3060、3631、9601。

<a id="ex-heldout-same-speaker-multiaudio-strict-800"></a>

## 当前和历史是同一个人吗

题目 ID 　`specialist-test-v1:current_vs_history_same_speaker:be4edf9a16ab114df05c3c`

**模型收到的题目**

```text
历史音频1：<audio>
历史音频2：<audio>
当前音频：<audio>

当前音频与这些历史音频是否由同一位说话人发出？

选项：
A. 否，不是同一位说话人 / no, different speakers
B. 是，同一位说话人 / yes, the same speaker

请只回答正确选项的字母。
```

**按模型输入顺序试听**

- [历史音频 1 · 3.37 秒](audio/heldout_same_speaker_multiaudio_strict_800-1.wav)
- [历史音频 2 · 2.13 秒](audio/heldout_same_speaker_multiaudio_strict_800-2.wav)
- [当前音频（待判断） · 2.81 秒](audio/heldout_same_speaker_multiaudio_strict_800-3.wav)

| 选项 | 候选内容 | 概率 | 判定 |
|---|---|---:|---|
| A | 否，不是同一位说话人 / no, different speakers | 0.41% |  |
| B | 是，同一位说话人 / yes, the same speaker | 99.59% | 模型首选、参考答案 |

来源 [speechocean762 · Zhang 等、Speechocean、清华大学](https://www.openslr.org/101/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · 024380317, 024380247, 024380363

<a id="ex-relative-speaker-identity-800"></a>

## 当前是第几位说话人

题目 ID 　`relspk1-e8642d9e81d6404a22ef`

**模型收到的题目**

```text
历史电话侧第1段：<audio>
历史电话侧第2段：<audio>
当前电话侧：<audio>

按出现顺序给电话侧说话人编号。第一位是 speaker1，第一次出现的另一位是 speaker2。如果历史只有一人，当前首次出现的新人也是 speaker2。已出现前两人后，当前与两人都不同则选 other。请判断当前这段语音是谁说的。
A. other
B. speaker2
C. speaker1
请只回答正确选项的字母。
```

**按模型输入顺序试听**

- [历史音频 1 · 1.90 秒](audio/relative_speaker_identity_800-1.wav)
- [历史音频 2 · 2.42 秒](audio/relative_speaker_identity_800-2.wav)
- [当前音频（待判断） · 6.38 秒](audio/relative_speaker_identity_800-3.wav)

| 选项 | 候选内容 | 概率 | 判定 |
|---|---|---:|---|
| A | other | 97.38% | 模型首选、参考答案 |
| B | speaker2 | 1.23% |  |
| C | speaker1 | 1.39% |  |

来源 [THCHS-30 · Dong Wang、Xuewei Zhang，清华大学 CSLT](https://www.openslr.org/18/) · [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0) · D12_980, D4_825, D11_988

<a id="ex-business-directedness-no-current-asr"></a>

## 设备导向型语音检查

题目 ID 　`业务试听示例 01`

**模型收到的题目**

```text
以下是 AI 语音系统与电话侧之间的一段真实交互。历史按来源话轮顺序交错排列，可能存在重叠或打断。
[历史1] AI实际播出：您好，能听到我说话吗？
【当前语音】当前时刻 AI 未在播报；原始音频：<audio>

问题：当前电话侧声音是否在对AI助手讲话？直接回答、应答、提问、请求、拒绝、澄清、附和或打断AI都算“是”；本次呼叫触发的自动回复、留言助手或IVR也算“是”；对旁人讲话、背景或远处人声、外部播放、音乐、环境声、机器声、噪声或静音算“否”。

选项：
A. 否，当前声音不是在对AI助手讲话
B. 是，当前声音属于本次与AI助手的交互

请只回答正确选项的字母。
```

**按模型输入顺序试听**

- [当前电话侧音频 · 1.76 秒](audio/business_directedness_no_current_asr-1.wav)

| 选项 | 候选内容 | 概率 | 判定 |
|---|---|---:|---|
| A | 否，当前声音不是在对AI助手讲话 | 0.02% |  |
| B | 是，当前声音属于本次与AI助手的交互 | 99.98% | 模型首选、参考答案 |

经授权展示的真实业务通话节选 · 人工标注 · 仅授权本页试听

助手先问“您好，能听到我说话吗？”。当前电话侧音频单独输入，模型没有收到当前转录。

<a id="ex-heldout-minor-vs-adult-800"></a>

## 说话人是成年人还是未成年人

题目 ID 　`minor-adult-v2:58074ca385e09e5bd95e4f68`

**模型收到的题目**

```text
<audio>
主要前景说话人属于未成年人还是成年人？

选项：
A. 未成年人（18岁以下） / minor (under 18)
B. 成年人（18岁及以上） / adult (18 or older)

请只回答正确选项的字母。
```

**按模型输入顺序试听**

- [第 1 段 · 4.98 秒](audio/heldout_minor_vs_adult_800-1.wav)

| 选项 | 候选内容 | 概率 | 判定 |
|---|---|---:|---|
| A | 未成年人（18岁以下） / minor (under 18) | 99.98% | 模型首选、参考答案 |
| B | 成年人（18岁及以上） / adult (18 or older) | 0.02% |  |

来源 [speechocean762 · Zhang 等、Speechocean、清华大学](https://www.openslr.org/101/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · 014690082

<a id="ex-heldout-primary-voice-gender-800"></a>

## 主声音的性别判断

题目 ID 　`gender-v2:d00c2a40ad3b644732d784c0`

**模型收到的题目**

```text
<audio>
主要前景说话人的声音呈现更接近哪一类？

选项：
A. 女性 / female
B. 男性 / male

请只回答正确选项的字母。
```

**按模型输入顺序试听**

- [第 1 段 · 4.22 秒](audio/heldout_primary_voice_gender_800-1.wav)

| 选项 | 候选内容 | 概率 | 判定 |
|---|---|---:|---|
| A | 女性 / female | 0.19% |  |
| B | 男性 / male | 99.81% | 模型首选、参考答案 |

来源 [speechocean762 · Zhang 等、Speechocean、清华大学](https://www.openslr.org/101/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · 091070074

<a id="ex-noise-interference-ordinal-800"></a>

## 背景噪声的干扰程度

题目 ID 　`noise48:test-00079-0`

**模型收到的题目**

```text
<audio>
这段录音中噪声对语音的干扰程度属于哪一级？
A. 纯净
B. 嘈杂
C. 微噪
D. 纯噪声
请只回答正确选项的字母。
```

**按模型输入顺序试听**

- [第 1 段 · 4.49 秒](audio/noise_interference_ordinal_800-1.wav)

| 选项 | 候选内容 | 概率 | 判定 |
|---|---|---:|---|
| A | 纯净 | 97.17% | 模型首选、参考答案 |
| B | 嘈杂 | 0.17% |  |
| C | 微噪 | 2.59% |  |
| D | 纯噪声 | 0.08% |  |

来源 [speechocean762 · Zhang 等、Speechocean、清华大学](https://www.openslr.org/101/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · 014690136（按题目截段）

<a id="ex-heldout-background-noise-presence-400"></a>

## 语音里有背景噪声吗

题目 ID 　`specialist-test-v1:background_noise_presence:f6b3346524bd3c3e4a2289`

**模型收到的题目**

```text
音频片段1：<audio>

除人声和可能存在的音乐外，录音中是否有明显背景噪声？

选项：
A. 无明显背景噪声 / no evident background noise
B. 有背景噪声 / background noise present

请只回答正确选项的字母。
```

**按模型输入顺序试听**

- [第 1 段 · 3.26 秒](audio/heldout_background_noise_presence_400-1.wav)

| 选项 | 候选内容 | 概率 | 判定 |
|---|---|---:|---|
| A | 无明显背景噪声 / no evident background noise | 14.80% |  |
| B | 有背景噪声 / background noise present | 85.20% | 模型首选、参考答案 |

来源 [speechocean762（Junbo Zhang 等）叠加 ESC-10（Karol Piczak）直升机与雷声，9 dB](https://www.openslr.org/101/) · [语音 CC BY 4.0；ESC-10 选段 CC BY 3.0](https://github.com/karolpiczak/ESC-50/blob/master/LICENSE) · 024480241 · ESC-10 5-191131-A-40
[原环境录音 · yacou](https://freesound.org/people/yacou/sounds/191131/) · [语音许可](https://creativecommons.org/licenses/by/4.0/)

<a id="ex-heldout-background-music-presence-400"></a>

## 语音里有背景音乐吗

题目 ID 　`specialist-test-v1:background_music_presence:812d14c74d083201a0ab3d`

**模型收到的题目**

```text
音频片段1：<audio>

录音中的语音背后是否存在背景音乐？

选项：
A. 无背景音乐 / no background music
B. 有背景音乐 / background music present

请只回答正确选项的字母。
```

**按模型输入顺序试听**

- [第 1 段 · 2.92 秒](audio/heldout_background_music_presence_400-1.wav)

| 选项 | 候选内容 | 概率 | 判定 |
|---|---|---:|---|
| A | 无背景音乐 / no background music | 0.28% |  |
| B | 有背景音乐 / background music present | 99.72% | 模型首选、参考答案 |

来源 [speechocean762 朗读与 Radius System《Into Orbit》](https://freemusicarchive.org/music/Radius_System/Escape__Restart/06-RadiusSystem-IntoOrbit) · [本段混音 CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) · 020020348 · FMA 124392
[原语音与作者](https://www.openslr.org/101/) · [原语音许可 CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

公开朗读与音乐选段等电平混合（0 dB 信噪比）。

<a id="ex-heldout-emotion4-800"></a>

## 听辨情绪

题目 ID 　`emotion:CREMA-D:1004_IEO_SAD_HI`

**模型收到的题目**

```text
<audio>
Which of these four emotions best describes the primary speaker's vocal delivery?

Options:
A. sad / 悲伤
B. neutral / 中性
C. fearful / 害怕
D. disgusted / 厌恶

Answer with only the letter of the correct option.
```

**按模型输入顺序试听**

- [第 1 段 · 5.00 秒](audio/heldout_emotion4_800-1.wav)

| 选项 | 候选内容 | 概率 | 判定 |
|---|---|---:|---|
| A | sad / 悲伤 | 77.68% | 模型首选、参考答案 |
| B | neutral / 中性 | 1.26% |  |
| C | fearful / 害怕 | 19.64% |  |
| D | disgusted / 厌恶 | 1.42% |  |

来源 [CREMA-D · Houwei Cao 等](https://github.com/CheyneyComputerScience/CREMA-D) · [录音 DbCL 1.0 · 数据库 ODbL 1.0](https://github.com/CheyneyComputerScience/CREMA-D#license)

<a id="ex-public1035-LISTEN-EMM"></a>

## 词义与语气冲突时判断态度

题目 ID 　`duplexjev1035:LISTEN-EMM:EMM_train_MUStARD_PRO_1_S12E03_195_u_3B`

**模型收到的题目**

```text
<audio>

What emotion does the speaker convey through their tone?

A. sadness
B. anger
C. ridicule
D. frustration
E. disgust

Answer with only the letter of the correct option.
```

**按模型输入顺序试听**

- [在作者数据集试听本题](https://huggingface.co/datasets/VibeCheck1/LISTEN_full/viewer/default/train?row=9863)

| 选项 | 候选内容 | 概率 | 判定 |
|---|---|---:|---|
| A | sadness | 4.23% |  |
| B | anger | 6.98% |  |
| C | ridicule | 45.49% | 模型首选、参考答案 |
| D | frustration | 24.35% |  |
| E | disgust | 18.96% |  |

来源 [LISTEN · 官方逐题播放器](https://huggingface.co/datasets/VibeCheck1/LISTEN_full) · [在作者数据页试听](https://huggingface.co/datasets/VibeCheck1/LISTEN_full/viewer/default/train?row=9863)

<a id="ex-duplex-EARS"></a>

## 说话方式（EARS）

题目 ID 　`duplexjev1035:NV-style-ears:ears_p050_7371`

**模型收到的题目**

```text
<audio>

How is the speaker talking?

A. 大声喊着说
B. 小声耳语
C. 正常音量说话
D. 语速很快

Answer with only the letter of the correct option.
```

**按模型输入顺序试听**

- [第 1 段 · 14.57 秒](https://huggingface.co/datasets/Razer112/Ears/resolve/main/p050/sentences_03_whisper.flac)

| 选项 | 候选内容 | 概率 | 判定 |
|---|---|---:|---|
| A | 大声喊着说 | 0.01% |  |
| B | 小声耳语 | 99.91% | 模型首选、参考答案 |
| C | 正常音量说话 | 0.04% |  |
| D | 语速很快 | 0.04% |  |

来源 [EARS · Richter 等](https://github.com/facebookresearch/ears_dataset) · [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) · p050 · sentences_03_whisper

同一条录音有四种说话方式可选，注意气声和音量。

<a id="ex-mandarin-focus"></a>

## 中文重音强调了什么

题目 ID 　`duplexjev1035:MSPB:MSPB_FocusProsody_1C`

**模型收到的题目**

```text
<audio>

请判断这句话想表达的意思是下列哪个选项，给出你认为最符合的答案

A. 是张昊而不是其他人昨晚做烤肉
B. 张昊是昨晚而不是今晚做烤肉
C. 张昊昨晚做的是烤肉而不是火锅
D. 以上皆不符合

请只回答正确选项的字母。
```

**按模型输入顺序试听**

- [第 1 段 · 3.00 秒](audio/mandarin_focus-1.wav)

| 选项 | 候选内容 | 概率 | 判定 |
|---|---|---:|---|
| A | 是张昊而不是其他人昨晚做烤肉 | 0.41% |  |
| B | 张昊是昨晚而不是今晚做烤肉 | 99.25% | 模型首选、参考答案 |
| C | 张昊昨晚做的是烤肉而不是火锅 | 0.25% |  |
| D | 以上皆不符合 | 0.10% |  |

来源 [Mandarin Prosodic Structure Benchmark · Zilong Wang 等](https://zenodo.org/records/15548258) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

三个解释分别强调谁、什么时候和做什么。请留意“昨晚”的读法。

<a id="ex-public1035-StressTest"></a>

## 英文重音如何改变意思

题目 ID 　`duplexjev1035:StressTest:StressTest_165`

**模型收到的题目**

```text
<audio>

Based on how the speaker says it (which words are stressed, where they pause), what does the speaker most likely mean?

A. The date might have been discussed or proposed but wasn't finalized.
B. The group may have confirmed a different date, not this one.

Answer with only the letter of the correct option.
```

**按模型输入顺序试听**

- [在作者数据集试听本题](https://huggingface.co/datasets/slprl/StressTest/viewer/default/test?row=165)

| 选项 | 候选内容 | 概率 | 判定 |
|---|---|---:|---|
| A | The date might have been discussed or proposed but wasn't finalized. | 8.51% |  |
| B | The group may have confirmed a different date, not this one. | 91.49% | 模型首选、参考答案 |

来源 [StressTest · 官方逐题播放器](https://huggingface.co/datasets/slprl/StressTest) · [在作者数据页试听](https://huggingface.co/datasets/slprl/StressTest/viewer/default/test?row=165)

<a id="ex-public1035-MSPB"></a>

## 普通话韵律如何消解歧义

题目 ID 　`duplexjev1035:MSPB:MSPB_Ambiguous_3A`

**模型收到的题目**

```text
<audio>

请判断这句话想表达的意思是下列哪个选项，给出你认为最符合的答案。

A. 他喜欢大象和马
B. 他喜欢大象、河马
C. 他喜欢大象、马和河马
D. 以上皆不符合

请只回答正确选项的字母。
```

**按模型输入顺序试听**

- [第 1 段 · 4.76 秒](audio/public1035_MSPB-1.wav)

| 选项 | 候选内容 | 概率 | 判定 |
|---|---|---:|---|
| A | 他喜欢大象和马 | 98.99% | 模型首选、参考答案 |
| B | 他喜欢大象、河马 | 0.40% |  |
| C | 他喜欢大象、马和河马 | 0.09% |  |
| D | 以上皆不符合 | 0.52% |  |

来源 [Mandarin Prosodic Structure Benchmark · Zilong Wang 等](https://zenodo.org/records/15548258) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

<a id="ex-mmsu"></a>

## 一段录音的说话人数

题目 ID 　`MMSU:total_speaker_counting_d817223b-f887-4d20-9266-2871940f383b`

**模型收到的题目**

```text
<audio>
How many different speakers are in the audio?

Options:
A. 5 people
B. 2 people
C. 3 people
D. 4 people

Answer with only the letter of the correct option.
```

**按模型输入顺序试听**

- [第 1 段 · 9.39 秒](https://huggingface.co/datasets/ddwang2000/MMSU/resolve/main/audio/total_speaker_counting_d817223b-f887-4d20-9266-2871940f383b.mp3)

| 选项 | 候选内容 | 概率 | 判定 |
|---|---|---:|---|
| A | 5 people | 0.51% |  |
| B | 2 people | 0.66% |  |
| C | 3 people | 97.60% | 模型首选、参考答案 |
| D | 4 people | 1.23% |  |

来源 [MMSU · 官方单段多人录音](https://huggingface.co/datasets/ddwang2000/MMSU) · [在作者服务器播放原音](https://huggingface.co/datasets/ddwang2000/MMSU/resolve/main/audio/total_speaker_counting_d817223b-f887-4d20-9266-2871940f383b.mp3)

<a id="ex-mmar"></a>

## 从声音推断活动

题目 ID 　`MMAR:pYqBCuTbXr8_00-00-00_00-00-11`

**模型收到的题目**

```text
<audio>
Please speculate what the recorder is doing based on the audio?

Options:
A. Camping
B. Doing a treasure hunt
C. Playing hide and seek
D. Playing hopscotch

Answer with only the letter of the correct option.
```

**按模型输入顺序试听**

- [原视频 0–11 秒](https://www.youtube.com/watch?v=pYqBCuTbXr8&t=0s)

| 选项 | 候选内容 | 概率 | 判定 |
|---|---|---:|---|
| A | Camping | 1.75% |  |
| B | Doing a treasure hunt | 1.75% |  |
| C | Playing hide and seek | 95.44% | 模型首选、参考答案 |
| D | Playing hopscotch | 1.06% |  |

来源 [MMAR · 作者所列原视频，Sofi Manassyan，0–11 秒](https://huggingface.co/datasets/BoJack/MMAR) · [在原平台播放](https://www.youtube.com/watch?v=pYqBCuTbXr8&t=0s)

<a id="ex-instrument"></a>

## 乐器类别识别

题目 ID 　`MMAU-test-mini:9d66046d-9ad7-4fc4-a2a0-5f5a58ee0282`

**模型收到的题目**

```text
<audio>
What instrument plays the lilting melody in the audio?

Options:
A. Piano
B. Violin
C. Classical Guitar
D. Flute

Answer with only the letter of the correct option.
```

**按模型输入顺序试听**

- [在作者数据集试听本题](https://huggingface.co/datasets/gamma-lab-umd/MMAU-test-mini/viewer/default/test?row=383)

| 选项 | 候选内容 | 概率 | 判定 |
|---|---|---:|---|
| A | Piano | 0.52% |  |
| B | Violin | 0.46% |  |
| C | Classical Guitar | 98.81% | 模型首选、参考答案 |
| D | Flute | 0.22% |  |

来源 [MMAU test-mini · Sakshi 等；原音乐来自 MusicBench](https://huggingface.co/datasets/gamma-lab-umd/MMAU-test-mini) · [在作者数据页试听](https://huggingface.co/datasets/gamma-lab-umd/MMAU-test-mini/viewer/default/test?row=383)

听旋律由哪种乐器奏出，再对照四个候选。

<a id="ex-sound-scene"></a>

## 环境声识别

题目 ID 　`MMSU:background_scene_recognition_e2deea02-ba4c-4dfc-bcbf-273f90c0ea42`

**模型收到的题目**

```text
<audio>
Based on the audio clip, which background sound scene the speaker is most likely to be speaking in.

Options:
A. School
B. Traffic street
C. Emergency (fire, etc.)
D. Warfare

Answer with only the letter of the correct option.
```

**按模型输入顺序试听**

- [第 1 段 · 11.34 秒](https://huggingface.co/datasets/ddwang2000/MMSU/resolve/main/audio/background_scene_recognition_e2deea02-ba4c-4dfc-bcbf-273f90c0ea42.wav)

| 选项 | 候选内容 | 概率 | 判定 |
|---|---|---:|---|
| A | School | 0.19% |  |
| B | Traffic street | 99.46% | 模型首选、参考答案 |
| C | Emergency (fire, etc.) | 0.28% |  |
| D | Warfare | 0.07% |  |

来源 [MMSU · 官方背景场景题](https://huggingface.co/datasets/ddwang2000/MMSU) · [在作者服务器播放原音](https://huggingface.co/datasets/ddwang2000/MMSU/blob/main/audio/background_scene_recognition_e2deea02-ba4c-4dfc-bcbf-273f90c0ea42.wav)

<a id="ex-public-intent"></a>

## 听说话人的意图

题目 ID 　`public_intent`

**模型收到的题目**

```text
<audio>
What is the speaker trying to do?

A. Ask for directions
B. Express gratitude
C. Decline an invitation
D. Introduce themselves

Answer with only the letter of the correct option.
```

**按模型输入顺序试听**

- [第 1 段 · 2.47 秒](audio/public_intent-1.wav)

| 选项 | 候选内容 | 概率 | 判定 |
|---|---|---:|---|
| A | Ask for directions | 0.01% |  |
| B | Express gratitude | 99.98% | 模型首选、参考答案 |
| C | Decline an invitation | 0.006604% |  |
| D | Introduce themselves | 0.005143% |  |

来源 [speechocean762 · Zhang 等、Speechocean、清华大学](https://www.openslr.org/101/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · 014080178

公开朗读的原句是 “Thank you for your care.”。参考答案由原台词预设。
