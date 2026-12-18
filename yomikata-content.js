/* =============================================================================
   読み方 Yomikata — CONTENT
   Everything Genki-specific lives here. yomikata.html is the engine and never
   needs editing to add a lesson.

   ---------------------------------------------------------------------------
   ADDING A LESSON
   ---------------------------------------------------------------------------
   1. Add a block below:  lessons[24] = [ …kanji… ];
      The lesson picker builds itself from whatever keys exist here.
   2. Each kanji:
        {ch:'漢', mn:'meaning', on:['オン…'], kun:['くん…'], words:[ …words… ]}
      on / kun are the readings Genki prints with ▶ and ▷. Either may be [].
   3. Each word:
        ['書かれた形', 'せ.ぐ.めん.と', 'english meaning', true?]
      - The reading is SEGMENTED PER CHARACTER with '.' — one segment per
        character of the written form, okurigana and kana included:
            音楽    → おん.がく          (2 chars, 2 segments)
            楽しい  → たの.し.い         (3 chars, 3 segments)
            お弁当  → お.べん.とう       (3 chars, 3 segments)
        This is what powers furigana, per-kanji hints, and the decoys.
      - The 4th field is optional: true marks an exception worth extra praise
        (rendaku, an irregular or rare reading, kun inside a compound…).
   4. RULE: the segment sitting on the kanji itself MUST appear in that kanji's
      on or kun list, or the quiz modes would have no correct answer. Skip
      entries Genki lists with a reading it doesn't teach (梅雨 つゆ, 今朝 けさ,
      上手な じょうずな) and anything written in katakana (香港, テニス部).
   5. Run  yomikataCheck()  in the browser console — it validates everything
      here and prints any problems.

   Optional extras, all keyed so they can be filled in later:
   - other        : meanings for non-lesson kanji, so hints work on every char
   - otherKun     : 'kanji+reading' pairs where a non-lesson kanji's reading is
                    kun'yomi; anything not listed is treated as on'yomi
   - why          : one line per word explaining why those kanji make that word
   - highlighted  : words highlighted in the textbook (the Pronunciations
                    slideshow can stick to just these; stars are editable in-app)
   - sentences    : ['…markup…', 'english', hubKanji, hubReading, lesson]
                    [chunk|reading] = tappable furigana, [chunk|reading|*] = the
                    word being quizzed.
   - stories      : {lesson, t, en, s:'…same markup…', tr:'full translation'}
                    One per lesson for Story time, using every highlighted word
                    of that lesson. [chunk|reading|*] marks a highlighted word;
                    [chunk|reading|*base] marks one in another form, e.g.
                    [見ました|みました|*見る], so its meaning can be looked up.
   ============================================================================= */

window.YOMIKATA_CONTENT = (function () {
  const lessons = {};

  /* ---------- Lesson 3 (読み書き編 pp.304–305) ---------- */
  lessons[3] = [
  {ch:'一',mn:'one',on:['いち','いっ'],kun:['ひと'],words:[['一','いち','one'],['一時','いち.じ',"one o'clock"],['一年生','いち.ねん.せい','first-year student'],['一分','いっ.ぷん','one minute'],['一つ','ひと.つ','one (thing)']]},
  {ch:'二',mn:'two',on:['に'],kun:['ふた'],words:[['二','に','two'],['二時','に.じ',"two o'clock"],['二年生','に.ねん.せい','second-year student'],['二つ','ふた.つ','two (things)'],['二日間','ふつ.か.かん','two days',true]]},
  {ch:'三',mn:'three',on:['さん'],kun:['みっ'],words:[['三','さん','three'],['三時','さん.じ',"three o'clock"],['三年生','さん.ねん.せい','third-year student'],['三月','さん.がつ','March'],['三つ','みっ.つ','three (things)']]},
  {ch:'四',mn:'four',on:['し'],kun:['よん','よ','よっ'],words:[['四','よん','four'],['四時','よ.じ',"four o'clock"],['四年生','よ.ねん.せい','fourth-year student'],['四月','し.がつ','April'],['四つ','よっ.つ','four (things)']]},
  {ch:'五',mn:'five',on:['ご'],kun:['いつ'],words:[['五','ご','five'],['五時','ご.じ',"five o'clock"],['五月','ご.がつ','May'],['五歳','ご.さい','five years old'],['五つ','いつ.つ','five (things)']]},
  {ch:'六',mn:'six',on:['ろく','ろっ'],kun:['むっ'],words:[['六','ろく','six'],['六時','ろく.じ',"six o'clock"],['六百','ろっ.ぴゃく','six hundred'],['六分','ろっ.ぷん','six minutes'],['六つ','むっ.つ','six (things)']]},
  {ch:'七',mn:'seven',on:['しち'],kun:['なな'],words:[['七','しち','seven'],['七時','しち.じ',"seven o'clock"],['七月','しち.がつ','July'],['七つ','なな.つ','seven (things)'],['七人','なな.にん','seven people']]},
  {ch:'八',mn:'eight',on:['はち','はっ'],kun:['やっ'],words:[['八','はち','eight'],['八時','はち.じ',"eight o'clock"],['八百','はっ.ぴゃく','eight hundred'],['八歳','はっ.さい','eight years old'],['八つ','やっ.つ','eight (things)']]},
  {ch:'九',mn:'nine',on:['きゅう','く'],kun:['ここの'],words:[['九','きゅう','nine'],['九時','く.じ',"nine o'clock"],['九月','く.がつ','September'],['九歳','きゅう.さい','nine years old'],['九つ','ここの.つ','nine (things)']]},
  {ch:'十',mn:'ten',on:['じゅう','じゅっ','じっ'],kun:['とお'],words:[['十','じゅう','ten'],['十時','じゅう.じ',"ten o'clock"],['十月','じゅう.がつ','October'],['十歳','じゅっ.さい','ten years old']]},
  {ch:'百',mn:'hundred',on:['ひゃく','びゃく','ぴゃく'],kun:[],words:[['百','ひゃく','hundred'],['三百','さん.びゃく','three hundred'],['六百','ろっ.ぴゃく','six hundred'],['八百','はっ.ぴゃく','eight hundred']]},
  {ch:'千',mn:'thousand',on:['せん','ぜん'],kun:[],words:[['千','せん','thousand'],['三千','さん.ぜん','three thousand'],['八千','はっ.せん','eight thousand'],['千円','せん.えん','one thousand yen']]},
  {ch:'万',mn:'ten thousand',on:['まん'],kun:[],words:[['一万','いち.まん','ten thousand'],['十万','じゅう.まん','one hundred thousand'],['百万','ひゃく.まん','one million']]},
  {ch:'円',mn:'yen; circle',on:['えん'],kun:['まる'],words:[['百円','ひゃく.えん','one hundred yen'],['円','えん','yen; circle'],['円高','えん.だか','strong yen'],['円い','まる.い','round']]},
  {ch:'時',mn:'time',on:['じ'],kun:['とき'],words:[['一時','いち.じ',"one o'clock"],['時間','じ.かん','time; hours'],['子どもの時','こ.ど.も.の.とき',"in one's childhood"],['時々','とき.どき','sometimes'],['時計','と.けい','watch; clock',true]]}
  ];

  /* ---------- Lesson 4 (読み書き編 pp.308–309) ---------- */
  lessons[4] = [
  {ch:'日',mn:'day; sun',on:['に','にち','にっ'],kun:['び','ひ','か'],words:[['日本','に.ほん','Japan'],['日曜日','にち.よう.び','Sunday'],['毎日','まい.にち','every day'],['母の日','はは.の.ひ',"Mother's Day"],['日記','にっ.き','diary'],['三日','みっ.か','three days']]},
  {ch:'本',mn:'book; basis',on:['ほん'],kun:['もと'],words:[['本','ほん','book'],['日本','に.ほん','Japan'],['日本語','に.ほん.ご','Japanese language'],['山本さん','やま.もと.さ.ん','Mr./Ms. Yamamoto']]},
  {ch:'人',mn:'person',on:['じん','にん'],kun:['ひと'],words:[['日本人','に.ほん.じん','Japanese people'],['一人で','ひと.り.で','alone',true],['この人','こ.の.ひと','this person'],['三人','さん.にん','three people']]},
  {ch:'月',mn:'moon; month',on:['げつ','がつ'],kun:['つき'],words:[['月曜日','げつ.よう.び','Monday'],['一月','いち.がつ','January'],['月','つき','moon'],['今月','こん.げつ','this month'],['一か月','いっ.か.げつ','one month']]},
  {ch:'火',mn:'fire',on:['か'],kun:['ひ','び'],words:[['火曜日','か.よう.び','Tuesday'],['火','ひ','fire'],['火山','か.ざん','volcano'],['花火','はな.び','fireworks'],['火星','か.せい','Mars']]},
  {ch:'水',mn:'water',on:['すい'],kun:['みず'],words:[['水曜日','すい.よう.び','Wednesday'],['水','みず','water'],['水泳','すい.えい','swimming'],['水道','すい.どう','water supply'],['水着','みず.ぎ','swimwear']]},
  {ch:'木',mn:'tree',on:['もく'],kun:['き'],words:[['木曜日','もく.よう.び','Thursday'],['木','き','tree'],['木村さん','き.むら.さ.ん','Mr./Ms. Kimura']]},
  {ch:'金',mn:'gold; money',on:['きん'],kun:['かね'],words:[['金曜日','きん.よう.び','Friday'],['お金','お.かね','money'],['料金','りょう.きん','charge; fee'],['お金持ち','お.かね.も.ち','rich person']]},
  {ch:'土',mn:'soil',on:['ど','と'],kun:['つち'],words:[['土曜日','ど.よう.び','Saturday'],['土','つち','soil'],['土地','と.ち','land'],['粘土','ねん.ど','clay']]},
  {ch:'曜',mn:'weekday',on:['よう'],kun:[],words:[['日曜日','にち.よう.び','Sunday'],['曜日','よう.び','day of the week']]},
  {ch:'上',mn:'up',on:['じょう'],kun:['うえ','のぼ'],words:[['上','うえ','top; above'],['上手な','じょう.ず.な','good at'],['屋上','おく.じょう','rooftop'],['上る','のぼ.る','to go up']]},
  {ch:'下',mn:'down',on:['か'],kun:['した','くだ'],words:[['下','した','under'],['地下鉄','ち.か.てつ','subway'],['下手な','へ.た.な','poor at',true],['下さい','くだ.さ.い','please give/do …']]},
  {ch:'中',mn:'middle',on:['ちゅう','じゅう'],kun:['なか'],words:[['中','なか','inside'],['中国','ちゅう.ごく','China'],['中学','ちゅう.がく','junior high school'],['一年中','いち.ねん.じゅう','all year around']]},
  {ch:'半',mn:'half',on:['はん'],kun:[],words:[['三時半','さん.じ.はん','half past three'],['半分','はん.ぶん','half'],['半年','はん.とし','half a year'],['半額','はん.がく','half price']]}
  ];

  /* ---------- Lesson 5 (読み書き編 pp.312–313) ---------- */
  lessons[5] = [
  {ch:'山',mn:'mountain',on:['さん'],kun:['やま'],words:[['山','やま','mountain'],['山川さん','やま.かわ.さ.ん','Mr./Ms. Yamakawa'],['富士山','ふ.じ.さん','Mt. Fuji']]},
  {ch:'川',mn:'river',on:[],kun:['かわ','がわ'],words:[['川','かわ','river'],['山川さん','やま.かわ.さ.ん','Mr./Ms. Yamakawa'],['小川さん','お.がわ.さ.ん','Mr./Ms. Ogawa']]},
  {ch:'元',mn:'origin',on:['げん','がん'],kun:['もと'],words:[['元気な','げん.き.な','fine; energetic'],['元日','がん.じつ','the first day of the year'],['地元','じ.もと','local']]},
  {ch:'気',mn:'spirit',on:['き'],kun:[],words:[['元気な','げん.き.な','fine; energetic'],['天気','てん.き','weather'],['電気','でん.き','electricity; light'],['気持ち','き.も.ち','feeling'],['人気','にん.き','popularity']]},
  {ch:'天',mn:'heaven',on:['てん'],kun:[],words:[['天気','てん.き','weather'],['天国','てん.ごく','heaven'],['天皇','てん.のう','Japanese emperor'],['天才','てん.さい','genius']]},
  {ch:'私',mn:'I; private',on:['し'],kun:['わたし'],words:[['私','わたし','I'],['私立大学','し.りつ.だい.がく','private university']]},
  {ch:'今',mn:'now',on:['こん'],kun:['いま'],words:[['今','いま','now'],['今日','きょ.う','today',true],['今晩','こん.ばん','tonight'],['今月','こん.げつ','this month']]},
  {ch:'田',mn:'rice field',on:[],kun:['た','だ'],words:[['田中さん','た.なか.さ.ん','Mr./Ms. Tanaka'],['山田さん','やま.だ.さ.ん','Mr./Ms. Yamada'],['田んぼ','た.ん.ぼ','rice field']]},
  {ch:'女',mn:'woman',on:['じょ'],kun:['おんな'],words:[['女の人','おんな.の.ひと','woman'],['女性','じょ.せい','woman'],['女の子','おんな.の.こ','girl'],['長女','ちょう.じょ','the eldest daughter']]},
  {ch:'男',mn:'man',on:['だん'],kun:['おとこ'],words:[['男の人','おとこ.の.ひと','man'],['男性','だん.せい','man'],['男の子','おとこ.の.こ','boy'],['男子学生','だん.し.がく.せい','male student']]},
  {ch:'見',mn:'to see',on:['けん'],kun:['み'],words:[['見る','み.る','to see'],['見物','けん.ぶつ','sightseeing'],['花見','はな.み','flower viewing'],['意見','い.けん','opinion']]},
  {ch:'行',mn:'to go',on:['こう','ぎょう'],kun:['い'],words:[['行く','い.く','to go'],['銀行','ぎん.こう','bank'],['一行目','いち.ぎょう.め','first line'],['旅行','りょ.こう','travel']]},
  {ch:'食',mn:'to eat',on:['しょく'],kun:['た'],words:[['食べる','た.べ.る','to eat'],['食べ物','た.べ.もの','food'],['食堂','しょく.どう','cafeteria'],['食事','しょく.じ','meal'],['朝食','ちょう.しょく','breakfast']]},
  {ch:'飲',mn:'to drink',on:['いん'],kun:['の'],words:[['飲む','の.む','to drink'],['飲み物','の.み.もの','drink'],['飲酒運転','いん.しゅ.うん.てん','drunken driving']]}
  ];

  /* ---------- Lesson 6 (読み書き編 pp.318–319) ---------- */
  lessons[6] = [
  {ch:'東',mn:'east',on:['とう'],kun:['ひがし'],words:[['東','ひがし','east'],['東口','ひがし.ぐち','east exit'],['東京','とう.きょう','Tokyo'],['関東','かん.とう','Kanto area'],['東洋','とう.よう','the East']]},
  {ch:'西',mn:'west',on:['せい','さい'],kun:['にし'],words:[['西','にし','west'],['西口','にし.ぐち','west exit'],['北西','ほく.せい','northwest'],['関西','かん.さい','Kansai area'],['西洋','せい.よう','the West']]},
  {ch:'南',mn:'south',on:['なん'],kun:['みなみ'],words:[['南','みなみ','south'],['南口','みなみ.ぐち','south exit'],['南東','なん.とう','southeast'],['南極','なん.きょく','Antarctica']]},
  {ch:'北',mn:'north',on:['ほく','ほっ'],kun:['きた'],words:[['北','きた','north'],['北口','きた.ぐち','north exit'],['東北','とう.ほく','Tohoku area'],['北極','ほっ.きょく','North Pole'],['北海道','ほっ.かい.どう','Hokkaido']]},
  {ch:'口',mn:'mouth',on:['こう'],kun:['ぐち','くち'],words:[['北口','きた.ぐち','north exit'],['口','くち','mouth'],['人口','じん.こう','population'],['入り口','い.り.ぐち','entrance']]},
  {ch:'出',mn:'to exit',on:['しゅっ','しゅつ'],kun:['で','だ'],words:[['出る','で.る','to exit'],['出口','で.ぐち','exit'],['出かける','で.か.け.る','to go out'],['出す','だ.す','to take something out'],['出席','しゅっ.せき','attendance'],['輸出','ゆ.しゅつ','export']]},
  {ch:'右',mn:'right',on:['う','ゆう'],kun:['みぎ'],words:[['右','みぎ','right'],['右折','う.せつ','right turn'],['左右','さ.ゆう','right and left'],['右手','みぎ.て','right hand'],['右側','みぎ.がわ','right side']]},
  {ch:'左',mn:'left',on:['さ'],kun:['ひだり'],words:[['左','ひだり','left'],['左折','さ.せつ','left turn'],['左手','ひだり.て','left hand'],['左利き','ひだり.き.き','left-handed']]},
  {ch:'分',mn:'minute; to divide',on:['ふん','ぷん','ぶん'],kun:['わ'],words:[['五分','ご.ふん','five minutes'],['十分','じゅっ.ぷん','ten minutes'],['自分','じ.ぶん','oneself'],['分ける','わ.け.る','to divide']]},
  {ch:'先',mn:'ahead',on:['せん'],kun:['さき'],words:[['先生','せん.せい','teacher'],['先週','せん.しゅう','last week'],['先に','さき.に','ahead'],['先月','せん.げつ','last month'],['先輩','せん.ぱい','senior member']]},
  {ch:'生',mn:'birth',on:['せい','しょう'],kun:['う'],words:[['学生','がく.せい','student'],['先生','せん.せい','teacher'],['生まれる','う.ま.れ.る','to be born']]},
  {ch:'大',mn:'big',on:['だい','たい'],kun:['おお'],words:[['大学生','だい.がく.せい','college student'],['大きい','おお.き.い','big'],['大変な','たい.へん.な','tough'],['大人','おと.な','adult',true],['大使館','たい.し.かん','embassy']]},
  {ch:'学',mn:'learning',on:['がく','がっ'],kun:['まな'],words:[['大学','だい.がく','university'],['学生','がく.せい','student'],['学校','がっ.こう','school'],['学ぶ','まな.ぶ','to study'],['学部','がく.ぶ','department; faculty']]},
  {ch:'外',mn:'outside',on:['がい'],kun:['そと'],words:[['外国','がい.こく','foreign country'],['外国人','がい.こく.じん','foreigner'],['外','そと','outside'],['海外','かい.がい','overseas']]},
  {ch:'国',mn:'country',on:['こく','ごく','こっ'],kun:['くに'],words:[['外国','がい.こく','foreign country'],['中国','ちゅう.ごく','China'],['国','くに','country'],['韓国','かん.こく','South Korea'],['国会','こっ.かい','the Diet']]}
  ];

  /* ---------- Lesson 7 (読み書き編 pp.324–325) ---------- */
  lessons[7] = [
  {ch:'京',mn:'capital',on:['きょう'],kun:[],words:[['東京','とう.きょう','Tokyo'],['京子','きょう.こ','Kyoko'],['京都','きょう.と','Kyoto'],['上京する','じょう.きょう.す.る','to go to the capital']]},
  {ch:'子',mn:'child',on:['し'],kun:['こ'],words:[['子ども','こ.ど.も','child'],['京子','きょう.こ','Kyoko'],['女の子','おんな.の.こ','girl'],['男の子','おとこ.の.こ','boy'],['女子学生','じょ.し.がく.せい','female student']]},
  {ch:'小',mn:'small',on:['しょう'],kun:['ちい'],words:[['小さい','ちい.さ.い','small'],['小学校','しょう.がっ.こう','elementary school'],['小学生','しょう.がく.せい','elementary school student']]},
  {ch:'会',mn:'to meet',on:['かい'],kun:['あ'],words:[['会う','あ.う','to meet'],['会社','かい.しゃ','company'],['会社員','かい.しゃ.いん','office worker'],['会議','かい.ぎ','meeting'],['教会','きょう.かい','church']]},
  {ch:'社',mn:'company',on:['しゃ','じゃ'],kun:[],words:[['会社','かい.しゃ','company'],['神社','じん.じゃ','shrine'],['社会','しゃ.かい','society'],['入社','にゅう.しゃ','entry to a company']]},
  {ch:'父',mn:'father',on:['ふ'],kun:['ちち','とう'],words:[['父','ちち','father'],['お父さん','お.とう.さ.ん','father'],['父母','ふ.ぼ','father and mother'],['祖父','そ.ふ','grandfather']]},
  {ch:'母',mn:'mother',on:['ぼ'],kun:['はは','かあ'],words:[['母','はは','mother'],['お母さん','お.かあ.さ.ん','mother'],['母語','ぼ.ご','mother tongue'],['祖母','そ.ぼ','grandmother']]},
  {ch:'高',mn:'high',on:['こう'],kun:['たか'],words:[['高い','たか.い','expensive; high'],['高校','こう.こう','high school'],['高校生','こう.こう.せい','high school student'],['最高','さい.こう','the best']]},
  {ch:'校',mn:'school',on:['こう'],kun:[],words:[['学校','がっ.こう','school'],['高校','こう.こう','high school'],['高校生','こう.こう.せい','high school student'],['中学校','ちゅう.がっ.こう','junior high school']]},
  {ch:'毎',mn:'every',on:['まい'],kun:[],words:[['毎日','まい.にち','every day'],['毎週','まい.しゅう','every week'],['毎晩','まい.ばん','every night'],['毎年','まい.ねん','every year']]},
  {ch:'語',mn:'word',on:['ご'],kun:[],words:[['日本語','に.ほん.ご','Japanese language'],['英語','えい.ご','English language'],['敬語','けい.ご','honorific expressions']]},
  {ch:'文',mn:'sentence',on:['ぶん'],kun:[],words:[['文学','ぶん.がく','literature'],['作文','さく.ぶん','composition'],['文化','ぶん.か','culture'],['文法','ぶん.ぽう','grammar']]},
  {ch:'帰',mn:'to return',on:['き'],kun:['かえ'],words:[['帰る','かえ.る','to return'],['帰国','き.こく','going home (to one\'s country)'],['帰宅','き.たく','returning home'],['帰り','かえ.り','return']]},
  {ch:'入',mn:'to enter',on:['にゅう'],kun:['はい','い','いり'],words:[['入る','はい.る','to enter'],['入り口','い.り.ぐち','entrance'],['入れる','い.れ.る','to put something in'],['輸入','ゆ.にゅう','import']]}
  ];

  /* ---------- Lesson 8 (読み書き編 pp.329–330) ---------- */
  lessons[8] = [
  {ch:'員',mn:'member',on:['いん'],kun:[],words:[['会社員','かい.しゃ.いん','office worker'],['店員','てん.いん','store clerk'],['駅員','えき.いん','station attendant'],['会員','かい.いん','member']]},
  {ch:'新',mn:'new',on:['しん'],kun:['あたら'],words:[['新しい','あたら.し.い','new'],['新聞','しん.ぶん','newspaper'],['新幹線','しん.かん.せん','bullet train'],['新鮮な','しん.せん.な','fresh']]},
  {ch:'聞',mn:'to listen',on:['ぶん'],kun:['き'],words:[['聞く','き.く','to listen'],['新聞','しん.ぶん','newspaper'],['聞こえる','き.こ.え.る','can be heard']]},
  {ch:'作',mn:'to make',on:['さく'],kun:['つく'],words:[['作る','つく.る','to make'],['作文','さく.ぶん','composition'],['作品','さく.ひん','work (of art, etc.)'],['作者','さく.しゃ','author']]},
  {ch:'仕',mn:'to serve',on:['し'],kun:['つか'],words:[['仕事','し.ごと','job'],['仕返し','し.かえ.し','revenge'],['仕える','つか.え.る','to serve; to work under']]},
  {ch:'事',mn:'thing',on:['じ'],kun:['ごと','こと'],words:[['仕事','し.ごと','job'],['事','こと','thing'],['火事','か.じ','fire'],['食事','しょく.じ','meal'],['返事','へん.じ','reply']]},
  {ch:'電',mn:'electricity',on:['でん'],kun:[],words:[['電車','でん.しゃ','train'],['電気','でん.き','electricity; light'],['電話','でん.わ','telephone'],['電池','でん.ち','battery']]},
  {ch:'車',mn:'car',on:['しゃ'],kun:['くるま'],words:[['車','くるま','car'],['電車','でん.しゃ','train'],['自転車','じ.てん.しゃ','bicycle'],['車いす','くるま.い.す','wheelchair'],['駐車場','ちゅう.しゃ.じょう','parking lot']]},
  {ch:'休',mn:'to rest',on:['きゅう'],kun:['やす'],words:[['休む','やす.む','to be absent; to rest'],['休み','やす.み','holiday; absence'],['休日','きゅう.じつ','holiday']]},
  {ch:'言',mn:'to say',on:['げん'],kun:['い','こと'],words:[['言う','い.う','to say'],['言語学','げん.ご.がく','linguistics'],['方言','ほう.げん','dialect'],['言葉','こと.ば','word; language']]},
  {ch:'読',mn:'to read',on:['どく'],kun:['よ'],words:[['読む','よ.む','to read'],['読書','どく.しょ','reading books'],['読み物','よ.み.もの','reading matter']]},
  {ch:'思',mn:'to think',on:['し'],kun:['おも'],words:[['思う','おも.う','to think'],['不思議な','ふ.し.ぎ.な','mysterious'],['思い出す','おも.い.だ.す','to recall; to remember']]},
  {ch:'次',mn:'next',on:['じ'],kun:['つぎ'],words:[['次','つぎ','next'],['次女','じ.じょ','second daughter'],['目次','もく.じ','table of contents'],['次回','じ.かい','next time']]},
  {ch:'何',mn:'what',on:[],kun:['なに','なん'],words:[['何','なに','what'],['何時','なん.じ','what time'],['何人','なん.にん','how many people'],['何か','なに.か','something']]}
  ];

  lessons[9] = [
 {ch:'午',mn:'noon',on:['ご'],kun:[],words:[['午前','ご.ぜん','A.M.'],['午後','ご.ご','P.M.; in the afternoon'],['午前中','ご.ぜん.ちゅう','in the morning'],['正午','しょう.ご','noon']]},
 {ch:'後',mn:'after',on:['ご'],kun:['あと','うし'],words:[['午後','ご.ご','P.M.; in the afternoon'],['後で','あと.で','later'],['後ろ','うし.ろ','back; behind'],['最後に','さい.ご.に','lastly']]},
 {ch:'前',mn:'before',on:['ぜん'],kun:['まえ'],words:[['前','まえ','before; front'],['午前','ご.ぜん','A.M.'],['名前','な.まえ','name'],['前売り','まえ.う.り','advance sale']]},
 {ch:'名',mn:'name',on:['めい','みょう'],kun:['な'],words:[['名前','な.まえ','name'],['有名な','ゆう.めい.な','famous'],['名刺','めい.し','name card'],['氏名','し.めい','full name'],['名字','みょう.じ','family name']]},
 {ch:'白',mn:'white',on:['はく'],kun:['しろ'],words:[['白い','しろ.い','white'],['白紙','はく.し','blank sheet'],['白','しろ','white color'],['白鳥','はく.ちょう','swan']]},
 {ch:'雨',mn:'rain',on:['う'],kun:['あめ'],words:[['雨','あめ','rain'],['雨期','う.き','rainy season'],['大雨','おお.あめ','heavy rain']]},
 {ch:'書',mn:'to write',on:['しょ'],kun:['か'],words:[['書く','か.く','to write'],['辞書','じ.しょ','dictionary'],['教科書','きょう.か.しょ','textbook'],['図書館','と.しょ.かん','library']]},
 {ch:'友',mn:'friend',on:['ゆう'],kun:['とも'],words:[['友だち','とも.だ.ち','friend'],['親友','しん.ゆう','best friend'],['友人','ゆう.じん','friend'],['友情','ゆう.じょう','friendship']]},
 {ch:'間',mn:'between',on:['かん','げん'],kun:['あいだ'],words:[['時間','じ.かん','time; hours'],['二時間','に.じ.かん','two hours'],['間','あいだ','between'],['人間','にん.げん','human being',true],['一週間','いっ.しゅう.かん','one week']]},
 {ch:'家',mn:'house',on:['か'],kun:['いえ','や'],words:[['家','いえ','house'],['家族','か.ぞく','family'],['作家','さっ.か','author'],['家事','か.じ','housework'],['家賃','や.ちん','rent',true]]},
 {ch:'話',mn:'to speak',on:['わ'],kun:['はな','はなし'],words:[['話す','はな.す','to speak'],['話','はなし','talk; story'],['電話','でん.わ','telephone'],['会話','かい.わ','conversation']]},
 {ch:'少',mn:'little',on:['しょう'],kun:['すこ','すく'],words:[['少し','すこ.し','a little'],['少ない','すく.な.い','few'],['少々','しょう.しょう','a little'],['少女','しょう.じょ','girl'],['少年','しょう.ねん','boy']]},
 {ch:'古',mn:'old',on:['こ'],kun:['ふる'],words:[['古い','ふる.い','old (for things)'],['中古','ちゅう.こ','secondhand'],['古代','こ.だい','ancient times']]},
 {ch:'知',mn:'to know',on:['ち'],kun:['し'],words:[['知る','し.る','to know'],['知人','ち.じん','acquaintance'],['知り合い','し.り.あ.い','acquaintance']]},
 {ch:'来',mn:'to come',on:['らい'],kun:['く','き','こ'],words:[['来る','く.る','to come'],['来ます','き.ま.す','to come'],['来ない','こ.な.い','not to come'],['来週','らい.しゅう','next week'],['来日','らい.にち','visit to Japan']]}
];
  lessons[10] = [
 {ch:'住',mn:'to live',on:['じゅう'],kun:['す'],words:[['住む','す.む','to live'],['住所','じゅう.しょ','address'],['移住する','い.じゅう.す.る','to immigrate']]},
 {ch:'正',mn:'right',on:['しょう','せい'],kun:['ただ'],words:[['お正月','お.しょう.がつ','New Year'],['正しい','ただ.し.い','right'],['正午','しょう.ご','noon'],['正解','せい.かい','correct answer']]},
 {ch:'年',mn:'year',on:['ねん'],kun:['とし'],words:[['三年生','さん.ねん.せい','third-year student'],['来年','らい.ねん','next year'],['今年','こ.とし','this year',true],['年','とし','year']]},
 {ch:'売',mn:'to sell',on:['ばい'],kun:['う'],words:[['売る','う.る','to sell'],['売店','ばい.てん','stand; stall'],['自動販売機','じ.どう.はん.ばい.き','vending machine']]},
 {ch:'買',mn:'to buy',on:['ばい'],kun:['か'],words:[['買う','か.う','to buy'],['買い物','か.い.もの','shopping'],['売買','ばい.ばい','selling and buying']]},
 {ch:'町',mn:'town',on:['ちょう'],kun:['まち'],words:[['町','まち','town'],['北山町','きた.やま.ちょう','Kitayama Town'],['町長','ちょう.ちょう','mayor of a town']]},
 {ch:'長',mn:'long',on:['ちょう'],kun:['なが'],words:[['長い','なが.い','long'],['長男','ちょう.なん','the eldest son'],['社長','しゃ.ちょう','company president']]},
 {ch:'道',mn:'way',on:['どう'],kun:['みち'],words:[['道','みち','way; road'],['書道','しょ.どう','calligraphy'],['柔道','じゅう.どう','judo'],['北海道','ほっ.かい.どう','Hokkaido']]},
 {ch:'雪',mn:'snow',on:['せつ'],kun:['ゆき'],words:[['雪','ゆき','snow'],['新雪','しん.せつ','new snow'],['雪だるま','ゆき.だ.る.ま','snowman']]},
 {ch:'立',mn:'to stand',on:['りつ'],kun:['た'],words:[['立つ','た.つ','to stand'],['国立大学','こく.りつ.だい.がく','national university'],['私立高校','し.りつ.こう.こう','private high school']]},
 {ch:'自',mn:'self',on:['じ'],kun:[],words:[['自分','じ.ぶん','oneself'],['自動車','じ.どう.しゃ','automobile'],['自転車','じ.てん.しゃ','bicycle'],['自由','じ.ゆう','freedom']]},
 {ch:'夜',mn:'night',on:['や'],kun:['よる','よ'],words:[['夜','よる','night'],['夜中','よ.なか','middle of the night'],['今夜','こん.や','tonight'],['夜明け','よ.あ.け','dawn']]},
 {ch:'朝',mn:'morning',on:['ちょう'],kun:['あさ'],words:[['朝','あさ','morning'],['朝食','ちょう.しょく','breakfast'],['毎朝','まい.あさ','every morning']]},
 {ch:'持',mn:'to hold',on:['じ'],kun:['も'],words:[['持つ','も.つ','to carry; to hold'],['持ってくる','も.っ.て.く.る','to bring'],['所持品','しょ.じ.ひん','belongings'],['気持ち','き.も.ち','feeling']]}
];
  lessons[11] = [
 {ch:'手',mn:'hand',on:['しゅ'],kun:['て'],words:[['手紙','て.がみ','letter'],['歌手','か.しゅ','singer'],['手','て','hand'],['手話','しゅ.わ','sign language']]},
 {ch:'紙',mn:'paper',on:['し'],kun:['がみ','かみ'],words:[['手紙','て.がみ','letter'],['紙','かみ','paper'],['和紙','わ.し','Japanese paper'],['表紙','ひょう.し','cover page'],['折り紙','お.り.がみ','origami']]},
 {ch:'好',mn:'favorite; to like',on:['こう'],kun:['す','この'],words:[['好きな','す.き.な','to like'],['大好きな','だい.す.き.な','to love'],['好意','こう.い','goodwill'],['好み','この.み','liking; taste'],['好物','こう.ぶつ','favorite food']]},
 {ch:'近',mn:'near',on:['きん'],kun:['ちか'],words:[['近く','ちか.く','near; nearby'],['近所','きん.じょ','neighborhood'],['最近','さい.きん','recently'],['中近東','ちゅう.きん.とう','the Middle and Near East']]},
 {ch:'明',mn:'bright',on:['めい'],kun:['あか'],words:[['明るい','あか.る.い','cheerful; bright'],['説明','せつ.めい','explanation'],['発明','はつ.めい','invention'],['文明','ぶん.めい','civilization']]},
 {ch:'病',mn:'ill; sick',on:['びょう'],kun:[],words:[['病院','びょう.いん','hospital'],['病気','びょう.き','illness'],['重病','じゅう.びょう','serious illness'],['急病','きゅう.びょう','sudden illness']]},
 {ch:'院',mn:'institution',on:['いん'],kun:[],words:[['病院','びょう.いん','hospital'],['大学院','だい.がく.いん','graduate school'],['美容院','び.よう.いん','beauty parlor']]},
 {ch:'映',mn:'to reflect',on:['えい'],kun:['うつ'],words:[['映画','えい.が','movie'],['映画館','えい.が.かん','movie theater'],['映る','うつ.る','to be reflected']]},
 {ch:'画',mn:'picture',on:['が','かく'],kun:[],words:[['映画','えい.が','movie'],['画家','が.か','painter'],['計画','けい.かく','plan'],['漫画','まん.が','comic']]},
 {ch:'歌',mn:'to sing',on:['か'],kun:['うた'],words:[['歌う','うた.う','to sing'],['歌','うた','song'],['歌手','か.しゅ','singer'],['国歌','こっ.か','national anthem'],['歌詞','か.し','lyrics']]},
 {ch:'市',mn:'city',on:['し'],kun:['いち'],words:[['川口市','かわ.ぐち.し','Kawaguchi City'],['市役所','し.やく.しょ','city hall'],['市長','し.ちょう','mayor'],['市場','いち.ば','market',true]]},
 {ch:'所',mn:'place',on:['じょ','しょ'],kun:['ところ','どころ'],words:[['所','ところ','place'],['近所','きん.じょ','neighborhood'],['台所','だい.どころ','kitchen',true],['住所','じゅう.しょ','address']]},
 {ch:'勉',mn:'to make efforts',on:['べん'],kun:['つと'],words:[['勉強する','べん.きょう.す.る','to study'],['勉める','つと.め.る','to try hard'],['勤勉な','きん.べん.な','diligent']]},
 {ch:'強',mn:'strong',on:['きょう','ごう'],kun:['つよ'],words:[['勉強する','べん.きょう.す.る','to study'],['強い','つよ.い','strong'],['強情な','ごう.じょう.な','obstinate',true],['強力な','きょう.りょく.な','powerful']]},
 {ch:'有',mn:'to exist',on:['ゆう'],kun:['あ'],words:[['有名な','ゆう.めい.な','famous'],['有料','ゆう.りょう','toll; fee'],['有る','あ.る','to exist'],['有能な','ゆう.のう.な','talented']]},
 {ch:'旅',mn:'travel',on:['りょ'],kun:['たび'],words:[['旅行','りょ.こう','travel'],['旅館','りょ.かん','Japanese inn'],['一人旅','ひと.り.たび','traveling alone'],['旅券','りょ.けん','passport']]}
];
  lessons[12] = [
 {ch:'昔',mn:'ancient times',on:[],kun:['むかし'],words:[['昔','むかし','old times'],['昔話','むかし.ばなし','old tale'],['大昔','おお.むかし','ancient times'],['昔々','むかし.むかし','once upon a time']]},
 {ch:'神',mn:'God',on:['じん','しん','こう'],kun:['かみ'],words:[['神さま','かみ.さ.ま','God'],['神社','じん.じゃ','shrine'],['神道','しん.とう','Shinto'],['神戸市','こう.べ.し','Kobe City',true]]},
 {ch:'早',mn:'early',on:['そう'],kun:['はや'],words:[['早い','はや.い','early'],['早起きする','はや.お.き.す.る','to get up early'],['早朝','そう.ちょう','early morning']]},
 {ch:'起',mn:'to get up',on:['き'],kun:['お'],words:[['起きる','お.き.る','to get up'],['起こす','お.こ.す','to wake someone up'],['再起動','さい.き.どう','reboot']]},
 {ch:'牛',mn:'cow',on:['ぎゅう'],kun:['うし'],words:[['牛','うし','cow'],['牛乳','ぎゅう.にゅう','milk'],['牛肉','ぎゅう.にく','beef'],['子牛','こ.うし','calf; veal']]},
 {ch:'使',mn:'to use',on:['し'],kun:['つか'],words:[['使う','つか.う','to use'],['大使','たい.し','ambassador'],['使用中','し.よう.ちゅう','"Occupied"'],['お使い','お.つか.い','errand']]},
 {ch:'働',mn:'to work',on:['どう'],kun:['はたら','ばたら'],words:[['働く','はたら.く','to work'],['共働き','とも.ばたら.き','both husband and wife working',true],['労働','ろう.どう','labor']]},
 {ch:'連',mn:'to link',on:['れん'],kun:['つ'],words:[['連れて帰る','つ.れ.て.かえ.る','to bring (a person) back'],['国連','こく.れん','United Nations'],['連休','れん.きゅう','consecutive holidays']]},
 {ch:'別',mn:'to separate',on:['べつ'],kun:['わか'],words:[['別れる','わか.れ.る','to separate'],['別に','べつ.に','not in particular'],['特別な','とく.べつ.な','special'],['差別','さ.べつ','discrimination'],['別々に','べつ.べつ.に','separately']]},
 {ch:'度',mn:'time; degrees',on:['ど'],kun:[],words:[['一度','いち.ど','once'],['今度','こん.ど','near future'],['温度','おん.ど','temperature'],['三十度','さん.じゅう.ど','30 degrees'],['態度','たい.ど','attitude']]},
 {ch:'赤',mn:'red',on:['せき'],kun:['あか'],words:[['赤','あか','red color'],['赤い','あか.い','red'],['赤ちゃん','あか.ち.ゃ.ん','baby'],['赤道','せき.どう','the equator'],['赤十字','せき.じゅう.じ','the Red Cross']]},
 {ch:'青',mn:'blue',on:['せい'],kun:['あお'],words:[['青','あお','blue color'],['青い','あお.い','blue'],['青年','せい.ねん','youth'],['青空','あお.ぞら','blue sky'],['青信号','あお.しん.ごう','green light']]},
 {ch:'色',mn:'color',on:['しき','しょく'],kun:['いろ'],words:[['色','いろ','color'],['色々な','いろ.いろ.な','various'],['景色','け.しき','scenery',true],['特色','とく.しょく','characteristic']]}
];
  lessons[15] = [
 {ch:'死',mn:'death; to die',on:['し'],kun:['し'],words:[['死ぬ','し.ぬ','to die'],['死','し','death'],['必死','ひっ.し','desperate'],['死者','し.しゃ','the dead']]},
 {ch:'意',mn:'mind; meaning',on:['い'],kun:[],words:[['意味','い.み','meaning'],['注意する','ちゅう.い.す.る','to watch out'],['意見','い.けん','opinion'],['用意する','よう.い.す.る','to prepare']]},
 {ch:'味',mn:'flavor; taste',on:['み'],kun:['あじ'],words:[['意味','い.み','meaning'],['趣味','しゅ.み','hobby'],['興味','きょう.み','interest'],['味','あじ','taste']]},
 {ch:'注',mn:'to pour; to shed',on:['ちゅう'],kun:['そそ'],words:[['注意する','ちゅう.い.す.る','to watch out'],['注文する','ちゅう.もん.す.る','to order'],['注ぐ','そそ.ぐ','to pour']]},
 {ch:'夏',mn:'summer',on:['か'],kun:['なつ'],words:[['夏','なつ','summer'],['夏休み','なつ.やす.み','summer vacation'],['初夏','しょ.か','early summer']]},
 {ch:'魚',mn:'fish',on:['ぎょ'],kun:['さかな','うお'],words:[['魚','さかな','fish'],['魚屋','さかな.や','fish shop'],['金魚','きん.ぎょ','goldfish'],['人魚','にん.ぎょ','mermaid'],['魚市場','うお.いち.ば','fish market',true]]},
 {ch:'寺',mn:'temple',on:['じ'],kun:['てら','でら'],words:[['お寺','お.てら','temple'],['東寺','とう.じ','Toji (a temple)'],['寺院','じ.いん','sacred building'],['禅寺','ぜん.でら','Zen temple',true]]},
 {ch:'広',mn:'spacious; wide',on:['こう'],kun:['ひろ'],words:[['広い','ひろ.い','wide; spacious'],['広場','ひろ.ば','square; open space'],['広島','ひろ.しま','Hiroshima'],['広告','こう.こく','advertisement']]},
 {ch:'足',mn:'foot; leg',on:['そく'],kun:['あし','た'],words:[['足','あし','foot; leg'],['足りる','た.り.る','to be sufficient'],['一足','いっ.そく','one pair of shoes'],['水不足','みず.ぶ.そく','lack of water']]},
 {ch:'転',mn:'to roll over',on:['てん'],kun:['ころ'],words:[['自転車','じ.てん.しゃ','bicycle'],['運転する','うん.てん.す.る','to drive'],['転ぶ','ころ.ぶ','to tumble; to fall down']]},
 {ch:'借',mn:'to borrow',on:['しゃく','しゃっ'],kun:['か'],words:[['借りる','か.り.る','to borrow'],['借地','しゃく.ち','rented land'],['借金','しゃっ.きん','debt',true],['借家','しゃく.や','rented house']]},
 {ch:'走',mn:'to run',on:['そう'],kun:['はし'],words:[['走る','はし.る','to run'],['走り書き','はし.り.が.き','hasty writing'],['脱走','だっ.そう','escape from a prison']]},
 {ch:'場',mn:'place',on:['じょう'],kun:['ば'],words:[['場所','ば.しょ','place'],['工場','こう.じょう','factory'],['市場','いち.ば','market'],['場合','ば.あい','case'],['駐車場','ちゅう.しゃ.じょう','parking lot']]},
 {ch:'建',mn:'to build',on:['けん'],kun:['たて','た'],words:[['建物','たて.もの','building'],['建てる','た.て.る','to build'],['建つ','た.つ','to be built'],['建国','けん.こく','founding a nation']]},
 {ch:'地',mn:'ground',on:['ち','じ'],kun:[],words:[['地下','ち.か','underground'],['地下鉄','ち.か.てつ','subway'],['地図','ち.ず','map'],['地球','ち.きゅう','the earth'],['地震','じ.しん','earthquake',true]]},
 {ch:'通',mn:'to pass; to commute',on:['つう'],kun:['とお','かよ'],words:[['通る','とお.る','to go through; to pass'],['通う','かよ.う','to commute'],['通学','つう.がく','going to school'],['通勤','つう.きん','going to work']]}
];
  lessons[16] = [
 {ch:'供',mn:'companion; offer',on:['きょう'],kun:['ども','そな'],words:[['子供','こ.ども','child'],['供える','そな.え.る','to offer something to a spirit'],['提供','てい.きょう','offer']]},
 {ch:'世',mn:'world; generation',on:['せ','せい'],kun:['よ'],words:[['世界','せ.かい','the world'],['世話','せ.わ','care'],['世代','せ.だい','generation'],['三世','さん.せい','the third generation'],['世の中','よ.の.なか','society']]},
 {ch:'界',mn:'world',on:['かい'],kun:[],words:[['世界','せ.かい','the world'],['視界','し.かい','visibility'],['政界','せい.かい','political world'],['限界','げん.かい','limit']]},
 {ch:'全',mn:'all',on:['ぜん'],kun:['まった','すべ'],words:[['全部','ぜん.ぶ','all'],['安全','あん.ぜん','safety'],['全国','ぜん.こく','whole country'],['全く','まった.く','entirely'],['全て','すべ.て','all']]},
 {ch:'部',mn:'part; section',on:['ぶ','へ'],kun:[],words:[['全部','ぜん.ぶ','all'],['部屋','へ.や','room',true],['部長','ぶ.ちょう','department manager']]},
 {ch:'始',mn:'to begin',on:['し'],kun:['はじ'],words:[['始まる','はじ.ま.る','(something) begins'],['始める','はじ.め.る','to begin (something)'],['始発','し.はつ','first train of the day'],['開始','かい.し','start']]},
 {ch:'週',mn:'week',on:['しゅう'],kun:[],words:[['毎週','まい.しゅう','every week'],['先週','せん.しゅう','last week'],['一週間','いっ.しゅう.かん','one week'],['二週目','に.しゅう.め','second week'],['週末','しゅう.まつ','weekend']]},
 {ch:'考',mn:'to think; idea',on:['こう'],kun:['かんが'],words:[['考える','かんが.え.る','to think'],['考え','かんが.え','idea'],['考古学','こう.こ.がく','archaeology'],['参考','さん.こう','reference']]},
 {ch:'開',mn:'to open',on:['かい'],kun:['あ','ひら'],words:[['開ける','あ.け.る','to open (something)'],['開く','あ.く','(something) opens'],['開店','かい.てん','opening of a store']]},
 {ch:'屋',mn:'shop; house',on:['おく'],kun:['や'],words:[['部屋','へ.や','room'],['本屋','ほん.や','bookstore'],['魚屋','さかな.や','fish shop'],['屋上','おく.じょう','rooftop'],['屋内','おく.ない','indoor']]},
 {ch:'方',mn:'direction; person',on:['ほう'],kun:['かた','がた'],words:[['味方','み.かた','ally; person on one\'s side'],['読み方','よ.み.かた','way of reading'],['夕方','ゆう.がた','evening'],['両方','りょう.ほう','both'],['方法','ほう.ほう','method']]},
 {ch:'運',mn:'transport; luck',on:['うん'],kun:['はこ'],words:[['運動','うん.どう','exercise'],['運転','うん.てん','driving'],['運命','うん.めい','fate'],['運ぶ','はこ.ぶ','to carry']]},
 {ch:'動',mn:'to move',on:['どう'],kun:['うご'],words:[['運動','うん.どう','exercise'],['動く','うご.く','to move'],['自動車','じ.どう.しゃ','automobile'],['動物','どう.ぶつ','animal'],['動詞','どう.し','verb']]},
 {ch:'教',mn:'to teach',on:['きょう'],kun:['おし'],words:[['教える','おし.え.る','to teach'],['教室','きょう.しつ','classroom'],['教会','きょう.かい','church'],['教科書','きょう.か.しょ','textbook']]},
 {ch:'室',mn:'room',on:['しつ'],kun:[],words:[['教室','きょう.しつ','classroom'],['研究室','けん.きゅう.しつ','professor\'s office'],['地下室','ち.か.しつ','basement'],['待合室','まち.あい.しつ','waiting room']]},
 {ch:'以',mn:'by means of; compared with',on:['い'],kun:[],words:[['以外','い.がい','other than'],['以上','い.じょう','... or more'],['以下','い.か','... or less'],['以内','い.ない','within'],['以前','い.ぜん','before; formerly']]}
];
  lessons[13] = [
 {ch:'物',mn:'thing',on:['ぶつ','ぶっ'],kun:['もの'],words:[['食べ物','た.べ.もの','food'],['飲み物','の.み.もの','drink'],['物','もの','things'],['買い物','か.い.もの','shopping'],['動物','どう.ぶつ','animal'],['物価','ぶっ.か','commodity prices',true]]},
 {ch:'鳥',mn:'bird',on:['ちょう'],kun:['とり'],words:[['鳥','とり','bird; poultry'],['焼き鳥','や.き.とり','grilled chicken'],['白鳥','はく.ちょう','swan']]},
 {ch:'料',mn:'ingredients; fare',on:['りょう'],kun:[],words:[['料理','りょう.り','cooking'],['料金','りょう.きん','charge'],['授業料','じゅ.ぎょう.りょう','tuition'],['給料','きゅう.りょう','salary']]},
 {ch:'理',mn:'reason',on:['り'],kun:[],words:[['料理','りょう.り','cooking'],['理由','り.ゆう','reason'],['地理','ち.り','geography'],['無理な','む.り.な','impossible']]},
 {ch:'特',mn:'special',on:['とく','とっ'],kun:[],words:[['特に','とく.に','especially'],['特別な','とく.べつ.な','special'],['特徴','とく.ちょう','characteristic'],['特急','とっ.きゅう','super express',true]]},
 {ch:'安',mn:'cheap; ease',on:['あん'],kun:['やす'],words:[['安い','やす.い','cheap'],['安全な','あん.ぜん.な','safe'],['安心','あん.しん','relief'],['不安な','ふ.あん.な','anxious; worried']]},
 {ch:'飯',mn:'food; cooked rice',on:['はん'],kun:[],words:[['ご飯','ご.はん','rice; meal'],['朝ご飯','あさ.ご.はん','breakfast'],['昼ご飯','ひる.ご.はん','lunch'],['晩ご飯','ばん.ご.はん','dinner']]},
 {ch:'肉',mn:'meat',on:['にく'],kun:[],words:[['肉','にく','meat'],['牛肉','ぎゅう.にく','beef'],['豚肉','ぶた.にく','pork'],['肉屋','にく.や','meat shop'],['筋肉','きん.にく','muscle']]},
 {ch:'悪',mn:'bad; wrong',on:['あく'],kun:['わる'],words:[['悪い','わる.い','bad'],['気分が悪い','き.ぶん.が.わる.い','to feel sick'],['最悪','さい.あく','the worst'],['悪魔','あく.ま','devil']]},
 {ch:'体',mn:'body',on:['たい'],kun:['からだ'],words:[['体','からだ','body'],['体重','たい.じゅう','body weight'],['体操','たい.そう','gymnastics']]},
 {ch:'同',mn:'same',on:['どう'],kun:['おな'],words:[['同じ','おな.じ','same'],['同僚','どう.りょう','coworker'],['同級生','どう.きゅう.せい','classmate'],['同時','どう.じ','same time']]},
 {ch:'着',mn:'to reach; to wear',on:['ちゃく'],kun:['つ','き','ぎ'],words:[['着く','つ.く','to arrive'],['着る','き.る','to wear'],['着物','き.もの','kimono',true],['水着','みず.ぎ','swimwear',true],['大阪着','おお.さか.ちゃく','arriving at Osaka']]},
 {ch:'空',mn:'sky; empty',on:['くう'],kun:['そら','あ','から'],words:[['空港','くう.こう','airport'],['空気','くう.き','air'],['空','そら','sky'],['空く','あ.く','to be vacant',true],['空手','から.て','karate',true]]},
 {ch:'港',mn:'port; harbor',on:['こう'],kun:['みなと'],words:[['空港','くう.こう','airport'],['神戸港','こう.べ.こう','Kobe Port'],['港','みなと','port']]},
 {ch:'昼',mn:'noon; daytime',on:['ちゅう'],kun:['ひる'],words:[['昼','ひる','noon; daytime'],['昼ご飯','ひる.ご.はん','lunch'],['昼寝','ひる.ね','nap'],['昼休み','ひる.やす.み','lunch break'],['昼食','ちゅう.しょく','lunch']]},
 {ch:'海',mn:'sea',on:['かい'],kun:['うみ'],words:[['海','うみ','sea'],['日本海','に.ほん.かい','the Japan Sea'],['海外','かい.がい','overseas'],['海岸','かい.がん','coast'],['北海道','ほっ.かい.どう','Hokkaido',true]]}
];
  lessons[14] = [
 {ch:'彼',mn:'he',on:[],kun:['かれ','かの'],words:[['彼','かれ','he; boyfriend'],['彼女','かの.じょ','she; girlfriend'],['彼ら','かれ.ら','they'],['彼氏','かれ.し','boyfriend']]},
 {ch:'代',mn:'age; replace',on:['だい'],kun:['か'],words:[['時代','じ.だい','age; era'],['電気代','でん.き.だい','electricity fee'],['九十年代','きゅう.じゅう.ねん.だい',"the 90's"],['十代','じゅう.だい',"in one's teens"],['代わりに','か.わ.り.に','instead']]},
 {ch:'留',mn:'to stay; to keep',on:['りゅう','る'],kun:[],words:[['留学生','りゅう.がく.せい','international student'],['留学する','りゅう.がく.す.る','to study abroad'],['留守','る.す','absence; not at home',true]]},
 {ch:'族',mn:'family; tribe',on:['ぞく'],kun:[],words:[['家族','か.ぞく','family'],['民族','みん.ぞく','ethnic group'],['水族館','すい.ぞく.かん','aquarium'],['王族','おう.ぞく','member of royalty']]},
 {ch:'親',mn:'parent; intimacy',on:['しん'],kun:['おや','した'],words:[['父親','ちち.おや','father',true],['親切な','しん.せつ.な','kind'],['親友','しん.ゆう','best friend'],['両親','りょう.しん','parents'],['親しい','した.し.い','intimate'],['母親','はは.おや','mother',true]]},
 {ch:'切',mn:'to cut',on:['せつ'],kun:['き','きっ'],words:[['親切な','しん.せつ.な','kind'],['切る','き.る','to cut'],['切符','きっ.ぷ','ticket',true],['切手','きっ.て','postage stamp',true],['大切な','たい.せつ.な','precious']]},
 {ch:'英',mn:'English; excellent',on:['えい'],kun:[],words:[['英語','えい.ご','English language'],['英国','えい.こく','United Kingdom'],['英会話','えい.かい.わ','English conversation'],['英雄','えい.ゆう','hero']]},
 {ch:'店',mn:'shop',on:['てん'],kun:['みせ'],words:[['店','みせ','shop'],['店員','てん.いん','store clerk'],['売店','ばい.てん','stall; kiosk'],['書店','しょ.てん','bookstore'],['店長','てん.ちょう','store manager']]},
 {ch:'去',mn:'past; to leave',on:['きょ','こ'],kun:['さ'],words:[['去年','きょ.ねん','last year'],['過去','か.こ','the past',true],['去る','さ.る','to leave'],['消去する','しょう.きょ.す.る','to erase']]},
 {ch:'急',mn:'to hurry; emergency',on:['きゅう'],kun:['いそ'],words:[['急に','きゅう.に','suddenly'],['急ぐ','いそ.ぐ','to hurry'],['急行','きゅう.こう','express train'],['特急','とっ.きゅう','super express']]},
 {ch:'乗',mn:'to ride',on:['じょう'],kun:['の'],words:[['乗る','の.る','to ride'],['乗り物','の.り.もの','vehicle'],['乗車','じょう.しゃ','riding a car'],['乗馬','じょう.ば','horseback riding']]},
 {ch:'当',mn:'to hit',on:['とう'],kun:['あ'],words:[['本当に','ほん.とう.に','really'],['お弁当','お.べん.とう','boxed lunch'],['当時','とう.じ','at that time'],['当たる','あ.た.る','to hit']]},
 {ch:'音',mn:'sound',on:['おん'],kun:['おと','ね'],words:[['音楽','おん.がく','music'],['発音','はつ.おん','pronunciation'],['音','おと','sound'],['本音','ほん.ね','real intention',true]]},
 {ch:'楽',mn:'pleasure',on:['がく','がっ','らく'],kun:['たの'],words:[['音楽','おん.がく','music'],['楽しい','たの.し.い','fun'],['楽器','がっ.き','musical instrument',true],['楽な','らく.な','easy; comfortable',true]]},
 {ch:'医',mn:'doctor; medicine',on:['い'],kun:[],words:[['医者','い.しゃ','doctor'],['歯医者','は.い.しゃ','dentist'],['医学','い.がく','medical science'],['医院','い.いん','clinic']]},
 {ch:'者',mn:'person',on:['しゃ','じゃ'],kun:['もの'],words:[['医者','い.しゃ','doctor'],['学者','がく.しゃ','scholar'],['読者','どく.しゃ','reader'],['若者','わか.もの','young people',true],['忍者','にん.じゃ','ninja',true]]}
];

  /* ---------- Lesson 17 (読み書き編 pp.299–300) ---------- */
  lessons[17] = [
  {ch:'野',mn:'field',on:['や'],kun:['の'],words:[['分野','ぶん.や','realm; field'],['小野さん','お.の.さ.ん','Mr./Ms. Ono',true],['長野','なが.の','Nagano'],['野球','や.きゅう','baseball'],['野菜','や.さい','vegetable']]},
  {ch:'習',mn:'to learn',on:['しゅう'],kun:['なら'],words:[['習う','なら.う','to learn'],['習字','しゅう.じ','calligraphy'],['練習','れん.しゅう','practice'],['習慣','しゅう.かん','habit; custom']]},
  {ch:'主',mn:'main; lord',on:['しゅ'],kun:['おも','ぬし'],words:[['主に','おも.に','mainly'],['ご主人','ご.しゅ.じん','husband'],['主婦','しゅ.ふ','housewife'],['主語','しゅ.ご','subject of a sentence'],['持ち主','も.ち.ぬし','owner',true]]},
  {ch:'歳',mn:'year; age',on:['さい','せい'],kun:[],words:[['二十五歳','に.じゅう.ご.さい','twenty-five years old'],['お歳暮','お.せい.ぼ','year-end gift',true]]},
  {ch:'集',mn:'to gather',on:['しゅう'],kun:['あつ'],words:[['集める','あつ.め.る','to collect'],['特集','とく.しゅう','(magazine) feature'],['集中する','しゅう.ちゅう.す.る','to concentrate']]},
  {ch:'発',mn:'to start; to reveal',on:['はっ','はつ','ぱつ'],kun:[],words:[['発表する','はっ.ぴょう.す.る','to make public; to give a presentation'],['発音','はつ.おん','pronunciation'],['出発','しゅっ.ぱつ','departure',true],['発明','はつ.めい','invention']]},
  {ch:'表',mn:'to express; surface',on:['ぴょう','ひょう'],kun:['あらわ','おもて'],words:[['発表する','はっ.ぴょう.す.る','to make public; to give a presentation',true],['表紙','ひょう.し','cover page'],['表現','ひょう.げん','expression'],['表す','あらわ.す','to express'],['表','おもて','the front']]},
  {ch:'品',mn:'goods; refinement',on:['ひん'],kun:['じな','しな'],words:[['作品','さく.ひん','work (of art, etc.)'],['上品な','じょう.ひん.な','elegant'],['手品','て.じな','magic',true],['品物','しな.もの','article of merchandise']]},
  {ch:'写',mn:'to copy',on:['しゃ'],kun:['うつ'],words:[['写真','しゃ.しん','photograph'],['写す','うつ.す','to copy'],['写生','しゃ.せい','sketch'],['描写する','びょう.しゃ.す.る','to describe']]},
  {ch:'真',mn:'true; reality',on:['しん'],kun:['ま'],words:[['写真','しゃ.しん','photograph'],['真ん中','ま.ん.なか','center'],['真上','ま.うえ','right above'],['真夜中','ま.よ.なか','midnight']]},
  {ch:'字',mn:'letter; character',on:['じ'],kun:[],words:[['文字','も.じ','letter; character',true],['赤字','あか.じ','deficit'],['名字','みょう.じ','family name'],['大文字','おお.も.じ','uppercase letters'],['漢字','かん.じ','Chinese character']]},
  {ch:'活',mn:'lively',on:['かつ','かっ'],kun:[],words:[['活動','かつ.どう','activity'],['生活','せい.かつ','life; living'],['活発な','かっ.ぱつ.な','active'],['活用','かつ.よう','conjugation'],['活気','かっ.き','liveliness']]},
  {ch:'結',mn:'to tie; to join',on:['けっ','けつ'],kun:['むす'],words:[['結婚する','けっ.こん.す.る','to get married'],['結果','けっ.か','result'],['結論','けつ.ろん','conclusion'],['結ぶ','むす.ぶ','to tie a knot']]},
  {ch:'婚',mn:'marriage',on:['こん'],kun:[],words:[['結婚する','けっ.こん.す.る','to get married'],['離婚','り.こん','divorce'],['婚約者','こん.やく.しゃ','fiancé(e)'],['新婚','しん.こん','newlywed'],['未婚','み.こん','unmarried']]},
  {ch:'歩',mn:'to walk',on:['ほ','ぽ'],kun:['ある'],words:[['歩く','ある.く','to walk'],['歩道','ほ.どう','sidewalk'],['散歩する','さん.ぽ.す.る','to stroll'],['一歩','いっ.ぽ','one step'],['進歩','しん.ぽ','progress']]}
  ];

  /* ---------- Lesson 18 (読み書き編 pp.306–307) ---------- */
  lessons[18] = [
  {ch:'目',mn:'eye',on:['もく'],kun:['め'],words:[['目的','もく.てき','purpose'],['目','め','eyes'],['目薬','め.ぐすり','eye drops'],['二番目','に.ばん.め','the second',true],['目上の人','め.うえ.の.ひと',"one's superiors"]]},
  {ch:'的',mn:'target; -ish',on:['てき'],kun:['まと'],words:[['目的','もく.てき','purpose'],['現代的','げん.だい.てき','modern'],['社会的','しゃ.かい.てき','social'],['的','まと','target']]},
  {ch:'洋',mn:'ocean; overseas',on:['よう'],kun:[],words:[['洋服','よう.ふく','(Western) clothes'],['東洋','とう.よう','the East'],['洋食','よう.しょく','Western food'],['大西洋','たい.せい.よう','the Atlantic']]},
  {ch:'服',mn:'clothes',on:['ふく'],kun:[],words:[['服','ふく','clothes'],['洋服','よう.ふく','(Western) clothes'],['制服','せい.ふく','uniform'],['和服','わ.ふく','Japanese clothes']]},
  {ch:'堂',mn:'hall',on:['どう'],kun:[],words:[['食堂','しょく.どう','cafeteria'],['公会堂','こう.かい.どう','public hall'],['堂々とした','どう.どう.と.し.た','dignified; imposing']]},
  {ch:'力',mn:'power',on:['りょく','りき'],kun:['ちから'],words:[['力仕事','ちから.し.ごと','physical labor'],['協力','きょう.りょく','cooperation'],['努力','ど.りょく','endeavor'],['力士','りき.し','sumo wrestler',true]]},
  {ch:'授',mn:'to instruct',on:['じゅ'],kun:['さず'],words:[['授業','じゅ.ぎょう','class'],['教授','きょう.じゅ','professor'],['授かる','さず.か.る','to be given']]},
  {ch:'業',mn:'business; vocation',on:['ぎょう'],kun:[],words:[['授業','じゅ.ぎょう','class'],['職業','しょく.ぎょう','occupation'],['産業','さん.ぎょう','industry']]},
  {ch:'試',mn:'test; to try',on:['し'],kun:['こころ'],words:[['試験','し.けん','exam'],['試合','し.あい','game; match'],['入試','にゅう.し','entrance exam'],['試みる','こころ.み.る','to try']]},
  {ch:'験',mn:'to examine',on:['けん'],kun:[],words:[['試験','し.けん','exam'],['実験','じっ.けん','experiment'],['経験','けい.けん','experience'],['受験','じゅ.けん','taking an examination']]},
  {ch:'貸',mn:'to lend; loan',on:['たい'],kun:['か'],words:[['貸す','か.す','to lend'],['貸し出し','か.し.だ.し','lending'],['賃貸','ちん.たい','renting out']]},
  {ch:'図',mn:'drawing; to devise',on:['と','ず'],kun:['はか'],words:[['図書館','と.しょ.かん','library'],['地図','ち.ず','map'],['図','ず','figure'],['合図','あい.ず','signal'],['図る','はか.る','to attempt']]},
  {ch:'館',mn:'building; hall',on:['かん'],kun:[],words:[['図書館','と.しょ.かん','library'],['旅館','りょ.かん','Japanese inn'],['映画館','えい.が.かん','movie theater'],['大使館','たい.し.かん','embassy']]},
  {ch:'終',mn:'end',on:['しゅう'],kun:['お'],words:[['終わる','お.わ.る','to come to an end'],['終わり','お.わ.り','end'],['終点','しゅう.てん','last stop'],['最終','さい.しゅう','the last']]},
  {ch:'宿',mn:'inn; to lodge in',on:['しゅく'],kun:['やど'],words:[['宿題','しゅく.だい','homework'],['下宿','げ.しゅく','boardinghouse'],['宿泊','しゅく.はく','lodging'],['宿','やど','inn']]},
  {ch:'題',mn:'title; topic',on:['だい'],kun:[],words:[['宿題','しゅく.だい','homework'],['問題','もん.だい','problem; question'],['題','だい','title'],['話題','わ.だい','topic of conversation']]}
  ];

  /* ---------- Lesson 19 (読み書き編 pp.313–314) ---------- */
  lessons[19] = [
  {ch:'春',mn:'spring',on:['しゅん'],kun:['はる'],words:[['春','はる','spring'],['春巻','はる.まき','spring roll'],['春分','しゅん.ぶん','vernal equinox'],['青春','せい.しゅん','youth']]},
  {ch:'秋',mn:'autumn',on:['しゅう'],kun:['あき'],words:[['秋','あき','autumn'],['秋学期','あき.がっ.き','fall semester'],['秋分','しゅう.ぶん','autumnal equinox']]},
  {ch:'冬',mn:'winter',on:['とう'],kun:['ふゆ'],words:[['冬','ふゆ','winter'],['冬休み','ふゆ.やす.み','winter vacation'],['暖冬','だん.とう','warm winter'],['春夏秋冬','しゅん.か.しゅう.とう','four seasons']]},
  {ch:'花',mn:'flower',on:['か'],kun:['はな','ばな'],words:[['花','はな','flower'],['花見','はな.み','flower viewing'],['花火','はな.び','fireworks'],['花粉症','か.ふん.しょう','hay fever'],['生け花','い.け.ばな','flower arrangement',true]]},
  {ch:'様',mn:'Mr.; Ms.; condition',on:['よう'],kun:['さま'],words:[['お客様','お.きゃく.さま','customer (respectful)'],['皆様','みな.さま','everyone'],['様子','よう.す','manner']]},
  {ch:'不',mn:'negative; non-',on:['ふ','ぶ'],kun:[],words:[['不安な','ふ.あん.な','anxious; worried'],['不景気','ふ.けい.き','recession'],['不便','ふ.べん','inconvenience'],['水不足','みず.ぶ.そく','lack of water',true]]},
  {ch:'姉',mn:'older sister',on:['し'],kun:['あね','ねえ'],words:[['姉','あね','older sister'],['お姉さん','お.ねえ.さ.ん','older sister'],['姉妹','し.まい','sisters'],['姉妹都市','し.まい.と.し','sister city']]},
  {ch:'兄',mn:'older brother',on:['きょう'],kun:['あに','にい'],words:[['兄','あに','older brother'],['お兄さん','お.にい.さ.ん','older brother'],['兄弟','きょう.だい','brothers']]},
  {ch:'漢',mn:'China',on:['かん'],kun:[],words:[['漢字','かん.じ','Chinese character'],['漢方薬','かん.ぽう.やく','Chinese herbal medicine'],['漢和辞典','かん.わ.じ.てん','kanji dictionary']]},
  {ch:'卒',mn:'to graduate',on:['そつ'],kun:[],words:[['卒業する','そつ.ぎょう.す.る','to graduate'],['卒業式','そつ.ぎょう.しき','graduation ceremony'],['大卒','だい.そつ','university graduate']]},
  {ch:'工',mn:'craft; construction',on:['こう','く'],kun:[],words:[['工学','こう.がく','engineering'],['工事','こう.じ','construction'],['工場','こう.じょう','factory'],['大工','だい.く','carpenter',true]]},
  {ch:'研',mn:'to polish; study',on:['けん'],kun:['と'],words:[['研究','けん.きゅう','research'],['研究者','けん.きゅう.しゃ','researcher'],['研修','けん.しゅう','training'],['研ぐ','と.ぐ','to sharpen']]},
  {ch:'究',mn:'research',on:['きゅう'],kun:['きわ'],words:[['研究','けん.きゅう','research'],['探究','たん.きゅう','inquiry'],['究める','きわ.め.る','to investigate thoroughly']]},
  {ch:'質',mn:'quality; matter',on:['しつ','しち'],kun:[],words:[['質問','しつ.もん','question'],['質がいい','しつ.が.い.い','good quality'],['素質','そ.しつ','aptitude'],['質屋','しち.や','pawn shop',true]]},
  {ch:'問',mn:'question',on:['もん'],kun:['と'],words:[['質問','しつ.もん','question'],['問題','もん.だい','problem; question'],['訪問','ほう.もん','visit'],['問う','と.う','to question']]},
  {ch:'多',mn:'many; much',on:['た'],kun:['おお'],words:[['多い','おお.い','many'],['多分','た.ぶん','probably'],['多くの','おお.く.の','many'],['多数決','た.すう.けつ','decision by majority']]}
  ];

  /* ---------- Lesson 20 (読み書き編 pp.321–322) ---------- */
  lessons[20] = [
  {ch:'皿',mn:'plate',on:[],kun:['さら','ざら'],words:[['皿','さら','plate; dish'],['紙皿','かみ.ざら','paper plate'],['灰皿','はい.ざら','ashtray']]},
  {ch:'声',mn:'voice',on:['せい'],kun:['こえ'],words:[['声','こえ','voice'],['音声学','おん.せい.がく','phonetics'],['擬声語','ぎ.せい.ご','onomatopoeia'],['声優','せい.ゆう','voice actor']]},
  {ch:'茶',mn:'tea',on:['ちゃ','さ'],kun:[],words:[['お茶','お.ちゃ','Japanese tea'],['茶店','ちゃ.みせ','teahouse'],['紅茶','こう.ちゃ','black tea'],['茶色','ちゃ.いろ','brown'],['喫茶店','きっ.さ.てん','cafe']]},
  {ch:'止',mn:'to stop',on:['し'],kun:['と'],words:[['止まる','と.ま.る','(something) stops'],['中止する','ちゅう.し.す.る','to cancel'],['禁止する','きん.し.す.る','to prohibit']]},
  {ch:'枚',mn:'sheet of …',on:['まい'],kun:[],words:[['一枚','いち.まい','one sheet'],['枚数','まい.すう','number of flat things']]},
  {ch:'両',mn:'both',on:['りょう'],kun:[],words:[['三両','さん.りょう','three ryoo (old coins)'],['両親','りょう.しん','parents'],['両手','りょう.て','both hands'],['両替','りょう.がえ','exchange (money)'],['両方','りょう.ほう','both']]},
  {ch:'無',mn:'none',on:['む','ぶ'],kun:['な'],words:[['無理な','む.り.な','impossible'],['無駄な','む.だ.な','wasteful'],['無料','む.りょう','free of charge'],['無礼な','ぶ.れい.な','rude'],['無い','な.い','there is no …']]},
  {ch:'払',mn:'to pay',on:[],kun:['はら','ばら'],words:[['払う','はら.う','to pay'],['支払い','し.はら.い','payment'],['払い戻し','はら.い.もど.し','refund'],['分割払い','ぶん.かつ.ばら.い','payment in installments']]},
  {ch:'心',mn:'heart; mind',on:['しん'],kun:['こころ'],words:[['心','こころ','heart; mind'],['心配する','しん.ぱい.す.る','to worry'],['熱心な','ねっ.しん.な','enthusiastic'],['安心な','あん.しん.な','safe; relieved'],['好奇心','こう.き.しん','curiosity']]},
  {ch:'笑',mn:'to laugh',on:['しょう'],kun:['わら','え'],words:[['笑う','わら.う','to laugh'],['笑顔','え.がお','smiling face'],['微笑む','ほほ.え.む','to smile'],['爆笑する','ばく.しょう.す.る','to burst into laughter']]},
  {ch:'絶',mn:'to discontinue',on:['ぜっ','ぜつ'],kun:['た'],words:[['絶対に','ぜっ.たい.に','definitely'],['絶える','た.え.る','to die out'],['絶滅','ぜつ.めつ','extinction'],['気絶する','き.ぜつ.す.る','to faint'],['絶望','ぜつ.ぼう','despair']]},
  {ch:'対',mn:'opposite',on:['たい','つい'],kun:[],words:[['絶対に','ぜっ.たい.に','definitely'],['反対する','はん.たい.す.る','to oppose'],['日本対中国','に.ほん.たい.ちゅう.ごく','Japan versus China'],['一対','いっ.つい','a pair']]},
  {ch:'痛',mn:'pain',on:['つう'],kun:['いた'],words:[['痛い','いた.い','painful'],['痛み止め','いた.み.ど.め','painkiller'],['頭痛','ず.つう','headache'],['腹痛','ふく.つう','stomachache'],['腰痛','よう.つう','lower back pain']]},
  {ch:'最',mn:'utmost',on:['さい'],kun:['もっと'],words:[['最悪','さい.あく','the worst'],['最近','さい.きん','recently'],['最高','さい.こう','the best'],['最新','さい.しん','the latest'],['最後に','さい.ご.に','lastly'],['最も','もっと.も','most']]},
  {ch:'続',mn:'to continue',on:['ぞく'],kun:['つづ'],words:[['続ける','つづ.け.る','to continue'],['手続き','て.つづ.き','procedure'],['相続する','そう.ぞく.す.る','to inherit']]}
  ];

  /* ---------- Lesson 21 (読み書き編 pp.328–329) ---------- */
  lessons[21] = [
  {ch:'信',mn:'to trust; to believe',on:['しん'],kun:[],words:[['信じる','しん.じ.る','to believe'],['自信','じ.しん','confidence'],['信号','しん.ごう','traffic signal'],['迷信','めい.しん','superstition']]},
  {ch:'経',mn:'to pass through',on:['けい'],kun:[],words:[['経験','けい.けん','experience'],['経済','けい.ざい','economy'],['神経質','しん.けい.しつ','oversensitive'],['経営学','けい.えい.がく','management studies']]},
  {ch:'台',mn:'stand',on:['たい','だい'],kun:[],words:[['台風','たい.ふう','typhoon'],['二台','に.だい','two vehicles/machines'],['舞台','ぶ.たい','stage'],['台所','だい.どころ','kitchen']]},
  {ch:'風',mn:'wind',on:['ふう','ふ'],kun:['かぜ'],words:[['台風','たい.ふう','typhoon'],['お風呂','お.ふ.ろ','bath'],['和風','わ.ふう','Japanese style'],['風','かぜ','wind'],['風邪をひく','か.ぜ.を.ひ.く','to catch a cold',true]]},
  {ch:'犬',mn:'dog',on:['けん'],kun:['いぬ'],words:[['犬','いぬ','dog'],['子犬','こ.いぬ','puppy'],['番犬','ばん.けん','watchdog'],['盲導犬','もう.どう.けん','seeing-eye dog']]},
  {ch:'重',mn:'heavy; to pile up',on:['じゅう','ちょう'],kun:['おも','かさ'],words:[['重い','おも.い','heavy; serious (illness)'],['重ねる','かさ.ね.る','to pile up'],['体重','たい.じゅう','body weight'],['貴重品','き.ちょう.ひん','valuables']]},
  {ch:'初',mn:'first',on:['しょ'],kun:['はじ','はつ'],words:[['初めは','はじ.め.は','at first'],['初めて','はじ.め.て','first time'],['最初','さい.しょ','first'],['初雪','はつ.ゆき','first snow'],['初恋','はつ.こい','first love']]},
  {ch:'若',mn:'young',on:[],kun:['わか'],words:[['若い','わか.い','young'],['若者','わか.もの','young people'],['若々しい','わか.わか.し.い','youthful']]},
  {ch:'送',mn:'to send',on:['そう'],kun:['おく'],words:[['送る','おく.る','to send'],['送金','そう.きん','sending money'],['送料','そう.りょう','postage'],['放送','ほう.そう','broadcast'],['回送電車','かい.そう.でん.しゃ','out-of-service train']]},
  {ch:'幸',mn:'happiness',on:['こう'],kun:['しあわ','さいわ'],words:[['幸せな','しあわ.せ.な','happy'],['幸福な','こう.ふく.な','happy'],['幸運','こう.うん','good fortune'],['不幸','ふ.こう','misfortune'],['幸い','さいわ.い','fortunately']]},
  {ch:'計',mn:'to measure',on:['けい'],kun:['はか'],words:[['時計','と.けい','watch; clock',true],['計画','けい.かく','plan'],['合計','ごう.けい','sum'],['計る','はか.る','to measure']]},
  {ch:'遅',mn:'late',on:['ち'],kun:['おく','おそ'],words:[['遅れる','おく.れ.る','to be late'],['乗り遅れる','の.り.おく.れ.る','to miss (a train, bus)'],['遅い','おそ.い','late; slow'],['遅刻する','ち.こく.す.る','to be late']]},
  {ch:'配',mn:'to deliver',on:['ぱい','はい'],kun:['くば'],words:[['心配な','しん.ぱい.な','worried about'],['配る','くば.る','to distribute'],['配達','はい.たつ','delivery'],['宅配便','たく.はい.びん','home delivery service']]},
  {ch:'弟',mn:'younger brother',on:['だい','で'],kun:['おとうと'],words:[['弟','おとうと','younger brother'],['兄弟','きょう.だい','brothers; siblings'],['弟子','で.し','apprentice']]},
  {ch:'妹',mn:'younger sister',on:['まい'],kun:['いもうと'],words:[['妹','いもうと','younger sister'],['姉妹','し.まい','sisters'],['姉妹校','し.まい.こう','sister school']]}
  ];

  /* ---------- Lesson 22 (読み書き編 pp.334–335) ---------- */
  lessons[22] = [
  {ch:'記',mn:'to write down',on:['き'],kun:[],words:[['日記','にっ.き','diary'],['記入する','き.にゅう.す.る','to fill in'],['記事','き.じ','(news) article'],['暗記する','あん.き.す.る','to memorize']]},
  {ch:'銀',mn:'silver',on:['ぎん'],kun:[],words:[['銀行','ぎん.こう','bank'],['銀世界','ぎん.せ.かい','land covered with snow']]},
  {ch:'回',mn:'… times; to turn',on:['かい'],kun:['まわ'],words:[['一回','いっ.かい','one time'],['最終回','さい.しゅう.かい','last inning; last episode'],['回す','まわ.す','to turn']]},
  {ch:'夕',mn:'evening',on:[],kun:['ゆう'],words:[['夕方','ゆう.がた','evening'],['夕食','ゆう.しょく','dinner'],['七夕','たな.ばた','Tanabata (star festival)',true],['夕日','ゆう.ひ','setting sun'],['夕刊','ゆう.かん','evening newspaper']]},
  {ch:'黒',mn:'black',on:['こく'],kun:['くろ'],words:[['黒木さん','くろ.き.さ.ん','Mr./Ms. Kuroki'],['黒い','くろ.い','black'],['白黒写真','しろ.くろ.しゃ.しん','black and white photograph'],['黒板','こく.ばん','blackboard']]},
  {ch:'用',mn:'task; to use',on:['よう'],kun:[],words:[['用事','よう.じ','a thing to take care of'],['用意する','よう.い.す.る','to prepare'],['子供用','こ.ども.よう','for children'],['費用','ひ.よう','cost']]},
  {ch:'末',mn:'the end of',on:['まつ'],kun:['すえ'],words:[['週末','しゅう.まつ','weekend'],['月末','げつ.まつ','end of the month'],['年末','ねん.まつ','year-end'],['期末試験','き.まつ.し.けん','final examination'],['末','すえ','the end']]},
  {ch:'待',mn:'to wait',on:['たい'],kun:['ま','まち'],words:[['待つ','ま.つ','to wait'],['待合室','まち.あい.しつ','waiting room'],['期待する','き.たい.す.る','to expect'],['招待','しょう.たい','invitation']]},
  {ch:'残',mn:'to remain',on:['ざん'],kun:['のこ'],words:[['残業','ざん.ぎょう','overtime work'],['残す','のこ.す','to leave (behind)'],['残念','ざん.ねん','regrettable'],['残高','ざん.だか','account balance'],['心残り','こころ.のこ.り','regret']]},
  {ch:'駅',mn:'station',on:['えき'],kun:[],words:[['駅','えき','station'],['東京駅','とう.きょう.えき','Tokyo Station'],['駅員','えき.いん','station attendant'],['駅前','えき.まえ','in front of the station']]},
  {ch:'番',mn:'order; number',on:['ばん'],kun:[],words:[['一番','いち.ばん','the first; number one'],['番号','ばん.ごう','number'],['番組','ばん.ぐみ','TV program'],['交番','こう.ばん','police box'],['順番','じゅん.ばん','turn; order']]},
  {ch:'説',mn:'theory; to explain',on:['せつ','せっ'],kun:[],words:[['説明する','せつ.めい.す.る','to explain'],['小説','しょう.せつ','novel'],['小説家','しょう.せつ.か','novelist'],['説教する','せっ.きょう.す.る','to preach']]},
  {ch:'案',mn:'idea; proposal',on:['あん'],kun:[],words:[['案内する','あん.ない.す.る','to guide'],['案内所','あん.ない.じょ','information desk'],['案','あん','idea; proposal'],['提案','てい.あん','proposal']]},
  {ch:'内',mn:'inside; inner',on:['ない'],kun:['うち'],words:[['案内する','あん.ない.す.る','to guide'],['家内','か.ない','my wife'],['国内','こく.ない','domestic'],['内科','ない.か','internal medicine'],['内側','うち.がわ','inside']]},
  {ch:'忘',mn:'to forget',on:['ぼう'],kun:['わす'],words:[['忘れる','わす.れ.る','to forget'],['忘れ物','わす.れ.もの','lost article'],['忘年会','ぼう.ねん.かい','year-end party']]},
  {ch:'守',mn:'to keep; to protect',on:['す','しゅ'],kun:['まも'],words:[['守る','まも.る','to keep (a promise); to protect'],['留守','る.す','absence; not at home'],['お守り','お.まも.り','charm'],['守衛','しゅ.えい','security guard']]}
  ];

  /* ---------- Lesson 23 (読み書き編 pp.340–341) ---------- */
  lessons[23] = [
  {ch:'顔',mn:'face',on:['がん'],kun:['かお','がお'],words:[['顔','かお','face'],['顔文字','かお.も.じ','emoticon'],['顔色','かお.いろ','complexion'],['笑顔','え.がお','smiling face'],['洗顔','せん.がん','washing one\'s face']]},
  {ch:'悲',mn:'sad',on:['ひ'],kun:['かな'],words:[['悲しい','かな.し.い','sad'],['悲劇','ひ.げき','tragedy'],['悲惨な','ひ.さん.な','miserable'],['悲しむ','かな.し.む','to grieve']]},
  {ch:'怒',mn:'to get angry',on:['ど'],kun:['おこ','いか'],words:[['怒る','おこ.る','to get angry'],['怒り','いか.り','anger; rage'],['喜怒哀楽','き.ど.あい.らく','human emotions']]},
  {ch:'違',mn:'to differ',on:['い'],kun:['ちが'],words:[['違う','ちが.う','different; wrong'],['違い','ちが.い','difference'],['間違える','ま.ちが.え.る','to make a mistake'],['違法','い.ほう','illegal'],['違反','い.はん','violation']]},
  {ch:'変',mn:'change; abnormal',on:['へん'],kun:['か'],words:[['変な','へん.な','strange'],['大変な','たい.へん.な','tough'],['変化','へん.か','change'],['変人','へん.じん','eccentric person'],['変える','か.え.る','to change (something)']]},
  {ch:'比',mn:'to compare',on:['ひ'],kun:['くら'],words:[['比べる','くら.べ.る','to compare'],['比較','ひ.かく','comparison'],['比例','ひ.れい','proportion'],['対比','たい.ひ','contrast'],['比喩','ひ.ゆ','figure of speech']]},
  {ch:'情',mn:'emotion; condition',on:['じょう'],kun:['なさ'],words:[['表情','ひょう.じょう','(facial) expression'],['同情する','どう.じょう.す.る','to sympathize'],['友情','ゆう.じょう','friendship'],['情報','じょう.ほう','information'],['情け','なさ.け','mercy']]},
  {ch:'感',mn:'to sense; to feel',on:['かん'],kun:[],words:[['感情','かん.じょう','emotion'],['感動する','かん.どう.す.る','to be moved'],['感じる','かん.じ.る','to feel'],['感謝','かん.しゃ','gratitude'],['感想','かん.そう','impression']]},
  {ch:'調',mn:'to investigate',on:['ちょう'],kun:['しら'],words:[['調査','ちょう.さ','survey; research'],['調べる','しら.べ.る','to look into'],['調子','ちょう.し','condition'],['強調する','きょう.ちょう.す.る','to emphasize']]},
  {ch:'査',mn:'to inspect',on:['さ'],kun:[],words:[['調査','ちょう.さ','survey; research'],['検査','けん.さ','inspection'],['審査','しん.さ','screening'],['捜査','そう.さ','criminal investigation']]},
  {ch:'果',mn:'fruit; result',on:['か'],kun:['は'],words:[['結果','けっ.か','result'],['果物','くだ.もの','fruit',true],['果汁','か.じゅう','fruit juice'],['効果','こう.か','effect'],['使い果たす','つか.い.は.た.す','to use up']]},
  {ch:'化',mn:'to change into',on:['か','け'],kun:['ば'],words:[['文化','ぶん.か','culture'],['化学','か.がく','chemistry'],['同化','どう.か','assimilation'],['お化け','お.ば.け','goblin; ghost'],['化粧','け.しょう','makeup']]},
  {ch:'横',mn:'sideways',on:['おう'],kun:['よこ'],words:[['横','よこ','side'],['横書き','よこ.が.き','horizontal writing'],['横綱','よこ.づな','grand champion of sumo'],['横断する','おう.だん.す.る','to traverse']]},
  {ch:'相',mn:'mutual',on:['しょう','そう'],kun:['あい'],words:[['相手','あい.て','partner'],['首相','しゅ.しょう','prime minister'],['相談','そう.だん','consultation'],['相互の','そう.ご.の','mutual']]},
  {ch:'答',mn:'answer',on:['とう'],kun:['こた','こたえ'],words:[['答える','こた.え.る','to answer'],['答え','こた.え','answer'],['回答','かい.とう','reply; answer'],['正答','せい.とう','correct answer']]}
  ];

  /* Meanings for the "other" kanji inside lesson words, so hints work on every character. */
  const other = {灰:'ash',擬:'imitate',優:'gentle; actor',紅:'crimson',喫:'consume (drink, smoke)',禁:'forbid',替:'exchange; replace',駄:'useless; packhorse',礼:'bow; courtesy',支:'support; branch',戻:'return; go back',割:'divide; split',熱:'heat; fever',奇:'strange',微:'faint; tiny',爆:'explode',滅:'destroy; perish',望:'hope; wish',反:'against; reverse',頭:'head',腹:'belly',腰:'lower back',迷:'lost; astray',済:'settle; finish',営:'manage; run',舞:'dance',呂:'spine; backbone',邪:'wicked',盲:'blind',導:'guide; lead',貴:'precious; noble',恋:'romantic love',放:'release; let go',福:'good fortune',刻:'carve; moment',達:'reach; attain',宅:'home; house',暗:'dark',刊:'publish',板:'board; plank',費:'expense',招:'invite',念:'thought; wish',組:'group; set',交:'mix; exchange',順:'order; sequence',側:'side',衛:'guard; protect',洗:'wash',劇:'drama',惨:'cruel; miserable',喜:'joy',哀:'sorrow',法:'law; method',較:'contrast; compare',例:'example',喩:'metaphor',報:'report; reward',謝:'thank; apologize',想:'idea; imagine',検:'examine',審:'judge; inquire',捜:'search for',汁:'juice; soup',効:'effect; work',粧:'adorn',綱:'rope',断:'cut off; decide',首:'neck; head (leader)',談:'talk; discuss',互:'mutual; each other',小:'small',菜:'greens; vegetable',練:'practice; train',慣:'get used to',人:'person',婦:'woman; wife',二:'two',五:'five',暮:'year-end; live',中:'middle; inside',出:'go out; take out',現:'present; appear',上:'up; above',描:'draw; depict',果:'fruit; result',論:'argument; theory',離:'separate',約:'promise; about',未:'not yet',散:'scatter; stroll',一:'one',進:'advance',薬:'medicine',番:'number; turn',東:'east',西:'west',制:'system; control',仕:'serve; do',事:'thing; matter',協:'cooperate',努:'strive',士:'gentleman; specialist',職:'job; employment',産:'produce; birth',入:'enter',実:'real; fruit',経:'pass through; manage',受:'receive',点:'point',下:'down; below',泊:'stay overnight',巻:'roll; volume',暖:'warm',火:'fire',粉:'powder',症:'illness; symptom',客:'guest; customer',皆:'all; everyone',子:'child; (small thing)',便:'convenience; mail',妹:'younger sister',都:'capital; city',弟:'younger brother',典:'rule; text',式:'ceremony; style',修:'study; master',探:'search',素:'element; plain',訪:'visit',数:'number',決:'decide',時:'time; hour',電:'electricity',気:'spirit; mood',年:'year',学:'study',生:'life; student',家:'house',水:'water',館:'building; hall',王:'king',父:'father',母:'mother',友:'friend',両:'both',大:'big',符:'tag; sign',手:'hand',語:'language; word',国:'country',会:'meet',話:'talk',雄:'male; hero',員:'member',売:'sell',書:'write',長:'long; chief',過:'pass; exceed',消:'erase; extinguish',行:'go',特:'special',物:'thing',車:'car; vehicle',馬:'horse',本:'origin; book',弁:'speech; lunchbox',発:'emit; depart',器:'vessel; tool',歯:'tooth',院:'institution',読:'read',若:'young',忍:'stealth; endure',民:'people',守:'protect; keep',氏:'clan; Mr.',女:'woman',九:'nine',十:'ten',食:'eat',飲:'drink',買:'buy',動:'move',価:'value; price',焼:'grill; burn',白:'white',金:'money; gold',授:'grant; teach',業:'work; business',給:'supply; pay',由:'reason; origin',地:'ground; earth',無:'nothing; without',別:'separate',徴:'sign; trait',全:'whole; all',心:'heart; mind',不:'not; un-',朝:'morning',晩:'evening',牛:'cow',豚:'pig',屋:'shop; roof',筋:'muscle; sinew',最:'most',魔:'demon',重:'heavy; weight',操:'handle; exercise',僚:'colleague',級:'class; grade',阪:'Osaka (place)',神:'god',戸:'door; house',寝:'sleep',休:'rest',外:'outside',岸:'shore',北:'north',道:'road; way',分:'minute; part',少:'few; little',公:'public',園:'garden',近:'near',町:'town',青:'blue',教:'teach',住:'live; reside',夏:'summer',魚:'fish',多:'many',思:'think',調:'tune; check',秋:'autumn',刺:'card; stab',氏:'clan; Mr.',字:'character; letter',紙:'paper',期:'period',辞:'word; resign',科:'subject; course',図:'diagram; plan',情:'feeling',作:'make',賃:'fee; wages',移:'move; shift',解:'untie; solve',販:'sell',社:'company; shrine',柔:'soft; gentle',新:'new',私:'private; I',高:'high; tall',校:'school',由:'origin; reason',品:'goods; article',和:'harmony; Japanese',表:'surface; chart',折:'fold',容:'form; contain',美:'beautiful',館:'building; hall',計:'measure; plan',漫:'random; cartoon',詞:'words; poetry',役:'role; service',台:'stand; platform',勤:'work; serve',券:'ticket',乳:'milk',労:'labor',差:'difference',温:'warm',態:'condition; attitude',信:'trust; signal',号:'number; sign',景:'scenery',必:'certain; must',趣:'taste; interest',興:'interest; rise',噌:'miso',見:'see',用:'use',文:'sentence; writing',初:'first; beginning',金:'money; gold',禅:'Zen',島:'island',告:'announce',鉄:'iron',球:'ball; sphere',震:'quake',脱:'escape; remove',駐:'park (a car)',合:'fit; join',工:'craft; work',提:'present; offer',視:'look at',政:'government',限:'limit',発:'emit; depart',末:'end',参:'refer; visit',究:'investigate',待:'wait',研:'polish; study',命:'life; order',詞:'word',雄:'male; hero',説:'explain',重:'heavy',急:'hurry',容:'form',転:'roll'};

  /* Non-lesson kanji whose reading in a lesson word is kun'yomi; everything else reads as on'yomi. */
  const otherKun = ['灰はい','替がえ','戻もど','恋こい','組ぐみ','側がわ','綱づな','父ちち','母はは','手て','物もの','歯は','若わか','小お','中なか','上うえ','人ひと','出だ','薬ぐすり','事ごと','合あい','見み','火び','生い','皆みな','巻まき','休やす','水みず','文も','子す'];

  /* Why these kanji make this word — one short line each. */
  const why = {
 '食べ物':'eat + thing → food.', '飲み物':'drink + thing → a drink.', '物':'物 = thing.', '買い物':'buy + thing → shopping.', '動物':'move + thing → a thing that moves: animal.', '物価':'thing + value → what things cost: prices.',
 '鳥':'鳥 = bird.', '焼き鳥':'grilled + bird → yakitori.', '白鳥':'white + bird → swan.',
 '料理':'ingredients + reason/logic → handling ingredients by rule: cooking.', '料金':'fare + money → a charge.', '授業料':'teaching + work + fare → tuition.', '給料':'supply + fare → salary.',
 '理由':'reason + origin → the reason why.', '地理':'earth + logic → geography.', '無理な':'without + reason → unreasonable: impossible.',
 '特に':'特 = special → especially.', '特別な':'special + separate → special.', '特徴':'special + trait → a characteristic.', '特急':'special + express → super express.',
 '安い':'安 = cheap.', '安全な':'ease + whole → wholly at ease: safe.', '安心':'ease + heart → relief.', '不安な':'not + ease → uneasy, anxious.',
 'ご飯':'ご (polite) + cooked rice → a meal.', '朝ご飯':'morning + meal → breakfast.', '昼ご飯':'noon + meal → lunch.', '晩ご飯':'evening + meal → dinner.',
 '肉':'肉 = meat.', '牛肉':'cow + meat → beef.', '豚肉':'pig + meat → pork.', '肉屋':'meat + shop → butcher.', '筋肉':'sinew + meat → muscle.',
 '悪い':'悪 = bad.', '気分が悪い':'mood + が + bad → feeling unwell.', '最悪':'most + bad → the worst.', '悪魔':'bad + demon → devil.',
 '体':'体 = body.', '体重':'body + heavy → body weight.', '体操':'body + handling → gymnastics.',
 '同じ':'同 = same.', '同僚':'same + colleague → coworker.', '同級生':'same + grade + student → classmate.', '同時':'same + time → at the same time.',
 '着く':'着 = reach → to arrive.', '着る':'着 = wear.', '着物':'wear + thing → the thing you wear: kimono.', '水着':'water + wear → swimwear.', '大阪着':'Osaka + arriving → arriving at Osaka (on a timetable).',
 '空港':'sky + harbor → a harbor for the sky: airport.', '空気':'empty + spirit → what fills empty space: air.', '空':'空 = sky.', '空く':'空 = empty → to become vacant.', '空手':'empty + hand → karate, fighting empty-handed.',
 '神戸港':'Kobe + harbor → Kobe Port.', '港':'港 = harbor.',
 '昼':'昼 = noon.', '昼寝':'noon + sleep → a nap.', '昼休み':'noon + rest → lunch break.', '昼食':'noon + eat → lunch (the formal word).',
 '海':'海 = sea.', '日本海':'Japan + sea → the Japan Sea.', '海外':'sea + outside → beyond the sea: overseas.', '海岸':'sea + shore → the coast.', '北海道':'north + sea + road → Hokkaido.',
 '彼':'彼 = that person over there → he.', '彼女':'he + woman → she.', '彼ら':'he + ら (plural) → they.', '彼氏':'he + 氏 (Mr.) → boyfriend, said with a bit of formality.',
 '時代':'time + generation → an era.', '電気代':'electricity + 代 (charge, what you pay in place of) → the bill.', '九十年代':'ninety + years + generation → the 90s.', '十代':'ten + generation → the "tens" of your life: your teens.', '代わりに':'代 = substitute → in place of, instead.',
 '留学生':'stay + study + student → a student who stays abroad to study.', '留学する':'stay + study → study abroad.', '留守':'stay + guard: someone stays to guard the house while you\'re out → absence.',
 '家族':'house + tribe → the tribe of the house: family.', '民族':'people + tribe → ethnic group.', '水族館':'water + tribe + hall → the hall of the water tribe: aquarium.', '王族':'king + tribe → royalty.',
 '父親':'father + parent → father, as a role.', '親切な':'親 close + 切 earnest (not "cut" here) → close and earnest: kind.', '親友':'close + friend → best friend.', '両親':'both + parents.', '親しい':'親 = close → intimate.', '母親':'mother + parent → mother, as a role.',
 '切る':'切 = cut.', '切符':'cut + tag → a slip cut off for you: ticket.', '切手':'cut + hand → a cut slip you hand over: stamp.', '大切な':'big + earnest → treated with great care: precious.',
 '英語':'England + language.', '英国':'England + country → UK.', '英会話':'English + meet + talk → English conversation.', '英雄':'excellent + male → hero.',
 '店':'店 = shop.', '店員':'shop + member → clerk.', '売店':'sell + shop → stall, kiosk.', '書店':'書 (writing, books) + shop → bookstore.', '店長':'shop + chief → manager.',
 '去年':'gone + year → the year that left: last year.', '過去':'passed + gone → the past.', '去る':'去 = leave.', '消去する':'erase + remove → delete.',
 '急に':'急 = urgent → suddenly.', '急ぐ':'急 = hurry.', '急行':'hurry + go → express train.', '特急':'special + express → super express.',
 '乗る':'乗 = ride.', '乗り物':'ride + thing → vehicle.', '乗車':'ride + car → boarding.', '乗馬':'ride + horse.',
 '本当に':'true + hit → hits the truth: really.', 'お弁当':'弁当 is an old phonetic spelling (便当, "convenient") — no picture to draw, just memorize.', '当時':'that + time → at that time.', '当たる':'当 = hit.',
 '音楽':'sound + pleasure → music.', '発音':'emit + sound → pronunciation.', '音':'音 = sound.', '本音':'true + sound → the sound you really make: real intention.',
 '楽しい':'楽 = pleasure → fun.', '楽器':'music + vessel/tool → instrument.', '楽な':'楽 = ease → easy, comfortable.',
 '医者':'medicine + person → doctor.', '歯医者':'tooth + doctor → dentist.', '医学':'medicine + study.', '医院':'medicine + institution → clinic.',
 '学者':'study + person → scholar.', '読者':'read + person → reader.', '若者':'young + person → young people.', '忍者':'stealth + person → ninja.'
};

  /* Words highlighted in the textbook. Editable in-app: tap ☆ in a kanji's word list. */
  const highlighted = ['皿','声','お茶','茶店','止まる','一枚','三両','両親','無理な','払う','心','笑う','絶対に','痛い','最悪','最近','続ける','信じる','経験','台風','二台','犬','重い','初めは','初めて','若い','若者','送る','幸せな','時計','遅れる','乗り遅れる','遅い','心配な','弟','兄弟','妹','日記','銀行','一回','夕方','黒木さん','黒い','用事','週末','待つ','残業','残す','駅','東京駅','駅員','一番','説明する','小説','案内する','忘れる','守る','留守','お守り','顔','顔文字','悲しい','怒る','違う','違い','間違える','変な','大変な','比べる','表情','同情する','感情','感動する','調査','調べる','結果','果物','文化','横','相手','答える','答え','一','一時','二','二時','三','三時','四','四時','五','五時','六','六時','六百','七','七時','八','八時','八百','九','九時','十','十時','百','三百','千','三千','八千','千円','一万','十万','百万','百円','日本','日曜日','本','日本人','一人で','この人','月曜日','一月','火曜日','水曜日','水','木曜日','金曜日','土曜日','上','下','中','三時半','山','山川さん','川','元気な','天気','私','今','今日','田中さん','山田さん','女の人','男の人','見る','行く','食べる','飲む','東','東口','西','西口','南','南口','北','北口','出る','出口','出かける','右','左','五分','十分','先生','学生','大学生','大きい','大学','外国','外国人','中国','東京','京子','子ども','小さい','会う','会社','父','お父さん','母','お母さん','高い','高校','高校生','学校','毎日','日本語','文学','帰る','入る','会社員','新しい','新聞','聞く','作る','仕事','電車','電気','車','休む','休み','言う','読む','思う','次','何','何時','何人','分野','小野さん','習う','主に','ご主人','二十五歳','集める','発表する','作品','写真','写す','文字','活動','生活','結婚する','歩く','目的','目','洋服','服','食堂','力仕事','授業','試験','貸す','図書館','地図','旅館','映画館','終わる','宿題','春','秋','冬','冬休み','花','不安な','姉','お姉さん','兄','お兄さん','漢字','卒業する','工学','研究','質問','多い','食べ物','飲み物','物','買い物','鳥','料理','特に','安い','ご飯','朝ご飯','昼ご飯','肉','悪い','気分が悪い','体','同じ','着く','着る','着物','水着','空港','昼','海',
 '彼','彼女','時代','留学生','留学する','家族','父親','親切な','切る','英語','店','去年','急に','急ぐ','乗る','本当に','音楽','楽しい','医者',
 /* L9 */ '午前','午後','午前中','正午','後で','後ろ','最後に','前','名前','有名な','白い','白','白鳥','雨','書く','辞書','教科書','図書館','友だち','親友','友人','時間','二時間','間','人間','一週間','家','家族','作家','家事','話す','話','電話','会話','少し','少ない','少々','少女','少年','古い','中古','古代','知る','知人','知り合い','来る','来ます','来ない','来週','来日',
 /* L10 */ '住む','住所','お正月','正しい','三年生','来年','今年','年','売る','売店','買う','買い物','売買','町','長い','道','雪','新雪','雪だるま','立つ','自分','自動車','自転車','自由','夜','夜中','今夜','夜明け','朝','朝食','毎朝','持つ','持ってくる','気持ち',
 /* L11 */ '手紙','歌手','手','手話','紙','和紙','表紙','折り紙','好きな','大好きな','好意','好み','好物','近く','近所','最近','明るい','説明','発明','文明','病院','病気','大学院','美容院','映画','映画館','映る','画家','計画','漫画','歌う','歌','国歌','歌詞','川口市','市役所','市長','市場','所','台所','勉強する','勉める','勤勉な','強い','強情な','強力な','有名な','有料','有る','有能な','旅行','旅館','一人旅','旅券',
 /* L12 */ '昔','昔話','大昔','昔々','神さま','神社','早い','早起きする','起きる','起こす','牛','牛乳','牛肉','使う','働く','連れて帰る','別れる','別に','一度','今度','赤','赤い','青','青い','色','色々な',
 /* L15 */ '死ぬ','意味','注意する','夏','夏休み','魚','お寺','広い','足','足りる','自転車','運転する','借りる','走る','場所','建物','地下','通る',
 /* L16 */ '子供','世界','世話','全部','安全','全国','部屋','始まる','始める','毎週','先週','一週間','考える','開ける','本屋','味方','運動','運転','教える','教室','以外'];

  /* Sentences: [markup, english, hub kanji, hub reading, lesson] */
  const sentences = [
 ['[毎朝|まいあさ]、[朝ご飯|あさごはん|*]を[食べます|たべます]。','Every morning I eat breakfast.','飯','はん',13],
 ['[私|わたし]は[魚|さかな]より[肉|にく|*]が[好き|すき]です。','I like meat more than fish.','肉','にく',13],
 ['この[料理|りょうり|*]はとてもおいしいです。','This dish is very tasty.','料','りょう',13],
 ['[空港|くうこう|*]で[友だち|ともだち]に[会いました|あいました]。','I met a friend at the airport.','空','くう',13],
 ['[毎日|まいにち][体|からだ|*]をうごかしています。','I move my body every day.','体','からだ',13],
 ['[同じ|おなじ|*]クラスの[学生|がくせい]です。','We are students in the same class.','同','おな',13],
 ['この[店|みせ]の[物|もの|*]は[安い|やすい]です。','The things at this shop are cheap.','物','もの',13],
 ['[土曜日|どようび]に[買い物|かいもの|*]に[行きましょう|いきましょう]。','Let us go shopping on Saturday.','物','もの',13],
 ['[夏|なつ]は[海|うみ|*]に[行きます|いきます]。','In summer I go to the sea.','海','うみ',13],
 ['[昼ご飯|ひるごはん|*]はもう[食べました|たべました]か。','Have you eaten lunch yet?','昼','ひる',13],
 ['[今日|きょう]は[気分|きぶん]が[悪い|わるい|*]です。','I feel sick today.','悪','わる',13],
 ['[特に|とくに|*][日本|にほん]の[音楽|おんがく]が[好き|すき]です。','I especially like Japanese music.','特','とく',13],
 ['[公園|こうえん]に[白鳥|はくちょう|*]がいます。','There are swans in the park.','鳥','ちょう',13],
 ['[動物|どうぶつ|*]が[大好き|だいすき]です。','I love animals.','物','ぶつ',13],
 ['[神戸港|こうべこう|*]に[行った|いった]ことがありますか。','Have you ever been to Kobe Port?','港','こう',13],
 ['[電車|でんしゃ]は[十時|じゅうじ]に[着きます|つきます|*]。','The train arrives at ten.','着','つ',13],
 ['[着物|きもの|*]を[着ました|きました]。','I wore a kimono.','着','き',13],
 ['ここはとても[安全な|あんぜんな|*][町|まち]です。','This is a very safe town.','安','あん',13],
 ['[理由|りゆう|*]を[教えて|おしえて]ください。','Please tell me the reason.','理','り',13],
 ['[先月|せんげつ]、[給料|きゅうりょう|*]がすこし[上がりました|あがりました]。','Last month my salary went up a little.','料','りょう',13],
 ['[無理な|むりな|*]ことはしないでください。','Please do not do anything impossible.','理','り',13],
 ['[牛肉|ぎゅうにく|*]と[豚肉|ぶたにく]を[買いました|かいました]。','I bought beef and pork.','肉','にく',13],
 ['[晩ご飯|ばんごはん|*]は[何|なん]ですか。','What is for dinner?','飯','はん',13],
 ['[空|そら|*]が[青くて|あおくて]、きれいです。','The sky is blue and beautiful.','空','そら',13],
 ['いつか[海外|かいがい|*]に[住みたい|すみたい]です。','Someday I want to live overseas.','海','かい',13],
 ['[去年|きょねん|*]、[日本|にほん]に[行きました|いきました]。','Last year I went to Japan.','去','きょ'],
 ['[私|わたし]の[家族|かぞく|*]は[五人|ごにん]です。','My family has five people.','族','ぞく'],
 ['[山下先生|やましたせんせい]はとても[親切な|しんせつな|*][人|ひと]です。','Prof. Yamashita is a very kind person.','親','しん'],
 ['[急に|きゅうに|*][雨|あめ]がふりました。','Suddenly it started to rain.','急','きゅう'],
 ['[駅|えき]で[切符|きっぷ|*]を[買いました|かいました]。','I bought a ticket at the station.','切','きっ'],
 ['[医者|いしゃ|*]になりたいです。','I want to become a doctor.','医','い'],
 ['[音楽|おんがく|*]を[聞きながら|ききながら][勉強します|べんきょうします]。','I study while listening to music.','音','おん'],
 ['[本当に|ほんとうに|*]すみません。','I am really sorry.','当','とう'],
 ['[十代|じゅうだい]のとき、[留学生|りゅうがくせい|*]でした。','In my teens, I was an international student.','留','りゅう'],
 ['[彼女|かのじょ|*]は[英語|えいご]が[上手|じょうず]です。','She is good at English.','彼','かの'],
 ['[電気代|でんきだい|*]が[高い|たかい]です。','The electricity bill is high.','代','だい'],
 ['この[店|みせ]の[店員|てんいん|*]は[親切|しんせつ]です。','The clerks at this shop are kind.','店','てん'],
 ['[両親|りょうしん|*]に[相談|そうだん]しました。','I consulted my parents.','親','しん'],
 ['[毎朝|まいあさ]、[電車|でんしゃ]に[乗ります|のります|*]。','Every morning I ride the train.','乗','の'],
 ['[発音|はつおん|*]がむずかしいです。','The pronunciation is hard.','音','おん'],
 ['[お弁当|おべんとう|*]を[持って|もって][行きます|いきます]。','I will bring a boxed lunch.','当','とう'],
 ['[彼|かれ]は[忍者|にんじゃ|*]の[本|ほん]を[読んで|よんで]います。','He is reading a book about ninja.','者','じゃ'],
 ['[歯医者|はいしゃ|*]に[行く|いく]のをあきらめました。','I gave up on going to the dentist.','医','い'],
 ['[楽器|がっき|*]をひくのは[楽しい|たのしい]です。','Playing an instrument is fun.','楽','がっ'],
 ['[若者|わかもの]はよく[特急|とっきゅう|*]に[乗ります|のります]。','Young people often ride the super express.','急','きゅう'],
 ['[過去|かこ|*]のことはわすれましょう。',"Let's forget the past.",'去','こ'],
 ['[母親|ははおや|*]は[水族館|すいぞくかん]でしごとをしています。','My mother works at the aquarium.','親','おや'],
 ['[留守|るす|*]のとき、[友だち|ともだち]が[来ました|きました]。','A friend came while I was out.','留','る'],
 ['[大切な|たいせつな|*]ゆびわをなくしました。','I lost a precious ring.','切','せつ'],
 ['[英会話|えいかいわ|*]のクラスを[取って|とって]います。','I am taking an English conversation class.','英','えい'],
 ['[当時|とうじ|*]、[私|わたし]は[学生|がくせい]でした。','At that time, I was a student.','当','とう'],
 ['[本音|ほんね|*]を[言って|いって]ください。','Tell me what you really think.','音','ね'],
 ['[王族|おうぞく|*]に[会った|あった]ことがありますか。','Have you ever met royalty?','族','ぞく'],
 ['[彼氏|かれし|*]は[音楽|おんがく]が[好き|すき]です。','My boyfriend likes music.','彼','かれ'],
 ['[時代|じだい|*]がかわりました。','Times have changed.','代','だい'],
 ['[書店|しょてん|*]で[本|ほん]を[買います|かいます]。','I buy books at the bookstore.','店','てん'],
 ['[急いで|いそいで|*]ください。','Please hurry.','急','いそ'],
 ['[乗り物|のりもの|*]に[乗る|のる]のが[楽しい|たのしい]です。','Riding vehicles is fun.','乗','の'],
 ['[学者|がくしゃ|*]になるのはむずかしいです。','Becoming a scholar is hard.','者','しゃ'],
 ['このしごとは[楽な|らくな|*]ものではありません。','This job is not an easy one.','楽','らく'],
 ['[読者|どくしゃ|*]からてがみが[来ました|きました]。','A letter came from a reader.','者','しゃ'],
 ['[父親|ちちおや|*]は[医学|いがく]を[勉強しました|べんきょうしました]。','My father studied medicine.','親','おや'],
 ['[民族|みんぞく|*]の[音楽|おんがく]をききました。','I listened to folk music.','族','ぞく'],
 ['[代わりに|かわりに|*][私|わたし]が[行きます|いきます]。','I will go instead.','代','か'],
 ['[切手|きって|*]を[三|さん]まい[買いました|かいました]。','I bought three stamps.','切','きっ']
];

  /* Stories: one per lesson, using every word highlighted in that lesson.
     {lesson, t: Japanese title, en: English title, s: the story, tr: translation}
     In s:  [written|reading]        any kanji word: tap for furigana, again for meaning
            [written|reading|*]      a highlighted word, as the book writes it
            [written|reading|*base]  a highlighted word in another form (見ました → 見る)
     Kanji outside the highlighted words come from that lesson or earlier ones;
     anything later is written in hiragana, the way Genki's own readings do it. */
  const stories = [
 {lesson:3, t:'たけしさんと一万円', en:'Takeshi and ten thousand yen',
  s:'たけしさんは[三年生|さんねんせい|*]です。まいあさ[七時|しちじ|*]におきます。[八時|はちじ|*]にだいがくへいきます。じゅぎょうは[九時|くじ|*]から[十二時|じゅうにじ]までです。[一時|いちじ|*]にひるごはんをたべます。[二時|にじ|*]にとしょかんでべんきょうします。べんきょうの[時間|じかん|*]はながいです。きょうはテストがありました。[百|ひゃく|*]てんでした！' +
    '[三時|さんじ|*]にデパートへいきます。さいふに[一万|いちまん|*][円|えん]あります。いい[時計|とけい|*]は[十万|じゅうまん|*][円|えん]です。[百万|ひゃくまん|*][円|えん]の[時計|とけい]もあります！やすい[時計|とけい]は[八千|はっせん|*][円|えん]です。でも、たけしさんは[時計|とけい]をかいません。[三千|さんぜん|*][円|えん]のほんをかいます。' +
    '[四時|よじ|*]にカフェへいきます。コーヒーは[三百|さんびゃく|*][円|えん]、ケーキは[六百|ろっぴゃく|*][円|えん]、サンドイッチは[八百|はっぴゃく|*][円|えん]です。ぜんぶで[千|せん|*][七百|ななひゃく][円|えん]です。たけしさんは[千円|せんえん|*]さつを[二|に]まいだします。おつりは[三百|さんびゃく][円|えん]です。' +
    '[五時|ごじ|*]にうちへかえります。おとうとがかずをかぞえます。「[一|いち|*]、[二|に|*]、[三|さん|*]、[四|よん|*]、[五|ご|*]、[六|ろく|*]、[七|しち|*]、[八|はち|*]、[九|きゅう|*]、[十|じゅう|*]！」[六時|ろくじ|*]にばんごはんをたべます。おとうとに[百円|ひゃくえん|*]のおかしをあげます。[十時|じゅうじ|*]にねます。',
  tr:'Takeshi is a third-year student. Every morning he gets up at seven. At eight he goes to the university. Classes are from nine to twelve. At one he eats lunch. At two he studies at the library. Study time is long. Today there was a test. He got a hundred points! At three he goes to a department store. He has ten thousand yen in his wallet. A nice watch is a hundred thousand yen. There is even a one-million-yen watch! A cheap watch is eight thousand yen. But Takeshi does not buy a watch. He buys a three-thousand-yen book. At four he goes to a café. Coffee is 300 yen, cake is 600 yen, and a sandwich is 800 yen. Altogether it is 1,700 yen. Takeshi takes out two thousand-yen bills. His change is 300 yen. At five he goes home. His little brother counts: "One, two, three, four, five, six, seven, eight, nine, ten!" At six they eat dinner. He gives his brother a hundred-yen snack. At ten he goes to bed.'},

 {lesson:4, t:'メアリーさんの日記', en:"Mary's diary",
  s:'わたしは[日本|にほん|*]にいます。[日本語|にほんご|*]をべんきょうしています。[毎日|まいにち|*]、[日記|にっき|*]をかきます。' +
    '[一月|いちがつ|*][十日|とおか]、[月曜日|げつようび|*]。がっこうで[日本語|にほんご]のクラスがありました。[日本人|にほんじん|*]のともだちとたくさんはなしました。' +
    '[火曜日|かようび|*]。としょかんで[本|ほん|*]をよみました。つくえの[上|うえ|*]に[本|ほん]がたくさんありました。つくえの[下|した|*]にねこがいました！' +
    '[水曜日|すいようび|*]。プールでおよぎました。[水|みず|*]はとてもつめたかったです。' +
    '[木曜日|もくようび|*]。[中国|ちゅうごく|*]のりゅうがくせいにあいました。[この人|このひと|*]はとてもおもしろいです。' +
    '[金曜日|きんようび|*]。[三時半|さんじはん|*]にデパートへいきました。デパートの[中|なか|*]はあたたかかったです。らいげつ、ハワイへいきます。だから、[水着|みずぎ|*]をかいました。' +
    '[土曜日|どようび|*]。[一人で|ひとりで|*]えいがをみました。' +
    '[日曜日|にちようび|*]。うちでゆっくりしました。たのしいいっしゅうかんでした。',
  tr:'I am in Japan. I am studying Japanese. Every day I write in my diary. January 10, Monday. I had Japanese class at school. I talked a lot with my Japanese friends. Tuesday. I read books at the library. There were lots of books on the desk. There was a cat under the desk! Wednesday. I swam in the pool. The water was very cold. Thursday. I met an international student from China. This person is very interesting. Friday. At three thirty I went to a department store. Inside the department store it was warm. Next month I am going to Hawaii, so I bought a swimsuit. Saturday. I saw a movie by myself. Sunday. I relaxed at home. It was a fun week.'},

 {lesson:5, t:'山の旅行', en:'A trip to the mountains',
  s:'[私|わたし|*]はせんしゅう、[山田さん|やまださん|*]と[田中さん|たなかさん|*]と[旅行|りょこう|*]に[行きました|いきました|*行く]。[天気|てんき|*]がとてもよかったです。' +
    '[一日|いちにち]めは[山|やま|*]にのぼりました。[山|やま]の[上|うえ]から[川|かわ|*]を[見ました|みました|*見る]。とてもきれいでした。[気持ち|きもち|*]がよかったです。' +
    'ひるに、[山|やま]の[食堂|しょくどう|*]で[山川さん|やまかわさん|*]にあいました。[山川さん|やまかわさん]はとても[元気な|げんきな|*][人|ひと]です。[食堂|しょくどう]の[食べ物|たべもの|*]はおいしかったです。[私|わたし]はそばを[食べました|たべました|*食べる]。[飲み物|のみもの|*]はおちゃでした。[山田さん|やまださん]はおちゃを[三|さん]ばい[飲みました|のみました|*飲む]。' +
    'よる、ホテルで[女の人|おんなのひと|*]と[男の人|おとこのひと|*]がうたをうたいました。[十一時|じゅういちじ]にへやの[電気|でんき|*]をけして、ねました。' +
    'つぎの[日|ひ]の[朝食|ちょうしょく|*]はパンとたまごでした。それから、まちの[銀行|ぎんこう|*]に[行って|いって]、おかねをおろしました。' +
    '[今日|きょう|*]、うちにかえりました。[今|いま|*]、[旅行|りょこう]のしゃしんを[見て|みて]います。とてもたのしい[旅行|りょこう]でした。',
  tr:'Last week I went on a trip with Ms. Yamada and Mr. Tanaka. The weather was very good. On the first day we climbed a mountain. From the top of the mountain I saw a river. It was very pretty. It felt good. At noon, at the cafeteria on the mountain, we met Mr. Yamakawa. Mr. Yamakawa is a very energetic person. The cafeteria food was delicious. I ate soba. To drink we had tea. Ms. Yamada drank three cups of tea. At night at the hotel, a woman and a man sang songs. At eleven I turned off the light in my room and went to sleep. Breakfast the next day was bread and eggs. Then I went to a bank in town and took out money. Today I came home. Now I am looking at photos from the trip. It was a really fun trip.'},

 {lesson:6, t:'東京のえき', en:'The station in Tokyo',
  s:'[先週|せんしゅう|*]、[私|わたし]は[大学|だいがく|*]のともだちと[東京|とうきょう|*]に[出かけました|でかけました|*出かける]。[東京|とうきょう]のえきはとても[大きい|おおきい|*]です。[出口|でぐち|*]がたくさんあります。[東口|ひがしぐち|*]、[西口|にしぐち|*]、[南口|みなみぐち|*]、[北口|きたぐち|*]……。[大変な|たいへんな|*]えきです。' +
    '[私|わたし]たちは[北口|きたぐち]で[先生|せんせい|*]をまちました。でも、[先生|せんせい]は[南口|みなみぐち]にいました！[十分|じゅっぷん|*]ぐらいまちました。' +
    'それから、えきを[出て|でて|*出る]、[右|みぎ|*]にまがって、[左|ひだり|*]にまがって、[五分|ごふん|*]ぐらいあるきました。' +
    '[先生|せんせい]の[学校|がっこう|*]はえきの[北|きた|*]にあります。えきの[南|みなみ|*]にはこうえんがあります。[東|ひがし|*]にはうみ、[西|にし|*]にはやまが[見えます|みえます]。' +
    '[学校|がっこう]には[外国人|がいこくじん|*]の[学生|がくせい|*]がたくさんいます。みんな[大学生|だいがくせい|*]で、いろいろな[外国|がいこく|*]からきました。みんな[自分|じぶん|*]のくにのことをはなしてくれました。たのしい[一日|いちにち]でした。',
  tr:"Last week I went out to Tokyo with friends from university. The station in Tokyo is very big. There are lots of exits: the East Exit, the West Exit, the South Exit, the North Exit... It is a tough station. We waited for our teacher at the North Exit. But the teacher was at the South Exit! We waited about ten minutes. Then we left the station, turned right, turned left, and walked about five minutes. The teacher's school is north of the station. South of the station there is a park. To the east you can see the sea, and to the west, mountains. There are lots of foreign students at the school. They are all college students, and they came from all kinds of foreign countries. They all told us about their own countries. It was a fun day."},

 {lesson:7, t:'京子さん', en:'Kyoko',
  s:'[京子|きょうこ|*]さんは[東京|とうきょう]の[高校|こうこう|*]の[二年生|にねんせい]です。[高校生|こうこうせい|*]は[毎日|まいにち]いそがしいです。' +
    '[京子|きょうこ]さんの[お父さん|おとうさん|*]は[会社員|かいしゃいん|*]です。[大きい|おおきい][会社|かいしゃ|*]ではたらいています。[お母さん|おかあさん|*]は[大学|だいがく]の[先生|せんせい]で、[文学|ぶんがく|*]をおしえています。[京子|きょうこ]さんはよく「[父|ちち|*]も[母|はは|*]もいそがしいです」といいます。' +
    '[京子|きょうこ]さんには[小さい|ちいさい|*]おとうとがいます。まだ[子ども|こども|*]です。' +
    '[京子|きょうこ]さんは[英語|えいご|*]と[日本|にほん]の[文化|ぶんか|*]が[大|だい]すきです。' +
    '[毎週|まいしゅう|*][日曜日|にちようび]、[京子|きょうこ]さんはうちのちかくの[神社|じんじゃ|*]に[行きます|いきます]。[神社|じんじゃ]に[入って|はいって|*入る]、おまいりをします。それから、ともだちに[会います|あいます|*会う]。' +
    '[京子|きょうこ]さんはスマホがほしいです。でも、スマホはとても[高い|たかい|*]です。[京子|きょうこ]さんは[五時|ごじ]にうちに[帰ります|かえります|*帰る]。',
  tr:'Kyoko is a second-year student at a high school in Tokyo. High school students are busy every day. Her father is an office worker. He works at a big company. Her mother is a university teacher and teaches literature. Kyoko often says, "My father and my mother are both busy." Kyoko has a little brother. He is still a child. Kyoko loves English and Japanese culture. Every Sunday Kyoko goes to the shrine near her house. She goes into the shrine and prays. Then she meets her friends. Kyoko wants a smartphone. But smartphones are very expensive. Kyoko goes home at five.'},

 {lesson:8, t:'駅員の田中さん', en:'Tanaka the station attendant',
  s:'[田中さん|たなかさん]は[駅員|えきいん|*]です。[田中さん|たなかさん]の[仕事|しごと|*]はとてもたいへんだと[思います|おもいます|*思う]。' +
    'まいあさ[五時|ごじ]におきて、[自転車|じてんしゃ|*]でえきに[行きます|いきます]。[車|くるま|*]はもっていません。' +
    'えきにはたくさんの[電車|でんしゃ|*]がきます。[私|わたし]は「[一日|いちにち]に[何人|なんにん|*]ぐらいの[人|ひと]がこのえきをつかいますか」と[聞きました|ききました|*聞く]。[田中さん|たなかさん]は「[十万人|じゅうまんにん]ぐらいです」と[言いました|いいました|*言う]。' +
    '[休み|やすみ|*]の[日|ひ]、[田中さん|たなかさん]はあさ[新聞|しんぶん|*]を[読みます|よみます|*読む]。それから、[新しい|あたらしい|*]りょうりを[作ります|つくります|*作る]。しゃしんもすきです。[田中さん|たなかさん]の[作品|さくひん|*]はとてもきれいです。' +
    'きのう、[田中さん|たなかさん]はかぜで[仕事|しごと]を[休みました|やすみました|*休む]。[私|わたし]は[電話|でんわ|*]で「だいじょうぶですか。あしたは[何時|なんじ|*]に[仕事|しごと]に[行きますか|いきますか]」と[聞きました|ききました]。[田中さん|たなかさん]は「あしたも[休みます|やすみます]。[次|つぎ|*]の[休み|やすみ]は[何|なに|*]をしましょうか」と[言っていました|いっていました]。',
  tr:'Mr. Tanaka is a station attendant. I think his job is really tough. Every morning he gets up at five and goes to the station by bicycle. He does not have a car. Lots of trains come to the station. I asked, "About how many people use this station in a day?" Mr. Tanaka said, "About a hundred thousand." On his days off, Mr. Tanaka reads the newspaper in the morning. Then he makes new dishes. He likes photography too. His work is very beautiful. Yesterday Mr. Tanaka took the day off work with a cold. I asked him on the phone, "Are you all right? What time are you going to work tomorrow?" He said, "I am taking tomorrow off too. What shall I do on my next day off?"'},

 {lesson:9, t:'有名な作家', en:'A famous author',
  s:'[私|わたし]の[親友|しんゆう|*]のマリアさんは[有名な|ゆうめいな|*][作家|さっか|*]です。マリアさんの[名前|なまえ|*]はみんな[知って|しって|*知る]います。マリアさんは[来週|らいしゅう|*][来日|らいにち|*]します。[日本|にほん]に[一週間|いっしゅうかん|*]います。マリアさんの[家族|かぞく|*]も[来ます|きます|*]。' +
    'マリアさんは[少女|しょうじょ|*]のとき、[古代|こだい|*]の[話|はなし|*]が[大|だい]すきでした。はじめての[本|ほん]は、[少年|しょうねん|*]と[白鳥|はくちょう|*]の[話|はなし]です。[白い|しろい|*][白鳥|はくちょう]が[人間|にんげん|*]になる[話|はなし]です。マリアさんは[白|しろ|*]がすきです。マリアさんの[家|いえ|*]も[白|しろ]です。[今|いま]は[新しい|あたらしい][本|ほん]を[書いて|かいて|*書く]います。' +
    'マリアさんは[毎日|まいにち]、[日本語|にほんご]の[教科書|きょうかしょ|*]と[辞書|じしょ|*]で[二時間|にじかん|*]べんきょうしています。でも、[会話|かいわ|*]はまだむずかしいと[言って|いって]います。[日本語|にほんご]は[少し|すこし|*][話す|はなす|*]ことができます。' +
    '[日本|にほん]には、マリアさんの[友だち|ともだち|*]や[知り合い|しりあい|*]はまだ[少ない|すくない|*]です。だから、[私|わたし]の[友人|ゆうじん|*]をしょうかいします。[友人|ゆうじん]の[知人|ちじん|*]は[中古|ちゅうこ|*]の[本|ほん]のみせをしています。みせは[大学|だいがく]とこうえんの[間|あいだ|*]にあります。[古い|ふるい|*][本|ほん]がたくさんあります。みせの[前|まえ|*]には[白い|しろい]ねこがいます。ねこはいつも[本|ほん]の[後ろ|うしろ|*]でねています。マリアさんにも[後で|あとで|*][見せたい|みせたい]です。' +
    'マリアさんが[来る|くる|*][日|ひ]、[私|わたし]は[午前中|ごぜんちゅう|*]に[家事|かじ|*]をします。ひこうきは[午前|ごぜん|*][十一時|じゅういちじ]につきます。[正午|しょうご|*]にいっしょにひるごはんを[食べます|たべます]。[午後|ごご|*]は[図書館|としょかん|*]に[行きます|いきます]。マリアさんの[本|ほん]が[図書館|としょかん]にあるからです。' +
    'でも、きょうは[雨|あめ|*]です。[山田さん|やまださん]は「[雨|あめ]がたくさんふっていますね。ひこうきは[来ない|こない|*]と[思います|おもいます]」と[言いました|いいました]。[図書館|としょかん]に[電話|でんわ]をすると、[図書館|としょかん]の[人|ひと]は「[少々|しょうしょう|*]おまちください」と[言いました|いいました]。' +
    '[最後に|さいごに|*]、マリアさんに[一つ|ひとつ]ききたいです。「つぎの[本|ほん]は、[何|なん]の[話|はなし]ですか。」',
  tr:'My best friend Maria is a famous author. Everyone knows her name. Next week Maria is coming to Japan. She will be in Japan for one week. Her family is coming too. When she was a girl, Maria loved stories of ancient times. Her first book is a story about a boy and a swan: a white swan that becomes a human. Maria likes white. Her house is white too. Now she is writing a new book. Every day Maria studies for two hours with a Japanese textbook and a dictionary. But she says conversation is still hard. She can speak a little Japanese. Maria does not have many friends or acquaintances in Japan yet, so I will introduce my friend. My friend\'s acquaintance runs a secondhand bookshop. The shop is between the university and the park. It has lots of old books. In front of the shop there is a white cat. The cat always sleeps behind the books. I want to show Maria later too. On the day Maria comes, I will do housework in the morning. The plane arrives at 11 a.m. At noon we will eat lunch together. In the afternoon we will go to the library, because Maria\'s books are there. But today it is raining. Ms. Yamada said, "It is raining a lot. I don\'t think the plane will come." When I called the library, the librarian said, "Just a moment, please." Lastly, there is one thing I want to ask Maria: "What is your next book about?"'},

 {lesson:10, t:'雪の町のお正月', en:'New Year in a snowy town',
  s:'[私|わたし]は[北|きた]の[小さい|ちいさい][町|まち|*]に[住んで|すんで|*住む]います。[今年|ことし|*]の[お正月|おしょうがつ|*]は[雪|ゆき|*]がたくさんふりました。' +
    '[毎朝|まいあさ|*]、[家|いえ]の[前|まえ]の[道|みち|*]の[雪|ゆき]をかきます。[朝|あさ|*]はとてもさむいですが、[夜明け|よあけ|*]の[町|まち]はとてもきれいです。[家|いえ]の[前|まえ]には[大きい|おおきい][木|き]が[立って|たって|*立つ]います。[木|き]の[上|うえ]にも[雪|ゆき]があります。' +
    '[子ども|こども]たちは[新雪|しんせつ|*]の[上|うえ]で[長い|ながい|*][間|あいだ]あそびました。そして、[大きい|おおきい][雪だるま|ゆきだるま|*]を[作りました|つくりました]。' +
    '[私|わたし]はかさを[持って|もって|*持つ]、[買い物|かいもの|*]に[行きました|いきました]。[町|まち]の[売店|ばいてん|*]でおもちを[売って|うって|*売る]いました。[私|わたし]はおもちを[買いました|かいました|*買う]。' +
    '[父|ちち]は[自動車|じどうしゃ|*]の[売買|ばいばい|*]の[仕事|しごと]をしています。でも、[お正月|おしょうがつ]は[仕事|しごと]が[休み|やすみ]です。[家族|かぞく]みんな、[自由|じゆう|*]な[時間|じかん]がたくさんあります。' +
    '[友だち|ともだち]がケーキを[持ってきました|もってきました|*持ってくる]。いっしょにねんがじょうを[書きました|かきました]。「この[住所|じゅうしょ|*]は[正しい|ただしい|*]ですか」と[友だち|ともだち]に[聞きました|ききました]。' +
    '[夜|よる|*]、[家族|かぞく]でテレビを[見ました|みました]。[夜中|よなか|*]までおきていました。[今夜|こんや|*]も[雪|ゆき]がふると[思います|おもいます]。[来年|らいねん|*]もいい[年|とし|*]になるといいですね。',
  tr:"I live in a small town in the north. This New Year it snowed a lot. Every morning I shovel the snow on the road in front of my house. Mornings are very cold, but the town at dawn is very beautiful. A big tree stands in front of my house. There is snow on top of the tree too. The children played on the new snow for a long time. Then they made a big snowman. I took an umbrella and went shopping. A stand in town was selling rice cakes. I bought some. My father's job is buying and selling cars. But at New Year his work is closed. The whole family has lots of free time. A friend brought a cake. Together we wrote New Year's cards. I asked my friend, \"Is this address right?\" At night the family watched TV. We stayed up until the middle of the night. I think it will snow tonight too. I hope next year is a good year too."},

 {lesson:11, t:'川口市からの手紙', en:'A letter from Kawaguchi City',
  s:'[山田さん|やまださん]、お[元気|げんき]ですか。[私|わたし]は[最近|さいきん|*]、[川口市|かわぐちし|*]に[住んで|すんで]います。[近所|きんじょ|*]の[人|ひと]はみんな[明るい|あかるい|*]です。[近所|きんじょ]のおばあさんは、[好意|こうい|*]でよくやさいをくれます。' +
    '[私|わたし]のアパートは[小さい|ちいさい]ですが、[台所|だいどころ|*]は[大きい|おおきい]です。いい[所|ところ|*]です。[台所|だいどころ]で、[私|わたし]の[好物|こうぶつ|*]のカレーをよく[作ります|つくります]。' +
    '[私|わたし]は[大学院|だいがくいん|*]で[勉強して|べんきょうして|*勉強する]います。[勉強|べんきょう]はたいへんですが、[毎日|まいにち][勉めて|つとめて|*勉める]います。[大学院|だいがくいん]の[先生|せんせい]はとても[有能な|ゆうのうな|*][人|ひと]ですが、ちょっと[強情な|ごうじょうな|*][人|ひと]です。いつも「[勤勉な|きんべんな|*][学生|がくせい]になりなさい」と[言います|いいます]。' +
    '[先月|せんげつ]、[病気|びょうき|*]になって、[病院|びょういん|*]に[行きました|いきました]。でも、もう[元気|げんき]です。' +
    '[家|いえ]の[近く|ちかく|*]には[美容院|びよういん|*]や[映画館|えいがかん|*]が[有ります|あります|*有る]。しゅうまつは[映画|えいが|*]を[見たり|みたり]、[市場|いちば|*]で[買い物|かいもの]をしたりします。[市場|いちば]の[近く|ちかく]の[市役所|しやくしょ|*]のちゅうしゃじょうは[有料|ゆうりょう|*]です。' +
    '[川口市|かわぐちし]の[市長|しちょう|*]は、[前|まえ]は[歌手|かしゅ|*]だったそうです。[市長|しちょう]はよく[歌|うた|*]を[歌います|うたいます|*歌う]。[先週|せんしゅう]のサッカーのしあいでは、[国歌|こっか|*]を[歌いました|うたいました]。でも、[歌詞|かし|*]を[少し|すこし]まちがえました！[川口市|かわぐちし]のサッカーチームは[強い|つよい|*]です。とても[強力な|きょうりょくな|*]チームです。' +
    '[近所|きんじょ]には[画家|がか|*]も[住んで|すんで]います。[画家|がか]は[古代|こだい]の[文明|ぶんめい|*]のえをかいています。[私|わたし]にえのことを[説明|せつめい|*]してくれました。[画家|がか]のおくさんは[手話|しゅわ|*]で[話します|はなします]。[私|わたし]も[手話|しゅわ]を[勉強|べんきょう]したいです。[手|て|*]で[話す|はなす]のはおもしろいと[思います|おもいます]。' +
    '[私|わたし]の[好きな|すきな|*]ことは[折り紙|おりがみ|*]です。[和紙|わし|*]で[折り紙|おりがみ]を[作ります|つくります]。[紙|かみ|*]は[中国|ちゅうごく]の[古い|ふるい][発明|はつめい|*]です。それから、[大好きな|だいすきな|*][漫画|まんが|*]もたくさん[読みます|よみます]。[漫画|まんが]の[表紙|ひょうし|*]を[見る|みる]のも[好き|すき]です。[私|わたし]の[好み|このみ|*]はちょっと[古い|ふるい]です。' +
    'よるは[川|かわ]に[月|つき]が[映って|うつって|*映る]、とてもきれいです。' +
    '[来年|らいねん]、[外国|がいこく]へ[一人旅|ひとりたび|*]をする[計画|けいかく|*]があります。もう[旅券|りょけん|*]もあります。その[前|まえ]に、[山田さん|やまださん]といっしょに[古い|ふるい][旅館|りょかん|*]に[行きたい|いきたい]です。' +
    'また[手紙|てがみ|*]を[書いて|かいて]くださいね。',
  tr:'Dear Ms. Yamada, how are you? Recently I have been living in Kawaguchi City. The people in my neighborhood are all cheerful. An old woman in the neighborhood often gives me vegetables out of goodwill. My apartment is small, but the kitchen is big. It is a nice place. In the kitchen I often make curry, my favorite food. I am studying at graduate school. Studying is hard, but I try hard every day. My graduate school professor is a very talented person, but a bit stubborn. He always says, "Be a diligent student." Last month I got sick and went to the hospital. But I am fine now. Near my house there are beauty salons and a movie theater. On weekends I do things like watch movies and shop at the market. The parking lot at city hall near the market charges a fee. They say the mayor of Kawaguchi used to be a singer. The mayor often sings songs. At last week\'s soccer game he sang the national anthem. But he got some of the lyrics wrong! Kawaguchi\'s soccer team is strong. It is a very powerful team. A painter lives in my neighborhood too. The painter paints pictures of ancient civilizations. He explained his paintings to me. The painter\'s wife speaks in sign language. I want to study sign language too. I think talking with your hands is interesting. What I like is origami. I make origami with Japanese paper. Paper is an old Chinese invention. I also read lots of comics, which I love. I like looking at the comic covers too. My taste is a bit old-fashioned. At night the moon is reflected in the river, and it is very beautiful. Next year I am planning to travel alone abroad. I already have a passport. Before that, I want to go to an old Japanese inn with you. Please write me a letter again.'},

 {lesson:12, t:'赤い牛', en:'The red cow',
  s:'[昔々|むかしむかし|*]、[山|やま]の[近く|ちかく]の[小さい|ちいさい][町|まち]に、まじめな[男|おとこ]が[住んで|すんで]いました。[男|おとこ]は[毎朝|まいあさ][早起きして|はやおきして|*早起きする]、[一日中|いちにちじゅう]はたけで[働きました|はたらきました|*働く]。' +
    '[男|おとこ]は[赤い|あかい|*][牛|うし|*]をかっていました。めずらしい[色|いろ|*]の[牛|うし]です。その[牛|うし]の[牛乳|ぎゅうにゅう|*]はとてもおいしかったです。[男|おとこ]は[牛|うし]が[大好き|だいすき]だったので、[牛肉|ぎゅうにく|*]は[食べませんでした|たべませんでした]。' +
    'ある[日|ひ]、[男|おとこ]はいつもより[早い|はやい|*][時間|じかん]に[起きました|おきました|*起きる]。[牛|うし]がいません！[男|おとこ]は[山|やま]に[行きました|いきました]。' +
    '[山|やま]の[上|うえ]に[神さま|かみさま|*]がいました。[神さま|かみさま]は[青い|あおい|*]きものをきていました。「あなたの[牛|うし]はここにいますよ。[一度|いちど|*]だけ、ねがいを[言って|いって]ください。」' +
    '[男|おとこ]は「[別に|べつに|*]ほしいものはありません。[牛|うし]を[連れて帰って|つれてかえって|*連れて帰る]もいいですか」と[言いました|いいました]。[神さま|かみさま]はわらって、[色々な|いろいろな|*]たからものと[牛|うし]をくれました。そして、「[今度|こんど|*]はおくさんもつれてきてください」と[言いました|いいました]。[男|おとこ]と[神さま|かみさま]は[山|やま]で[別れました|わかれました|*別れる]。' +
    'そのとき、おくさんが[男|おとこ]を[起こしました|おこしました|*起こす]。「もう[朝|あさ]ですよ！」ゆめだったんです。' +
    'でも、[外|そと]に[出る|でる]と、[牛|うし]のとなりに[赤|あか|*]と[青|あお|*]のはこがありました。[男|おとこ]はたからものを[自分|じぶん]のために[使わないで|つかわないで|*使う]、[町|まち]の[人|ひと]たちにあげました。' +
    'これは[私|わたし]の[好きな|すきな][昔話|むかしばなし|*]です。[大昔|おおむかし|*]の[話|はなし]ですが、[昔|むかし|*]から[子ども|こども]たちに[人気|にんき]があります。',
  tr:'Once upon a time, in a small town near a mountain, there lived an honest man. Every morning he got up early and worked in the fields all day. The man kept a red cow. It was a cow of an unusual color. Its milk was very good. The man loved the cow, so he did not eat beef. One day the man got up at an earlier time than usual. The cow was gone! The man went to the mountain. At the top of the mountain there was a god. The god was wearing a blue kimono. "Your cow is here. Tell me one wish, just once." The man said, "There is nothing in particular I want. May I take my cow back home?" The god laughed and gave him all kinds of treasures along with the cow. Then the god said, "Next time, bring your wife too." The man and the god parted on the mountain. Just then, his wife woke the man up. "It is already morning!" It had been a dream. But when he went outside, next to the cow there were a red box and a blue box. The man did not use the treasures for himself; he gave them to the people of the town. This is an old tale I like. It is a story from ancient times, but it has been popular with children since long ago.'},

 {lesson:13, t:'海の町', en:'A town by the sea',
  s:'きのう、[私|わたし]は[海|うみ|*]の[近く|ちかく]の[町|まち]に[旅行|りょこう]しました。ひこうきは[昼|ひる|*]に[空港|くうこう|*]に[着きました|つきました|*着く]。' +
    'でも、ひこうきの[中|なか]で[気分が悪く|きぶんがわるく|*気分が悪い]なりました。[体|からだ|*]がおもくて、とても[不安な|ふあんな|*][気持ち|きもち]でした。[朝ご飯|あさごはん|*]を[食べすぎた|たべすぎた]からだと[思います|おもいます]。ホテルで[少し|すこし][休んで|やすんで]、[元気|げんき]になりました。' +
    '[昼ご飯|ひるごはん|*]は[海|うみ]の[近く|ちかく]のレストランで[食べました|たべました]。[特に|とくに|*][鳥|とり|*]の[料理|りょうり|*]がおいしかったです。[肉|にく|*]もさかなもおいしいし、[安い|やすい|*]し、さいこうでした。[ご飯|ごはん|*]を[三|さん]ばいも[食べました|たべました]。' +
    '[午後|ごご]は[着物|きもの|*]を[着て|きて|*着る]、[町|まち]を[見|み]に[行きました|いきました]。[同じ|おなじ|*][着物|きもの]を[着た|きた][人|ひと]が[三人|さんにん]いて、みんなでわらいました。[町|まち]には[古い|ふるい][物|もの|*]がたくさんあります。' +
    'でも、[夜|よる]は[天気|てんき]が[悪く|わるく|*悪い]なりました。[雨|あめ]で、[電車|でんしゃ]が[一時間|いちじかん]も[来ませんでした|きませんでした]。[最悪|さいあく|*]でした！' +
    'あしたは[無理な|むりな|*][計画|けいかく]はやめて、ホテルでゆっくりします。',
  tr:'Yesterday I traveled to a town near the sea. The plane arrived at the airport at noon. But on the plane I started to feel sick. My body felt heavy, and I felt very anxious. I think it was because I ate too much breakfast. I rested a little at the hotel and felt better. I ate lunch at a restaurant near the sea. The chicken dishes were especially good. The meat and the fish were both delicious, and it was cheap, so it was the best. I even ate three bowls of rice. In the afternoon I put on a kimono and went to see the town. There were three people wearing the same kimono, and we all laughed. The town has lots of old things. But at night the weather turned bad. Because of the rain, the train did not come for a whole hour. It was the worst! Tomorrow I will give up on impossible plans and relax at the hotel.'},

 {lesson:14, t:'留学の一年', en:'My year abroad',
  s:'[去年|きょねん|*]、[私|わたし]はアメリカに[留学しました|りゅうがくしました|*留学する]。[今|いま]は[若者|わかもの|*]がたくさん[留学|りゅうがく]する[時代|じだい|*]です。' +
    'アメリカで[留学生|りゅうがくせい|*]の[友だち|ともだち]がたくさんできました。[彼|かれ|*]は[日本人|にほんじん]で、[彼女|かのじょ|*]は[中国|ちゅうごく]から[来ました|きました]。[二人|ふたり]とも[音楽|おんがく|*]が[大好き|だいすき]で、いっしょにバンドをしていました。とても[楽しい|たのしい|*][毎日|まいにち]でした。' +
    'ある[日|ひ]、[彼|かれ]は[急に|きゅうに|*][病気|びょうき]になりました。[私|わたし]たちは[急いで|いそいで|*急ぐ]タクシーに[乗って|のって|*乗る]、[病院|びょういん]に[行きました|いきました]。[医者|いしゃ|*]はとても[親切な|しんせつな|*][人|ひと]でした。' +
    '[彼|かれ]の[両親|りょうしん|*]は[日本|にほん]にいます。[私|わたし]は[彼|かれ]の[家|いえ]に[電話|でんわ]をしましたが、[留守|るす|*]でした。[夜|よる]、[彼|かれ]の[父親|ちちおや|*]から[電話|でんわ]がありました。' +
    '[彼女|かのじょ]は[大学|だいがく]の[近く|ちかく]の[店|みせ|*]で、くだものを[買って|かって]きました。[私|わたし]はりんごを[切って|きって|*切る]、[彼|かれ]にあげました。' +
    '[元気|げんき]になってから、[彼|かれ]は「[本当に|ほんとうに|*]ありがとう」と[言いました|いいました]。[本当に|ほんとうに][楽しい|たのしい][一年|いちねん]でした。',
  tr:'Last year I studied abroad in America. These days are an era when lots of young people study abroad. In America I made lots of friends who were international students. He was Japanese, and she came from China. They both loved music, and we were in a band together. Every day was a lot of fun. One day he suddenly got sick. We hurried, got in a taxi, and went to the hospital. The doctor was a very kind person. His parents are in Japan. I called his home, but no one was there. At night his father called. She bought some fruit at a shop near the university. I cut an apple and gave it to him. After he got better, he said, "Thank you, really." It was a really fun year.'},

 {lesson:15, t:'夏休みの旅行', en:'A summer vacation trip',
  s:'[夏休み|なつやすみ|*]に、[友だち|ともだち]と[車|くるま]を[借りて|かりて|*借りる]、[古い|ふるい][町|まち]に[行きました|いきました]。[私|わたし]が[運転しました|うんてんしました|*運転する]。[夏|なつ|*]の[道|みち]はとてもこんでいました。' +
    'ガソリンが[足りない|たりない|*足りる]かもしれないので、[町|まち]に[入る|はいる][前|まえ]にガソリンスタンドに[行きました|いきました]。' +
    '[町|まち]には[有名な|ゆうめいな][お寺|おてら|*]があります。[地図|ちず|*]を[見ました|みました]が、[お寺|おてら]の[場所|ばしょ|*]がわかりませんでした。[町|まち]の[人|ひと]に[聞く|きく]と、「この[道|みち]を[通って|とおって|*通る]、[大きい|おおきい][建物|たてもの|*]の[前|まえ]を[右|みぎ]ですよ」と[言いました|いいました]。' +
    '[お寺|おてら]はとても[広い|ひろい|*]です。いけには[大きい|おおきい][魚|さかな|*]がたくさんいました。かんばんに「いけに[足|あし|*]を[入れないで|いれないで]ください」と[書いて|かいて]ありました。[友だち|ともだち]は[日本語|にほんご]の[意味|いみ|*]がわからなかったので、[私|わたし]が[説明|せつめい]しました。' +
    'おぼうさんは「この[魚|さかな]は[百年|ひゃくねん]も[生きて|いきて]いるんです。[死ぬ|しぬ|*]まで、ずっとここにいます」と[言いました|いいました]。そして、「いけの[近く|ちかく]はすべるので、[注意して|ちゅういして|*注意する]ください」と[言いました|いいました]。' +
    '[帰る|かえる][前|まえ]に、[雨|あめ]がふってきました。[私|わたし]たちは[地下|ちか|*]のちゅうしゃじょうまで[走りました|はしりました|*走る]。',
  tr:'Over summer vacation, my friend and I borrowed a car and went to an old town. I drove. The summer roads were very crowded. We might not have had enough gas, so before entering the town we went to a gas station. The town has a famous temple. We looked at the map but could not figure out where the temple was. When we asked someone in town, they said, "Go along this road, and turn right in front of the big building." The temple is very spacious. In the pond there were lots of big fish. A sign said, "Please do not put your feet in the pond." My friend did not understand what the Japanese meant, so I explained it. The monk said, "This fish has been alive for a hundred years. It will stay here until it dies." Then he said, "It is slippery near the pond, so please be careful." Before we went home, it started to rain. We ran to the underground parking lot.'},

 {lesson:16, t:'週末の教室', en:'The weekend classroom',
  s:'[私|わたし]は[週末|しゅうまつ|*]に[子供|こども|*]たちに[英語|えいご]を[教えて|おしえて|*教える]います。[教室|きょうしつ|*]は[本屋|ほんや|*]の[二|に]かいにあります。' +
    '[教室|きょうしつ]は[土曜日|どようび]の[夕方|ゆうがた|*][四時|よじ]に[始まります|はじまります|*始まる]。[子供|こども]たちが[来る|くる][前|まえ]に、[部屋|へや|*]のまどを[開けて|あけて|*開ける]、[安全|あんぜん|*]かどうかチェックします。' +
    'まず、みんなで[歌|うた]を[歌って|うたって]から、[勉強|べんきょう]を[始めます|はじめます|*始める]。[子供|こども]たちは[世界|せかい|*]の[国|くに]について[考える|かんがえる|*]のが[好き|すき]です。[世界|せかい]の[国|くに]の[名前|なまえ]を[全部|ぜんぶ|*][言える|いえる][子供|こども]もいます！' +
    '[英語|えいご][以外|いがい|*]に、[日本|にほん]の[歌|うた]も[教えます|おしえます]。オンラインのクラスには、[全国|ぜんこく|*]から[子供|こども]たちが[来ます|きます]。' +
    '[教室|きょうしつ]にはうさぎがいて、[子供|こども]たちが[世話|せわ|*]をしてくれます。[小さい|ちいさい][子|こ]がないている[時|とき]、[私|わたし]はいつもその[子|こ]の[味方|みかた|*]です。[勉強|べんきょう]の[後|あと]で、みんなで[外|そと]で[運動|うんどう|*]をします。' +
    '[帰り|かえり]の[時間|じかん]には、[お母さん|おかあさん]たちが[車|くるま]でむかえに[来ます|きます]。[雨|あめ]の[日|ひ]は、「[運転|うんてん|*]に[気|き]をつけてくださいね」と[言います|いいます]。',
  tr:'On weekends I teach English to children. The classroom is on the second floor of a bookstore. Class starts at four in the evening on Saturdays. Before the children come, I open the windows in the room and check that it is safe. First we all sing a song, and then we begin studying. The children like thinking about the countries of the world. Some children can say the names of all the countries in the world! Besides English, I teach Japanese songs too. Children from all over the country come to the online class. There is a rabbit in the classroom, and the children take care of it for me. When a small child is crying, I am always on that child\'s side. After studying, we all exercise outside. At going-home time, the mothers come to pick them up by car. On rainy days I tell them, "Please be careful driving."'},

 {lesson:17, t:'小野さんの生活', en:"Ms. Ono's life",
  s:'[小野さん|おのさん|*]は[二十五歳|にじゅうごさい|*]です。[去年|きょねん][結婚しました|けっこんしました|*結婚する]。[ご主人|ごしゅじん|*]はカメラマンで、[主に|おもに|*][建物|たてもの]の[写真|しゃしん|*]をとっています。' +
    '[小野さん|おのさん]は[大学院|だいがくいん]の[学生|がくせい]です。[小野さん|おのさん]の[分野|ぶんや|*]は[古代|こだい]の[文字|もじ|*]です。[古い|ふるい][本|ほん]の[文字|もじ]をノートに[写したり|うつしたり|*写す]、[古い|ふるい][手紙|てがみ]を[集めたり|あつめたり|*集める]しています。[漢字|かんじ|*]も[大好き|だいすき]で、[毎週|まいしゅう]しょどうを[習って|ならって|*習う]います。' +
    '[先週|せんしゅう]、[小野さん|おのさん]は[大学|だいがく]で[自分|じぶん]の[活動|かつどう|*]について[発表しました|はっぴょうしました|*発表する]。[結果|けっか|*]はとてもよかったそうです。' +
    '[結婚|けっこん]してから、[生活|せいかつ|*]がかわったそうです。[毎朝|まいあさ]、[ご主人|ごしゅじん]といっしょにこうえんを[歩く|あるく|*]そうです。「[一人|ひとり]で[歩く|あるく]より、[二人|ふたり]の[方|ほう]が[楽しい|たのしい]です」と[言って|いって]いました。',
  tr:'Ms. Ono is twenty-five. She got married last year. Her husband is a photographer and mainly takes pictures of buildings. Ms. Ono is a graduate student. Her field is ancient writing. She copies the letters from old books into a notebook and collects old letters. She loves kanji too, and every week she learns calligraphy. Last week Ms. Ono gave a presentation at the university about her own activities. She says the result was very good. She says her life changed after she got married. Every morning she walks in the park with her husband. She said, "Walking as two is more fun than walking alone."'},

 {lesson:18, t:'たいへんな一日', en:'A tough day',
  s:'[私|わたし]の[留学|りゅうがく]の[目的|もくてき|*]は[日本語|にほんご]の[勉強|べんきょう]です。でも、[今日|きょう]は[大変な|たいへんな][一日|いちにち]でした。' +
    '[朝|あさ]、[試験|しけん|*]がありました。[試験|しけん]が[終わって|おわって|*終わる]から、[友だち|ともだち]のひっこしをてつだいました。おもいはこを[運んだり|はこんだり]、つくえを[動かしたり|うごかしたり]しました。[力仕事|ちからしごと|*]はたいへんでしたが、いい[経験|けいけん|*]になりました。' +
    '[友だち|ともだち]の[洋服|ようふく|*]がよごれてしまったので、[私|わたし]の[服|ふく|*]を[貸して|かして|*貸す]あげました。' +
    '[夜|よる]、[宿題|しゅくだい|*]をしながら、ねてしまいました。[目|め|*]がさめると、もう[朝|あさ]でした！[授業|じゅぎょう|*]まで、あと[十分|じゅっぷん]しかありません。' +
    '[留学|りゅうがく]の[目的|もくてき]は[勉強|べんきょう]なのに……。',
  tr:"The purpose of my study abroad is to study Japanese. But today was a tough day. In the morning I had an exam. After the exam was over, I helped a friend move. I did things like carry heavy boxes and move desks. The physical labor was hard, but it was a good experience. My friend's clothes got dirty, so I lent them some of my clothes. At night I fell asleep while doing my homework. When I opened my eyes, it was already morning! There are only ten minutes left until class. And the purpose of my study abroad is studying..."},

 {lesson:19, t:'先生への手紙', en:'A letter to my teacher',
  s:'[山下先生|やましたせんせい]、お[元気|げんき]でいらっしゃいますか。' +
    '[日本|にほん]は[今|いま]、[春|はる|*]です。[花|はな|*]がとてもきれいです。[私|わたし]は[秋|あき|*]に[日本|にほん]に[来ました|きました]。[秋|あき]の[山|やま]もきれいでしたし、[冬|ふゆ|*]の[雪|ゆき]もすばらしかったです。[冬休み|ふゆやすみ|*]にはホストファミリーとスキーに[行きました|いきました]。' +
    'ホストファミリーには[兄弟|きょうだい|*]が[三人|さんにん]います。[お兄さん|おにいさん|*]は[大学院|だいがくいん]で[工学|こうがく|*]の[研究|けんきゅう|*]をしています。[お姉さん|おねえさん|*]はこの[春|はる]、[大学|だいがく]を[卒業しました|そつぎょうしました|*卒業する]。' +
    '[私|わたし]にも[兄|あに|*]と[姉|あね|*]がいます。[兄|あに]は[先生|せんせい]の[授業|じゅぎょう]が[大好き|だいすき]だったと[言って|いって]いました。' +
    '[日本|にほん]の[大学|だいがく]は[宿題|しゅくだい]が[多い|おおい|*]ですが、[毎日|まいにち][楽しい|たのしい]です。' +
    '[一つ|ひとつ][質問|しつもん|*]があります。[先生|せんせい]は[夏|なつ]に[日本|にほん]にいらっしゃいますか。お[会い|あい]できたらうれしいです。',
  tr:'Dear Professor Yamashita, are you well? In Japan it is spring now. The flowers are very beautiful. I came to Japan in the autumn. The mountains in autumn were beautiful, and the snow in winter was wonderful too. Over winter vacation I went skiing with my host family. My host family has three siblings. The older brother is doing engineering research at graduate school. The older sister graduated from university this spring. I have an older brother and an older sister too. My older brother said he loved your classes. Japanese universities give a lot of homework, but every day is fun. I have one question. Will you be coming to Japan in the summer? I would be happy if I could see you.'},

 {lesson:20, t:'ねこの皿', en:"The cat's dish",
  s:'[昔|むかし]、[古い|ふるい][物|もの]を[売ったり|うったり][買ったり|かったり]する[男|おとこ]がいました。ある[日|ひ]、[男|おとこ]は[小さい|ちいさい][茶店|ちゃみせ|*]の[前|まえ]で[止まりました|とまりました|*止まる]。[男|おとこ]が[お茶|おちゃ|*]を[飲んで|のんで]いると、ねこが[一枚|いちまい|*]の[皿|さら|*]でミルクを[飲んで|のんで]いました。' +
    '[男|おとこ]はその[皿|さら]を[見て|みて]、びっくりしました。とても[高い|たかい][皿|さら]だったからです。[男|おとこ]は[心|こころ|*]の[中|なか]で「この[皿|さら]を[安く|やすく][買おう|かおう]」と[思いました|おもいました]。' +
    '「かわいいねこですね。このねこを[三両|さんりょう|*]で[売って|うって]いただけませんか。」[茶店|ちゃみせ]の[主人|しゅじん]は「どうぞ」と[言いました|いいました]。[男|おとこ]は[三両|さんりょう]を[払いました|はらいました|*払う]。' +
    'それから、[男|おとこ]は[大きい|おおきい][声|こえ|*]で[言いました|いいました]。「ねこは[同じ|おなじ][皿|さら]じゃないと[食べない|たべない]でしょう。この[皿|さら]ももらって[行きます|いきます]よ。」' +
    '[主人|しゅじん]は[笑って|わらって|*笑う]、「その[皿|さら]は[絶対に|ぜったいに|*]だめです。[三百両|さんびゃくりょう]の[皿|さら]ですから」と[言いました|いいました]。' +
    '「では、どうしてねこにその[皿|さら]を[使う|つかう]んですか。」「この[皿|さら]を[使う|つかう]と、ときどきねこが[三両|さんりょう]で[売れる|うれる]んですよ。」' +
    '[男|おとこ]はあたまが[痛く|いたく|*痛い]なりました。[主人|しゅじん]は[今|いま]もこのしょうばいを[続けて|つづけて|*続ける]いるそうです。',
  tr:'Long ago there was a man who bought and sold old things. One day the man stopped in front of a small teahouse. While he was drinking tea, a cat was drinking milk from a plate. The man looked at the plate and was startled, because it was a very valuable plate. In his heart he thought, "I will buy this plate cheap." "What a cute cat. Would you sell me this cat for three ryo?" The teahouse owner said, "Go ahead." The man paid three ryo. Then the man said in a loud voice, "A cat won\'t eat unless it has the same dish. I\'ll take this plate too." The owner laughed and said, "That plate? Absolutely not. It\'s a three-hundred-ryo plate." "Then why do you use that plate for a cat?" "When I use this plate, sometimes the cat sells for three ryo." The man got a headache. They say the owner is still running this business today.'},

 {lesson:21, t:'台風の日', en:'The day of the typhoon',
  s:'きのう、[私|わたし]は[初めて|はじめて|*][台風|たいふう|*]を[経験しました|けいけんしました]。[初めは|はじめは|*]、だいじょうぶだと[思って|おもって]いました。でも、[風|かぜ]がとても[強く|つよく]なって、[電車|でんしゃ]が[止まって|とまって]しまいました。' +
    '[父|ちち]は[会社|かいしゃ]に[行く|いく][電車|でんしゃ]に[乗り遅れました|のりおくれました|*乗り遅れる]。[大学|だいがく]にいる[弟|おとうと|*]も[帰り|かえり]が[遅れました|おくれました|*遅れる]。[母|はは]はとても[心配な|しんぱいな|*][様子|ようす]でした。[弟|おとうと]は[夜|よる][遅く|おそく|*遅い][帰って|かえって]きました。' +
    '[家|いえ]の[前|まえ]の[木|き]がたおれて、[車|くるま]が[二台|にだい|*]こわされました。[木|き]はとても[重い|おもい|*]ので、[家族|かぞく]だけでは[動かせません|うごかせません]でした。となりの[若い|わかい|*][人|ひと]たちがてつだってくれました。' +
    '[妹|いもうと|*]は[一日中|いちにちじゅう][犬|いぬ|*]をだいていました。[犬|いぬ]は[風|かぜ]の[音|おと]がこわかったようです。[友だち|ともだち]も[心配|しんぱい]して、メールを[送って|おくって|*送る]くれました。' +
    '[台風|たいふう]の[後|あと]の[空|そら]は、[信じられない|しんじられない|*信じる]ほどきれいでした。[家族|かぞく]みんなが[無事|ぶじ]で、とても[幸せな|しあわせな|*][気持ち|きもち]になりました。',
  tr:'Yesterday I experienced a typhoon for the first time. At first I thought it would be fine. But the wind got very strong, and the trains stopped. My father missed his train to the office. My younger brother, who was at the university, was late getting home too. My mother looked very worried. My brother came home late at night. The tree in front of our house fell, and two cars were wrecked. The tree was so heavy that our family alone could not move it. The young people next door helped us. My younger sister held the dog all day. The dog seemed scared of the sound of the wind. My friends were worried too and sent me messages. The sky after the typhoon was unbelievably beautiful. Everyone in my family was safe, and I felt very happy.'},

 {lesson:22, t:'黒木さんと東京駅', en:'Mr. Kuroki and Tokyo Station',
  s:'[黒木さん|くろきさん|*]は[会社員|かいしゃいん]です。[毎日|まいにち][残業|ざんぎょう|*]がありますが、[夜|よる]は[小説|しょうせつ|*]を[書いて|かいて]います。' +
    'ある[日|ひ]、[黒木さん|くろきさん]は[東京駅|とうきょうえき|*]で[友だち|ともだち]を[待って|まって|*待つ]いました。でも、[友だち|ともだち]は[来ませんでした|きませんでした]。[急な|きゅうな][用事|ようじ|*]ができたのです。[友だち|ともだち]は「やくそくを[守れなくて|まもれなくて|*守る]、ごめんなさい」というメッセージを[残して|のこして|*残す]いました。' +
    '[黒木さん|くろきさん]は[一人|ひとり]で[駅|えき|*]の[中|なか]を[歩きました|あるきました]。[東京駅|とうきょうえき]はとても[広い|ひろい]です。[黒木さん|くろきさん]も[昔|むかし]、[一回|いっかい|*]まよったことがあります。' +
    '[黒い|くろい|*]かばんを[持った|もった][外国人|がいこくじん]の[女の人|おんなのひと]が、[黒木さん|くろきさん]に[道|みち]を[聞きました|ききました]。[黒木さん|くろきさん]は[行き方|いきかた]をゆっくり[説明して|せつめいして|*説明する]、[出口|でぐち]まで[案内しました|あんないしました|*案内する]。' +
    '[女の人|おんなのひと]はおれいに、[小さい|ちいさい][お守り|おまもり|*]をくれました。「これは[日本|にほん]で[一番|いちばん|*][有名な|ゆうめいな][神社|じんじゃ]のお[守り|まもり]です。[今日|きょう]、[買いました|かいました]。」' +
    '[黒木さん|くろきさん]はこの[日|ひ]のことを[忘れない|わすれない|*忘れる]でしょう。[次|つぎ]の[小説|しょうせつ]に[書く|かく]つもりです。',
  tr:'Mr. Kuroki is an office worker. He has overtime work every day, but at night he writes novels. One day Mr. Kuroki was waiting for a friend at Tokyo Station. But his friend did not come. Something urgent had come up. His friend had left a message: "Sorry I couldn\'t keep our promise." Mr. Kuroki walked around inside the station by himself. Tokyo Station is very big. Mr. Kuroki got lost there once himself, long ago. A foreign woman holding a black bag asked Mr. Kuroki for directions. He slowly explained how to get there and guided her to the exit. As thanks, the woman gave him a small charm. "This is a charm from the most famous shrine in Japan. I bought it today." Mr. Kuroki will probably never forget that day. He plans to write about it in his next novel.'},

 {lesson:23, t:'顔文字の調査', en:'A survey of emoticons',
  s:'[私|わたし]はメールでよく[顔文字|かおもじ|*]を[使います|つかいます]。[顔文字|かおもじ]を[使う|つかう]と、[自分|じぶん]の[感情|かんじょう|*]が[相手|あいて|*]につたわりやすいからです。' +
    '[先週|せんしゅう]、[授業|じゅぎょう]で[顔文字|かおもじ]の[調査|ちょうさ|*]をしました。[日本|にほん]とアメリカの[顔文字|かおもじ]を[比べて|くらべて|*比べる]みました。' +
    'アメリカの[顔文字|かおもじ]は「:-)」のように[横|よこ|*]になっています。[日本|にほん]の[顔文字|かおもじ]は「(^_^)」のように、まっすぐです。[一番|いちばん][大きい|おおきい][違い|ちがい|*]は[目|め]です。[日本|にほん]の[顔文字|かおもじ]は[目|め]で[表情|ひょうじょう|*]を[表します|あらわします]。[悲しい|かなしい|*]ときは「(T_T)」、[怒って|おこって|*怒る]いるときは「(-_-#)」です。' +
    '[友だち|ともだち]にも[聞いて|きいて]、[調べて|しらべて|*調べる]みました。「[顔文字|かおもじ]は[使いません|つかいません]。[変な|へんな|*][顔|かお|*]に[見える|みえる]から」と[答えた|こたえた|*答える][人|ひと]もいました。[答え|こたえ|*]は[人|ひと]によって[違います|ちがいます|*違う]。' +
    '[友だち|ともだち]が[悲しい|かなしい]ときは、[同情する|どうじょうする|*][気持ち|きもち]を[顔文字|かおもじ]で[送ります|おくります]。でも、[間違えて|まちがえて|*間違える]、[悲しい|かなしい][話|はなし]に[笑って|わらって]いる[顔文字|かおもじ]を[送って|おくって]しまうと、[相手|あいて]は[怒る|おこる]かもしれません。' +
    '[最近|さいきん]は、[果物|くだもの|*]や[動物|どうぶつ]のえもじも[人気|にんき]があります。[私|わたし]は[友だち|ともだち]から[来た|きた]かわいいえもじに[感動した|かんどうした|*感動する]ことがあります。',
  tr:'I often use emoticons in messages. That is because when you use emoticons, your feelings come across to the other person more easily. Last week in class we did a survey of emoticons. We compared Japanese and American emoticons. American emoticons are sideways, like ":-)". Japanese emoticons are upright, like "(^_^)". The biggest difference is the eyes. Japanese emoticons show expressions with the eyes. When you are sad it is "(T_T)", and when you are angry it is "(-_-#)". I also asked my friends and looked into it. Some people answered, "I don\'t use emoticons, because they look like strange faces." The answer is different for each person. When a friend is sad, I send my sympathy with an emoticon. But if you make a mistake and send a laughing emoticon to a sad story, the other person might get angry. Recently, fruit and animal emoji are popular too. I have been moved by a cute emoji from a friend.'}
];

  return {lessons, other, otherKun, why, highlighted, sentences, stories};
})();