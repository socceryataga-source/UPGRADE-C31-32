const QUESTION_SETS = [
  {
    "id": "upgrade-22",
    "label": "第22回 ①＋②",
    "title": "副詞でつかむ熟語／重要熟語の整理",
    "range": "UPGRADE 31・32",
    "questions": [
      {
        "id": 1,
        "sourceSet": "①",
        "sourceNo": 4,
        "text": "If you wish to do it, I won't stand （　）.",
        "choices": [
          "on your way",
          "in your way",
          "your way",
          "ahead of you",
          "up for you"
        ],
        "answer": 1,
        "translation": "君がそうしたいのなら、邪魔だてはしないよ。",
        "tip": "stand in one's way = 「〜の邪魔をする」。"
      },
      {
        "id": 2,
        "sourceSet": "①",
        "sourceNo": 5,
        "text": "Alan （　） not going on the trip.",
        "choices": [
          "ended up",
          "ended with",
          "wanted",
          "wanted to"
        ],
        "answer": 0,
        "translation": "アランは結局その旅行に行かないことになった。",
        "tip": "end up -ing = 「結局〜することになる」。"
      },
      {
        "id": 3,
        "sourceSet": "①",
        "sourceNo": 6,
        "text": "What kind of home was he raised in?\n= Where was he （　）?",
        "choices": [
          "brought up",
          "grown up",
          "held up",
          "taken up"
        ],
        "answer": 0,
        "translation": "彼はどんな家庭で育てられましたか。＝彼はどこで育ちましたか。",
        "tip": "bring up A = 「Aを育てる」。受動で be brought up = 「育つ」。"
      },
      {
        "id": 4,
        "sourceSet": "①",
        "sourceNo": 7,
        "text": "When she heard he was sick, she sent him some flowers to try and cheer him （　）.",
        "choices": [
          "away",
          "down",
          "out",
          "up"
        ],
        "answer": 3,
        "translation": "彼が病気だと聞いて、彼女は元気づけようと花を送った。",
        "tip": "cheer A up = 「Aを元気づける」。"
      },
      {
        "id": 5,
        "sourceSet": "①",
        "sourceNo": 8,
        "text": "I waited for two hours at the station but he never （　）.",
        "choices": [
          "turned in",
          "showed up",
          "appeared on",
          "arrived on"
        ],
        "answer": 1,
        "translation": "駅で2時間待ったが、彼は結局現れなかった。",
        "tip": "show up = 「現れる／姿を見せる」。"
      },
      {
        "id": 6,
        "sourceSet": "①",
        "sourceNo": 9,
        "text": "He played the violin so well that he （　） from all the other musicians in the room.",
        "choices": [
          "got down",
          "sat down",
          "stayed out",
          "stood out"
        ],
        "answer": 3,
        "translation": "彼はバイオリンがとても上手で、部屋にいた他の音楽家たちの中で際立っていた。",
        "tip": "stand out = 「目立つ／際立つ」。"
      },
      {
        "id": 7,
        "sourceSet": "①",
        "sourceNo": 10,
        "text": "The comedy skit was so funny that I （　） laughing.",
        "choices": [
          "burst up",
          "burst out",
          "busted up",
          "sat up"
        ],
        "answer": 1,
        "translation": "そのコメディー寸劇があまりに面白くて、私は突然笑い出した。",
        "tip": "burst out -ing = 「突然〜し始める」。burst out laughing。"
      },
      {
        "id": 8,
        "sourceSet": "①",
        "sourceNo": 11,
        "text": "As the teacher spoke in a low voice, I couldn't （　） what she said.",
        "choices": [
          "hold back",
          "keep in",
          "make out",
          "take over"
        ],
        "answer": 2,
        "translation": "先生が小さな声で話したので、何と言ったのか聞き取れなかった。",
        "tip": "make out = 「理解する／聞き取る／見分ける」。"
      },
      {
        "id": 9,
        "sourceSet": "①",
        "sourceNo": 12,
        "text": "The angles of a triangle always （　） 180 degrees.",
        "choices": [
          "add up to",
          "catch up with",
          "gain access to",
          "make up for"
        ],
        "answer": 0,
        "translation": "三角形の内角の和は常に180度になる。",
        "tip": "add up to = 「合計で〜になる」。"
      },
      {
        "id": 10,
        "sourceSet": "①",
        "sourceNo": 13,
        "text": "What a mess! Please （　） your toys, Akira.",
        "choices": [
          "hang up",
          "play off",
          "put away",
          "take away"
        ],
        "answer": 2,
        "translation": "なんて散らかっているの！おもちゃを片づけなさい、アキラ。",
        "tip": "put away = 「片づける／しまう」。"
      },
      {
        "id": 11,
        "sourceSet": "①",
        "sourceNo": 14,
        "text": "He （　） up for a yoga class which will start next week.",
        "choices": [
          "sat",
          "signed",
          "spoke",
          "stood"
        ],
        "answer": 1,
        "translation": "彼は来週始まるヨガ教室に申し込んだ。",
        "tip": "sign up for A = 「Aに申し込む」。"
      },
      {
        "id": 12,
        "sourceSet": "①",
        "sourceNo": 15,
        "text": "Tom （　） her by the hand.",
        "choices": [
          "kissed",
          "hit",
          "caught",
          "shot"
        ],
        "answer": 2,
        "translation": "トムは彼女の手をつかんだ。",
        "tip": "catch 人 by the hand = 「人の手をつかむ」。"
      },
      {
        "id": 13,
        "sourceSet": "①",
        "sourceNo": 16,
        "text": "The story sounds too good to be （　）. You should be careful.",
        "choices": [
          "correct",
          "out",
          "realized",
          "true"
        ],
        "answer": 3,
        "translation": "その話はうますぎて本当とは思えない。気をつけた方がいい。",
        "tip": "too good to be true = 「うますぎて本当とは思えない」。"
      },
      {
        "id": 14,
        "sourceSet": "①",
        "sourceNo": 17,
        "text": "He knows it thoroughly.\n= He has learnt it by （　）.",
        "choices": [
          "head",
          "heart",
          "face",
          "mind"
        ],
        "answer": 1,
        "translation": "彼はそれを完全に知っている。＝彼はそれを暗記している。",
        "tip": "learn A by heart = 「Aを暗記する」。"
      },
      {
        "id": 15,
        "sourceSet": "①",
        "sourceNo": 18,
        "text": "A: What do you think of the manager's new plan, Paul?\nB: （　）, I don't think it is going to work.",
        "choices": [
          "At the last minute",
          "At the same time",
          "Between you and me",
          "On the other hand"
        ],
        "answer": 2,
        "translation": "A：部長の新しい計画をどう思う、ポール？\nB：ここだけの話、うまくいかないと思う。",
        "tip": "between you and me = 「ここだけの話」。"
      },
      {
        "id": 16,
        "sourceSet": "①",
        "sourceNo": 19,
        "text": "A: How do you （　） your living?\nB: I'm a nurse.",
        "choices": [
          "earn",
          "act",
          "do",
          "become"
        ],
        "answer": 0,
        "translation": "A：どうやって生計を立てていますか。\nB：看護師です。",
        "tip": "earn one's living = 「生計を立てる」。"
      },
      {
        "id": 17,
        "sourceSet": "①",
        "sourceNo": 20,
        "text": "She speaks French extremely well.\n= She has a good （　） of French.",
        "choices": [
          "command",
          "order",
          "sense",
          "memory",
          "fluency"
        ],
        "answer": 0,
        "translation": "彼女はフランス語をとても上手に話す。＝彼女はフランス語をよく使いこなせる。",
        "tip": "have a good command of A = 「Aを自由に使いこなす」。"
      },
      {
        "id": 18,
        "sourceSet": "①",
        "sourceNo": 21,
        "text": "It was hard for the old woman to （　） her way back home.",
        "choices": [
          "make",
          "need",
          "observe",
          "solve"
        ],
        "answer": 0,
        "translation": "その老婦人にとって、家まで何とか戻るのは大変だった。",
        "tip": "make one's way = 「進む／何とかたどり着く」。"
      },
      {
        "id": 19,
        "sourceSet": "①",
        "sourceNo": 22,
        "text": "I thought Jason was arrested and Brian wasn't, but the fact is the other way （　）.",
        "choices": [
          "around",
          "out",
          "over",
          "up"
        ],
        "answer": 0,
        "translation": "ジェイソンが逮捕されてブライアンはされなかったと思っていたが、実際は逆だった。",
        "tip": "the other way around = 「逆に／あべこべに」。"
      },
      {
        "id": 20,
        "sourceSet": "①",
        "sourceNo": 23,
        "text": "A: Didn't I see you at the movie last night?\nB: （　）",
        "choices": [
          "No way! I was studying for the test.",
          "Yes, I was at home studying for the test.",
          "I didn't see you. I went the night before last.",
          "I doubt it. The movie wasn't very interesting."
        ],
        "answer": 0,
        "translation": "A：昨日の夜、映画館で君を見なかった？\nB：まさか！テスト勉強をしていたよ。",
        "tip": "No way! = 「まさか！／絶対に違う！」。強い否定を表す口語表現。"
      },
      {
        "id": 21,
        "sourceSet": "②",
        "sourceNo": 4,
        "text": "If you wish to do it, I won't stand （　）.",
        "choices": [
          "on your way",
          "in your way",
          "your way",
          "ahead of you",
          "up for you"
        ],
        "answer": 1,
        "translation": "君がそうしたいのなら、邪魔だてはしないよ。",
        "tip": "stand in one's way = 「〜の邪魔をする」。"
      },
      {
        "id": 22,
        "sourceSet": "②",
        "sourceNo": 5,
        "text": "The smaller languages of the world will die （　）.",
        "choices": [
          "all",
          "out",
          "outside",
          "absolutely"
        ],
        "answer": 1,
        "translation": "世界の小規模な言語は消滅していくだろう。",
        "tip": "die out = 「絶滅する／消滅する」。"
      },
      {
        "id": 23,
        "sourceSet": "②",
        "sourceNo": 6,
        "text": "Alan （　） not going on the trip.",
        "choices": [
          "ended up",
          "ended with",
          "wanted",
          "wanted to"
        ],
        "answer": 0,
        "translation": "アランは結局その旅行に行かないことになった。",
        "tip": "end up -ing = 「結局〜することになる」。"
      },
      {
        "id": 24,
        "sourceSet": "②",
        "sourceNo": 7,
        "text": "What kind of home was he raised in?\n= Where was he （　）?",
        "choices": [
          "brought up",
          "grown up",
          "held up",
          "taken up"
        ],
        "answer": 0,
        "translation": "彼はどんな家庭で育てられましたか。＝彼はどこで育ちましたか。",
        "tip": "be brought up = 「育てられる／育つ」。"
      },
      {
        "id": 25,
        "sourceSet": "②",
        "sourceNo": 8,
        "text": "Please continue the good work.\n= Please （　） the good work.",
        "choices": [
          "repeat on",
          "keep up",
          "endure with",
          "remain to"
        ],
        "answer": 1,
        "translation": "その調子で良い仕事を続けてください。",
        "tip": "keep up A = 「Aを続ける／維持する」。"
      },
      {
        "id": 26,
        "sourceSet": "②",
        "sourceNo": 9,
        "text": "This report will be good. （　） working. You're almost finished.",
        "choices": [
          "Try on",
          "Come on",
          "Keep on",
          "From now on"
        ],
        "answer": 2,
        "translation": "このレポートは良くなるよ。そのまま続けて。もうすぐ終わるよ。",
        "tip": "keep on -ing = 「〜し続ける」。"
      },
      {
        "id": 27,
        "sourceSet": "②",
        "sourceNo": 10,
        "text": "（　） the meaning of this word in the dictionary.",
        "choices": [
          "Attempt",
          "Try",
          "Look up",
          "Search up"
        ],
        "answer": 2,
        "translation": "この単語の意味を辞書で調べなさい。",
        "tip": "look up A = 「Aを辞書などで調べる」。"
      },
      {
        "id": 28,
        "sourceSet": "②",
        "sourceNo": 11,
        "text": "He played the violin so well that he （　） from all the other musicians in the room.",
        "choices": [
          "got down",
          "sat down",
          "stayed out",
          "stood out"
        ],
        "answer": 3,
        "translation": "彼はバイオリンがとても上手で、他の音楽家たちの中で際立っていた。",
        "tip": "stand out = 「目立つ／際立つ」。"
      },
      {
        "id": 29,
        "sourceSet": "②",
        "sourceNo": 12,
        "text": "Tom has got to work hard to （　） with the others.",
        "choices": [
          "catch up",
          "put down",
          "keep off",
          "make do"
        ],
        "answer": 0,
        "translation": "トムは他の人たちに追いつくため、一生懸命取り組まなければならない。",
        "tip": "catch up with A = 「Aに追いつく」。"
      },
      {
        "id": 30,
        "sourceSet": "②",
        "sourceNo": 13,
        "text": "The comedy skit was so funny that I （　） laughing.",
        "choices": [
          "burst up",
          "burst out",
          "busted up",
          "sat up"
        ],
        "answer": 1,
        "translation": "そのコメディー寸劇があまりに面白くて、私は突然笑い出した。",
        "tip": "burst out laughing = 「突然笑い出す」。"
      },
      {
        "id": 31,
        "sourceSet": "②",
        "sourceNo": 14,
        "text": "History begins when events are （　）.",
        "choices": [
          "varied",
          "material",
          "reflected",
          "written down"
        ],
        "answer": 3,
        "translation": "歴史は、出来事が書き記されたときに始まる。",
        "tip": "write down = 「書き留める／記録する」。受動で be written down。"
      },
      {
        "id": 32,
        "sourceSet": "②",
        "sourceNo": 15,
        "text": "What a mess! Please （　） your toys, Akira.",
        "choices": [
          "hang up",
          "play off",
          "put away",
          "take away"
        ],
        "answer": 2,
        "translation": "なんて散らかっているの！おもちゃを片づけなさい、アキラ。",
        "tip": "put away = 「片づける」。"
      },
      {
        "id": 33,
        "sourceSet": "②",
        "sourceNo": 16,
        "text": "He （　） me of telling a lie.",
        "choices": [
          "charged",
          "blamed",
          "criticized",
          "accused"
        ],
        "answer": 3,
        "translation": "彼は私がうそをついたと非難した。",
        "tip": "accuse A of -ing = 「Aを〜したことで非難する」。"
      },
      {
        "id": 34,
        "sourceSet": "②",
        "sourceNo": 17,
        "text": "Kanazawa was Yoko's home town, so she was （　） with every corner of the old city.",
        "choices": [
          "famous",
          "well-known",
          "familiar",
          "friends"
        ],
        "answer": 2,
        "translation": "金沢はヨーコの故郷だったので、彼女は旧市街の隅々までよく知っていた。",
        "tip": "be familiar with A = 「Aをよく知っている」。"
      },
      {
        "id": 35,
        "sourceSet": "②",
        "sourceNo": 18,
        "text": "She didn't like George （　）, but they get on fine now.",
        "choices": [
          "at first",
          "firstly",
          "for the first time",
          "first time"
        ],
        "answer": 0,
        "translation": "彼女は最初ジョージが好きではなかったが、今では仲良くやっている。",
        "tip": "at first = 「最初は」。for the first time = 「初めて」。"
      },
      {
        "id": 36,
        "sourceSet": "②",
        "sourceNo": 19,
        "text": "He knows it thoroughly.\n= He has learnt it by （　）.",
        "choices": [
          "head",
          "heart",
          "face",
          "mind"
        ],
        "answer": 1,
        "translation": "彼はそれを完全に知っている。＝彼はそれを暗記している。",
        "tip": "by heart = 「暗記して」。"
      },
      {
        "id": 37,
        "sourceSet": "②",
        "sourceNo": 20,
        "text": "A: What do you think of the manager's new plan, Paul?\nB: （　）, I don't think it is going to work.",
        "choices": [
          "At the last minute",
          "At the same time",
          "Between you and me",
          "On the other hand"
        ],
        "answer": 2,
        "translation": "A：部長の新しい計画をどう思う、ポール？\nB：ここだけの話、うまくいかないと思う。",
        "tip": "between you and me = 「ここだけの話」。"
      },
      {
        "id": 38,
        "sourceSet": "②",
        "sourceNo": 21,
        "text": "Why didn't you do it （　） I told you?",
        "choices": [
          "how",
          "exactly",
          "the way",
          "the sense"
        ],
        "answer": 2,
        "translation": "どうして私が言ったとおりにやらなかったのですか。",
        "tip": "the way + S V = 「SがVするやり方／〜するように」。"
      },
      {
        "id": 39,
        "sourceSet": "②",
        "sourceNo": 22,
        "text": "I thought Jason was arrested and Brian wasn't, but the fact is the other way （　）.",
        "choices": [
          "around",
          "out",
          "over",
          "up"
        ],
        "answer": 0,
        "translation": "ジェイソンが逮捕されてブライアンはされなかったと思っていたが、実際は逆だった。",
        "tip": "the other way around = 「逆に」。"
      },
      {
        "id": 40,
        "sourceSet": "②",
        "sourceNo": 23,
        "text": "A: Didn't I see you at the movie last night?\nB: （　）",
        "choices": [
          "No way! I was studying for the test.",
          "Yes, I was at home studying for the test.",
          "I didn't see you. I went the night before last.",
          "I doubt it. The movie wasn't very interesting."
        ],
        "answer": 0,
        "translation": "A：昨日の夜、映画館で君を見なかった？\nB：まさか！テスト勉強をしていたよ。",
        "tip": "No way! = 「まさか！／絶対に違う！」。"
      }
    ]
  }
];
