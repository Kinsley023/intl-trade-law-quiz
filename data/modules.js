/* =====================================================================
   6-Day Study Sprint Plan, 19 Beginner-Friendly English Modules,
   and Searchable Glossary + Landmark Cases Dictionary
   Based on Prof. Pei-Kan Yang's International Trade Law (364 slides)
   ===================================================================== */

window.SPRINT_DAYS = [
  {
    day: 1,
    label: "Day 1",
    title: "基礎架構與 WTO 體制",
    goal: "搞懂為什麼需要國際貿易法、WTO 法源怎麼排位階、WTO 組織怎麼運作與投票。",
    modules: [1, 2, 3, 4],
    hasHighlight: false
  },
  {
    day: 2,
    label: "Day 2 ⭐",
    title: "邊境措施、關稅與數量限制",
    goal: "簡報劃記最密集的重頭戲！搞懂從價／從量稅、關稅減讓表、海關估價、原產地規則與配額禁令。",
    modules: [5, 6, 7],
    hasHighlight: true
  },
  {
    day: 3,
    label: "Day 3 ⭐",
    title: "不歧視兩大支柱（NT & MFN）",
    goal: "期末必考核心！分清楚「國民待遇（對內）」與「最惠國待遇（對外）」，以及 Art. III:2 第一句 vs 第二句。",
    modules: [8, 9, 10],
    hasHighlight: true
  },
  {
    day: 4,
    label: "Day 4 ⭐",
    title: "例外條款、RTA 與技術障礙",
    goal: "背熟 GATT 第 20 條「兩層次審查」、CU vs FTA 最大差異，以及 TBT 與 SPS 的分工與風險評估。",
    modules: [11, 12, 13],
    hasHighlight: true
  },
  {
    day: 5,
    label: "Day 5",
    title: "貿易救濟三巨頭",
    goal: "用對照表一次吃下反傾銷（廠商低價）、補貼平衡稅（政府給錢）、防衛措施（公平貿易暴增）。",
    modules: [14, 15, 16],
    hasHighlight: false
  },
  {
    day: 6,
    label: "Day 6",
    title: "服務、智財、爭端解決＋55 題總考",
    goal: "快速收尾 GATS 四模式、TRIPS 專利重點與 DSU 爭端程序，接著直接打 55 題全真模擬考並清零錯題！",
    modules: [17, 18, 19],
    hasHighlight: false
  }
];

window.STUDY_MODULES = [
  {
    id: 1,
    code: "M01",
    day: 1,
    titleEn: "Introduction & Economic Globalization",
    titleZh: "國際貿易法概論與經濟全球化",
    pages: "p. 3–13",
    isHighlighted: false,
    analogy: "想像世界各國原本各自開小雜貨店，貿易法就是把大家整合進同一個「有規則的大商場」——就算你是小店，只要有比較擅長做的東西（比較利益），照規則交易大家都能賺更多，也不怕大店隨便欺負人。",
    takeaways: [
      "國際貿易「公法」（條約、政府間 WTO 規則）vs「私法」（企業間的 FOB/CIF 貿易條件、信用狀 L/C）。",
      "經濟全球化兩大推手：科技降低「自然障礙（運輸／通訊）」，貿易自由化與投資降低「人為障礙」。",
      "亞當斯密「絕對利益」vs 李嘉圖「比較利益」：就算 B 國什麼都做得比 A 國慢，只要挑自己「相對最不差」的產品分工，貿易對雙方仍有利。",
      "各國為何搞保護主義？公共選擇理論（少數受損廠商聲音大）、幼稚產業保護、最適關稅、策略貿易、增加稅收、國安與非經濟價值（環保／衛生）。",
      "為何需要國際貿易規範？幫政府頂住國內遊說壓力、給貿易商可預測性，並讓弱國靠「規則導向（rule-oriented）」而非「實力導向（power-oriented）」獲得公平對待。"
    ],
    terms: [
      ["Comparative Advantage", "比較利益（David Ricardo）：看「相對」生產效率"],
      ["Public Choice Theory", "公共選擇理論：少數人損失集中、游說力強，導致政府保護"],
      ["Infant Industry", "幼稚／萌芽產業：先保護剛起步的國內新產業"],
      ["Rule-oriented vs. Power-oriented", "規則導向（保護弱國）vs 實力導向（大國說了算）"],
      ["Globaphiles vs. Globaphobes", "支持全球化派 vs 反全球化派"]
    ],
    cases: [],
    trap: "常考陷阱：FOB、CIF 與信用狀（Letter of Credit）屬於「國際貿易私法」，不是本課程核心的 WTO「國際貿易公法」；而比較利益理論是 David Ricardo 提出，不是 Adam Smith（他是絕對利益）。"
  },
  {
    id: 2,
    code: "M02",
    day: 1,
    titleEn: "WTO Legal Sources & Domestic/Intl Law",
    titleZh: "WTO 法源位階與國際法／內國法關係",
    pages: "p. 14–19",
    isHighlighted: false,
    analogy: "WTO 協定像一份「全套點餐（Single Undertaking）」，想加入就不能挑食！如果主合約（WTO 設立協定）跟附餐規定打架，聽主合約的；如果貨品大原則（GATT）跟專項規則（如衛生檢疫）打架，聽更專門的那份。",
    takeaways: [
      "1994 年 4 月 15 日簽署《馬喀拉什設立 WTO 協定》（16 條），底下有附件 1A（貨品 GATT 等）、1B（服務 GATS）、1C（智財 TRIPS）、附件 2（爭端解決 DSU）、附件 3（貿易政策審查 TPRM）、附件 4（複邊協定 PTA，不強制全員加入）。",
      "衝突處理黃金法則：① WTO 協定 vs 附件 → WTO 協定優先（Art. XVI:3）；② GATT 1994 vs 附件 1A 其他貨品協定 → 有衝突時「其他專門協定優先」，無衝突則「同時適用」。",
      "部長會議決議（Ministerial Decisions）：不能直接拿去告爭端解決，也未創設新權義。",
      "WTO 法不是孤島（not self-contained）：US—Gasoline 明確指出 WTO 法是整體國際公法的一部分；國內法不論「法條本身」還是「實際適用」都要符合 WTO（Art. XVI:4、India—Patents）。"
    ],
    terms: [
      ["Single Undertaking", "單一整體協定：全部多邊協定要簽就一起簽（附件四複邊除外）"],
      ["Annex 1A / 1B / 1C", "1A 貨品 (GATT)、1B 服務 (GATS)、1C 智財 (TRIPS)"],
      ["Annex 2 / 3 / 4", "2 爭端解決 (DSU)、3 政策審查 (TPRM)、4 複邊協定 (PTA)"],
      ["Direct Effect", "直接效力：國內法院能否直接拿 WTO 條文來判案（多數國家採間接適用）"]
    ],
    cases: [
      ["US—Gasoline", "確認 WTO 法是整體國際公法的一部分，解釋條約時不能脫離國際法孤立看待。"],
      ["Argentina—Footwear (EC)", "GATT 1994 與附件 1A 專門協定（如防衛協定）若無衝突，必須「同時適用」。"],
      ["EC—Bananas III", "同一項政府措施可能同時影響貨品與服務，GATT 與 GATS 可並行適用。"],
      ["India—Patents", "不僅國內法條文本身，連國內法的「實際執行與適用」都必須符合 WTO 規範。"]
    ],
    trap: "千萬別搞混衝突優先順序：WTO 設立協定 > 附件；而在附件 1A 裡面，發生衝突時是「其他專門貨品協定（如 SPS/TBT）」優先於「GATT 1994」（特別法優於普通法概念）！"
  },
  {
    id: 3,
    code: "M03",
    day: 1,
    titleEn: "WTO History, Membership & Structure",
    titleZh: "WTO 歷史背景、會員資格與組織架構",
    pages: "p. 20–30",
    isHighlighted: false,
    analogy: "1948 年原本想蓋一棟正式大樓（ITO），結果蓋不成，只好先用臨時帳篷（GATT 1947）撐了快 50 年，直到 1994 年烏拉圭回合才終於蓋出正式的 WTO 總部！而且不是只有「主權國家」能加入，台灣跟香港是以「獨立關稅領域」身分當正式會員。",
    takeaways: [
      "1944 布列敦森林會議成立 IMF 與世界銀行；1947 簽署 GATT 暫時適用議定書（PPA，含保護既有國內法的祖父條款 grandfather rights）；1948 哈瓦納憲章（ITO）流產，GATT 成為「事實上」的國際貿易組織。",
      "GATT 八回合談判必背三個轉折點：第 6 回合甘乃迪（納入非關稅障礙）、第 7 回合東京（複邊協定）、第 8 回合烏拉圭（東峽宣言納入服務貿易與智財，誕生 WTO）。",
      "會員資格：國家、獨立關稅領域（如台灣、香港）、歐盟（Art. XI）。開發中國家採「自我認定（self-selection）」，最低開發國家（LDCs）則看「聯合國名單（UN lists）」。",
      "成為會員兩條路：原始會員（Art. XI，1997/3 前，123 國）vs 入會談判（Art. XII，無期限，須經過四階段並談市場開放）。",
      "義務與豁免：不得對 WTO 設立協定提出保留（Art. XVI:5）；特殊情況可申請義務豁免 Waiver（如 Kimberley Process 血鑽石）；「不適用條款（Art. XIII）」只能在入會當時決定。",
      "組織架構：最高決策機構＝部長會議（每 2 年一次）；日常運作＝總理事會（每 2 個月），同時兼任 DSB（爭端）與 TPRB（審查）；下設三大特別理事會（貨品／服務／TRIPS）與準司法機構（Panel、AB）。"
    ],
    terms: [
      ["PPA & Grandfather Rights", "暫時適用議定書與祖父條款：允許既有不符國內法暫時保留"],
      ["Separate Customs Territory", "獨立關稅領域：台灣、香港成為 WTO 正式會員的身分"],
      ["Self-selection vs. UN Lists", "開發中國家自我認定 vs 最低開發國家依聯合國名單"],
      ["Waiver (Art. IX:3)", "義務豁免：特殊情況經部長會議核准（如血鑽石 Kimberley Process）"],
      ["Non-application Clause (Art. XIII)", "不適用條款：入會時雙方互不適用 WTO 協定"],
      ["Green Room Meeting", "綠室會議：少數大國私下先喬好的非正式閉門協商"]
    ],
    cases: [],
    trap: "超愛考細節：① WTO 設立協定「完全不得保留（no reservations）」；② 開發中國家是「自己宣告（self-selection）」，只有 LDCs 才是看聯合國名單；③ 部長會議是每「2 年」開一次，總理事會則是日常（約 2 個月）。"
  },
  {
    id: 4,
    code: "M04",
    day: 1,
    titleEn: "WTO Decision-Making & Transparency",
    titleZh: "WTO 決策機制、多數決門檻與透明化",
    pages: "p. 31–33",
    isHighlighted: false,
    analogy: "WTO 平常開會像全班聚餐選餐廳——採「共識決（沒人舉手反對就過）」，優點是大家都甘願配合，缺點是只要有 1 個人擺臭臉就會卡關。但到了爭端解決（DSU），為了防止敗訴國耍賴否決，改成「反面共識決」：除非全場連勝訴國自己都反對，否則自動通過！",
    takeaways: [
      "一般程序（Art. IX）：原則採「共識決（Consensus）」——只要沒有出席會員明確反對就通過（不須投票）；表決時採「一國一票，簡單多數決」。注意：共識決 ≠ 無異議決（Unanimous，不必人人投贊成，只要沒人反對即可）。",
      "五大「特殊投票門檻」必背口訣（三四／二三）：① 有權解釋（Art. IX:2）＝3/4；② 義務豁免 Waiver（Art. IX:3）＝3/4；③ 入會（Art. XII:2）＝2/3；④ 條文修正（Art. X）＝2/3；⑤ 預算與財務（Art. VII:3）＝2/3。",
      "爭端解決（DSU Art. 2.4）：小組成立、報告採納、授權報復採「反面共識決（Reverse Consensus）」。",
      "兩大參與批評：開發中國家被排除在綠室會議外＝「內部透明化（internal transparency）」問題；NGO／公民團體難參與＝「外部透明化（external transparency）」問題。",
      "法律效力：決定（Decisions）具有法律拘束力（分外部拘束會員、內部拘束下級組織）；建議（Recommendations）不具法律拘束力。"
    ],
    terms: [
      ["Consensus", "共識決：無人正式反對即通過（每人皆有實質否決權）"],
      ["Reverse Consensus", "反面共識決：除非全體一致反對，否則自動通過（DSU 專屬）"],
      ["Three-fourths (3/4) Majority", "四分之三多數決：條文有權解釋、豁免（Waiver）"],
      ["Two-thirds (2/3) Majority", "三分之二多數決：入會、修正、預算財務"],
      ["Internal vs. External Transparency", "內部透明化（開發中國家參與）vs 外部透明化（NGO 參與）"]
    ],
    cases: [],
    trap: "數字必背陷阱：有權解釋（Authoritative Interpretation）與豁免（Waiver）是「3/4」；入會（Accession）、修正（Amendment）與預算（Budget）是「2/3」！別記反了！"
  },
  {
    id: 5,
    code: "M05",
    day: 2,
    titleEn: "Tariffs, Negotiations & Concessions",
    titleZh: "關稅類型、減讓談判與關稅減讓表",
    pages: "p. 34–63",
    isHighlighted: true,
    analogy: "關稅就像是進國門時收的「合法過路費」。WTO 允許你收過路費，但不准你亂漲價——每國都要簽一張「價目表天花板（關稅減讓表 Schedule）」，實際收費可以比天花板便宜（優惠給大家），但絕對不能收超過天花板！",
    takeaways: [
      "⭐ 三種計稅方式：從量稅（Specific，按重量／數量，多用於農產品）；從價稅（Ad Valorem，按價格百分比，最透明、隨通膨自動調整，多用於工業產品）；混合稅（Mixed/Compound）。",
      "⭐ 三種對象分類：最惠國關稅（MFN，給所有 WTO 會員）、優惠性關稅（Preferential，給 RTA／雙邊協定或開發中／低度開發國）、非 MFN 也非優惠（給非 WTO 國家）。",
      "⭐ 關稅三大目的：增加政府歲收（對開發中國家重要）、保護國內產業、合理配置外匯（對機器設備等資本財課低稅、對化妝品等奢侈品課高稅）。",
      "⭐ 關稅障礙兩大現象：關稅高峰（Tariff Peaks，對農產品等敏感貨品留超高稅率）與關稅升級（Tariff Escalation，原料低稅、加工品高稅，阻礙開發中國家升級工業）。",
      "⭐ 談判兩原則：互惠原則（已開發國間完全互惠；對開發中國家採「相對互惠」，依 GATT Art. XXXVI:8 與授權條款 Enabling Clause）與 MFN 原則（會衍生「搭便車 free riders」問題）。",
      "四種減讓談判法：逐項談判（入會／初期）、全面線性減讓（甘乃迪回合，一律砍 50%）、調和公式（東京回合，高稅砍多、低稅砍少）、部門零關稅（如資訊電子產品）。",
      "⭐ 減讓表（Art. II:7 為 GATT 不可分割一部）：含 Part I（MFN）、II（優惠）、III（非關稅）、IV（農業承諾）。Art. II:1(a) 禁止給予低於減讓表待遇；Art. II:1(b) 禁止收超過拘束上限的關稅——單純「改變計稅方式（如從價改從量）」本身不違法，重點是換算後有沒有超過上限！",
      "修正或撤回減讓（Art. XXVIII）：須與「初始談判權（INR）」及「主要供應利益國」談判並提供補償，與「實質利益國」諮商；談不攏仍可改，但對方可撤回相當減讓。"
    ],
    terms: [
      ["Ad Valorem vs. Specific Duty", "從價稅（工業品、透明、抗通膨）vs 從量稅（農產品、按重量數量）"],
      ["Tariff Peaks & Escalation", "關稅高峰（敏感品高稅）vs 關稅升級（原料低稅、加工品高稅）"],
      ["Relative Reciprocity (Enabling Clause)", "相對互惠：已開發國不期待開發中國家給同等對價減讓"],
      ["Free Riders", "搭便車問題：因為 MFN，沒參與談判的國家也白白享受到降稅好處"],
      ["Bound vs. Applied Tariff", "拘束稅率（減讓表上限）vs 實際適用稅率（單方較低但不受拘束）"],
      ["Initial Negotiation Rights (INR)", "初始談判權：修訂關稅減讓表時必須談判的對象"]
    ],
    cases: [
      ["EC—Computer Equipment", "關稅減讓表是條約的一部分，必須用《維也納條約法公約》第 31 條尋找雙方「共同真意」，不能只靠單方主觀期待解釋。"]
    ],
    trap: "⭐ 簡報劃記必考：① 工業品多用「從價稅」、農產品多用「從量稅」；② 改變課稅類型（例如從從價稅改收從量稅）本身「不當然違法」，只有實際換算金額超過減讓表上限才違反 Art. II:1(b)！"
  },
  {
    id: 6,
    code: "M06",
    day: 2,
    titleEn: "Customs Classification, Valuation & Origin",
    titleZh: "關稅分類、海關估價、原產地與其他稅費",
    pages: "p. 64–99",
    isHighlighted: true,
    analogy: "海關要算出你該繳多少從價稅，必須回答三個問題：① 這是什麼貨？（分類 HS 編碼）② 它值多少錢？（估價，看實際發票交易價，不能海關自己亂喊價）③ 它從哪國來的？（原產地，決定要套哪一國的稅率）。",
    takeaways: [
      "⭐ 關稅分類：GATT 不強迫各國用哪套分類系統（但須符合 MFN），實務上多用世界關稅組織（WCO）制訂的 HS 國際商品統一分類制度（21 類、99 章）。",
      "關稅估價（GATT Art. VII & CVA）：從價稅須以「實際價值」為準。第一順位永遠是「交易價值（Transaction Value，Art. 1，實際支付或應付價格）」。",
      "估價替代順序（Art. 2→3→5→6→7）：相同貨物交易價 → 類似貨物交易價 → 減除價值（Art. 5）→ 計算價值（Art. 6）→ 最後合理方法（Art. 7）。★ 依 Art. 4，進口商可要求把 Art. 5 與 Art. 6 順序對調！",
      "Art. 7.2 絕對禁止的估價法：禁止用進口國國內貨價、禁止「兩法取其高」、禁止出口國內銷價、禁止最低關稅價、禁止恣意憑空認定。",
      "交易價調整（Art. 8）：Art. 8.1「必須加計」佣金仲介費（但『買方佣金 buying commissions』除外！）、包裝、權利金、轉售回饋；Art. 8.2「各國自選增減」運費、裝卸費、保險費。",
      "⭐ 原產地規則（Agreement on Rules of Origin）：分非優惠性（用於 MFN、反傾銷、防衛、產地標示等）與優惠性（用於 RTA/FTA）。判斷原則：價值增加原則（通常達 50%）與關稅分類變更原則；調和後標準（Art. 3(b)）＝「完全獲得（wholly obtained）」或「最後實質轉變（last substantial transformation）」。",
      "其他稅費（ODCs，Art. II:1(b) 第二句）：除通常關稅外的附加稅費必須「登錄在減讓表中」；例外（Art. II:2 & Art. VIII）允許收「與所提供服務成本相當」的規費，但不得當成間接保護或財政稅收。"
    ],
    terms: [
      ["HS System (WCO)", "國際商品統一分類制度：世界關稅組織制訂，21 類 99 章"],
      ["Transaction Value (CVA Art. 1)", "交易價值：海關估價第一順位，即實際支付或應付價格"],
      ["Buying Commissions", "買方佣金：Art. 8.1 明確排除，『不必』加進海關估價！"],
      ["Last Substantial Transformation", "最後實質轉變：多國共同製造時認定原產地的核心標準"],
      ["Value Added Principle", "價值增加原則：產品在某國境內增值達一定比例（通常 50%）即為原產國"],
      ["Cost of Services Rendered", "與服務成本相當（Art. VIII:1(a)）：海關手續費的合法上限"]
    ],
    cases: [],
    trap: "三大考場地雷：① 海關估價順序中，只有「Art. 5（減除法）與 Art. 6（計算法）」可由進口商要求對調；② Art. 8.1 佣金要加計，但「買方佣金（buying commissions）」除外；③ 報關手續費（Art. VIII）只能反映實際服務成本，不能按進口貨價比例抽成充當財政收入！"
  },
  {
    id: 7,
    code: "M07",
    day: 2,
    titleEn: "Quantitative Restrictions & Import Licensing",
    titleZh: "數量限制禁令、配額分配與輸入許可",
    pages: "p. 100–123",
    isHighlighted: true,
    analogy: "WTO 說「寧可你收關稅，也別限制進口數量」！因為收關稅像明碼標價，錢進國庫；但限制數量（配額）就像限量球鞋——搶到配額的進口商轉手漲價狂賺「配額租（Quota Rent）」，還容易引發官員收賄黑箱！",
    takeaways: [
      "⭐ 關稅優於數量限制的 4 大理由：① 較具透明性、好算成本；② 避免「配額租（quota rent）」（關稅利益歸政府，配額租歸進口商獨占漲價）；③ 避免行政貪腐、關說與黑箱；④ 較促進市場自由競爭。",
      "一般禁止原則（GATT Art. XI:1）：原則禁止「進口」與「出口」的任何數量限制（禁令、配額、非自動許可、最低進口價等），不論措施有沒有法律強制力（Japan—Semi-Conductors），也不須證明實際造成貿易損害（保護貿易機會，EEC—Oilseeds I）。",
      "⭐ 特定產品例外（Art. XI:2）：① 糧食等重要產品「嚴重短缺」時暫時禁止／限制出口；② 商品分類、分級、行銷標準；③ 農漁產品過剩時之限制。",
      "⭐ 必考觀念辨析：「關稅配額（Tariff Quota）」只是配額內低關稅、超過配額改課高關稅，並『不』禁止超過數量進口，所以性質上「不是數量限制」！而「自願出口設限（VER）」已被防衛協定 Art. 11.1(b) 明確禁止。",
      "⭐ 配額管理不歧視（Art. XIII）：合法的配額或關稅配額仍須對所有第三國一視同仁；分配「全球配額」時若用拍賣恐違反關稅拘束，故改用先到先配或無償抽籤；分配「國家配額」先協議，不成則按「先前代表期間（previous representative period）」比例分配。",
      "輸入許可協定（Import Licensing）：自動輸入許可＝所有符合條件的申請一律核准，最遲須在「10 個工作日」內核准；不得因微小文件錯誤（Art. 1.7）或運輸中微小數量／重量差異（Art. 1.8）拒絕。"
    ],
    terms: [
      ["Quota Rent", "配額租：配額造成市場缺貨漲價，超額利潤被進口商賺走"],
      ["Tariff Quota (TRQ)", "關稅配額：超過數量只加關稅不禁止進口，『非』數量限制！"],
      ["Voluntary Export Restraint (VER)", "自願性出口設限：被 WTO 防衛協定 Art. 11.1(b) 禁止"],
      ["Previous Representative Period", "先前代表期間（Art. XIII:2(d)）：無協議時分配國家配額的歷史比例基準"],
      ["Automatic Import Licensing", "自動輸入許可：所有申請皆核准，最慢 10 個工作日內發證"]
    ],
    cases: [
      ["Japan—Semi-Conductors", "即使政府行政指導沒有法律強制力，只要實質產生出口數量限制效果，仍違反 Art. XI:1。"],
      ["EEC—Oilseeds I", "違反 Art. XI:1 不須證明實際貿易量下降，重點是保護「競爭與貿易機會」。"],
      ["EEC—Apples I (Chile)", "對阿根廷等國談自願設限，卻對智利採單方強制配額，違反 Art. XIII:1 不歧視規則。"]
    ],
    trap: "⭐ 老師畫超大重點的陷阱：① 「關稅配額（Tariff Quota）」不是數量限制（屬於關稅工具），但管理上仍受 Art. XIII 不歧視拘束；② Art. XI:1 連「出口限制」也禁止，不是只管進口；③ 自動輸入許可審批上限是「10 個工作日」。"
  },
  {
    id: 8,
    code: "M08",
    day: 3,
    titleEn: "National Treatment: Internal Taxation (Art. III:2)",
    titleZh: "國民待遇（一）：內地稅與同類／競爭產品",
    pages: "p. 124–144",
    isHighlighted: true,
    analogy: "國民待遇就像「進了門就一視同仁」：外國酒在海關繳完關稅進入市場後，你不能對外國伏特加收 50% 內地貨物稅，卻只對本國燒酒收 10%！而且 Art. III:2 分成兩句：長得幾乎一樣的（第一句：嚴格零容忍，多收 1 塊就違法）vs 可以互相替代的（第二句：稅差要超過微量，且要有保護本國產業效果）。",
    takeaways: [
      "⭐ 規範目的：進口產品通過海關後，境內待遇須與國產同類產品一致，確保「平等競爭機會（equal competitive opportunity）」，而且不論該產品有沒有列在關稅減讓表內，都適用國民待遇！",
      "邊境措施（Art. II / XI）vs 境內措施（Art. III）：依 Ad Art. III Note，只要某稅費或法規同時適用於進口貨與本國同類貨，就算是在海關口岸徵收或執行，仍屬「境內措施（Art. III）」（即使國內目前沒生產同類貨也一樣，EC—Asbestos）。",
      "內地稅範圍：針對「產品」直接或間接課徵的增值稅（VAT）、銷售稅、貨物稅皆屬之；但所得稅（非針對產品）、關稅（邊境稅）、罰則（US—Tobacco）與履約保證金不是內地稅。",
      "⭐ Art. III:2 第一句（同類產品 Like Products）：採狹義個案判斷（4 標準：最終用途、消費者喜好、產品特性、稅則分類；不看關稅拘束或廠商規模）。日本燒酒案明確『否定』目的與效果審查（aims-and-effects test）。門檻超嚴格：不採貿易效果標準、不採「微量損害（de minimis）」——多課 0.1 元都算超額課稅！",
      "Art. III:2 第二句（直接競爭或可替代產品 DCS）：範圍比第一句寬，看動態與潛在需求（latent demand）、交叉需求彈性。要件較寬鬆：稅負差異必須「大於微量（more than de minimis）」，且須滿足最後要件「提供國內產業保護（so as to afford protection）」——從法規設計、架構與適用結果『客觀』判斷，不猜立法者心裡想什麼。"
    ],
    terms: [
      ["Ad Article III Note", "在進口口岸徵收但同時適用國產品的措施，仍屬 Art. III 境內措施"],
      ["Like Products (Art. III:2, 1st)", "同類產品（狹義）：物理特性、最終用途、消費者習慣、稅則分類"],
      ["De Minimis Test", "微量標準：第一句『不採』（零容忍）；第二句須『超過微量』才違法"],
      ["Directly Competitive or Substitutable (DCS)", "直接競爭或可替代產品（Art. III:2 第二句，含潛在需求）"],
      ["So As To Afford Protection", "提供國內保護（第二句要件）：依設計架構『客觀』認定，非主觀意圖"]
    ],
    cases: [
      ["Japan—Alcoholic Beverages II", "伏特加與日本燒酒是「同類產品」（第一句）；威士忌／白蘭地與燒酒是「直接競爭可替代產品」（第二句）；明確拒絕「目的與效果審查」。"],
      ["EC—Asbestos", "就算進口國境內沒有生產同類產品（石綿），針對產品的境內全面禁令仍適用 Art. III 而非 Art. XI。"],
      ["India—Autos", "把進口汽車零件數量綁定使用國產零件數量，屬於邊境數量限制（Art. XI）。"]
    ],
    trap: "期末考最愛把 Art. III:2 第一句跟第二句混在一起考！記住對比：第一句「同類產品（窄）」＋「零容忍（無 de minimis）」＋「不另審保護意圖」；第二句「直接競爭可替代（寬）」＋「須大於微量（more than de minimis）」＋「須客觀構成保護國內產業」！兩句都『不能』用其他優惠產品來抵銷。"
  },
  {
    id: 9,
    code: "M09",
    day: 3,
    titleEn: "National Treatment: Internal Regulations (Art. III:4)",
    titleZh: "國民待遇（二）：內地規則與實質不歧視",
    pages: "p. 145–153",
    isHighlighted: false,
    analogy: "除了收稅（Art. III:2），政府也不能用「奇怪的遊戲規則（Art. III:4）」暗中整外國貨！例如規定「所有啤酒都要坐公車運送」，字面上對國內外都一樣（形式平等），但外國啤酒根本沒辦法這樣運、成本暴增，這就是「事實上差別待遇（de facto）」，照樣違法！",
    takeaways: [
      "GATT Art. III:4 三要件：① 系爭措施為影響銷售、購買、運輸、配銷或使用的法律、規則或要求（laws, regulations, requirements）；② 進口與國內產品為「同類產品」；③ 進口產品受到「較差待遇（treatment less favourable）」。",
      "範圍超廣：「affecting（影響）」包含實體法與程序法、一般法規與個案要求，甚至「私人行為」只要與政府行為有緊密關連（nexus）也涵蓋在內。",
      "Art. III:4 的「同類產品」比 Art. III:2 第一句『寬』！其範圍大約等同於 Art. III:2 的「同類產品＋直接競爭可替代產品」合起來，核心是看產品在市場上的競爭關係。",
      "四大判斷因素同上，且 EC—Asbestos 認定「致癌等健康風險」可納入物理特性與消費者偏好考量（所以石綿與無害替代纖維『不是』同類產品！）；但原則上與製造方法（PPM，如 US—Tuna 捕鮪魚方式）無關。",
      "「不低於之待遇（no less favourable）」：重點是『有效的公平競爭機會』。對進口貨更好→不違法；形式不同不必然違法，但「形式相同」若在事實上不利進口貨（de facto）一樣違法！且『不得』主張用其他好處抵銷。"
    ],
    terms: [
      ["Laws, Regulations & Requirements", "包含一般法規、個案要求，以及與政府有緊密關連（nexus）的私人行為"],
      ["PPM (Process & Production Method)", "製程與製造方法：不影響產品物理特性時，與「同類產品」判斷無關"],
      ["De Jure vs. De Facto Discrimination", "法律上（明文寫出國籍）vs 事實上（字面中性但實質不利進口）"],
      ["No Offsetting", "不得抵銷原則：不能說「我這邊虧待進口貨，但別的地方有優待它」"]
    ],
    cases: [
      ["EC—Asbestos", "石綿具高度致癌健康風險，影響物理特性與消費者偏好，故石綿製品與替代纖維非 Art. III:4 同類產品。"],
      ["US—Tuna", "捕鮪魚時有沒有誤殺海豚屬於製程（PPM），不改變鮪魚本身特性，故兩者仍為同類產品。"],
      ["US—Malt Beverages", "要求啤酒須透過特定大眾運輸工具配送，大幅增加進口啤酒成本，違反 Art. III:4。"],
      ["Canada—Provincial Liquor Board", "最低售價規定讓便宜的進口酒無法以價格優勢競爭，構成較差待遇。"]
    ],
    trap: "超常考比較題：Art. III:4 的「同類產品（like products）」比 Art. III:2 第一句更『寬』（因為 Art. III:4 沒有第二句，所以直接涵蓋了競爭替代關係）！而且「形式上完全一樣的法規」仍可能構成事實上歧視而違反 Art. III:4！"
  },
  {
    id: 10,
    code: "M10",
    day: 3,
    titleEn: "Most-Favoured-Nation (MFN) Treatment",
    titleZh: "最惠國待遇原則（GATT Art. I & GATS Art. II）",
    pages: "p. 154–165",
    isHighlighted: false,
    analogy: "如果國民待遇是「把外國人當自己人」，那最惠國待遇（MFN）就是「把所有外國朋友一視同仁」！你只要給任何一個國家（哪怕它不是 WTO 會員！）某項關稅或法規優惠，就必須『立刻且無條件』送給所有 WTO 會員國的同類產品。",
    takeaways: [
      "法律性質：MFN 是「條約義務」，並『不是』國際習慣法——沒有簽 WTO 或貿易協定就沒有拘束力。",
      "優點與缺點：符合比較利益、確保雙邊減讓不縮水、降低國際緊張與行政干預；唯一大缺點是關稅談判的「搭便車（free-rider）」問題。",
      "GATT Art. I:1 三要件：① 賦予任何形式利益（涵蓋關稅、手續費、內地稅、內地規則）；② 涉及「同類產品」；③ 沒有「立即且無條件（immediately and unconditionally）」給予所有會員國同類產品。",
      "Art. I:1 超廣適用範圍：同時管「進口」與「出口」（國民待遇只管進口！）；給『非 WTO 會員國』的好處也要比照給 WTO 會員；不管關稅有沒有拘束都適用；同時禁止法律上（de jure）與事實上（de facto）歧視。",
      "「無條件」的意義：不能要求對方必須在本國組裝零件或簽特定合作契約才給優惠。",
      "服務貿易最惠國（GATS Art. II）：涵蓋四種服務型態與「影響」服務貿易的一切措施（排除政府行使公權力的服務）；注意「同類服務」不等於自動就是「同類服務提供者」；且 GATS Art. II:2 允許成員在附件中列出『最惠國豁免』。"
    ],
    terms: [
      ["Treaty Obligation (Not CIL)", "條約義務：MFN 並非國際習慣法，須有協定才有拘束力"],
      ["Immediately and Unconditionally", "立即且無條件：不可附帶要求對等讓步或國內組裝條件"],
      ["Imports AND Exports", "GATT MFN 同時規範進口與出口（對比：國民待遇僅規範進口）"],
      ["GATS Art. II Exemptions", "GATS 允許會員在附件列出最惠國待遇的例外豁免項目"]
    ],
    cases: [],
    trap: "三個經典考點別踩雷：① MFN 『不是』國際習慣法；② 國民待遇只管「進口」，但 MFN 連「出口」也管；③ 就算你只是給一個「非 WTO 會員國」降稅，你還是必須立刻無條件把同樣的優惠給所有 WTO 會員國！"
  },
  {
    id: 11,
    code: "M11",
    day: 4,
    titleEn: "General & Security Exceptions (Arts. XX & XXI)",
    titleZh: "一般例外（兩層審查）與國家安全例外",
    pages: "p. 166–190",
    isHighlighted: true,
    analogy: "GATT 第 20 條是會員國的「正當防衛條款」：當你為了救人命、護生態而不得不違反自由貿易規則時，WTO 給你一張免死金牌——但必須連過兩關：第一關「理由合格（各款）」，第二關「手段沒偷夾私貨、沒雙重標準（本文 Chapeau）」。",
    takeaways: [
      "性質與解釋：只有在措施『先違反』GATT 其他條文時才需要援引 Art. XX（US—Section 337）；它是「有限制（列舉事由）」且「附條件」的例外，採「衡平與個案解釋」而非死板限縮解釋。",
      "⭐ 兩層次審查順序（Two-tier test，US—Gasoline & US—Shrimp）：先審第 20 條「各款（a–j）」是否暫時符合 → 再審「本文（Chapeau）」有無濫用！順序絕不可顛倒。",
      "⭐ Art. XX(b) 保護人類、動植物生命或健康：須符合「政策目的」＋「必要性測試（Necessity test）」——有沒有其他較不限制貿易、且合理可採用（reasonably available）的替代方案？各國有權自訂「保護程度（level of protection）」（EC—Asbestos）。",
      "Art. XX(d) 確保不違反 GATT 的國內法令之遵循：該國內法本身必須合法（US—Gasoline）；必要性採「權衡衡量法（weighing and balancing）」（韓國牛肉案三因素：保護價值重要性、措施貢獻度、貿易限制程度）。",
      "⭐ Art. XX(g) 保存可耗盡自然資源（三要件）：① 包含有生命可再生資源（如海龜，以「永續發展」解釋）；② 「與之有關（relating to）」＝密切且真正關連（close and real，比『必要』寬鬆！）；③ 須同時限制國內生產或消費（一體適用 even-handed）。",
      "⭐ Art. XX 本文（Chapeau，善意與禁止權利濫用）：禁止在相同條件國家間為「恣意或不正當歧視」（對不同條件國家強套同一標準、或未經多邊協商就單邊禁止皆屬之），亦禁止構成「對國際貿易的偽裝限制」。",
      "GATT Art. XXI 安全例外：保護基本安全利益之資訊、核分裂物質、軍火武器、戰時或國際關係緊急狀態（條文用『which it considers necessary』賦予高度裁量）及履行聯合國憲章義務。"
    ],
    terms: [
      ["Two-Tier Test", "兩層次審查：先檢驗各款（a–j）要件，再檢驗本文（Chapeau）"],
      ["Chapeau (Good Faith)", "第 20 條本文：體現善意原則與禁止權利濫用"],
      ["Necessity Test (Art. XX(b)/(d))", "必要性測試：權衡價值重要性、貢獻度、貿易限制與合理替代方案"],
      ["Relating To (Art. XX(g))", "與之有關：比 necessary 寬鬆，只須「密切且真正關連」＋國內同步限制"],
      ["Exhaustible Natural Resources", "可耗盡自然資源：不只礦物，也包括海龜等活體生物資源"],
      ["Level of Protection", "保護程度：WTO 尊重各國自訂健康／環保標準高低（EC—Asbestos）"]
    ],
    cases: [
      ["Thailand—Cigarettes", "泰國以護健康為由禁止洋菸進口，但 WTO 說用「成分管制、標示、禁廣告」就能達成目的，沒通過 Art. XX(b) 必要性測試。"],
      ["EC—Asbestos", "法國全面禁石綿，加拿大說可改「管制使用」；上訴機構說各國可自訂『零風險』保護程度，管制使用達不到零風險，故全面禁止通過 Art. XX(b)！"],
      ["Korea—Various Measures on Beef", "提出 Art. XX(d) 必要性「權衡衡量法（weighing and balancing）」三大考量因素。"],
      ["US—Gasoline & US—Shrimp", "兩案環保措施都過了第一關 Art. XX(g)（海龜算可耗盡資源且有足夠管轄關連），卻雙雙死在第二關「本文（Chapeau）」的單邊歧視！"]
    ],
    trap: "⭐ 簡報劃記超重點：① 順序一定是「先各款、後本文」；② (a)(b)(d) 用字是嚴格的 `necessary to`，但 (g) 用字是較寬鬆的 `relating to`（外加國內同步限制）；③ US—Gasoline 與 US—Shrimp 都是過了 (g) 款、死在「本文」！"
  },
  {
    id: 12,
    code: "M12",
    day: 4,
    titleEn: "Regional Trade Agreements (RTAs)",
    titleZh: "區域貿易協定（GATT Art. XXIV & GATS Art. V）",
    pages: "p. 191–224",
    isHighlighted: true,
    analogy: "RTA 就像是 WTO 大家庭裡允許幾個鄰居組「私下免稅小圈圈」（例如美加墨或歐盟）。原則上這違反 MFN，但只要滿足「對內幾乎全免稅、對外不准變貴」，WTO 就破例放行！其中 FTA 是各自管對外關稅，CU（關稅同盟）則是對外也統一收一樣的關稅。",
    takeaways: [
      "經濟效應兩面刃：對內增加「貿易創造（trade creation）」，但可能把原本跟更有效率外部國家的生意搶過來，造成「貿易轉向（trade diversion）」。",
      "⭐ GATT Art. XXIV 涵蓋三種 RTA：關稅同盟（Customs Union, CU）、自由貿易區（Free Trade Area, FTA）、過渡協定（Interim Agreement, IA，依 1994 瞭解書除例外情況「不得超過 10 年」）。",
      "⭐ CU vs FTA 最大差別：兩者對內都消除「絕大部分貿易（substantially all the trade）」關稅與其他限制商業規章（ORRCs）；差別在對外——CU 有「共同對外關稅（Common External Tariff, CET）」，FTA 各成員則各自決定對外關稅（因此需要優惠原產地規則防洗產地）。",
      "援引 RTA 抗辯的兩層檢驗（Turkey—Textiles，舉證責任在被告）：① 該 RTA 須符合 Art. XXIV:5 與 XXIV:8 要件；② 若不採該違反 WTO 的措施，將「阻礙（prevent / make impossible）」該 CU 或 FTA 之成立（且措施須於『成立當時』採行）。",
      "對外標準（不准比成立前更高或更嚴）：CU（Art. XXIV:5(a)）看「整體平均水準（general incidence / on the whole）」（個別稅率若調高依 Art. XXIV:6 協商補償）；FTA（Art. XXIV:5(b)）逐項比較「相對應（corresponding）」稅率，成立時不可調高任何單項關稅！",
      "服務業 RTA（GATS Art. V）：涵蓋「相當部門（substantial sectoral coverage）」且不得事前排除任一服務模式、消除絕大部分國民待遇歧視、不提高對外整體障礙。",
      "透明化審查機構：GATT Art. XXIV 與 GATS Art. V 由「區域貿易協定委員會（CRTA）」審查；開發中國家依授權條款簽署的 RTA 由「貿易與發展委員會（CTD）」審查。"
    ],
    terms: [
      ["Customs Union (CU) vs. FTA", "CU 對外採「共同對外關稅」；FTA 成員對外各自決定關稅"],
      ["Interim Agreement (10-Year Rule)", "過渡協定：須於合理期間完成整合，除例外不得超過 10 年"],
      ["Substantially All the Trade", "絕大部分貿易：質（主要產業部門）與量（如 95% 貿易／稅號），介於 some 與 all 之間"],
      ["Trade Creation vs. Trade Diversion", "貿易創造（好）vs 貿易轉向（從高效率外國轉向小圈圈內，壞）"],
      ["CRTA vs. CTD", "CRTA 審 GATT 24／GATS 5；CTD 審授權條款（Enabling Clause）RTA"]
    ],
    cases: [
      ["Turkey—Textiles", "確立 RTA 抗辯「兩層檢驗」：被告須證明該違反 WTO 的措施是成立關稅同盟所『必要』（沒有它就組不成），否則不能拿 Art. XXIV 當擋箭牌。"],
      ["US—Line Pipe", "涉及在 RTA 成立『之後』才採行的具體防衛措施是否受 Art. XXIV 豁免之爭議。"]
    ],
    trap: "⭐ 簡報藍字劃記超愛考：① CU 跟 FTA 的核心差異是「共同對外關稅（Common External Tariff）」；② 過渡協定合理期間上限是「10 年」；③ CU 對外看『整體平均（on the whole）』可調高部分關稅再補償，但 FTA 成立時『任何單項關稅都不能調高』！"
  },
  {
    id: 13,
    code: "M13",
    day: 4,
    titleEn: "TBT & SPS Agreements",
    titleZh: "技術性貿易障礙與動植物衛生檢疫協定",
    pages: "p. 225–238, 300",
    isHighlighted: false,
    analogy: "這兩個協定專管「不是關稅、卻很會擋貨的技術規定」：TBT 管一般產品規格（像插頭形狀、安全標章、包裝標示）；SPS 則是專門管「吃下肚的食安與動植物病蟲害檢疫」，而且因為農產品特別敏感，SPS 強制要求拿出「科學證據與風險評估」！",
    takeaways: [
      "TBT 三大名詞定義（Annex 1）：技術性規章（Technical Regulation＝『強制』遵守）；標準（Standard＝『自願』非強制，由認可機構通過）；符合性評定程序（檢驗產品是否合格的程序）。",
      "TBT 適用範圍：涵蓋工業與農產品及「與產品有關的製程（PPM）」，適用於中央、地方及非政府機構；但『明確排除』SPS 檢疫事項（Art. 1.5）與政府採購規格（Art. 1.4）。",
      "TBT 核心義務：不歧視（2.1）、不造成不必要貿易障礙（2.2）、有國際標準時應以之為基礎（2.4）；若為了合法目的且依據國際標準訂定，『推定』不造成不必要障礙（可反證推翻，2.5）。",
      "SPS 適用範圍（Annex A）：保護人類／動物免於「有害食品」風險，以及人／動／植物免於「疾病或病蟲害」風險——★ 僅限保護『進口國境內』之生命健康（排除境外環保／衛生問題）！符合 SPS 即推定符合 GATT 1994（Art. 2.4）。",
      "SPS 與國際標準三選擇（Art. 3）：① 根據國際標準（3.1）；② 與國際標準一致（3.2，推定符合 SPS）；③ 採比國際標準『更高』的保護水準（3.3）→ 可以，但必須提出足夠科學證據並做「風險分析」。",
      "風險評估（科學驗證，Art. 5.1–5.3）vs 風險管理（政策決定保護程度與措施，Art. 5.4–5.6）：風險評估必須證明「真正風險」（不能只是理論不確定性），可針對質與量，也不必自己做（可引用他國或國際組織評估）。若科學證據不足，Art. 5.7 允許採取「暫時性措施」。"
    ],
    terms: [
      ["Technical Regulation vs. Standard", "技術性規章（強制性）vs 標準（自願性、非強制）"],
      ["SPS Territorial Scope", "SPS 僅保護「進口會員國境內」之生命與健康"],
      ["Risk Assessment vs. Risk Management", "風險評估（科學驗證風險）vs 風險管理（政策決定保護程度與手段）"],
      ["Provisional Measures (SPS Art. 5.7)", "科學證據不足時，允許先採取暫時性預防檢疫措施"]
    ],
    cases: [],
    trap: "三大細節必考：① TBT 的「規章」是強制、「標準」是自願；② TBT 跟 SPS 互斥，動植物檢疫歸 SPS 管、不歸 TBT 管；③ SPS 只管「本國境內」的食安與病蟲害，不管國外生態；④ 會員國可以採比國際標準更嚴的 SPS 措施，但前提是要有科學證據與風險評估！"
  },
  {
    id: 14,
    code: "M14",
    day: 5,
    titleEn: "Trade Remedies I: Anti-Dumping (ADA)",
    titleZh: "貿易救濟（一）：反傾銷協定",
    pages: "p. 239–261",
    isHighlighted: false,
    analogy: "「傾銷」就是外國廠商玩差別定價：在自己國內賣 100 元，出口到我們國家卻賤賣 60 元想搶市場！WTO 規定：這是「私人廠商行為」，所以 WTO 不直接禁止傾銷；但只要害到我們的國內產業，我們政府就可以自己調查並加課「反傾銷稅」反擊！",
    takeaways: [
      "WTO 態度：傾銷（出口價格 < 正常價值）是廠商的私人行為，本身『不當然違法』；唯有造成進口國國內產業損害時才可非難，由進口國採「單邊」反傾銷措施救濟。",
      "三大實體要件：① 存在「傾銷」（正常價值 > 出口價格）；② 對國內產業造成「實質損害（material injury）」或實質損害之虞；③ 兩者具「因果關係」（含 Art. 3.5 非歸屬要件 non-attribution：不能把其他因素造成的損害算到傾銷頭上）。",
      "正常價值（Normal Value，Art. 2.1）：同類產品在出口國國內「常規交易（排除低於成本或關係人交易）」的「出廠階段（ex-factory）」價格；若無，則改採「銷往第三國價格」或「成本＋利潤建構價」（Art. 2.2）。",
      "傾銷差額（Dumping Margin）三種算法（Art. 2.4.2）：加權平均對加權平均、逐筆對逐筆；只有在出現針對特定買主／地區／期間的顯著價差時，才可用「加權平均對逐筆」。",
      "國內產業（Art. 4.1）：國內同類產品全體或主要比例生產者（排除與出口商／進口商有關聯者；特殊情況可承認「地區產業」）。實質損害之虞（Art. 3.7）須基於事實且具可預見性與立即性。",
      "三種反傾銷措施：① 暫時性措施（Art. 7：展開調查至少『60 天』後才能採行，期間最長『4 個月』，應出口商要求可至 6 個月；若審查較低稅額則為 6/9 個月）；② 價格具結（Art. 8：出口商自願漲價或停止傾銷，須在初步肯定認定後）；③ 終局反傾銷稅（Art. 9：稅額不得超過傾銷差額，鼓勵採「較低稅額規則 lesser duty rule」）。"
    ],
    terms: [
      ["Normal Value vs. Export Price", "正常價值（母國內銷常規價）vs 出口價格；前者大於後者＝傾銷"],
      ["Ex-Factory Level", "出廠階段：公平比較正常價值與出口價格的基準點"],
      ["Material Injury", "實質損害（反傾銷與補貼標準，比防衛措施的『嚴重損害』低）"],
      ["Non-Attribution (Art. 3.5)", "非歸屬要件：不得將非傾銷因素導致的損害歸咎於傾銷"],
      ["Price Undertaking (Art. 8)", "價格具結：出口商自願漲價以換取暫停或終止調查"],
      ["Lesser Duty Rule", "較低稅額規則：若低於傾銷差額的稅已夠消彌損害，鼓勵課較低稅"]
    ],
    cases: [],
    trap: "必背數字與概念陷阱：① WTO「並不禁止」傾銷（因屬私人行為），只有造成損害才可課反傾銷稅；② 暫時性反傾銷措施不能馬上課，必須在展開調查滿「60 天」後，且一般不得超過「4 個月」；③ 反傾銷看的是「實質損害（material injury）」。"
  },
  {
    id: 15,
    code: "M15",
    day: 5,
    titleEn: "Trade Remedies II: Subsidies & CVMs (SCM)",
    titleZh: "貿易救濟（二）：補貼與平衡措施協定",
    pages: "p. 262–280",
    isHighlighted: false,
    analogy: "跟傾銷不同，「補貼」是外國『政府』拿公帑偷幫自家企業作弊（例如發補助、免稅、超低利貸款）。WTO 只管「偏心給特定人（特定性）」的補貼，還用紅綠燈分類：出口補貼跟進口替代補貼是紅燈（直接禁止），其他造成傷害的是黃燈（可控訴／課平衡稅）。",
    takeaways: [
      "補貼三要件（SCM Art. 1.1）：① 財務支出（直接撥款、貸款、擔保、免稅、低價供貨等）或所得／價格支持；② 由「政府或公部門（含地方政府、國營事業或政府指示的私人機構）」提供；③ 給予「利益（benefit）」——★ 判斷標準不是看政府花多少錢，而是從『受領人』角度看條件是否優於「市場行情」！",
      "特定性門檻（Specificity，Art. 2）：WTO 不管人人有份的一般性公共建設，只管「特定」補貼——分 4 種：特定企業、特定產業、特定區域、以及禁止補貼（直接推定具特定性）；同時涵蓋法律上（de jure）與事實上（de facto）特定性。",
      "三類補貼：① 禁止補貼（Art. 3 紅燈：以『出口表現』為條件的出口補貼、以『購買國產品』為條件的進口替代補貼）；② 可控訴補貼（Art. 5 黃燈：造成他國產業損害、GATT 利益減損、或嚴重損害利益）；③ 不可控訴補貼（綠燈）。",
      "兩條救濟途徑（Art. 4/7 & Part V）：因為是『政府行為』，受害國除了像反傾銷一樣走「單邊救濟（課徵平衡稅 Countervailing Duty）」，還可以直接告上 WTO 走「多邊救濟（要求撤銷補貼）」！",
      "傾銷 vs 補貼核心差異：兩者都屬不公平貿易且使出口價變低，但傾銷是『廠商行為』（僅能單邊救濟），補貼是『政府行為』（可單邊＋多邊救濟，外交能見度更高）。"
    ],
    terms: [
      ["Financial Contribution + Benefit", "財務支出＋利益給予（以『受領人』的市場基準判斷，非政府成本）"],
      ["Specificity (4 Types)", "特定性：企業、產業、區域、禁止補貼（含 de jure 與 de facto）"],
      ["Prohibited Subsidies (Art. 3)", "禁止補貼：出口補貼（export）與進口替代補貼（import substitution）"],
      ["Actionable Subsidies (Art. 5)", "可控訴補貼：須證明造成實質損害、利益減損或嚴重侵害"],
      ["Countervailing Duty (CVD)", "平衡稅：針對外國政府補貼採行的單邊救濟關稅"]
    ],
    cases: [],
    trap: "兩大常考陷阱：① 判斷有沒有「給予利益（conferring a benefit）」，是看「受領人拿到的條件有沒有比市場好」，『不是』看政府花了多少成本！② 傾銷只能走單邊救濟，補貼可以「單邊（平衡稅）＋多邊（WTO 提告撤銷）」雙軌救濟！"
  },
  {
    id: 16,
    code: "M16",
    day: 5,
    titleEn: "Trade Remedies III: Safeguards & Comparison",
    titleZh: "貿易救濟（三）：防衛措施與三制度總比較",
    pages: "p. 281–297",
    isHighlighted: false,
    analogy: "防衛措施是 WTO 留給各國的「緊急煞車（安全瓣 Safety Valve）」：外國廠商沒有傾銷、外國政府也沒作弊（完全是『公平貿易』！），但進口貨突然暴增快把本國產業壓垮了。WTO 讓你暫時踩煞車喘口氣（最多 4～8 年），但門檻最高（要「嚴重損害」），還要對所有來源國一視同仁並給予補償！",
    takeaways: [
      "本質與目的：針對「公平貿易」突發進口暴增的緊急安全瓣，讓國內產業有喘息與自我調整空間；禁止「灰色領域措施」（VERs 自願出口設限、VRAs、OMAs）。",
      "法源同時適用（Argentina—Footwear (EC)）：防衛協定並未取代 GATT 第 19 條，所以除了證明進口暴增、嚴重損害與因果關係外，仍必須證明「不可預見之發展（unforeseen developments）」！",
      "實體要件（比反傾銷嚴格得多）：① 進口增加（絕對增加或相對增加，須近期、突然、急遽且大量）；② 「嚴重損害（serious injury）」或之虞（比反傾銷的『實質損害』標準更嚴格！）；③ 因果關係＋區分其他因素（非歸屬）。",
      "形式與期限：可採「提高關稅（超過拘束）」或「數量限制」；性質屬暫時性，最長「4 年」，若證明必要且國內產業已在調整，展延後總計最長不得超過「8 年」。",
      "不歧視適用與例外：原則依 MFN 適用於『所有來源國』進口產品（Art. 2.2，不得挑特定國家打！）；兩大例外：① 配額調控例外（Art. 5.2(b) 特定國暴增比例過大）；② 開發中國家排除（Art. 9.1）。",
      "補償與報復：因針對公平貿易，須與受影響出口國協商補償；談不攏對方可報復停止相當減讓。",
      "三救濟終極對照（簡報 p. 297）：反傾銷＝不公平／廠商／實質損害／單邊；補貼＝不公平／政府／實質損害等／單邊＋多邊；防衛＝公平貿易／嚴重損害／須補償且原則適用所有國！"
    ],
    terms: [
      ["Safety Valve (Fair Trade)", "安全瓣：防衛措施針對的是「公平貿易」，而非不公平競爭"],
      ["Unforeseen Developments", "不可預見之發展（GATT Art. XIX）：與防衛協定同時適用"],
      ["Serious Injury", "嚴重損害：比反傾銷／補貼的『實質損害（material injury）』更嚴格"],
      ["Grey-Area Measures (Prohibited)", "灰色領域（VERs, VRAs, OMAs）：全遭防衛協定禁止"],
      ["4 Years (Max 8 Years)", "防衛措施基本上限 4 年，展延後總計不得超過 8 年"]
    ],
    cases: [
      ["Argentina—Footwear (EC)", "上訴機構裁定 GATT Art. XIX 與防衛協定必須同時適用，即使防衛協定沒寫，仍須證明「不可預見之發展」。"]
    ],
    trap: "期末考最愛把「反傾銷、補貼、防衛」混在一起出比較題！記住防衛措施四個獨特標籤：① 對象是『公平貿易』；② 傷害標準是更高的『嚴重損害（serious injury）』；③ 原則上要『不歧視適用所有國家』；④ 最長『4 年／展延共 8 年』且要給『補償』！"
  },
  {
    id: 17,
    code: "M17",
    day: 6,
    titleEn: "General Agreement on Trade in Services (GATS)",
    titleZh: "服務貿易總協定（四模式與特定承諾表）",
    pages: "p. 298–312",
    isHighlighted: false,
    analogy: "賣手機（貨品）可以在海關拆箱課稅，但賣法律諮詢、觀光、銀行服務看不到也摸不著、不能存倉庫（不可儲存性），所以服務貿易的障礙幾乎都在「國內法規」！而且 GATS 很溫柔：你只對自己親手寫進「特定承諾表」的服務部門受拘束，沒寫就不綁手腳。",
    takeaways: [
      "服務兩大特性：「不可儲存性（生產與消費同時發生）」與「服務者與使用者緊密互動」。主要障礙來自「國內規範」而非邊境關稅；GATS 並不要求解除管制（deregulation）。",
      "四種服務提供型態（Modes of Supply，必背情境配對！）：Mode 1 跨國提供（線上課程、跨國匯款，人不動服務動）；Mode 2 海外消費（出國旅遊、留學，消費者出國）；Mode 3 商業呈現（外商銀行來台開分行）；Mode 4 自然人移動（外籍顧問飛來短期出差）。",
      "GATS 六大架構：範圍定義、總義務（MFN Art. II、透明化 Art. III、國內規章 Art. VI）、特定承諾（Part III：Art. XVI 市場進入、Art. XVII 國民待遇、Art. XVIII 額外承諾）、漸進自由化、組織規定、附件。",
      "市場進入障礙（Art. XVI:2，共 6 類）：4 種『最高』數量限制（提供者數、交易／資產總額、據點／產出總數、僱用自然人數）＋ 法律組織／合資限制 ＋ 外資比例上限。★ 服務品質、語言要求、專業證照（如工程師執照）及『最低』數量門檻『不是』Art. XVI:2 市場進入障礙！",
      "正面表列與承諾表（水平承諾＋部門承諾，12 大部門逾 150 子部門）：填表用語「None（無限制）」＝完全承諾開放；「Unbound（無拘束）」＝不作承諾（或技術上不可行），可自由設限！",
      "談判現狀：多數只是「維持現狀拘束（standstill binding）」；Mode 2（海外消費）限制最少，Mode 4（自然人移動）限制最多（怕衝擊本國勞工市場）。"
    ],
    terms: [
      ["Mode 1: Cross-Border Supply", "跨國服務提供：人都不出國，服務跨國傳送（如線上顧問）"],
      ["Mode 2: Consumption Abroad", "海外消費：消費者出國享受服務（如觀光、留學，限制最少）"],
      ["Mode 3: Commercial Presence", "商業呈現：外商在進口國設子公司或分行"],
      ["Mode 4: Presence of Natural Persons", "自然人移動：專業人員短期出國提供服務（限制最多）"],
      ["None vs. Unbound", "None＝完全開放無限制；Unbound＝無拘束、不作承諾"],
      ["Horizontal vs. Sectoral Commitments", "水平承諾（全表通用規則）vs 部門承諾（個別服務業）"]
    ],
    cases: [],
    trap: "三大必考陷阱：① 填「None」代表『無限制（完全開放）』，填「Unbound」才是『不受拘束（保留設限權）』，千萬別看成相反！② 專業執照（如律師／工程師證照）與『最低』資本／人數要求『不屬於』Art. XVI:2 市場進入障礙（它只管『最高』數量上限等六項）；③ 限制最少的是 Mode 2，限制最多的是 Mode 4！"
  },
  {
    id: 18,
    code: "M18",
    day: 6,
    titleEn: "Patent System under the TRIPS Agreement",
    titleZh: "TRIPS 協定與國際專利保護制度",
    pages: "p. 313–344",
    isHighlighted: false,
    analogy: "TRIPS 是南北國談判的交換條件：已開發國（北方）想要全球統一保護藥品、軟體與專利的「最低門檻」，開發中國家（南方）則換取了「不能單邊制裁、給 5～11 年過渡期、且遇到緊急公衛危機可發『強制授權』自己做救命藥」的彈性！",
    takeaways: [
      "背景與前身：整合 1883 巴黎公約（工業財產權）與 1886 伯恩公約（著作權）；涵蓋 7 大智財（著作權、商標、地理標示、工業設計、專利、積體電路布局、營業秘密）＋反競爭授權管制；只訂「最低標準（minimum standards）」。",
      "專利要件（Art. 27.1）：所有技術領域的產品或方法，須具「新穎性（novelty）」、「進步性（inventive step / non-obviousness）」、「產業利用性（industrial applicability / utility）」。",
      "可排除專利之例外：Art. 27.2（公共秩序／道德，須為必要且不能只因國內法禁止商業利用就排除）；Art. 27.3（人類／動物診斷治療手術『方法』；動植物——但『微生物 micro-organisms』必須給專利！；實質生物方法——但非生物與微生物方法除外）。",
      "揭露與期限：Art. 29 須清楚完整揭露使熟習該技術者可實施（「最佳實施例 best mode」為選擇性 `may`）；Art. 33 專利保護期自『申請日（filing date）』起算至少「20 年」（非核准日！）。",
      "專利權與例外：Art. 28 產品專利與方法專利（及於方法『直接』製成之產品）；Art. 30 有限例外（實驗研究、學名藥上市前審查之『Bolar 例外』、平行輸入／權利耗盡 Art. 6、先使用權）。",
      "強制授權（Compulsory Licensing，Art. 31）：不限列舉事由，原則須先以合理商業條件向專利權人協商，但在「國家緊急危難／極度緊急、非營利公用、反競爭行為」時可『免除事前協商』（但仍須儘速通知）；條件為「非專屬、不可單獨轉讓、主要供應國內市場（反競爭例外）、給予『適當（adequate）』補償、僅就法律效力受司法審查」。",
      "撤銷（Art. 32 須有司法審查機會）與「舉證責任倒置（Art. 34）」：方法專利訴訟中，若所得產品為『新產品』，或極可能以該方法製造且專利權人合理努力仍難查證，法院可命『被告』自證清白！",
      "過渡期與 EMR（Arts. 65–66, 70.8–70.9）：開發中國家 5 年（原本無藥品等產品專利領域可至 10 年，但 NT/MFN 無過渡期）、LDCs 11 年；過渡期須設「信箱機制（mailbox，1995/1/1 後收件）」並對藥品與農化品給予最長「5 年」專屬行銷權（EMR，至專利准駁止，以較短者為準）。"
    ],
    terms: [
      ["20 Years from Filing Date (Art. 33)", "專利期限：自『申請日』起算至少 20 年（不是核准日）"],
      ["Bolar Exception (Art. 30)", "波拉例外：專利到期前先跑學名藥上市審查，到期立刻開賣"],
      ["Compulsory Licensing (Art. 31)", "強制授權：未經專利權人同意授權使用（緊急狀態免事前協商，給『適當』補償）"],
      ["Reversal of Burden of Proof (Art. 34)", "舉證責任倒置：方法專利訴訟特定情況下由『被告』證明沒用該方法"],
      ["EMR & Mailbox (Art. 70.8–70.9)", "信箱機制與專屬行銷權：藥品／農化品最長 5 年（較專利弱，不能禁出口生產）"],
      ["Micro-organisms (Art. 27.3(b))", "微生物：動植物可排除專利，但『微生物』不可排除！"]
    ],
    cases: [],
    trap: "五大考場常客：① 專利 20 年是從「申請日（filing date）」起算，不是核准日；② Art. 27.3 可排除動植物專利，但「微生物（micro-organisms）」必須給予專利；③ 強制授權的補償標準用字是「adequate（適當）」，不是 full 也不是 reasonable；④ 舉證責任倒置只適用於「方法專利（process patent）」；⑤ 過渡期不適用於 NT 與 MFN！"
  },
  {
    id: 19,
    code: "M19",
    day: 6,
    titleEn: "WTO Dispute Settlement Understanding (DSU)",
    titleZh: "WTO 爭端解決制度（DSB、小組與上訴機構）",
    pages: "p. 345–364",
    isHighlighted: false,
    analogy: "WTO 爭端解決機制被稱為「皇冠上的明珠」，就像各國政府打官司的國際法院！為了阻止美國當年用 301 條款單方面制裁別國，大家同意讓這套法院具備「強制管轄、專屬管轄、嚴格時限、兩審制（小組→上訴機構）」，而且靠「反面共識決」讓敗訴國再也無法賴皮擋報告！",
    takeaways: [
      "緣起與三大創新：因應美國 1988 年特別／超級 301 條款單邊制裁壓力而生。三大創新：① 半自動採納（反面共識決）；② 各階段嚴格時限；③ 增設常設上訴機構（Appellate Body）。",
      "管轄權與當事人資格：涵蓋 WTO 協定、GATT、貨品多邊協定、GATS、TRIPS、DSU——★ 但『貿易政策審查機制（TPRM）』不在涵蓋協定內！具「強制管轄（加入 WTO 即同意）」、「專屬管轄（不得單邊認定他國違法，US—Section 301）」、「爭議管轄（不提供法律諮詢意見）」。只有「WTO 會員國（政府對政府）」能提告，個人、企業、NGO 皆不能提告！",
      "四階段程序與時程：① 諮商（Consultations，Art. 4）→ ② 小組程序（Panel，原則 9 個月，實務約 1 年）→ ③ 上訴程序（Appellate Review，『90 天』）→ ④ 實施與執行（Implementation & Enforcement）。",
      "DSB 反面共識決三大事項：① 小組成立（在第二次 DSB 會議半自動成立）；② 採認小組／上訴機構報告；③ 授權報復（撤回減讓）。",
      "爭端解決小組（Panel）：臨時性（ad hoc，結案解散）；原則「3 人」（當事國同意可 5 人）；當事國與第三國國民不可擔任；涉開發中國家至少 1 人來自開發中國家；20 天選不出來由秘書長任命。",
      "上訴機構（Appellate Body）：常設機構；共「7 名」兼職成員（4 年一任、得連任一次），採輪流「3 人審查小組」（『不』考慮國籍！）；只有『爭端當事國』可上訴（第三國不可上訴）；『僅審理法律爭議』（除非主張小組事實認定違反 DSU Art. 11 客觀評估）；權限為支持、修正或駁回——★ WTO『沒有發回更審（remand）』制度！",
      "救濟機制：最終救濟＝撤銷或修正違法措施（立即或於合理期間內）；暫時救濟＝「自願且僅向將來適用（prospective，不賠過去！）」的補償（compensation）或報復（retaliation，停止相當減讓）。"
    ],
    terms: [
      ["Compulsory & Exclusive Jurisdiction", "強制管轄（無須另簽同意）與專屬管轄（禁止單邊認定違法）"],
      ["TPRM Excluded", "貿易政策審查機制（TPRM）『不包含』在 DSU 涵蓋協定內！"],
      ["Government-to-Government", "僅限 WTO 會員國提告；個人、企業與 NGO 無當事人資格"],
      ["Reverse Consensus (3 Decisions)", "反面共識決：成立小組（第二次會議）、採認報告、授權報復"],
      ["Panel (3/5, Ad Hoc) vs. AB (7/3, Standing)", "小組臨時 3 人（避國籍）；上訴常設 7 人輪流 3 人（不避國籍）"],
      ["No Remand Authority", "無發回更審制度：上訴機構只能自行完成法律分析或留待未決"],
      ["Prospective Remedies Only", "僅向將來適用：補償與報復皆不賠償過去已經發生的損失"]
    ],
    cases: [
      ["US—Section 301 Trade Act", "確立 DSU 第 23 條「專屬管轄」：會員國不得未經 WTO 爭端解決程序，就單方面認定他國違反 WTO 義務。"]
    ],
    trap: "期末考最愛考的 5 大 DSU 地雷：① TPRM 『不是』DSU 涵蓋協定；② 企業／個人『不能』向 WTO 提告；③ 第三國『不能』提起上訴；④ 上訴機構 3 人庭『不』考慮國籍（跟小組不同），且『沒有發回更審權』；⑤ 補償與報復都「不追溯賠償過去損失（prospective only）」！"
  }
];

/* Searchable Beginner Glossary & Landmark Cases Dictionary */
window.GLOSSARY_ITEMS = [
  // Terms & Acronyms
  { type: "term", title: "MFN (Most-Favoured-Nation Treatment)", tag: "M10 · GATT Art. I", desc: "最惠國待遇：給任何一國（含非會員）的好處，須「立即且無條件」給所有 WTO 會員。屬於條約義務，不是國際習慣法。" },
  { type: "term", title: "NT (National Treatment)", tag: "M08–09 · GATT Art. III", desc: "國民待遇：外國貨通過海關後，在境內的內地稅（III:2）與法規（III:4）待遇不能比國內同類產品差，確保公平競爭機會。" },
  { type: "term", title: "Single Undertaking", tag: "M02 · WTO Agreement", desc: "單一整體協定：WTO 多邊協定是一整套套餐，加入就必須全部接受（僅附件四複邊協定除外）。" },
  { type: "term", title: "Consensus vs. Reverse Consensus", tag: "M04, M19", desc: "共識決＝沒人反對就過；反面共識決（DSU 專屬）＝除非全場一致反對，否則自動通過（用於成立小組、採認報告、授權報復）。" },
  { type: "term", title: "Ad Valorem vs. Specific Duty", tag: "M05 · ⭐ 劃記", desc: "從價稅（按價格百分比，多用於工業品，透明且隨通膨調整）vs 從量稅（按重量／數量，多用於農產品）。" },
  { type: "term", title: "Tariff Peaks & Tariff Escalation", tag: "M05 · 關稅談判", desc: "關稅高峰＝對敏感品／農產品留超高稅；關稅升級＝對原料課低稅、加工品課高稅，不利開發中國家發展加工業。" },
  { type: "term", title: "Quota Rent (配額租)", tag: "M07 · ⭐ 劃記", desc: "實施數量限制（配額）會讓商品變稀缺而漲價，這筆超額利潤被進口商賺走（關稅則是進國庫），故 WTO 偏好關稅勝過配額。" },
  { type: "term", title: "Tariff Quota (TRQ, 關稅配額)", tag: "M07 · ⭐ 劃記", desc: "配額內享低關稅、超過配額改課高關稅。因為沒有禁止進口，所以性質上「不是數量限制」！但管理上仍受 Art. XIII 不歧視拘束。" },
  { type: "term", title: "VER (Voluntary Export Restraint)", tag: "M07, M16", desc: "自願性出口設限（出口國表面自願限制出口量），屬灰色領域措施，已被 WTO 防衛協定 Art. 11.1(b) 明文禁止。" },
  { type: "term", title: "HS System (Harmonized System)", tag: "M06 · ⭐ 劃記", desc: "國際商品統一分類制度，由世界關稅組織（WCO）制訂，共 21 類 99 章。" },
  { type: "term", title: "Transaction Value (交易價值)", tag: "M06 · CVA Art. 1", desc: "海關估價第一順位，即進口貨實際支付或應付價格。依 Art. 8.1 須加計佣金等，但「買方佣金（buying commissions）」除外。" },
  { type: "term", title: "De Minimis Test (微量標準)", tag: "M08 · Art. III:2", desc: "Art. III:2 第一句（同類產品）不採微量標準（多收 1 分錢就違法）；第二句（競爭替代產品）須「超過微量（more than de minimis）」才違法。" },
  { type: "term", title: "PPM (Process & Production Method)", tag: "M09, M10, M13", desc: "製程或製造方法。在 GATT Art. I 與 III 下，若未改變產品物理特性，PPM 與判斷是否為「同類產品」無關。" },
  { type: "term", title: "Chapeau (本文／序言條款)", tag: "M11 · ⭐ Art. XX", desc: "GATT 第 20 條開頭大門：要求措施不得構成恣意不正當歧視或偽裝的貿易限制，體現善意原則與禁止權利濫用。" },
  { type: "term", title: "CU (Customs Union) vs. FTA", tag: "M12 · ⭐ Art. XXIV", desc: "兩者對內皆消除絕大部分貿易障礙；最大差別在對外——CU 有「共同對外關稅（CET）」，FTA 各自決定對外關稅。" },
  { type: "term", title: "TBT vs. SPS Agreement", tag: "M13 · 非關稅障礙", desc: "TBT 管一般產品技術規章（強制）與標準（自願）；SPS 專管『進口國境內』食安與動植物病蟲害檢疫，強調科學證據與風險評估。" },
  { type: "term", title: "Material Injury vs. Serious Injury", tag: "M14–16 · 貿易救濟", desc: "反傾銷與補貼只需證明「實質損害（material injury）」；針對公平貿易的防衛措施門檻更高，須證明「嚴重損害（serious injury）」。" },
  { type: "term", title: "GATS Modes 1–4 & None / Unbound", tag: "M17 · 服務貿易", desc: "Mode 1 跨國、Mode 2 海外消費、Mode 3 商業呈現、Mode 4 自然人移動。承諾表填 None＝無限制開放，Unbound＝無拘束不承諾。" },
  { type: "term", title: "Bolar Exception & Compulsory Licensing", tag: "M18 · TRIPS", desc: "Bolar（Art. 30）讓學名藥在專利到期前先跑審查；強制授權（Art. 31）讓政府在緊急危機等情形未經專利人同意授權使用並給『適當』補償。" },
  { type: "term", title: "EMR (Exclusive Marketing Rights)", tag: "M18 · TRIPS Art. 70.9", desc: "過渡期給予藥品與農化品專利申請人的專屬行銷權，最長 5 年或至專利准駁止（較短者為準），需配合信箱機制（Art. 70.8）。" },

  // Landmark Cases
  { type: "case", title: "US—Gasoline", tag: "M02, M11", desc: "① 確立 WTO 法是整體國際公法的一部分；② 確立 GATT Art. XX「先各款、後本文」兩層次審查，美國汽油標準過了 (g) 款但死在本文歧視。" },
  { type: "case", title: "US—Shrimp", tag: "M07, M11", desc: "美國禁進口未用海龜逃生網捕獲的蝦子。AB 認定海龜屬「可耗盡自然資源」且具足夠管轄關連，過了 Art. XX(g)，但未多邊協商而單邊強制，敗在本文。" },
  { type: "case", title: "EC—Asbestos", tag: "M08, M09, M11", desc: "法國禁含石綿建材：① 就算境內無生產仍屬 Art. III；② 石綿致癌健康風險使其與替代纖維「非同類產品」；③ 各國可自訂『零風險』保護程度，通過 Art. XX(b)。" },
  { type: "case", title: "Japan—Alcoholic Beverages II", tag: "M08 · Art. III:2", desc: "日本對進口酒課重稅、本國燒酒課輕稅。確立伏特加與燒酒為「同類產品」，威士忌等為「直接競爭可替代產品」，並明確否定「目的與效果審查」。" },
  { type: "case", title: "Thailand—Cigarettes", tag: "M09, M11", desc: "泰國以保護健康禁洋菸進口。WTO 認為可用成分管制、警語標示、禁廣告等較輕微替代方案達成目的，故未通過 Art. XX(b) 必要性審查。" },
  { type: "case", title: "Korea—Various Measures on Beef", tag: "M11 · Art. XX(d)", desc: "提出審查 Art. XX(d) 必要性的「權衡衡量法（weighing and balancing）」三大因素：價值重要性、措施貢獻度、貿易限制程度。" },
  { type: "case", title: "Turkey—Textiles", tag: "M12 · Art. XXIV", desc: "確立 RTA 抗辯兩層檢驗：被告須證明該違反 WTO 的措施為成立關稅同盟所「必要」（不採就無法成立 CU），舉證責任在被告。" },
  { type: "case", title: "Argentina—Footwear (EC)", tag: "M02, M16", desc: "確認 GATT 1994 與附件 1A 協定無衝突時「同時適用」——因此採防衛措施仍必須證明 GATT 第 19 條的「不可預見之發展」。" },
  { type: "case", title: "EC—Computer Equipment", tag: "M05 · 減讓表解釋", desc: "關稅減讓表是條約一部，須依維也納條約法公約第 31 條探求締約國「共同真意」，不能單憑出口國主觀期待解釋。" },
  { type: "case", title: "Japan—Semi-Conductors", tag: "M07 · Art. XI:1", desc: "行政指導即使不具法律強制力，只要實質上限制了出口數量，仍違反 GATT Art. XI:1 數量限制禁令。" },
  { type: "case", title: "EEC—Apples I (Chile)", tag: "M07 · Art. XIII:1", desc: "對阿根廷等國採協商自願設限，卻對智利採單方強制數量限制，兩者標準不一致，違反 Art. XIII:1 不歧視原則。" },
  { type: "case", title: "India—Patents", tag: "M02 · 內國法關係", desc: "WTO 會員國不僅國內「法令本身」，連法令的「實際適用」都必須符合 WTO 規範。" },
  { type: "case", title: "US—Section 301 Trade Act", tag: "M19 · DSU Art. 23", desc: "確認 WTO 爭端解決具「專屬管轄權」：會員國不得未經小組或上訴機構裁決，即單方面認定他國違反 WTO 義務。" }
];
