/**
 * 一次性「1月考試特訓」專屬題庫（中華基督教會基慧小學（馬灣）二年級上學期考試）
 * 根據 97 張課本、作業、Grammar、Booklet 與活動冊相片精編（共 144 條靜態題 ＋ 18 篇完整閱讀原文 ＋ 考試範圍數學動態生成器）
 * 五大筆試科目獨立分科：中文（30）、English（48）、數學（28＋無限動態）、人文（20）、科學（18）
 * 考完後只要移除此檔案，遊戲即可 100% 回復原版通用 300 題庫。
 */
(function () {
  const EXAM_PASSAGES = {
    chi_l11: {
      title: '第11課《我愛體育課》（課文原文）',
      lang: 'zh-HK',
      text:
        '① 星期三下午，我上了一節難忘的體育課，讓我比以前更愛上體育課。\n' +
        '② 平日在操場上做完熱身運動後，大家有時會跑步、跳繩，有時會進行體能訓練。這次可不一樣了，李老師讓我們選擇自己喜歡的項目做運動。同學們都很興奮，有的轉起了呼拉圈，有的在體操墊上翻跟頭，有的招呼幾個同學來一場三人足球賽……\n' +
        '③ 我喜歡的運動是花式拍籃球。球在我手裏可聽話了，我可以拍球轉身，讓球穿過雙腿，還可以左右手同時運球呢！\n' +
        '④ 轉眼快到下課的時間了，我們圍坐在李老師身旁，大家都說做運動很快樂。李老師笑着問我們常做運動有甚麼益處，我們興高采烈地發表意見。\n' +
        '⑤ 我認為運動除了可以改善體能，增強抵抗力外，還可以舒展身心，消除壓力。我會堅持認真做運動，將來做個籃球運動員！'
    },
    chi_l12: {
      title: '第12課《我學會騎自行車》（課文原文）',
      lang: 'zh-HK',
      text:
        '① 今天早上，爸爸、媽媽帶我到海濱長廊騎自行車。長廊上，人很多，有的在跑步，有的在釣魚，有的在散步。\n' +
        '② 這是我第一次學騎自行車。開始的時候，我騎得搖擺不定，自行車有時向左歪，有時向右倒，完全不受我控制。要不是爸爸扶着我向前走，我準會摔倒呢！漸漸地，我有了明顯的進步，於是爸爸就放開手，在旁邊為我打氣。\n' +
        '③ 我用力地踏着腳踏，本來很重的自行車變輕了，開始穩定地向前滑行。我踏累了，停下來休息時，媽媽就會從後跑來，給我擦擦汗，讓我喝點水。休息一會兒後，我又繼續練習。\n' +
        '④ 我認真練習了半天，還摔倒了兩次。終於，我學會了騎自行車，實在感到心滿意足。爸爸、媽媽也替我高興，給我拍了很多照片，紀念這難忘的經歷。'
    },
    chi_l14: {
      title: '第14課《守株待兔》（課文原文）',
      lang: 'zh-HK',
      text:
        '① 從前，有個農夫在田裏辛勤地耕作，忽然看見一隻兔子飛快地跑過來，一頭撞向田邊的一棵樹樁，撞死了。農夫放下鋤頭，上前撿起兔子，高高興興地回家去。\n' +
        '② 農夫開心地想：多好的事啊！全不費力氣，就能撿到死兔子！\n' +
        '③ 第二天，農夫沒有下田耕作。他坐在田邊，緊緊地盯着樹樁，一心等待再有兔子跑過來撞死。\n' +
        '④ 一天、兩天、三天……農夫一直等待，等到田裏的農作物全枯死了，兔子卻再也沒有出現。\n' +
        '⑤ 有些人希望不勞而獲，是不會有好結果的。'
    },
    chi_l15: {
      title: '第15課《亡羊補牢》（課文原文）',
      lang: 'zh-HK',
      text:
        '① 從前，有個人在村裏養了一羣羊。一天早上，他去放羊，發現少了一隻。原來羊圈破了個窟窿，夜裏，狼從窟窿鑽進去，把羊叼走了！\n' +
        '② 鄰居勸告他：「趕快把羊圈修一修，堵上那個窟窿吧！」他說：「羊已經丟了，修羊圈還有甚麼用呢？」\n' +
        '③ 第二天早上，他發現羊又少了一隻。原來狼又從窟窿鑽進去，把羊叼走。\n' +
        '④ 他終於明白：發現問題，就要及時解決。於是他趕快堵上窟窿，把羊圈修得結結實實。從此，他的羊再也沒有被狼叼走過。'
    },
    chi_l18: {
      title: '第18課《圓圓和圈圈》（童詩原文）',
      lang: 'zh-HK',
      text:
        '有個圓圓，愛畫圈圈，\n大圈像太陽，小圈像雨點。\n\n' +
        '晚上，圓圓睡了，圈圈很想圓圓，\n悄悄地，慢慢地，滾進圓圓夢裏面。\n\n' +
        '一會兒變搖鼓，逗着圓圓玩；\n一會兒變氣球，圍着圓圓轉。\n\n' +
        '圓圓睡醒了，圈圈眨眨眼，\n變成大蘋果，躲在枕頭邊。'
    },
    chi_spk1: {
      title: '說話溫習：看圖說故事一（四格圖意）',
      lang: 'zh-HK',
      text:
        '【圖 1】兩名穿校服的女學生在洗手盆前，其中一名女同學洗完手抹手跑開，水龍頭沒有關好，水不停流出，地上滿是水漬。\n' +
        '【圖 2】另一名女孩回到課室座位，在書桌前拿紙和筆寫了一張「節約用水」標語。\n' +
        '【圖 3】女孩回到洗手盆旁，把「節約用水」的標語貼在洗手盆上方的牆壁上。\n' +
        '【圖 4】水龍頭已關緊，地上乾爽整潔，女孩望着牆上的「節約用水」標語開心地微笑。'
    },
    chi_spk2: {
      title: '說話溫習：看圖說故事二（四格圖意）',
      lang: 'zh-HK',
      text:
        '【圖 1】在廚房裏，繫着圍裙的婆婆和兩個紮辮子的小女孩站在流理台前，桌上放着水壺、麵粉和餡料。\n' +
        '【圖 2】婆婆一邊把水倒進麵粉裏和麵，兩個小女孩一邊在旁開心地一起揉搓粉糰。\n' +
        '【圖 3】兩個小女孩把粉糰搓成一顆顆圓形湯圓放在碟上，婆婆站在爐灶前用大湯勺攪拌大鍋煮湯圓。\n' +
        '【圖 4】婆婆和兩個小女孩圍坐在圓形餐桌旁，每人一碗湯圓，一邊品嘗一邊愉快地交談。'
    },
    eng_bear_deer: {
      title: "Unit 4 Play: Bear and Deer's Big Feast (BK P.30–31)",
      lang: 'en-GB',
      text:
        '[Three Trees Restaurant MENU]\n' +
        '• Soup: carrot soup $23 | tomato soup $23\n' +
        '• Salad: tomato salad $20 | fruit salad $20\n' +
        '• Noodles & Rice: Noodles with mushrooms $60 | Rice with chicken $55\n' +
        '• Sandwiches: cheese $30 | ham $35\n' +
        '• Desserts: Ice cream $20 | Pudding $18 | Cake $28\n\n' +
        'Narrator: One cold October day, Bear and Deer are in a restaurant.\n' +
        "Bear: I'm starving!\n" +
        "Deer: Me too! Let's look at the menu. I'd like soup.\n" +
        "Bear: I'd like soup too. Would you like tomato soup or carrot soup?\n" +
        "Deer: I'd like tomato soup. How about you?\n" +
        "Bear: I'd like tomato soup and carrot soup. I'd also like tomato salad, noodles, rice, a cheese sandwich and a ham sandwich!\n" +
        'Narrator: The waiter brings the food. Deer eats. Bear eats and eats and eats.\n' +
        "Deer: I'd like an ice cream. How about an ice cream or a pudding?\n" +
        "Bear: I'd like an ice cream and a pudding. I'd like three cakes too.\n" +
        'Deer: Wow! You can eat a lot!\n' +
        'Narrator: Bear smiles and yawns.\n' +
        "Bear: It's nearly winter. I must sleep for a long time. I can't eat when I am sleeping.\n" +
        'Narrator: The waiter brings the bill.\n' +
        'Deer: Wow! This is a lot of money!\n' +
        "Bear: I'll pay for this meal. Let's meet here again for lunch in spring.\n" +
        'Deer: Good idea!'
    },
    eng_contents: {
      title: 'Contents Page: How to Cook Yummy Chinese Food (BK P.37)',
      lang: 'en-GB',
      text:
        'Book Title: How to Cook Yummy Chinese Food\n' +
        'Contents (Chapters | Page)\n' +
        '1 Dim sum\n' +
        '   Barbecued pork buns ........ 4\n' +
        '   Shrimp dumplings ............ 6\n' +
        '   Pork dumplings ............... 8\n' +
        '   Rice rolls ...................... 10\n' +
        '   Turnip cakes .................. 12–15\n' +
        '2 Desserts ........................ 16\n' +
        '   Red bean soup ............... 18\n' +
        '   Black sesame soup .......... 20\n' +
        '   Sweet potato soup .......... 22\n' +
        '   Mango pudding ............... 24–25\n' +
        '3 Congee .......................... 26'
    },
    eng_princess_layla: {
      title: 'Unit 5 Story: Princess Layla Saves the Day (BK P.42–43)',
      lang: 'en-GB',
      text:
        '[Happy Days Shopping Centre Directory]\n' +
        '3/F: Best Music | Silver Restaurant\n' +
        '2/F: Sunny Sweet Shop | Fun Toys | Star Gift Shop\n' +
        '1/F: Fair Lady Clothes | Cool Sportswear\n' +
        'G/F: Happy Cinema | Tea House | Petsland\n\n' +
        'One Sunday afternoon Poppy goes to Happy Days Shopping Centre with Grandpa and Rick. They are going to watch a new film, Princess Layla saves the day.\n' +
        "'We're early. Let's do some shopping first,' says Grandpa.\n" +
        "'Can we buy storybooks here? Is there a book shop?' asks Rick.\n" +
        "Grandpa says, 'No, there isn't.'\n" +
        "'Is there a toy shop then?' asks Rick.\n" +
        "Grandpa answers, 'Yes, there's a toy shop on the second floor. We can buy toys there.'\n\n" +
        "In the toy shop, Poppy walks off to see Princess Layla's castle. There are a lot of people at the castle. Poppy cannot find Grandpa. She is scared. She runs to Princess Layla. 'Help me, please!' she cries.\n" +
        "Princess Layla speaks into a microphone: 'Poppy's grandpa, please come to Princess Layla's castle.'\n" +
        "Grandpa and Rick run to the castle. 'Thank you for helping us,' Grandpa says to Princess Layla."
    },
    eng_kings_dir: {
      title: "King's Shopping Centre Directory (BK P.46)",
      lang: 'en-GB',
      text:
        "King's Shopping Centre Directory\n" +
        '5/F: Book World | Clever Books | Best Books\n' +
        "4/F: Lovely Gifts | Candy's Sweet Shop\n" +
        '3/F: Happy Restaurant | Super Sportswear\n' +
        '2/F: Jolly Toys | Fun Toys | Star Toys\n' +
        "1/F: Cute Clothes | Pretty Clothes | Sally's Clothes\n" +
        "G/F: Lee's Cake Shop | Sunshine Supermarket"
    },
    eng_toy_world_ad: {
      title: 'Advertisement: Toy World 1st Anniversary Sale (BK P.49)',
      lang: 'en-GB',
      text:
        'Toy World — 1st Anniversary Sale\n' +
        'from 15 Nov 20XX to 1 Jan 20XX\n' +
        'Lots of special offers!\n' +
        '• All toy cars half price!\n' +
        '• Prices cut on Super Robots:\n' +
        '   - Big robots: $150 -> NOW $70\n' +
        '   - Small robots: $80 -> NOW $50\n' +
        '• Lovely Bear products — Buy 1 get 1 free!'
    },
    eng_goldilocks: {
      title: "Unit 6 Story: Goldilocks Goes to Grandma's House (BK P.50–51)",
      lang: 'en-GB',
      text:
        "Today Goldilocks is going to visit Grandma. She asks Mum, 'How do I get to Grandma's house?' Mum draws a map. 'Grandma's house is next to the park,' she says.\n\n" +
        "On the way to Grandma's house, the wind blows the map away! 'Excuse me,' Goldilocks says to a kind lady. 'How do I get to the church, please?'\n" +
        "The lady says, 'Turn right. The church is between the book shop and the restaurant.'\n\n" +
        "At the church, she meets an old man. 'How do I get to the market, please?' she asks. The old man says, 'Turn left. The market is opposite the hotel.'\n\n" +
        "At the market, Goldilocks sees a girl. 'I want to go to the park,' Goldilocks says. 'How do I get there?' 'Turn right,' the girl replies. 'Then you can see the park.'\n" +
        'Goldilocks walks to the park. She turns right and goes into a house.'
    },
    eng_street_map: {
      title: 'Street Map (BK P.54 Practice 1)',
      lang: 'en-GB',
      text:
        '[Side A]:  Park  |  Supermarket  |  Bank  |  Market\n' +
        '================  MAIN ROAD  ================\n' +
        '[Side B]:  Sportswear shop | Church | Hotel | MTR station\n' +
        '(Opposite pairs across the road: Park <-> Sportswear shop, Supermarket <-> Church, Bank <-> Hotel, Market <-> MTR station)'
    },
    eng_tst_map: {
      title: 'Tsim Sha Tsui Street Map (Booklet P.12 Part B)',
      lang: 'en-GB',
      text:
        '[Top Row]:      Café      |   Restaurant   |   Florist\n' +
        '==================  STREET  ==================\n' +
        '[Bottom Row]:  TST MTR (Exit B) |   Bank   |   Bakery'
    },
    eng_leaflet: {
      title: "Leaflet: Kids' Fun Day in Victoria Park (BK P.57)",
      lang: 'en-GB',
      text:
        "Kids' Fun Day\n" +
        'Where: in Victoria Park, Hong Kong\n' +
        'When: on 4/4/20XX, 11:00 a.m. – 4:30 p.m.\n' +
        'There are many things to see and do!\n' +
        '• Face painting\n' +
        '• Food & toy stalls\n' +
        "• Kids' Dance Competition\n" +
        'A great day out for kids!\n' +
        'Directions: Take the MTR to Causeway Bay. Go out of Exit E and turn left. The park is opposite the hotel.'
    },
    eng_freddy_fox: {
      title: 'Reading Comp 3: Freddy Fox and Sally Stork (Booklet P.5)',
      lang: 'en-GB',
      text:
        'Freddy Fox has a new neighbour, Sally Stork.\n' +
        'Freddy: Would you like to have dinner with me tonight?\n' +
        "Sally: Thank you. I'd like that very much.\n\n" +
        "That night Sally goes to Freddy's house.\n" +
        'Freddy: Would you like fish soup or grass soup?\n' +
        "Sally: I'd like fish soup.\n" +
        "The soup is in big, flat plates. Sally can't eat the soup with her long beak.\n" +
        "Freddy: I'm sorry you don't like the soup.\n" +
        "Sally: It's OK. Let's eat at my house tomorrow.\n\n" +
        "The next day Freddy goes to Sally's place.\n" +
        'Sally: Would you like mouse ice cream or spider ice cream?\n' +
        "Freddy: I'd like mouse ice cream.\n" +
        "Sally puts the ice cream on the table. It is in tall, narrow glasses. Freddy can't eat it.\n" +
        "Sally: I'm sorry you don't like the ice cream."
    },
    eng_charlotte_note: {
      title: "Reading Comp 4: Charlotte's Note to Anna (Booklet P.7)",
      lang: 'en-GB',
      text:
        'Dear Anna,\n\n' +
        'I am out for my swimming lesson. Grandma is with me. Mum says you can help me make my tea.\n\n' +
        "There are some eggs at home. You can find them in the fridge. Please can I have an omelette? There is also some cheese, ham and mushrooms in the fridge. I'd like cheese and mushrooms in my omelette but I don't like ham. There is some bread in the cupboard. I'd like butter on my bread.\n\n" +
        "Can I have juice too? I think there is some in the cupboard. I find some soya milk in the fridge but I don't like it - it's yucky!\n\n" +
        'See you after my swimming lesson.\n\n' +
        'Love,\n' +
        'Charlotte'
    }
  };

  const EXAM_QUESTIONS = [
    // ==================== 📖 中文（二上二冊 第 11、12、14、15、18 課 ＋ 說話）（30 題）====================
    // 第 11 課《我愛體育課》
    {
      id: 'ex-chi-01',
      subject: 'chinese',
      topic: '第11課 我愛體育課 (閱讀理解)',
      stars: 1,
      lang: 'zh-HK',
      passage: EXAM_PASSAGES.chi_l11,
      q: '請閱讀上方的《我愛體育課》原文：作者最喜歡哪一項運動？',
      options: ['花式拍籃球', '三人足球賽', '轉呼拉圈', '翻跟頭'],
      answer: 0,
      hint: '看看原文第 ③ 段第一句：「我喜歡的運動是＿＿＿，球在我手裏可聽話了！」'
    },
    {
      id: 'ex-chi-02',
      subject: 'chinese',
      topic: '第11課 我愛體育課 (閱讀理解)',
      stars: 1,
      lang: 'zh-HK',
      passage: EXAM_PASSAGES.chi_l11,
      q: '根據《我愛體育課》第 ② 段，這次李老師讓同學們做甚麼，令大家都很興奮？',
      options: ['提早放學回家', '選擇自己喜歡的項目做運動', '不用做熱身運動', '在課室看電影'],
      answer: 1,
      hint: '看看第 ② 段：「這次可不一樣了，李老師讓我們選擇自己喜歡的項目做運動。」'
    },
    {
      id: 'ex-chi-03',
      subject: 'chinese',
      topic: '第11課 我愛體育課 (閱讀理解)',
      stars: 2,
      lang: 'zh-HK',
      passage: EXAM_PASSAGES.chi_l11,
      q: '根據《我愛體育課》第 ⑤ 段，作者認為常做運動有哪些益處？',
      options: ['改善體能、增強抵抗力、舒展身心和消除壓力', '只會令人很累和肚餓', '可以不用寫功課', '可以每天不用早起'],
      answer: 0,
      hint: '看看原文第 ⑤ 段用「除了……還可以……」說出了運動的四大好處！'
    },
    {
      id: 'ex-chi-04',
      subject: 'chinese',
      topic: '第11課 詞語運用',
      stars: 2,
      lang: 'zh-HK',
      q: '詞語填充：「學校旅行那天，同學們在車上＿＿地分享自己帶來的美食。」括號內最適合填哪個課文四字詞？',
      options: ['搖擺不定', '興高采烈', '守株待兔', '不勞而獲'],
      answer: 1,
      hint: '這個四字詞形容大家非常開心、情緒高漲的樣子。'
    },
    {
      id: 'ex-chi-05',
      subject: 'chinese',
      topic: '第11課 詞語運用',
      stars: 2,
      lang: 'zh-HK',
      q: '詞語填充：「哥哥每天都＿＿練習游泳，希望將來能代表學校參加比賽。」括號內應填哪個書寫詞語？',
      options: ['堅持', '消除', '忽然', '丟掉'],
      answer: 0,
      hint: '想實現目標，需要不放棄、一直做下去，應該用「＿＿」。'
    },
    {
      id: 'ex-chi-06',
      subject: 'chinese',
      topic: '第11課 句式運用',
      stars: 3,
      lang: 'zh-HK',
      q: '「多看圖書＿＿可以增進知識，＿＿可以認識更多新詞語。」括號內應配搭哪組關聯詞？',
      options: ['除了……還可以……', '因為……但是……', '一會兒……於是……', '要不是……終於……'],
      answer: 0,
      hint: '句子表示看書有第一種好處，另外還有第二種好處，屬於遞進關係喔！'
    },

    // 第 12 課《我學會騎自行車》
    {
      id: 'ex-chi-07',
      subject: 'chinese',
      topic: '第12課 我學會騎自行車 (閱讀理解)',
      stars: 1,
      lang: 'zh-HK',
      passage: EXAM_PASSAGES.chi_l12,
      q: '請閱讀上方的《我學會騎自行車》原文：爸爸、媽媽帶作者去哪裏學騎自行車？',
      options: ['海濱長廊', '學校操場', '圖書館', '超級市場'],
      answer: 0,
      hint: '看看原文第 ① 段第一句：「今天早上，爸爸、媽媽帶我到＿＿＿＿騎自行車。」'
    },
    {
      id: 'ex-chi-08',
      subject: 'chinese',
      topic: '第12課 我學會騎自行車 (閱讀理解)',
      stars: 1,
      lang: 'zh-HK',
      passage: EXAM_PASSAGES.chi_l12,
      q: '根據《我學會騎自行車》第 ② 段，作者剛開始學騎自行車時，情況是怎樣的？',
      options: ['馬上騎得飛快', '騎得搖擺不定，有時向左歪，有時向右倒', '根本不敢坐上車', '自行車壞了'],
      answer: 1,
      hint: '看看原文第 ② 段：「開始的時候，我騎得搖擺不定，自行車有時向左歪，有時向右倒……」'
    },
    {
      id: 'ex-chi-09',
      subject: 'chinese',
      topic: '第12課 我學會騎自行車 (閱讀理解)',
      stars: 2,
      lang: 'zh-HK',
      passage: EXAM_PASSAGES.chi_l12,
      q: '根據《我學會騎自行車》第 ②、③ 段，爸爸和媽媽分別怎樣幫助作者？',
      options: ['爸爸扶着車並在旁打氣，媽媽替作者擦汗和給水喝', '爸爸負責拍照，媽媽沒有一起去', '爸爸幫作者修理單車，媽媽去釣魚', '兩人一直坐在長椅上看書'],
      answer: 0,
      hint: '在第 ② 段找爸爸做的事，再在第 ③ 段找作者休息時媽媽跑來做的事！'
    },
    {
      id: 'ex-chi-10',
      subject: 'chinese',
      topic: '第12課 詞語運用',
      stars: 2,
      lang: 'zh-HK',
      q: '詞語填充：「妹妹親手焗好了曲奇餅送給媽媽，看見媽媽吃得開心，她感到＿＿。」括號內應填？',
      options: ['心滿意足', '亡羊補牢', '搖擺不定', '不勞而獲'],
      answer: 0,
      hint: '付出努力完成一件事後，心裏感到非常滿足開心！'
    },
    {
      id: 'ex-chi-11',
      subject: 'chinese',
      topic: '第12課 詞語運用',
      stars: 2,
      lang: 'zh-HK',
      q: '詞語填充：「經過一個月的練習，小明的朗讀技巧有了＿＿的進步，老師也稱讚他。」括號內應填？',
      options: ['明顯', '忽然', '飛快', '緊緊'],
      answer: 0,
      hint: '意思是很容易看得出來、清清楚楚的進步。'
    },
    {
      id: 'ex-chi-12',
      subject: 'chinese',
      topic: '第12課 文體認識 (閱讀理解)',
      stars: 3,
      lang: 'zh-HK',
      passage: EXAM_PASSAGES.chi_l12,
      q: '閱讀《我學會騎自行車》原文，這篇課文（以及《我愛體育課》）屬於哪種文體？',
      options: ['記敍文（記事）', '寓言故事', '童詩', '書信'],
      answer: 0,
      hint: '課文清楚交代了時間（今天早上）、地點（海濱長廊）、人物和學騎車的經過與感受，屬於記敍文！'
    },

    // 第 14 課《守株待兔》
    {
      id: 'ex-chi-13',
      subject: 'chinese',
      topic: '第14課 守株待兔 (閱讀理解)',
      stars: 1,
      lang: 'zh-HK',
      passage: EXAM_PASSAGES.chi_l14,
      q: '請閱讀上方的《守株待兔》原文：題目中的「株」在故事裏指的是甚麼？',
      options: ['田邊的樹樁', '農夫的鋤頭', '跑得很快的兔子', '田裏的禾苗'],
      answer: 0,
      hint: '看看第 ①、③ 段：兔子撞向田邊的一棵「樹樁」，農夫之後緊緊盯着那個樹樁。'
    },
    {
      id: 'ex-chi-14',
      subject: 'chinese',
      topic: '第14課 守株待兔 (閱讀理解)',
      stars: 1,
      lang: 'zh-HK',
      passage: EXAM_PASSAGES.chi_l14,
      q: '根據《守株待兔》第 ③ 段，農夫撿到兔子後的第二天，他做了甚麼？',
      options: ['更辛勤地下田耕作', '沒有下田耕作，坐在田邊緊盯樹樁等兔子', '把樹樁砍掉', '養了一羣兔子'],
      answer: 1,
      hint: '看看第 ③ 段：「第二天，農夫沒有下田耕作。他坐在田邊，緊緊地盯着樹樁……」'
    },
    {
      id: 'ex-chi-15',
      subject: 'chinese',
      topic: '第14課 守株待兔 (閱讀理解)',
      stars: 2,
      lang: 'zh-HK',
      passage: EXAM_PASSAGES.chi_l14,
      q: '根據《守株待兔》第 ④ 段，農夫一直等待兔子再來撞死，最後結果怎樣？',
      options: ['他撿到了十隻兔子', '田裏的農作物全枯死了，兔子卻再也沒有出現', '鄰居送給他很多蔬菜', '兔子變成了他的朋友'],
      answer: 1,
      hint: '直接從原文第 ④ 段找出農作物和兔子最後怎樣了！'
    },
    {
      id: 'ex-chi-16',
      subject: 'chinese',
      topic: '第14課 守株待兔 (閱讀理解)',
      stars: 2,
      lang: 'zh-HK',
      passage: EXAM_PASSAGES.chi_l14,
      q: '閱讀《守株待兔》最後一段，這則寓言故事主要教導我們甚麼道理？',
      options: ['希望不勞而獲，是不會有好結果的', '遇到兔子要馬上捉住', '種田一定要種大樹', '每天休息比工作更重要'],
      answer: 0,
      hint: '看看原文第 ⑤ 段總結的寓意！'
    },
    {
      id: 'ex-chi-17',
      subject: 'chinese',
      topic: '第14課 詞語運用',
      stars: 2,
      lang: 'zh-HK',
      q: '詞語填充：「叔叔每天都＿＿地工作；剛才走在街上，天上＿＿下起大雨來。」括號內應依次填上？',
      options: ['辛勤、忽然', '希望、出現', '堅持、明顯', '繼續、終於'],
      answer: 0,
      hint: '第一個詞形容努力辛苦工作，第二個詞表示沒有預料地、一下子就發生了。'
    },
    {
      id: 'ex-chi-18',
      subject: 'chinese',
      topic: '第14課 成語應用',
      stars: 3,
      lang: 'zh-HK',
      q: '以下哪種行為最接近「守株待兔」和「不勞而獲」的意思？',
      options: ['不肯溫習功課，卻妄想考試碰巧全靠估拿滿分', '每天認真練習寫字，慢慢進步', '發現做錯題目後立刻改正', '主動幫同學執拾書本'],
      answer: 0,
      hint: '「不勞而獲」是指自己不付出努力，只靠運氣或偶然想得到收穫。'
    },

    // 第 15 課《亡羊補牢》
    {
      id: 'ex-chi-19',
      subject: 'chinese',
      topic: '第15課 亡羊補牢 (閱讀理解)',
      stars: 1,
      lang: 'zh-HK',
      passage: EXAM_PASSAGES.chi_l15,
      q: '請閱讀上方的《亡羊補牢》原文：題目中「亡」和「牢」分別是甚麼意思？',
      options: ['「亡」指丟失，「牢」指羊圈', '「亡」指忘記，「牢」指森林', '「亡」指逃跑，「牢」指大野狼', '「亡」指修理，「牢」指窟窿'],
      answer: 0,
      hint: '對照原文第 ①、② 段：養羊人的羊「丟了」（亡），鄰居勸他修補破了窟窿的「羊圈」（牢）！'
    },
    {
      id: 'ex-chi-20',
      subject: 'chinese',
      topic: '第15課 亡羊補牢 (閱讀理解)',
      stars: 1,
      lang: 'zh-HK',
      passage: EXAM_PASSAGES.chi_l15,
      q: '根據《亡羊補牢》第 ② 段，鄰居勸養羊人修羊圈時，養羊人最初怎樣回答？',
      options: ['馬上把窟窿堵好', '覺得羊已經丟了，修羊圈沒甚麼用，沒有理會', '謝謝鄰居並請他幫忙', '把剩下的羊全部賣掉'],
      answer: 1,
      hint: '看看原文第 ② 段養羊人說的話：「羊已經丟了，修羊圈還有甚麼用呢？」'
    },
    {
      id: 'ex-chi-21',
      subject: 'chinese',
      topic: '第15課 亡羊補牢 (閱讀理解)',
      stars: 2,
      lang: 'zh-HK',
      passage: EXAM_PASSAGES.chi_l15,
      q: '根據《亡羊補牢》第 ④ 段，養羊人第二次丟羊後，終於明白了甚麼道理？',
      options: ['發現問題，就要及時解決', '不要聽鄰居的話', '晚上不用關羊圈門', '狼不會再來第二次'],
      answer: 0,
      hint: '看看原文第 ④ 段第一句：「他終於明白：＿＿＿＿，就要＿＿＿＿。」'
    },
    {
      id: 'ex-chi-22',
      subject: 'chinese',
      topic: '第15課 詞語運用',
      stars: 2,
      lang: 'zh-HK',
      q: '詞語填充：「小華聽了牙醫的勸告後每天早晚認真刷牙，＿＿，他再也沒有蛀牙了。」括號內應填？',
      options: ['從此', '忽然', '有時', '將來'],
      answer: 0,
      hint: '表示「從這個時候開始以後」，是《亡羊補牢》的重點認讀詞語！'
    },
    {
      id: 'ex-chi-23',
      subject: 'chinese',
      topic: '第15課 詞語運用',
      stars: 2,
      lang: 'zh-HK',
      q: '「我＿＿功課做錯了兩題，＿＿立刻查書改正。」括號內最適合填哪組課文詞語？',
      options: ['發現、於是', '勸告、原來', '希望、忽然', '等待、終於'],
      answer: 0,
      hint: '先「發現」問題，緊接着採取行動就可以用「於是」連接起來。'
    },
    {
      id: 'ex-chi-24',
      subject: 'chinese',
      topic: '第15課 成語應用',
      stars: 3,
      lang: 'zh-HK',
      q: '以下哪個情境最能體現「亡羊補牢」的正確做法？',
      options: ['測驗發現自己常算錯時間間隔，立刻加緊練習，結果考試拿了高分', '做錯練習題後把紙揉掉不再理會', '忘記帶水壺上學後以後都不喝水', '天天坐着等好運降臨'],
      answer: 0,
      hint: '「亡羊補牢」強調做錯或出了問題後，肯及時補救，以後就不會再犯同樣的錯！'
    },

    // 第 18 課《圓圓和圈圈》＋ 說話看圖說故事
    {
      id: 'ex-chi-25',
      subject: 'chinese',
      topic: '第18課 圓圓和圈圈 (童詩閱讀)',
      stars: 1,
      lang: 'zh-HK',
      passage: EXAM_PASSAGES.chi_l18,
      q: '請閱讀上方的童詩《圓圓和圈圈》：圓圓畫的「大圈」和「小圈」分別像甚麼？',
      options: ['大圈像太陽，小圈像雨點', '大圈像月亮，小圈像星星', '大圈像皮球，小圈像眼淚', '大圈像車輪，小圈像石頭'],
      answer: 0,
      hint: '看看童詩第一節第三、四行！'
    },
    {
      id: 'ex-chi-26',
      subject: 'chinese',
      topic: '第18課 圓圓和圈圈 (童詩閱讀)',
      stars: 1,
      lang: 'zh-HK',
      passage: EXAM_PASSAGES.chi_l18,
      q: '根據《圓圓和圈圈》第二、三節，圈圈滾進圓圓的夢裏面，一會兒變甚麼、一會兒變甚麼？',
      options: ['一會兒變搖鼓，一會兒變氣球', '一會兒變小鳥，一會兒變飛機', '一會兒變書本，一會兒變鉛筆', '一會兒變雨傘，一會兒變單車'],
      answer: 0,
      hint: '看看童詩第三節：「一會兒變＿＿，逗着圓圓玩；一會兒變＿＿，圍着圓圓轉。」'
    },
    {
      id: 'ex-chi-27',
      subject: 'chinese',
      topic: '第18課 圓圓和圈圈 (童詩閱讀)',
      stars: 2,
      lang: 'zh-HK',
      passage: EXAM_PASSAGES.chi_l18,
      q: '根據《圓圓和圈圈》最後一節，圓圓睡醒了，圈圈最後變成了甚麼躲在枕頭邊？',
      options: ['大蘋果', '大西瓜', '小氣球', '大太陽'],
      answer: 0,
      hint: '看看童詩最後兩行：「變成＿＿＿，躲在枕頭邊。」'
    },
    {
      id: 'ex-chi-28',
      subject: 'chinese',
      topic: '第18課 句式運用',
      stars: 2,
      lang: 'zh-HK',
      q: '「天上的白雲真有趣，＿＿像小白兔，＿＿像棉花糖。」括號內應填哪組課文句式？',
      options: ['一會兒……一會兒……', '雖然……但是……', '如果……就……', '因為……所以……'],
      answer: 0,
      hint: '形容事物在短時間內不停變化，跟《圓圓和圈圈》第三節的句式一樣！'
    },
    {
      id: 'ex-chi-29',
      subject: 'chinese',
      topic: '說話：看圖說故事一',
      stars: 2,
      lang: 'zh-HK',
      passage: EXAM_PASSAGES.chi_spk1,
      q: '請閱讀上方的四格圖描述：女孩看見同學洗手後沒關好水龍頭，她怎樣做去提醒大家？',
      options: ['回課室寫一張「節約用水」標語貼在洗手盆上方，並把水龍頭關緊', '跑去告訴校長處罰同學', '把洗手盆鎖起來不讓人用', '假裝看不見直接離開'],
      answer: 0,
      hint: '對照【圖 2】、【圖 3】和【圖 4】的經過，按次序選出女孩的做法！'
    },
    {
      id: 'ex-chi-30',
      subject: 'chinese',
      topic: '說話：看圖說故事二',
      stars: 2,
      lang: 'zh-HK',
      passage: EXAM_PASSAGES.chi_spk2,
      q: '請閱讀上方的四格圖描述：兩個小女孩和婆婆製作湯圓的正確先後次序是？',
      options: ['準備材料 → 加水和麵搓粉糰 → 搓成湯圓下鍋煮 → 圍坐餐桌開心品嘗', '先吃湯圓 → 再加水搓粉 → 最後買材料', '直接把乾粉倒進碗裏吃 → 去睡覺', '先貼標語 → 再洗手 → 買外賣'],
      answer: 0,
      hint: '對照【圖 1】至【圖 4】的順序：準備材料 → 和麵搓粉糰 → 搓圓下鍋煮 → 一家人享用！'
    },

    // ==================== 🔤 English G.E. (BK 2A / WB 2A / GR 2A / Booklet)（48 題）====================
    // Unit 4: My favourite food
    {
      id: 'ex-eng-01',
      subject: 'english',
      topic: 'U4 Food (Countable/Uncountable)',
      stars: 1,
      lang: 'en-GB',
      q: 'Which of the following is a CORRECT order in a restaurant? ("I\'d like ____.")',
      options: ['an ice cream', 'a soup', 'a noodles', 'a rice'],
      answer: 0,
      hint: '記住 Unit 4 Key Words：rice、noodles、salad、soup 係不可數名詞（唔可以加 a/an）；ice cream、cake、pudding、tart 先可以加 a/an！'
    },
    {
      id: 'ex-eng-02',
      subject: 'english',
      topic: 'U4 Would you like / Do you like',
      stars: 2,
      lang: 'en-GB',
      q: 'Waiter: "____ tomato soup or carrot soup?"  Ben: "I\'d like carrot soup."',
      options: ['Would you like', 'Do you like', 'Are you like', 'Is there'],
      answer: 0,
      hint: 'GR P.13 重點：喺餐廳問人「而家想食 A 定 B」，要用禮貌句式 "Would you like ... or ...?"，答句用 "I\'d like ..."！'
    },
    {
      id: 'ex-eng-03',
      subject: 'english',
      topic: 'U4 Would you like / Do you like',
      stars: 2,
      lang: 'en-GB',
      q: 'A: "____ mangoes?"  B: "Yes, I do. Mangoes are sweet!"',
      options: ['Do you like', 'Would you like', 'Can you like', 'Does you like'],
      answer: 0,
      hint: '答句係 "Yes, I do."，問一般平時鍾唔鍾意某樣食物，要用 "Do you like ...?"！'
    },
    {
      id: 'ex-eng-04',
      subject: 'english',
      topic: 'U4 Connectives: and / or',
      stars: 2,
      lang: 'en-GB',
      q: 'Would you like apple juice ____ orange juice? Choose ONE drink, please.',
      options: ['or', 'and', 'too', 'to'],
      answer: 0,
      hint: 'GR P.15 重點：畀人二選一（Choose ONE）嘅問句，要用連接詞 "or"（還是）！'
    },
    {
      id: 'ex-eng-05',
      subject: 'english',
      topic: 'U4 Connectives: and / or',
      stars: 2,
      lang: 'en-GB',
      q: 'Leo is very hungry! He wants a cheese sandwich ____ a ham sandwich. He eats BOTH!',
      options: ['and', 'or', 'but', 'too'],
      answer: 0,
      hint: '兩樣都要（BOTH），唔係二選一，應該用 "and"（和）連接！'
    },
    {
      id: 'ex-eng-06',
      subject: 'english',
      topic: 'U4 Adverb: too',
      stars: 1,
      lang: 'en-GB',
      q: 'Lisa: "I\'d like a mango pudding."  Jane: "I\'d like a mango pudding ____."',
      options: ['too', 'or', 'and', 'two'],
      answer: 0,
      hint: 'GR P.16 重點：兩個人想揀一樣嘅嘢，第二個人句尾加 "too"（都／也），注意串法係 t-o-o 唔係數字 two！'
    },
    {
      id: 'ex-eng-07',
      subject: 'english',
      topic: 'U4 Contraction: I\'d',
      stars: 1,
      lang: 'en-GB',
      q: 'In "I\'d like a blueberry tart.", what does "I\'d" stand for?',
      options: ['I would', 'I do', 'I did', 'I had'],
      answer: 0,
      hint: 'BK P.33 Key Structures 寫明：點餐講 "I\'d like ..." 入面嘅 I\'d = I would。'
    },
    {
      id: 'ex-eng-08',
      subject: 'english',
      topic: 'U4 Bear and Deer Reading',
      stars: 2,
      lang: 'en-GB',
      passage: EXAM_PASSAGES.eng_bear_deer,
      q: 'Read the play above. Bear says "I\'m starving!" and eats a lot because ____.',
      options: ['he is very hungry and must sleep for a long time in winter', 'he does not like Deer', 'he wants to cook in the kitchen', 'he is bored and angry'],
      answer: 0,
      hint: '睇返原文 Bear 講："It\'s nearly winter. I must sleep for a long time. I can\'t eat when I am sleeping."，"starving" 意思係 very hungry！'
    },
    {
      id: 'ex-eng-09',
      subject: 'english',
      topic: 'U4 Contents Pages Reading',
      stars: 2,
      lang: 'en-GB',
      passage: EXAM_PASSAGES.eng_contents,
      q: 'Look at the Contents page above. On page 12, you can read about a kind of ____.',
      options: ['dim sum (Turnip cakes)', 'dessert (Mango pudding)', 'congee', 'sandwich'],
      answer: 0,
      hint: '睇返上方目錄表：p.12 係 Turnip cakes，屬於第 1 章 Dim sum（點心）！'
    },

    // Unit 5: In the shopping centre
    {
      id: 'ex-eng-10',
      subject: 'english',
      topic: 'U5 Shops & Items',
      stars: 1,
      lang: 'en-GB',
      q: 'Where can we buy a pair of trainers in the shopping centre?',
      options: ['In a sportswear shop', 'In a sweet shop', 'In a pet shop', 'In a book shop'],
      answer: 0,
      hint: 'BK P.45 Key Words：trainers（運動鞋）要喺 sportswear shop（運動服裝店）買！'
    },
    {
      id: 'ex-eng-11',
      subject: 'english',
      topic: 'U5 Shops & Items',
      stars: 1,
      lang: 'en-GB',
      q: 'We can buy sweets and chocolates in a ____, and buy a present in a ____.',
      options: ['sweet shop / gift shop', 'pet shop / toy shop', 'clothes shop / book shop', 'gift shop / sportswear shop'],
      answer: 0,
      hint: 'sweets & chocolates → sweet shop；present（禮物）→ gift shop！'
    },
    {
      id: 'ex-eng-12',
      subject: 'english',
      topic: 'U5 Floor Numbers',
      stars: 1,
      lang: 'en-GB',
      q: 'How do we read "G/F" and "3/F" in English?',
      options: ['ground floor / third floor', 'green floor / three floor', 'ground floor / thirth floor', 'garden floor / third floor'],
      answer: 0,
      hint: '記住序數串法：G/F = ground floor、1/F = first、2/F = second、3/F = third、4/F = fourth、5/F = fifth！'
    },
    {
      id: 'ex-eng-13',
      subject: 'english',
      topic: 'U5 Prepositions (on / in)',
      stars: 2,
      lang: 'en-GB',
      q: 'Sue is ____ the fifth floor. She is ____ the pet shop.',
      options: ['on / in', 'in / on', 'at / on', 'under / in'],
      answer: 0,
      hint: 'GR P.21 重點：樓層前面一定用 "on"（on the fifth floor），店舖裏面用 "in"（in the pet shop）！'
    },
    {
      id: 'ex-eng-14',
      subject: 'english',
      topic: 'U5 Is there ... ?',
      stars: 2,
      lang: 'en-GB',
      q: 'Emma: "Is there a bag shop?"  Mum: "No, ____."',
      options: ['there isn\'t', 'there is', 'there aren\'t', 'it isn\'t'],
      answer: 0,
      hint: '用 "Is there ...?" 提問，否定簡答一定要用 "No, there isn\'t."（isn\'t = is not）！'
    },
    {
      id: 'ex-eng-15',
      subject: 'english',
      topic: 'U5 Directory & There are',
      stars: 2,
      lang: 'en-GB',
      passage: EXAM_PASSAGES.eng_kings_dir,
      q: 'Look at King\'s Shopping Centre Directory above. Are there any clothes shops on 1/F? "Yes, ____ on the first floor."',
      options: ['there are some clothes shops', 'there is a clothes shop', 'there isn\'t a clothes shop', 'there are a clothes shop'],
      answer: 0,
      hint: '睇返上方水牌 1/F 有三間衫舖（多過一間），要用複數 "there are some clothes shops"！'
    },
    {
      id: 'ex-eng-16',
      subject: 'english',
      topic: 'U5 Modal: can (必溫弱項)',
      stars: 2,
      lang: 'en-GB',
      q: 'This is my cat. It can ____ trees very fast!',
      options: ['climb', 'climbs', 'climbing', 'to climb'],
      answer: 0,
      hint: 'GR P.22 必記口訣：Don\'t change the verb after "can"！can 後面一定要用原形動詞（唔加 s、唔加 ing、唔加 to）！'
    },
    {
      id: 'ex-eng-17',
      subject: 'english',
      topic: 'U5 Modal: can (必溫弱項)',
      stars: 2,
      lang: 'en-GB',
      q: 'Alan is twelve years old. He ____ food for Mum at the supermarket.',
      options: ['can buy', 'can buys', 'cans buy', 'can buying'],
      answer: 0,
      hint: '就算主語係 He，can 自己唔使加 s，後面嘅動詞 buy 都保持原形："He can buy"！'
    },
    {
      id: 'ex-eng-18',
      subject: 'english',
      topic: 'U5 Advertisement Reading',
      stars: 2,
      lang: 'en-GB',
      passage: EXAM_PASSAGES.eng_toy_world_ad,
      q: 'Read the Toy World advertisement above. Why is the shop making this advertisement?',
      options: ['To tell people about the toy shop sale and get people to buy things there', 'To tell people the shop is closed forever', 'To get people to go to a birthday party', 'To teach people how to cook soup'],
      answer: 0,
      hint: '睇返上方廣告：減價優惠（1st Anniversary Sale）係為咗通知大家特價並吸引客人去玩具店買嘢！'
    },

    // Unit 6: Giving directions
    {
      id: 'ex-eng-19',
      subject: 'english',
      topic: 'U6 Places in the Street',
      stars: 1,
      lang: 'en-GB',
      q: 'We can watch a film in a ____, and we can buy many different things in a big ____.',
      options: ['cinema / department store', 'bank / church', 'hotel / park', 'market / MTR station'],
      answer: 0,
      hint: 'BK P.53 & P.58：睇戲去 cinema（戲院）；買好多唔同種類貨品去 department store（百貨公司）！'
    },
    {
      id: 'ex-eng-20',
      subject: 'english',
      topic: 'U6 Street Map Reading',
      stars: 1,
      lang: 'en-GB',
      passage: EXAM_PASSAGES.eng_street_map,
      q: 'Look at the Street Map above (Side B). The hotel is ____ the church ____ the MTR station.',
      options: ['between / and', 'opposite / and', 'next to / and', 'between / or'],
      answer: 0,
      hint: '睇返上方地圖 Side B：Church — Hotel — MTR station，Hotel 喺兩者中間，一定配搭 "between A and B"！'
    },
    {
      id: 'ex-eng-21',
      subject: 'english',
      topic: 'U6 Street Map Reading',
      stars: 2,
      lang: 'en-GB',
      passage: EXAM_PASSAGES.eng_street_map,
      q: 'Look at the Street Map above. Across the Main Road, the bank is ____ the hotel.',
      options: ['opposite', 'between', 'under', 'in'],
      answer: 0,
      hint: '睇返上方地圖：Bank 同 Hotel 隔住條馬路面對面（對面），所以用 "opposite"！'
    },
    {
      id: 'ex-eng-22',
      subject: 'english',
      topic: 'U6 Asking for Directions',
      stars: 1,
      lang: 'en-GB',
      q: 'Excuse me. ____ do I ____ to the MTR station, please?',
      options: ['How / get', 'What / get', 'How / gets', 'Where / get'],
      answer: 0,
      hint: 'BK P.53 問路必背句式："How do I get to the ...?"（do 後面 get 用原形）。'
    },
    {
      id: 'ex-eng-23',
      subject: 'english',
      topic: 'U6 Giving Directions',
      stars: 2,
      lang: 'en-GB',
      q: 'Take the MTR to Quarry Bay. Go ____ of Exit F and ____ right.',
      options: ['out / turn', 'in / turn', 'out / turns', 'on / turning'],
      answer: 0,
      hint: 'WB P.32 指示路向："Go out of Exit F"（行出 F 出口）同 "turn left / turn right"！'
    },
    {
      id: 'ex-eng-24',
      subject: 'english',
      topic: 'U6 Goldilocks Story Reading',
      stars: 2,
      lang: 'en-GB',
      passage: EXAM_PASSAGES.eng_goldilocks,
      q: 'Read the Goldilocks story above. Why can\'t Goldilocks look at her map?',
      options: ['The wind blows the map away, so she doesn\'t have it anymore.', 'Mum doesn\'t give her a map.', 'It is at Grandma\'s house.', 'She cannot read.'],
      answer: 0,
      hint: '睇返上方故事第二段第一句："On the way to Grandma\'s house, the wind blows the map away!"'
    },
    {
      id: 'ex-eng-25',
      subject: 'english',
      topic: 'U6 Tsim Sha Tsui Map (Booklet P.12)',
      stars: 2,
      lang: 'en-GB',
      passage: EXAM_PASSAGES.eng_tst_map,
      q: 'Look at the Tsim Sha Tsui Street Map above: "Go out ____ Exit B. The restaurant is ____ a café and a florist, and the bank is ____ the restaurant."',
      options: ['of / between / opposite', 'to / next to / between', 'of / opposite / under', 'in / between / next'],
      answer: 0,
      hint: 'Booklet P.12 Part B 原題："Go out of Exit B"；Restaurant 喺 Café 同 Florist 中間（between）；Bank 喺對面（opposite）！'
    },
    {
      id: 'ex-eng-26',
      subject: 'english',
      topic: 'U6 Leaflet Reading',
      stars: 2,
      lang: 'en-GB',
      passage: EXAM_PASSAGES.eng_leaflet,
      q: 'Read the Kids\' Fun Day leaflet above. What CAN\'T you do at Kids\' Fun Day?',
      options: ['Buy books', 'Dance in a competition', 'Paint your face', 'Eat food and buy toys'],
      answer: 0,
      hint: '睇返上方單張 "Things to see and do"：有 Face painting、Food & toy stalls、Kids\' Dance Competition，唯獨無買書（Buy books）！'
    },

    // Phonics, Tenses, Question Words & Comprehension (Booklet)
    {
      id: 'ex-eng-27',
      subject: 'english',
      topic: 'Phonics: Magic e (a_e / i_e)',
      stars: 2,
      lang: 'en-GB',
      q: 'When you add magic "e" to "mat" and "rid", what two new words do you get?',
      options: ['mate / ride', 'mats / rids', 'meat / read', 'make / rice'],
      answer: 0,
      hint: 'BK P.36 Phonics：mat + e → mate（a_e），rid + e → ride（i_e），magic "e" 會改變母音發音！'
    },
    {
      id: 'ex-eng-28',
      subject: 'english',
      topic: 'Phonics: -st / -tch',
      stars: 2,
      lang: 'en-GB',
      q: 'Which pair of words BOTH end with the "-tch" sound like "watch"?',
      options: ['catch / match', 'test / rest', 'first / best', 'bank / thank'],
      answer: 0,
      hint: 'BK P.48：watch、catch、match、patch、witch 都係 "-tch" 結尾！'
    },
    {
      id: 'ex-eng-29',
      subject: 'english',
      topic: 'Phonics: -nk / -nt',
      stars: 2,
      lang: 'en-GB',
      q: 'Listen to the ending sound of "bank" and "drink". Which word has the SAME "-nk" ending?',
      options: ['thank', 'plant', 'elephant', 'tent'],
      answer: 0,
      hint: 'BK P.56：bank、thank、drink、plank、trunk 都係 "-nk"；want、plant、elephant、tent 係 "-nt"！'
    },
    {
      id: 'ex-eng-30',
      subject: 'english',
      topic: 'Tenses: Simple Present (Booklet P.10)',
      stars: 2,
      lang: 'en-GB',
      q: 'My sister ____ her bed and ____ our dog every morning.',
      options: ['makes / feeds', 'make / feed', 'is making / feeding', 'making / feeds'],
      answer: 0,
      hint: '見到 "every morning"（每日習慣）要用 Simple Present；主語係 My sister（she，第三人稱單數），動詞要加 s：makes / feeds！'
    },
    {
      id: 'ex-eng-31',
      subject: 'english',
      topic: 'Tenses: Simple Present (Booklet P.10)',
      stars: 2,
      lang: 'en-GB',
      q: 'Dad ____ to work every day, and I ____ to school with my brother.',
      options: ['goes / go', 'go / goes', 'is going / am going', 'goes / goes'],
      answer: 0,
      hint: 'Booklet P.10 原題重點：Dad（he）用 "goes"（o 結尾加 es）；I 用原形 "go"！'
    },
    {
      id: 'ex-eng-32',
      subject: 'english',
      topic: 'Tenses: Present Continuous (Booklet P.10)',
      stars: 3,
      lang: 'en-GB',
      q: 'Look! Mum ____ the dishes and my brothers ____ noodles now.',
      options: ['is washing / are eating', 'washes / eat', 'are washing / is eating', 'washing / eating'],
      answer: 0,
      hint: '見到 "Look!" 同 "now"（而家做緊），要用 Present Continuous（am/is/are + -ing）：Mum（單數）用 is washing；brothers（複數）用 are eating！'
    },
    {
      id: 'ex-eng-33',
      subject: 'english',
      topic: 'Question Words (Booklet P.13)',
      stars: 2,
      lang: 'en-GB',
      q: 'A: "____ is your birthday?"  B: "It is in October."  A: "____ do you live?"  B: "In Ma Wan."',
      options: ['When / Where', 'Where / When', 'Who / What', 'How / Who'],
      answer: 0,
      hint: '問時間／月份用 "When"（何時）；問地點用 "Where"（哪裏）！'
    },
    {
      id: 'ex-eng-34',
      subject: 'english',
      topic: 'Reading Comp 3: Freddy Fox (Booklet P.5-6)',
      stars: 2,
      lang: 'en-GB',
      passage: EXAM_PASSAGES.eng_freddy_fox,
      q: 'Read "Freddy Fox and Sally Stork" above. What does the story teach us?',
      options: ['We must be kind to others. Then they will be kind to us.', 'You are greedy if you have dinner with your neighbour.', 'It is rude to have dinner with your neighbour.', 'We must visit our neighbours every day.'],
      answer: 0,
      hint: '睇完上方故事：Freddy 用淺碟裝湯令 Sally 食唔到，第二日 Sally 用高窄杯裝雪糕令 Freddy 都食唔到，教識我哋對人友善，人哋先會對我哋友善！'
    },
    {
      id: 'ex-eng-35',
      subject: 'english',
      topic: 'Reading Comp 4: Charlotte\'s Note (必溫弱項)',
      stars: 3,
      lang: 'en-GB',
      passage: EXAM_PASSAGES.eng_charlotte_note,
      q: 'Read Charlotte\'s note above carefully. Who writes this note, who receives it, and what two things does Charlotte NOT like?',
      options: ['Charlotte writes it to Anna; she does NOT like ham or soya milk.', 'Anna writes it to Charlotte; she does NOT like eggs or juice.', 'Grandma writes it to Anna; she does NOT like cheese or butter.', 'Charlotte writes it to Mum; she does NOT like mushrooms or bread.'],
      answer: 0,
      hint: '睇返便條上款 "Dear Anna"（收信人）同下款 "Love, Charlotte"（寫信人），再搵 "I don\'t like ham" 同 "soya milk ... I don\'t like it"！'
    },
    {
      id: 'ex-eng-36',
      subject: 'english',
      topic: 'Writing: Describing a Toy (Booklet P.17-20)',
      stars: 2,
      lang: 'en-GB',
      q: 'Which sentence correctly describes a toy rabbit? ("____ name is Little Bunny. It ____ two long ears.")',
      options: ['Its / has', 'It\'s / have', 'Its / have', 'He / is'],
      answer: 0,
      hint: 'Booklet P.18–20 寫作句型：「它的名字」用 "Its name"（無撇號）；"It" 後面配 "has"（有）！'
    },
    {
      id: 'ex-eng-37',
      subject: 'english',
      topic: 'U4 Bear and Deer Reading',
      stars: 2,
      lang: 'en-GB',
      passage: EXAM_PASSAGES.eng_bear_deer,
      q: 'Read the play above: "Deer: Wow! You can eat a lot!" How does Deer feel?',
      options: ['Surprised', 'Angry', 'Bored', 'Sleepy'],
      answer: 0,
      hint: 'Deer 講 "Wow! You can eat a lot!"，感嘆號代表佢見到 Bear 食咁多嘢覺得好驚訝（Surprised）！'
    },
    {
      id: 'ex-eng-38',
      subject: 'english',
      topic: 'U4 Bear and Deer Reading',
      stars: 2,
      lang: 'en-GB',
      passage: EXAM_PASSAGES.eng_bear_deer,
      q: 'Read the play above. How many cakes does Bear order, and when will Bear and Deer meet again for lunch?',
      options: ['Three cakes; in spring', 'One cake; in winter', 'Two cakes; in October', 'Four cakes; tomorrow'],
      answer: 0,
      hint: '喺原文搵 Bear 講嘅兩句："I\'d like three cakes too." 同埋 "Let\'s meet here again for lunch in spring."！'
    },
    {
      id: 'ex-eng-39',
      subject: 'english',
      topic: 'U4 Contents Pages Reading',
      stars: 2,
      lang: 'en-GB',
      passage: EXAM_PASSAGES.eng_contents,
      q: 'Look at the Contents page above. What kind of book is this, and which chapter is the line "You can also use other kinds of fruit." from?',
      options: ['A cookbook; Chapter 2 (Desserts)', 'A comic book; Chapter 1 (Dim sum)', 'A storybook; Chapter 3 (Congee)', 'A map book; Chapter 1 (Dim sum)'],
      answer: 0,
      hint: '書名叫《How to Cook Yummy Chinese Food》（食譜 cookbook）；用到水果（例如 Mango pudding）係第 2 章 Desserts！'
    },
    {
      id: 'ex-eng-40',
      subject: 'english',
      topic: 'U5 Princess Layla Reading',
      stars: 2,
      lang: 'en-GB',
      passage: EXAM_PASSAGES.eng_princess_layla,
      q: 'Read the story above: "She runs to Princess Layla. \'Help me, please!\' she cries." Who does "She" refer to, and why is she scared?',
      options: ['Poppy; because she cannot find her grandpa', 'Princess Layla; because she cannot find Rick', 'Rick; because there is no book shop', 'Grandpa; because the cinema is closed'],
      answer: 0,
      hint: '睇返前兩句："Poppy cannot find Grandpa. She is scared. She runs to Princess Layla." 所以 "She" 指 Poppy！'
    },
    {
      id: 'ex-eng-41',
      subject: 'english',
      topic: 'U5 Princess Layla & Directory',
      stars: 2,
      lang: 'en-GB',
      passage: EXAM_PASSAGES.eng_princess_layla,
      q: 'Look at Happy Days Shopping Centre Directory in the story above. Rick wants to buy chocolates after the film. Which floor can he go to?',
      options: ['The second floor (2/F — Sunny Sweet Shop)', 'The ground floor (G/F — Petsland)', 'The first floor (1/F — Cool Sportswear)', 'The third floor (3/F — Best Music)'],
      answer: 0,
      hint: '買朱古力要去糖果店（Sunny Sweet Shop），睇返上方 Directory 水牌係喺 2/F（second floor）！'
    },
    {
      id: 'ex-eng-42',
      subject: 'english',
      topic: 'U5 Advertisement Reading',
      stars: 2,
      lang: 'en-GB',
      passage: EXAM_PASSAGES.eng_toy_world_ad,
      q: 'Read the Toy World advertisement above. Eric wants to buy ONE small robot. How much does he have to pay now?',
      options: ['$50', '$80', '$70', '$150'],
      answer: 0,
      hint: '睇返上方廣告 "Small robots: $80 -> NOW $50"，減價後只需付 $50！'
    },
    {
      id: 'ex-eng-43',
      subject: 'english',
      topic: 'U6 Goldilocks Story Reading',
      stars: 3,
      lang: 'en-GB',
      passage: EXAM_PASSAGES.eng_goldilocks,
      q: 'Read the Goldilocks story above carefully. Which sentence is NOT true?',
      options: ['The restaurant is between the church and the book shop.', 'Grandma\'s house is next to the park.', 'The market is opposite the hotel.', 'The church is next to the restaurant.'],
      answer: 0,
      hint: '睇返第二段最後一句："The church is between the book shop and the restaurant." 喺中間嘅係 church，唔係 restaurant！'
    },
    {
      id: 'ex-eng-44',
      subject: 'english',
      topic: 'Reading Comp 3: Freddy Fox (Booklet P.5-6)',
      stars: 3,
      lang: 'en-GB',
      passage: EXAM_PASSAGES.eng_freddy_fox,
      q: 'Read "Freddy Fox and Sally Stork" above. Which of the following sentences is FALSE?',
      options: ['Sally doesn\'t like fish soup.', 'Freddy wants to eat mouse ice cream.', 'The soup is in big, flat plates.', 'Sally wants to eat the soup but she can\'t.'],
      answer: 0,
      hint: 'Sally 其實想飲魚湯（"I\'d like fish soup."），只係因為佢有長喙（long beak）飲唔到平底碟嘅湯，所以話佢唔鍾意魚湯係 FALSE（錯）！'
    },
    {
      id: 'ex-eng-45',
      subject: 'english',
      topic: 'Reading Comp 3: Freddy Fox (Booklet P.5-6)',
      stars: 2,
      lang: 'en-GB',
      passage: EXAM_PASSAGES.eng_freddy_fox,
      q: 'In "Freddy Fox and Sally Stork" above, why can\'t Freddy eat the mouse ice cream at Sally\'s house?',
      options: ['Because it is in a tall, narrow glass.', 'Because it is in a big, flat plate.', 'Because he has a long beak.', 'Because it is too hot.'],
      answer: 0,
      hint: '睇返最後幾行："It is in tall, narrow glasses. Freddy can\'t eat it." 狐狸個嘴伸唔入又高又窄嘅玻璃杯！'
    },
    {
      id: 'ex-eng-46',
      subject: 'english',
      topic: 'Reading Comp 4: Charlotte\'s Note (必溫弱項)',
      stars: 2,
      lang: 'en-GB',
      passage: EXAM_PASSAGES.eng_charlotte_note,
      q: 'Read Charlotte\'s note above: "There are some eggs at home. You can find them in the fridge." Who is with Charlotte at her swimming lesson, and what does "them" mean?',
      options: ['Charlotte\'s grandmother (Grandma); "them" means eggs.', 'Charlotte\'s mum; "them" means fridges.', 'Anna; "them" means mushrooms.', 'No one; "them" means cupboards.'],
      answer: 0,
      hint: '第一段寫咗 "Grandma is with me."；第二段前一句講緊 "some eggs"，所以後一句嘅 "them" 代表 eggs！'
    },
    {
      id: 'ex-eng-47',
      subject: 'english',
      topic: 'Reading Comp 4: Charlotte\'s Note (必溫弱項)',
      stars: 3,
      lang: 'en-GB',
      passage: EXAM_PASSAGES.eng_charlotte_note,
      q: 'Read Charlotte\'s note above. Anna also wants to make a mushroom and tomato omelette for dinner. What does she need to BUY?',
      options: ['Tomatoes', 'Mushrooms', 'Eggs', 'Cheese'],
      answer: 0,
      hint: 'Booklet P.8 Q3 推理題：雪櫃入面已經有 eggs、cheese、ham 同 mushrooms，唯獨無 tomatoes，所以要買 tomatoes！'
    },
    {
      id: 'ex-eng-48',
      subject: 'english',
      topic: 'Reading Comp 4: Charlotte\'s Note (必溫弱項)',
      stars: 2,
      lang: 'en-GB',
      passage: EXAM_PASSAGES.eng_charlotte_note,
      q: 'Read Charlotte\'s note above. Where is the bread, and what does Charlotte want on her bread?',
      options: ['In the cupboard; she wants butter on her bread.', 'In the fridge; she wants ham on her bread.', 'In the cupboard; she wants soya milk on her bread.', 'On the table; she wants cheese on her bread.'],
      answer: 0,
      hint: '睇返第二段最後兩句："There is some bread in the cupboard. I\'d like butter on my bread."（注意寫句子時 butter 唔洗大楷）！'
    },

    // ==================== 🔢 數學（二上 B 冊 第 11–18 課）（28 題 ＋ 專屬動態生成器）====================
    // 第 11–14 課 基本乘法
    {
      id: 'ex-mat-01',
      subject: 'math',
      topic: '第11課 乘法的認識',
      stars: 1,
      lang: 'zh-HK',
      q: '「6 + 6 + 6 + 6」可以寫成以下哪一條乘法算式？',
      options: ['6 × 4', '6 + 4', '6 × 3', '4 × 4'],
      answer: 0,
      hint: '數一數共有幾個 6 相加？有 4 個 6，所以可以寫成 6 × 4（等於 24）！'
    },
    {
      id: 'ex-mat-02',
      subject: 'math',
      topic: '第12課 乘法的計算(一)',
      stars: 1,
      lang: 'zh-HK',
      q: '計算：5 × 7 ＝ ？',
      options: ['35', '30', '40', '25'],
      answer: 0,
      hint: '背 5 的乘數表：五七三十五，答案是 35！'
    },
    {
      id: 'ex-mat-03',
      subject: 'math',
      topic: '第12課 乘法的計算(一)',
      stars: 1,
      lang: 'zh-HK',
      q: '計算：4 × 8 ＝ ？',
      options: ['32', '28', '36', '24'],
      answer: 0,
      hint: '四八三十二，亦可以想成 8 + 8 + 8 + 8 = 32！'
    },
    {
      id: 'ex-mat-04',
      subject: 'math',
      topic: '第13課 乘法的計算(二)',
      stars: 2,
      lang: 'zh-HK',
      q: '計算：7 × 8 ＝ ？',
      options: ['56', '54', '48', '64'],
      answer: 0,
      hint: '七八五十六！可以順口記「5、6、7、8 → 56 = 7 × 8」！'
    },
    {
      id: 'ex-mat-05',
      subject: 'math',
      topic: '第13課 乘法的計算(二)',
      stars: 2,
      lang: 'zh-HK',
      q: '計算：9 × 6 ＝ ？',
      options: ['54', '45', '63', '56'],
      answer: 0,
      hint: '六九五十四！亦可以想成 10 × 6 − 6 = 60 − 6 = 54。'
    },
    {
      id: 'ex-mat-06',
      subject: 'math',
      topic: '第14課 乘法應用題',
      stars: 2,
      lang: 'zh-HK',
      q: '每盒蛋撻有 6 個，媽媽買了 7 盒，共有蛋撻多少個？',
      options: ['42 個', '13 個', '36 個', '48 個'],
      answer: 0,
      hint: '每盒 6 個，有 7 盒，即 7 個 6：6 × 7 = 42 個！'
    },
    {
      id: 'ex-mat-07',
      subject: 'math',
      topic: '第14課 乘法應用題',
      stars: 3,
      lang: 'zh-HK',
      q: '每張貼紙售 8 元，小明買了 9 張，他付了 100 元，應找回多少元？',
      options: ['28 元', '72 元', '38 元', '18 元'],
      answer: 0,
      hint: '分兩步計：先算 9 張貼紙共 8 × 9 = 72 元，再算找續 100 − 72 = 28 元！'
    },

    // 第 15 課 報時和分鐘
    {
      id: 'ex-mat-08',
      subject: 'math',
      topic: '第15課 報時和分鐘',
      stars: 1,
      lang: 'zh-HK',
      q: '鐘面上，分針由 12 順時針走到 7，經過了多少分鐘？',
      options: ['35 分鐘', '7 分鐘', '30 分鐘', '40 分鐘'],
      answer: 0,
      hint: '鐘面每一大格代表 5 分鐘，走到 7 即是 5 × 7 = 35 分鐘！'
    },
    {
      id: 'ex-mat-09',
      subject: 'math',
      topic: '第15課 報時和分鐘',
      stars: 1,
      lang: 'zh-HK',
      q: '鐘面上，時針剛過了 4，分針指着 11，現在是幾時幾分？',
      options: ['4 時 55 分', '5 時 55 分', '4 時 11 分', '11 時 20 分'],
      answer: 0,
      hint: '時針還在 4 和 5 之間（未到 5 時），分針指着 11 是 5 × 11 = 55 分，所以是 4 時 55 分！'
    },
    {
      id: 'ex-mat-10',
      subject: 'math',
      topic: '第15課 報時和分鐘',
      stars: 2,
      lang: 'zh-HK',
      q: '鐘面上，分針走完一整圈代表過了多少分鐘，即多少小時？',
      options: ['60 分鐘，即 1 小時', '12 分鐘，即 1 小時', '30 分鐘，即 1 小時', '100 分鐘，即 1 小時'],
      answer: 0,
      hint: '記住時間換算基本功：1 小時 ＝ 60 分鐘！'
    },

    // 第 16 課 時間間隔 🔥 重點加操（10 題）
    {
      id: 'ex-mat-11',
      subject: 'math',
      topic: '第16課 時間間隔 (必溫弱項)',
      stars: 1,
      lang: 'zh-HK',
      q: '小息在 10 時 35 分開始，過了 15 分鐘後結束。小息在幾時幾分結束？',
      options: ['10 時 50 分', '10 時 45 分', '11 時 0 分', '10 時 55 分'],
      answer: 0,
      hint: '作業 P.11 原題型：35 分 ＋ 15 分 ＝ 50 分，未滿 60 分，所以是 10 時 50 分！'
    },
    {
      id: 'ex-mat-12',
      subject: 'math',
      topic: '第16課 時間間隔 (必溫弱項)',
      stars: 1,
      lang: 'zh-HK',
      q: '小明在 3 時 40 分離開學校，步行回家用了 15 分鐘。他幾時幾分回到家裏？',
      options: ['3 時 55 分', '3 時 50 分', '4 時 5 分', '4 時 0 分'],
      answer: 0,
      hint: '40 分 ＋ 15 分 ＝ 55 分，所以是 3 時 55 分！'
    },
    {
      id: 'ex-mat-13',
      subject: 'math',
      topic: '第16課 時間間隔 (跨小時必考)',
      stars: 2,
      lang: 'zh-HK',
      q: '數學課在 9 時 30 分開始，過了 40 分鐘後結束。數學課在幾時幾分結束？',
      options: ['10 時 10 分', '9 時 70 分', '10 時 20 分', '10 時 0 分'],
      answer: 0,
      hint: '跨小時分兩步拆：9:30 加 30 分先到 10:00，餘下 10 分再加 → 10 時 10 分！'
    },
    {
      id: 'ex-mat-14',
      subject: 'math',
      topic: '第16課 時間間隔 (跨小時必考)',
      stars: 2,
      lang: 'zh-HK',
      q: '媽媽在 7 時 55 分開始洗碗，20 分鐘後洗完。洗碗完畢的時間是？',
      options: ['8 時 15 分', '8 時 25 分', '7 時 75 分', '8 時 10 分'],
      answer: 0,
      hint: '7:55 先加 5 分鐘變成 8:00，20 − 5 ＝ 仲剩 15 分鐘，所以係 8 時 15 分！'
    },
    {
      id: 'ex-mat-15',
      subject: 'math',
      topic: '第16課 時間間隔 (跨小時必考)',
      stars: 2,
      lang: 'zh-HK',
      q: '畫畫班在 2 時 45 分開始，歷時 35 分鐘。畫畫班在幾時幾分下課？',
      options: ['3 時 20 分', '3 時 15 分', '3 時 10 分', '3 時 25 分'],
      answer: 0,
      hint: '2:45 加 15 分到 3:00，35 − 15 ＝ 剩 20 分，所以係 3 時 20 分！'
    },
    {
      id: 'ex-mat-16',
      subject: 'math',
      topic: '第16課 時間間隔 (延遲應用題)',
      stars: 3,
      lang: 'zh-HK',
      q: '列車在 3 時 15 分開出，預計 40 分鐘後到達，但因事故延遲了 10 分鐘才到達。到達時間是？',
      options: ['4 時 5 分', '3 時 55 分', '4 時 15 分', '4 時 10 分'],
      answer: 0,
      hint: '作業 P.12 ★5 題型：總共用時 40 ＋ 10 ＝ 50 分鐘！3:15 加 45 分到 4:00，再加 5 分 ＝ 4 時 5 分！'
    },
    {
      id: 'ex-mat-17',
      subject: 'math',
      topic: '第16課 時間間隔 (鬧鐘陷阱題)',
      stars: 3,
      lang: 'zh-HK',
      q: '鬧鐘每隔 15 分鐘響一次。第一次響鬧是 7 時 10 分，請問第三次響鬧是幾時幾分？',
      options: ['7 時 40 分', '7 時 55 分', '7 時 25 分', '7 時 45 分'],
      answer: 0,
      hint: '作業 P.12 ★6 必溫陷阱：逐次數唔會錯！第 1 次 7:10 → 第 2 次 7:25 → 第 3 次 7:40（只係加咗 2 次 15 分鐘，唔係 3 次！）。'
    },
    {
      id: 'ex-mat-18',
      subject: 'math',
      topic: '第16課 時間間隔 (巴士間隔題)',
      stars: 3,
      lang: 'zh-HK',
      q: '巴士每隔 20 分鐘開出一班。第一班車在 8 時 30 分開出，第三班車在幾時幾分開出？',
      options: ['9 時 10 分', '9 時 30 分', '8 時 50 分', '9 時 0 分'],
      answer: 0,
      hint: '逐班列出來：第 1 班 8:30 → 第 2 班 8:50 → 第 3 班 9:10（8:50 + 10分到 9:00，再 + 10分 ＝ 9:10）！'
    },
    {
      id: 'ex-mat-19',
      subject: 'math',
      topic: '第16課 時間間隔 (計算經過分鐘)',
      stars: 2,
      lang: 'zh-HK',
      q: '動畫片在 4 時 50 分開始，在 5 時 15 分結束。這套動畫片播放了多少分鐘？',
      options: ['25 分鐘', '35 分鐘', '15 分鐘', '20 分鐘'],
      answer: 0,
      hint: '分兩段算：由 4:50 到 5:00 有 10 分鐘，由 5:00 到 5:15 有 15 分鐘，合共 10 ＋ 15 ＝ 25 分鐘！'
    },
    {
      id: 'ex-mat-20',
      subject: 'math',
      topic: '第16課 時間間隔 (提早到達)',
      stars: 3,
      lang: 'zh-HK',
      q: '音樂會原定在 6 時 40 分開始，預計歷時 35 分鐘，後來加長了 10 分鐘。音樂會在幾時幾分結束？',
      options: ['7 時 25 分', '7 時 15 分', '7 時 35 分', '7 時 20 分'],
      answer: 0,
      hint: '總長 35 ＋ 10 ＝ 45 分鐘。6:40 先加 20 分到 7:00，仲剩 25 分 → 7 時 25 分！'
    },

    // 第 17 課 一天的時間
    {
      id: 'ex-mat-21',
      subject: 'math',
      topic: '第17課 一天的時間',
      stars: 1,
      lang: 'zh-HK',
      q: '一天共有多少小時？半天有多少小時？',
      options: ['一天 24 小時，半天 12 小時', '一天 12 小時，半天 6 小時', '一天 60 小時，半天 30 小時', '一天 24 小時，半天 10 小時'],
      answer: 0,
      hint: '時針每日會轉兩圈，一圈 12 小時，所以一天共有 24 小時，半天係 12 小時！'
    },
    {
      id: 'ex-mat-22',
      subject: 'math',
      topic: '第17課 一天的時間',
      stars: 1,
      lang: 'zh-HK',
      q: '由午夜 12 時起至正午 12 時止是上午還是下午？英文簡寫是？',
      options: ['上午（a.m.）', '下午（p.m.）', '上午（p.m.）', '下午（a.m.）'],
      answer: 0,
      hint: '午夜 12 時至正午 12 時係上午（a.m.）；正午 12 時至午夜 12 時係下午（p.m.）！'
    },
    {
      id: 'ex-mat-23',
      subject: 'math',
      topic: '第17課 一天的時間',
      stars: 2,
      lang: 'zh-HK',
      q: '小美在學校吃午飯的時間是 12 時 20 分，這應該是上午、正午還是下午？',
      options: ['下午 12 時 20 分（12:20 p.m.）', '上午 12 時 20 分（12:20 a.m.）', '正午 12 時 20 分', '午夜 12 時 20 分'],
      answer: 0,
      hint: '作業 P.13 Q4 必考陷阱：過咗正午 12 時正，就算係 12 時 20 分都已經屬於「下午（p.m.）」！'
    },
    {
      id: 'ex-mat-24',
      subject: 'math',
      topic: '第17課 上課時間表',
      stars: 2,
      lang: 'zh-HK',
      q: '上課時間表每節 40 分鐘：數學課在上午 10 時 45 分開始，接着是中文課。中文課在幾時開始，並在幾時下課？',
      options: ['上午 11 時 25 分開始，下午 12 時 5 分下課', '上午 11 時 15 分開始，上午 11 時 55 分下課', '上午 11 時 25 分開始，上午 12 時 5 分下課', '上午 11 時 35 分開始，下午 12 時 15 分下課'],
      answer: 0,
      hint: '作業 P.14 時間表原題：10:45 + 40分 = 11:25 a.m.，再 + 40分跨越正午 12 時變成 12:05 p.m.（下午）！'
    },

    // 第 18 課 日數
    {
      id: 'ex-mat-25',
      subject: 'math',
      topic: '第18課 日數 (大小月)',
      stars: 1,
      lang: 'zh-HK',
      q: '以下哪一個組別全部都是「月大」（共有 31 天）的月份？',
      options: ['1月、7月、8月、12月', '2月、4月、6月、9月', '4月、6月、9月、11月', '1月、4月、7月、11月'],
      answer: 0,
      hint: '記住口訣：「一三五七八十臘，三十一天永不差！」（7 月同 8 月連續兩個都係月大 31 天！）'
    },
    {
      id: 'ex-mat-26',
      subject: 'math',
      topic: '第18課 日數 (平年與閏年)',
      stars: 2,
      lang: 'zh-HK',
      q: '關於平年和閏年，以下哪一句是正確的？',
      options: ['平年全年 365 天（2月有28天）；閏年全年 366 天（2月有29天）', '平年全年 366 天；閏年全年 365 天', '平年 2 月有 30 天；閏年 2 月有 31 天', '每一年都是 365 天'],
      answer: 0,
      hint: '作業 P.15–16 重點：閏年 2 月多 1 日變成 29 日，所以全年多 1 日變成 366 日！'
    },
    {
      id: 'ex-mat-27',
      subject: 'math',
      topic: '第18課 日數 (閏年推算)',
      stars: 2,
      lang: 'zh-HK',
      q: '2024 年和 2032 年都是閏年。請問 2032 年之後的下一個閏年是哪一年？',
      options: ['2036 年', '2034 年', '2035 年', '2040 年'],
      answer: 0,
      hint: '作業 P.16 Q4：每 4 年一個閏年，2032 ＋ 4 ＝ 2036 年！'
    },
    {
      id: 'ex-mat-28',
      subject: 'math',
      topic: '第18課 日數 (3月1日前一天)',
      stars: 3,
      lang: 'zh-HK',
      q: '2025 年是平年，請問 2025 年 3 月 1 日的前 1 天是幾月幾日？',
      options: ['2 月 28 日', '2 月 29 日', '2 月 30 日', '2 月 31 日'],
      answer: 0,
      hint: '平年嘅 2 月只有 28 日，所以 3 月 1 日前一日係 2 月 28 日（只有閏年先係 2 月 29 日）！'
    },

    // ==================== 🏛️ 人文（二上 第 4、5、6 課）（20 題）====================
    // 第 4 課《交朋結友》
    {
      id: 'ex-hum-01',
      subject: 'humanities',
      topic: '第4課 交朋結友',
      stars: 1,
      lang: 'zh-HK',
      q: '每個人都有不同的性格、能力和喜好，我們都是「＿＿」的，應該互相欣賞和尊重。',
      options: ['獨特', '一模一樣', '取笑', '比較'],
      answer: 0,
      hint: '人文第 4 課小總結：每個人都是「獨特」的，我們要互相欣賞和包容彼此的相同和不同之處。'
    },
    {
      id: 'ex-hum-02',
      subject: 'humanities',
      topic: '第4課 交朋結友',
      stars: 1,
      lang: 'zh-HK',
      q: '跟好朋友發生紛爭或誤會時，應該最先怎樣做？',
      options: ['冷靜下來並控制情緒，再聆聽對方的解釋', '大聲呼喝和推撞對方', '立刻不再跟對方說話', '到處取笑對方'],
      answer: 0,
      hint: '課本紛爭四步驟：1. 冷靜控制情緒 → 2. 聆聽解釋 → 3. 從對方角度想想 → 4. 一起商量解決方法！'
    },
    {
      id: 'ex-hum-03',
      subject: 'humanities',
      topic: '第4課 交朋結友',
      stars: 2,
      lang: 'zh-HK',
      q: '不小心弄壞或弄不見同學借給自己的顏色筆時，以下哪種說法最恰當？',
      options: ['「對不起，我不是故意的，我下次會小心一點。」', '「這是你自己不好好收起來！」', '「不用還給你了。」', '假裝不知道並偷偷放回原位'],
      answer: 0,
      hint: '作業 P.11 生活情境：犯了錯要真誠道歉、承擔責任，並承諾下次小心。'
    },
    {
      id: 'ex-hum-04',
      subject: 'humanities',
      topic: '第4課 交朋結友',
      stars: 2,
      lang: 'zh-HK',
      q: '如果同學玩耍時故意踢或觸碰你的私隱部位，令你感到不舒服，你應該怎樣做？',
      options: ['堅定拒絕叫對方停止，並告訴老師或家長等可信任的成人', '覺得害羞所以忍氣吞聲', '也去踢別人的身體報復', '覺得只是開玩笑不用理會'],
      answer: 0,
      hint: '第 4 課重點：我們要尊重別人的身體，也要懂得保護自己，拒絕冒犯並向可信任的成人求助！'
    },
    {
      id: 'ex-hum-05',
      subject: 'humanities',
      topic: '第4課 交朋結友',
      stars: 2,
      lang: 'zh-HK',
      q: '以下哪項做法能表現出「尊重和包容」不同的朋友？',
      options: ['不取笑說普通話的同學，也不認為煮飯仔只適合女生玩', '只跟和自己一樣高矮肥瘦的人做朋友', '取笑同學的口音', '不讓男生玩煮飯仔'],
      answer: 0,
      hint: '課本強調要接納不同語言、外貌與興趣，不應對性別或身材有偏見！'
    },

    // 第 5 課《玩玩具》
    {
      id: 'ex-hum-06',
      subject: 'humanities',
      topic: '第5課 玩玩具 (古代傳統玩具)',
      stars: 1,
      lang: 'zh-HK',
      q: '以下哪一組全部都是我國古代孩子玩的傳統玩具？',
      options: ['七巧板、蹴鞠、毽子、陀螺、泥娃娃、抓子', '遙控車、手提遊戲機、平板電腦', '電動積木、無人機、VR眼鏡', '滑板車、電子錶、機械狗'],
      answer: 0,
      hint: '課本介紹了 6 種古代傳統玩具：七巧板、蹴鞠（粵音「促菊」）、毽子、陀螺、泥娃娃、抓子！'
    },
    {
      id: 'ex-hum-07',
      subject: 'humanities',
      topic: '第5課 玩玩具 (古代傳統玩具)',
      stars: 2,
      lang: 'zh-HK',
      q: '中國古代傳統玩具有哪些共通點？',
      options: ['用人手製作、用大自然物料製造、可和朋友一起玩', '全部都需要插電或裝電池', '全部都是在超級市場用塑膠造的', '只能一個人獨自玩'],
      answer: 0,
      hint: '課本第 5 課三個剔號共通點：人手製作、大自然物料、可和朋友一齊玩！'
    },
    {
      id: 'ex-hum-08',
      subject: 'humanities',
      topic: '第5課 玩玩具 (選購玩具)',
      stars: 2,
      lang: 'zh-HK',
      q: '偉文有 50 元，想買禮物送給 8 歲又喜歡發揮創意的子朗。選購玩具時應該考慮哪些因素？',
      options: ['年齡和能力、喜好、價錢、安全與益處', '只看包裝是不是最大最貴', '只買自己喜歡但對方不適合的玩具', '完全不用看價錢和年齡標示'],
      answer: 0,
      hint: '作業 P.12 情境題：要考慮對方的年齡和能力、喜好，以及玩具的價錢（50 元內）、安全與益處（如益智類玩具）。'
    },
    {
      id: 'ex-hum-09',
      subject: 'humanities',
      topic: '第5課 玩玩具 (安全守則)',
      stars: 2,
      lang: 'zh-HK',
      q: '以下哪項是玩玩具時「正確」的安全守則？',
      options: ['先閱讀包裝上的說明，避免把細小零件放入口中，長時間不玩時取出電池', '自己替損壞的電池充電', '把細小積木放進嘴裏含着玩', '玩完電動玩具不用關電源直接收起來'],
      answer: 0,
      hint: '作業 P.13 ★1 必考題：先讀說明、防誤吞細小零件、充電須成人監督、長期不玩要「取出電池」！'
    },
    {
      id: 'ex-hum-10',
      subject: 'humanities',
      topic: '第5課 玩玩具 (愛惜玩具)',
      stars: 1,
      lang: 'zh-HK',
      q: '玩膩了但仍然完好乾淨的舊玩具，用哪種方式處理既環保又有愛心？',
      options: ['送給親友或捐給慈善機構', '直接扔進垃圾桶', '把它弄壞丟掉', '丟在公園長椅上不管'],
      answer: 0,
      hint: '作業 P.13 Q2：完好的舊玩具可以送給親友，或捐贈給慈善機構給有需要的小朋友！'
    },
    {
      id: 'ex-hum-11',
      subject: 'humanities',
      topic: '第5課 玩玩具 (傳統文化)',
      stars: 2,
      lang: 'zh-HK',
      q: '古代傳統玩具「蹴鞠」的粵語讀音與以下哪個詞語相同？',
      options: ['促菊', '足球', '竹菊', '就菊'],
      answer: 0,
      hint: '課本特別有註音提示：「蹴鞠」，粵音同「促菊」，是古代類似踢足球的遊戲！'
    },

    // 第 6 課《到郊野公園去》🔥 重點加操（9 題）
    {
      id: 'ex-hum-12',
      subject: 'humanities',
      topic: '第6課 到郊野公園去 (必溫弱項)',
      stars: 2,
      lang: 'zh-HK',
      q: '想在秋冬季節到「大棠楓香林」欣賞紅葉，應該去香港哪一個郊野公園？',
      options: ['大欖郊野公園', '獅子山郊野公園', '龍虎山郊野公園', '北大嶼郊野公園'],
      answer: 0,
      hint: '記住五大郊野公園特色：大欖（大棠紅葉）、城門（賞蝴蝶）、獅子山（望夫石）、龍虎山（松林廢堡）、北大嶼（寧靜野生動物）！'
    },
    {
      id: 'ex-hum-13',
      subject: 'humanities',
      topic: '第6課 到郊野公園去 (必溫弱項)',
      stars: 2,
      lang: 'zh-HK',
      q: '以下哪個郊野公園配對是完全正確的？',
      options: ['城門郊野公園—超過 140 個蝴蝶品種；獅子山—望夫石；龍虎山—松林廢堡', '城門郊野公園—松林廢堡；大欖—望夫石', '獅子山—大棠紅葉；北大嶼—蝴蝶園', '龍虎山—望夫石；城門—大棠紅葉'],
      answer: 0,
      hint: '課本五大郊野公園配對必背：城門賞蝶、獅子山望夫石、龍虎山古蹟松林廢堡、大欖賞紅葉、北大嶼寧靜！'
    },
    {
      id: 'ex-hum-14',
      subject: 'humanities',
      topic: '第6課 到郊野公園去 (必溫弱項)',
      stars: 1,
      lang: 'zh-HK',
      q: '去郊野公園「出發前」，我們最先應該留意甚麼來計劃行程？',
      options: ['天氣和身體狀況，再計劃行程、穿着合適服飾和帶備物品', '只留意有沒有免費雪糕派', '不用看天氣預報直接出發', '穿拖鞋和厚重晚裝去行山'],
      answer: 0,
      hint: '作業 P.14 第一空改錯重點！出發前要先留意「天氣」和身體狀況，再做好「計劃」、穿合適「服飾」及帶「物品」！'
    },
    {
      id: 'ex-hum-15',
      subject: 'humanities',
      topic: '第6課 到郊野公園去 (必溫弱項)',
      stars: 2,
      lang: 'zh-HK',
      q: '在郊野公園行山徑見到的「標距柱」（例如寫有 M126）有甚麼重要作用？',
      options: ['用來辨認所在位置，以及在緊急時報出編號求救', '用來綁着寵物狗休息', '用來讓人塗鴉留念', '用來當作垃圾桶'],
      answer: 0,
      hint: '作業 P.15 Q2 & 課本生活錦囊：標距柱有兩個核心用途——「辨認位置」和「緊急時用來求救」！'
    },
    {
      id: 'ex-hum-16',
      subject: 'humanities',
      topic: '第6課 到郊野公園去 (必溫弱項)',
      stars: 2,
      lang: 'zh-HK',
      q: '郊遊時穿着淺色長袖上衣、長褲、闊邊帽和運動鞋，主要有哪些好處？',
      options: ['避免蚊蟲叮咬及預防曬傷，行走時較安全', '方便在山坡上奔跑和爬樹', '只是為了拍照好看', '可以不用帶飲用水'],
      answer: 0,
      hint: '作業 P.15 ★1：淺色長袖長褲可「避免蚊蟲叮咬」，闊邊帽與長袖亦可「預防曬傷」！'
    },
    {
      id: 'ex-hum-17',
      subject: 'humanities',
      topic: '第6課 到郊野公園去 (物品用途)',
      stars: 2,
      lang: 'zh-HK',
      q: '郊遊帶備的物品中，哪一項的用途配對是「正確」的？',
      options: ['哨子和電筒—求救；急救用品—護理傷口；食物和水—補充體力防中暑', '地圖和指南針—防止曬傷', '防蚊物品—護理傷口', '防曬物品—辨認所在位置'],
      answer: 0,
      hint: '課本物品配對：防曬防曬傷、防蚊防叮咬、地圖指南針辨位、哨子電筒手機(999)求救、急救護理傷口！'
    },
    {
      id: 'ex-hum-18',
      subject: 'humanities',
      topic: '第6課 到郊野公園去 (公園設施)',
      stars: 1,
      lang: 'zh-HK',
      q: '在城門郊野公園看到「位置圖」、「加水站」和「休息區」，自備水壺想添水應該去哪裏？',
      options: ['加水站', '位置圖', '標距柱', '緊急求助電話'],
      answer: 0,
      hint: '作業 P.14 看圖配對：加水站方便遊人用自備水壺添水，既環保又能補充水分！'
    },
    {
      id: 'ex-hum-19',
      subject: 'humanities',
      topic: '第6課 到郊野公園去 (野生動物)',
      stars: 2,
      lang: 'zh-HK',
      q: '郊遊時如果遇到野豬或蝙蝠等野生動物，以下哪項做法是正確的？',
      options: ['保持冷靜，不要走近、觸摸或驚嚇牠們，也不要餵飼或手持食物膠袋', '拿出麵包餵飼牠們並走近自拍', '大聲尖叫並用樹枝趕牠們', '追着野豬跑'],
      answer: 0,
      hint: '課本「知多點」四守則：保持冷靜、不走近觸摸驚嚇、不餵飼、避免手持膠袋或食物！'
    },
    {
      id: 'ex-hum-20',
      subject: 'humanities',
      topic: '第6課 到郊野公園去 (愛護環境)',
      stars: 1,
      lang: 'zh-HK',
      q: '郊遊活動結束準備回家時，我們應該怎樣愛護郊野公園？',
      options: ['帶走自己的垃圾，保持環境清潔', '把垃圾藏在草叢裏', '在石頭上刻字留念', '採摘路邊的野花帶回家'],
      answer: 0,
      hint: '作業 P.14 活動後重點：自己垃圾自己帶走，絕不破壞自然景物或塗鴉！'
    },

    // ==================== 🔬 科學（二 A 第 2–3 課 ＋ 活動冊 P.4–14）（18 題）====================
    // 第 2 課《植物放大鏡》
    {
      id: 'ex-sci-01',
      subject: 'science',
      topic: '第2課 植物放大鏡 (根莖葉)',
      stars: 1,
      lang: 'zh-HK',
      q: '植物不同部分各有功能，「根」、「莖」、「葉」的主要功能分別是？',
      options: ['根—固定植物及吸水；莖—支撐植物及輸水；葉—製造食物', '根—製造食物；莖—吸引昆蟲；葉—固定植物', '根—支撐植物；莖—製造食物；葉—吸收泥土水分', '全部部分的功能都一樣'],
      answer: 0,
      hint: '科學課本 P.4 Q1 必背配對：根（固定＋吸收水分營養素）、莖（支撐＋輸送水分）、葉（製造食物）！'
    },
    {
      id: 'ex-sci-02',
      subject: 'science',
      topic: '第2課 植物放大鏡 (照顧幼苗)',
      stars: 1,
      lang: 'zh-HK',
      q: '要好好照顧一棵幼苗令它健康成長，以下哪項做法是正確的？',
      options: ['種在有充足陽光的空地，不用膠袋包着（保持空氣流通），每日澆水', '放進密封的黑色紙盒裏', '用膠袋把整棵幼苗緊緊包起來', '一個月都不澆水'],
      answer: 0,
      hint: '科學課本 P.4 Q2：植物需要充足「陽光」、「空氣」（不用膠袋包）和「水分」（每日澆水）！'
    },
    {
      id: 'ex-sci-03',
      subject: 'science',
      topic: '第2課 植物放大鏡 (生物特徵)',
      stars: 2,
      lang: 'zh-HK',
      q: '以下哪些證據能證明「車厘茄」是有生命的生物？',
      options: ['會生長、會產生種子、會對陽光有反應', '外皮是紅色的、形狀圓圓的', '可以放在雪櫃裏', '價錢很便宜'],
      answer: 0,
      hint: '科學課本 P.4 Q4：會生長、會產生種子（繁殖）、會對陽光有反應（向光生長）都是生物特徵！'
    },
    {
      id: 'ex-sci-04',
      subject: 'science',
      topic: '活動冊2.1 綠豆生長觀察',
      stars: 2,
      lang: 'zh-HK',
      q: '在綠豆發芽實驗中，從第 1 日到第 12 日，我們觀察到綠豆幼苗有甚麼變化？',
      options: ['幼苗會隨時間長高、長出新的綠葉，而且會朝向陽光的方向生長', '幼苗高度一直不變，也不會長葉子', '幼苗只會愈長愈矮', '綠豆永遠不會發芽'],
      answer: 0,
      hint: '活動冊 P.6 結論：植物「會」長大，會長出新部分（綠葉），而且會朝向陽光生長！'
    },
    {
      id: 'ex-sci-05',
      subject: 'science',
      topic: '活動冊2.1 科學實驗設計',
      stars: 3,
      lang: 'zh-HK',
      q: '在活動冊實驗中，為甚麼我們要種 15 粒綠豆，而不是只種 1 粒？',
      options: ['因為個別綠豆可能不發芽或枯死，種多粒能令觀察結果更準確可靠', '因為老師想浪費綠豆', '因為 1 粒綠豆太輕會飛走', '因為綠豆要 15 粒疊在一起才能發芽'],
      answer: 0,
      hint: '活動冊 P.6「想一想」：科學實驗做多次或用多個樣本（15 粒），可以避免個別種子不發芽影響結果！'
    },
    {
      id: 'ex-sci-06',
      subject: 'science',
      topic: '活動冊2.1 植物向光性',
      stars: 2,
      lang: 'zh-HK',
      q: '我們把原本朝向窗外陽光生長的綠豆杯旋轉半圈，令幼苗背向光源，幾天後會發生甚麼事？',
      options: ['幼苗的生長方向會隨着光源改變，重新朝向光源彎曲生長', '幼苗會立刻停止生長', '幼苗會一直背向陽光生長', '幼苗會變成藍色'],
      answer: 0,
      hint: '活動冊 P.7「我的發現」：當光源方向改變時，幼苗的生長方向「會」隨着光源改變（向光性）！'
    },
    {
      id: 'ex-sci-07',
      subject: 'science',
      topic: '活動冊2.2 陽光對植物的作用',
      stars: 2,
      lang: 'zh-HK',
      q: '實驗把幼苗 A 放在紙盒外（有陽光），幼苗 B 放在打洞的紙盒內（無陽光）。幾天後，幼苗 A 和幼苗 B 分別怎樣？',
      options: ['幼苗 A 莖直立、葉綠色；幼苗 B 莖倒下、葉變黃枯萎', '幼苗 A 和 B 都長得一樣好', '幼苗 A 變黃枯萎；幼苗 B 長得更翠綠', '兩棵幼苗都變成紅色'],
      answer: 0,
      hint: '活動冊 P.8–9：植物「需要」陽光來維持生命！沒有陽光的幼苗 B 會莖倒下、葉變黃。'
    },
    {
      id: 'ex-sci-08',
      subject: 'science',
      topic: '活動冊2.3 蔥浸色素實驗',
      stars: 2,
      lang: 'zh-HK',
      q: '把蔥的根部浸在滴有食用色素的水中兩天，切開後發現「莖」和「葉」都染上了顏色。這證明了甚麼？',
      options: ['植物的根吸收水分後，會通過莖輸送到葉子和其他部分', '色素是從空氣直接飛到葉子上的', '植物的葉子會把水分向下排走', '蔥不需要根部也能吸水'],
      answer: 0,
      hint: '活動冊 P.10–11 科學小百科：水同營養素係由「根」吸收，再經「莖」輸送到「葉」！'
    },
    {
      id: 'ex-sci-09',
      subject: 'science',
      topic: '第2課 植物放大鏡 (綜合)',
      stars: 2,
      lang: 'zh-HK',
      q: '植物的「根」除了把植物牢牢固定在泥土中，還有甚麼重要功能？',
      options: ['吸收泥土中的水分和營養素', '在陽光下製造食物', '在風中搖擺發聲', '負責開花結果'],
      answer: 0,
      hint: '根在泥土裏有兩大任務：1. 固定植物；2. 吸收水分和營養素！'
    },
    {
      id: 'ex-sci-10',
      subject: 'science',
      topic: '活動冊2.1 種植步驟',
      stars: 1,
      lang: 'zh-HK',
      q: '在種植綠豆的初期（未長出葉子前），棉花應該怎樣處理？',
      options: ['定期噴水保持棉花濕潤，待長出葉子後移到窗邊有陽光的地方', '完全不給水保持乾燥', '把整杯綠豆放進冰格', '用滾燙的開水淋綠豆'],
      answer: 0,
      hint: '活動冊 P.4 步驟：要保持棉花濕潤，長出葉子後就放到有陽光的窗邊並貼上藍色貼紙記下向陽面！'
    },
    {
      id: 'ex-sci-11',
      subject: 'science',
      topic: '活動冊2.3 實驗安全',
      stars: 1,
      lang: 'zh-HK',
      q: '在實驗室使用剪刀剪開蔥來觀察橫切面時，應該注意甚麼？',
      options: ['小心使用剪刀，不要把刀尖指向自己或同學，也不拿剪刀奔跑', '拿剪刀邊走邊和同學打鬧', '隨便把剪刀丟在地上', '用剪刀剪開電線'],
      answer: 0,
      hint: '活動冊 P.10 安全提醒：「使用剪刀時一定要小心！」'
    },

    // 第 3 課《天氣日記》
    {
      id: 'ex-sci-12',
      subject: 'science',
      topic: '第3課 天氣日記 (天氣變化)',
      stars: 1,
      lang: 'zh-HK',
      q: '經過一連五天記錄天氣和氣溫後，我們發現每天的天氣現象和溫度通常是怎樣的？',
      options: ['通常不同，天氣是會變化的', '每一天都完全一模一樣', '一年四季溫度都永遠不變', '只有星期六日才會下雨'],
      answer: 0,
      hint: '課本 P.6 & 活動冊 P.14「我的發現」：不同日子的天氣和溫度通常「不同」，天氣「會」有變化！'
    },
    {
      id: 'ex-sci-13',
      subject: 'science',
      topic: '活動冊3.1 一天的氣溫變化',
      stars: 2,
      lang: 'zh-HK',
      q: '觀察上午 8 時、中午 12 時和下午 3 時的溫度紀錄，一天之中的氣溫通常在甚麼時候最高？',
      options: ['下午', '清晨', '午夜', '上午 8 時'],
      answer: 0,
      hint: '活動冊 P.14 分析及結果第 2 題：一天的溫度通常在「下午」時最高！'
    },
    {
      id: 'ex-sci-14',
      subject: 'science',
      topic: '第3課 天氣日記 (天氣符號)',
      stars: 1,
      lang: 'zh-HK',
      q: '如果天氣預報顯示「烏雲遮住太陽，沒有雨點」，這代表哪種天氣現象？',
      options: ['陰天多雲', '晴天少雲', '雷暴大雨', '下雪'],
      answer: 0,
      hint: '課本 P.6 Q2：只有太陽和少量雲係「晴天少雲」；厚雲沒雨點係「陰天多雲」；有雨點係「雨天多雲」。'
    },
    {
      id: 'ex-sci-15',
      subject: 'science',
      topic: '第3課 天氣日記 (四季變化)',
      stars: 2,
      lang: 'zh-HK',
      q: '關於香港常見的楓香樹在四季的變化，以下哪項描述是正確的？',
      options: ['春天長出嫩綠新葉、夏天枝葉茂盛翠綠、秋天樹葉變紅橙色、冬天樹葉枯落', '夏天樹葉全部掉光、冬天開滿紅花', '秋天長出嫩綠葉、春天樹葉變紅', '四季樹葉顏色永遠不會變'],
      answer: 0,
      hint: '課本 P.7 Q4 楓香樹四季圖：春（嫩綠）→ 夏（翠綠茂盛）→ 秋（紅葉）→ 冬（枯枝落葉）！'
    },
    {
      id: 'ex-sci-16',
      subject: 'science',
      topic: '活動冊3.1 獲取天氣資訊',
      stars: 1,
      lang: 'zh-HK',
      q: '我們可以從哪些途徑獲取香港即時天氣資訊和天氣預報？',
      options: ['電視天氣報告、香港天文台網頁、天文台手機應用程式', '只靠猜拳決定明天是否下雨', '查閱舊的圖畫書', '看去年的日曆'],
      answer: 0,
      hint: '活動冊 P.14「想一想」三張圖：電視機（電視天氣報告）、電腦（天文台網頁）、手機（天文台 App）！'
    },
    {
      id: 'ex-sci-17',
      subject: 'science',
      topic: '活動冊3.1 氣溫範圍',
      stars: 2,
      lang: 'zh-HK',
      q: '為甚麼香港天文台每天報告的氣溫通常是一個範圍（例如 22–25°C），而不是單一個數字？',
      options: ['因為一天裏由早到晚的氣溫會隨時間高低變化，範圍代表當日最低至最高氣溫', '因為天文台忘記了準確數字', '因為溫度計壞了', '因為不同人感覺不同所以隨便寫兩個數'],
      answer: 0,
      hint: '活動冊 P.14「想一想」Q3：早晚較涼、下午較暖，所以報告會列出當日最低溫到最高溫的範圍！'
    },
    {
      id: 'ex-sci-18',
      subject: 'science',
      topic: '活動冊3.1 惡劣天氣應對',
      stars: 2,
      lang: 'zh-HK',
      q: '遇上大雨或颱風等惡劣天氣時，我們應該怎樣做以策安全？',
      options: ['留在室內安全地方，遠離斜坡和海邊，並密切留意天文台最新消息', '照常去郊野公園行山或去海灘游水', '站在大樹下避雨', '到街上追風看大浪'],
      answer: 0,
      hint: '活動冊 P.14「想一想」Q4：惡劣天氣下應留在室內安全處，切勿進行戶外郊遊或水上活動！'
    }
  ];

  // ==================== 考試範圍專屬數學動態生成器（僅限 第 11–18 課：乘法／時間間隔／大小月）====================
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function formatTimeZh(h, m) {
    return `${h} 時 ${m} 分`;
  }

  function buildTimeChoices(correctH, correctM) {
    const correctStr = formatTimeZh(correctH, correctM);
    const total = correctH * 60 + correctM;
    const offsets = shuffleArr([-15, -10, -5, 5, 10, 15, 20, 60]);
    const wrongs = [];
    for (const off of offsets) {
      const t = total + off;
      if (t <= 60) continue;
      let wh = Math.floor(t / 60);
      while (wh > 12) wh -= 12;
      if (wh === 0) wh = 12;
      const wm = t % 60;
      const s = formatTimeZh(wh, wm);
      if (s !== correctStr && !wrongs.includes(s)) wrongs.push(s);
      if (wrongs.length === 3) break;
    }
    const opts = shuffleArr([correctStr].concat(wrongs));
    return { opts, ans: opts.indexOf(correctStr) };
  }

  function generateExamMath(desiredStar) {
    const star = desiredStar === 3 ? 3 : desiredStar === 2 ? 2 : 1;
    const roll = Math.random();

    // 55% 時間間隔（針對第 16 課弱項加強！）
    if (roll < 0.55) {
      if (star === 1) {
        const h = randInt(8, 11);
        const m = randInt(1, 6) * 5; // 5..30
        const add = randInt(2, 5) * 5; // 10..25 (no hour carry)
        const endM = m + add;
        const { opts, ans } = buildTimeChoices(h, endM);
        return {
          id: `ex-dyn-ti1-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          subject: 'math',
          topic: '第16課 時間間隔 (動態特訓)',
          stars: 1,
          lang: 'zh-HK',
          q: `小息在 ${formatTimeZh(h, m)} 開始，過了 ${add} 分鐘後結束。結束時間是幾時幾分？`,
          options: opts,
          answer: ans,
          hint: `把分鐘相加：${m} 分 ＋ ${add} 分 ＝ ${endM} 分，所以是 ${formatTimeZh(h, endM)}！`
        };
      }
      if (star === 2) {
        // Cross-hour addition
        const h = randInt(7, 11);
        const m = randInt(7, 11) * 5; // 35..55
        const toNext = 60 - m;
        const extra = randInt(1, 5) * 5; // 5..25
        const add = toNext + extra;
        const endH = h === 12 ? 1 : h + 1;
        const { opts, ans } = buildTimeChoices(endH, extra);
        return {
          id: `ex-dyn-ti2-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          subject: 'math',
          topic: '第16課 跨小時時間間隔 (動態特訓)',
          stars: 2,
          lang: 'zh-HK',
          q: `活動在 ${formatTimeZh(h, m)} 開始，歷時 ${add} 分鐘。活動在幾時幾分結束？`,
          options: opts,
          answer: ans,
          hint: `跨小時分兩步拆：${formatTimeZh(h, m)} 先加 ${toNext} 分鐘湊滿 ${endH} 時 0 分，仲剩 ${add} − ${toNext} ＝ ${extra} 分鐘，答案係 ${formatTimeZh(endH, extra)}！`
        };
      }
      // 3-star: delay OR 3rd alarm bell
      if (Math.random() < 0.5) {
        const h = randInt(2, 9);
        const m = randInt(5, 10) * 5; // 25..50
        const plan = randInt(5, 8) * 5; // 25..40
        const delay = randInt(1, 3) * 5; // 5..15
        const totalAdd = plan + delay;
        const totalMin = h * 60 + m + totalAdd;
        let endH = Math.floor(totalMin / 60);
        if (endH > 12) endH -= 12;
        const endM = totalMin % 60;
        const { opts, ans } = buildTimeChoices(endH, endM);
        return {
          id: `ex-dyn-ti3a-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          subject: 'math',
          topic: '第16課 延遲時間間隔 (動態特訓)',
          stars: 3,
          lang: 'zh-HK',
          q: `列車在 ${formatTimeZh(h, m)} 開出，預計 ${plan} 分鐘後到達，但延遲了 ${delay} 分鐘才到達。實際到達時間是？`,
          options: opts,
          answer: ans,
          hint: `總用時 ${plan} ＋ ${delay} ＝ ${totalAdd} 分鐘。由 ${formatTimeZh(h, m)} 加上 ${totalAdd} 分鐘，即係 ${formatTimeZh(endH, endM)}！`
        };
      }
      const h = randInt(7, 10);
      const m = randInt(1, 5) * 5; // 5..25
      const gap = randInt(2, 4) * 5; // 10, 15, 20
      const totalMin = h * 60 + m + gap * 2;
      let endH = Math.floor(totalMin / 60);
      if (endH > 12) endH -= 12;
      const endM = totalMin % 60;
      const { opts, ans } = buildTimeChoices(endH, endM);
      return {
        id: `ex-dyn-ti3b-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        subject: 'math',
        topic: '第16課 鬧鐘響鬧次數 (動態特訓)',
        stars: 3,
        lang: 'zh-HK',
        q: `鬧鐘每隔 ${gap} 分鐘響一次，第一次響鬧是 ${formatTimeZh(h, m)}。請問第三次響鬧是幾時幾分？`,
        options: opts,
        answer: ans,
        hint: `第 1 次到第 3 次中間只有 2 個間隔（共 ${gap * 2} 分鐘），唔好乘 3 喔！${formatTimeZh(h, m)} ＋ ${gap * 2} 分鐘 ＝ ${formatTimeZh(endH, endM)}。`
      };
    }

    // 45% 基本乘法與應用題（第 11–14 課）
    const a = star === 1 ? randInt(2, 5) : randInt(4, 9);
    const b = star === 1 ? randInt(2, 6) : randInt(3, 9);
    const prod = a * b;
    const items = [
      ['盒曲奇', '塊'],
      ['袋蘋果', '個'],
      ['排蛋撻', '件'],
      ['包貼紙', '張']
    ];
    const [unitBox, unitItem] = items[randInt(0, items.length - 1)];
    const wrongSet = new Set();
    const candidates = [prod + a, prod - a, prod + b, prod + 2, a + b, prod - 2];
    for (const c of candidates) {
      if (c > 0 && c !== prod) wrongSet.add(c);
      if (wrongSet.size === 3) break;
    }
    const numOpts = shuffleArr([prod].concat(Array.from(wrongSet)));
    return {
      id: `ex-dyn-mul-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      subject: 'math',
      topic: '第14課 基本乘法應用題 (動態特訓)',
      stars: star,
      lang: 'zh-HK',
      q: `每${unitBox}有 ${a} ${unitItem}，買了 ${b} ${unitBox}，共有多少${unitItem}？`,
      options: numOpts.map((n) => `${n} ${unitItem}`),
      answer: numOpts.indexOf(prod),
      hint: `有 ${b} 個 ${a}，用乘法計算：${a} × ${b} ＝ ${prod} ${unitItem}！`
    };
  }

  // Verbatim passage evidence clues for all 42 reading comprehension questions
  const EXAM_CLUE_BY_ID = {
    'ex-chi-01': '我喜歡的運動是花式拍籃球。',
    'ex-chi-02': '李老師讓我們選擇自己喜歡的項目做運動。',
    'ex-chi-03': '運動除了可以改善體能，增強抵抗力外，還可以舒展身心，消除壓力。',
    'ex-chi-07': '爸爸、媽媽帶我到海濱長廊騎自行車。',
    'ex-chi-08': '開始的時候，我騎得搖擺不定，自行車有時向左歪，有時向右倒',
    'ex-chi-09': ['要不是爸爸扶着我向前走', '在旁邊為我打氣', '媽媽就會從後跑來，給我擦擦汗，讓我喝點水。'],
    'ex-chi-12': '今天早上，爸爸、媽媽帶我到海濱長廊騎自行車。',
    'ex-chi-13': '一頭撞向田邊的一棵樹樁，撞死了。',
    'ex-chi-14': '第二天，農夫沒有下田耕作。他坐在田邊，緊緊地盯着樹樁',
    'ex-chi-15': '等到田裏的農作物全枯死了，兔子卻再也沒有出現。',
    'ex-chi-16': '有些人希望不勞而獲，是不會有好結果的。',
    'ex-chi-19': ['原來羊圈破了個窟窿', '羊已經丟了，修羊圈還有甚麼用呢？'],
    'ex-chi-20': '他說：「羊已經丟了，修羊圈還有甚麼用呢？」',
    'ex-chi-21': '他終於明白：發現問題，就要及時解決。',
    'ex-chi-25': '大圈像太陽，小圈像雨點。',
    'ex-chi-26': ['一會兒變搖鼓，逗着圓圓玩；', '一會兒變氣球，圍着圓圓轉。'],
    'ex-chi-27': '變成大蘋果，躲在枕頭邊。',
    'ex-chi-29': ['拿紙和筆寫了一張「節約用水」標語', '把「節約用水」的標語貼在洗手盆上方的牆壁上', '水龍頭已關緊'],
    'ex-chi-30': ['桌上放着水壺、麵粉和餡料', '把水倒進麵粉裏和麵', '搓成一顆顆圓形湯圓', '每人一碗湯圓'],
    'ex-eng-08': ["Bear: I'm starving!", "It's nearly winter. I must sleep for a long time. I can't eat when I am sleeping."],
    'ex-eng-09': ['1 Dim sum', 'Turnip cakes .................. 12–15'],
    'ex-eng-15': "1/F: Cute Clothes | Pretty Clothes | Sally's Clothes",
    'ex-eng-18': ['Toy World — 1st Anniversary Sale', 'Lots of special offers!'],
    'ex-eng-20': 'Church | Hotel | MTR station',
    'ex-eng-21': 'Bank <-> Hotel',
    'ex-eng-24': "On the way to Grandma's house, the wind blows the map away!",
    'ex-eng-25': ['Café      |   Restaurant   |   Florist', 'TST MTR (Exit B) |   Bank   |   Bakery'],
    'ex-eng-26': ['• Face painting', '• Food & toy stalls', "• Kids' Dance Competition"],
    'ex-eng-34': ["The soup is in big, flat plates. Sally can't eat the soup with her long beak.", "It is in tall, narrow glasses. Freddy can't eat it."],
    'ex-eng-35': ['Dear Anna,', "I don't like ham.", "I find some soya milk in the fridge but I don't like it", 'Love,\nCharlotte'],
    'ex-eng-37': 'Deer: Wow! You can eat a lot!',
    'ex-eng-38': ["I'd like three cakes too.", "Let's meet here again for lunch in spring."],
    'ex-eng-39': ['Book Title: How to Cook Yummy Chinese Food', '2 Desserts ........................ 16', 'Mango pudding ............... 24–25'],
    'ex-eng-40': 'Poppy cannot find Grandpa. She is scared. She runs to Princess Layla.',
    'ex-eng-41': '2/F: Sunny Sweet Shop | Fun Toys | Star Gift Shop',
    'ex-eng-42': 'Small robots: $80 -> NOW $50',
    'ex-eng-43': 'The church is between the book shop and the restaurant.',
    'ex-eng-44': ["Sally: I'd like fish soup.", "Sally can't eat the soup with her long beak."],
    'ex-eng-45': "It is in tall, narrow glasses. Freddy can't eat it.",
    'ex-eng-46': ['Grandma is with me.', 'There are some eggs at home. You can find them in the fridge.'],
    'ex-eng-47': ['There are some eggs at home.', 'There is also some cheese, ham and mushrooms in the fridge.'],
    'ex-eng-48': "There is some bread in the cupboard. I'd like butter on my bread."
  };

  // ==================== 🧩 點擊排次序／重組句子新互動題型（五科共 15 題）====================
  const EXAM_ORDER_QUESTIONS = [
    // 🔤 English (5 題 — WB P.20 & GR Key Structures)
    {
      id: 'ex-ord-eng-01',
      type: 'order',
      subject: 'english',
      topic: 'U4 Sentence Ordering (WB P.20)',
      stars: 1,
      lang: 'en-GB',
      q: '🧩 點擊下方英文字卡，重組出正確的餐廳點餐問句：',
      segments: ['Would', 'you', 'like', 'orange juice', 'or', 'lemon tea?'],
      joiner: ' ',
      hint: '餐廳二選一禮貌問句次序："Would + you + like + A + or + B?"！'
    },
    {
      id: 'ex-ord-eng-02',
      type: 'order',
      subject: 'english',
      topic: 'U4 Sentence Ordering (WB P.20)',
      stars: 1,
      lang: 'en-GB',
      q: '🧩 點擊下方英文字卡，重組出表示「我也想要芒果布甸」的句子：',
      segments: ["I'd", 'like', 'a', 'mango pudding', 'too.'],
      joiner: ' ',
      hint: '點餐用 "I\'d like a ..."，表示「也／都」嘅 "too." 一定放喺句尾！'
    },
    {
      id: 'ex-ord-eng-03',
      type: 'order',
      subject: 'english',
      topic: 'U5 Sentence Ordering (There are)',
      stars: 2,
      lang: 'en-GB',
      q: '🧩 點擊字卡，重組出「一樓有一些服裝店」的正確英文句子：',
      segments: ['There', 'are', 'some', 'clothes shops', 'on', 'the first floor.'],
      joiner: ' ',
      hint: '複數用 "There are some ..."，樓層用介詞 "on + the first floor."！'
    },
    {
      id: 'ex-ord-eng-04',
      type: 'order',
      subject: 'english',
      topic: 'U5 Modal: can (必溫弱項)',
      stars: 2,
      lang: 'en-GB',
      q: '🧩 點擊字卡，重組出「我們可以在那裏買運動鞋」的英文句子：',
      segments: ['We', 'can', 'buy', 'trainers', 'there.'],
      joiner: ' ',
      hint: 'WB P.27 必考句型：主語 "We" + "can" + 原形動詞 "buy" + 物品 "trainers" + "there."！'
    },
    {
      id: 'ex-ord-eng-05',
      type: 'order',
      subject: 'english',
      topic: 'U6 Giving Directions (BK P.57)',
      stars: 2,
      lang: 'en-GB',
      q: '🧩 點擊字卡，重組出「從 E 出口走出來然後向左轉」的指示句：',
      segments: ['Go', 'out', 'of', 'Exit E', 'and', 'turn left.'],
      joiner: ' ',
      hint: '記住固定搭配："Go out of Exit E"（走出 E 出口）+ "and turn left."！'
    },

    // 📖 中文（3 題 — 關聯詞重組與課文／說話順序）
    {
      id: 'ex-ord-chi-01',
      type: 'order',
      subject: 'chinese',
      topic: '第11課 關聯詞重組句子',
      stars: 2,
      lang: 'zh-HK',
      q: '🧩 點擊詞語卡，運用「除了……還可以……」重組通順的課文重點句：',
      segments: ['運動', '除了可以', '改善體能，', '還可以', '舒展身心。'],
      joiner: '',
      hint: '先講主題「運動」，再接「除了可以＋第一種好處」，最後接「還可以＋第二種好處」！'
    },
    {
      id: 'ex-ord-chi-02',
      type: 'order',
      subject: 'chinese',
      topic: '第15課《亡羊補牢》情節排序',
      stars: 2,
      lang: 'zh-HK',
      q: '🧩 請按《亡羊補牢》故事發生的「先後次序」點擊排列四個情節：',
      segments: ['1. 羊圈破了少一隻羊', '2. 不聽鄰居勸告修補', '3. 第二天又被狼叼走羊', '4. 趕快堵上窟窿修好羊圈'],
      joiner: ' → ',
      hint: '先丟第一隻羊 → 不聽勸告 → 第二天再丟羊 → 終於明白道理修好羊圈！'
    },
    {
      id: 'ex-ord-chi-03',
      type: 'order',
      subject: 'chinese',
      topic: '說話《節約用水》四格順序',
      stars: 1,
      lang: 'zh-HK',
      q: '🧩 請按說話溫習《節約用水》四格圖的「先後經過」點擊排列：',
      segments: ['發現水龍頭沒關好', '回座位寫節約用水標語', '把標語貼在洗手盆牆上', '關緊水龍頭微笑'],
      joiner: ' → ',
      hint: '按「起因（發現沒關水）→ 經過（寫標語、貼牆上）→ 結果（關緊水龍頭）」順序排列！'
    },

    // 🔢 數學（3 題 — 第 16–18 課 時間先後與日數排序）
    {
      id: 'ex-ord-mat-01',
      type: 'order',
      subject: 'math',
      topic: '第17課 一天的時間先後排序',
      stars: 2,
      lang: 'zh-HK',
      q: '🧩 請把同一天內的四個時刻，由「最早」至「最遲」點擊排列：',
      segments: ['上午 8 時 15 分', '上午 11 時 50 分', '下午 12 時 20 分', '下午 4 時 05 分'],
      joiner: ' → ',
      hint: '記住陷阱：過咗正午 12 時嘅「下午 12 時 20 分（12:20 p.m.）」係中午食飯時間，早過下午 4 時！'
    },
    {
      id: 'ex-ord-mat-02',
      type: 'order',
      subject: 'math',
      topic: '第16課 鬧鐘響鬧時間排序',
      stars: 2,
      lang: 'zh-HK',
      q: '🧩 鬧鐘由 7 時 50 分起每隔 15 分鐘響一次，請按第 1 至第 4 次響鬧時間順序排列：',
      segments: ['7 時 50 分', '8 時 05 分', '8 時 20 分', '8 時 35 分'],
      joiner: ' → ',
      hint: '每次加 15 分鐘：7:50 → 跨小時變 8:05 → 8:20 → 8:35！'
    },
    {
      id: 'ex-ord-mat-03',
      type: 'order',
      subject: 'math',
      topic: '第18課 日數由少至多排序',
      stars: 2,
      lang: 'zh-HK',
      q: '🧩 請把以下四個時間長度，按日數由「最少」至「最多」點擊排列：',
      segments: ['平年的 2 月 (28天)', '閏年的 2 月 (29天)', '4 月 (月小 30天)', '7 月 (月大 31天)'],
      joiner: ' < ',
      hint: '比較天數：28 天 < 29 天 < 30 天（月小）< 31 天（月大）！'
    },

    // 🏛️ 人文（2 題 — 紛爭解決步驟與郊遊流程）
    {
      id: 'ex-ord-hum-01',
      type: 'order',
      subject: 'humanities',
      topic: '第4課 處理朋友紛爭四步驟',
      stars: 2,
      lang: 'zh-HK',
      q: '🧩 與朋友發生誤會時，請按人文課本教的「正確處理四步驟」點擊排列：',
      segments: ['冷靜控制情緒', '聆聽對方解釋', '從對方角度想想', '一起商量解決方法'],
      joiner: ' → ',
      hint: '最先一定要「冷靜控制情緒」，然後「聆聽解釋」→「換位思考」→「商量解決方法」！'
    },
    {
      id: 'ex-ord-hum-02',
      type: 'order',
      subject: 'humanities',
      topic: '第6課 郊野公園遠足先後步驟',
      stars: 1,
      lang: 'zh-HK',
      q: '🧩 請按去郊野公園郊遊「出發前 → 途中 → 回家前」的正確做法順序排列：',
      segments: ['留意天氣並計劃行程', '穿淺色長袖衫褲出發', '善用標距柱辨認位置', '帶走自己所有垃圾'],
      joiner: ' → ',
      hint: '出發前先看天氣計劃 → 穿防蚊防曬衣著出發 → 行山途中看標距柱 → 離開前自己垃圾自己帶走！'
    },

    // 🔬 科學（2 題 — 根莖葉輸水路徑與四季變化）
    {
      id: 'ex-ord-sci-01',
      type: 'order',
      subject: 'science',
      topic: '活動冊2.3 植物吸水輸送次序',
      stars: 1,
      lang: 'zh-HK',
      q: '🧩 在蔥浸色素實驗中，請按帶色素的水在植物體內移動的「先後路徑」排列：',
      segments: ['杯中色素水', '由根部吸收', '經莖部向上輸送', '到達葉子染上顏色'],
      joiner: ' → ',
      hint: '科學重點：水分由「根」吸收，再通過「莖」輸送到「葉子」！'
    },
    {
      id: 'ex-ord-sci-02',
      type: 'order',
      subject: 'science',
      topic: '第3課 楓香樹春夏秋冬排序',
      stars: 2,
      lang: 'zh-HK',
      q: '🧩 請按「春 → 夏 → 秋 → 冬」四季順序，點擊排列香港楓香樹的變化：',
      segments: ['春天長出嫩綠新葉', '夏天枝葉茂盛翠綠', '秋天樹葉變成紅橙色', '冬天樹葉枯萎掉落'],
      joiner: ' → ',
      hint: '春（嫩綠新葉）→ 夏（翠綠茂盛）→ 秋（大棠紅葉）→ 冬（枯葉掉落）！'
    }
  ];

  // Shuffle A/B/C/D options per session so kids read carefully instead of memorizing option letters
  const SHUFFLED_EXAM_QUESTIONS = EXAM_QUESTIONS.map((item) => {
    const correctText = item.options[item.answer];
    const shuffled = shuffleArr(item.options);
    const clue = item.clue || EXAM_CLUE_BY_ID[item.id] || null;
    return Object.assign({}, item, {
      clue,
      options: shuffled,
      answer: shuffled.indexOf(correctText)
    });
  }).concat(EXAM_ORDER_QUESTIONS);

  window.P2_EXAM_PACK = {
    id: 'jan2027_kwmwps_p2_t1',
    title: '📝 1月考試特訓',
    shortTitle: '1月考試特訓（五科）',
    examDates: '7/1 – 12/1',
    subjects: ['chinese', 'english', 'math', 'humanities', 'science'],
    passages: EXAM_PASSAGES,
    questions: SHUFFLED_EXAM_QUESTIONS,
    generate(subject, desiredStar) {
      if (subject === 'math') return generateExamMath(desiredStar);
      return null;
    }
  };
})();
