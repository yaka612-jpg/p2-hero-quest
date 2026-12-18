/**
 * 香港小學六年級（小六呈分試 SSPA）專屬題庫（共 300 題：中、英、數、常各 75 題）
 * 難度分層：每科 1–25 為 1★（基礎固本）、26–50 為 2★（呈分實戰）、51–75 為 3★（Band 1 挑戰）
 * 每題附帶「📘 呈分拆題秘笈」(hint) 解析常犯陷阱及公式步驟
 */
window.P6_QUESTIONS = [
  // ==================== 中文（75 題）====================
  {
    id: 'p6-chi-01',
    subject: 'chinese',
    topic: '成語褒貶辨析',
    lang: 'zh-HK',
    q: '以下哪一句把「處心積慮」用錯了感情色彩（貶義誤作褒義）？',
    options: [
      '那個詐騙集團處心積慮設下陷阱，市民必須提高警覺。',
      '班長為了令聖誕聯歡會成功舉行，真是處心積慮地籌備。',
      '敵軍處心積慮想突襲我方營地，幸好將軍早已察覺。',
      '反派角色處心積慮要破壞城市供電系統。'
    ],
    answer: 1,
    hint: '呈分陷阱：「處心積慮」指千方百計謀算壞事，屬貶義詞；籌備好事應用「費盡心思」或「嘔心瀝血」。'
  },
  {
    id: 'p6-chi-02',
    subject: 'chinese',
    topic: '成語運用',
    lang: 'zh-HK',
    q: '「小傑和志明一個擅長繪畫，一個精於寫作，兩人合作製作壁報真是＿＿＿。」橫線最適合填上哪個成語？',
    options: ['畫蛇添足', '南轅北轍', '相得益彰', '濫竽充數'],
    answer: 2,
    hint: '「相得益彰」指雙方互相配合與補充，使優點更加顯著；畫蛇添足指多此一舉。'
  },
  {
    id: 'p6-chi-03',
    subject: 'chinese',
    topic: '成語含義',
    lang: 'zh-HK',
    q: '「他沒有真才實學，卻混在樂隊裡假裝吹奏。」這正適合用哪個成語形容？',
    options: ['濫竽充數', '對牛彈琴', '掩耳盜鈴', '守株待兔'],
    answer: 0,
    hint: '「濫竽充數」出自《韓非子》，比喻沒有真本領的人混在行家裡面充數。'
  },
  {
    id: 'p6-chi-04',
    subject: 'chinese',
    topic: '成語辨析',
    lang: 'zh-HK',
    q: '「他明明想去圖書館溫習，卻搭反方向的地鐵去遊樂場，行動和目標完全相反，真是＿＿＿。」',
    options: ['刻舟求劍', '胸有成竹', '井底之蛙', '南轅北轍'],
    answer: 3,
    hint: '「南轅北轍」比喻心想往南而車卻往北走，即行動與目的完全背道而馳。'
  },
  {
    id: 'p6-chi-05',
    subject: 'chinese',
    topic: '關聯詞（轉折）',
    lang: 'zh-HK',
    q: '「（　　）呈分試的題目頗有挑戰性，我們（　　）只要冷靜審題就能發揮水準。」括號內應填什麼？',
    options: ['儘管……還是……', '與其……不如……', '寧可……也不……', '除非……否則……'],
    answer: 0,
    hint: '前半承認困難的事實，後半強調不改變正面態度，要用讓步轉折關聯詞「儘管……還是……」。'
  },
  {
    id: 'p6-chi-06',
    subject: 'chinese',
    topic: '關聯詞（選擇取捨）',
    lang: 'zh-HK',
    q: '「（　　）臨急抱佛腳熬夜溫習，（　　）每天安排半小時有系統地重溫。」括號內最合適的一組詞是：',
    options: ['因為……所以……', '與其……不如……', '雖然……但是……', '既然……就……'],
    answer: 1,
    hint: '比較兩件事後捨棄前者、選擇更佳的後者，標準配搭是「與其……不如……」。'
  },
  {
    id: 'p6-chi-07',
    subject: 'chinese',
    topic: '修辭手法（明暗喻）',
    lang: 'zh-HK',
    q: '「失敗是通往成功的墊腳石。」這句運用了哪一種修辭手法？',
    options: ['明喻', '誇張', '暗喻', '擬人'],
    answer: 2,
    hint: '句中用「是」把本體「失敗」直接比作喻體「墊腳石」，屬於比喻中的「暗喻（隱喻）」。'
  },
  {
    id: 'p6-chi-08',
    subject: 'chinese',
    topic: '修辭手法（設問與反問）',
    lang: 'zh-HK',
    q: '「甚麼是最好的學習方法？答案就是專心致志和持之以恆。」這句運用了哪種修辭？',
    options: ['反問', '借代', '排比', '設問'],
    answer: 3,
    hint: '自問自答以引起讀者注意和思考，叫做「設問」；「反問」則是問而不答、答案已在問句中。'
  },
  {
    id: 'p6-chi-09',
    subject: 'chinese',
    topic: '修辭手法（對偶）',
    lang: 'zh-HK',
    q: '以下哪一句名言屬於結構相同、字數相等的「對偶」句？',
    options: [
      '海內存知己，天涯若比鄰。',
      '時間就像流水一樣一去不復返。',
      '難道這點小困難就能把我們嚇倒嗎？',
      '春天來了，花兒對著我們笑。'
    ],
    answer: 0,
    hint: '「海內／天涯」（地點對地點）、「存知己／若比鄰」（動賓對動賓），字數與詞性對稱，是標準對偶。'
  },
  {
    id: 'p6-chi-10',
    subject: 'chinese',
    topic: '病句修改（重複累贅）',
    lang: 'zh-HK',
    q: '找出以下句子語病的原因：「我估計明天大概一定會放晴。」',
    options: ['主語殘缺', '前後矛盾兼詞語累贅', '關聯詞誤用', '詞序顛倒'],
    answer: 1,
    hint: '「大概」（不確定）與「一定」（完全肯定）語意矛盾，應刪去其中一個。'
  },
  {
    id: 'p6-chi-11',
    subject: 'chinese',
    topic: '病句修改（主語殘缺）',
    lang: 'zh-HK',
    q: '以下哪一句修改「通過這次義工服務，使我學會關懷長者。」最通順正確？',
    options: [
      '使我學會關懷長者，通過這次義工服務。',
      '通過這次義工服務，因此使我學會關懷長者。',
      '通過這次義工服務，我學會了關懷長者。（或刪去「通過」）',
      '通過了這次義工服務，致使我學會關懷長者。'
    ],
    answer: 2,
    hint: '呈分常考「通過……使……」雙介詞吞沒主語的錯誤！只要刪去「通過」或刪去「使」字即可還原主語。'
  },
  {
    id: 'p6-chi-12',
    subject: 'chinese',
    topic: '詞性辨析',
    lang: 'zh-HK',
    q: '在「我希望考入理想中學」與「他對未來充滿希望」兩句中，「希望」的詞性分別是什麼？',
    options: ['名詞 / 動詞', '形容詞 / 副詞', '副詞 / 名詞', '動詞 / 名詞'],
    answer: 3,
    hint: '「我希望……」放在主語後作謂語動作是動詞；「充滿希望」作「充滿」的賓語事物是名詞。'
  },
  {
    id: 'p6-chi-13',
    subject: 'chinese',
    topic: '近義詞精細辨析',
    lang: 'zh-HK',
    q: '「警方正＿＿＿調查這宗案件的來龍去脈。」橫線最適合填上哪個詞語？',
    options: ['深入', '深刻', '深厚', '深沉'],
    answer: 0,
    hint: '「深入調查」配搭動作程度；「深刻」多配印象／反思；「深厚」配友誼／基礎；「深沉」配夜色／語氣。'
  },
  {
    id: 'p6-chi-14',
    subject: 'chinese',
    topic: '近義詞精細辨析',
    lang: 'zh-HK',
    q: '「這套電影的結局令人印象十分＿＿＿。」橫線最應填上哪個詞語？',
    options: ['深入', '深刻', '深遠', '深切'],
    answer: 1,
    hint: '「印象深刻」是固定配搭；「影響深遠」、「慰問深切」、「研究深入」各有不同搭配對象。'
  },
  {
    id: 'p6-chi-15',
    subject: 'chinese',
    topic: '書信格式與敬辭',
    lang: 'zh-HK',
    q: '小六學生寫信給班主任陳老師時，正文的祝頌語（問候語）最恰當是哪一項？',
    options: ['敬祝　大安', '祝　學業進步', '敬祝　教安', '順問　近好'],
    answer: 2,
    hint: '寫信給老師應用專屬敬語「敬祝 教安／誨安」；「學業進步」用於同學或晚輩，「近好」用於平輩朋友。'
  },
  {
    id: 'p6-chi-16',
    subject: 'chinese',
    topic: '標點符號（分號）',
    lang: 'zh-HK',
    q: '下列哪一句最適合使用「分號（；）」？',
    options: [
      '我喜歡打籃球；也喜歡食雪糕和睇漫畫。',
      '既然天色已晚；我們還是早點回家吧！',
      '媽媽問我；明天幾點出門參加比賽？',
      '太陽給予萬物光明與溫暖；雨水滋潤乾涸的大地與草木。'
    ],
    answer: 3,
    hint: '分號用於分隔並列的分句，尤其當分句本身已構成平行對比或內部含逗號／頓號時。'
  },
  {
    id: 'p6-chi-17',
    subject: 'chinese',
    topic: '標點符號（書名號與引號）',
    lang: 'zh-HK',
    q: '「今天老師介紹我們閱讀《西遊記》，並討論孫悟空三打白骨精的情節。」此句標點完全正確嗎？',
    options: [
      '完全正確，書名用《》，篇名或章回情節直接敘述即可',
      '錯誤，《西遊記》應該改用「」',
      '錯誤，逗號應放在《》裡面',
      '錯誤，句尾應改用問號'
    ],
    answer: 0,
    hint: '書籍、報刊、電影、歌曲名稱使用書名號《》；內裡無誤。'
  },
  {
    id: 'p6-chi-18',
    subject: 'chinese',
    topic: '多音多義字',
    lang: 'zh-HK',
    q: '在「處變不驚」和「大廳角落處處整潔」中，「處」在「處變不驚」的意思是什麼？',
    options: ['地方、處所', '置身、面對（粵音 cyu2）', '懲罰', '計算數量'],
    answer: 1,
    hint: '「處變不驚」中「處」作動詞，解作面對、置身於（cyu2）；作「地方」時讀 cyu3，如「各處」。'
  },
  {
    id: 'p6-chi-19',
    subject: 'chinese',
    topic: '複句邏輯分析',
    lang: 'zh-HK',
    q: '「只要我們團結一致，就沒有克服不了的難關。」這是哪一種關係的複句？',
    options: ['因果複句', '轉折複句', '條件複句（充分條件）', '遞進複句'],
    answer: 2,
    hint: '「只要……就……」表示只要具備前一個條件，就會產生後面的結果，屬於條件複句。'
  },
  {
    id: 'p6-chi-20',
    subject: 'chinese',
    topic: '俗語與諺語理解',
    lang: 'zh-HK',
    q: '「路遙知馬力，日久見人心」主要是說明什麼道理？',
    options: [
      '賽馬必須跑得越遠越好看',
      '太陽每天升起都能看清道路',
      '買馬一定要測試牠的速度',
      '經過長時間相處與考驗，才能真正看清一個人的品格'
    ],
    answer: 3,
    hint: '比喻時間的考驗就像長途跋涉一樣，唯有時間才能見證人的真心與品質。'
  },
  {
    id: 'p6-chi-21',
    subject: 'chinese',
    topic: '關聯詞（條件限定）',
    lang: 'zh-HK',
    q: '「（　　）完成所有功課並檢查清楚，（　　）不可以提早打開遊戲機。」括號內應填哪一組詞？',
    options: ['除非……否則……', '因為……所以……', '不但……而且……', '與其……不如……'],
    answer: 0,
    hint: '「除非 A，否則不 B」代表 A 是唯一必備條件，欠缺 A 就不能發生 B。'
  },
  {
    id: 'p6-chi-22',
    subject: 'chinese',
    topic: '句子緊湊與擴寫',
    lang: 'zh-HK',
    q: '把「少年克服了困難。」擴寫得最生動具體而不失主幹的是哪一句？',
    options: [
      '困難克服了少年。',
      '那位意志堅定的少年，憑著不屈不撓的精神，終於克服了眼前的重重困難。',
      '少年在公園跑來跑去。',
      '少年忘記了他的困難。'
    ],
    answer: 1,
    hint: '擴寫要在保留「少年（主）克服（謂）困難（賓）」主幹的前提下，加入恰當的修飾定語與狀語。'
  },
  {
    id: 'p6-chi-23',
    subject: 'chinese',
    topic: '疊詞描寫效果',
    lang: 'zh-HK',
    q: '「雨點＿＿＿地敲打著課室的玻璃窗，令人聽得出了神。」橫線最適合填上哪個擬聲疊詞？',
    options: ['氣喘吁吁', '欣欣向榮', '滴滴答答', '鬱鬱蔥蔥'],
    answer: 2,
    hint: '「滴滴答答」準確摹寫雨點不斷敲打玻璃的聲音；其餘三個都不是擬聲詞。'
  },
  {
    id: 'p6-chi-24',
    subject: 'chinese',
    topic: '啟事格式',
    lang: 'zh-HK',
    q: '學校遺失物品處張貼了一則「失物認領啟事」，最後必須具備哪項資料方便同學認領？',
    options: [
      '全校學生的測驗分數',
      '一篇完整的記敘文',
      '失主的家裡住址',
      '認領地點、時間及發啟事單位／日期'
    ],
    answer: 3,
    hint: '啟事屬於實用文，必須寫明標題、失物特徵、聯絡或領取方法，以及署名與日期。'
  },
  {
    id: 'p6-chi-25',
    subject: 'chinese',
    topic: '句式轉換（把字句與被字句）',
    lang: 'zh-HK',
    q: '把「突如其來的狂風吹倒了大樹。」改寫為「被字句」，最通順的是哪一句？',
    options: [
      '大樹被突如其來的狂風吹倒了。',
      '大樹把突如其來的狂風吹倒了。',
      '狂風被大樹突然吹倒了。',
      '大樹終於把狂風給吹倒了。'
    ],
    answer: 0,
    hint: '改被字句時，「受事者（大樹）」放在「被」前，「施事者（突如其來的狂風）」放在「被」後。'
  },
  {
    id: 'p6-chi-26',
    subject: 'chinese',
    topic: '文言基礎實詞（走）',
    lang: 'zh-HK',
    q: '古文名句「兔走觸株，折頸而死」中，「走」在文言文中的意思是什麼？',
    options: ['慢慢散步', '奔跑、疾走', '離開', '跳高'],
    answer: 1,
    hint: '文言文重要考點：古時「走」是指「跑」（奔跑），「行」才是慢慢走路！'
  },
  {
    id: 'p6-chi-27',
    subject: 'chinese',
    topic: '文言基礎實詞（嘗）',
    lang: 'zh-HK',
    q: '古文「王戎七歲，嘗與諸小兒遊」中，「嘗」字解作什麼？',
    options: ['品嚐食物', '常常', '曾經', '嘗試失敗'],
    answer: 2,
    hint: '記住高小常見文言實詞：「嘗」解作「曾經」，「諸」解作「眾、許多」。'
  },
  {
    id: 'p6-chi-28',
    subject: 'chinese',
    topic: '文言基礎實詞（去）',
    lang: 'zh-HK',
    q: '文言句子「狼亦黠矣，而頃刻兩斃……乃去」或「太丘捨去」中，「去」字最常解作什麼？',
    options: ['前往某處', '來臨', '遺失', '離開'],
    answer: 3,
    hint: '「去」在古文中通常解作「離開」（與現代漢語「前往」不同，例如「去國懷鄉」即離開國家）。'
  },
  {
    id: 'p6-chi-29',
    subject: 'chinese',
    topic: '修辭辨析（借代）',
    lang: 'zh-HK',
    q: '「一群白衣天使在風暴期間緊守崗位，照顧每一位病人。」句中「白衣天使」用了哪種修辭？',
    options: ['借代', '誇張', '反問', '對偶'],
    answer: 0,
    hint: '不直接寫「醫護人員」，而用特徵相關的「白衣天使」直接替代，屬「借代」法。'
  },
  {
    id: 'p6-chi-30',
    subject: 'chinese',
    topic: '修辭辨析（借喻 vs 明喻）',
    lang: 'zh-HK',
    q: '以下哪一句屬於沒有出現本體和喻詞、直接把喻體當本體寫的「借喻」？',
    options: [
      '她的笑容像朝陽一樣燦爛。',
      '兩兄弟爭執過後，心頭那塊堅冰終於漸漸融化了。',
      '母愛是一把傘，為我們遮風擋雨。',
      '他緊張得心裡像揣著一隻小兔子。'
    ],
    answer: 1,
    hint: '用「堅冰」直接借喻「隔閡／芥蒂」，句中完全沒寫出「隔閡」或「像／是」，這就是「借喻」；B 與 D 分別有「像」（明喻）和「是」（暗喻）。'
  },
  {
    id: 'p6-chi-31',
    subject: 'chinese',
    topic: '病句修改（雙重否定陷阱）',
    lang: 'zh-HK',
    q: '老師在告示寫「大家切忌不要在走廊追逐」有什麼語病？應該怎樣改？',
    options: [
      '沒有語病，語氣特別強調',
      '「追逐」用錯詞性',
      '否定詞疊用令意思相反，應刪去「切忌」或刪去「不要」',
      '缺了感嘆號'
    ],
    answer: 2,
    hint: '「切忌」（千萬不要）＋「不要」（否定）變成負負得正！常見病句陷阱還包括「防止不發生」、「避免不受傷」。'
  },
  {
    id: 'p6-chi-32',
    subject: 'chinese',
    topic: '病句修改（搭配不當）',
    lang: 'zh-HK',
    q: '下列哪一句沒有出現「詞語搭配不當」的語病？',
    options: [
      '我們要發揚同學之間互助的習慣。',
      '校方極力改善圖書館的閱讀人數。',
      '他一邊聽著精彩的演講，一邊欣賞美妙的歌聲。',
      '全體隊員發揚了團結拼搏的精神，終於奪得冠軍。'
    ],
    answer: 3,
    hint: '「發揚……精神」正確；「習慣」應配「培養／養成」，「人數」應配「增加」。'
  },
  {
    id: 'p6-chi-33',
    subject: 'chinese',
    topic: '關聯詞（遞進轉折）',
    lang: 'zh-HK',
    q: '「遭遇挫折後，他（　　）沒有灰心，（　　）更加勤力分析自己的弱點。」括號應填什麼？',
    options: ['不但……反而……', '雖然……但是……', '既然……就……', '哪怕……都……'],
    answer: 0,
    hint: '「不但不／沒有……反而……」表示事情朝著與常理或負面相反的方向更進一步（反襯遞進）。'
  },
  {
    id: 'p6-chi-34',
    subject: 'chinese',
    topic: '演講辭特點',
    lang: 'zh-HK',
    q: '小六畢業生代表在台上發表謝師演講辭，開頭稱呼聽眾的正確順序通常是：',
    options: [
      '各位小妹妹、家長、校長、老師',
      '各位尊敬的校長、老師、家長和親愛的同學（由尊到親）',
      '我自己和全班同學',
      '先讀日期和自己簽名'
    ],
    answer: 1,
    hint: '演講辭稱呼慣例按「由尊及卑／由賓及主」排列：校長、各位老師、各位家長、同學們。'
  },
  {
    id: 'p6-chi-35',
    subject: 'chinese',
    topic: '成語字形錯別字',
    lang: 'zh-HK',
    q: '以下哪一組四字成語「全部寫法正確」，沒有任何錯別字？',
    options: [
      '迫不及待 / 再接再勵 / 默守成規',
      '一鼓作氣 / 走頭無路 / 川流不息',
      '按部就班 / 實事求是 / 專心致志',
      '名列前矛 / 義不容辭 / 水落石出'
    ],
    answer: 2,
    hint: '呈分必考錯字大檢閱：再接再「厲」（非勵）、「墨」守成規、走「投」無路、名列前「茅」（非矛）。只有 C 全對！'
  },
  {
    id: 'p6-chi-36',
    subject: 'chinese',
    topic: '成語字形錯別字',
    lang: 'zh-HK',
    q: '選出包含錯別字的一項成語並指出正確寫法：',
    options: [
      '不屈不撓（正確）',
      '一絲不苟（正確）',
      '循序漸進（正確）',
      '自暴自棄（「暴」應改為「爆」）'
    ],
    answer: 3,
    hint: '請留意選項 D：其實「自暴自棄」本身已經是正確寫法（暴：糟蹋、損害自己），說它「應改為爆」正是錯誤判斷！'
  },
  {
    id: 'p6-chi-37',
    subject: 'chinese',
    topic: '段意歸納與閱讀推論',
    lang: 'zh-HK',
    q: '短文：「香港雖是彈丸之地，高樓林立，但只需二十分鐘車程就能走進蒼翠郊野公園，享受鳥語花香。」這段話的主旨是：',
    options: [
      '讚賞香港都市繁華與自然郊野近在咫尺的獨特魅力',
      '批評香港住宅大廈興建得太多太密',
      '建議學生每天乘坐二十分鐘巴士上學',
      '介紹香港各種鳥類和花朵的名稱'
    ],
    answer: 0,
    hint: '抓緊「雖……但……」重心在「但」字之後：都市與綠野並存、交通便捷的特色。'
  },
  {
    id: 'p6-chi-38',
    subject: 'chinese',
    topic: '文言虛詞（之）',
    lang: 'zh-HK',
    q: '在古文「學而時習之」與「送孟浩然之廣陵」兩句中，「之」字的用法分別是什麼？',
    options: [
      '兩句都是「的」',
      '前者作代詞指代所學知識；後者作動詞「前往」',
      '前者作「前往」；後者作「的」',
      '兩句都無意義'
    ],
    answer: 1,
    hint: '高小必學「之」三義：①代詞（時習之）；②結構助詞「的」（驚弓之鳥）；③動詞「到／往」（之廣陵）。'
  },
  {
    id: 'p6-chi-39',
    subject: 'chinese',
    topic: '古詩意境理解',
    lang: 'zh-HK',
    q: '王之渙《登鸛雀樓》：「欲窮千里目，更上一層樓。」常被引用來勉勵大家什麼？',
    options: [
      '搬家要住得越高越好',
      '眼睛近視就要佩戴望遠鏡',
      '想要獲得更大眼界或成就，必須不斷努力提升自己',
      '行樓梯比搭電梯更有助鍛煉身體'
    ],
    answer: 2,
    hint: '詩句藉登高望遠比喻不斷進取、精益求精就能看到更闊大的世界。'
  },
  {
    id: 'p6-chi-40',
    subject: 'chinese',
    topic: '句序與段落銜接',
    lang: 'zh-HK',
    q: '把四句排成通順段落：① 當中有成功也有挫折 ② 成長就像一場馬拉松 ③ 但只要堅持不放棄 ④ 終能跑出屬於自己的精彩',
    options: ['①②③④', '②④①③', '③①②④', '②①③④'],
    answer: 3,
    hint: '② 先提出總比喻「成長像馬拉松」，①「當中……」承接說明過程，③「但」轉折，④ 總結收尾。'
  },
  {
    id: 'p6-chi-41',
    subject: 'chinese',
    topic: '語氣與人稱轉換',
    lang: 'zh-HK',
    q: '把直接引述句「老師說：『明天我帶你們去科學館參觀。』」改為間接轉述句，正確的是：',
    options: [
      '老師說，明天他帶我們去科學館參觀。',
      '老師說，明天我帶你們去科學館參觀。',
      '老師說：「明天他帶我們去科學館參觀。」',
      '老師問我明天去不去科學館參觀。'
    ],
    answer: 0,
    hint: '直述轉間接三步驟：①冒號引號改逗號並去掉引號；②第一人稱「我」改為「他／她」；③「你們」改為「我們」。'
  },
  {
    id: 'p6-chi-42',
    subject: 'chinese',
    topic: '成語理解（買櫝還珠）',
    lang: 'zh-HK',
    q: '「小健為了漂亮的禮物盒而把裡面的精緻鋼筆送回店家，簡直就是買櫝還珠。」這成語批評什麼行為？',
    options: [
      '非常有禮貌地歸還別人的物品',
      '沒有眼光，捨本逐末，取次要而捨棄真正珍貴的東西',
      '做生意非常誠實不欺騙客人',
      '喜歡收藏古代木盒與珍珠'
    ],
    answer: 1,
    hint: '「櫝」是木盒，「珠」是寶珠；「買櫝還珠」比喻眼光淺薄、捨本逐末。'
  },
  {
    id: 'p6-chi-43',
    subject: 'chinese',
    topic: '標點符號（破折號與省略號）',
    lang: 'zh-HK',
    q: '「我今天買了許多文具：原子筆、間尺、塗改帶……」這句末尾的省略號作用是什麼？',
    options: [
      '表示說話斷斷續續',
      '表示解釋說明前面內容',
      '表示列舉的同類事物尚未說完',
      '表示聲音突然中斷'
    ],
    answer: 2,
    hint: '注意：省略號不能與「等／等等」同時連用！在列舉事物後代表列舉未盡。'
  },
  {
    id: 'p6-chi-44',
    subject: 'chinese',
    topic: '語文知識（褒義貶義中性）',
    lang: 'zh-HK',
    q: '下列哪一組詞語全部都是「褒義詞」？',
    options: [
      '頑固 / 陰險 / 懶惰',
      '後果 / 結果 / 舉動',
      '果斷 / 武斷 / 獨斷',
      '堅毅 / 謙遜 / 慷慨'
    ],
    answer: 3,
    hint: '「果斷」褒義而「武斷」貶義；「頑固」貶義；只有「堅毅、謙遜、慷慨」全帶讚美肯定之意。'
  },
  {
    id: 'p6-chi-45',
    subject: 'chinese',
    topic: '雙重否定轉肯定',
    lang: 'zh-HK',
    q: '把「沒有一位同學不敬佩黃老師的耐心教導。」改寫為一般肯定句而不改變原意：',
    options: [
      '每一位同學都敬佩黃老師的耐心教導。',
      '沒有一位同學敬佩黃老師的耐心教導。',
      '只有部分同學敬佩黃老師的耐心教導。',
      '黃老師不太喜歡教導同學。'
    ],
    answer: 0,
    hint: '「沒有……不……」＝「全部都……」，雙重否定表達比單純肯定句更強烈的語氣。'
  },
  {
    id: 'p6-chi-46',
    subject: 'chinese',
    topic: '詞語辨析（必須 vs 必需）',
    lang: 'zh-HK',
    q: '「地震救援隊＿＿＿爭分奪秒，並帶備食水等生活＿＿＿品。」兩個橫線依次應填上：',
    options: ['必需 / 必須', '必須 / 必需', '必定 / 必須', '必需 / 必需'],
    answer: 1,
    hint: '黃金辨析法則：「必須」是副詞＋動詞（必須做）；「必需」是動詞／形容詞＋名詞（必需品／日常所需）。'
  },
  {
    id: 'p6-chi-47',
    subject: 'chinese',
    topic: '詞語辨析（以致 vs 以至）',
    lang: 'zh-HK',
    q: '「他做數題時沒有寫上單位，＿＿＿白白失了兩分。」橫線最適合填上哪個詞？',
    options: ['以至', '甚至', '以致', '因此所以'],
    answer: 2,
    hint: '「以致」引出前面原因帶來的不良結果；「以至」多指時間、數量、範圍延伸（由小以至大）。'
  },
  {
    id: 'p6-chi-48',
    subject: 'chinese',
    topic: '句子主幹提取',
    lang: 'zh-HK',
    q: '縮寫句子「站在領獎台上的小隊員激動地舉起閃亮的金色獎盃。」，準確的主幹是：',
    options: [
      '領獎台舉起獎盃。',
      '站在上面舉起金色。',
      '閃亮的金色獎盃激動地。',
      '小隊員舉起獎盃。'
    ],
    answer: 3,
    hint: '縮句秘訣：刪去「的／地」前面的修飾語（「站在領獎台上的」「激動地」「閃亮的金色」），保留「誰＋做什麼＋對象」。'
  },
  {
    id: 'p6-chi-49',
    subject: 'chinese',
    topic: '修辭綜合判斷',
    lang: 'zh-HK',
    q: '「我們要珍惜每一分鐘，難道不應該趁青春努力奮鬥嗎？」這句主要運用了什麼修辭手法？',
    options: ['反問', '設問', '擬人', '雙關'],
    answer: 0,
    hint: '用否定疑問句「難道不……嗎？」加強語氣，答案不言而喻就是「應該」，是標準的「反問」。'
  },
  {
    id: 'p6-chi-50',
    subject: 'chinese',
    topic: '實用文（書信稱謂）',
    lang: 'zh-HK',
    q: '寫信給關係親切的外公，正文完結時寫「敬請　福安」，最後自己的署名應加上哪種自稱較有禮貌？',
    options: ['愚兄　某某拜上', '外孫　某某敬稟／敬上', '學長　某某上', '晚生　某某示'],
    answer: 1,
    hint: '晚輩給外祖父母寫信應依親屬輩份自稱「外孫／外孫女 敬稟」或「敬上」。'
  },
  {
    id: 'p6-chi-51',
    subject: 'chinese',
    topic: 'Band 1 成語陷阱（水洩不通 vs 絡繹不絕）',
    lang: 'zh-HK',
    q: '「旺角花墟在年宵期間人山人海，整條街道擠得＿＿＿。」這裡不能用「絡繹不絕」，應該用：',
    options: ['川流不息', '門可羅雀', '水洩不通', '井井有條'],
    answer: 2,
    hint: '「絡繹不絕／川流不息」形容人車「順利不斷流通」；「水洩不通」才是擠得完全走不動！'
  },
  {
    id: 'p6-chi-52',
    subject: 'chinese',
    topic: 'Band 1 病句精修（兩面對一面）',
    lang: 'zh-HK',
    q: '為什麼「能否在呈分試取得佳績，關鍵在於平日勤力溫習。」屬於語病？應如何修正？',
    options: [
      '「呈分試」用詞不雅',
      '「平日」與「佳績」沒有關聯',
      '這句語法完全無懈可擊',
      '「能否」（兩面）與後面單向肯定「勤力」（一面）不對應，應改為「在於平日是否勤力溫習」'
    ],
    answer: 3,
    hint: 'Band 1 必殺「兩面對一面」陷阱：前面出現「能否／是否／高低／成敗」，後面也必須相應有「是否／能否」！'
  },
  {
    id: 'p6-chi-53',
    subject: 'chinese',
    topic: 'Band 1 文言閱讀理解',
    lang: 'zh-HK',
    q: '寓言：「宋人有閔其苗之不長而揠之者，芒芒然歸，謂其人曰：『今日病矣！予助苗長矣！』」文中「今日病矣」的「病」是指：',
    options: [
      '非常疲倦、勞累不堪',
      '感冒發高燒',
      '禾苗生病了',
      '感到後悔內疚'
    ],
    answer: 0,
    hint: '在古文中「病」常解作「極度疲憊／困頓」（非單指生病）；拔苗整天當然精疲力盡！'
  },
  {
    id: 'p6-chi-54',
    subject: 'chinese',
    topic: 'Band 1 文言實詞（善 & 顧）',
    lang: 'zh-HK',
    q: '「弈秋，通國之善弈者也。」及「三顧茅廬」兩句中的「善」與「顧」分別解作：',
    options: [
      '善良 / 照顧',
      '擅長 / 拜訪探望',
      '喜歡 / 雇傭',
      '完善 / 回頭'
    ],
    answer: 1,
    hint: '「善弈」即擅長下棋；「三顧茅廬」中的「顧」是指登門拜訪。'
  },
  {
    id: 'p6-chi-55',
    subject: 'chinese',
    topic: 'Band 1 修辭辨析（誇張與排比）',
    lang: 'zh-HK',
    q: '「考場裡靜得連一根針掉在地上都聽得見，同學們的筆尖沙沙作響，有的伏案疾書，有的托腮思索，有的反覆驗算。」這段話結合了哪兩種修辭？',
    options: [
      '擬人＋借代',
      '反問＋對偶',
      '誇張＋排比',
      '設問＋頂真'
    ],
    answer: 2,
    hint: '「靜得連針掉地上都聽得見」是誇張；連用三個結構相同「有的……」分句是排比！'
  },
  {
    id: 'p6-chi-56',
    subject: 'chinese',
    topic: 'Band 1 關聯詞高階（寧可）',
    lang: 'zh-HK',
    q: '「文天祥（　　）犧牲生命，（　　）向敵人屈膝投降。」括號內最適合表達崇高氣節的關聯詞是：',
    options: ['雖然……但是……', '只有……才……', '即使……也……', '寧可……決不／也不……'],
    answer: 3,
    hint: '在兩個艱難選擇中寧願承受前者、堅決拒絕後者，要用「寧可……也不……」。'
  },
  {
    id: 'p6-chi-57',
    subject: 'chinese',
    topic: 'Band 1 詞義多解（打／發）',
    lang: 'zh-HK',
    q: '「這件毛衣打得真工整」中，「打」字的意思相當於：',
    options: ['編織', '敲擊', '購買', '舀取'],
    answer: 0,
    hint: '香港常見語境與漢語動詞多義：打毛衣＝編織毛衣；打水＝汲取；打電話＝撥打。'
  },
  {
    id: 'p6-chi-58',
    subject: 'chinese',
    topic: 'Band 1 病句精修（分類不當）',
    lang: 'zh-HK',
    q: '指出句子毛病：「超級市場貨架擺滿了蘋果、香蕉、西瓜和水果等貨物。」',
    options: [
      '欠缺感嘆號',
      '「蘋果、香蕉、西瓜」已包含於「水果」內，大小概念不能並列',
      '應該將「貨物」改為「食物」',
      '句子動詞應改為「放滿」'
    ],
    answer: 1,
    hint: '種屬概念並列屬於邏輯語病！把「和水果」刪去，改為「蘋果、香蕉、西瓜等水果」即正確。'
  },
  {
    id: 'p6-chi-59',
    subject: 'chinese',
    topic: 'Band 1 說明文方法識別',
    lang: 'zh-HK',
    q: '「港珠澳大橋全長五十五公里，相當於大約五條青馬大橋連接起來的長度。」這句同時運用了哪兩種說明方法？',
    options: [
      '舉例子、分類別',
      '下定義、打比方',
      '列數字、作比較',
      '引用、作假設'
    ],
    answer: 2,
    hint: '「五十五公里」是具體數字（列數字）；用香港人熟悉的「青馬大橋」對照長度（作比較）。'
  },
  {
    id: 'p6-chi-60',
    subject: 'chinese',
    topic: 'Band 1 詩詞情境配對',
    lang: 'zh-HK',
    q: '蘇軾《題西林壁》名句「不識廬山真面目，只緣身在此山中」指出看問題的什麼盲點？',
    options: [
      '廬山終年大霧令人無法看清山頂',
      '一定要去爬山才能明白人生',
      '只有畫家才能畫出廬山全貌',
      '當局者迷，處於局部之中往往看不清事物全貌，需跳出客觀審視'
    ],
    answer: 3,
    hint: '俗話「當局者迷，旁觀者清」正是此詩蘊含的哲理。'
  },
  {
    id: 'p6-chi-61',
    subject: 'chinese',
    topic: 'Band 1 成語辨析（望梅止渴 vs 畫餅充饑）',
    lang: 'zh-HK',
    q: '「如果不肯落實複習計劃，單靠幻想考入名校，無異於＿＿＿，毫無實際幫助。」',
    options: ['畫餅充饑', '精衛填海', '愚公移山', '臥薪嘗膽'],
    answer: 0,
    hint: '「畫餅充饑」比喻用空想安慰自己、不能解決實際困難；後三個都是讚頌毅力的褒義典故！'
  },
  {
    id: 'p6-chi-62',
    subject: 'chinese',
    topic: 'Band 1 詞性與構詞',
    lang: 'zh-HK',
    q: '以下哪一個雙字詞是由兩個意思「相反」的詞素組合而成的（反義合成詞）？',
    options: ['尋找', '買賣', '寒冷', '明亮'],
    answer: 1,
    hint: '「買」與「賣」相反，合起來變成交易或生意；「尋／找」、「寒／冷」、「明／亮」皆是近義合成詞。'
  },
  {
    id: 'p6-chi-63',
    subject: 'chinese',
    topic: 'Band 1 標點符號（破折號）',
    lang: 'zh-HK',
    q: '「香港有一項世界著名的公共交通工具——擁有過百年歷史的雙層電車。」句中破折號的作用是什麼？',
    options: [
      '表示話題突然轉折',
      '表示聲音延長',
      '引出對前面事物的解釋或補充說明',
      '表示時間跨越'
    ],
    answer: 2,
    hint: '破折號三大常見作用：補充說明、話題轉折、聲音延長；此處具體解釋「世界著名的公共交通工具」。'
  },
  {
    id: 'p6-chi-64',
    subject: 'chinese',
    topic: 'Band 1 語句重組（推論邏輯）',
    lang: 'zh-HK',
    q: '排序：① 因此，多閱讀有益課外書非常重要 ② 還能培養獨立思考與同理心 ③ 閱讀不但能擴闊視野 ④ 更能提升語文表達能力',
    options: ['③②①④', '①③④②', '③①④②', '③④②①'],
    answer: 3,
    hint: '③「不但……」起頭，④「更……」緊接遞進，②「還能……」補充好處，最後 ①「因此……」歸納結論。'
  },
  {
    id: 'p6-chi-65',
    subject: 'chinese',
    topic: 'Band 1 古文成語溯源',
    lang: 'zh-HK',
    q: '「葉公好龍」這個成語諷刺的是哪一種人？',
    options: [
      '表面上十分喜愛某事物，真正面對它時卻感到害怕或抗拒的人',
      '非常細心保護瀕危動物的人',
      '繪畫龍的技巧出神入化的大師',
      '不怕真龍威嚴的勇敢戰士'
    ],
    answer: 0,
    hint: '葉公在家裡畫滿龍，但真龍降臨時卻嚇得逃跑，比喻「口是心非、並非真正熱愛」。'
  },
  {
    id: 'p6-chi-66',
    subject: 'chinese',
    topic: 'Band 1 病句精修（詞序混亂）',
    lang: 'zh-HK',
    q: '「我們一定要繼承和發揚並學習先輩的優良傳統。」修改得最合邏輯的一項是：',
    options: [
      '我們一定要發揚、繼承並學習先輩的優良傳統。',
      '我們一定要學習、繼承並發揚先輩的優良傳統。',
      '先輩的優良傳統一定要發揚、學習並繼承。',
      '我們一定繼承學習和了先輩的優良傳統。'
    ],
    answer: 1,
    hint: '並列動詞必須符合先後認知邏輯：先「學習」認識，再「繼承」承傳，最後「發揚」光大！'
  },
  {
    id: 'p6-chi-67',
    subject: 'chinese',
    topic: 'Band 1 閱讀理解（寫作手法）',
    lang: 'zh-HK',
    q: '「起初我十分畏懼站上台演講，雙腿發抖；但經過老師指導和十次練習，當我開口第一句時，掌聲給了我無窮信心。」作者主要運用了什麼記敘結構？',
    options: [
      '開門見山直接讚頌自己的演講天分',
      '純粹倒敘回憶法',
      '先抑（恐懼）後揚（突破自信）的成長轉折',
      '插敘描寫風景'
    ],
    answer: 2,
    hint: '文章先壓低寫極度恐懼畏縮，再轉折寫出克服並獲得無窮信心，正是標準的「先抑後揚」成長結構。'
  },
  {
    id: 'p6-chi-68',
    subject: 'chinese',
    topic: 'Band 1 文化常識（歲寒三友）',
    lang: 'zh-HK',
    q: '中國傳統詩畫中常讚頌「歲寒三友」，象徵在逆境寒冬仍不屈不撓，指的是哪三種植物？',
    options: [
      '梅、蘭、菊',
      '蓮、竹、柳',
      '菊、荷、牡丹',
      '松、竹、梅'
    ],
    answer: 3,
    hint: '記清楚分辨：「歲寒三友」＝松、竹、梅；「花中四君子」＝梅、蘭、竹、菊！'
  },
  {
    id: 'p6-chi-69',
    subject: 'chinese',
    topic: 'Band 1 近義成語辨析',
    lang: 'zh-HK',
    q: '「同學們正就辯題＿＿＿，各抒己見。」與「她一開口便＿＿＿，足足講了一小時沒停過。」依次應填：',
    options: [
      '各執一詞 / 喋喋不休',
      '喋喋不休 / 各執一詞',
      '一言不發 / 侃侃而談',
      '鴉雀無聲 / 沉默寡言'
    ],
    answer: 0,
    hint: '各執一詞（或各抒己見）指雙方持有各自意見討論；喋喋不休（貶／微貶）指沒完沒了地說個不停。'
  },
  {
    id: 'p6-chi-70',
    subject: 'chinese',
    topic: 'Band 1 語氣詞與禮貌',
    lang: 'zh-HK',
    q: '邀請校長出席畢業聚餐並致辭時，以下哪句書信措辭最得體？',
    options: [
      '校長你那天記得一定要抽時間過來吃飯。',
      '素仰　校長關愛學生，謹誠邀閣下撥冗蒞臨指導，不勝榮幸。',
      '我們班開派對，請校長順便來玩一下。',
      '如果你不來的話，大家會很失望的。'
    ],
    answer: 1,
    hint: '邀請信敬語：「撥冗」（抽空）、「蒞臨」（光臨）、「不勝榮幸」最合香港正式邀請信格式。'
  },
  {
    id: 'p6-chi-71',
    subject: 'chinese',
    topic: 'Band 1 錯別字挑戰',
    lang: 'zh-HK',
    q: '句子：「在大家默契的配合下，這場匯演圓滿落幕，博得全場熱烈長聲。」找出需要改正的字：',
    options: [
      '「匯」改為「會」',
      '「博」改為「搏」',
      '「長聲」改為「掌聲」',
      '「落幕」改為「落木」'
    ],
    answer: 2,
    hint: '小心同音錯別字：「博得」（贏得，用「博」非「搏」）正確；「掌聲」被誤打成「長聲」！'
  },
  {
    id: 'p6-chi-72',
    subject: 'chinese',
    topic: 'Band 1 修辭辨析（頂真）',
    lang: 'zh-HK',
    q: '「歸來見天子，天子坐明堂。」這種上一句結尾詞語緊接作為下一句開頭的修辭手法叫什麼？',
    options: ['借代', '互文', '層遞', '頂真'],
    answer: 3,
    hint: '《木蘭辭》名句「……見天子，天子……」，首尾蟬聯相接的修辭手法叫做「頂真」。'
  },
  {
    id: 'p6-chi-73',
    subject: 'chinese',
    topic: 'Band 1 語法成分',
    lang: 'zh-HK',
    q: '「勤奮的小敏昨晚在燈下認真地溫習中文筆記。」句中畫底線部分「在燈下」屬於什麼成分？',
    options: ['地點狀語', '主語', '賓語', '補語'],
    answer: 0,
    hint: '位於動詞謂語（「溫習」）之前，交代動作時間、地點或方式的成分，皆稱為「狀語」。'
  },
  {
    id: 'p6-chi-74',
    subject: 'chinese',
    topic: 'Band 1 論說文三要素',
    lang: 'zh-HK',
    q: '高小呈分試常考實用及議論文知識：一篇完整的議論文必須包含哪「三要素」？',
    options: [
      '時間、地點、人物',
      '論點、論據、論證',
      '開端、高潮、結局',
      '比喻、擬人、排比'
    ],
    answer: 1,
    hint: '區分文體要素：記敘文看時間地點人物／起因經過結果；議論文三要素必定是「論點、論據、論證」。'
  },
  {
    id: 'p6-chi-75',
    subject: 'chinese',
    topic: 'Band 1 閱讀理解深度推論',
    lang: 'zh-HK',
    q: '短文：「竹子頭四年只長了三厘米，但從第五年起，每天能長高三十厘米，六週便突破十五米。其實頭四年它早已在地下延伸數百平方米的根系。」這故事最想說明：',
    options: [
      '種竹子要等五年才能賣出好價錢',
      '竹子的地面部分前四年完全停頓死亡',
      '成功的厚積薄發源於長期看不見的基礎積累',
      '肥料放越多竹子就會越快長高'
    ],
    answer: 2,
    hint: '這就是著名的「竹子定律」：基礎打得越深（如小五小六打好根基），關鍵時刻的爆發力就越驚人！'
  },

  // ==================== English（75 題）====================
  {
    id: 'p6-eng-01',
    subject: 'english',
    topic: 'Present Perfect vs Simple Past',
    lang: 'en-US',
    q: 'My elder sister ______ in Kowloon Tong since she entered Primary One.',
    options: ['lives', 'lived', 'has lived', 'is living'],
    answer: 2,
    hint: '呈分時間詞攻略：看到「since + 過去時間點／過去從句」，主句必須用現在完成式 (has/have + p.p.)！'
  },
  {
    id: 'p6-eng-02',
    subject: 'english',
    topic: 'Present Perfect vs Simple Past',
    lang: 'en-US',
    q: 'Mr. Wong ______ to the Science Museum with his son two days ago.',
    options: ['goes', 'went', 'has gone', 'has been'],
    answer: 1,
    hint: '看到明確過去時間「two days ago / yesterday / last week」，只可以用簡單過去式 (went)，不可用 Present Perfect！'
  },
  {
    id: 'p6-eng-03',
    subject: 'english',
    topic: 'Have Been To vs Have Gone To',
    lang: 'en-US',
    q: 'Jason is not at home right now. He ______ to Japan for a study tour.',
    options: ['has been', 'has gone', 'went to', 'was going'],
    answer: 1,
    hint: '「have gone to」＝去了某地（人未回來）；「have been to」＝去過某地（人已回來）。句中他不在家，所以用 has gone！'
  },
  {
    id: 'p6-eng-04',
    subject: 'english',
    topic: 'Past Continuous (While vs When)',
    lang: 'en-US',
    q: 'While Mum ______ dinner in the kitchen, the doorbell suddenly rang.',
    options: ['cooked', 'cooks', 'was cooking', 'has cooked'],
    answer: 2,
    hint: '「While」後接較長持續的背景動作（Past Continuous: was/were + -ing），突然發生的短動作（rang）用 Simple Past。'
  },
  {
    id: 'p6-eng-05',
    subject: 'english',
    topic: 'Conditional Sentences (Type 1)',
    lang: 'en-US',
    q: 'If it ______ heavily tomorrow morning, our school picnic will be cancelled.',
    options: ['rains', 'will rain', 'rained', 'is raining'],
    answer: 0,
    hint: '第一類條件句鐵則：「If 從句用現在式 (rains)，主句才用 will + 動詞原形」；千萬不要在 If 後面加 will！'
  },
  {
    id: 'p6-eng-06',
    subject: 'english',
    topic: 'Unless = If...Not',
    lang: 'en-US',
    q: 'You will miss the MTR train ______ you leave the flat right now.',
    options: ['if', 'unless', 'because', 'when'],
    answer: 1,
    hint: '「unless」＝「除非／如果不 (if...not)」。「除非你現在出門，否則你會趕不上港鐵。」'
  },
  {
    id: 'p6-eng-07',
    subject: 'english',
    topic: 'Passive Voice (Simple Present)',
    lang: 'en-US',
    q: 'Thousands of pineapple buns ______ in this traditional Hong Kong bakery every morning.',
    options: ['bake', 'baked', 'are baked', 'are baking'],
    answer: 2,
    hint: '主語「pineapple buns（菠蘿包）」是物件，不會自己烘焙，要用被動語態 (are + baked)！'
  },
  {
    id: 'p6-eng-08',
    subject: 'english',
    topic: 'Passive Voice (Simple Past)',
    lang: 'en-US',
    q: 'The Tsing Ma Bridge ______ in 1997 and has connected Lantau Island to the city ever since.',
    options: ['completed', 'is completed', 'was completed', 'completes'],
    answer: 2,
    hint: '青馬大橋在 1997 年「被建成」——過去時間 (1997) ＋ 被動語態 ＝ was completed。'
  },
  {
    id: 'p6-eng-09',
    subject: 'english',
    topic: 'Relative Pronouns (People)',
    lang: 'en-US',
    q: 'The volunteer ______ helped the elderly lady cross the road won a Good Citizen Award.',
    options: ['which', 'who', 'whose', 'whom'],
    answer: 1,
    hint: '先行詞「The volunteer」是人，而且空格後緊接動詞 helped 作主語，所以用 who（不可用 which）。'
  },
  {
    id: 'p6-eng-10',
    subject: 'english',
    topic: 'Relative Pronouns (Possession)',
    lang: 'en-US',
    q: 'I know a classmate ______ father works as an aerospace engineer.',
    options: ['who', 'which', 'whose', 'whom'],
    answer: 2,
    hint: '空格後面是名詞 father，表示「他的爸爸 (whose father)」，表達所屬關係要用 whose！'
  },
  {
    id: 'p6-eng-11',
    subject: 'english',
    topic: 'Relative Pronouns (Places)',
    lang: 'en-US',
    q: 'Sha Tin Central Library is the quiet place ______ I usually revise for my SSPA exams.',
    options: ['which', 'who', 'what', 'where'],
    answer: 3,
    hint: '先行詞是地點「place」，而後面句子「I revise there」主賓完整，表示「在那個地方」要用關係副詞 where！'
  },
  {
    id: 'p6-eng-12',
    subject: 'english',
    topic: 'Indefinite Pronouns Agreement',
    lang: 'en-US',
    q: 'Everybody in Class 6A ______ excited about the graduation camp next month.',
    options: ['is', 'are', 'were', 'have'],
    answer: 0,
    hint: '記住：everybody, everyone, someone, nobody, anyone 全體不定代詞永遠當「單數」，動詞配 is / has！'
  },
  {
    id: 'p6-eng-13',
    subject: 'english',
    topic: 'Adjectives (-ed vs -ing)',
    lang: 'en-US',
    q: 'The 3D space movie was so ______ that all the children watched quietly till the end.',
    options: ['excite', 'excited', 'exciting', 'excitedly'],
    answer: 2,
    hint: '-ing 形容詞表示「令人感到……」來修飾事物（exciting movie）；-ed 則用來描述人的內心感受（excited children）。'
  },
  {
    id: 'p6-eng-14',
    subject: 'english',
    topic: 'Correlative Conjunctions',
    lang: 'en-US',
    q: 'Neither Ken nor his brother ______ fond of durian because of its strong smell.',
    options: ['are', 'is', 'were', 'have'],
    answer: 1,
    hint: '「Neither A nor B / Either A or B」動詞單複數看就近原則（跟 B）：「his brother」是單數，所以用 is！'
  },
  {
    id: 'p6-eng-15',
    subject: 'english',
    topic: 'Too...To vs So...That',
    lang: 'en-US',
    q: 'The suitcase was ______ heavy for the little boy to lift onto the bus.',
    options: ['so', 'very', 'enough', 'too'],
    answer: 3,
    hint: '句型「too + adj. + (for sb.) + to V」表示「太……以致不能……」；「so...that」後面要跟完整句子。'
  },
  {
    id: 'p6-eng-16',
    subject: 'english',
    topic: 'Enough Position',
    lang: 'en-US',
    q: 'Is your jacket ______ to keep you warm on the chilly peak today?',
    options: ['warm enough', 'enough warm', 'too warm', 'so warm'],
    answer: 0,
    hint: '關鍵位置：enough 放在「形容詞／副詞之後」（warm enough / fast enough），但放在「名詞之前」（enough money）。'
  },
  {
    id: 'p6-eng-17',
    subject: 'english',
    topic: 'Already vs Yet',
    lang: 'en-US',
    q: 'Have the Primary 6 students handed in their secondary school application forms ______?',
    options: ['already', 'just', 'yet', 'ever'],
    answer: 2,
    hint: '在現在完成式的「疑問句」或「否定句」句尾，標準要填「yet」（已經／還未）。'
  },
  {
    id: 'p6-eng-18',
    subject: 'english',
    topic: 'Gerunds as Subject',
    lang: 'en-US',
    q: '______ at least eight glasses of water every day is good for our health.',
    options: ['Drink', 'Drinks', 'Drank', 'Drinking'],
    answer: 3,
    hint: '動詞放在句首作主語（這件事）時，必須改為動名詞 (-ing)，且視為單數（配 is）！'
  },
  {
    id: 'p6-eng-19',
    subject: 'english',
    topic: 'Causative Verbs (Make / Let)',
    lang: 'en-US',
    q: 'Our coach always makes us ______ warm-up exercises before swimming.',
    options: ['do', 'to do', 'doing', 'did'],
    answer: 0,
    hint: '使役動詞 make / let / help + 受詞後面要配「不帶 to 的原形動詞 (bare infinitive)」，即 make us do！'
  },
  {
    id: 'p6-eng-20',
    subject: 'english',
    topic: 'Comparative & Superlative',
    lang: 'en-US',
    q: 'Mount Tai Mo Shan is the ______ peak in Hong Kong, reaching 957 metres.',
    options: ['high', 'higher', 'highest', 'most high'],
    answer: 2,
    hint: '在香港所有山峰（三者或以上範圍「in Hong Kong」）作比較，且前面有「the」，要用最高級 highest！'
  },
  {
    id: 'p6-eng-21',
    subject: 'english',
    topic: 'Comparatives (Far -> Further)',
    lang: 'en-US',
    q: 'If you need ______ information about the robotics competition, please visit our website.',
    options: ['far', 'farther', 'further', 'farthest'],
    answer: 2,
    hint: '「further information / further details」固定用 further，表示「進一步的／更多的」（非實際距離）。'
  },
  {
    id: 'p6-eng-22',
    subject: 'english',
    topic: 'Reflexive Pronouns',
    lang: 'en-US',
    q: 'Be careful with that sharp pair of scissors, boys, or you will hurt ______.',
    options: ['yourself', 'yourselves', 'themselves', 'ourselves'],
    answer: 1,
    hint: '看稱呼語是複數「boys（男孩子們）」，所以「傷到你們自己」必須用複數反身代詞 yourselves！'
  },
  {
    id: 'p6-eng-23',
    subject: 'english',
    topic: 'Countable vs Uncountable Nouns',
    lang: 'en-US',
    q: 'Mr. Chan gave me ______ useful advice on how to prepare for my secondary school interview.',
    options: ['an', 'a few', 'many', 'a piece of'],
    answer: 3,
    hint: '呈分陷阱詞：advice, furniture, luggage, information, news 全是「不可數名詞」，不能加 s 或配 a/many，要用 a piece of！'
  },
  {
    id: 'p6-eng-24',
    subject: 'english',
    topic: 'Few / A Few / Little / A Little',
    lang: 'en-US',
    q: 'Hurry up! There is very ______ time left before the exam hall doors close.',
    options: ['few', 'a few', 'little', 'many'],
    answer: 2,
    hint: '「time（時間）」不可數，而且「Hurry up」表示時間極少不夠用（否定感），所以用 little！'
  },
  {
    id: 'p6-eng-25',
    subject: 'english',
    topic: 'Prepositions of Time (Since vs For)',
    lang: 'en-US',
    q: 'Dr. Lee has worked at Queen Mary Hospital ______ more than fifteen years.',
    options: ['since', 'for', 'during', 'until'],
    answer: 1,
    hint: '「more than fifteen years」是一段時間長度，配 for；如果是「2011」時間起點才配 since！'
  },
  {
    id: 'p6-eng-26',
    subject: 'english',
    topic: 'Conditional Sentences (Type 2)',
    lang: 'en-US',
    q: 'If I ______ a bird, I would fly across Victoria Harbour every morning.',
    options: ['am', 'was', 'were', 'will be'],
    answer: 2,
    hint: '第二類條件句（與現在事實相反的虛擬假設）：If I were you / If I were a bird，be 動詞標準用 were！'
  },
  {
    id: 'p6-eng-27',
    subject: 'english',
    topic: 'Conditional Sentences (Type 2)',
    lang: 'en-US',
    q: 'What ______ you do if you found a wallet full of banknotes on the bus?',
    options: ['will', 'would', 'shall', 'did'],
    answer: 1,
    hint: 'If 從句用了過去式 found（假設情況），主句必須用 would + 原形動詞！'
  },
  {
    id: 'p6-eng-28',
    subject: 'english',
    topic: 'Question Tags (Tricky Negative Words)',
    lang: 'en-US',
    q: 'Emily seldom eats junk food, ______?',
    options: ['doesn\'t she', 'does she', 'isn\'t she', 'is she'],
    answer: 1,
    hint: '呈分超常考：「seldom, rarely, never, hardly, little, few」本身帶有否定意義，所以附加問句必須用肯定（does she）！'
  },
  {
    id: 'p6-eng-29',
    subject: 'english',
    topic: 'Question Tags (Let\'s vs Imperatives)',
    lang: 'en-US',
    q: 'Let\'s form a study group for the upcoming SSPA mock test, ______?',
    options: ['will we', 'shall we', 'do we', 'aren\'t we'],
    answer: 1,
    hint: '特別句型必背：Let\'s... ➔ shall we?；而 Let us... / Open the door... ➔ will you?'
  },
  {
    id: 'p6-eng-30',
    subject: 'english',
    topic: 'Question Tags (There is / has)',
    lang: 'en-US',
    q: 'There hasn\'t been much rain this autumn, ______?',
    options: ['is there', 'hasn\'t it', 'has there', 'is it'],
    answer: 2,
    hint: '前面是「There hasn\'t」，疑問附加詞主語保留「there」，否定轉肯定，得出 has there?'
  },
  {
    id: 'p6-eng-31',
    subject: 'english',
    topic: 'Gerunds After Special Phrases',
    lang: 'en-US',
    q: 'We are really looking forward to ______ you at the Science Fair next Friday.',
    options: ['see', 'seeing', 'saw', 'be seen'],
    answer: 1,
    hint: '超級大陷阱：look forward to 中的「to」是介詞而非不定詞！後面必須加動名詞 V-ing（seeing）！'
  },
  {
    id: 'p6-eng-32',
    subject: 'english',
    topic: 'Used To vs Be Used To',
    lang: 'en-US',
    q: 'My grandpa is used to ______ up early at 6 a.m. to practise Tai Chi in the park.',
    options: ['wake', 'woke', 'waking', 'wakes'],
    answer: 2,
    hint: '分辨兩個易混句式：used to + V原形（過去常常）；be/get used to + V-ing（現在習慣於……）！'
  },
  {
    id: 'p6-eng-33',
    subject: 'english',
    topic: 'Connectives (Although vs Despite)',
    lang: 'en-US',
    q: '______ the heavy rainstorm, the firefighters arrived at the scene within five minutes.',
    options: ['Although', 'Even though', 'Despite', 'However'],
    answer: 2,
    hint: '空格後面只是名詞短語「the heavy rainstorm」（沒有動詞），所以只能用介詞 Despite / In spite of；Although 後必須跟完整子句！'
  },
  {
    id: 'p6-eng-34',
    subject: 'english',
    topic: 'Connectives (No Double Conjunction)',
    lang: 'en-US',
    q: 'Although Tim practiced very hard, ______ he still felt a bit nervous before the piano exam.',
    options: ['but', 'so', 'yet so', '(leave blank / nothing)'],
    answer: 3,
    hint: '香港學生極易錯（受中文「雖然……但是……」影響）：英文裡 Although 與 but 絕對不能在同一個句子同時出現！'
  },
  {
    id: 'p6-eng-35',
    subject: 'english',
    topic: 'Because vs Because Of',
    lang: 'en-US',
    q: 'The Dragon Boat Race was postponed ______ the Signal No. 8 typhoon.',
    options: ['because', 'since', 'because of', 'for'],
    answer: 2,
    hint: '「the Signal No. 8 typhoon」是名詞短語而不是句子，要用介詞短語 because of / due to！'
  },
  {
    id: 'p6-eng-36',
    subject: 'english',
    topic: 'Purpose (So That vs In Order To)',
    lang: 'en-US',
    q: 'Amy took careful notes during lessons ______ she could revise efficiently at home.',
    options: ['in order to', 'so that', 'because of', 'despite'],
    answer: 1,
    hint: '「in order to + 原形動詞」；而「so that + 主語 + can/could/will + 動詞」用來連接完整目的子句！'
  },
  {
    id: 'p6-eng-37',
    subject: 'english',
    topic: 'Verb + Preposition Collocations',
    lang: 'en-US',
    q: 'Wearing a helmet can prevent cyclists ______ serious head injuries.',
    options: ['against', 'for', 'from', 'to'],
    answer: 2,
    hint: '固定搭配：prevent / stop / protect + 人 + from + (doing) sth.。'
  },
  {
    id: 'p6-eng-38',
    subject: 'english',
    topic: 'Adjective + Preposition',
    lang: 'en-US',
    q: 'Our school robotics team is very proud ______ winning the regional championship.',
    options: ['with', 'of', 'at', 'for'],
    answer: 1,
    hint: '常用情緒配搭：be proud of（為……自豪）、be fond of、be keen on、be interested in、be good at。'
  },
  {
    id: 'p6-eng-39',
    subject: 'english',
    topic: 'Verb Patterns (Gerund Only)',
    lang: 'en-US',
    q: 'To avoid ______ careless mistakes in Math, you should always double-check your units.',
    options: ['make', 'to make', 'making', 'made'],
    answer: 2,
    hint: '這些動詞後只可接 V-ing：avoid, enjoy, finish, mind, practise, suggest, keep, give up！'
  },
  {
    id: 'p6-eng-40',
    subject: 'english',
    topic: 'Verb Patterns (Remember To vs Remember -ing)',
    lang: 'en-US',
    q: 'Please remember ______ off all the classroom lights before you lock the door.',
    options: ['turning', 'turn', 'to turn', 'turned'],
    answer: 2,
    hint: 'remember to V ＝記得去做未做的事（關燈）；remember V-ing ＝記得曾經做過某事。'
  },
  {
    id: 'p6-eng-41',
    subject: 'english',
    topic: 'Modals of Deduction & Necessity',
    lang: 'en-US',
    q: 'You ______ bring any dictionary into the exam room because dictionaries are forbidden.',
    options: ['needn\'t', 'mustn\'t', 'don\'t have to', 'ought to'],
    answer: 1,
    hint: '分清「禁止 (mustn\'t)」與「不需要 (needn\'t / don\'t have to)」：題目說 forbidden（嚴禁），所以必須選 mustn\'t！'
  },
  {
    id: 'p6-eng-42',
    subject: 'english',
    topic: 'Neither...Nor Tense & Subject Trap',
    lang: 'en-US',
    q: 'Not only the students but also the teacher ______ going to participate in the charity walk.',
    options: ['are', 'were', 'is', 'have'],
    answer: 2,
    hint: '「Not only A but also B」同樣跟從就近原則：最接近動詞的是單數「the teacher」，所以用 is！'
  },
  {
    id: 'p6-eng-43',
    subject: 'english',
    topic: 'Past Perfect / Sequence of Past Events',
    lang: 'en-US',
    q: 'When we reached the cinema at 7:15 p.m., the film ______ already started.',
    options: ['has', 'had', 'was', 'is'],
    answer: 1,
    hint: '電影在我們「到達之前（過去的過去）」已經開始了，要用過去完成式 had + p.p.！'
  },
  {
    id: 'p6-eng-44',
    subject: 'english',
    topic: 'Passive Voice (Present Perfect)',
    lang: 'en-US',
    q: 'Good news! All the broken computers in the IT room ______ by the technician.',
    options: ['have repaired', 'has been repaired', 'have been repaired', 'are repairing'],
    answer: 2,
    hint: '主語「All the broken computers」是複數被修理，現在完成被動式為 have been + repaired！'
  },
  {
    id: 'p6-eng-45',
    subject: 'english',
    topic: 'Possessive Pronoun vs Determiner',
    lang: 'en-US',
    q: 'My schoolbag is navy blue, whereas ______ is bright cyan with a silver badge.',
    options: ['her', 'she', 'hers', 'herself'],
    answer: 2,
    hint: '空格後面沒有名詞（schoolbag 被省略），要用名詞性物主代詞 hers (= her schoolbag)！'
  },
  {
    id: 'p6-eng-46',
    subject: 'english',
    topic: 'Lend vs Borrow',
    lang: 'en-US',
    q: 'May I ______ your correction tape for a minute? I left mine at home.',
    options: ['lend', 'borrow', 'return', 'keep'],
    answer: 1,
    hint: '口訣：borrow sth. FROM sb.（向人借入）；lend sth. TO sb.（借出給人）。問「我可以借用嗎？」用 borrow！'
  },
  {
    id: 'p6-eng-47',
    subject: 'english',
    topic: 'Say / Tell / Speak / Talk',
    lang: 'en-US',
    q: 'Could you ______ me how to solve this percentage word problem?',
    options: ['say', 'speak', 'talk', 'tell'],
    answer: 3,
    hint: 'tell + 人 + sth.（後面直接跟「me」作間接受詞）；say + 說話內容（不可直接說 say me）。'
  },
  {
    id: 'p6-eng-48',
    subject: 'english',
    topic: 'Phrasal Verbs (Put off / Call off)',
    lang: 'en-US',
    q: 'The outdoor Sports Day was ______ until next Wednesday because of the red rainstorm warning.',
    options: ['put off', 'put on', 'turned on', 'looked after'],
    answer: 0,
    hint: 'put off ＝ 延期（postpone）；call off ＝ 取消；題目寫「until next Wednesday」是改期，所以選 put off！'
  },
  {
    id: 'p6-eng-49',
    subject: 'english',
    topic: 'Phrasal Verbs (Look up to)',
    lang: 'en-US',
    q: 'Many young athletes in Hong Kong look ______ to Siobhan Haughey for her perseverance.',
    options: ['down', 'after', 'up', 'into'],
    answer: 2,
    hint: 'look up to ＝ 敬佩／仰慕某人；look down on ＝ 輕視；look into ＝ 調查；look after ＝ 照顧。'
  },
  {
    id: 'p6-eng-50',
    subject: 'english',
    topic: 'Participle / Preposition (Including)',
    lang: 'en-US',
    q: 'Ten teachers, ______ our English panel head, attended the educational seminar.',
    options: ['include', 'included', 'including', 'includes'],
    answer: 2,
    hint: '在逗號後補充舉例「包括某人／某物」，固定使用介詞 including（後接名詞）。'
  },
  {
    id: 'p6-eng-51',
    subject: 'english',
    topic: 'Band 1 Subject-Verb Agreement (A Number Of)',
    lang: 'en-US',
    q: 'The number of participants in the Math Olympiad ______ increased sharply this year, while a number of students ______ already won gold medals.',
    options: ['has / have', 'have / has', 'is / has', 'are / have'],
    answer: 0,
    hint: 'Band 1 魔王考點：「The number of + 複數名詞」（……的數量）當「單數」配 has；「A number of + 複數名詞」（許多）當「複數」配 have！'
  },
  {
    id: 'p6-eng-52',
    subject: 'english',
    topic: 'Band 1 Parenthetical Subject Trap',
    lang: 'en-US',
    q: 'Leo, as well as his two teammates, ______ going to represent our school in the debate final.',
    options: ['are', 'is', 'were', 'have'],
    answer: 1,
    hint: '主語遇到「as well as / together with / with」，動詞單複數只看最前面的真正主語（Leo ➔ 單數 is）！'
  },
  {
    id: 'p6-eng-53',
    subject: 'english',
    topic: 'Band 1 Reported Speech (Tense & Word Order)',
    lang: 'en-US',
    q: 'The tourist politely asked the police officer where ______.',
    options: [
      'was the nearest MTR station',
      'is the nearest MTR station',
      'the nearest MTR station was',
      'did the nearest MTR station'
    ],
    answer: 2,
    hint: '間接問句兩大黃金原則：① 使用「主語＋動詞」正常陳述語序；② 主句是過去式 asked，時態須後退為 was！'
  },
  {
    id: 'p6-eng-54',
    subject: 'english',
    topic: 'Band 1 Proofreading Trap (Prepositions)',
    lang: 'en-US',
    q: 'Spot the grammatical error in: "When I arrived to the library, all the study desks were occupied."',
    options: [
      '"arrived to" should be "arrived at"',
      '"When" should be "While"',
      '"all the" should be "every"',
      '"were occupied" should be "had occupied"'
    ],
    answer: 0,
    hint: 'arrive 絕對不能配 to！標準用法是 arrive AT（小地點，如圖書館／車站）或 arrive IN（大城市／國家）。'
  },
  {
    id: 'p6-eng-55',
    subject: 'english',
    topic: 'Band 1 Proofreading Trap (Return Back / Discuss About)',
    lang: 'en-US',
    q: 'Which sentence is 100% grammatically CORRECT without redundant words?',
    options: [
      'Please return back the reference book by Friday.',
      'We discussed about the graduation trip yesterday.',
      'The students discussed the graduation trip yesterday.',
      'This bag is more heavier than that one.'
    ],
    answer: 2,
    hint: '改錯大殺手：discuss 直接加賓語（不可說 discuss about）；return 已有「退回」之意（不可說 return back）；more 不能與 -er 同時連用！'
  },
  {
    id: 'p6-eng-56',
    subject: 'english',
    topic: 'Band 1 Phrasal Verbs (Turn Down)',
    lang: 'en-US',
    q: 'Because the salary was too low, Uncle Sam decided to ______ the job offer.',
    options: ['turn up', 'turn down', 'turn on', 'turn into'],
    answer: 1,
    hint: 'turn down 有兩個意思：調低音量／「拒絕（提議、邀請）」。turn up 指出現／調高；turn into 指變成。'
  },
  {
    id: 'p6-eng-57',
    subject: 'english',
    topic: 'Band 1 Phrasal Verbs (Run Out Of)',
    lang: 'en-US',
    q: 'We have ______ printer ink, so we cannot print out the Science project report now.',
    options: ['run into', 'run over', 'run out of', 'run away'],
    answer: 2,
    hint: 'run out of ＝ 用光、耗盡；run into ＝ 偶遇或撞上；run over ＝ 輾過或快速過目。'
  },
  {
    id: 'p6-eng-58',
    subject: 'english',
    topic: 'Band 1 Had Better / Would Rather',
    lang: 'en-US',
    q: 'You had better ______ an umbrella with you, as the sky looks dark and stormy.',
    options: ['taking', 'to take', 'took', 'take'],
    answer: 3,
    hint: '固定句型：had better + 原形動詞（take），否定形式是 had better NOT + 原形動詞！'
  },
  {
    id: 'p6-eng-59',
    subject: 'english',
    topic: 'Band 1 Passive Voice with Modals',
    lang: 'en-US',
    q: 'Stray animals must ______ with kindness and given proper shelter.',
    options: ['treat', 'be treated', 'treated', 'being treated'],
    answer: 1,
    hint: '情態動詞 (must / can / should) ＋ 被動語態 ＝ must BE + 過去分詞 (be treated)！'
  },
  {
    id: 'p6-eng-60',
    subject: 'english',
    topic: 'Band 1 Relative Pronouns (Whom after Preposition)',
    lang: 'en-US',
    q: 'The mentor ______ I received the most valuable advice was my Primary 6 English teacher.',
    options: ['from whom', 'from who', 'from which', 'to whom'],
    answer: 0,
    hint: '介詞 (from) 後面指代「人」（從這位導師身上收到建議），正式英文必須用賓格「from whom」（不可用 from who）！'
  },
  {
    id: 'p6-eng-61',
    subject: 'english',
    topic: 'Band 1 Word Forms & Suffixes',
    lang: 'en-US',
    q: 'With strong ______ and consistent practice, even challenging Math problems can be mastered.',
    options: ['determine', 'determined', 'determination', 'determining'],
    answer: 2,
    hint: '介詞 With + 形容詞 strong 後面需要「名詞」作受詞：determination（決心）。'
  },
  {
    id: 'p6-eng-62',
    subject: 'english',
    topic: 'Band 1 Cloze Vocabulary (Contrast)',
    lang: 'en-US',
    q: 'Instead of complaining about the tough competition, Maya treated it as a golden ______ to improve.',
    options: ['obstacle', 'opportunity', 'accident', 'punishment'],
    answer: 1,
    hint: '語境「Instead of complaining（與其抱怨）」形成正面對比，應選 golden opportunity（寶貴機會）。'
  },
  {
    id: 'p6-eng-63',
    subject: 'english',
    topic: 'Band 1 Conditional Type 1 vs Future Time Clause',
    lang: 'en-US',
    q: 'As soon as Ryan ______ his final paper next week, he will celebrate with his family.',
    options: ['finishes', 'will finish', 'finished', 'had finished'],
    answer: 0,
    hint: '時間副詞子句（when, as soon as, before, after, until）跟 If 一樣「主將從現」——從句要用現在式 finishes！'
  },
  {
    id: 'p6-eng-64',
    subject: 'english',
    topic: 'Band 1 Collective & Uncountable Agreement',
    lang: 'en-US',
    q: 'Two hundred Hong Kong dollars ______ enough to buy both reference books and a ruler.',
    options: ['are', 'were', 'is', 'have'],
    answer: 2,
    hint: '金錢數額、時間長度、距離重量當作一個「整體數量」時，動詞永遠用單數 (is)！'
  },
  {
    id: 'p6-eng-65',
    subject: 'english',
    topic: 'Band 1 Preposition Contrast (In Time vs On Time)',
    lang: 'en-US',
    q: 'The ambulance arrived just ______ to save the injured hiker before sunset.',
    options: ['on time', 'in time', 'at time', 'by time'],
    answer: 1,
    hint: '「on time」指準時按時間表；「in time」指趕及在危急限期前來到（常配 to V，剛剛好趕得切救人）。'
  },
  {
    id: 'p6-eng-66',
    subject: 'english',
    topic: 'Band 1 Prefer...To vs Would Rather',
    lang: 'en-US',
    q: 'I prefer reading historical novels ______ watching loud cartoons at night.',
    options: ['than', 'rather than', 'to', 'over than'],
    answer: 2,
    hint: '關鍵固定句式：prefer A (V-ing/noun) TO B (V-ing/noun)，千萬不能用 than！'
  },
  {
    id: 'p6-eng-67',
    subject: 'english',
    topic: 'Band 1 Reading Inference',
    lang: 'en-US',
    q: 'Read: "Despite scoring 68 in her first mock test, Chloe analysed every wrong step and eventually gained 94 in the finals." What best describes Chloe?',
    options: [
      'She gave up easily when she failed.',
      'She was resilient and learned from her mistakes.',
      'She cheated in the final examination.',
      'She did not care about her Math marks.'
    ],
    answer: 1,
    hint: 'resilient（有韌力／跌倒再起）準確總結了她檢討錯題並大進步的表現。'
  },
  {
    id: 'p6-eng-68',
    subject: 'english',
    topic: 'Band 1 Reading Vocabulary in Context',
    lang: 'en-US',
    q: 'Read: "Solar energy is renewable, whereas coal will eventually be depleted if overused." What does "depleted" mean here?',
    options: ['improved', 'created', 'used up completely', 'recycled'],
    answer: 2,
    hint: '藉對比「whereas（相反地）」可知與「可再生 (renewable)」相反，「depleted」意指被耗盡／用光。'
  },
  {
    id: 'p6-eng-69',
    subject: 'english',
    topic: 'Band 1 Question Tags (Everything / Nobody)',
    lang: 'en-US',
    q: 'Nobody forgot to bring their student ID card for the exam, ______?',
    options: ['didn\'t they', 'did they', 'didn\'t he', 'was it'],
    answer: 1,
    hint: '附加問句兩大細節：① Nobody 屬否定，故尾用肯定 did；② Nobody/Everyone 在 tag 中代詞固定用複數 they（did they?）！'
  },
  {
    id: 'p6-eng-70',
    subject: 'english',
    topic: 'Band 1 Active vs Passive Participle Adjectives',
    lang: 'en-US',
    q: '_______ by the loud thunder outside, the little puppy hid tightly under the sofa.',
    options: ['Frightening', 'Frightened', 'To frighten', 'Frighten'],
    answer: 1,
    hint: '分詞構句還原：主語「the little puppy」是被雷聲「嚇到（passive: was frightened）」，所以句首用過去分詞 Frightened！'
  },
  {
    id: 'p6-eng-71',
    subject: 'english',
    topic: 'Band 1 Idiomatic Expressions',
    lang: 'en-US',
    q: 'When Oscar said, "Don\'t worry, this mock exam is a piece of cake!", he meant it was ______.',
    options: ['delicious', 'very expensive', 'extremely easy', 'worthless'],
    answer: 2,
    hint: '常見英語習語：a piece of cake ＝ 易如反掌；once in a blue moon ＝ 千載難逢；under the weather ＝ 身體不適。'
  },
  {
    id: 'p6-eng-72',
    subject: 'english',
    topic: 'Band 1 Prepositions (Consist Of vs Made Of)',
    lang: 'en-US',
    q: 'The Hong Kong Secondary School Places Allocation assessment ______ three internal exams across P5 and P6.',
    options: ['consists of', 'is consisted of', 'composes of', 'includes of'],
    answer: 0,
    hint: '超級必記：consist of 永遠用「主動語態」（絕對不可寫 is consisted of）！而 be made up of 才用被動。'
  },
  {
    id: 'p6-eng-73',
    subject: 'english',
    topic: 'Band 1 So...That vs Such...That',
    lang: 'en-US',
    q: 'It was ______ an inspiring speech that every student in the hall clapped warmly.',
    options: ['so', 'such', 'too', 'very'],
    answer: 1,
    hint: '區分法則：so + 形容詞／副詞 + that；而後面有名詞短語（an inspiring speech）時，必須用 such (+ a/an + adj. + n.) + that！'
  },
  {
    id: 'p6-eng-74',
    subject: 'english',
    topic: 'Band 1 Zero Conditional (Scientific Fact)',
    lang: 'en-US',
    q: 'If you heat pure ice above 0°C at normal air pressure, it ______ into water.',
    options: ['melted', 'melts', 'has melted', 'would melt'],
    answer: 1,
    hint: 'Zero Conditional（科學定律或必然事實）：If + 現在式，主句亦用現在式 (melts)！'
  },
  {
    id: 'p6-eng-75',
    subject: 'english',
    topic: 'Band 1 Formal Letter Closing (HK Schools)',
    lang: 'en-US',
    q: 'When writing a formal letter starting with "Dear Sir / Madam," (unknown name), how should you sign off?',
    options: [
      'Yours sincerely,',
      'Love always,',
      'Yours faithfully,',
      'Best wishes, mate,'
    ],
    answer: 2,
    hint: '正式英文書信黃金準則：不知收信人姓氏用「Dear Sir / Madam ➔ Yours faithfully」；已知姓氏「Dear Mr. Chan ➔ Yours sincerely」！'
  },

  // ==================== 數學（75 題）====================
  {
    id: 'p6-math-01',
    subject: 'math',
    topic: '小數除法（進階）',
    lang: 'zh-HK',
    q: '計算 7.2 ÷ 0.18，商是多少？',
    options: ['0.4', '4', '40', '400'],
    answer: 2,
    hint: '除數與被除數同時向右移兩位小數點：7.2 ÷ 0.18 ＝ 720 ÷ 18 ＝ 40！'
  },
  {
    id: 'p6-math-02',
    subject: 'math',
    topic: '分數與百分數互化',
    lang: 'zh-HK',
    q: '把分數 3/8 化為百分數，結果是多少？',
    options: ['37.5%', '38%', '3.75%', '32.5%'],
    answer: 0,
    hint: '常用分數轉換必背：1/8 ＝ 12.5%，所以 3/8 ＝ 3 × 12.5% ＝ 37.5%！'
  },
  {
    id: 'p6-math-03',
    subject: 'math',
    topic: '百分數計算',
    lang: 'zh-HK',
    q: '圖書館有 240 本科學雜誌，其中 65% 已借出，已借出多少本？',
    options: ['84 本', '146 本', '156 本', '165 本'],
    answer: 2,
    hint: '計算 240 × 65% ＝ 240 × 0.65 ＝ 156 本。'
  },
  {
    id: 'p6-math-04',
    subject: 'math',
    topic: '簡易代數方程',
    lang: 'zh-HK',
    q: '解方程：4x − 9 ＝ 27，x 的值是多少？',
    options: ['4.5', '6', '9', '12'],
    answer: 2,
    hint: '移項計算：4x ＝ 27 + 9 ＝ 36，再兩邊除以 4 得 x ＝ 9！'
  },
  {
    id: 'p6-math-05',
    subject: 'math',
    topic: '長方體體積',
    lang: 'zh-HK',
    q: '一個長方體禮盒長 12 cm、闊 5 cm、高 8 cm，它的體積是多少？',
    options: ['25 cm³', '240 cm³', '480 cm³', '960 cm³'],
    answer: 2,
    hint: '體積 ＝ 長 × 闊 × 高 ＝ 12 × 5 × 8 ＝ 60 × 8 ＝ 480 cm³。'
  },
  {
    id: 'p6-math-06',
    subject: 'math',
    topic: '梯形面積',
    lang: 'zh-HK',
    q: '一塊梯形木板上底 10 cm、下底 18 cm、高 6 cm，面積是多少 cm²？',
    options: ['42 cm²', '84 cm²', '108 cm²', '168 cm²'],
    answer: 1,
    hint: '梯形面積 ＝ (上底 + 下底) × 高 ÷ 2 ＝ (10 + 18) × 6 ÷ 2 ＝ 28 × 3 ＝ 84 cm²。'
  },
  {
    id: 'p6-math-07',
    subject: 'math',
    topic: '圓周計算',
    lang: 'zh-HK',
    q: '一個圓形時鐘的直徑是 20 cm，取 π ＝ 3.14，它的圓周是多少 cm？',
    options: ['31.4 cm', '62.8 cm', '314 cm', '125.6 cm'],
    answer: 1,
    hint: '圓周 ＝ 直徑 × π ＝ 20 × 3.14 ＝ 62.8 cm（記得別當成半徑！）。'
  },
  {
    id: 'p6-math-08',
    subject: 'math',
    topic: '圓面積計算',
    lang: 'zh-HK',
    q: '一個圓形杯墊半徑是 7 cm，取 π ＝ 22/7，它的面積是多少 cm²？',
    options: ['44 cm²', '88 cm²', '154 cm²', '308 cm²'],
    answer: 2,
    hint: '圓面積 ＝ π × r × r ＝ 22/7 × 7 × 7 ＝ 22 × 7 ＝ 154 cm²！'
  },
  {
    id: 'p6-math-09',
    subject: 'math',
    topic: '容量與除法應用',
    lang: 'zh-HK',
    q: '把 1.8 L 豆漿平均倒進每個容量 150 mL 的紙杯中，最多可倒滿多少杯？',
    options: ['8 杯', '10 杯', '12 杯', '15 杯'],
    answer: 2,
    hint: '先統一單位：1.8 L ＝ 1,800 mL，再計算 1,800 ÷ 150 ＝ 12 杯！'
  },
  {
    id: 'p6-math-10',
    subject: 'math',
    topic: '平均數基礎',
    lang: 'zh-HK',
    q: '小欣四次小測分數分別是 18、25、31 和 22 分，平均分是多少？',
    options: ['22 分', '24 分', '25 分', '26 分'],
    answer: 1,
    hint: '平均數 ＝ 總和 ÷ 項數 ＝ (18 + 25 + 31 + 22) ÷ 4 ＝ 96 ÷ 4 ＝ 24 分。'
  },
  {
    id: 'p6-math-11',
    subject: 'math',
    topic: '分數四則運算',
    lang: 'zh-HK',
    q: '計算 (5/6 − 1/4) × 12 的結果：',
    options: ['5', '6', '7', '9'],
    answer: 2,
    hint: '用分配律或通分皆可：5/6 × 12 − 1/4 × 12 ＝ 10 − 3 ＝ 7！'
  },
  {
    id: 'p6-math-12',
    subject: 'math',
    topic: '小數乘法應用',
    lang: 'zh-HK',
    q: '120 的 0.45 倍是多少？',
    options: ['45', '48', '54', '64'],
    answer: 2,
    hint: '120 × 0.45 ＝ 12 × 4.5 ＝ 54。'
  },
  {
    id: 'p6-math-13',
    subject: 'math',
    topic: '帶分數化小數',
    lang: 'zh-HK',
    q: '把帶分數 3 2/5 化為小數，等於哪一個數？',
    options: ['3.2', '3.25', '3.4', '3.5'],
    answer: 2,
    hint: '2/5 ＝ 4/10 ＝ 0.4，加上整數 3 即等於 3.4！'
  },
  {
    id: 'p6-math-14',
    subject: 'math',
    topic: '三角形面積逆算高',
    lang: 'zh-HK',
    q: '已知三角形面積是 42 cm²，底是 14 cm，它的高是多少 cm？',
    options: ['3 cm', '6 cm', '7 cm', '12 cm'],
    answer: 1,
    hint: '高 ＝ 面積 × 2 ÷ 底 ＝ 42 × 2 ÷ 14 ＝ 84 ÷ 14 ＝ 6 cm（千萬記得先 ×2！）。'
  },
  {
    id: 'p6-math-15',
    subject: 'math',
    topic: '小數小時換分鐘',
    lang: 'zh-HK',
    q: '2.5 小時即是多少分鐘？',
    options: ['125 分鐘', '145 分鐘', '150 分鐘', '250 分鐘'],
    answer: 2,
    hint: '小心不是 250 分鐘！1 小時 ＝ 60 分鐘，2.5 × 60 ＝ 150 分鐘！'
  },
  {
    id: 'p6-math-16',
    subject: 'math',
    topic: '周界與面積',
    lang: 'zh-HK',
    q: '一個正方形的周界是 36 cm，它的面積是多少 cm²？',
    options: ['36 cm²', '72 cm²', '81 cm²', '144 cm²'],
    answer: 2,
    hint: '先求邊長：36 ÷ 4 ＝ 9 cm，面積 ＝ 9 × 9 ＝ 81 cm²。'
  },
  {
    id: 'p6-math-17',
    subject: 'math',
    topic: '百分數化最簡分數',
    lang: 'zh-HK',
    q: '把 12.5% 化為最簡分數是多少？',
    options: ['1/4', '1/8', '1/12', '5/40'],
    answer: 1,
    hint: '12.5% ＝ 12.5 / 100 ＝ 125 / 1000 ＝ 1/8！'
  },
  {
    id: 'p6-math-18',
    subject: 'math',
    topic: '分數逆推總數',
    lang: 'zh-HK',
    q: '一盒糖果的 3/4 有 24 粒，這盒糖果原本總共有多少粒？',
    options: ['18 粒', '30 粒', '32 粒', '36 粒'],
    answer: 2,
    hint: '總數 ＝ 24 ÷ (3/4) ＝ 24 × 4 ÷ 3 ＝ 32 粒！'
  },
  {
    id: 'p6-math-19',
    subject: 'math',
    topic: '倍數與方程',
    lang: 'zh-HK',
    q: '紅珠和藍珠共有 45 粒，藍珠數量是紅珠的 2 倍，藍珠有多少粒？',
    options: ['15 粒', '20 粒', '25 粒', '30 粒'],
    answer: 3,
    hint: '設紅珠 x 粒，則 x + 2x ＝ 45 ➔ 3x ＝ 45 ➔ x ＝ 15；藍珠 ＝ 2x ＝ 30 粒！'
  },
  {
    id: 'p6-math-20',
    subject: 'math',
    topic: '長度單位換算',
    lang: 'zh-HK',
    q: '一條跑道長 1.05 km，俊傑已跑了 380 m，還要跑多少 m 才到達終點？',
    options: ['670 m', '680 m', '770 m', '730 m'],
    answer: 0,
    hint: '1.05 km ＝ 1,050 m；1,050 − 380 ＝ 670 m。'
  },
  {
    id: 'p6-math-21',
    subject: 'math',
    topic: '分數除法',
    lang: 'zh-HK',
    q: '計算 3 1/2 ÷ 7/8，答案是多少？',
    options: ['2', '3', '4', '49/16'],
    answer: 2,
    hint: '先化假分數：7/2 ÷ 7/8 ＝ 7/2 × 8/7 ＝ 8/2 ＝ 4！'
  },
  {
    id: 'p6-math-22',
    subject: 'math',
    topic: '正方體體積',
    lang: 'zh-HK',
    q: '一個邊長 5 cm 的正方體積木，它的體積是多少 cm³？',
    options: ['25 cm³', '100 cm³', '125 cm³', '150 cm³'],
    answer: 2,
    hint: '正方體體積 ＝ 邊長 × 邊長 × 邊長 ＝ 5 × 5 × 5 ＝ 125 cm³（150 是表面積！）。'
  },
  {
    id: 'p6-math-23',
    subject: 'math',
    topic: '分數代數方程',
    lang: 'zh-HK',
    q: '解方程：x / 4 + 3 ＝ 11，x 等於多少？',
    options: ['8', '28', '32', '44'],
    answer: 2,
    hint: '先把 +3 移走：x / 4 ＝ 11 − 3 ＝ 8，再乘以 4 得 x ＝ 32！'
  },
  {
    id: 'p6-math-24',
    subject: 'math',
    topic: '小數四捨五入',
    lang: 'zh-HK',
    q: '把 6.485 取近似值並準確至「百分位」（兩位小數），結果是：',
    options: ['6.4', '6.48', '6.49', '6.50'],
    answer: 2,
    hint: '百分位是「8」，看後面千分位「5」，滿 5 進 1，變成 6.49！'
  },
  {
    id: 'p6-math-25',
    subject: 'math',
    topic: '分小百大小比較',
    lang: 'zh-HK',
    q: '把 5/8、62%、0.65、2/3 由「小至大」排列，正確順序是：',
    options: [
      '62% < 5/8 < 0.65 < 2/3',
      '5/8 < 62% < 0.65 < 2/3',
      '62% < 0.65 < 5/8 < 2/3',
      '2/3 < 0.65 < 5/8 < 62%'
    ],
    answer: 0,
    hint: '全部化成小數比對：62%＝0.620，5/8＝0.625，0.650，2/3≈0.667，即 62% < 5/8 < 0.65 < 2/3！'
  },
  {
    id: 'p6-math-26',
    subject: 'math',
    topic: '折扣應用題',
    lang: 'zh-HK',
    q: '一件原價 $480 的風褸現以八五折出售，實付價錢是多少？',
    options: ['$72', '$396', '$408', '$418'],
    answer: 2,
    hint: '八五折即原價的 85%：480 × 0.85 ＝ $408（$72 是節省了的折扣額！）。'
  },
  {
    id: 'p6-math-27',
    subject: 'math',
    topic: '由折後價反求原價',
    lang: 'zh-HK',
    q: '一套模型以八折發售，折後售價是 $360，這套模型的原價是多少？',
    options: ['$288', '$432', '$450', '$480'],
    answer: 2,
    hint: '切忌用 360 × 1.2！原價 × 80% ＝ 360 ➔ 原價 ＝ 360 ÷ 0.8 ＝ $450！'
  },
  {
    id: 'p6-math-28',
    subject: 'math',
    topic: '盈利百分率',
    lang: 'zh-HK',
    q: '文具店以 $200 買入一個書包，再以 $250 賣出，盈利百分率是多少？',
    options: ['20%', '25%', '50%', '80%'],
    answer: 1,
    hint: '盈利百分率以「成本」為分母：(250 − 200) ÷ 200 × 100% ＝ 50 ÷ 200 × 100% ＝ 25%！'
  },
  {
    id: 'p6-math-29',
    subject: 'math',
    topic: '虧蝕百分率',
    lang: 'zh-HK',
    q: '店東以 $500 買入一台風扇，因季尾減價以 $425 賣出，虧蝕了百分之幾？',
    options: ['15%', '17.6%', '75%', '85%'],
    answer: 0,
    hint: '虧蝕 ＝ 500 − 425 ＝ $75；虧蝕率 ＝ 75 ÷ 500 × 100% ＝ 15%！'
  },
  {
    id: 'p6-math-30',
    subject: 'math',
    topic: '分數應用（佔餘下的幾分之幾）',
    lang: 'zh-HK',
    q: '一本故事書有 160 頁，小朗第一天讀了全書的 1/4，第二天讀了「餘下」頁數的 3/5，還剩多少頁未讀？',
    options: ['24 頁', '48 頁', '72 頁', '96 頁'],
    answer: 1,
    hint: '步步計清楚：第一天後餘下 160 × 3/4 ＝ 120 頁；第二天讀了 120 × 3/5 ＝ 72 頁；剩 120 − 72 ＝ 48 頁！'
  },
  {
    id: 'p6-math-31',
    subject: 'math',
    topic: '速率單位換算',
    lang: 'zh-HK',
    q: '一隻獵豹奔跑的瞬時速率是每秒 15 米 (15 m/s)，相等於每小時多少公里 (km/h)？',
    options: ['15 km/h', '36 km/h', '54 km/h', '90 km/h'],
    answer: 2,
    hint: '黃金公式：m/s 換 km/h 只要「× 3.6」！15 × 3.6 ＝ 54 km/h（因為 15 × 3,600 ÷ 1,000）。'
  },
  {
    id: 'p6-math-32',
    subject: 'math',
    topic: '行程距離計算',
    lang: 'zh-HK',
    q: '港鐵列車以平均 72 km/h 行駛了 2 小時 20 分鐘，共行駛了多少公里？',
    options: ['144 km', '158.4 km', '168 km', '180 km'],
    answer: 2,
    hint: '先將時間化作分數小時：2 小時 20 分 ＝ 2 1/3 小時 ＝ 7/3 小時；距離 ＝ 72 × (7/3) ＝ 168 km！'
  },
  {
    id: 'p6-math-33',
    subject: 'math',
    topic: '半圓周界陷阱',
    lang: 'zh-HK',
    q: '一個半徑為 10 cm 的半圓形量角器，取 π ＝ 3.14，它的總周界是多少 cm？',
    options: ['31.4 cm', '51.4 cm', '62.8 cm', '157 cm'],
    answer: 1,
    hint: '超級必考陷阱：「半圓周界」＝ 弧長 (πr) ＋ 底邊直徑 (2r)！即 3.14 × 10 + 20 ＝ 31.4 + 20 ＝ 51.4 cm！'
  },
  {
    id: 'p6-math-34',
    subject: 'math',
    topic: '由圓周反求直徑',
    lang: 'zh-HK',
    q: '一根鐵線剛好繞圓柱一圈長 66 cm，取 π ＝ 22/7，這圓柱截面的直徑是多少 cm？',
    options: ['10.5 cm', '21 cm', '22 cm', '42 cm'],
    answer: 1,
    hint: '直徑 ＝ 圓周 ÷ π ＝ 66 ÷ (22/7) ＝ 66 × 7/22 ＝ 21 cm！'
  },
  {
    id: 'p6-math-35',
    subject: 'math',
    topic: '排水法求不規則體積',
    lang: 'zh-HK',
    q: '長 25 cm、闊 20 cm 的長方體水箱內原有水深 10 cm。放入一塊石頭完全浸沒後，水位上升至 13 cm，石頭體積是多少？',
    options: ['500 cm³', '1,000 cm³', '1,500 cm³', '6,500 cm³'],
    answer: 2,
    hint: '石頭體積 ＝ 底面積 × 水位上升高度 ＝ 25 × 20 × (13 − 10) ＝ 500 × 3 ＝ 1,500 cm³！'
  },
  {
    id: 'p6-math-36',
    subject: 'math',
    topic: '水箱注水求水深',
    lang: 'zh-HK',
    q: '把 12 L 清水倒進底長 40 cm、闊 25 cm 的空長方體魚缸中，水深是多少 cm？',
    options: ['1.2 cm', '10 cm', '12 cm', '15 cm'],
    answer: 2,
    hint: '水深 ＝ 體積 ÷ 底面積 ＝ 12,000 cm³ ÷ (40 × 25) ＝ 12,000 ÷ 1,000 ＝ 12 cm！'
  },
  {
    id: 'p6-math-37',
    subject: 'math',
    topic: '加入新數據後之平均數',
    lang: 'zh-HK',
    q: '明仔頭 4 次數學測驗平均分是 84 分，第 5 次測驗考獲 94 分，這 5 次的平均分變成多少？',
    options: ['86 分', '88 分', '89 分', '90 分'],
    answer: 0,
    hint: '不能直接把 (84+94)÷2！先計總分：84 × 4 + 94 ＝ 336 + 94 ＝ 430，再除 5 得 86 分！'
  },
  {
    id: 'p6-math-38',
    subject: 'math',
    topic: '由平均數反求缺失數據',
    lang: 'zh-HK',
    q: '5 條魚的平均重量是 30 克，其中 4 條分別重 24 克、28 克、35 克和 29 克，第 5 條重多少克？',
    options: ['28 克', '32 克', '34 克', '36 克'],
    answer: 2,
    hint: '總重 ＝ 30 × 5 ＝ 150 克；減去其餘四條總和 (24+28+35+29 = 116) ＝ 34 克！'
  },
  {
    id: 'p6-math-39',
    subject: 'math',
    topic: '括號代數方程',
    lang: 'zh-HK',
    q: '解方程：5(x − 3) ＝ 35，x 是多少？',
    options: ['7', '8', '10', '13'],
    answer: 2,
    hint: '兩邊先除以 5：x − 3 ＝ 7 ➔ x ＝ 7 + 3 ＝ 10！'
  },
  {
    id: 'p6-math-40',
    subject: 'math',
    topic: '用方程解幾何周界',
    lang: 'zh-HK',
    q: '一個長方形周界是 46 cm，已知長比闊長 5 cm，這個長方形的闊是多少 cm？',
    options: ['8 cm', '9 cm', '14 cm', '18 cm'],
    answer: 1,
    hint: '長 + 闊 ＝ 周界一半 ＝ 23 cm；設闊 w，則 w + (w + 5) ＝ 23 ➔ 2w ＝ 18 ➔ w ＝ 9 cm！'
  },
  {
    id: 'p6-math-41',
    subject: 'math',
    topic: '小數除法求餘數陷阱',
    lang: 'zh-HK',
    q: '有 14.5 L 橙汁，每 0.6 L 裝滿一瓶，最多可裝滿多少瓶？還餘下橙汁多少 L？',
    options: ['24 瓶，餘 1 L', '24 瓶，餘 0.1 L', '25 瓶，餘 0.1 L', '240 瓶，餘 0.1 L'],
    answer: 1,
    hint: '超級易錯餘數陷阱：24 × 0.6 ＝ 14.4 L，所以實餘 14.5 − 14.4 ＝ 0.1 L（不能寫餘 1）！'
  },
  {
    id: 'p6-math-42',
    subject: 'math',
    topic: '多與少的百分率比較陷阱',
    lang: 'zh-HK',
    q: '合唱團有男生 25 人、女生 20 人。女生比男生少百分之幾？男生比女生又多百分之幾？',
    options: ['少 20% / 多 20%', '少 25% / 多 20%', '少 20% / 多 25%', '少 5% / 多 5%'],
    answer: 2,
    hint: '「比誰」就誰做分母！「比男生少」＝ 5 ÷ 25 ＝ 20%；「比女生多」＝ 5 ÷ 20 ＝ 25%！兩者不等同！'
  },
  {
    id: 'p6-math-43',
    subject: 'math',
    topic: '時距計算',
    lang: 'zh-HK',
    q: '火車在上午 9 時 48 分開出，於同日下午 1 時 15 分到達目的地，共行駛了多久？',
    options: ['3 小時 17 分', '3 小時 27 分', '3 小時 33 分', '4 小時 27 分'],
    answer: 1,
    hint: '用 24 小時制思考：13:15 − 09:48 ＝ 12:75 − 09:48 ＝ 3 小時 27 分！'
  },
  {
    id: 'p6-math-44',
    subject: 'math',
    topic: '圓形統計圖（Pie Chart）',
    lang: 'zh-HK',
    q: '在訪問了 200 名小六生的興趣圓形圖中，「數理組」佔了圓心角 108°，代表有多少名同學？',
    options: ['30 名', '54 名', '60 名', '108 名'],
    answer: 2,
    hint: '全圓是 360°：200 × (108° / 360°) ＝ 200 × 0.3 ＝ 60 名！'
  },
  {
    id: 'p6-math-45',
    subject: 'math',
    topic: '正方體表面積推算體積',
    lang: 'zh-HK',
    q: '已知一個正方體六個面的總表面積是 54 cm²，這個正方體的體積是多少 cm³？',
    options: ['9 cm³', '27 cm³', '54 cm³', '81 cm³'],
    answer: 1,
    hint: '先除 6 找一面面積：54 ÷ 6 ＝ 9 cm² ➔ 邊長 ＝ 3 cm ➔ 體積 ＝ 3 × 3 × 3 ＝ 27 cm³！'
  },
  {
    id: 'p6-math-46',
    subject: 'math',
    topic: '行程追及問題',
    lang: 'zh-HK',
    q: '哥哥以 40 km/h 踩單車先出發 1 小時後，爸爸才以 60 km/h 駕車從同地點出發追趕，爸爸幾小時後可追上哥哥？',
    options: ['1 小時', '1.5 小時', '2 小時', '3 小時'],
    answer: 2,
    hint: '追及距離 ＝ 40 km；每小時拉近 (60 − 40) ＝ 20 km/h；所需時間 ＝ 40 ÷ 20 ＝ 2 小時！'
  },
  {
    id: 'p6-math-47',
    subject: 'math',
    topic: '相向相遇問題',
    lang: 'zh-HK',
    q: '甲、乙兩地相距 270 km，A 車 (50 km/h) 和 B 車 (40 km/h) 同時相向對開，幾小時後兩車相遇？',
    options: ['2 小時', '2.5 小時', '3 小時', '3.5 小時'],
    answer: 2,
    hint: '相向而行速度相加：270 ÷ (50 + 40) ＝ 270 ÷ 90 ＝ 3 小時！'
  },
  {
    id: 'p6-math-48',
    subject: 'math',
    topic: '折上折計算',
    lang: 'zh-HK',
    q: '原價 $500 的耳機先打八折，會員付款可享折上折再九折，最後實付多少？相當於原價幾折？',
    options: ['$350 / 七折', '$360 / 七二折', '$370 / 七四折', '$400 / 八折'],
    answer: 1,
    hint: '不是「減兩折加一折＝七折」！要相乘：0.8 × 0.9 ＝ 0.72（即七二折），500 × 0.72 ＝ $360！'
  },
  {
    id: 'p6-math-49',
    subject: 'math',
    topic: '和倍差計算',
    lang: 'zh-HK',
    q: '甲、乙兩數之和是 96，甲數是乙數的 3 倍，甲、乙兩數之差是多少？',
    options: ['24', '32', '48', '72'],
    answer: 2,
    hint: '設乙為 x，則 3x + x ＝ 96 ➔ 4x ＝ 96 ➔ 乙 ＝ 24、甲 ＝ 72；差 ＝ 72 − 24 ＝ 48！'
  },
  {
    id: 'p6-math-50',
    subject: 'math',
    topic: '分割法求面積',
    lang: 'zh-HK',
    q: '一張長 20 cm、闊 12 cm 的卡紙，在右上角剪去一個長 6 cm、闊 4 cm 的小長方形，剩下卡紙面積是多少 cm²？',
    options: ['192 cm²', '216 cm²', '240 cm²', '264 cm²'],
    answer: 1,
    hint: '補全法：大長方形 20 × 12 ＝ 240，減去剪掉部分 6 × 4 ＝ 24，餘下 216 cm²！'
  },
  {
    id: 'p6-math-51',
    subject: 'math',
    topic: 'Band 1 來回平均速率陷阱',
    lang: 'zh-HK',
    q: '爸爸開車去機場（距離 120 km）去程時速 60 km/h，回程走相同路線時速 40 km/h，全程來回的「平均速率」是多少 km/h？',
    options: ['48 km/h', '50 km/h', '52 km/h', '45 km/h'],
    answer: 0,
    hint: 'Band 1 經典大陷阱！不可取 (60+40)÷2＝50！必須用總距離 ÷ 總時間：240 km ÷ (2h + 3h) ＝ 240 ÷ 5 ＝ 48 km/h！'
  },
  {
    id: 'p6-math-52',
    subject: 'math',
    topic: 'Band 1 逆算加價前原價',
    lang: 'zh-HK',
    q: '某書本今年加價 25% 後賣 $350，這本書加價前的原價是多少？',
    options: ['$262.5', '$275', '$280', '$325'],
    answer: 2,
    hint: '原價 × (1 + 25%) ＝ 350 ➔ 原價 ＝ 350 ÷ 1.25 ＝ $280（切忌用 350 × 0.75！）。'
  },
  {
    id: 'p6-math-53',
    subject: 'math',
    topic: 'Band 1 虧轉盈二次銷售',
    lang: 'zh-HK',
    q: '一部相機以 $360 賣出時虧蝕了 20%。如果店主想「賺取 10% 利潤」，應該標價多少賣出？',
    options: ['$432', '$450', '$495', '$504'],
    answer: 2,
    hint: '兩步法：① 先求成本 ＝ 360 ÷ (1 − 20%) ＝ 360 ÷ 0.8 ＝ $450；② 賺 10% 售價 ＝ 450 × 1.1 ＝ $495！'
  },
  {
    id: 'p6-math-54',
    subject: 'math',
    topic: 'Band 1 方中剪圓餘料面積',
    lang: 'zh-HK',
    q: '在一張邊長 14 cm 的正方形手工紙中剪出一個最大的圓（取 π ＝ 22/7），剪完後餘下的廢紙面積是多少 cm²？',
    options: ['28 cm²', '42 cm²', '56 cm²', '154 cm²'],
    answer: 1,
    hint: '最大圓的直徑 ＝ 14 cm（r ＝ 7 cm）。正方形 196 cm² 減去圓面積 (22/7 × 7 × 7 = 154 cm²) ＝ 42 cm²！'
  },
  {
    id: 'p6-math-55',
    subject: 'math',
    topic: 'Band 1 圓環小路面積',
    lang: 'zh-HK',
    q: '一個半徑 4 米的圓形噴水池外圍鋪了一條闊 2 米的石子路，取 π ＝ 3.14，石子路面積是多少 m²？',
    options: ['12.56 m²', '50.24 m²', '62.8 m²', '113.04 m²'],
    answer: 2,
    hint: '外圓半徑 R ＝ 4 + 2 ＝ 6 m！圓環面積 ＝ π × (R² − r²) ＝ 3.14 × (36 − 16) ＝ 3.14 × 20 ＝ 62.8 m²！'
  },
  {
    id: 'p6-math-56',
    subject: 'math',
    topic: 'Band 1 水箱溢出體積計算',
    lang: 'zh-HK',
    q: '一個長 20 cm、闊 15 cm、高 12 cm 的水箱內裝了 10 cm 深的水。把一個邊長 10 cm 的實心鐵立方體完全放進水裡，會溢出多少 mL 的水？',
    options: ['200 mL', '400 mL', '600 mL', '1,000 mL'],
    answer: 1,
    hint: '水箱空餘空間 ＝ 20 × 15 × (12 − 10) ＝ 600 cm³；鐵方塊體積 ＝ 10³ ＝ 1,000 cm³（完全沒頂）；溢出 ＝ 1,000 − 600 ＝ 400 mL！'
  },
  {
    id: 'p6-math-57',
    subject: 'math',
    topic: 'Band 1 車輪轉動圈數',
    lang: 'zh-HK',
    q: '單車車輪直徑是 50 cm（取 π ＝ 3.14），要騎過一段長 314 米的直路，車輪最少要轉動多少圈？',
    options: ['20 圈', '100 圈', '200 圈', '628 圈'],
    answer: 2,
    hint: '統一單位！輪一圈周界 ＝ 50 × 3.14 ＝ 157 cm ＝ 1.57 m；圈數 ＝ 314 ÷ 1.57 ＝ 200 圈！'
  },
  {
    id: 'p6-math-58',
    subject: 'math',
    topic: 'Band 1 暗差移給問題（代數）',
    lang: 'zh-HK',
    q: '文軒有 170 張閃卡，天朗有 70 張閃卡。文軒要給天朗多少張，才會令自己的閃卡數量剛好是天朗的 2 倍？',
    options: ['10 張', '20 張', '30 張', '50 張'],
    answer: 0,
    hint: '無論點送，兩人總和永遠是 170 + 70 ＝ 240 張！分 3 份（2倍 + 1倍），最後天朗有 240 ÷ 3 ＝ 80 張，即需給 80 − 70 ＝ 10 張！'
  },
  {
    id: 'p6-math-59',
    subject: 'math',
    topic: 'Band 1 分段速率問題',
    lang: 'zh-HK',
    q: '小美由家走到 1.2 km 外的學校，前 10 分鐘每分鐘步行 60 m，餘下路程改為每分鐘慢跑 120 m，小美全程一共花了多少分鐘？',
    options: ['12 分鐘', '14 分鐘', '15 分鐘', '18 分鐘'],
    answer: 2,
    hint: '總長 1,200 m。前 10 分鐘走 60 × 10 ＝ 600 m；餘下 600 m 用 600 ÷ 120 ＝ 5 分鐘；合計 10 + 5 ＝ 15 分鐘！'
  },
  {
    id: 'p6-math-60',
    subject: 'math',
    topic: 'Band 1 進水排水問題',
    lang: 'zh-HK',
    q: '一個容量 120 L 的空水池，進水管每分鐘注水 6 L，排水口同時每分鐘漏走 2 L，照這樣需要多少分鐘才注滿？',
    options: ['15 分鐘', '20 分鐘', '30 分鐘', '60 分鐘'],
    answer: 2,
    hint: '每分鐘淨進水 ＝ 6 − 2 ＝ 4 L/min；時間 ＝ 120 ÷ 4 ＝ 30 分鐘！'
  },
  {
    id: 'p6-math-61',
    subject: 'math',
    topic: 'Band 1 先升後降百分變動',
    lang: 'zh-HK',
    q: '一條手鍊原價 $200，一月加價 10%，二月特價減價 10%，請問二月時售價是多少？',
    options: ['$198', '$200', '$202', '$210'],
    answer: 0,
    hint: '基準不同不能抵消！加 10% 變成 $220，再由 $220 減 10%（減 $22）＝ $198！'
  },
  {
    id: 'p6-math-62',
    subject: 'math',
    topic: 'Band 1 兩班加權平均數',
    lang: 'zh-HK',
    q: '6A 班 30 人的數學平均分是 80 分，6B 班 20 人的平均分是 90 分，兩班合計的總平均分是多少？',
    options: ['84 分', '85 分', '86 分', '87 分'],
    answer: 0,
    hint: '人數不同不可直接取 85！總分 ＝ (30 × 80) + (20 × 90) ＝ 2400 + 1800 ＝ 4200；除以總人數 50 得 84 分！'
  },
  {
    id: 'p6-math-63',
    subject: 'math',
    topic: 'Band 1 兩邊皆有未知數方程',
    lang: 'zh-HK',
    q: '解方程：5x − 14 ＝ 2x + 19，x 等於多少？',
    options: ['7', '9', '11', '13'],
    answer: 2,
    hint: '把 2x 移左、−14 移右：5x − 2x ＝ 19 + 14 ➔ 3x ＝ 33 ➔ x ＝ 11！'
  },
  {
    id: 'p6-math-64',
    subject: 'math',
    topic: 'Band 1 雙圓相切陰影面積',
    lang: 'zh-HK',
    q: '一個長 28 cm、闊 14 cm 的長方形內緊貼畫了兩個並排的最大全等圓（取 π ＝ 22/7），長方形內除兩圓外的陰影面積是多少 cm²？',
    options: ['42 cm²', '84 cm²', '154 cm²', '308 cm²'],
    answer: 1,
    hint: '每個圓直徑 14 cm（r ＝ 7 cm），面積 154 cm²。陰影 ＝ (28 × 14) − (2 × 154) ＝ 392 − 308 ＝ 84 cm²！'
  },
  {
    id: 'p6-math-65',
    subject: 'math',
    topic: 'Band 1 小數點移位差方程',
    lang: 'zh-HK',
    q: '某個小數向右移一位小數點（即乘以 10）後，新數比原數大 10.8，原數是多少？',
    options: ['1.08', '1.2', '1.8', '12'],
    answer: 1,
    hint: '設原數 x，新數是 10x：10x − x ＝ 10.8 ➔ 9x ＝ 10.8 ➔ x ＝ 1.2！'
  },
  {
    id: 'p6-math-66',
    subject: 'math',
    topic: 'Band 1 環形跑道反向相遇',
    lang: 'zh-HK',
    q: '一個長 2.5 km 的環形單車徑，兩位選手從同一點出發「反方向」騎行，速度分別是 15 km/h 和 10 km/h，幾分鐘後首次相遇？',
    options: ['5 分鐘', '6 分鐘', '10 分鐘', '12 分鐘'],
    answer: 1,
    hint: '反向繞圈合力走完一圈 2.5 km：時間 ＝ 2.5 ÷ (15 + 10) ＝ 0.1 小時 ＝ 6 分鐘！'
  },
  {
    id: 'p6-math-67',
    subject: 'math',
    topic: 'Band 1 分數裂項巧算',
    lang: 'zh-HK',
    q: '巧妙計算：1/(1×2) + 1/(2×3) + 1/(3×4) + 1/(4×5) 的和是多少？',
    options: ['3/5', '4/5', '5/6', '9/10'],
    answer: 1,
    hint: 'Band 1 奧數思維：1/(n(n+1)) ＝ 1/n − 1/(n+1)！首尾相消後剩下 1 − 1/5 ＝ 4/5！'
  },
  {
    id: 'p6-math-68',
    subject: 'math',
    topic: 'Band 1 買三送一實質折扣',
    lang: 'zh-HK',
    q: '每本筆記簿標價 $16，文具店推出「買三送一」優惠。同學共帶走 8 本筆記簿，共需付多少元？實質相當於幾折？',
    options: ['$96 / 七五折', '$96 / 八折', '$112 / 八七五折', '$80 / 六二五折'],
    answer: 0,
    hint: '每 4 本只需付 3 本錢，取 8 本只需付 6 本錢：6 × 16 ＝ $96！原價 8 × 16 ＝ $128，96 ÷ 128 ＝ 75% ＝ 七五折！'
  },
  {
    id: 'p6-math-69',
    subject: 'math',
    topic: 'Band 1 平移法巧算凹角周界',
    lang: 'zh-HK',
    q: '一張長 18 cm、闊 11 cm 的長方形卡紙，從右上角剪去一個長 4 cm、闊 3 cm 的長方形角位，新圖形的「周界」是多少 cm？',
    options: ['44 cm', '51 cm', '58 cm', '65 cm'],
    answer: 2,
    hint: '空間平移法則：把凹進去的兩條短邊向外平移，總周界依然完全等於原長方形周界 2 × (18 + 11) ＝ 58 cm！'
  },
  {
    id: 'p6-math-70',
    subject: 'math',
    topic: 'Band 1 立方體塗色空間思維',
    lang: 'zh-HK',
    q: '用 64 粒邊長 1 cm 的小正方體砌成一個 4 cm × 4 cm × 4 cm 的大正方體，再把外面 6 個大面全部塗上藍色漆油。請問共有多少粒小正方體「完全沒有」沾到漆油？',
    options: ['4 粒', '8 粒', '16 粒', '27 粒'],
    answer: 1,
    hint: '把外層撥開，核心完全被包住的小正方體構成 (4−2) × (4−2) × (4−2) ＝ 2 × 2 × 2 ＝ 8 粒！'
  },
  {
    id: 'p6-math-71',
    subject: 'math',
    topic: 'Band 1 抽離數據逆求數值',
    lang: 'zh-HK',
    q: '有 6 個數的平均數是 20；若拿走其中 1 個數後，餘下 5 個數的平均數跌至 18。請問拿走的那個數是多少？',
    options: ['22', '26', '30', '32'],
    answer: 2,
    hint: '原本 6 數總和 ＝ 6 × 20 ＝ 120；拿走後 5 數總和 ＝ 5 × 18 ＝ 90；拿走的數 ＝ 120 − 90 ＝ 30！'
  },
  {
    id: 'p6-math-72',
    subject: 'math',
    topic: 'Band 1 時鐘夾角計算',
    lang: 'zh-HK',
    q: '當鐘面顯示上午 10 時 30 分時，時針與分針之間的較小夾角是多少度？',
    options: ['120°', '135°', '145°', '150°'],
    answer: 1,
    hint: '鐘面每大格 30°。10:30 時分針正指「6」，時針剛好指在「10」和「11」正中間，相隔 4.5 大格 ＝ 4.5 × 30° ＝ 135°！'
  },
  {
    id: 'p6-math-73',
    subject: 'math',
    topic: 'Band 1 溶液濃度混合計算',
    lang: 'zh-HK',
    q: '把 300 g 含糖量 10% 的糖水，與 200 g 含糖量 20% 的糖水混合在一起，新糖水的含糖百分率是多少？',
    options: ['14%', '15%', '16%', '30%'],
    answer: 0,
    hint: '先算純糖總克數：300 × 10% + 200 × 20% ＝ 30 + 40 ＝ 70 g；總重 500 g；濃度 ＝ 70 ÷ 500 ＝ 14%！'
  },
  {
    id: 'p6-math-74',
    subject: 'math',
    topic: 'Band 1 整除性法則（9的倍數）',
    lang: 'zh-HK',
    q: '已知四位數 5 A 8 2 能被 9 整除，那麼百位數字 A 必定是多少？',
    options: ['1', '3', '5', '6'],
    answer: 1,
    hint: '9 的整除規則：各位數字之和必須是 9 的倍數。5 + A + 8 + 2 ＝ 15 + A，最接近大於 15 的 9 倍數是 18 ➔ A ＝ 3！'
  },
  {
    id: 'p6-math-75',
    subject: 'math',
    topic: 'Band 1 等量代換方程應用',
    lang: 'zh-HK',
    q: '買 3 支原子筆和 2 本筆記簿共需 $51，已知每支原子筆比每本筆記簿便宜 $3，每本筆記簿售價是多少？',
    options: ['$9', '$10', '$12', '$15'],
    answer: 2,
    hint: '設筆記簿為 y 元，原子筆為 (y − 3) 元：3(y − 3) + 2y ＝ 51 ➔ 5y − 9 ＝ 51 ➔ 5y ＝ 60 ➔ y ＝ $12！'
  },

  // ==================== 常識：科學探究與人文科重點（75 題）====================
  {
    id: 'p6-gs-01',
    subject: 'gs',
    topic: '能量轉換定律',
    lang: 'zh-HK',
    q: '用手電筒照明時，乾電池裡的化學能主要順次轉換成哪兩種能量？',
    options: [
      '動能 ➔ 聲能',
      '電能 ➔ 光能和熱能',
      '核能 ➔ 勢能',
      '磁能 ➔ 化學能'
    ],
    answer: 1,
    hint: '能量轉換流程：電池儲存化學能 ➔ 通電變為電能 ➔ LED／燈泡發光並微熱（光能和熱能）。'
  },
  {
    id: 'p6-gs-02',
    subject: 'gs',
    topic: '食物鏈與生態位',
    lang: 'zh-HK',
    q: '在「青草 ➔ 蚱蜢 ➔ 青蛙 ➔ 蛇」這條食物鏈中，哪一種生物屬於「生產者 (Producer)」？',
    options: ['青草', '蚱蜢', '青蛙', '蛇'],
    answer: 0,
    hint: '綠色植物能利用陽光進行光合作用自行製造養分，屬於食物鏈起點的「生產者」。'
  },
  {
    id: 'p6-gs-03',
    subject: 'gs',
    topic: '人體呼吸系統',
    lang: 'zh-HK',
    q: '人類呼吸時，肺部進行氣體交換的主要微細構造叫什麼？',
    options: ['心室', '氣囊（肺泡）', '食道', '腎小球'],
    answer: 1,
    hint: '氧氣進入微血管並排出二氧化碳，是在極富彈性與微血管密佈的「肺泡（氣囊）」中進行的。'
  },
  {
    id: 'p6-gs-04',
    subject: 'gs',
    topic: '人體循環系統',
    lang: 'zh-HK',
    q: '在人體血液循環系統中，哪一個器官就像強力的水泵一樣，負責將含氧血泵向全身各處？',
    options: ['肝臟', '胃部', '心臟', '大腸'],
    answer: 2,
    hint: '心臟肌肉有節律地收縮，透過動脈將血液輸送到全身，再經靜脈回流。'
  },
  {
    id: 'p6-gs-05',
    subject: 'gs',
    topic: '簡單機械（斜面）',
    lang: 'zh-HK',
    q: '香港許多無障礙天橋都有長長的斜道而非只有樓梯，斜面機械的主要作用是什麼？',
    options: [
      '縮短行駛總距離',
      '令輪椅變輕',
      '完全消除摩擦力',
      '省力（用較小推力就能把物件升到高處，但需走較長距離）'
    ],
    answer: 3,
    hint: '簡單機械定律：斜面愈平緩愈「省力」，代價是需要移動較長的路程（省力不省功）。'
  },
  {
    id: 'p6-gs-06',
    subject: 'gs',
    topic: '導體與絕緣體',
    lang: 'zh-HK',
    q: '電線外層通常包著一層塑膠，而裡面是銅線，這設計利用了它們什麼特性？',
    options: [
      '銅是優良導體負責導電；塑膠是絕緣體防止觸電',
      '塑膠比銅更容易導電',
      '銅是絕緣體可以儲熱',
      '塑膠只是為了外觀顏色鮮豔'
    ],
    answer: 0,
    hint: '銅的導電性佳且成本合理；塑膠為絕緣體可確保握持與保護安全。'
  },
  {
    id: 'p6-gs-07',
    subject: 'gs',
    topic: '聲音的傳播介質',
    lang: 'zh-HK',
    q: '太空人在月球真空環境面對面說話時，必須靠無線電而不能直接聽到對方聲音，原因是什麼？',
    options: [
      '太空頭盔的耳朵被封住',
      '聲音的傳播必須依賴介質（固體、液體或氣體），不能在真空中傳播',
      '月球重力太小令聲帶無法振動',
      '太空人距離太遠'
    ],
    answer: 1,
    hint: '光可以在真空傳播，但「聲音是機械波」，真空沒有粒子振動便無法傳聲！'
  },
  {
    id: 'p6-gs-08',
    subject: 'gs',
    topic: '光的直線傳播',
    lang: 'zh-HK',
    q: '夜晚在路燈下散步時，我們地面上會出現清晰的影子，主要是利用了光的哪一個性質？',
    options: [
      '光的折射',
      '光的色散',
      '光在均勻介質中沿直線傳播，遇不透明物體受阻形成影子',
      '光會繞過人體轉彎'
    ],
    answer: 2,
    hint: '光沿直線前進（直進性），被不透明物體擋住便在後方留下沒有光線到達的陰影（日食、月食原理亦然）。'
  },
  {
    id: 'p6-gs-09',
    subject: 'gs',
    topic: '摩擦力之利與弊',
    lang: 'zh-HK',
    q: '運動鞋鞋底刻意刻上深凹凸紋路，最主要目的是什麼？',
    options: [
      '減小摩擦力方便溜冰',
      '減輕球鞋的重量',
      '減少與地面接觸面積',
      '增大摩擦力，防止跑動或急停時滑倒'
    ],
    answer: 3,
    hint: '接觸面愈粗糙，摩擦力愈大（煞車片、防滑紋屬於刻意「增大摩擦力」的應用）。'
  },
  {
    id: 'p6-gs-10',
    subject: 'gs',
    topic: '可再生與不可再生能源',
    lang: 'zh-HK',
    q: '以下哪一組能源全部屬於「可再生能源」？',
    options: [
      '太陽能、風能、水力能',
      '煤、石油、風能',
      '天然氣、核能、太陽能',
      '煤、天然氣、柴油'
    ],
    answer: 0,
    hint: '化石燃料（煤、石油、天然氣）需要數百萬年形成，用完即竭，屬「不可再生能源」。'
  },
  {
    id: 'p6-gs-11',
    subject: 'gs',
    topic: '香港憲制與《基本法》',
    lang: 'zh-HK',
    q: '香港特別行政區自 1997 年 7 月 1 日成立起，根據憲法與《基本法》實行哪一項基本方針？',
    options: [
      '中央直接接管所有貨幣政策',
      '「一國兩制」、「港人治港」、高度自治',
      '完全廢除普通法制度',
      '實行與內地完全相同的稅制'
    ],
    answer: 1,
    hint: '《基本法》訂明香港在「一國兩制」下保持原有資本主義制度及高度自治，沿用港元及普通法。'
  },
  {
    id: 'p6-gs-12',
    subject: 'gs',
    topic: '中華文化（四大發明）',
    lang: 'zh-HK',
    q: '中國古代「四大發明」推動了全人類文明發展，指的是哪四項偉大發明？',
    options: [
      '瓷器、絲綢、茶葉、算盤',
      '地動儀、渾天儀、水車、紡織機',
      '造紙術、印刷術、指南針、火藥',
      '中醫、針灸、漢字、長城'
    ],
    answer: 2,
    hint: '四大發明：造紙術（蔡倫改進）、印刷術（畢昇活字）、指南針（航海）、火藥。'
  },
  {
    id: 'p6-gs-13',
    subject: 'gs',
    topic: '人體消化系統',
    lang: 'zh-HK',
    q: '在人體消化道中，負責徹底消化食物並吸收絕大部分營養素（透過絨毛）的器官是：',
    options: ['口腔', '食道', '胃', '小腸'],
    answer: 3,
    hint: '記清分工：胃負責初步攪拌消化蛋白質；「小腸」是消化和吸收營養的主要場所；大腸負責吸收水分與礦物質。'
  },
  {
    id: 'p6-gs-14',
    subject: 'gs',
    topic: '傳染病預防途徑',
    lang: 'zh-HK',
    q: '以下哪一種疾病屬於主要經由蚊蟲叮咬傳播（並非飛沫或食物傳播）的傳染病？',
    options: ['登革熱', '流行性感冒', '水痘', '糖尿病'],
    answer: 0,
    hint: '登革熱與日本腦炎經白紋伊蚊／三帶喙庫蚊傳播（必須清除積水防蚊）；糖尿病則屬「非傳染病」。'
  },
  {
    id: 'p6-gs-15',
    subject: 'gs',
    topic: '光合作用原料與產物',
    lang: 'zh-HK',
    q: '植物葉綠體在陽光下進行「光合作用」，會吸收空氣中的哪種氣體並釋放出什麼氣體？',
    options: [
      '吸收氧氣，放出氮氣',
      '吸收二氧化碳，放出氧氣',
      '吸收水蒸氣，放出氫氣',
      '吸收氮氣，放出二氧化碳'
    ],
    answer: 1,
    hint: '光合作用：二氧化碳 ＋ 水 ➔（葉綠素、陽光）➔ 葡萄糖（養分）＋ 氧氣！與呼吸作用方向相反。'
  },
  {
    id: 'p6-gs-16',
    subject: 'gs',
    topic: '脊椎動物分類',
    lang: 'zh-HK',
    q: '海豚和蝙蝠雖然生活在水裡或能在空中飛行，但科學分類上牠們與人類一樣都屬於哪一類脊椎動物？',
    options: ['魚類', '鳥類', '哺乳類', '爬行類'],
    answer: 2,
    hint: '判別哺乳類關鍵特徵：胎生、以乳汁哺育幼崽、恆溫及用肺呼吸（海豚與鯨魚都要浮上水面換氣，並非魚類！）。'
  },
  {
    id: 'p6-gs-17',
    subject: 'gs',
    topic: '香港社會稅制',
    lang: 'zh-HK',
    q: '香港特別行政區政府主要透過徵收哪一類稅項作為重要財政收入，同時維持低稅率簡單稅制？',
    options: [
      '全面商品消費稅 (GST / VAT)',
      '遺產重稅',
      '鹽稅與茶葉專賣稅',
      '利得稅（企業盈利）與薪俸稅（個人工資）等直接稅'
    ],
    answer: 3,
    hint: '香港沒有增值稅／商品銷售稅，主要直接稅包括利得稅、薪俸稅及物業稅，並配合印花稅等收入。'
  },
  {
    id: 'p6-gs-18',
    subject: 'gs',
    topic: '水質保護與污水處理',
    lang: 'zh-HK',
    q: '香港市民每日大部分食水來自哪裡，我們應該怎樣珍惜水資源？',
    options: [
      '廣東省東江水加上本地水塘集水，應節約用水與防止污染',
      '全部從南極冰川每日運來',
      '單靠維多利亞港未經處理的海水直接飲用',
      '完全由雨水供應毋須輸入'
    ],
    answer: 0,
    hint: '香港約 70–80% 淡水來自「東江水」，本地設萬宜、船灣淡水湖等水塘（沖廁則廣泛使用海水省淡）。'
  },
  {
    id: 'p6-gs-19',
    subject: 'gs',
    topic: '酸鹼性質辨識',
    lang: 'zh-HK',
    q: '把一張「藍色石蕊試紙」滴上新鮮檸檬汁（酸性），試紙顏色會出現什麼變化？',
    options: ['維持藍色不變', '由藍色變成紅色', '變成亮綠色', '變成無色透明'],
    answer: 1,
    hint: '口訣：「酸變紅、鹼變藍」（Acid turns Blue litmus Red）！檸檬汁、白醋屬酸性；肥皂水、通渠水屬鹼性。'
  },
  {
    id: 'p6-gs-20',
    subject: 'gs',
    topic: '地球自轉影響',
    lang: 'zh-HK',
    q: '我們每天看到太陽東升西落以及晝夜交替變化，主要是由於什麼天文運動造成？',
    options: [
      '太陽繞著地球快速公轉',
      '月球擋住了太陽光',
      '地球繞地軸由西向東自轉（約 24 小時一圈）',
      '地球繞太陽公轉一年一圈'
    ],
    answer: 2,
    hint: '自轉 ➔ 晝夜交替與太陽東升西落視運動；公轉配地軸傾斜 ➔ 四季變化與晝夜長短不同！'
  },
  {
    id: 'p6-gs-21',
    subject: 'gs',
    topic: '數碼公民與知識產權',
    lang: 'zh-HK',
    q: '同學製作呈分試專題研習報告時，直接從網上搜尋下載他人攝影作品並「聲稱是自己拍攝」，這侵犯了什麼權利？',
    options: [
      '交通優先使用權',
      '投票選舉權',
      '言論豁免權',
      '知識產權（版權 / Copyright）'
    ],
    answer: 3,
    hint: '使用網上圖片、音樂或資料必須尊重「知識產權」（香港《版權條例》），應選用授權素材並標明出處。'
  },
  {
    id: 'p6-gs-22',
    subject: 'gs',
    topic: '青春期身心成長',
    lang: 'zh-HK',
    q: '高小學生踏入青春期時，出現體格急速增高及情緒較容易波動，這主要受身體哪一系統調控？',
    options: [
      '內分泌系統分泌的生長激素與性荷爾蒙',
      '單純因為喝了太多汽水',
      '消化系統突然縮短',
      '骨頭裡面出現氣泡'
    ],
    answer: 0,
    hint: '青春期是由大腦腦下垂體及內分泌系統釋放荷爾蒙觸發的自然健康成長階段，每人發育時間略有差異，無須過度比較焦慮。'
  },
  {
    id: 'p6-gs-23',
    subject: 'gs',
    topic: '安全用電常識',
    lang: 'zh-HK',
    q: '以下哪一種用電習慣隱藏最大火警危險（俗稱「萬能蘇過載」）？',
    options: [
      '離家前關掉冷氣總掣',
      '在同一個拖板上同時插上電暖爐、風筒及多部高耗電電器',
      '雙手擦乾才觸碰開關制',
      '使用符合安全規格的三腳有接地插頭'
    ],
    answer: 1,
    hint: '電暖爐、風筒、電磁爐屬超高功率電器，同插同一拖板會令電流超出負荷而發熱著火！'
  },
  {
    id: 'p6-gs-24',
    subject: 'gs',
    topic: '香港航空與交通樞紐',
    lang: 'zh-HK',
    q: '連接香港島與大嶼山機場及澳門／珠海的世界級基建工程「港珠澳大橋」，對區域發展有什麼重要意義？',
    options: [
      '只准許行人步行往返三地',
      '取代香港所有的地鐵線路',
      '大幅縮短粵港澳大灣區陸路交通時間，促進經貿與人員往來',
      '只用來運送水資源'
    ],
    answer: 2,
    hint: '配合高鐵香港段及機場三跑系統，強化香港作為國際航空樞紐與「一小時生活圈」互聯互通角色。'
  },
  {
    id: 'p6-gs-25',
    subject: 'gs',
    topic: '物質燃燒三要素',
    lang: 'zh-HK',
    q: '火災撲救原理基於破壞「燃燒三角」的三要素：可燃物、氧氣（助燃物）以及什麼？',
    options: ['水蒸氣', '氮氣', '風力', '足夠的燃點溫度（熱能）'],
    answer: 3,
    hint: '火三角三缺一便滅火：移走可燃物（砍隔離帶）、隔絕氧氣（蓋滅／二氧化碳）、降低溫度低於燃點（射水）！'
  },
  {
    id: 'p6-gs-26',
    subject: 'gs',
    topic: '槓桿原理分類（第一、二、三類）',
    lang: 'zh-HK',
    q: '「鑷子（眉鉗）」、「筷子」和「掃把」等工具雖然「費力」，但為何我們仍常使用它們？它們屬於哪類槓桿？',
    options: [
      '第三類槓桿（施力點在支點與重點之間），優點是「省距離／靈活擴大動作幅度」',
      '第二類槓桿，用來省力',
      '第一類槓桿，支點在中間',
      '它們完全沒有支點'
    ],
    answer: 0,
    hint: '分辨三類槓桿核心法「中間是誰？」：支點在中間＝一類（剪刀、搖搖板）；重點在中間＝二類（開瓶器、核桃夾，最省力）；施力點在中間＝三類（筷子、鑷子、魚竿，省距離動作快）！'
  },
  {
    id: 'p6-gs-27',
    subject: 'gs',
    topic: '定滑輪與動滑輪比較',
    lang: 'zh-HK',
    q: '比較學校旗桿頂的「定滑輪」與建築吊機上的「動滑輪」，以下說法哪項正確？',
    options: [
      '定滑輪能省一半力氣',
      '定滑輪只改變施力方向但不省力；動滑輪（理想下）可省一半力，但要拉兩倍繩長',
      '動滑輪既能省力十倍又能省距離',
      '滑輪越多摩擦阻力越小至零'
    ],
    answer: 1,
    hint: '定滑輪＝支點不動，好處是「站在地上向下拉就能升旗」（改方向）；動滑輪隨重物移動，省一半力！'
  },
  {
    id: 'p6-gs-28',
    subject: 'gs',
    topic: '串聯電路 vs 並聯電路',
    lang: 'zh-HK',
    q: '家裡的客廳燈、電視機和雪櫃全部是「並聯 (Parallel)」連接而不是「串聯 (Series)」，最主要原因有兩個，下列哪項最準確？',
    options: [
      '並聯電路可以令所有電器用較小電壓',
      '並聯只需要一條電線走遍全屋',
      '各支路電器可獨立開關運作，一個損壞或關掉不會令其他電器全部停電',
      '串聯電流太大會令燈泡亮十倍'
    ],
    answer: 2,
    hint: '呈分實驗必考：兩盞燈炮「串聯」時拆走一盞，另一盞會立刻熄滅，且亮度比單獨接更暗；「並聯」則各自保持正常亮度及互不影響！'
  },
  {
    id: 'p6-gs-29',
    subject: 'gs',
    topic: '光的折射與鏡片',
    lang: 'zh-HK',
    q: '把一支鉛筆斜插進盛滿清水的玻璃杯中，從側面看覺得鉛筆像在「水面處折斷了一樣」，這是由於什麼現象？',
    options: [
      '水的表面張力把木頭弄彎',
      '光在水中完全消失',
      '杯子放大了鉛筆的影子',
      '光的折射（光線從水進入空氣時速度改變而偏折）'
    ],
    answer: 3,
    hint: '折射應用：水底石頭看起來比實際「淺」（泳池看似比實際淺，不可輕易跳水！）；凸透鏡聚光（老花鏡／放大鏡）、凹透鏡發散（近視鏡）。'
  },
  {
    id: 'p6-gs-30',
    subject: 'gs',
    topic: '近視與遠視矯正鏡片',
    lang: 'zh-HK',
    q: '小六同學若看遠處黑板字體模糊不清（近視），成像焦點落在視網膜前方，應佩戴哪一種鏡片矯正？',
    options: [
      '凹透鏡（發散光線令焦點向後移回視網膜上）',
      '凸透鏡（會聚光線）',
      '平面玻璃鏡',
      '三稜鏡'
    ],
    answer: 0,
    hint: '口訣：「近凹遠凸」——近視眼軸過長焦點在膜前，要用「凹透鏡」發散推後；遠視則用「凸透鏡」聚焦推前。'
  },
  {
    id: 'p6-gs-31',
    subject: 'gs',
    topic: '地球公轉與四季成因',
    lang: 'zh-HK',
    q: '北半球在 6 月至 8 月迎來炎熱夏天，而南半球的澳洲同時期卻正值冬天，根本原因為何？',
    options: [
      '6 月時地球離太陽特別近（其實北半球夏季反而是遠日點！）',
      '地球保持約 23.5° 傾斜地軸繞太陽公轉，使太陽光直射點在南北回歸線間移動',
      '南半球的海水比較冷',
      '地球自轉在夏天會減慢'
    ],
    answer: 1,
    hint: '高頻呈分誤區破除：四季並非因為「地球距離太陽遠近」，而是「地軸傾斜約 23.5° ＋ 繞太陽公轉」導致太陽直射角度不同！'
  },
  {
    id: 'p6-gs-32',
    subject: 'gs',
    topic: '香港立法會與行政架構',
    lang: 'zh-HK',
    q: '根據香港《基本法》，特區政府享有獨立的司法權，而「制定、修改和廢除香港法律、審核通過財政預算」是哪一個機關的主要職權？',
    options: [
      '香港警務處',
      '香港天文台',
      '香港特別行政區立法會',
      '區議會街坊委員會'
    ],
    answer: 2,
    hint: '特區政治架構重點：行政機關（行政長官及特區政府）執行施政；「立法會」負責立法與審批公帑預算；各級法院（終審法院最高）行使獨立司法審判權。'
  },
  {
    id: 'p6-gs-33',
    subject: 'gs',
    topic: '中國歷史朝代順序',
    lang: 'zh-HK',
    q: '以下哪一個中國歷史主要朝代先後次序排列「完全正確」？',
    options: [
      '秦 ➔ 漢 ➔ 宋 ➔ 唐 ➔ 明 ➔ 清',
      '唐 ➔ 秦 ➔ 漢 ➔ 元 ➔ 明 ➔ 清',
      '夏 ➔ 商 ➔ 周 ➔ 漢 ➔ 秦 ➔ 唐',
      '秦 ➔ 漢 ➔ 唐 ➔ 宋 ➔ 元 ➔ 明 ➔ 清'
    ],
    answer: 3,
    hint: '經典記憶口訣：「夏商周、秦兩漢、三國兩晉南北朝、隋唐五代十國、宋元明清」！'
  },
  {
    id: 'p6-gs-34',
    subject: 'gs',
    topic: '酸雨成因與影響',
    lang: 'zh-HK',
    q: '現代都市大量燃燒煤與石油發電、汽車排放廢氣，會釋出二氧化硫與氮氧化物溶於雨水形成「酸雨」，以下哪項不是酸雨帶來的危害？',
    options: [
      '令湖泊海水變酸，危害水生生物',
      '腐蝕大理石古蹟建築與金屬橋樑',
      '酸化土壤阻礙森林植物吸收養分',
      '直接引起臭氧層被氟氯碳化物破壞及火山爆發'
    ],
    answer: 3,
    hint: '區分三大環境問題成因：溫室效應（二氧化碳、甲烷等）、酸雨（二氧化硫、氮氧化物）、臭氧層破洞（雪櫃冷氣舊製冷劑 CFCs）。'
  },
  {
    id: 'p6-gs-35',
    subject: 'gs',
    topic: '熱的傳遞三方式（傳導／對流／輻射）',
    lang: 'zh-HK',
    q: '太陽的巨大熱量能穿過幾乎真空的外太空到達地球溫暖萬物，主要是靠哪一種傳熱方式？',
    options: ['輻射 (Radiation)', '傳導 (Conduction)', '對流 (Convection)', '蒸發 (Evaporation)'],
    answer: 0,
    hint: '傳導需直接接觸（金屬最快）；對流需流體（液體／氣體循環）；唯獨「輻射」不需任何介質即可在真空傳熱！'
  },
  {
    id: 'p6-gs-36',
    subject: 'gs',
    topic: '對流應用（冷氣與暖爐安裝高度）',
    lang: 'zh-HK',
    q: '課室裡冷氣機通常裝在牆壁高處，而冬天的電暖爐卻放在地板低處，背後運用了什麼科學原理？',
    options: [
      '高處的電線比較長',
      '冷空氣密度較高會下沉，熱空氣密度較低會上升，藉此形成全室空氣對流',
      '冷氣機太重放在高處較美觀',
      '暖爐怕吹風所以要放地下'
    ],
    answer: 1,
    hint: '對流方向必考：熱升冷降！冷氣機頂部吹冷氣向下沉，同時把下面熱空氣推上升再製冷，令全室快冷均勻！'
  },
  {
    id: 'p6-gs-37',
    subject: 'gs',
    topic: '科學探究：金屬生鏽條件',
    lang: 'zh-HK',
    q: '科學實驗將三枚相同新鐵釘分別放入：① 裝自來水敞口試管；② 裝煮沸水（趕走空氣）並以油封住水面；③ 放乾燥劑密封。幾天後哪一支鐵釘生鏽最嚴重？',
    options: [
      '第②支（油封煮沸水）',
      '第③支（乾燥密封空氣）',
      '第①支（同時接觸「水」和「氧氣／空氣」）',
      '三支生鏽程度一模一樣'
    ],
    answer: 2,
    hint: '鐵生鏽缺一不可的兩大條件：「水」＋「氧氣（空氣）」！第②支缺氧，第③支缺水；塗油漆、電鍍即為隔絕水與空氣防鏽。'
  },
  {
    id: 'p6-gs-38',
    subject: 'gs',
    topic: '電磁鐵磁力因素',
    lang: 'zh-HK',
    q: '做電磁鐵實驗時，如果想讓纏繞鐵釘的線圈吸起「更多」大頭針（增強磁力），以下哪個做法有效？',
    options: [
      '減少串聯乾電池數目',
      '把鐵釘換成塑膠棒作為鐵芯',
      '減少線圈繞數',
      '增加乾電池串聯數目（增大電流）或增加線圈繞的圈數'
    ],
    answer: 3,
    hint: '電磁鐵優勢（相比永久磁石）：通斷電可控開關、電流方向決定磁極 N/S、增加電流／線圈圈數即可隨時調大磁力！'
  },
  {
    id: 'p6-gs-39',
    subject: 'gs',
    topic: '物質溶解與飽和溶液',
    lang: 'zh-HK',
    q: '小欣想用最短時間把一顆冰糖完全溶解在水裡，以下哪組操作組合最快？',
    options: [
      '先磨碎成糖粉 ＋ 用較高溫度熱水 ＋ 用玻璃棒不斷攪拌',
      '保持大塊冰糖 ＋ 冰水 ＋ 完全靜置不動',
      '先磨碎 ＋ 冰水 ＋ 靜置不動',
      '整塊冰糖 ＋ 放進雪櫃裡攪拌'
    ],
    answer: 0,
    hint: '加速固體溶解三大法寶：提高水溫、增大接觸表面積（磨碎）、攪拌加速微粒擴散！'
  },
  {
    id: 'p6-gs-40',
    subject: 'gs',
    topic: '食物營養素功能',
    lang: 'zh-HK',
    q: '哪一種主要營養素負責建構及修補身體肌肉、骨骼與器官細胞組織（常見於魚、瘦肉、雞蛋、黃豆）？',
    options: ['碳水化合物', '蛋白質', '膳食纖維', '反式脂肪'],
    answer: 1,
    hint: '營養素分工表：碳水化合物／脂肪供能；「蛋白質」修補生長；維生素與礦物質調節機能防病（鈣護骨、鐵防貧血）；膳食纖維促進腸道蠕動防便秘。'
  },
  {
    id: 'p6-gs-41',
    subject: 'gs',
    topic: '疫苗與人體免疫力',
    lang: 'zh-HK',
    q: '學校安排小六同學接種季節性流感疫苗或加強劑，疫苗如何在體內發揮保護作用？',
    options: [
      '疫苗直接變成抗生素殺死所有細菌',
      '疫苗令體溫永久升至 40°C 燒死病毒',
      '利用減毒／滅活抗原刺激免疫系統預先產生抗體和記憶細胞',
      '把皮膚變厚十倍阻擋所有空氣'
    ],
    answer: 2,
    hint: '疫苗並非「直接消滅病菌的藥」，而是像軍事演習般訓練白血球記住病原體特徵，真病毒入侵時迅速釋出抗體！'
  },
  {
    id: 'p6-gs-42',
    subject: 'gs',
    topic: '中國近現代歷史關鍵事件',
    lang: 'zh-HK',
    q: '1842 年清朝政府在鴉片戰爭戰敗後，被迫與英國簽訂中國近代史上第一個不平等條約，割讓香港島，這份條約叫什麼？',
    options: ['《馬關條約》', '《辛丑條約》', '《北京條約》', '《南京條約》'],
    answer: 3,
    hint: '香港史時間線：1842《南京條約》（割讓港島）➔ 1860《北京條約》（割讓九龍界限街以南）➔ 1898《展拓香港界址專條》（租借新界99年）➔ 1997年7月1日香港回歸祖國！'
  },
  {
    id: 'p6-gs-43',
    subject: 'gs',
    topic: '香港經濟四大支柱',
    lang: 'zh-HK',
    q: '傳統上被公認為香港經濟「四大支柱產業」的是哪四項？',
    options: [
      '金融服務業、貿易及物流業、旅遊業、專業及工商業支援服務業',
      '農業耕種、煤礦開採、木材伐木、捕鯨業',
      '重型鋼鐵廠、遠洋漁船製造、汽車重組、紡織工場',
      '畜牧業、採鹽業、造船廠、陶瓷工業'
    ],
    answer: 0,
    hint: '除「四大傳統支柱」外，香港近年亦重點推進「創科（數碼港／科學園）」、「綠色金融」及「文化藝術樞紐」等新興產業。'
  },
  {
    id: 'p6-gs-44',
    subject: 'gs',
    topic: '氣壓應用與大氣壓力',
    lang: 'zh-HK',
    q: '我們能用吸管把飲料吸入口中、而且牆壁上的橡膠吸盤能緊緊貼在平滑玻璃磚上不會掉下，背後的物理力量來自：',
    options: [
      '飲料自己有向上的浮力',
      '大氣壓力（吸走內部空氣使氣壓減小，外面較強的大氣壓力便把液體壓上／把吸盤壓緊）',
      '萬有引力突然向上推',
      '靜電永久把塑膠吸住'
    ],
    answer: 1,
    hint: '大氣壓力無處不在（並非真空本身有吸力，而是外圍高氣壓向低氣壓推壓！）。'
  },
  {
    id: 'p6-gs-45',
    subject: 'gs',
    topic: '物體沉浮與密度原理',
    lang: 'zh-HK',
    q: '一隻重幾萬噸的鋼鐵遠洋貨輪（鋼密度比水大得多），為什麼能安全浮在維多利亞港海面上？',
    options: [
      '船底塗了不會受地心吸力影響的油漆',
      '維多利亞港的水密度比鉛還大',
      '船身造得空心寬大，排開極大體積的海水，使整體「平均密度」小於海水並產生足夠浮力',
      '輪船開動引擎時就能飛起來'
    ],
    answer: 2,
    hint: '阿基米德浮力原理＋平均密度：實心鋼塊沉底，但造成空心船殼包含大量空氣，總平均密度小於水便上浮（潛水艇也是靠水艙排／吸海水改變重量控制浮沉！）。'
  },
  {
    id: 'p6-gs-46',
    subject: 'gs',
    topic: '香港四大天文氣象警告',
    lang: 'zh-HK',
    q: '香港天文台發出「黃、紅、黑」三級暴雨警告信號時，分別以香港廣泛地區每小時錄得雨量超過多少毫米作為標準？',
    options: [
      '黃 10mm / 紅 20mm / 黑 30mm',
      '黃 50mm / 紅 100mm / 黑 150mm',
      '黃 15mm / 紅 35mm / 黑 60mm',
      '黃 30mm / 紅 50mm / 黑 70mm'
    ],
    answer: 3,
    hint: '香港暴雨三色記憶數：30（黃雨）、50（紅雨）、70（黑雨）毫米／小時！'
  },
  {
    id: 'p6-gs-47',
    subject: 'gs',
    topic: '可持續發展目標 (SDGs) 與垃圾收費/減廢',
    lang: 'zh-HK',
    q: '香港推廣環保減廢「四用原則 (4Rs)」比過去「三用」多出一個重要環保步驟，這四個原則次序概念包括減少、重用、循環再造及：',
    options: [
      '替代使用 (Replace)',
      '全部填海堆填',
      '立即焚燒排放',
      '盡量丟棄 (Throw)'
    ],
    answer: 0,
    hint: '環保「4Rs」：Reduce（減少使用）、Reuse（物盡其用／重用）、Recycle（循環再造）、Replace（替代使用，如自備餐盒替代即棄塑膠！）。'
  },
  {
    id: 'p6-gs-48',
    subject: 'gs',
    topic: '太陽系八大行星排序',
    lang: 'zh-HK',
    q: '按距離太陽「由近至遠」排列，位於太陽系最內側及作為我們家園的地球分別排第幾？',
    options: [
      '水星第 1，地球第 2',
      '水星第 1，金星第 2，地球第 3（後面為火星、木星、土星、天王星、海王星）',
      '金星第 1，地球第 3',
      '火星第 1，水星第 4'
    ],
    answer: 1,
    hint: '行星口訣：「水金地火，木土天海」！冥王星自 2006 年起已被重新歸類為「矮行星」而非八大行星。'
  },
  {
    id: 'p6-gs-49',
    subject: 'gs',
    topic: '防騙與網絡安全',
    lang: 'zh-HK',
    q: '若收到聲稱「銀行或快遞公司」的釣魚短訊，要求你點擊陌生網址並立即輸入「一次過密碼 (OTP)」，最正確做法是什麼？',
    options: [
      '快點把 OTP 輸入以免帳戶被凍結',
      '轉發該條可疑連結給所有同學測試',
      '切勿點擊不明連結或透露 OTP，直接透過官方 App／香港警方「防騙視伏器」查證',
      '回覆對方提供身份證照片核對'
    ],
    answer: 2,
    hint: '資訊素養必考：正當機構不會用陌生短訊連結索取 OTP 或銀行密碼；可用香港警方「防騙視伏器 (Scameter)」查驗網址電話！'
  },
  {
    id: 'p6-gs-50',
    subject: 'gs',
    topic: '智慧城市與物聯網 (IoT)',
    lang: 'zh-HK',
    q: '香港街頭「智慧燈柱」及商場洗手間餘位感應系統能即時將收集到的空氣質素、車流與人流數據傳回雲端平台自動調控，這屬於哪項核心創科應用？',
    options: [
      '蒸汽機革命',
      '算盤珠算系統',
      '純手工登記制度',
      '物聯網 (Internet of Things, IoT) 與大數據分析'
    ],
    answer: 3,
    hint: '感應器 (Sensors) ＋ 網絡即時傳輸數據 ＋ 自動智能決策 ＝ 物聯網 (IoT) 智慧城市核心概念。'
  },
  {
    id: 'p6-gs-51',
    subject: 'gs',
    topic: 'Band 1 科學探究（公平測試變因控制）',
    lang: 'zh-HK',
    q: '小朗想知道「土壤濕度」會不會影響綠豆發芽速度，設計了實驗組 A 和 B。為了符合「公平測試」，以下哪項條件設計才真正正確？',
    options: [
      'A、B 的溫度、光照、綠豆品種和數量全部相同，只有「澆水量（濕度）」不同',
      'A 放陽光下每日澆水 50 mL；B 放雪櫃裡完全不澆水',
      'A 用 20 粒綠豆放泥土；B 用 5 粒紅豆放棉花',
      '同時改變土壤種類、溫度和水量三個變數'
    ],
    answer: 0,
    hint: 'Band 1 科學實驗核心：「公平測試」一次只能改變「一個自變數（獨立變數：土壤濕度）」，其餘所有控制變數（溫度、種子、光線）必須嚴格保持完全一致！'
  },
  {
    id: 'p6-gs-52',
    subject: 'gs',
    topic: 'Band 1 日食與月食天體排列',
    lang: 'zh-HK',
    q: '發生罕見的「日食」與「月食」時，日、地、月三者連成一線，請問「在中間」擋住光線的分別是誰？',
    options: [
      '日食是地球在中間；月食是月球在中間',
      '日食是「月球」在日地之間；月食是「地球」在日月之間',
      '兩次都是太陽跑到地球和月球中間',
      '兩次都是地球在最右邊'
    ],
    answer: 1,
    hint: '畫圖秒殺：日食＝太陽—月球—地球（發生在農曆初一「朔」）；月食＝太陽—地球—月球（發生在農曆十五「望」），兩者都證明「光沿直線傳播」！'
  },
  {
    id: 'p6-gs-53',
    subject: 'gs',
    topic: 'Band 1 月相變化成因',
    lang: 'zh-HK',
    q: '農曆初一新月、初七上弦月、十五滿月……月球本身其實不會發光，為何從地球看出去月相每個月有盈虧圓缺變化？',
    options: [
      '太陽每天發出的光芒強弱不同',
      '地球的影子每晚遮住一半月球（這是月食，不是日常月相！）',
      '月球繞地球公轉時，日、地、月相對位置改變，令我們見到月球被太陽照亮一面的不同角度比例',
      '月球表面的石頭每月改變顏色'
    ],
    answer: 2,
    hint: '高小呈分超級陷阱：平常每月十五的圓缺變化（月相）是因為「月球繞地公轉時反光角度變化」，「絕對不是」地球影子遮住（地球影子遮住那叫「月食」）！'
  },
  {
    id: 'p6-gs-54',
    subject: 'gs',
    topic: 'Band 1 黑白色吸收輻射熱（太陽能熱水器）',
    lang: 'zh-HK',
    q: '太陽能熱水器集熱板及儲水箱外面通常塗成「深黑色」，而油罐車車身和香港部分樓宇天台則常塗上「銀白色」，背後原理是：',
    options: [
      '黑色比較不容易折斷',
      '白色只在夜晚才反射熱量',
      '黑色表面反光能力最強',
      '深色／粗糙表面吸收（與放出）熱輻射最強；淺色／光滑表面反射大部分熱輻射、吸熱最慢'
    ],
    answer: 3,
    hint: '這亦解釋了為何「救生急救保溫錫紙（太空毯）」要用亮銀色光滑內層——把人體輻射熱反射回體內防止失溫！'
  },
  {
    id: 'p6-gs-55',
    subject: 'gs',
    topic: 'Band 1 溫室效應與全球暖化對策',
    lang: 'zh-HK',
    q: '大氣層原本需要適量「溫室氣體」令地球維持宜居溫度（約 15°C），但過度排放二氧化碳與甲烷會加劇全球暖化。請問香港訂立了於哪一年實現「碳中和」的長遠氣候目標？',
    options: [
      '2050 年前',
      '2025 年底',
      '2150 年',
      '1997 年'
    ],
    answer: 0,
    hint: '香港特區《香港氣候行動藍圖 2050》提出四大減碳策略（淨零發電、節能綠建、綠色運輸、全民減廢），力爭於 2050 年前實現「碳中和」（國家目標則為 2030 碳達峰、2060 碳中和）。'
  },
  {
    id: 'p6-gs-56',
    subject: 'gs',
    topic: 'Band 1 中國航天科技成就',
    lang: 'zh-HK',
    q: '關於中國航天成就，以下哪一項工程代號與任務的配對是「完全正確」的？',
    options: [
      '「神舟系列」＝火星著陸巡視探測',
      '「天宮」＝中國載人空間站；「嫦娥系列」＝探月工程；「北斗」＝全球衛星導航系統',
      '「祝融號」＝載人飛船返回艙',
      '「長征系列」＝深海載人潛水器'
    ],
    answer: 1,
    hint: '航天明星逐個數：神舟＝載人飛船；天宮＝太空站；嫦娥＝探月工程（嫦娥六號更首創月球背面採樣返回）；天問／祝融＝探火工程；北斗＝衛星導航；長征＝運載火箭！'
  },
  {
    id: 'p6-gs-57',
    subject: 'gs',
    topic: 'Band 1 人體骨骼與肌肉協作原理',
    lang: 'zh-HK',
    q: '當我們彎曲手臂舉起書包（屈肘動作）時，上臂前方的「二頭肌」和後方的「三頭肌」會怎樣協調運作？',
    options: [
      '二頭肌舒張、三頭肌同時舒張',
      '兩組肌肉同時劇烈收縮拉扯',
      '二頭肌「收縮拉緊」、三頭肌「放鬆舒張」（拮抗肌成對配合）',
      '只有骨骼自己彎曲，肌肉完全不動'
    ],
    answer: 2,
    hint: '肌肉只能「收縮產生拉力」而不能主動伸長推動，因此必成對合作：屈肘時二頭肌收縮、三頭肌舒張；伸直時則相反！'
  },
  {
    id: 'p6-gs-58',
    subject: 'gs',
    topic: 'Band 1 槓桿力臂換算（科學計算）',
    lang: 'zh-HK',
    q: '把一支均勻直尺中心放在支點上保持水平平衡。如果在左邊距離支點 10 cm 處掛上 60 g 砝碼，右邊距離支點 15 cm 處應掛上多重砝碼才可保持平衡？',
    options: ['30 g', '40 g', '60 g', '90 g'],
    answer: 1,
    hint: '槓桿平衡公式：「左邊力 × 左邊臂 ＝ 右邊力 × 右邊臂」！60 × 10 ＝ W × 15 ➔ 600 ÷ 15 ＝ 40 g！'
  },
  {
    id: 'p6-gs-59',
    subject: 'gs',
    topic: 'Band 1 物理變化 vs 化學變化',
    lang: 'zh-HK',
    q: '以下四個日常變化中，哪一個屬於「產生了全新物質、不可輕易還原」的化學變化？',
    options: [
      '把冰塊融化成液態水再煮沸成水蒸氣',
      '把整張白紙撕成碎紙片',
      '把糖攪拌溶於清水之中',
      '把生雞蛋煎熟或把木柴燃燒變成灰燼與煙'
    ],
    answer: 3,
    hint: '物理變化僅改變形狀或固／液／氣狀態（如三態變化、溶解、折紙）；「化學變化」生成了無法簡單恢復的新物質（燃燒、生鏽、食物腐敗或煮熟蛋白質變性）。'
  },
  {
    id: 'p6-gs-60',
    subject: 'gs',
    topic: 'Band 1 熱脹冷縮工程細節',
    lang: 'zh-HK',
    q: '香港港鐵路軌接駁處以及大型行車橋樑路面連接處，設計時都會刻意留有一條「伸縮縫隙（Expansion Gap）」，目的是什麼？',
    options: [
      '讓鋼軌與橋身在炎夏受熱膨脹時有空間伸展，防止拱起變形發生事故',
      '方便下雨時雨水更快流進地底',
      '為了節省建橋時使用的鋼材',
      '令列車行駛時發出「喀嚓喀嚓」節奏聲'
    ],
    answer: 0,
    hint: '固、液、氣體多數會「熱脹冷縮」（唯獨水在 4°C 至 0°C 結冰時會反常膨脹！這亦是裝滿水玻璃瓶放冰格會爆裂的原因）。'
  },
  {
    id: 'p6-gs-61',
    subject: 'gs',
    topic: 'Band 1 水循環與生態微氣候',
    lang: 'zh-HK',
    q: '在大自然水循環裡，除了海洋湖泊水分「蒸發」之外，陸地森林植物葉片透過哪個生理過程也能向大氣釋出大量水蒸氣？',
    options: ['凝固作用', '蒸騰作用（透過葉背氣孔散發水蒸氣）', '沈澱作用', '風化作用'],
    answer: 1,
    hint: '蒸騰作用 (Transpiration) 不但幫助大樹將根部水分與礦物質抽到數十米高樹冠，還像天然冷氣機為城市降溫！'
  },
  {
    id: 'p6-gs-62',
    subject: 'gs',
    topic: 'Band 1 植物受粉與散播種子',
    lang: 'zh-HK',
    q: '蒲公英種子長有輕柔的白色絨毛傘狀結構，而椰子果實則有厚實富纖維的外殼，這兩種植物分別主要依賴什麼媒介散播種子？',
    options: [
      '蒲公英靠水流；椰子靠動物吃下排泄',
      '蒲公英靠自身彈力炸開；椰子靠蜜蜂採蜜',
      '蒲公英靠風力吹送；椰子靠水流漂浮到遠方海島',
      '兩者都只靠人類人工種植'
    ],
    answer: 2,
    hint: '四大散播種子特徵配對：風力（輕、羽翼或傘毛：蒲公英、楓樹）；水流（浮水纖維外殼：椰子、蓮子）；動物（鉤刺如鬼針草，或鮮甜多汁果肉）；自力彈射（乾燥開裂豆莢：鳳仙花、羊蹄甲）。'
  },
  {
    id: 'p6-gs-63',
    subject: 'gs',
    topic: 'Band 1 血液成分四大功能',
    lang: 'zh-HK',
    q: '傷口流血不久後會自動結痂止血，主要歸功於血液中的哪一種微細成分？',
    options: [
      '紅血球（負責攜帶氧氣）',
      '白血球（負責吞噬病原體與免疫防禦）',
      '汗腺液體',
      '血小板（負責幫助血液凝固止血）'
    ],
    answer: 3,
    hint: '血液四大成分必清：紅血球（帶氧給血紅蛋白）、白血球（抗敵殺菌）、血小板（凝血止血）、血漿（淡黃色液體運輸養分與廢物）。'
  },
  {
    id: 'p6-gs-64',
    subject: 'gs',
    topic: 'Band 1 光的色散（彩虹與三稜鏡）',
    lang: 'zh-HK',
    q: '太陽光（白光）穿過三稜鏡後會分解成紅、橙、黃、綠、藍、靛、紫七種顏色（色散），其中哪一種色光折射偏轉角度最小（位於最外側）？',
    options: [
      '紅光偏折最小，紫光偏折最大',
      '紫光偏折最小，紅光偏折最大',
      '七種色光完全走同一條角度',
      '只有綠色光能穿過三稜鏡'
    ],
    answer: 0,
    hint: '色散順序口訣：「紅橙黃綠藍靛紫」——波長最長的「紅光」偏折最少在最外邊；「紫光」折射偏折角度最大！'
  },
  {
    id: 'p6-gs-65',
    subject: 'gs',
    topic: 'Band 1 國際機構縮寫識別',
    lang: 'zh-HK',
    q: '推動全球抗疫指導與公共衛生標準的「世界衛生組織」，以及專責全球兒童教育與生存福利的機構，英文縮寫分別是：',
    options: [
      'WTO 和 IMF',
      'WHO 和 UNICEF',
      'UNESCO 和 IOC',
      'WWF 和 NASA'
    ],
    answer: 1,
    hint: '重要國際組織必背：WHO（世界衛生組織）、UNICEF（聯合國兒童基金會）、UNESCO（教科文組織）、WTO（世界貿易組織）、WWF（世界自然基金會）。'
  },
  {
    id: 'p6-gs-66',
    subject: 'gs',
    topic: 'Band 1 中國改革開放與大灣區',
    lang: 'zh-HK',
    q: '中國於 1978 年啟動改革開放後，緊鄰香港並由昔日小漁村奇蹟崛起成為中國「科技創新之都」的首批經濟特區城市是哪裡？',
    options: ['拉薩', '哈爾濱', '深圳', '太原'],
    answer: 2,
    hint: '港深雙城協力推動「粵港澳大灣區」國際科技創新中心建設（河套深港科技創新合作區正是兩地聯動熱點）。'
  },
  {
    id: 'p6-gs-67',
    subject: 'gs',
    topic: 'Band 1 實驗安全與量度誤差',
    lang: 'zh-HK',
    q: '在科學實驗室用量筒讀取清水體積（如 45 mL）時，正確的視線與觀察液面位置方法應該是：',
    options: [
      '由上向下斜望液體頂邊',
      '拿在空中搖晃著仰視讀取',
      '只看量筒最高貼壁處的邊緣',
      '將量筒置於水平桌面，眼睛與凹液面「最低點」保持同一水平高度讀取'
    ],
    answer: 3,
    hint: '仰視讀數偏小、俯視讀數偏大（視差誤差）！必須水平放置並對準「凹液面 (Meniscus) 最低點」。'
  },
  {
    id: 'p6-gs-68',
    subject: 'gs',
    topic: 'Band 1 神經系統反應分類（條件反射 vs 隨意動作）',
    lang: 'zh-HK',
    q: '手指不小心碰到滾燙熱茶杯時，往往在大腦還未感到痛楚前就本能瞬間縮手，這保護性反應主要由哪裡迅速發出指令？',
    options: [
      '脊髓（不經大腦思考的快速反射弧）',
      '心臟瓣膜',
      '胃部平滑肌',
      '耳蝸聽覺神經'
    ],
    answer: 0,
    hint: '急迫避險縮手或膝跳反射由「脊髓」毫秒級完成，比經「大腦」思考的隨意動作快得多，減低燙傷損害！'
  },
  {
    id: 'p6-gs-69',
    subject: 'gs',
    topic: 'Band 1 香港法定貨幣發行機制',
    lang: 'zh-HK',
    q: '目前香港的港元紙幣除政府發行 10 元膠鈔外，其餘面額（\$20 至 \$1000）主要由哪三家指定「發鈔銀行」獲授權發行？',
    options: [
      '香港賽馬會、港鐵公司、中華電力',
      '匯豐銀行、渣打銀行、中國銀行（香港）',
      '只有香港金融管理局單獨印製全套紙幣',
      '恒生銀行、東亞銀行、花旗銀行'
    ],
    answer: 1,
    hint: '香港特別鈔票機制：香港金管局監管聯繫匯率並發行硬幣及 10 元鈔票；三大發鈔銀行為「匯豐、渣打、中銀香港」！'
  },
  {
    id: 'p6-gs-70',
    subject: 'gs',
    topic: 'Band 1 生態保育與外來入侵物種',
    lang: 'zh-HK',
    q: '隨意把外來寵物（例如巴西龜或福壽螺）放生到香港郊野水塘或濕地，會造成什麼嚴重生態後果？',
    options: [
      '令所有香港本地魚類變聰明',
      '立刻把污水過濾變清澈',
      '因缺乏天敵而大量繁殖，搶佔食物棲地並威脅本地原生瀕危物種生存',
      '完全沒有任何生態影響'
    ],
    answer: 2,
    hint: '愛護動物不要「亂放生」！外來入侵物種會破壞食物網平衡，甚至攜帶新病原體危及本地生態（香港特有種如盧氏小樹蛙、香港蠑螈等）。'
  },
  {
    id: 'p6-gs-71',
    subject: 'gs',
    topic: 'Band 1 電學計算概念（功率與安全電流）',
    lang: 'zh-HK',
    q: '家居電器插頭內部裝有一支「保險絲（Fuse）」，一旦發生短路引致電流異常劇增時，它怎樣保護家居安全？',
    options: [
      '自動為電器加速充電',
      '發出音樂提醒大家關燈',
      '將直流電轉成超高壓電',
      '內部低熔點細金屬絲會迅速發熱熔斷，自動切斷整個電路防止火災'
    ],
    answer: 3,
    hint: '保險絲選用溶點較低的合金線，當電流超額時比電線更快熔斷以切斷電源；現代家居總電箱則常配「跳掣」（斷路器 MCB 與漏電斷路器 RCD）。'
  },
  {
    id: 'p6-gs-72',
    subject: 'gs',
    topic: 'Band 1 基因與生物遺傳',
    lang: 'zh-HK',
    q: '我們身上如單／雙眼皮、血型或捲舌能力等特徵會由父母傳給下一代，攜帶這些遺傳密碼的物質主要位於細胞核的：',
    options: [
      '染色體與 DNA（脫氧核糖核酸）',
      '細胞膜脂肪層',
      '植物葉綠素顆粒',
      '血管內的鈣質'
    ],
    answer: 0,
    hint: '細胞核內的染色體承載基因 (DNA)，決定遺傳性狀；而疤痕、運動鍛煉肌肉、讀書知識則屬於「後天習得」，不會直接遺傳。'
  },
  {
    id: 'p6-gs-73',
    subject: 'gs',
    topic: 'Band 1 地震成因與防災應變',
    lang: 'zh-HK',
    q: '地球岩石圈並非完整一塊，而是由多塊「板塊」拼成（例如環太平洋地震帶）。若身處室內突然遭遇強烈地震，最科學的自救護身口訣是什麼？',
    options: [
      '立刻跑入升降機按大堂',
      '「伏下、掩護、穩住（Drop, Cover, Hold on）」躲於堅固書桌下護住頭頸，遠離玻璃窗',
      '立刻衝到陽台外邊緣向下看',
      '站在吊燈和重型書櫃正下方'
    ],
    answer: 1,
    hint: '板塊擠壓錯動釋放能量引發地震或海嘯；切忌用升降機逃生或站在玻璃幕牆／高大書櫃旁！'
  },
  {
    id: 'p6-gs-74',
    subject: 'gs',
    topic: 'Band 1 食品保存法科學原理',
    lang: 'zh-HK',
    q: '食品工業常使用「真空包裝」、「巴斯德消毒（加熱消毒）」及「鹽醃／製成乾貨」保存食物，背後共同目的是破壞微生物（細菌／黴菌）繁殖需要的哪些條件？',
    options: [
      '讓食物變得更好看',
      '增加食物裡的細菌氧氣供應',
      '抽走氧氣、用高溫殺菌或脫去水分，抑制微生物生長繁殖',
      '純粹增加食物的重量'
    ],
    answer: 2,
    hint: '微生物大量繁殖需要「適宜溫度、水分、養分、氧氣（大多數）」；雪櫃低溫只是「減慢」而非完全殺死細菌，解凍熟食仍須徹底翻熱！'
  },
  {
    id: 'p6-gs-75',
    subject: 'gs',
    topic: 'Band 1 國家憲法日與基本法關係',
    lang: 'zh-HK',
    q: '關於《中華人民共和國憲法》與《香港特別行政區基本法》之間的法律關係，以下哪一句描述最正確？',
    options: [
      '《基本法》由香港法庭單獨訂立，與國家憲法無關',
      '國家憲法在香港特別行政區完全不具效力',
      '《基本法》的法律地位高於國家憲法',
      '《憲法》是國家根本大法，是制定《基本法》的立法依據和效力來源（「母法與子法」關係）'
    ],
    answer: 3,
    hint: '高小憲法與基本法重點：每年 12 月 4 日為「國家憲法日」；憲法根據第 31 條授權設立特別行政區並制定《基本法》，兩者共同構成香港的憲制基礎。'
  }
];

// Assign 3-Star Difficulty to all 300 curated questions (1..25 -> 1★基礎固本, 26..50 -> 2★呈分實戰, 51..75 -> 3★Band 1 挑戰)
(function assignDifficultyStars() {
  const seenPerSubject = { chinese: 0, english: 0, math: 0, gs: 0 };
  window.P6_QUESTIONS.forEach((q) => {
    const idx = seenPerSubject[q.subject] || 0;
    seenPerSubject[q.subject] = idx + 1;
    q.stars = idx < 25 ? 1 : idx < 50 ? 2 : 3;
  });
})();

// ==================== Infinite Procedural HK P.6 SSPA Question Generator ====================
window.P6QuestionGenerator = (function () {
  let seq = 0;

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function makeUniqueOptions(correctStr, candidates, fallbackFn) {
    const seen = new Set([correctStr]);
    const list = [correctStr];
    for (const c of candidates) {
      const str = String(c);
      if (!seen.has(str)) {
        seen.add(str);
        list.push(str);
        if (list.length === 4) break;
      }
    }
    let guard = 0;
    while (list.length < 4 && guard < 40) {
      guard += 1;
      const fb = String(fallbackFn(guard));
      if (!seen.has(fb)) {
        seen.add(fb);
        list.push(fb);
      }
    }
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return {
      options: list,
      answer: list.indexOf(correctStr)
    };
  }

  // 1★: Linear Equation & Percentage Basic
  function genMathEquation() {
    const x = randInt(4, 16);
    const a = randInt(2, 6);
    const b = randInt(3, 18);
    const addMode = Math.random() < 0.5;
    const rhs = addMode ? a * x + b : a * x - b;
    const signStr = addMode ? `+ ${b}` : `− ${b}`;
    const opt = makeUniqueOptions(
      `${x}`,
      [`${x + 2}`, `${Math.max(1, x - 2)}`, `${x + a}`, `${rhs}`],
      (g) => `${x + g * 3}`
    );
    return {
      subject: 'math',
      topic: '無限題庫 · 代數方程',
      lang: 'zh-HK',
      stars: 1,
      q: `解代數方程：${a}x ${signStr} ＝ ${rhs}，請問 x 等於多少？`,
      options: opt.options,
      answer: opt.answer,
      hint: `先將常數項 ${signStr} 移至右方：${a}x ＝ ${rhs} ${addMode ? '−' : '+'} ${b} ＝ ${a * x}，再兩邊除以 ${a} 得 x ＝ ${x}！`
    };
  }

  function genMathPercentOf() {
    const base = pick([120, 160, 200, 240, 320, 400, 500]);
    const pct = pick([15, 25, 35, 45, 65, 75]);
    const ans = (base * pct) / 100;
    const opt = makeUniqueOptions(
      `${ans}`,
      [`${ans + 10}`, `${ans - 10}`, `${base - ans}`, `${ans + 20}`],
      (g) => `${ans + g * 8}`
    );
    return {
      subject: 'math',
      topic: '無限題庫 · 百分數應用',
      lang: 'zh-HK',
      stars: 1,
      q: `圖書館購置了 ${base} 本參考書，其中 ${pct}% 已分配到高年級書架，已分配多少本？`,
      options: opt.options,
      answer: opt.answer,
      hint: `計算 ${base} × ${pct}% ＝ ${base} × ${pct / 100} ＝ ${ans} 本！`
    };
  }

  // 2★: Discount Reverse / Speed / Displacement
  function genMathDiscountReverse() {
    const orig = pick([200, 250, 300, 350, 400, 450, 500, 600]);
    const rate = pick([70, 75, 80, 90]);
    const sale = (orig * rate) / 100;
    const rateTxt = rate === 75 ? '七五折' : rate === 70 ? '七折' : rate === 80 ? '八折' : '九折';
    const opt = makeUniqueOptions(
      `$${orig}`,
      [`$${sale}`, `$${orig - 40}`, `$${orig + 50}`, `$${Math.round(sale * (2 - rate / 100))}`],
      (g) => `$${orig + g * 30}`
    );
    return {
      subject: 'math',
      topic: '無限題庫 · 折後逆推原價',
      lang: 'zh-HK',
      stars: 2,
      q: `一件運動外套以「${rateTxt}」發售，折後實付 $${sale}，這件外套的原價是多少？`,
      options: opt.options,
      answer: opt.answer,
      hint: `反求原價必須用「除法」：原價 ＝ 折後價 ÷ ${rate}% ＝ ${sale} ÷ ${rate / 100} ＝ $${orig}！`
    };
  }

  function genMathDisplacement() {
    const L = pick([20, 25, 30]);
    const W = pick([15, 20]);
    const rise = randInt(2, 5);
    const vol = L * W * rise;
    const opt = makeUniqueOptions(
      `${vol} cm³`,
      [`${L * W} cm³`, `${vol + L * W} cm³`, `${Math.max(100, vol - L * W)} cm³`],
      (g) => `${vol + g * 150} cm³`
    );
    return {
      subject: 'math',
      topic: '無限題庫 · 排水法體積',
      lang: 'zh-HK',
      stars: 2,
      q: `長 ${L} cm、闊 ${W} cm 的長方體水箱放入一塊模型後完全沒頂，水位上升了 ${rise} cm（無水溢出），模型的體積是多少？`,
      options: opt.options,
      answer: opt.answer,
      hint: `浸沒物體體積 ＝ 水箱底面積 × 水位上升高度 ＝ ${L} × ${W} × ${rise} ＝ ${vol} cm³！`
    };
  }

  function genMathSpeedUnit() {
    const ms = pick([5, 10, 15, 20, 25, 30]);
    const kmh = ms * 3.6;
    const opt = makeUniqueOptions(
      `${kmh} km/h`,
      [`${ms * 2} km/h`, `${ms * 6} km/h`, `${kmh + 18} km/h`],
      (g) => `${kmh + g * 12} km/h`
    );
    return {
      subject: 'math',
      topic: '無限題庫 · 速率換算',
      lang: 'zh-HK',
      stars: 2,
      q: `一輛電動列車的行駛速率是每秒 ${ms} 米 (${ms} m/s)，相等於每小時多少公里 (km/h)？`,
      options: opt.options,
      answer: opt.answer,
      hint: `記住換算捷徑：m/s 換 km/h 乘以 3.6 ➔ ${ms} × 3.6 ＝ ${kmh} km/h！`
    };
  }

  // 3★: Band 1 Semi-circle perimeter / Round-trip Average Speed / Profit Chain
  function genMathSemicirclePerimeter() {
    const r = pick([5, 10, 15, 20]);
    const perim = Number((3.14 * r + 2 * r).toFixed(2));
    const arcOnly = Number((3.14 * r).toFixed(2));
    const fullCircle = Number((2 * 3.14 * r).toFixed(2));
    const opt = makeUniqueOptions(
      `${perim} cm`,
      [`${arcOnly} cm`, `${fullCircle} cm`, `${arcOnly + r} cm`],
      (g) => `${(perim + g * 6).toFixed(1)} cm`
    );
    return {
      subject: 'math',
      topic: '無限題庫 · 半圓周界陷阱',
      lang: 'zh-HK',
      stars: 3,
      q: `一個半徑為 ${r} cm 的半圓形模型，取 π ＝ 3.14，它的總周界是多少 cm？`,
      options: opt.options,
      answer: opt.answer,
      hint: `半圓周界 ＝ 圓弧 (πr) ＋ 底邊直徑 (2r) ＝ 3.14×${r} + ${2 * r} ＝ ${arcOnly} + ${2 * r} ＝ ${perim} cm！`
    };
  }

  function genMathRoundTripSpeed() {
    const pair = pick([
      { v1: 60, v2: 30, avg: 40, d: 120 },
      { v1: 60, v2: 40, avg: 48, d: 120 },
      { v1: 90, v2: 60, avg: 72, d: 180 },
      { v1: 80, v2: 48, avg: 60, d: 240 }
    ]);
    const naive = (pair.v1 + pair.v2) / 2;
    const opt = makeUniqueOptions(
      `${pair.avg} km/h`,
      [`${naive} km/h`, `${pair.v2} km/h`, `${pair.avg + 4} km/h`],
      (g) => `${pair.avg + g * 5} km/h`
    );
    return {
      subject: 'math',
      topic: '無限題庫 · 來回平均速率',
      lang: 'zh-HK',
      stars: 3,
      q: `巴士往返甲乙兩地（單程 ${pair.d} km），去程時速 ${pair.v1} km/h，回程原路折返時速 ${pair.v2} km/h，全程來回平均速率是多少？`,
      options: opt.options,
      answer: opt.answer,
      hint: `切勿直接平均兩個速度 (${naive})！總距離 ${2 * pair.d} km ÷ 總時間 (${pair.d / pair.v1}h + ${pair.d / pair.v2}h) ＝ ${pair.avg} km/h！`
    };
  }

  // English Procedural Generators
  function genEnglishGrammar() {
    const mode = randInt(0, 2);
    if (mode === 0) {
      const pair = pick([
        { item: 'The new science pavilion', verb: 'was opened', wrong: ['opened', 'is opened', 'has opened'], year: 2021 },
        { item: 'Hundreds of electronic books', verb: 'were donated', wrong: ['donated', 'have donated', 'was donated'], year: 2022 },
        { item: 'The annual Robotics Expo', verb: 'was held', wrong: ['held', 'is held', 'has held'], year: 2024 }
      ]);
      const opt = makeUniqueOptions(
        pair.verb,
        pair.wrong,
        (g) => (g === 1 ? 'will hold' : g === 2 ? 'are opening' : 'were donating')
      );
      return {
        subject: 'english',
        topic: 'Dynamic SSPA · Passive Voice',
        lang: 'en-US',
        stars: 2,
        q: `${pair.item} ______ at the city hall back in ${pair.year}.`,
        options: opt.options,
        answer: opt.answer,
        hint: `主語是被動的物件，且有明確過去年份 (${pair.year})，需配合單複數使用過去被動語態「${pair.verb}」！`
      };
    }
    if (mode === 1) {
      const scenario = pick([
        { name: 'Marcus', adv: 'seldom', verb: 'plays', tag: 'does he', wrong: ['doesn\'t he', 'isn\'t he', 'is he'] },
        { name: 'Clara', adv: 'rarely', verb: 'misses', tag: 'does she', wrong: ['doesn\'t she', 'did she', 'isn\'t she'] },
        { name: 'The twins', adv: 'hardly', verb: 'argue', tag: 'do they', wrong: ['don\'t they', 'are they', 'aren\'t they'] }
      ]);
      const opt = makeUniqueOptions(scenario.tag, scenario.wrong, (g) => `won\'t ${g}`);
      return {
        subject: 'english',
        topic: 'Dynamic SSPA · Question Tags',
        lang: 'en-US',
        stars: 2,
        q: `${scenario.name} ${scenario.adv} ${scenario.verb} video games on school nights, ______?`,
        options: opt.options,
        answer: opt.answer,
        hint: `「${scenario.adv}」本身含否定意思，所以附加問句必須反轉為肯定形式「${scenario.tag}？」！`
      };
    }
    const pair = pick([
      { action: 'rain', result: 'will postpone', cond: 'rains' },
      { action: 'finish', result: 'will join', cond: 'finishes' },
      { action: 'study', result: 'will pass', cond: 'studies' }
    ]);
    const subj = pair.action === 'rain' ? 'it' : 'Chloe';
    const opt = makeUniqueOptions(
      pair.cond,
      [`will ${pair.action}`, `${pair.action}ed`, `would ${pair.action}`],
      (g) => (g === 1 ? 'had gone' : g === 2 ? 'is going' : 'were')
    );
    return {
      subject: 'english',
      topic: 'Dynamic SSPA · Type 1 Conditional',
      lang: 'en-US',
      stars: 1,
      q: `If ${subj} ______ carefully tomorrow afternoon, everything ${pair.result} smoothly.`,
      options: opt.options,
      answer: opt.answer,
      hint: `Type 1 條件句「主將從現」法則：If 從句必須使用簡單現在式 (${pair.cond})！`
    };
  }

  const mathByStars = {
    1: [genMathEquation, genMathPercentOf],
    2: [genMathDiscountReverse, genMathDisplacement, genMathSpeedUnit],
    3: [genMathSemicirclePerimeter, genMathRoundTripSpeed]
  };

  function generate(subjectFilter, targetStars) {
    if (subjectFilter === 'chinese' || subjectFilter === 'gs' || subjectFilter === 'custom' || subjectFilter === 'weakness') {
      return null;
    }
    let qObj = null;
    if (subjectFilter === 'english') {
      qObj = genEnglishGrammar();
    } else if (subjectFilter === 'math') {
      const s = targetStars && mathByStars[targetStars] ? targetStars : pick([1, 2, 3]);
      qObj = pick(mathByStars[s])();
    } else {
      if (Math.random() < 0.25) {
        qObj = genEnglishGrammar();
      } else {
        const s = targetStars && mathByStars[targetStars] ? targetStars : pick([1, 2, 3]);
        qObj = pick(mathByStars[s])();
      }
    }
    if (!qObj) return null;
    seq += 1;
    qObj.id = `p6-dyn-${seq}-${Date.now().toString(36)}`;
    qObj.isDynamic = true;
    return qObj;
  }

  return { generate };
})();
