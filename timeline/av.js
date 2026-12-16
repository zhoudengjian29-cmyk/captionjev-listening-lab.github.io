window.avReview = {
 "audit": {
  "O1": {
   "source": "LLaVA-Video-178K/0_30_s_academic_v0_1/academic_source/youcook2/225/cwsDQ7M5OTI/split_4.mp4",
   "upstream_id": "225-cwsDQ7M5OTI-split_4",
   "sha": "047abd8e521afb21761173cf599275ae398514ac5cdff895def605aac4259efb",
   "url": "https://huggingface.co/datasets/OmniCapBench/OmniCapBench/resolve/bd6448a01238f125eaf128b8ae35c20cc3b37374/test/videos/000012.mp4",
   "up": "https://huggingface.co/datasets/lmms-lab/LLaVA-Video-178K/tree/6d8c562dc26d70042a0d9704d1cae58c94b89098/0_30_s_academic_v0_1",
   "focus": "已确认内容错配。原片在红锅里加斑豆和鸡汤，参考却写拌肉、盖保鲜膜。另一个测试视频 000100 的音画与这组描述吻合。",
   "comparison": [
    [
     "时间",
     "实际音画",
     "官方标注"
    ],
    [
     "1.55–5.23 秒",
     "红衣女子往红锅里倒斑豆，提及三罐。",
     "玻璃碗里用手拌肉和蔬菜。"
    ],
    [
     "8.19–10.70 秒",
     "女子说再加两罐鸡汤，锅中出现液体。",
     "镜头仍围绕碗里的食材。"
    ],
    [
     "13.05 秒后",
     "女子在灶台旁拿着罐子。",
     "在玻璃碗上盖保鲜膜。"
    ]
   ],
   "note": "按完整来源路径，上游描述也提到红衣女子、斑豆和红锅。四个实际切镜点是 0.834、6.273、9.076、13.046 秒，和本条标注的四个切点各差不到 0.005 秒。镜头边界正确，内容却串到了别的食材。",
   "extra": "同库 000100 的台词、玻璃碗、拌肉和覆膜动作能与这组文字对应。000012、000015、000100 的原路径都以 split_4.mp4 结尾，三条都出现近似拌肉台词。仅凭同名不能断定生产脚本如何出错。"
  },
  "O2": {
   "source": "LLaVA-Video-178K/0_30_s_academic_v0_1/academic_source/youcook2/418/nzH74JoLMPI/split_0.mp4",
   "upstream_id": "418-nzH74JoLMPI-split_0",
   "sha": "e30749e5523be3ff3358f1ff792c7e5c856c3dda003cba344db5700f407b4c78",
   "url": "https://huggingface.co/datasets/OmniCapBench/OmniCapBench/resolve/bd6448a01238f125eaf128b8ae35c20cc3b37374/test/videos/000026.mp4",
   "up": "https://huggingface.co/datasets/lmms-lab/LLaVA-Video-178K/tree/6d8c562dc26d70042a0d9704d1cae58c94b89098/0_30_s_academic_v0_1",
   "focus": "已确认内容错配。片头是鹰嘴豆，男声随后说切洋葱和姜。参考却写女声、甜椒和铺铝箔的烤盘。",
   "comparison": [
    [
     "时间",
     "实际音画",
     "官方标注"
    ],
    [
     "0–1.88 秒",
     "黑碗里是鹰嘴豆，男声谈到鹰嘴豆。",
     "手在烤盘上铺铝箔。"
    ],
    [
     "2.08–8.98 秒",
     "红色砧板上切洋葱，伴有刀声。",
     "切红甜椒。"
    ],
    [
     "9.35–19.53 秒",
     "男声说切姜，画面里在切浅黄色食材。",
     "去椒芯，再把椒皮朝上放到烤盘里。"
    ]
   ],
   "note": "上游同路径描述的开头同样是鹰嘴豆和洋葱。上游把后半段食材写成蒜，原声两次说 ginger，因此只用前两项做交叉核验。",
   "extra": "上游的另一段 228-XpZZ08wz_4A-split_0 有铺铝箔、切红甜椒等相似描述，也以 split_0.mp4 结尾。它是排查线索，尚不能认定为错配的原片。"
  }
 },
 "samples": {
  "V1": {
   "title": "红毯照片与歌声",
   "duration": 15.023,
   "av": true,
   "focus": "五组照片，四个换图点都在第 3、6、9、12 秒。画面每三秒切一次，歌声却始终连着。",
   "clips": [
    [
     2.3,
     4.5,
     "第一次换图"
    ],
    [
     5.55,
     10.1,
     "两种拼图"
    ],
    [
     10,
     13.5,
     "鼓点变化"
    ]
   ],
   "peaks": [
    1,
    53,
    67,
    69,
    67,
    77,
    69,
    64,
    61,
    50,
    63,
    46,
    94,
    69,
    70,
    67,
    68,
    65,
    65,
    64,
    66,
    66,
    75,
    61,
    63,
    61,
    58,
    60,
    62,
    61,
    61,
    68,
    68,
    65,
    59,
    62,
    65,
    65,
    61,
    65,
    65,
    64,
    65,
    69,
    71,
    73,
    63,
    69,
    66,
    66,
    63,
    66,
    66,
    63,
    63,
    60,
    60,
    60,
    69,
    62,
    56,
    62,
    64,
    63,
    59,
    62,
    61,
    67,
    64,
    65,
    52,
    46,
    42,
    37,
    39,
    47,
    38,
    44,
    58,
    57,
    65,
    83,
    71,
    67,
    57,
    56,
    53,
    50,
    38,
    50,
    85,
    64,
    60,
    61,
    61,
    68,
    65,
    65,
    62,
    64,
    70,
    66,
    63,
    62,
    64,
    64,
    59,
    49,
    40,
    68,
    74,
    67,
    70,
    69,
    70,
    65,
    62,
    69,
    47,
    49,
    67,
    69,
    68,
    72,
    70,
    69,
    72,
    68,
    65,
    67,
    64,
    62,
    62,
    62,
    73,
    74,
    69,
    70,
    76,
    65,
    60,
    63,
    70,
    59,
    57,
    52,
    49,
    46,
    51,
    50,
    46,
    52,
    72,
    74,
    68,
    76,
    74,
    55,
    74,
    76,
    67,
    70,
    72,
    67,
    71,
    73,
    61,
    69,
    69,
    74,
    74,
    70,
    69,
    58,
    61,
    65,
    63,
    58,
    69,
    69,
    68,
    66,
    66,
    62,
    60,
    64,
    64,
    67,
    76,
    68,
    64,
    50,
    47,
    70,
    64,
    54,
    62,
    48,
    69,
    69,
    65,
    68,
    64,
    67,
    62,
    67,
    73,
    61,
    62,
    58,
    57,
    63,
    60,
    65,
    69,
    68,
    68,
    65,
    56,
    60,
    55,
    55,
    60,
    54,
    52,
    53,
    41,
    39,
    40,
    43,
    49,
    52,
    48,
    57,
    42,
    34,
    94,
    77,
    72,
    76,
    75,
    69,
    63,
    64,
    67,
    63,
    70,
    67,
    75,
    76,
    76,
    80,
    79,
    79,
    78,
    76,
    73,
    74,
    79,
    73,
    72,
    63,
    66,
    47,
    60,
    67,
    73,
    75,
    69,
    63,
    61,
    63,
    62,
    65,
    64,
    61,
    64,
    58,
    75,
    70,
    68,
    64,
    62,
    69,
    65,
    68,
    64,
    66,
    62,
    71,
    67,
    78,
    82,
    80,
    78,
    83,
    77,
    64,
    68,
    68,
    59,
    60,
    61,
    61,
    100,
    100,
    73,
    70,
    70,
    70,
    88,
    74,
    62,
    56,
    73,
    80,
    83,
    80,
    75,
    67,
    63,
    63,
    61,
    64,
    99,
    98,
    98,
    96,
    88,
    97,
    98,
    83,
    96,
    89,
    82,
    81,
    72,
    70,
    63,
    74,
    73,
    70,
    74,
    99,
    97,
    84,
    69,
    67,
    67,
    67,
    60,
    66,
    66,
    99,
    97,
    99,
    95,
    94,
    97,
    99,
    97,
    99,
    91,
    100,
    94,
    88,
    84,
    80,
    68,
    67,
    74,
    70,
    69,
    90,
    94,
    94,
    91,
    88,
    86,
    82,
    81,
    80,
    100,
    98,
    90,
    81,
    75,
    72,
    60,
    64,
    66,
    71,
    92,
    98,
    92,
    90,
    92,
    82,
    93,
    89,
    62,
    59,
    98,
    97,
    95,
    90,
    96,
    93,
    93,
    87,
    88,
    71,
    67,
    70,
    75,
    76,
    79,
    83,
    75,
    77,
    68,
    98,
    99,
    86,
    74,
    73,
    98,
    91,
    79,
    79,
    90,
    100,
    99,
    100,
    96,
    93,
    96,
    100,
    82,
    94
   ],
   "ref": {
    "video_path": "test/videos/000266.mp4",
    "source": "eval.jsonl",
    "line_1based": 266,
    "events": [
     {
      "event_id": "MUSIC_1",
      "type": "music",
      "time_range": [
       0.0,
       14.7
      ],
      "content": {
       "speaker": "an unseen young male singer",
       "line": "Ooh, some things you just can't refuse. She wanna ride me like a cruise. And I'm not tryna lose. Then you're left in the dust, unless",
       "description": "A melodic hip-hop track with a prominent bassline and trap-style beat plays continuously. The vocalist delivers the lyrics with smooth, rhythmic, and slightly auto-tuned phrasing, creating a relaxed yet confident and atmospheric mood throughout the clip."
      }
     }
    ]
   },
   "notes": [
    "一段连续的旋律说唱，低音和节奏突出。标注将歌声归于画外的年轻男歌手，并将人声和伴奏合为一项。"
   ],
   "shots": [
    {
     "shot_id": "shot_1",
     "time_range": [
      0.0,
      3.0
     ],
     "shot_transfer": "Opening shot revealing [PERSON_1] and [PERSON_2] posing on the red carpet in [SCENE_1].",
     "visual_description": [
      {
       "sub_shot_time": [
        0.0,
        3.0
       ],
       "sub_shot_content": "[SCENE_1] is a static full-body photograph taken against the backdrop of the premiere of \"SPIDER-MAN: NO WAY HOME\"."
      },
      {
       "sub_shot_time": [
        0.0,
        1.5
       ],
       "sub_shot_content": "[PERSON_1] and [PERSON_2] stand side by side, facing the camera, with [PERSON_1]'s right hand in his pocket."
      },
      {
       "sub_shot_time": [
        1.5,
        3.0
       ],
       "sub_shot_content": "[PERSON_1] rests his right arm behind [PERSON_2]'s waist, while [PERSON_2] stands tall with her left arm positioned behind her back."
      }
     ],
     "camera": {
      "shot_type": "full shot",
      "angle": "eye level",
      "movement": "static"
     },
     "active_events": [
      "MUSIC_1"
     ],
     "references_in_shot": [
      "PERSON_1",
      "PERSON_2",
      "SCENE_1"
     ]
    },
    {
     "shot_id": "shot_2",
     "time_range": [
      3.0,
      6.0
     ],
     "shot_transfer": "Hard cut to a new static image of [PERSON_1] and [PERSON_2] in [SCENE_1].",
     "visual_description": [
      {
       "sub_shot_time": [
        3.0,
        6.0
       ],
       "sub_shot_content": "[SCENE_1], a static full-body shot showing the pair in a different pose."
      },
      {
       "sub_shot_time": [
        3.0,
        4.5
       ],
       "sub_shot_content": "[PERSON_2] turns her head to look warmly at [PERSON_1] with a wide smile, while [PERSON_1] continues to smile directly at the cameras."
      },
      {
       "sub_shot_time": [
        4.5,
        6.0
       ],
       "sub_shot_content": "[PERSON_2] gently places her left hand on [PERSON_1]'s torso."
      }
     ],
     "camera": {
      "shot_type": "full shot",
      "angle": "eye level",
      "movement": "static"
     },
     "active_events": [
      "MUSIC_1"
     ],
     "references_in_shot": [
      "PERSON_1",
      "PERSON_2",
      "SCENE_1"
     ]
    },
    {
     "shot_id": "shot_3",
     "time_range": [
      6.0,
      9.0
     ],
     "shot_transfer": "Hard cut to a vertical split-screen showing two different images of [PERSON_1] and [PERSON_2].",
     "visual_description": [
      {
       "sub_shot_time": [
        6.0,
        9.0
       ],
       "sub_shot_content": "A vertical split-screen layout displays two distinct full-body photos side-by-side."
      },
      {
       "sub_shot_time": [
        6.0,
        7.5
       ],
       "sub_shot_content": "In the left panel, [PERSON_2] turns around and touches [PERSON_1]'s torso with his left hand, smiling at him affectionately, while [PERSON_1] wears a bright smile on his face."
      },
      {
       "sub_shot_time": [
        7.5,
        9.0
       ],
       "sub_shot_content": "In the right panel, both [PERSON_1] and [PERSON_2] are posed facing straight forward, mirroring the opening shot composition."
      }
     ],
     "camera": {
      "shot_type": "full shot",
      "angle": "eye level",
      "movement": "static"
     },
     "active_events": [
      "MUSIC_1"
     ],
     "references_in_shot": [
      "PERSON_1",
      "PERSON_2",
      "SCENE_1"
     ]
    },
    {
     "shot_id": "shot_4",
     "time_range": [
      9.0,
      12.0
     ],
     "shot_transfer": "Hard cut to another split-screen view showing close-ups of [PERSON_1] and [PERSON_2].",
     "visual_description": [
      {
       "sub_shot_time": [
        9.0,
        12.0
       ],
       "sub_shot_content": "A horizontal split-screen view displays two medium close-up photos stacked vertically against the [SCENE_1] backdrop."
      },
      {
       "sub_shot_time": [
        9.0,
        10.5
       ],
       "sub_shot_content": "In the top panel, [PERSON_1] and [PERSON_2] are captured laughing joyfully, turning their heads to face one another."
      },
      {
       "sub_shot_time": [
        10.5,
        12.0
       ],
       "sub_shot_content": "In the bottom panel, [PERSON_1] and [PERSON_2] gaze directly into each other's eyes, sharing a genuine, warm smile."
      }
     ],
     "camera": {
      "shot_type": "close-up",
      "angle": "eye level",
      "movement": "static"
     },
     "active_events": [
      "MUSIC_1"
     ],
     "references_in_shot": [
      "PERSON_1",
      "PERSON_2",
      "SCENE_1"
     ]
    },
    {
     "shot_id": "shot_5",
     "time_range": [
      12.0,
      14.97
     ],
     "shot_transfer": "Hard cut back to a full-body static image of [PERSON_1] and [PERSON_2] in [SCENE_1].",
     "visual_description": [
      {
       "sub_shot_time": [
        12.0,
        14.97
       ],
       "sub_shot_content": "[SCENE_1], a static full-body shot returning to the initial pose configuration."
      },
      {
       "sub_shot_time": [
        12.0,
        13.5
       ],
       "sub_shot_content": "[PERSON_1] and [PERSON_2] stand intimately together, both looking directly at the camera with composed expressions."
      },
      {
       "sub_shot_time": [
        13.5,
        14.97
       ],
       "sub_shot_content": "[PERSON_1]'s right hand rests securely on [PERSON_2]'s waist, while [PERSON_2] stands elegantly, highlighting the design of her sheer gown."
      }
     ],
     "camera": {
      "shot_type": "full shot",
      "angle": "eye level",
      "movement": "static"
     },
     "active_events": [
      "MUSIC_1"
     ],
     "references_in_shot": [
      "PERSON_1",
      "PERSON_2",
      "SCENE_1"
     ]
    }
   ],
   "visual": [
    "一张红毯全身照，两人并肩面对镜头，背景是电影首映标志。",
    "硬切到第二张合照，女子转头望向男子，一只手放在他身前。",
    "左右并列两张全身照，一侧相视，一侧正对镜头。",
    "上下排列的两张近景照，两人相视而笑。",
    "恢复单张全身照，男子的手在女子腰侧。"
   ],
   "entities": [
    [
     "PERSON_1",
     "出席红毯首映的男演员。"
    ],
    [
     "PERSON_2",
     "同场的女演员。"
    ],
    [
     "SCENE_1",
     "电影首映式的标志背景板。"
    ]
   ],
   "prediction": {
    "id": "000266",
    "title": "红毯照片与歌声",
    "duration": 15.023,
    "entities": [
     "左边的短发男子穿深色双排扣西装，白衬衫配黑领带。",
     "右边的女子留长辫，穿带深色网纹和高开衩的长裙。",
     "两人身后有蓝红色电影标志，脚下是红毯。"
    ],
    "visual": [
     [
      0,
      3,
      "合影",
      "竖幅全身照。男子在左，一手插袋，另一手绕至女子腰后。女子在右，朝镜头微笑。背景能读到 No Way Home。"
     ],
     [
      3,
      6,
      "侧身",
      "上下出现黑边。女子侧身看向男子，一只手搭在他胸腹前。男子看向镜头微笑。与上一张之间是直接换图。"
     ],
     [
      6,
      9,
      "左右拼图",
      "两张全身照并排。左半是女子侧身的姿势，右半是两人并肩面向镜头，长裙裙摆铺在地毯上。"
     ],
     [
      9,
      12,
      "上下拼图",
      "换成两张近景，女子在左、男子在右，两人相视笑。上图女子的手靠近男子下巴，下图手稍抬起。"
     ],
     [
      12,
      15,
      "合影",
      "回到一张正面全身照。男子左手侧的衣服上能看到反光，女子微笑看镜头。画面保持到结尾。"
     ]
    ],
    "sound": [
     [
      0,
      15.02,
      "配乐",
      "节拍和有音高的伴奏贯穿多张照片，前半较轻。没有听清现场谈话、快门声或观众声。"
     ],
     [
      0.28,
      2.54,
      "演唱",
      "前景是较明亮的高声部，以开口元音起唱，音高滑动并有叠声。"
     ],
     [
      2.56,
      10.59,
      "演唱",
      "英语歌声连续唱三小句，每句末尾拖长，中间有一处明显的吸气。未见能与歌声对上的口型。"
     ],
     [
      10.45,
      15.02,
      "节奏",
      "低音和鼓点变重，先有一个短空隙，歌声随后重新进入。"
     ],
     [
      11.86,
      15.02,
      "演唱",
      "英语旋律继续，切到最后一张照片时歌声没有中断。末句被片尾截断。"
     ]
    ]
   },
   "comparison": [
    [
     "观察点",
     "官方标注",
     "独立视听描述",
     "核对结果"
    ],
    [
     "换图",
     "3、6、9、12 秒",
     "3、6、9、12 秒",
     "四处边界吻合。独立记录也使用了画面切换检测，不代表仅靠目测能精确到帧。"
    ],
    [
     "构图",
     "先并排，再上下",
     "6 秒左右并排，9 秒上下",
     "布局和顺序一致。两张照片在同屏同时出现，不应把子段误解成先后两次动作。"
    ],
    [
     "音乐",
     "0–14.70 秒",
     "0–15.02 秒",
     "结束晚约 0.32 秒。独立稿拆出唱段和鼓点，未判断歌手年龄、性别或自动修音。"
    ]
   ],
   "note": "画面中的人张嘴微笑，音轨里却只有配乐和演唱。两者同步出现，不足以证明画中人在唱歌。"
  },
  "V2": {
   "title": "卡丁车的两个弯道",
   "duration": 20.187,
   "av": true,
   "focus": "约 10.11 秒，室外比赛切到室内车道，解说也随之消失。独立记录比参考切点晚 0.01 秒。",
   "clips": [
    [
     6.1,
     9.99,
     "过旗与撞击"
    ],
    [
     9.1,
     11.75,
     "室内外切换"
    ],
    [
     13.5,
     19.95,
     "刹车入列"
    ]
   ],
   "peaks": [
    56,
    57,
    41,
    54,
    70,
    76,
    79,
    78,
    82,
    79,
    67,
    76,
    75,
    72,
    32,
    34,
    41,
    86,
    89,
    85,
    80,
    75,
    76,
    74,
    65,
    74,
    77,
    73,
    75,
    77,
    71,
    60,
    77,
    60,
    62,
    69,
    72,
    68,
    62,
    59,
    68,
    79,
    81,
    78,
    77,
    76,
    87,
    85,
    85,
    78,
    72,
    70,
    78,
    81,
    82,
    86,
    86,
    86,
    76,
    72,
    74,
    73,
    29,
    66,
    84,
    85,
    69,
    82,
    81,
    82,
    83,
    80,
    76,
    21,
    20,
    53,
    63,
    80,
    76,
    23,
    51,
    82,
    79,
    46,
    41,
    74,
    72,
    64,
    70,
    77,
    76,
    80,
    74,
    75,
    67,
    44,
    66,
    44,
    53,
    64,
    66,
    61,
    54,
    54,
    61,
    33,
    77,
    44,
    72,
    79,
    59,
    26,
    38,
    71,
    62,
    69,
    61,
    76,
    67,
    59,
    82,
    85,
    73,
    75,
    76,
    82,
    61,
    49,
    45,
    32,
    34,
    44,
    40,
    38,
    46,
    38,
    37,
    38,
    48,
    54,
    83,
    82,
    51,
    74,
    70,
    81,
    86,
    84,
    64,
    43,
    36,
    38,
    37,
    39,
    38,
    36,
    37,
    39,
    41,
    39,
    39,
    38,
    40,
    37,
    47,
    62,
    63,
    77,
    88,
    84,
    79,
    82,
    76,
    73,
    80,
    94,
    89,
    76,
    68,
    59,
    49,
    50,
    53,
    49,
    61,
    47,
    52,
    43,
    49,
    49,
    44,
    43,
    45,
    77,
    78,
    83,
    81,
    84,
    89,
    80,
    63,
    39,
    37,
    47,
    59,
    47,
    52,
    43,
    44,
    51,
    64,
    49,
    47,
    56,
    46,
    45,
    45,
    36,
    38,
    42,
    32,
    32,
    56,
    51,
    46,
    43,
    39,
    40,
    35,
    35,
    37,
    36,
    39,
    38,
    42,
    42,
    47,
    42,
    53,
    54,
    63,
    52,
    58,
    58,
    64,
    64,
    58,
    58,
    52,
    63,
    52,
    51,
    46,
    48,
    50,
    43,
    43,
    45,
    44,
    44,
    46,
    50,
    48,
    50,
    44,
    49,
    51,
    55,
    49,
    54,
    59,
    52,
    60,
    53,
    52,
    52,
    56,
    47,
    52,
    48,
    51,
    47,
    47,
    51,
    51,
    52,
    50,
    53,
    54,
    55,
    62,
    57,
    59,
    57,
    62,
    63,
    63,
    70,
    65,
    68,
    58,
    64,
    66,
    66,
    67,
    68,
    63,
    59,
    60,
    64,
    76,
    72,
    73,
    80,
    76,
    82,
    71,
    78,
    70,
    87,
    87,
    98,
    100,
    89,
    99,
    99,
    68,
    68,
    72,
    53,
    47,
    53,
    56,
    50,
    42,
    53,
    44,
    39,
    40,
    34,
    37,
    37,
    37,
    37,
    40,
    38,
    35,
    38,
    37,
    37,
    32,
    31,
    36,
    28,
    34,
    41,
    34,
    41,
    40,
    30,
    31,
    37,
    40,
    39,
    37,
    36,
    37,
    41,
    40,
    36,
    37,
    37,
    47,
    38,
    44,
    35,
    37,
    36,
    36,
    36,
    31,
    41,
    44,
    38,
    41,
    44,
    38,
    28,
    29,
    27,
    25,
    29,
    22,
    23,
    28,
    24,
    23,
    24,
    23,
    23,
    21,
    21,
    20,
    22,
    20,
    25,
    22,
    20,
    32,
    36,
    38,
    41,
    39,
    28,
    21,
    28,
    21,
    24,
    22,
    23,
    24,
    23,
    21,
    21,
    24,
    22,
    26,
    25,
    29,
    24,
    28,
    31,
    36,
    32,
    37,
    44,
    51,
    49,
    48,
    42
   ],
   "ref": {
    "video_path": "test/videos/000457.mp4",
    "source": "eval.jsonl",
    "line_1based": 457,
    "events": [
     {
      "event_id": "DIALOGUE_1",
      "type": "dialogue",
      "time_range": [
       0.0,
       5.5
      ],
      "content": {
       "speaker": "unseen male commentators",
       "line": "We may have a battle over the lead here. There we go, they're coming up with the checkered flag in the hand of our starter Joe. Look at this.",
       "description": "Two unseen male commentators provide fast-paced narration for an outdoor go-kart race, their voices rising in excitement as the competitors approach the finish line."
      }
     },
     {
      "event_id": "SFX_1",
      "type": "sfx",
      "time_range": [
       5.0,
       10.0
      ],
      "content": {
       "description": "The loud, high-pitched buzzing of small go-kart engines accelerating, followed abruptly by a harsh metallic scrape, a sharp impact, and heavy tumbling thuds as a kart violently crashes into the track's safety barriers."
      }
     },
     {
      "event_id": "DIALOGUE_2",
      "type": "dialogue",
      "time_range": [
       6.5,
       9.5
      ],
      "content": {
       "speaker": "unseen spectators",
       "line": "Oh! Oh!",
       "description": "Multiple unseen individuals exclaiming loudly in sudden shock and alarm, reacting immediately to the visible go-kart crash on the outdoor track."
      }
     },
     {
      "event_id": "SFX_2",
      "type": "sfx",
      "time_range": [
       10.0,
       19.5
      ],
      "content": {
       "description": "The echoing, high-pitched mechanical whine of an indoor go-kart moving across a glossy concrete floor, culminating in a sharp, prolonged squeal of rubber tires as the kart brakes aggressively and skids to a sudden stop."
      }
     }
    ]
   },
   "notes": [
    "两名画外男声用英语解说比赛，谈到争先、方格旗和终点。",
    "室外赛车引擎声升高，随后有刮擦、撞击和翻滚声。",
    "画外多人连续惊呼。参考将他们归为观众。",
    "室内马达声有回响，刹车时轮胎摩擦声尖锐并持续。"
   ],
   "shots": [
    {
     "shot_id": "shot_1",
     "time_range": [
      0.0,
      7.5
     ],
     "shot_transfer": "Opening shot revealing an outdoor go-kart track in [SCENE_1].",
     "visual_description": [
      {
       "sub_shot_time": [
        0.0,
        7.5
       ],
       "sub_shot_content": "[SCENE_1], a wide shot of a wet outdoor asphalt go-kart track featuring large reflecting puddles, a prominent white curved line on the ground, orange traffic cones, and bright yellow safety barriers, with red-roofed buildings and rolling green hills in the background."
      },
      {
       "sub_shot_time": [
        0.0,
        3.3
       ],
       "sub_shot_content": "A person wearing a grey shirt and dark shorts walks away from the camera along a thick white curved line painted on the wet asphalt, while another person in an orange shirt stands near a parked ATV on the right."
      },
      {
       "sub_shot_time": [
        3.3,
        6.0
       ],
       "sub_shot_content": "The camera steadily pans to the left, following the curved white line and the layout of the track, revealing more orange traffic cones and the wet surface reflecting the sky."
      },
      {
       "sub_shot_time": [
        6.0,
        7.5
       ],
       "sub_shot_content": "[PERSON_1] comes into view from the left side of the frame. He stands beside the track, wearing a bright yellow shirt and dark gray-blue pants."
      },
      {
       "sub_shot_time": [
        6.5,
        7.5
       ],
       "sub_shot_content": "[PERSON_1] stands still on the wet asphalt, holding a checkered flag vertically in their right hand."
      },
      {
       "sub_shot_time": [
        6.5,
        7.5
       ],
       "sub_shot_content": "A cluster of low-riding go-karts speeds rapidly into the frame from the right side, racing closely together towards the line of yellow and pink safety barriers."
      }
     ],
     "camera": {
      "shot_type": "wide_shot",
      "angle": "eye level",
      "movement": "pan"
     },
     "active_events": [
      "DIALOGUE_1",
      "SFX_1",
      "DIALOGUE_2"
     ],
     "references_in_shot": [
      "SCENE_1",
      "PERSON_1"
     ]
    },
    {
     "shot_id": "shot_2",
     "time_range": [
      7.5,
      8.8
     ],
     "shot_transfer": "Continuous shot with the camera rapidly panning left to follow the crashing karts.",
     "visual_description": [
      {
       "sub_shot_time": [
        7.5,
        8.8
       ],
       "sub_shot_content": "[SCENE_1], wide shot characterized by significant motion blur as the camera whips rapidly to the left to follow the fast-moving karts."
      },
      {
       "sub_shot_time": [
        7.5,
        8.8
       ],
       "sub_shot_content": "Multiple go-karts violently collide with the yellow and pink safety barriers, forcefully displacing the barriers and causing them to slide across the asphalt."
      },
      {
       "sub_shot_time": [
        8.1,
        8.8
       ],
       "sub_shot_content": "[PERSON_2] is violently ejected forward from their go-kart, tumbling head-over-heels aggressively across the paved surface past the scattering safety barriers."
      }
     ],
     "camera": {
      "shot_type": "wide_shot",
      "angle": "eye level",
      "movement": "rapid pan left"
     },
     "active_events": [
      "SFX_1",
      "DIALOGUE_2"
     ],
     "references_in_shot": [
      "SCENE_1",
      "PERSON_2"
     ]
    },
    {
     "shot_id": "shot_3",
     "time_range": [
      8.8,
      10.1
     ],
     "shot_transfer": "Hard cut to a different, wider angle of the crash aftermath in [SCENE_1].",
     "visual_description": [
      {
       "sub_shot_time": [
        8.8,
        10.1
       ],
       "sub_shot_content": "[SCENE_1], static wide shot from a slightly elevated angle showing the chaotic aftermath of the crash on the track, with red-roofed buildings and parked vehicles clearly visible in the background."
      },
      {
       "sub_shot_time": [
        8.8,
        10.1
       ],
       "sub_shot_content": "[PERSON_2] continues to roll and slide near the yellow safety barrier."
      },
      {
       "sub_shot_time": [
        9.2,
        10.1
       ],
       "sub_shot_content": "Another driver appears from the right side and quickly passes by the collision scene."
      }
     ],
     "camera": {
      "shot_type": "wide_shot",
      "angle": "eye level",
      "movement": "static"
     },
     "active_events": [
      "SFX_1",
      "DIALOGUE_2"
     ],
     "references_in_shot": [
      "SCENE_1",
      "PERSON_2"
     ]
    },
    {
     "shot_id": "shot_4",
     "time_range": [
      10.1,
      20.1
     ],
     "shot_transfer": "Hard cut from the outdoor track to an indoor go-kart facility in [SCENE_2].",
     "visual_description": [
      {
       "sub_shot_time": [
        10.1,
        20.1
       ],
       "sub_shot_content": "[SCENE_2], static wide to medium shot of a glossy concrete floor inside an industrial building, with several dark parked go-karts lined up in the foreground on the left."
      },
      {
       "sub_shot_time": [
        10.1,
        10.6
       ],
       "sub_shot_content": "The indoor track lane bordered by safety barriers remains temporarily empty of moving vehicles, with the glossy floor reflecting the ambient light."
      },
      {
       "sub_shot_time": [
        10.6,
        13.5
       ],
       "sub_shot_content": "[OBJECT_1], driven by [PERSON_3], appears from the far right background, accelerating smoothly and driving rapidly towards the camera along the glossy track."
      },
      {
       "sub_shot_time": [
        13.5,
        15.8
       ],
       "sub_shot_content": "[OBJECT_1] brakes sharply, its wheels locking up and causing the kart to skid sideways and rotate slightly left across the glossy concrete floor."
      },
      {
       "sub_shot_time": [
        15.8,
        19.0
       ],
       "sub_shot_content": "[OBJECT_1] slides to a complete halt directly behind and alongside the line of parked go-karts on the left side of the frame."
      },
      {
       "sub_shot_time": [
        19.0,
        20.1
       ],
       "sub_shot_content": "[PERSON_3], wearing a black helmet and a racing jacket, sits motionless inside [OBJECT_1], turning his head back and raising his right thumb."
      }
     ],
     "camera": {
      "shot_type": "wide_shot",
      "angle": "eye level",
      "movement": "static"
     },
     "active_events": [
      "SFX_2"
     ],
     "references_in_shot": [
      "SCENE_2",
      "OBJECT_1",
      "PERSON_3"
     ]
    }
   ],
   "visual": [
    "潮湿的室外车道上有路锥、白色弧线和水洼。镜头左移到黄衣旗手，几辆小车从右侧入画。",
    "镜头跟着车向左转。车撞上防护块，一名车手被甩出并翻滚。",
    "较宽的画面中，车手仍在防护块旁翻滚，另一辆车从右侧经过。",
    "镜头切到室内。车辆从远处驶来，刹车、侧滑、旋转，停在左侧车列中。参考还写到车手回头并竖起右手拇指。"
   ],
   "entities": [
    [
     "PERSON_1",
     "室外赛道的工作人员。"
    ],
    [
     "PERSON_2",
     "撞车时被甩出的室外车手。"
    ],
    [
     "PERSON_3",
     "驶入室内停车区的车手。"
    ],
    [
     "OBJECT_1",
     "室内车手驾驶的卡丁车。"
    ],
    [
     "SCENE_1",
     "雨后的室外赛道。"
    ],
    [
     "SCENE_2",
     "工业建筑内的卡丁车场。"
    ]
   ],
   "prediction": {
    "id": "000457",
    "title": "卡丁车的两个弯道",
    "duration": 20.187,
    "entities": [
     "室外赛道有积水、橙色路锥、红黄防护块和一名黄衣挥旗者。",
     "室外有小型赛车和戴头盔的车手。",
     "室内车道左边停着数辆黑色卡丁车，前景车号为 13，来车侧面有 14。"
    ],
    "visual": [
     [
      0,
      1.65,
      "室外",
      "镜头由黄框、桌子和线缆向左扫开，露出积水、橙色路锥和远处的红房子。"
     ],
     [
      1.65,
      5.75,
      "等车",
      "画面右侧有站立的人和一辆四轮车，地面水洼映出人影。镜头继续左移，一名灰衣人沿着弧形白线走。"
     ],
     [
      5.75,
      8.17,
      "过旗",
      "黄衣人挥动黑白格旗。低矮的赛车从画面右侧往左驶过旗手，镜头跟着车快速向左摇。"
     ],
     [
      8.17,
      10.11,
      "撞上护栏",
      "在弯道附近，一辆车冲入红黄防护块，多个黄色块被撞飞，有人和车翻滚。另一辆车仍在前景沿弯道通过。"
     ],
     [
      10.11,
      13.47,
      "室内",
      "硬切到室内固定机位，左前景是空的 13 号卡丁车，车道延伸至远处的亮门，右侧有连续护栏。"
     ],
     [
      13.47,
      16.38,
      "驶近",
      "戴头盔的车手从远处驶来。车身在接近镜头时横转，车手的背朝向镜头，车还在向近处滑。"
     ],
     [
      16.38,
      18.77,
      "旋转入列",
      "车辆继续转向，侧面露出 14 号。它滑向画面左侧，停到 13 号车后方一列车的空位。"
     ],
     [
      18.77,
      20.18,
      "停住",
      "车手坐在车内转头，画面右侧的通道空了。"
     ]
    ],
    "sound": [
     [
      0,
      2.49,
      "解说",
      "一名英语男声说前方可能要争夺领先位置，声音有扩音般的粗糙感。"
     ],
     [
      2.12,
      5.92,
      "解说",
      "另一道男声插进来，提到接近终点和方格旗。两人短暂重叠，语速加快。"
     ],
     [
      4.39,
      10.11,
      "引擎",
      "持续的高转速嗡鸣逐渐压过人声，随赛车经过而起伏。撞到防护块时没能分清独立的撞击声。"
     ],
     [
      6.29,
      9.85,
      "惊呼",
      "有人喊“Look at this!”，随后连续惊呼，几道声音叠在发动机声上。"
     ],
     [
      10.11,
      20.16,
      "室内车声",
      "解说骤停，改为带空间回响的马达和摩擦声。车驶来时音量增大，后半段减弱。"
     ],
     [
      14.49,
      17.87,
      "摩擦",
      "随车辆转向出现一阵明显的尖锐长响，接着有数次较短的吱声，像轮胎摩擦地面。"
     ],
     [
      19.07,
      19.49,
      "短声",
      "停下后又有一声短促高音，声源不确定。"
     ]
    ]
   },
   "comparison": [
    [
     "观察点",
     "官方标注",
     "独立视听描述",
     "核对结果"
    ],
    [
     "室外过旗",
     "6.50–7.50 秒，车辆入画",
     "5.75–8.17 秒，先出现旗手，随后赛车通过",
     "两边切分对象不同，不能直接用起点差认定误差。"
    ],
    [
     "撞车",
     "8.10 秒起车手被甩出，8.80 秒另起一镜",
     "8.17–10.11 秒，合为一个过程",
     "识别到撞车和第二辆车，未独立划出 8.80 秒的镜头。引擎与惊呼重叠，未分辨出金属撞击的独立声源。"
    ],
    [
     "室内切换",
     "画面 10.10 秒，声音 10.00 秒",
     "画面及声音约 10.11 秒",
     "画面边界晚约 0.01 秒，室内车声晚约 0.11 秒。"
    ],
    [
     "车驶入画面",
     "10.60 秒已可见远处来车",
     "13.47 秒起明确记录驶近",
     "漏记远处来车约 2.87 秒。"
    ],
    [
     "片尾",
     "回头并竖起右手拇指",
     "只记下回头",
     "独立稿漏记手势，现有画面也难确认手指姿态。"
    ]
   ],
   "note": "左侧用官方的四个镜头，右侧用独立记录的八段动作。一个镜头可以包含多个动作，段数不同不直接等于答错。"
  }
 }
};
