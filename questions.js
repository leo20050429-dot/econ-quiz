// 經濟學題庫 96 題（完整核對版）
// 主題分類：
// 1. 市場結構與賽局
// 2. 國民所得與 GDP/GNP
// 3. 失業與勞動市場
// 4. 經濟成長
// 5. 貨幣與中央銀行
// 6. 通貨膨脹與菲利浦曲線
// 7. 國際貿易與匯率

window.ECON_QUESTIONS = [
  {
    id: 1,
    topic: "市場結構與賽局",
    question: "下列何者與賽局理論無關？",
    options: [
      { key: "A", text: "囚犯兩難" },
      { key: "B", text: "聶徐均衡" },
      { key: "C", text: "三項基本元素為：參賽者和遊戲規則、策略、報酬" },
      { key: "D", text: "為獨占競爭市場的理論之一。" }
    ],
    answer: "D",
    explanation: "賽局理論（Game Theory）主要用來分析廠商之間具有高度策略互動的「寡占市場」（Oligopoly），而非廠商眾多、彼此互動影響微小的「獨占競爭市場」。囚犯兩難、聶徐均衡（Nash Equilibrium）與三項基本元素皆為賽局理論核心概念。"
  },
  {
    id: 2,
    topic: "市場結構與賽局",
    question: "下列哪一項產業，並非寡占產業的例子？",
    options: [
      { key: "A", text: "汽車" },
      { key: "B", text: "披薩店" },
      { key: "C", text: "鋼鐵" },
      { key: "D", text: "油品市場。" }
    ],
    answer: "B",
    explanation: "汽車、鋼鐵、油品市場皆由少數大型廠商主導且進入障礙高，屬於典型的「寡占產業」；披薩店家數眾多、進入門檻低且產品具差異化，屬於「獨占競爭產業」。"
  },
  {
    id: 3,
    topic: "國民所得與 GDP/GNP",
    question: "若名目 GDP 減少，則下列何種情況最可能發生？",
    options: [
      { key: "A", text: "物價上升，實質 GDP 不變" },
      { key: "B", text: "物價與實質 GDP 均不變" },
      { key: "C", text: "物價與實質 GDP 均增加" },
      { key: "D", text: "物價與實質 GDP 均下降。" }
    ],
    answer: "D",
    explanation: "名目 GDP ＝ 物價水準（P）× 實質 GDP（Y）。(A)、(C) 會使名目 GDP 增加；(B) 使名目 GDP 不變；唯有 (D) 物價與實質 GDP 均下降會使名目 GDP 減少。"
  },
  {
    id: 4,
    topic: "國民所得與 GDP/GNP",
    question: "下列交易中，何者應計入 GDP 之中？",
    options: [
      { key: "A", text: "從中古車行買中古車" },
      { key: "B", text: "從集中市場買進股票" },
      { key: "C", text: "自用汽車損壞，花費 3,000 元的維修費用" },
      { key: "D", text: "向地下錢莊兌換人民幣，付出手續費。" }
    ],
    answer: "C",
    explanation: "花費 3,000 元維修汽車屬於購買當期的合法勞務，應計入 GDP。中古車（二手財貨）、買進股票（金融資產轉手）、地下錢莊（地下非法經濟）皆不計入 GDP。"
  },
  {
    id: 5,
    topic: "國民所得與 GDP/GNP",
    question: "一般而言，下列何者是用來衡量一國經濟成長的指標？",
    options: [
      { key: "A", text: "名目 GDP" },
      { key: "B", text: "每人實質 GDP" },
      { key: "C", text: "每人名目 GDP" },
      { key: "D", text: "儲蓄率。" }
    ],
    answer: "B",
    explanation: "「每人實質 GDP」（Real GDP per capita）同時剔除了物價膨脹與人口規模差異的影響，是一般衡量一國實質經濟成長與平均生活水準最標準的指標。"
  },
  {
    id: 6,
    topic: "國民所得與 GDP/GNP",
    question: "下列何者應列入國內生產毛額 (GDP) 的計算中？",
    options: [
      { key: "A", text: "我國境內外勞的收入" },
      { key: "B", text: "家庭主婦的家務價值" },
      { key: "C", text: "政府發放的急難救助金" },
      { key: "D", text: "臺商到新加坡投資所賺取的所得" }
    ],
    answer: "A",
    explanation: "GDP 採「屬地主義」，凡是在我國國境內進行的合法市場生產皆計入，故我國境內外勞的收入應列入 GDP。(B) 非市場交易、(C) 政府移轉性支出不計入；(D) 計入我國 GNP 而非 GDP。"
  },
  {
    id: 7,
    topic: "國民所得與 GDP/GNP",
    question: "陳小姐在下列經濟活動中，何者不影響 GDP？",
    options: [
      { key: "A", text: "租用電腦，租金 2,000 元" },
      { key: "B", text: "支付傭人薪資 2 萬元" },
      { key: "C", text: "購買茂迪股票得利 2 萬元" },
      { key: "D", text: "購買雲門舞集門票 700 元。" }
    ],
    answer: "C",
    explanation: "股票買賣與其資本利得屬於金融資產所有權轉移，並未創造新的當期商品或勞務生產，因此不影響 GDP。(A)、(B)、(D) 皆屬於購買當期市場勞務，會計入 GDP。"
  },
  {
    id: 8,
    topic: "國民所得與 GDP/GNP",
    question: "依照中華民國政府所公布的統計數據，過去的三十年來，下列哪一項支出始終占我國 GDP 的最高比例？",
    options: [
      { key: "A", text: "淨出口" },
      { key: "B", text: "投資支出" },
      { key: "C", text: "民間消費支出" },
      { key: "D", text: "政府消費支出。" }
    ],
    answer: "C",
    explanation: "依支出面公式 GDP = C + I + G + (X − M)，「民間消費支出（C）」長期以來始終占我國 GDP 最高比例（通常超過一半）。"
  },
  {
    id: 9,
    topic: "國民所得與 GDP/GNP",
    question: "假設某一農場生產一批毛豬，賣給農產運銷公司，得款 10 萬元。農產公司把這批毛豬加工製成香腸，賣給百貨公司，得款 16 萬元。百貨公司再將這批香腸分裝販售，得款 30 萬元。請問這個生產流程對於 GDP 的貢獻有多少？",
    options: [
      { key: "A", text: "56 萬元" },
      { key: "B", text: "30 萬元" },
      { key: "C", text: "26 萬元" },
      { key: "D", text: "10 萬元。" }
    ],
    answer: "B",
    explanation: "GDP 只計算「最終財貨與勞務」的市場價值，避免重複計算中間財，因此總貢獻為最終售價 30 萬元。若用附加價值法加總：10 + (16 − 10) + (30 − 16) = 10 + 6 + 14 = 30 萬元。"
  },
  {
    id: 10,
    topic: "國民所得與 GDP/GNP",
    question: "下列何筆應列入 GDP 之中？",
    options: [
      { key: "A", text: "買進已上市股票" },
      { key: "B", text: "向同學買進二手電腦" },
      { key: "C", text: "自用住宅租金" },
      { key: "D", text: "中古車行買進中古汽車。" }
    ],
    answer: "C",
    explanation: "國民所得會計帳會將「自用住宅設算租金」（Imputed Rent）視為屋主提供給自己的居住勞務而計入 GDP。(A) 金融資產、(B)(D) 二手商品均不計入。"
  },
  {
    id: 11,
    topic: "國民所得與 GDP/GNP",
    question: "如果 2017 年的名目國民生產毛額高於 2016 年，則代表",
    options: [
      { key: "A", text: "經濟在成長" },
      { key: "B", text: "經濟在萎縮" },
      { key: "C", text: "經濟在停滯狀態" },
      { key: "D", text: "無法確定。" }
    ],
    answer: "D",
    explanation: "名目 GNP ＝ 物價 × 實質 GNP。名目值上升可能純粹由物價上漲（通貨膨脹）造成，實質產出可能上升、不變甚至萎縮，因此未扣除物價變動前「無法確定」。"
  },
  {
    id: 12,
    topic: "國民所得與 GDP/GNP",
    question: "計算我國國民生產毛額，下列何項不予計入？",
    options: [
      { key: "A", text: "大專生兼家教所得之薪水" },
      { key: "B", text: "外籍勞工之報酬收入" },
      { key: "C", text: "外交部派駐國外人員所領之薪水" },
      { key: "D", text: "工廠倉庫之存貨。" }
    ],
    answer: "B",
    explanation: "國民生產毛額（GNP）採「屬人主義」，僅計算本國國民（常住居民）的生產所得。外籍勞工並非本國國民，其報酬計入我國 GDP，但「不計入」我國 GNP。(A) 合法市場勞務、(C) 本國派駐外交人員、(D) 當期存貨投資皆計入。"
  },
  {
    id: 13,
    topic: "國民所得與 GDP/GNP",
    question: "以國內生產毛額做為衡量福利的指標，有一些缺點存在。其中忽略下列哪一項因素會高估經濟福利？",
    options: [
      { key: "A", text: "休閒價值" },
      { key: "B", text: "地下經濟" },
      { key: "C", text: "污染與公害" },
      { key: "D", text: "婦女在家的勞務貢獻。" }
    ],
    answer: "C",
    explanation: "「污染與公害」會降低人民福祉，但 GDP 未將環境破壞的外部成本扣除（甚至治污支出還會增加 GDP），因此忽略它會「高估」經濟福利。忽略 (A) 休閒、(B) 地下經濟、(D) 家務貢獻則會「低估」福利。"
  },
  {
    id: 14,
    topic: "國民所得與 GDP/GNP",
    question: "請問下列何者應列入 GDP 計算？",
    options: [
      { key: "A", text: "自用住宅租金。" },
      { key: "B", text: "移轉性支出。" },
      { key: "C", text: "證券交易。" },
      { key: "D", text: "二手商品買賣。" }
    ],
    answer: "A",
    explanation: "自用住宅設算租金屬居住服務價值，應列入 GDP 計算；移轉性支出、證券交易、二手商品買賣皆不代表當期新創造的生產價值，不列入。"
  },
  {
    id: 15,
    topic: "國民所得與 GDP/GNP",
    question: "下列何者不計入國民所得會計帳之“投資”？",
    options: [
      { key: "A", text: "某公司建立新廠房" },
      { key: "B", text: "糖果店買進一部新電腦" },
      { key: "C", text: "大雄買進一棟新蓋好的房子" },
      { key: "D", text: "小美購買新上市公司股票 10 張。" }
    ],
    answer: "D",
    explanation: "國民所得帳的「投資（I）」指實質資本形成（包含新建廠房、企業新購機器設備與電腦、新建住宅與存貨變動）。購買股票屬於「金融投資」，不計入 GDP 的投資項目。"
  },
  {
    id: 16,
    topic: "國民所得與 GDP/GNP",
    question: "請問以下項目哪一項不在臺灣 GNP 計算中：",
    options: [
      { key: "A", text: "外國銀行在臺灣的利潤" },
      { key: "B", text: "自用住宅設算租金" },
      { key: "C", text: "本國銀行在國外的利潤" },
      { key: "D", text: "高鐵營建工程支出" }
    ],
    answer: "A",
    explanation: "GNP 採「屬人主義」，外國銀行在臺灣賺取的利潤歸屬於外國人（外商），應計入臺灣的 GDP，但「不在」臺灣的 GNP 計算中。"
  },
  {
    id: 17,
    topic: "國民所得與 GDP/GNP",
    question: "從支出面來看，國民生產毛額 (GNP) 的組成中，占最大比例的是",
    options: [
      { key: "A", text: "民間消費" },
      { key: "B", text: "投資" },
      { key: "C", text: "政府消費" },
      { key: "D", text: "淨出口。" }
    ],
    answer: "A",
    explanation: "從支出面來看，民間消費支出（C）在國民生產毛額組成中所占比例最大。"
  },
  {
    id: 18,
    topic: "國民所得與 GDP/GNP",
    question: "下列各項資料，何者應計入國民生產毛額中？",
    options: [
      { key: "A", text: "陳一去年買的新車今年賣給林二" },
      { key: "B", text: "張三出售股票所得" },
      { key: "C", text: "李四在自家庭院種植蔬果自行消費" },
      { key: "D", text: "王老師兼任空大的鐘點費。" }
    ],
    answer: "D",
    explanation: "王老師兼任空中大學的鐘點費屬於當期合法市場勞務報酬，應計入 GNP。(A) 二手車買賣、(B) 股票交易、(C) 非市場自種自食均不計入。"
  },
  {
    id: 19,
    topic: "國民所得與 GDP/GNP",
    question: "國民總生產 (GNP) 是全體國民努力之總成果，也“大概”可反映一國之國民經濟福利，但下列何者攸關國民福利卻不包含在 GNP 概念中？",
    options: [
      { key: "A", text: "環境污染等外部成本" },
      { key: "B", text: "休閒價值" },
      { key: "C", text: "分配不公帶來之社會不安" },
      { key: "D", text: "以上皆是。" }
    ],
    answer: "D",
    explanation: "環境污染等外部成本、休閒價值、所得分配不均與社會安定程度皆與人民福利密切相關，但均未納入 GNP 統計概念中，故選「以上皆是」。"
  },
  {
    id: 20,
    topic: "國民所得與 GDP/GNP",
    duplicateOf: 12,
    question: "計算我國國民生產毛額，下列何項不予計入？",
    options: [
      { key: "A", text: "大專生兼家教所得之薪水" },
      { key: "B", text: "外籍勞工之報酬收入" },
      { key: "C", text: "外交部派駐國外人員所領之薪水" },
      { key: "D", text: "工廠倉庫之存貨。" }
    ],
    answer: "B",
    explanation: "（同第 12 題）GNP 採「屬人主義」，外籍勞工之報酬收入計入我國 GDP，但不計入我國 GNP。"
  },
  {
    id: 21,
    topic: "失業與勞動市場",
    question: "假設其它條件不變，當法定退休年齡延後時：",
    options: [
      { key: "A", text: "勞動參與率會上升" },
      { key: "B", text: "勞動參與率會下降" },
      { key: "C", text: "勞動參與率不受影響" },
      { key: "D", text: "資料不足，無法判斷。" }
    ],
    answer: "A",
    explanation: "勞動參與率 ＝ 勞動力 ÷ 15 歲以上民間人口。法定退休年齡延後會使原本退出勞動市場的退休者繼續留在勞動力中，分子增加、分母不變，故勞動參與率上升。"
  },
  {
    id: 22,
    topic: "失業與勞動市場",
    question: "完善的求職求才資訊管道，應可減少：",
    options: [
      { key: "A", text: "結構性失業" },
      { key: "B", text: "循環性失業" },
      { key: "C", text: "摩擦性失業" },
      { key: "D", text: "永久性失業。" }
    ],
    answer: "C",
    explanation: "「摩擦性失業」源於勞動市場資訊不完全與轉換工作所需的搜尋時間。完善的求職求才資訊管道可加速勞雇媒合，有效減少摩擦性失業。"
  },
  {
    id: 23,
    topic: "失業與勞動市場",
    question: "當可取得的工作機會所要求的技能與失業者的技能不同，此時，有哪種失業將會發生？",
    options: [
      { key: "A", text: "季節性失業" },
      { key: "B", text: "摩擦性失業" },
      { key: "C", text: "結構性失業" },
      { key: "D", text: "循環性失業" }
    ],
    answer: "C",
    explanation: "工作空缺要求的技能與失業者所具備的技能不相符（技能錯配），屬於「結構性失業」（Structural Unemployment）。"
  },
  {
    id: 24,
    topic: "失業與勞動市場",
    question: "下列敘述何者不正確？",
    options: [
      { key: "A", text: "失業人口除以總人口為失業率" },
      { key: "B", text: "年滿 15 歲且有工作的人口總數，稱為就業人口" },
      { key: "C", text: "年滿 15 歲，可立即工作但無工作或正在找工作的人口總數，稱為失業人口" },
      { key: "D", text: "就業人口加上失業人口稱為勞動力。" }
    ],
    answer: "A",
    explanation: "失業率的正確定義為「失業人口 ÷ 勞動力 × 100%」，分母是「勞動力」而非「總人口」，故 (A) 不正確。"
  },
  {
    id: 25,
    topic: "失業與勞動市場",
    question: "請問勞動力如何定義？",
    options: [
      { key: "A", text: "15 歲以上人口" },
      { key: "B", text: "有工作收入的人口" },
      { key: "C", text: "就業人口加失業人口" },
      { key: "D", text: "15 歲以上參與勞動的人口比例。" }
    ],
    answer: "C",
    explanation: "勞動力（Labor Force）＝ 就業人口 ＋ 失業人口。(D) 所描述的其實是「勞動參與率」。"
  },
  {
    id: 26,
    topic: "失業與勞動市場",
    question: "當你大學畢業後開始找工作的這段失業期間，稱之為",
    options: [
      { key: "A", text: "循環性失業" },
      { key: "B", text: "摩擦性失業" },
      { key: "C", text: "結構性失業" },
      { key: "D", text: "以上皆非。" }
    ],
    answer: "B",
    explanation: "剛畢業的社會新鮮人初次進入職場尋找合適工作之間的過渡等待期，屬於「摩擦性失業」。"
  },
  {
    id: 27,
    topic: "失業與勞動市場",
    question: "網路上人力資源銀行的興起會減少下列何種失業？",
    options: [
      { key: "A", text: "循環性失業" },
      { key: "B", text: "季節性失業" },
      { key: "C", text: "摩擦性失業" },
      { key: "D", text: "結構性失業。" }
    ],
    answer: "C",
    explanation: "網路人力資源銀行提升求職與求才資訊透明度、降低搜尋成本與媒合時間，可減少「摩擦性失業」。"
  },
  {
    id: 28,
    topic: "失業與勞動市場",
    duplicateOf: 24,
    question: "下列敘述何者不正確？",
    options: [
      { key: "A", text: "失業人口除以總人口為失業率" },
      { key: "B", text: "年滿 15 歲，可立即工作但無工作或正在找工作的人口總數為失業人口" },
      { key: "C", text: "年滿 15 歲且有工作的人口總數稱為就業人口" },
      { key: "D", text: "就業人口加上失業人口稱為勞動力。" }
    ],
    answer: "A",
    explanation: "（同第 24 題）失業率 ＝ 失業人口 ÷ 勞動力，並非除以總人口，故 (A) 錯誤。"
  },
  {
    id: 29,
    topic: "失業與勞動市場",
    question: "自然失業率 (natural rate of unemployment) 包含下列哪幾項？ (1) 摩擦性失業。 (2) 循環性失業。 (3) 結構性失業。",
    options: [
      { key: "A", text: "(1) 和 (2)" },
      { key: "B", text: "(1) 和 (3)" },
      { key: "C", text: "(2) 和 (3)" },
      { key: "D", text: "(1)、(2) 和 (3)。" }
    ],
    answer: "B",
    explanation: "自然失業率是指經濟處於充分就業狀態下仍存在的正常失業率，包含「(1) 摩擦性失業」與「(3) 結構性失業」，不包含因景氣波動引起的循環性失業。"
  },
  {
    id: 30,
    topic: "失業與勞動市場",
    question: "在勞動市場中，因為對勞動需求普遍低迷所產生的失業狀況，稱為",
    options: [
      { key: "A", text: "循環性失業" },
      { key: "B", text: "結構性失業" },
      { key: "C", text: "摩擦性失業" },
      { key: "D", text: "自願性失業。" }
    ],
    answer: "A",
    explanation: "因景氣衰退、總合需求不足導致整體勞動需求普遍低迷而產生的失業，稱為「循環性失業」（Cyclical Unemployment）。"
  },
  {
    id: 31,
    topic: "國民所得與 GDP/GNP",
    question: "GDP 平減指數可以用來衡量以下何種變化？",
    options: [
      { key: "A", text: "經濟成長" },
      { key: "B", text: "生活水準" },
      { key: "C", text: "物價水準" },
      { key: "D", text: "就業水準。" }
    ],
    answer: "C",
    explanation: "GDP 平減指數（GDP Deflator）＝（名目 GDP ÷ 實質 GDP）× 100，反映國內所有最終財貨與勞務的整體「物價水準」變化。"
  },
  {
    id: 32,
    topic: "失業與勞動市場",
    question: "我學的是電機，社會上卻需要管理人才，所以我找不到工作。這是屬於",
    options: [
      { key: "A", text: "摩擦性失業" },
      { key: "B", text: "結構性失業" },
      { key: "C", text: "季節性失業" },
      { key: "D", text: "自願性失業。" }
    ],
    answer: "B",
    explanation: "個人所學專長與社會勞動市場需求不匹配（學非所用、技能錯配），屬於「結構性失業」。"
  },
  {
    id: 33,
    topic: "失業與勞動市場",
    question: "由於經濟不景氣，因公司倒閉而導致失業。這是屬於",
    options: [
      { key: "A", text: "摩擦性失業" },
      { key: "B", text: "結構性失業" },
      { key: "C", text: "循環性失業" },
      { key: "D", text: "季節性失業。" }
    ],
    answer: "C",
    explanation: "因總體經濟不景氣、企業營收惡化或倒閉所引起的失業，屬於「循環性失業」。"
  },
  {
    id: 34,
    topic: "失業與勞動市場",
    question: "自然失業率通常包括",
    options: [
      { key: "A", text: "隱藏性失業與結構性失業" },
      { key: "B", text: "循環性失業與摩擦性失業" },
      { key: "C", text: "循環性失業與結構性失業" },
      { key: "D", text: "結構性失業與摩擦性失業。" }
    ],
    answer: "D",
    explanation: "自然失業率 ＝ 結構性失業 ＋ 摩擦性失業（此時循環性失業為 0）。"
  },
  {
    id: 35,
    topic: "失業與勞動市場",
    question: "亞洲金融風暴造成各公司營運不佳，陳先生遭到裁員，現在正在找工作。此種失業稱為",
    options: [
      { key: "A", text: "摩擦性失業" },
      { key: "B", text: "結構性失業" },
      { key: "C", text: "循環性失業" },
      { key: "D", text: "隱藏性失業" },
      { key: "E", text: "自願性失業。" }
    ],
    answer: "C",
    explanation: "金融風暴衝擊整體景氣導致企業裁員，屬於「循環性失業」。（本題依原卷保留 A–E 五個選項）"
  },
  {
    id: 36,
    topic: "失業與勞動市場",
    question: "若當時當地一般物價水準上升，名目工資增加時，實質工資將",
    options: [
      { key: "A", text: "增加" },
      { key: "B", text: "不變" },
      { key: "C", text: "減少" },
      { key: "D", text: "可能增加、不變或減少。" }
    ],
    answer: "D",
    explanation: "實質工資 ＝ 名目工資 ÷ 一般物價水準。當分子與分母同時上升時，若名目工資漲幅大於物價漲幅則增加、相等則不變、小於則減少，故「可能增加、不變或減少」。"
  },
  {
    id: 37,
    topic: "國民所得與 GDP/GNP",
    duplicateOf: 31,
    question: "GDP 平減指數可以用來衡量以下何種變化？",
    options: [
      { key: "A", text: "經濟成長" },
      { key: "B", text: "生活水準" },
      { key: "C", text: "物價水準" },
      { key: "D", text: "就業水準。" }
    ],
    answer: "C",
    explanation: "（同第 31 題）GDP 平減指數用於衡量整體「物價水準」的變化。"
  },
  {
    id: 38,
    topic: "失業與勞動市場",
    question: "王先生與老闆經營理念不合，便請辭另謀他就，現正勤於看報尋找工作機會。試問目前王先生屬於下列哪一種失業？",
    options: [
      { key: "A", text: "季節性失業" },
      { key: "B", text: "結構性失業" },
      { key: "C", text: "摩擦性失業" },
      { key: "D", text: "隱藏性失業。" }
    ],
    answer: "C",
    explanation: "主動辭職並轉換工作、處於尋職媒合的短暫過渡期間，屬於「摩擦性失業」。"
  },
  {
    id: 39,
    topic: "失業與勞動市場",
    question: "下列何者不會影響自然失業率 (natural rate of unemployment) 的高低？",
    options: [
      { key: "A", text: "社會產業結構改變" },
      { key: "B", text: "人口年齡結構改變" },
      { key: "C", text: "景氣循環" },
      { key: "D", text: "人們消費偏好改變。" }
    ],
    answer: "C",
    explanation: "「景氣循環」影響的是短期循環性失業，不會影響自然失業率。產業結構改變、人口年齡結構（如年輕求職者比例）及消費偏好轉移皆會改變結構性與摩擦性失業，進而影響自然失業率。"
  },
  {
    id: 40,
    topic: "失業與勞動市場",
    question: "在面臨高科技工業轉型中，原有勞工因技術訓練不足而產生的失業，謂之",
    options: [
      { key: "A", text: "摩擦性失業" },
      { key: "B", text: "循環性失業" },
      { key: "C", text: "結構性失業" },
      { key: "D", text: "季節性失業。" }
    ],
    answer: "C",
    explanation: "產業升級與轉型造成原有勞工技術無法符合新產業需求，屬於「結構性失業」。"
  },
  {
    id: 41,
    topic: "經濟成長",
    question: "下列何者為總體經濟中衡量一國經濟成長的指標？",
    options: [
      { key: "A", text: "實質國民生產毛額的成長率" },
      { key: "B", text: "貨幣供給年增率" },
      { key: "C", text: "加權股價指數的成長率" },
      { key: "D", text: "貿易收支帳餘額的成長率。" }
    ],
    answer: "A",
    explanation: "總體經濟學中通常以「實質 GDP（或實質 GNP）的成長率」或「每人實質所得成長率」作為衡量經濟成長的核心指標。"
  },
  {
    id: 42,
    topic: "經濟成長",
    question: "下列有關經濟成長的敘述，何者正確？",
    options: [
      { key: "A", text: "人力資本的投資，可以促進經濟成長" },
      { key: "B", text: "機器設備的投資會減緩經濟成長" },
      { key: "C", text: "政府交通建設會減緩經濟成長" },
      { key: "D", text: "我國過去的經濟成長，主要來源是勞動力的增加。" }
    ],
    answer: "A",
    explanation: "教育與訓練等「人力資本投資」可提高勞動生產力，顯著促進經濟成長。(B) 機器設備投資與 (C) 交通基礎建設皆能促進而非減緩成長；(D) 我國過去經濟成長主要歸功於資本累積、人力素質提升與技術進步（全要素生產力）。"
  },
  {
    id: 43,
    topic: "經濟成長",
    question: "下列何者有助於一國長期每人實質國民所得的提升？",
    options: [
      { key: "A", text: "生育率的提高" },
      { key: "B", text: "長期寬鬆貨幣政策" },
      { key: "C", text: "技術進步" },
      { key: "D", text: "以上皆是。" }
    ],
    answer: "C",
    explanation: "依 Solow 成長模型，唯有「技術進步」能突破資本報酬遞減，持續推升長期每人實質所得。(A) 生育率提高會稀釋每人平均資本存量；(B) 長期寬鬆貨幣政策因貨幣中立性只會導致通貨膨脹，無法提高實質所得。"
  },
  {
    id: 44,
    topic: "經濟成長",
    question: "衡量一國經濟成長程度的方法是什麼？",
    options: [
      { key: "A", text: "勞動人口的多少" },
      { key: "B", text: "生產技術水準的高低" },
      { key: "C", text: "研究發展經費占 GNP 之比例" },
      { key: "D", text: "每人實質國民所得的大小。" }
    ],
    answer: "D",
    explanation: "「每人實質國民所得的大小」排除物價與人口數干擾，最能反映一國經濟成長程度與國民平均富裕水準。"
  },
  {
    id: 45,
    topic: "經濟成長",
    question: "下列哪一項不是經濟成長的動力？",
    options: [
      { key: "A", text: "資本累積" },
      { key: "B", text: "技術進步" },
      { key: "C", text: "人口素質提升" },
      { key: "D", text: "通貨膨脹。" }
    ],
    answer: "D",
    explanation: "資本累積、技術進步與人口素質（人力資本）提升皆為經濟成長的主要動力；「通貨膨脹」僅是物價水準持續上漲，不是經濟成長的動力。"
  },
  {
    id: 46,
    topic: "貨幣與中央銀行",
    question: "下列何者不是中央銀行可採用的政策工具？",
    options: [
      { key: "A", text: "公開市場操作" },
      { key: "B", text: "重貼現率的調整。" },
      { key: "C", text: "所得稅率調整。" },
      { key: "D", text: "存款準備率。" }
    ],
    answer: "C",
    explanation: "「所得稅率調整」屬於政府財政部與立法院執掌的「財政政策」，並非中央銀行的貨幣政策工具。央行的三大傳統工具為公開市場操作、重貼現率與存款準備率。"
  },
  {
    id: 47,
    topic: "貨幣與中央銀行",
    question: "M1 與 M2 之間最主要的差異為",
    options: [
      { key: "A", text: "流動性的高低" },
      { key: "B", text: "可否做為交易媒介" },
      { key: "C", text: "人民的接受程度" },
      { key: "D", text: "獲利性的高低。" }
    ],
    answer: "A",
    explanation: "中央銀行劃分貨幣總計數（M1A、M1B、M2）最主要的依據就是資產的「流動性高低」：M1 流動性最高、隨時可支用；M2 加上定期存款等準貨幣，流動性較低。"
  },
  {
    id: 48,
    topic: "貨幣與中央銀行",
    question: "中央銀行的目的為：",
    options: [
      { key: "A", text: "控制貨幣供給量" },
      { key: "B", text: "發行貨幣" },
      { key: "C", text: "監督銀行體系" },
      { key: "D", text: "以上皆為央行目的。" }
    ],
    answer: "D",
    explanation: "控制貨幣供給量以維持物價與金融穩定、獨占發行通貨，以及擔任銀行之銀行與監督金融體系，皆為中央銀行的核心職責。"
  },
  {
    id: 49,
    topic: "貨幣與中央銀行",
    duplicateOf: 46,
    question: "下列何者不是央行可採用的政策工具？",
    options: [
      { key: "A", text: "公開市場操作" },
      { key: "B", text: "重貼現率的調整" },
      { key: "C", text: "調整法定存款準備率" },
      { key: "D", text: "所得稅率調整。" }
    ],
    answer: "D",
    explanation: "（同第 46 題，注意選項位置為 D）「所得稅率調整」為財政政策工具，並非中央銀行的貨幣政策工具。"
  },
  {
    id: 50,
    topic: "貨幣與中央銀行",
    question: "若中央銀行欲採取擴張性貨幣政策，則央行應",
    options: [
      { key: "A", text: "降低重貼現率" },
      { key: "B", text: "提高存款準備率" },
      { key: "C", text: "賣出債券" },
      { key: "D", text: "賣出外匯。" }
    ],
    answer: "A",
    explanation: "擴張性貨幣政策旨在增加貨幣供給，方法包括「降低重貼現率」、降低存款準備率、買進債券或買進外匯。(B)、(C)、(D) 均會收回市場資金，屬緊縮性貨幣政策。"
  },
  {
    id: 51,
    topic: "貨幣與中央銀行",
    question: "如果央行要採寬鬆信用政策，則應",
    options: [
      { key: "A", text: "調低存款準備率" },
      { key: "B", text: "調高重貼現率" },
      { key: "C", text: "在公開市場賣出有價證券" },
      { key: "D", text: "禁止使用支票、匯票等票據，鼓勵現金交易。" }
    ],
    answer: "A",
    explanation: "「調低存款準備率」可減少銀行應提存的法定準備金、增加超額準備與放款能力，進而擴大貨幣乘數與信用供給，屬於寬鬆（擴張性）信用政策。"
  },
  {
    id: 52,
    topic: "貨幣與中央銀行",
    question: "中央銀行為增加貨幣供給量，降低利率，促進景氣復甦，宜採行下列哪一項擴張性的貨幣政策？",
    options: [
      { key: "A", text: "在公開市場賣出有價證券" },
      { key: "B", text: "降低重貼現率" },
      { key: "C", text: "提高法定存款準備率" },
      { key: "D", text: "提高郵政儲金轉存中央銀行比例。" }
    ],
    answer: "B",
    explanation: "「降低重貼現率」可降低銀行向央行借款成本、增加準備金與貨幣供給。(A)、(C)、(D) 皆會減少市場資金流動性，屬於緊縮性貨幣政策。"
  },
  {
    id: 53,
    topic: "貨幣與中央銀行",
    question: "中央銀行在公開市場上買進或賣出有價證券，以達到擴張或收縮信用的活動，稱為",
    options: [
      { key: "A", text: "法定準備率政策" },
      { key: "B", text: "重貼現政策" },
      { key: "C", text: "公開市場操作" },
      { key: "D", text: "選擇性信用管制。" }
    ],
    answer: "C",
    explanation: "中央銀行於次級市場公開買進或賣出政府公債等有價證券，以直接調節強力貨幣與信用，稱為「公開市場操作」（Open Market Operations）。"
  },
  {
    id: 54,
    topic: "貨幣與中央銀行",
    question: "以下何者為貨幣定義中的 M1B？",
    options: [
      { key: "A", text: "通貨淨額+支票存款" },
      { key: "B", text: "通貨淨額+支票存款+活期存款" },
      { key: "C", text: "通貨淨額+支票存款+活期存款+活期儲蓄存款" },
      { key: "D", text: "通貨淨額+支票存款+活期存款+活期儲蓄存款+定期存款。" }
    ],
    answer: "C",
    explanation: "我國中央銀行定義：M1A = 通貨淨額 + 支票存款 + 活期存款；M1B = M1A + 活期儲蓄存款 = 通貨淨額 + 支票存款 + 活期存款 + 活期儲蓄存款。"
  },
  {
    id: 55,
    topic: "貨幣與中央銀行",
    question: "中央銀行可以透過以下哪一樣政策工具，來增加貨幣供給量？",
    options: [
      { key: "A", text: "提高存款準備率" },
      { key: "B", text: "提高利率" },
      { key: "C", text: "提高在公開市場購買債券的數目" },
      { key: "D", text: "增加政府公債發行。" }
    ],
    answer: "C",
    explanation: "央行在公開市場「買進」債券時，會將資金注入銀行體系與民間，直接增加準備貨幣與貨幣供給量。(A)、(B) 會減少貨幣供給；(D) 政府發行公債屬財政部舉債而非央行擴張工具。"
  },
  {
    id: 56,
    topic: "貨幣與中央銀行",
    question: "投資股票應注意貨幣供給額之變化，其中又以下列何者與股市之榮枯最為攸關？",
    options: [
      { key: "A", text: "M1A" },
      { key: "B", text: "M1B" },
      { key: "C", text: "M2" },
      { key: "D", text: "M3。" }
    ],
    answer: "B",
    explanation: "臺灣散戶投資股票使用的證券交割帳戶大多屬於「活期儲蓄存款」，而活期儲蓄存款包含在 M1B 中（不含於 M1A），因此 M1B 變動最直接反映股市資金動能。"
  },
  {
    id: 57,
    topic: "貨幣與中央銀行",
    question: "下列關於臺灣貨幣定義的敘述，哪一項錯誤？",
    options: [
      { key: "A", text: "M1A=通貨淨額+活期存款+支票存款" },
      { key: "B", text: "M1B=M1A+活期儲蓄存款" },
      { key: "C", text: "M1B=通貨淨額+存款貨幣 (deposit money)" },
      { key: "D", text: "M2=M1B+外匯準備。" }
    ],
    answer: "D",
    explanation: "M2 的正確定義為「M1B ＋ 準貨幣」（含定期存款、定期儲蓄存款、外匯存款、郵政儲金等），而非「外匯準備」，故 (D) 錯誤。(C) 存款貨幣 ＝ 支票存款＋活期存款＋活期儲蓄存款，敘述正確。"
  },
  {
    id: 58,
    topic: "貨幣與中央銀行",
    question: "我國對貨幣供給量 M1A 的定義為",
    options: [
      { key: "A", text: "通貨+支票存款+活期存款" },
      { key: "B", text: "通貨+支票存款+活期儲蓄存款" },
      { key: "C", text: "通貨+支票存款+活期存款+定期存款" },
      { key: "D", text: "通貨+支票存款+活期存款+活期儲蓄存款。" }
    ],
    answer: "A",
    explanation: "M1A ＝ 通貨淨額 ＋ 支票存款 ＋ 活期存款。(D) 是 M1B 的定義。"
  },
  {
    id: 59,
    topic: "貨幣與中央銀行",
    question: "下列何者不屬於我國中央銀行所定義的貨幣 M1A 內的項目？",
    options: [
      { key: "A", text: "通貨" },
      { key: "B", text: "活期儲蓄存款" },
      { key: "C", text: "活期存款" },
      { key: "D", text: "支票存款。" }
    ],
    answer: "B",
    explanation: "「活期儲蓄存款」計入 M1B，不屬於 M1A（M1A 僅含通貨淨額、支票存款與活期存款）。"
  },
  {
    id: 60,
    topic: "貨幣與中央銀行",
    question: "下列何項不包含於我國的 M1 定義中？",
    options: [
      { key: "A", text: "支票存款" },
      { key: "B", text: "活期存款" },
      { key: "C", text: "通貨" },
      { key: "D", text: "定期存款。" }
    ],
    answer: "D",
    explanation: "「定期存款」屬於流動性較低的準貨幣，計入 M2，不包含在狹義貨幣 M1 中。"
  },
  {
    id: 61,
    topic: "貨幣與中央銀行",
    question: "根據我國中央銀行的貨幣定義，下列哪一項不包括在 M1B 之中？",
    options: [
      { key: "A", text: "定期儲蓄存款" },
      { key: "B", text: "支票存款" },
      { key: "C", text: "活期存款" },
      { key: "D", text: "活期儲蓄存款。" }
    ],
    answer: "A",
    explanation: "「定期儲蓄存款」屬於準貨幣（計入 M2），不在 M1B 範圍內。"
  },
  {
    id: 62,
    topic: "貨幣與中央銀行",
    question: "臺灣定期存款計入下列何種貨幣數量的衡量？",
    options: [
      { key: "A", text: "M1A 及 M1B" },
      { key: "B", text: "M1A" },
      { key: "C", text: "M1B" },
      { key: "D", text: "M2。" }
    ],
    answer: "D",
    explanation: "定期存款屬於「準貨幣」，計入廣義貨幣供給量「M2」。"
  },
  {
    id: 63,
    topic: "貨幣與中央銀行",
    question: "一般企業為提早取得現款，以尚未到期的商業本票向銀行融通資金，所負擔的利率為",
    options: [
      { key: "A", text: "重貼現率" },
      { key: "B", text: "貼現率" },
      { key: "C", text: "無風險利率" },
      { key: "D", text: "法定準備率。" }
    ],
    answer: "B",
    explanation: "企業持未到期票據向「商業銀行」貼現融通所負擔的利率稱為「貼現率」；而商業銀行再持該票據向「中央銀行」融通所負擔的利率才稱為「重貼現率」。"
  },
  {
    id: 64,
    topic: "貨幣與中央銀行",
    question: "中央銀行利用何種工具來影響貨幣供給？",
    options: [
      { key: "A", text: "公開市場操作；發行通貨；發行公債" },
      { key: "B", text: "徵稅；公開市場操作；改變重貼現率" },
      { key: "C", text: "公開市場操作；改變重貼現率；改變存款準備率" },
      { key: "D", text: "徵稅；發行通貨；改變利率。" }
    ],
    answer: "C",
    explanation: "中央銀行調節貨幣供給的三大傳統政策工具為：公開市場操作、改變重貼現率、改變存款準備率。「徵稅」與「發行公債」屬於政府財政政策。"
  },
  {
    id: 65,
    topic: "貨幣與中央銀行",
    question: "為了應付經濟蕭條，中央銀行可以",
    options: [
      { key: "A", text: "賣出政府債券，降低利率" },
      { key: "B", text: "買入政府債券，提高利率" },
      { key: "C", text: "買入政府債券，降低利率" },
      { key: "D", text: "賣出政府債券，提高利率。" }
    ],
    answer: "C",
    explanation: "景氣蕭條時應採取擴張性貨幣政策：央行「買入政府債券」向市場釋放資金，使貨幣供給增加、「利率降低」，進而刺激投資與消費。"
  },
  {
    id: 66,
    topic: "貨幣與中央銀行",
    question: "商業銀行向中央銀行借款以彌補其短期資金之不足，此借款利率是",
    options: [
      { key: "A", text: "基本放款利率" },
      { key: "B", text: "重貼現率" },
      { key: "C", text: "存款準備率" },
      { key: "D", text: "同業拆款利率。" }
    ],
    answer: "B",
    explanation: "商業銀行資金不足時向中央銀行借款（貼現窗口融通）所支付的利率稱為「重貼現率」（Rediscount Rate）。銀行彼此之間短期拆借則是「同業拆款利率」。"
  },
  {
    id: 67,
    topic: "貨幣與中央銀行",
    question: "在臺灣，下列哪些現象將使得貨幣數量 M1B 減少？",
    options: [
      { key: "A", text: "台積電公司提出活期存款而改以現金方式持有" },
      { key: "B", text: "銀行減少持有超額準備金 (excess reserve)" },
      { key: "C", text: "黃蓉將活期儲蓄存款改變為定期儲蓄存款" },
      { key: "D", text: "法定存款準備率降低" }
    ],
    answer: "C",
    explanation: "「活期儲蓄存款」屬於 M1B，而「定期儲蓄存款」屬於 M2 的準貨幣（不在 M1B 內），因此由活儲轉定儲會直接使 M1B 減少（M2 不變）。(A) 活存轉現金同在 M1B 內部互抵，直接效果 M1B 不變；(B)、(D) 均會使 M1B 增加。"
  },
  {
    id: 68,
    topic: "貨幣與中央銀行",
    question: "下列何措施會增加貨幣供給？",
    options: [
      { key: "A", text: "提高重貼現率及法定準備率" },
      { key: "B", text: "提高重貼現率而降低法定準備率" },
      { key: "C", text: "降低重貼現率而提高法定準備率" },
      { key: "D", text: "降低重貼現率及降低法定準備率" }
    ],
    answer: "D",
    explanation: "降低重貼現率與降低法定存款準備率兩者皆屬擴張性貨幣政策，同時採行確定會增加貨幣供給。(B)、(C) 一緊一鬆效果不確定；(A) 兩者皆緊縮。"
  },
  {
    id: 69,
    topic: "通貨膨脹與菲利浦曲線",
    question: "關於物價膨脹的影響，下列敘述何者正確？",
    options: [
      { key: "A", text: "未達充分就業時，物價膨脹對生產者絕對不利" },
      { key: "B", text: "會降低貨幣的購買力" },
      { key: "C", text: "對債權人有利，對債務人不利" },
      { key: "D", text: "使進口減少，造成國際收支順差。" }
    ],
    answer: "B",
    explanation: "物價膨脹代表一般物價水準持續上漲，同樣金額的貨幣能買到的商品變少，必然「降低貨幣的購買力」。(A) 溫和通膨有時反而刺激生產；(C) 應為對債務人有利、債權人不利；(D) 國內物價上升會削弱出口競爭力、增加進口，傾向造成逆差。"
  },
  {
    id: 70,
    topic: "通貨膨脹與菲利浦曲線",
    question: "發生通貨膨脹時，對下列何種人最為不利？",
    options: [
      { key: "A", text: "債務人" },
      { key: "B", text: "商人" },
      { key: "C", text: "非固定收入者" },
      { key: "D", text: "存款人。" }
    ],
    answer: "D",
    explanation: "「存款人」持有的是名目貨幣債權（實質上即銀行的債權人），通貨膨脹會侵蝕存款的實質購買力，因此最為不利。債務人與能將成本轉嫁的商人通常相對有利。"
  },
  {
    id: 71,
    topic: "通貨膨脹與菲利浦曲線",
    question: "通貨膨脹發生時，對何人不利？",
    options: [
      { key: "A", text: "債權人" },
      { key: "B", text: "固定收入者" },
      { key: "C", text: "正存錢準備購屋之無殼蝸牛族" },
      { key: "D", text: "以上皆是" }
    ],
    answer: "D",
    explanation: "通貨膨脹會使債權人收回款項的實質價值縮水、固定收入者實質薪資下降，且房價上漲、現金縮水使存錢購屋族更加困難，故三者皆不利。"
  },
  {
    id: 72,
    topic: "通貨膨脹與菲利浦曲線",
    question: "通貨膨脹的結果通常對",
    options: [
      { key: "A", text: "債權人有利" },
      { key: "B", text: "債務人有利" },
      { key: "C", text: "債權人及債務人均有利" },
      { key: "D", text: "債權人及債務人均不利。" }
    ],
    answer: "B",
    explanation: "未預期的通貨膨脹會使實質利率下降，債務人得以用購買力較低的貨幣償還原本的名目債務，因此對「債務人有利」、對債權人不利。"
  },
  {
    id: 73,
    topic: "通貨膨脹與菲利浦曲線",
    question: "下列何者是痛苦指數 (misery index) 的定義？",
    options: [
      { key: "A", text: "通貨膨脹率和經濟成長率的加總" },
      { key: "B", text: "通貨膨脹率和失業率的加總" },
      { key: "C", text: "經濟成長率和失業率的加總" },
      { key: "D", text: "通貨緊縮率和經濟成長率的加總。" }
    ],
    answer: "B",
    explanation: "痛苦指數（Misery Index，又稱歐肯痛苦指數）＝ 通貨膨脹率 ＋ 失業率，數值越高表示民眾生活經濟壓力越大。"
  },
  {
    id: 74,
    topic: "通貨膨脹與菲利浦曲線",
    question: "假設你是一位借款者 (borrower)，你會偏好以下哪一種情況？",
    options: [
      { key: "A", text: "名目利率為 15%，而通貨膨脹率為 14%" },
      { key: "B", text: "名目利率為 20%，而通貨膨脹率為 25%" },
      { key: "C", text: "名目利率為 12%，而通貨膨脹率為 9%" },
      { key: "D", text: "名目利率為 5%，而通貨膨脹率為 1%。" }
    ],
    answer: "B",
    explanation: "借款者（債務人）偏好「實質利率最低」的情況。計算各選項實質利率（近似值 i − π）：(A) 15% − 14% = +1%；(B) 20% − 25% = -5%（精確值為 -4%，最低且為負利率！）；(C) +3%；(D) +4%。故選 (B)。"
  },
  {
    id: 75,
    topic: "國際貿易與匯率",
    question: "在其它情況不變下，新臺幣貶值對我國國際貿易所造成的影響為",
    options: [
      { key: "A", text: "出口增加，進口減少" },
      { key: "B", text: "出口減少，進口增加" },
      { key: "C", text: "出口不變，進口增加" },
      { key: "D", text: "出口減少，進口不變。" }
    ],
    answer: "A",
    explanation: "新臺幣貶值會使臺灣出口品以外幣計價變便宜（提升國際價格競爭力 → 出口增加），同時外國進口品以臺幣計價變貴（進口減少）。"
  },
  {
    id: 76,
    topic: "國際貿易與匯率",
    question: "若對進口品實施配額管制，則會造成",
    options: [
      { key: "A", text: "國內產量減少" },
      { key: "B", text: "國內需求量增加" },
      { key: "C", text: "國內滿足程度增加" },
      { key: "D", text: "國內價格大於國際價格。" }
    ],
    answer: "D",
    explanation: "進口配額（Import Quota）人為限制進口數量，使國內市場供給減少，導致「國內價格上升並高於國際價格」；同時國內產量增加、國內需求量減少、消費者滿足程度（福利）下降。"
  },
  {
    id: 77,
    topic: "國際貿易與匯率",
    question: "當他國產品以低於其國內市場的價格在我國大肆推銷時，可對其課徵",
    options: [
      { key: "A", text: "報復" },
      { key: "B", text: "平衡" },
      { key: "C", text: "財政" },
      { key: "D", text: "反傾銷 關稅。" }
    ],
    answer: "D",
    explanation: "以低於正常價值（其國內市場價格或成本）大量銷往他國稱為「傾銷」，進口國可依法課徵「反傾銷關稅」（Anti-dumping Duty）。（註：對外國出口補貼則課徵「平衡稅」）。"
  },
  {
    id: 78,
    topic: "國際貿易與匯率",
    question: "我國的外匯市場，如果其它情況不變，當外匯需求大於外匯供給，外匯匯率上升時，表示新臺幣",
    options: [
      { key: "A", text: "升值，有利出口" },
      { key: "B", text: "貶值，有利出口" },
      { key: "C", text: "升值，有利進口" },
      { key: "D", text: "貶值，有利進口。" }
    ],
    answer: "B",
    explanation: "我國匯率採直接報價法（每 1 美元可兌換多少新臺幣）。當外匯需求大於供給，外匯匯率上升（如由 30 元升至 32 元），代表美元升值、「新臺幣貶值」，因此「有利出口」。"
  },
  {
    id: 79,
    topic: "國際貿易與匯率",
    question: "一國貨幣貶值將",
    options: [
      { key: "A", text: "有利進口，不利出口" },
      { key: "B", text: "有利出口，不利進口" },
      { key: "C", text: "進、出口均有利" },
      { key: "D", text: "進、出口均不利。" }
    ],
    answer: "B",
    explanation: "本國貨幣貶值使本國出口品外幣價格降低、進口品本幣價格提高，因此「有利出口，不利進口」。"
  },
  {
    id: 80,
    topic: "國際貿易與匯率",
    question: "近年來臺幣的升值走勢，對我國的貿易",
    options: [
      { key: "A", text: "進口有利" },
      { key: "B", text: "進口不利" },
      { key: "C", text: "出口有利" },
      { key: "D", text: "無影響。" }
    ],
    answer: "A",
    explanation: "新臺幣升值代表同樣臺幣可以換得更多外幣、購買外國商品變便宜，故對「進口有利」、對出口不利。"
  },
  {
    id: 81,
    topic: "國際貿易與匯率",
    question: "我國對外貿易有鉅額順差，政府為避免新臺幣對美元升值，中央銀行在外匯市場",
    options: [
      { key: "A", text: "賣出美元" },
      { key: "B", text: "買入美元" },
      { key: "C", text: "提高新臺幣存款利率" },
      { key: "D", text: "由外匯市場決定。" }
    ],
    answer: "B",
    explanation: "鉅額貿易順差使市場上美元供給大增，形成新臺幣升值壓力。央行為阻升新臺幣，須在外匯市場「買入美元」（同時拋出新臺幣），以吸收過剩的美元供給。"
  },
  {
    id: 82,
    topic: "經濟成長",
    duplicateOf: 43,
    question: "下列何者將有助於一國長期每人實質國民所得水準的提升？",
    options: [
      { key: "A", text: "生育率提高" },
      { key: "B", text: "長期寬鬆貨幣政策" },
      { key: "C", text: "技術進步" },
      { key: "D", text: "以上皆是。" }
    ],
    answer: "C",
    explanation: "（同第 43 題）唯有「技術進步」能持續提升長期每人實質國民所得水準。"
  },
  {
    id: 83,
    topic: "經濟成長",
    question: "下列何項因素的變動因不會受到限制，而被視為促進經濟成長的最主要因素？",
    options: [
      { key: "A", text: "國人儲蓄率" },
      { key: "B", text: "人口成長率" },
      { key: "C", text: "技術進步率" },
      { key: "D", text: "貨幣供給成長率" }
    ],
    answer: "C",
    explanation: "儲蓄率有上限（不可能超過 100%）且資本累積有邊際報酬遞減，人口成長也受資源限制；唯有「技術進步率」的提升不受資源與上限限制，是推動長期經濟成長最主要的引擎。"
  },
  {
    id: 84,
    topic: "經濟成長",
    question: "下列何者不屬於經濟成長的來源？",
    options: [
      { key: "A", text: "資本持續累積" },
      { key: "B", text: "人力持續投入" },
      { key: "C", text: "中間財貨投入" },
      { key: "D", text: "技術進步與創新。" }
    ],
    answer: "C",
    explanation: "經濟成長衡量最終產出（實質 GDP）的增加，其基本生產要素來源為資本累積、人力投入與技術進步創新；「中間財貨」在國民所得統計中不重複計入最終產出，不屬於經濟成長來源。"
  },
  {
    id: 85,
    topic: "經濟成長",
    question: "下列何項因素，不利經濟成長？",
    options: [
      { key: "A", text: "消費意願下降" },
      { key: "B", text: "生產技術進步" },
      { key: "C", text: "實質資本增加" },
      { key: "D", text: "人力資本提升。" }
    ],
    answer: "A",
    explanation: "「消費意願下降」會導致總合需求萎縮、景氣趨緩，不利經濟成長；(B) 技術進步、(C) 實質資本增加、(D) 人力資本提升皆有利經濟成長。"
  },
  {
    id: 86,
    topic: "通貨膨脹與菲利浦曲線",
    duplicateOf: 74,
    question: "假設你是一位借款者 (borrower)，你會偏好以下哪一種情況？",
    options: [
      { key: "A", text: "名目利率為 15% 而通貨膨脹率為 14%" },
      { key: "B", text: "名目利率為 20% 而通貨膨脹率為 25%" },
      { key: "C", text: "名目利率為 12% 而通貨膨脹率為 9%" },
      { key: "D", text: "名目利率為 5% 而通貨膨脹率為 1%。" }
    ],
    answer: "B",
    explanation: "（同第 74 題）借款者偏好實質利率最低者：(B) 20% − 25% = -5% 為最低。"
  },
  {
    id: 87,
    topic: "通貨膨脹與菲利浦曲線",
    note: "本題同時出現精確解 (A) 2.8% 與近似解 (D) 3%，詳見下方解析說明。",
    question: "如果名目利率是 10%，通貨膨脹率是 7%，則實質利率是",
    options: [
      { key: "A", text: "2.8%" },
      { key: "B", text: "7%" },
      { key: "C", text: "3.3%" },
      { key: "D", text: "3%。" }
    ],
    answer: "A",
    explanation: "依精確費雪方程式：(1 + 名目利率) = (1 + 實質利率)(1 + 通膨率)，故實質利率 = (1.10 ÷ 1.07) − 1 ≈ 0.02804 = 2.8% → 選 (A)。【補充提醒】部分初等經濟學題庫若採「近似公式（實質利率 ≈ 名目利率 − 通膨率 = 10% − 7% = 3%）」會將標準答案設為 (D)，考前建議確認授課老師採用的公式版本。"
  },
  {
    id: 88,
    topic: "通貨膨脹與菲利浦曲線",
    duplicateOf: 73,
    question: "下列何者是痛苦指數 (misery index) 的定義？",
    options: [
      { key: "A", text: "通貨膨脹率和經濟成長率的加總" },
      { key: "B", text: "通貨膨脹率和失業率的加總" },
      { key: "C", text: "經濟成長率和失業率的加總" },
      { key: "D", text: "通貨緊縮率和經濟成長率的加總。" }
    ],
    answer: "B",
    explanation: "（同第 73 題）痛苦指數 ＝ 通貨膨脹率 ＋ 失業率。"
  },
  {
    id: 89,
    topic: "通貨膨脹與菲利浦曲線",
    duplicateOf: 71,
    question: "通貨膨脹發生時，對何人不利？",
    options: [
      { key: "A", text: "債權人" },
      { key: "B", text: "固定收入者" },
      { key: "C", text: "正存錢準備購屋之無殼蝸牛族" },
      { key: "D", text: "以上皆是。" }
    ],
    answer: "D",
    explanation: "（同第 71 題）債權人、固定收入者及存現金購屋族實質購買力皆會受損，故選「以上皆是」。"
  },
  {
    id: 90,
    topic: "通貨膨脹與菲利浦曲線",
    question: "物價膨脹時對何者有利？",
    options: [
      { key: "A", text: "勞動者" },
      { key: "B", text: "公務員" },
      { key: "C", text: "債務人" },
      { key: "D", text: "債權人。" }
    ],
    answer: "C",
    explanation: "物價膨脹使貨幣購買力下降，債務人還款時的實質負擔減輕，故對「債務人」有利。(B) 公務員多屬固定薪資收入者、(D) 債權人皆受損。"
  },
  {
    id: 91,
    topic: "通貨膨脹與菲利浦曲線",
    question: "菲利浦曲線 (Phillips curve) 是說明以下哪兩種經濟變數間的關係？",
    options: [
      { key: "A", text: "物價上漲率與失業率" },
      { key: "B", text: "物價上漲率與利率" },
      { key: "C", text: "所得與失業率" },
      { key: "D", text: "所得與利率。" }
    ],
    answer: "A",
    explanation: "菲利浦曲線（Phillips Curve）描繪短期內「物價上漲率（通貨膨脹率）與失業率」之間的反向抵換關係。"
  },
  {
    id: 92,
    topic: "通貨膨脹與菲利浦曲線",
    duplicateOf: 72,
    question: "通貨膨脹的結果通常對",
    options: [
      { key: "A", text: "債權人有利" },
      { key: "B", text: "債務人有利" },
      { key: "C", text: "債權人及債務人均有利" },
      { key: "D", text: "債權人及債務人均不利。" }
    ],
    answer: "B",
    explanation: "（同第 72 題）通貨膨脹通常對「債務人有利」、對債權人不利。"
  },
  {
    id: 93,
    topic: "國際貿易與匯率",
    duplicateOf: 76,
    question: "若對進口品實施配額管制，則會造成",
    options: [
      { key: "A", text: "國內產量減少" },
      { key: "B", text: "國內需求量增加" },
      { key: "C", text: "國內滿足程度增加" },
      { key: "D", text: "國內價格大於國際價格。" }
    ],
    answer: "D",
    explanation: "（同第 76 題）進口配額減少市場供給，導致「國內價格大於國際價格」。"
  },
  {
    id: 94,
    topic: "國際貿易與匯率",
    duplicateOf: 77,
    question: "當他國產品以低於其國內市場的價格在我國大肆推銷時，可對其課徵",
    options: [
      { key: "A", text: "報復" },
      { key: "B", text: "平衡" },
      { key: "C", text: "財政" },
      { key: "D", text: "反傾銷 關稅。" }
    ],
    answer: "D",
    explanation: "（同第 77 題）針對低價傾銷行為可課徵「反傾銷關稅」。"
  },
  {
    id: 95,
    topic: "國際貿易與匯率",
    duplicateOf: 75,
    question: "在其它情況不變下，新臺幣貶值對我國國際貿易所造成的影響為",
    options: [
      { key: "A", text: "出口增加，進口減少" },
      { key: "B", text: "出口減少，進口增加" },
      { key: "C", text: "出口不變，進口增加" },
      { key: "D", text: "出口減少，進口不變。" }
    ],
    answer: "A",
    explanation: "（同第 75 題）新臺幣貶值使出口品外幣價格變便宜、進口品臺幣變貴，故「出口增加，進口減少」。"
  },
  {
    id: 96,
    topic: "國際貿易與匯率",
    duplicateOf: 81,
    question: "我國對外貿易有鉅額順差，政府為避免新臺幣對美元升值，中央銀行在外匯市場",
    options: [
      { key: "A", text: "賣出美元" },
      { key: "B", text: "買入美元" },
      { key: "C", text: "提高新臺幣存款利率" },
      { key: "D", text: "由外匯市場決定。" }
    ],
    answer: "B",
    explanation: "（同第 81 題）為避免新臺幣升值，中央銀行在外匯市場「買入美元」以吸收過剩美元供給。"
  }
];
