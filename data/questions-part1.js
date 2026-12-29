/* =====================================================================
   Intl Trade Law 期末衝刺站 — 教授級核心題庫 Part 1 (Modules 1–10, 60 題)
   Law-Professor Final Exam Standard:
   - Balanced option lengths & plausible academic legal distractors
   - Surgical doctrinal traps (single-word / article / case-law swaps)
   - Full beginner plain-language guides, keywords & 3-layer explanations
   ===================================================================== */

window.QUIZ_QUESTIONS_PART1 = [
  // ==================== MODULE 1 (q001–q005, q054) ====================
  {
    id: "q001",
    module: 1,
    pages: "p. 4, 13",
    isHighlighted: false,
    question: "Which of the following instruments falls primarily within private international trade law rather than public international trade law?",
    plainQuestion: "下列哪一項規範主要屬於「國際貿易私法」，而非「國際貿易公法」？",
    keywords: [["private international trade law", "國際貿易私法"], ["Incoterms", "國際貿易條件（如 FOB/CIF）"], ["Marrakesh Agreement", "馬拉喀什協定"]],
    options: [
      "Incoterms rules such as FOB and CIF governing risk transfer between private buyers and sellers.",
      "The Marrakesh Agreement Establishing the WTO governing tariff bindings among Member governments.",
      "A bilateral free trade agreement eliminating customs duties between two sovereign states.",
      "The WTO Understanding on Rules and Procedures Governing the Settlement of Disputes."
    ],
    answer: 0,
    expPlain: "國際貿易私法處理的是「跨國買賣雙方私人企業」之間的契約權利義務（例如 Incoterms 的 FOB、CIF 風險移轉、信用狀與 CISG）；公法則是「政府對政府」之間的條約義務（如 WTO 協定、FTA、DSU）。",
    expTrap: "四個選項看起來都很正式，但 B、C、D 都是主權國家／會員政府之間的國際公法規範，只有 A 規範的是私人買賣雙方契約！",
    expEn: "Private international trade law governs cross-border commercial transactions between private parties (e.g., Incoterms FOB/CIF, L/C), whereas WTO treaties and FTAs are public international trade law.",
    tags: ["公法vs私法", "Incoterms"]
  },
  {
    id: "q002",
    module: 1,
    pages: "p. 6",
    isHighlighted: false,
    question: "In the analysis of economic globalization, the reduction of 'natural barriers' to international trade is best illustrated by:",
    plainQuestion: "在分析經濟全球化時，下列何者最能體現國際貿易「自然障礙（natural barriers）」的降低？",
    keywords: [["natural barriers", "自然障礙"], ["policy barriers", "政策／人為障礙"]],
    options: [
      "Multilateral tariff reductions negotiated during successive GATT and WTO rounds.",
      "The elimination of quantitative import restrictions under GATT Article XI:1.",
      "Technological advances that sharply cut international shipping and communication costs.",
      "The conclusion of regional trade agreements harmonizing domestic customs procedures."
    ],
    answer: 2,
    expPlain: "貿易障礙分為兩類：①「自然障礙（natural barriers）」＝地理距離、運輸費、通訊成本（靠科技與貨櫃航運／網路大幅降低）；②「人為／政策障礙（artificial/policy barriers）」＝關稅、配額、海關程序（靠 GATT/WTO 與 RTA 談判消除）。",
    expTrap: "A、B、D 全都是降低「人為／政策障礙（policy barriers）」，這題考的是自然障礙（科技降低運輸與通訊成本）！",
    expEn: "Natural barriers (distance, transport, communication costs) are reduced by technological innovation, whereas tariffs, quotas, and customs rules are policy/artificial barriers.",
    tags: ["經濟全球化", "自然障礙"]
  },
  {
    id: "q003",
    module: 1,
    pages: "p. 9",
    isHighlighted: false,
    question: "Under David Ricardo's theory of comparative advantage, if Country B has lower absolute productivity than Country A in every good, which outcome follows?",
    plainQuestion: "依李嘉圖的比較利益理論，若 B 國在生產每一種商品上的絕對生產力都低於 A 國，會產生何種結果？",
    keywords: [["comparative advantage", "比較利益"], ["opportunity cost", "機會成本"], ["absolute productivity", "絕對生產力"]],
    options: [
      "Country B will suffer a welfare loss unless it first achieves absolute advantage in one sector.",
      "Mutual gains from trade exist only if both countries have identical domestic factor prices.",
      "Country A gains from trade while Country B loses because its labor productivity is lower.",
      "Both countries can still gain if each specializes in the good with lower opportunity cost."
    ],
    answer: 3,
    expPlain: "比較利益最反直覺也最核心的洞見：即使 B 國樣樣絕對效率都輸給 A 國，只要兩國的「相對機會成本」不同，各自專注生產機會成本較低的商品並互相貿易，雙方就都能獲得貿易利得！",
    expTrap: "選項 A 混淆了亞當・斯密的「絕對利益」；選項 B 把條件寫反了——兩國成本完全相同反而沒有比較利益空間！",
    expEn: "Comparative advantage demonstrates that even an absolutely less productive country gains from trade by specializing in goods where its relative opportunity cost is lower.",
    tags: ["比較利益", "機會成本"]
  },
  {
    id: "q004",
    module: 1,
    pages: "p. 10",
    isHighlighted: false,
    question: "According to public choice theory, why do governments frequently maintain protectionist tariffs despite the net economic gains of free trade?",
    plainQuestion: "依公共選擇理論（Public Choice Theory），為何自由貿易明明對整體經濟有利，政府仍常維持保護性關稅？",
    keywords: [["public choice theory", "公共選擇理論"], ["concentrated", "集中的"], ["dispersed", "分散的"]],
    options: [
      "Protectionism concentrates gains on small producer groups while spreading costs thinly across consumers.",
      "Consumers generally organize more cohesive and better-funded political lobbies than import-competing industries.",
      "WTO rules legally compel governments to prioritize domestic manufacturing jobs over aggregate consumer welfare.",
      "Customs tariff revenues typically exceed the combined consumer surplus generated by liberalized imports."
    ],
    answer: 0,
    expPlain: "公共選擇理論用政治現實解釋保護主義：受進口衝擊的少數產業「利益高度集中」（會砸錢強力遊說國會與政府），而全體消費者每個人分攤到的漲價損失「高度分散」（懶得上街抗議），所以政治天平往往偏向保護主義！",
    expTrap: "選項 B 把「誰比較容易組織遊說」講反了（是少數生產者，不是分散的消費者）；C 和 D 聽起來很學術但完全違背 WTO 與經濟學基本原理。",
    expEn: "Public choice theory explains protectionism through asymmetric incentives: producer gains are concentrated (strong lobbying), whereas consumer losses are widely dispersed.",
    tags: ["公共選擇理論", "保護主義"]
  },
  {
    id: "q005",
    module: 1,
    pages: "p. 12",
    isHighlighted: false,
    question: "Which of the following statements regarding the rationale for international trade rules is FALSE?",
    plainQuestion: "關於建立國際貿易法律規則（如 WTO）的理由，下列哪一項敘述是「錯誤」的？",
    keywords: [["rule-oriented", "規則導向"], ["power-oriented", "實力導向"], ["predictability", "可預期性"]],
    options: [
      "International rules help governments resist protectionist lobbying from domestic interest groups.",
      "A rule-oriented trading system offers fairer protection to economically weaker nations than power diplomacy.",
      "Binding trade agreements give exporters and investors a more secure and predictable commercial environment.",
      "International trade law aims to substitute intergovernmental central planning for market competition."
    ],
    answer: 3,
    expPlain: "WTO 等國際貿易規則的目的是維持公平、透明、可預期的市場競爭環境（A、B、C 全對），絕不是要用政府間的「中央計畫經濟（central planning）」來取代市場機制（D 錯）！",
    expTrap: "注意題目問的是 FALSE！前三個選項全都是課堂簡報 p. 12 列出的國際貿易法四大功能。",
    expEn: "International trade law restrains protectionism, protects weaker states via rule-oriented governance, and enhances predictability — it supports market competition rather than central planning.",
    tags: ["國際貿易法功能", "規則導向"]
  },
  {
    id: "q054",
    module: 1,
    pages: "p. 7–8",
    isHighlighted: false,
    question: "Which criticism is most closely associated with developing countries' skepticism toward economic globalization?",
    plainQuestion: "下列哪一項批評最貼近「開發中國家」對經濟全球化的質疑？",
    keywords: [["developing countries", "開發中國家"], ["comparative advantage", "比較利益"], ["asymmetry", "不對稱開放"]],
    options: [
      "Developing countries face pressure to open markets while developed countries still protect agriculture and textiles.",
      "Developed countries liberalized their agricultural subsidies too quickly, destabilizing world food prices.",
      "Economic globalization unduly expands developing states' regulatory autonomy over multinational corporations.",
      "WTO dispute settlement grants developing countries disproportionate voting power over developed Members."
    ],
    answer: 0,
    expPlain: "開發中國家最不滿的是「雙重標準（不對稱開放）」：已開發國家逼迫開發中國家快速開放工業與服務市場，自己卻對開發中國家最有比較利益的農業與紡織品維持高關稅與高額補貼！",
    expTrap: "B 把現實寫反（已開發國家農業補貼是降太慢，不是太快）；C 寫反（批評者認為全球化會「限縮」而非擴大國家管制主權）。",
    expEn: "Developing countries criticize asymmetric liberalization: being pushed to open domestic markets while developed countries maintain high barriers in agriculture and textiles.",
    tags: ["全球化爭議", "開發中國家"]
  },

  // ==================== MODULE 2 (q006–q010) ====================
  {
    id: "q006",
    module: 2,
    pages: "p. 15–16",
    isHighlighted: false,
    question: "Under the Marrakesh Agreement architecture, which Annex contains the Plurilateral Trade Agreements that bind only Members accepting them?",
    plainQuestion: "在《馬拉喀什協定》架構下，哪一個附件收錄僅拘束「自願接受會員」的複邊貿易協定（PTAs）？",
    keywords: [["Plurilateral Trade Agreements", "複邊貿易協定"], ["Annex 4", "附件四"], ["single undertaking", "單一承諾"]],
    options: [
      "Annex 4 (including the Agreement on Government Procurement).",
      "Annex 2 (governing dispute settlement rules and procedures).",
      "Annex 3 (governing the Trade Policy Review Mechanism).",
      "Annex 1A (governing multilateral agreements on trade in goods)."
    ],
    answer: 0,
    expPlain: "背熟 WTO 四大附件分工：Annex 1（1A 貨品、1B GATS 服務、1C TRIPS 智財）、Annex 2（DSU 爭端解決）、Annex 3（TPRM 貿易政策檢討）全採單一承諾拘束全體會員；只有 **Annex 4（複邊貿易協定，如 GPA 政府採購）** 採自願參加！",
    expTrap: "四個附件名稱都刻意寫成完整正式敘述，別把 Annex 2（DSU）或 Annex 3（TPRM）跟 Annex 4（複邊）搞混！",
    expEn: "Annex 4 houses Plurilateral Trade Agreements (such as the GPA), which are outside the single undertaking and bind only accepting Members.",
    tags: ["WTO附件架構", "Annex 4"]
  },
  {
    id: "q007",
    module: 2,
    pages: "p. 16",
    isHighlighted: false,
    question: "If a provision of GATT 1994 conflicts with a provision of the TBT or SPS Agreement, how is the conflict resolved under the General Interpretative Note to Annex 1A?",
    plainQuestion: "依《附件 1A 一般解釋備忘錄》，當 GATT 1994 與 TBT 或 SPS 協定的條文發生衝突時，如何解決？",
    keywords: [["General Interpretative Note", "一般解釋備忘錄"], ["prevails", "優先適用"], ["extent of the conflict", "衝突範圍內"]],
    options: [
      "GATT 1994 prevails because it establishes the foundational rules for all trade in goods.",
      "The provision of the TBT or SPS Agreement prevails to the extent of the conflict.",
      "The Dispute Settlement Body determines which provision prevails on a case-by-case basis.",
      "Neither provision applies until the Ministerial Conference adopts an authoritative interpretation."
    ],
    answer: 1,
    expPlain: "依《附件 1A 一般解釋備忘錄》（特別法優於普通法原則），當 GATT 1994 與附件 1A 內的其他專門貨品協定（如 TBT、SPS、AD、SCM、農業協定）衝突時，**其他專門協定在衝突範圍內優先適用（prevails to the extent of the conflict）**！",
    expTrap: "不要跟「《WTO 設立協定》vs 多邊協定衝突」搞混：如果是憲章（WTO 設立協定）衝突才是憲章贏；在附件 1A 內部，是專門協定贏過 GATT 1994！",
    expEn: "Under the General Interpretative Note to Annex 1A, another Annex 1A agreement (like TBT or SPS) prevails over GATT 1994 to the extent of any conflict.",
    tags: ["法規衝突", "特別法優先"]
  },
  {
    id: "q008",
    module: 2,
    pages: "p. 16",
    isHighlighted: false,
    question: "Which of the following statements regarding the hierarchy and legal status of WTO sources is CORRECT?",
    plainQuestion: "關於 WTO 法源的位階與法律效力，下列哪一項敘述是正確的？",
    keywords: [["legal hierarchy", "法律位階"], ["Article XVI:3", "WTO協定第16條第3項"], ["Ministerial Declarations", "部長宣言"]],
    options: [
      "GATT 1994 and GATS are mutually exclusive and cannot apply simultaneously to the same measure.",
      "Ministerial Declarations automatically create legally binding obligations enforceable under the DSU.",
      "In a conflict between the WTO Agreement and any Multilateral Trade Agreement, the WTO Agreement prevails.",
      "Adopted Panel and Appellate Body reports rank equally with the Marrakesh Agreement as primary treaties."
    ],
    answer: 2,
    expPlain: "依 WTO 設立協定第 16.3 條，《WTO 設立協定》（憲法）位階高於底下所有多邊貿易協定（C 正確）！",
    expTrap: "三大高頻考點陷阱：\n• A 錯：歐盟香蕉案（EC—Bananas III）明確裁定同一措施可「同時」適用 GATT 與 GATS！\n• B 錯：部長宣言通常只是政治宣示／談判指引，本身不直接創設可提告的新義務。\n• D 錯：爭端解決報告是輔助性解釋參考（判例法），並非主要條約法源。",
    expEn: "Under WTO Agreement Art. XVI:3, the Agreement Establishing the WTO prevails over conflicting multilateral annexes. GATT and GATS can overlap (EC—Bananas III), and reports are not primary treaties.",
    tags: ["法源位階", "Art.XVI:3"]
  },
  {
    id: "q009",
    module: 2,
    pages: "p. 18",
    isHighlighted: false,
    question: "In US—Gasoline, what principle did the Appellate Body state regarding the relationship between WTO law and public international law?",
    plainQuestion: "在《美國汽油案（US—Gasoline）》中，上訴機構對「WTO 法與國際公法之關係」確立了哪一項原則？",
    keywords: [["US—Gasoline", "美國汽油案"], ["clinical isolation", "孤立解讀"], ["Vienna Convention", "維也納條約法公約"]],
    options: [
      "WTO law operates as a self-contained regime completely separate from general international law.",
      "Customary international law automatically overrides unambiguous treaty text in WTO agreements.",
      "WTO agreements are not to be read in clinical isolation from public international law.",
      "Panels are barred from applying Article 31 of the Vienna Convention to non-signatory Members."
    ],
    answer: 2,
    expPlain: "必背名言！上訴機構在《美國汽油案》寫下經典判詞：**「GATT 不可與國際公法孤立解讀（not to be read in clinical isolation from public international law）」**，並直接適用《維也納條約法公約》第 31–32 條作為習慣國際法解釋規則！",
    expTrap: "選項 D 很陰險：即使某些 WTO 會員（如美國）未批准《維也納條約法公約》，但因第 31–32 條已屬「習慣國際法」，小組與上訴機構仍一體適用！",
    expEn: "In US—Gasoline, the Appellate Body famously held that WTO law 'is not to be read in clinical isolation from public international law', applying VCLT Arts. 31–32 as customary law.",
    tags: ["美國汽油案", "國際公法"]
  },
  {
    id: "q010",
    module: 2,
    pages: "p. 19",
    isHighlighted: false,
    question: "Under Article XVI:4 of the WTO Agreement and WTO jurisprudence such as India—Patents, what does a Member's obligation regarding domestic law entail?",
    plainQuestion: "依《WTO 設立協定》第 16.4 條與《印度專利案》，會員國就其國內法負有哪一項義務？",
    keywords: [["Article XVI:4", "國內法符合義務"], ["direct effect", "直接效力"], ["administrative procedures", "行政程序"]],
    options: [
      "Every Member must grant WTO treaties direct effect so private firms can invoke them directly in national courts.",
      "Domestic courts are legally required to invalidate any national statute once challenged before a WTO dispute panel.",
      "Only statutes enacted after 1995 must conform, while pre-existing national statutes retain grandfather immunity.",
      "Members must ensure conformity of their laws, regulations, and administrative procedures with WTO rules."
    ],
    answer: 3,
    expPlain: "依 WTO 設立協定第 16.4 條，會員國負有確保其「法律、規章及行政程序（laws, regulations and administrative procedures）」皆符合 WTO 義務的責任（D 正確）；但 WTO 並不強迫各國在國內法賦予「直接效力（direct effect）」（歐美皆不承認直接效力，A 錯）。",
    expTrap: "C 是故意拿 GATT 1947 的祖父條款來混淆 WTO 時代——WTO 成立後（1995）已經全面廢除祖父條款！",
    expEn: "WTO Agreement Art. XVI:4 requires Members to ensure conformity of domestic laws, regulations, and administrative procedures; WTO law does not mandate domestic 'direct effect'.",
    tags: ["國內法義務", "Art.XVI:4"]
  },

  // ==================== MODULE 3 (q011–q015, q055) ====================
  {
    id: "q011",
    module: 3,
    pages: "p. 21",
    isHighlighted: false,
    question: "What was the legal function of the 'grandfather clause' in the 1947 Protocol of Provisional Application (PPA) of GATT?",
    plainQuestion: "1947 年 GATT《暫時適用議定書（PPA）》中的「祖父條款（grandfather clause）」具備何種法律功能？",
    keywords: [["grandfather clause", "祖父條款"], ["Protocol of Provisional Application", "暫時適用議定書"], ["Part II", "GATT第二部分"]],
    options: [
      "It allowed contracting parties to retain existing mandatory laws inconsistent with GATT Part II.",
      "It exempted original contracting parties permanently from the MFN and tariff obligations in GATT Part I.",
      "It granted founding contracting parties weighted voting power in all subsequent tariff negotiation rounds.",
      "It allowed developing countries to maintain quantitative import restrictions without notification until 1995."
    ],
    answer: 0,
    expPlain: "當年為了讓各國行政部門不必經國會修法就能立刻暫時適用 GATT 1947，PPA 規定：Part I（MFN 與關稅減讓）與 Part III 完全適用，而 **Part II（如國民待遇、禁止 QR）** 僅在「不牴觸既有強制性國內法（existing legislation）」的範圍內適用——這就是著名的「祖父條款」（1995 年 WTO 成立時廢除）！",
    expTrap: "最細的考點在 A 與 B 的對照：祖父條款「只」適用於 **Part II**，絕不豁免 Part I 的 MFN 與關稅約束！",
    expEn: "Under the 1947 PPA, contracting parties applied GATT Part II only 'to the fullest extent not inconsistent with existing legislation' (grandfather rights), while Part I applied fully.",
    tags: ["祖父條款", "GATT歷史"]
  },
  {
    id: "q012",
    module: 3,
    pages: "p. 22–23",
    isHighlighted: false,
    question: "Which GATT multilateral trade round expanded rules into services and intellectual property and established the WTO?",
    plainQuestion: "哪一個 GATT 多邊貿易回合將規範擴及服務貿易與智慧財產權，並促成 WTO 成立？",
    keywords: [["Uruguay Round", "烏拉圭回合"], ["Tokyo Round", "東京回合"], ["Kennedy Round", "甘迺迪回合"]],
    options: [
      "The Dillon Round (1960–1961), which focused primarily on EEC tariff negotiations.",
      "The Kennedy Round (1964–1967), which introduced linear tariff cuts and an anti-dumping code.",
      "The Tokyo Round (1973–1979), which produced plurilateral codes on non-tariff barriers.",
      "The Uruguay Round (1986–1994), which concluded the Marrakesh Agreement and GATS/TRIPS."
    ],
    answer: 3,
    expPlain: "記住歷屆關鍵回合：甘迺迪回合（首次改用線性降稅＋首部反傾銷守則）→ 東京回合（瑞士公式＋多項非關稅複邊守則）→ **烏拉圭回合（1986–1994，納入服務 GATS、智財 TRIPS、強化爭端解決 DSU 並成立 WTO）**！",
    expTrap: "四個選項都給了正確的年代與特色，別把「首度處理非關稅障礙的東京回合」和「納入 GATS/TRIPS 並成立 WTO 的烏拉圭回合」搞混！",
    expEn: "The Uruguay Round (1986–1994) created the WTO and brought trade in services (GATS), IP (TRIPS), and the strengthened DSU under the single undertaking.",
    tags: ["烏拉圭回合", "GATT談判回合"]
  },
  {
    id: "q013",
    module: 3,
    pages: "p. 26",
    isHighlighted: false,
    question: "Which statement accurately describes membership and country classification within the WTO?",
    plainQuestion: "關於 WTO 會員資格與國家分類方式，下列哪一項敘述正確？",
    keywords: [["self-selection", "自我認定"], ["UN list", "聯合國名單"], ["separate customs territory", "獨立關稅領域"]],
    options: [
      "Only sovereign states holding full United Nations membership are eligible to accede to the WTO.",
      "Developing-country status is determined by self-selection, whereas LDC status follows the UN list.",
      "The European Union cannot hold WTO membership concurrently with its individual member states.",
      "Separate customs territories such as Taiwan and Hong Kong participate solely as non-voting observers."
    ],
    answer: 1,
    expPlain: "WTO 並沒有「開發中國家」的官方定義，原則上採會員「**自我認定（self-selection）**」（但其他會員可挑戰）；至於「**低度開發國家（LDC）**」則直接援用**聯合國（UN）名單**！",
    expTrap: "C 錯：歐盟與其各會員國「同時」都是 WTO 正式會員；A、D 錯：台灣、香港、澳門以獨立關稅領域成為具完整投票權的正式會員！",
    expEn: "WTO developing-country status relies on self-selection, while LDCs are identified by the UN list. Both the EU and its member states, as well as separate customs territories, are full Members.",
    tags: ["WTO會員", "開發中國家認定"]
  },
  {
    id: "q014",
    module: 3,
    pages: "p. 27–28",
    isHighlighted: false,
    question: "Which of the following statements regarding reservations, waivers, and non-application under the WTO Agreement is TRUE?",
    plainQuestion: "關於《WTO 設立協定》下的條約保留、義務豁免（Waiver）與互不適用條款，哪一項敘述正確？",
    keywords: [["reservations", "條約保留"], ["waiver", "義務豁免"], ["non-application", "互不適用條款"]],
    options: [
      "Members may enter reservations to any provision of the WTO Agreement with prior General Council consent.",
      "Waivers under Article IX:3 are restricted exclusively to temporary balance-of-payments emergencies.",
      "The non-application clause under Article XIII may be invoked unilaterally at any time after a dispute arises.",
      "No reservations are permitted to the WTO Agreement, and Article XIII applies only at accession."
    ],
    answer: 3,
    expPlain: "三個高頻條文一次記清：① **Art. XVI:5**：對《WTO 設立協定》**不得提出任何保留**（單一承諾完整性）；② **Art. XIII**：互不適用條款必須在「新會員入會時」事前通知援引，入會後鬧翻就不能事後反悔；③ **Art. IX:3**：豁免（Waiver）不限於經濟／國際收支理由（例如曾為禁止血鑽石 Kimberley Process 核發豁免）！",
    expTrap: "這題四個選項都在考 Art. IX:3、XIII、XVI:5 的核心限制，特別注意 C 的「事後發生爭端時援引」是錯的！",
    expEn: "WTO Agreement Art. XVI:5 prohibits reservations to the WTO Agreement itself; Art. XIII non-application must be invoked before accession approval; Art. IX:3 waivers can cover non-economic goals (e.g., Kimberley Process).",
    tags: ["條約保留", "互不適用條款"]
  },
  {
    id: "q015",
    module: 3,
    pages: "p. 29–30",
    isHighlighted: false,
    question: "Which body is the highest decision-making authority of the WTO, and what is its required meeting frequency?",
    plainQuestion: "WTO 的最高決策機構為何？條約規定它至少應多久集會一次？",
    keywords: [["Ministerial Conference", "部長會議"], ["General Council", "總理事會"]],
    options: [
      "The General Council, required to meet at least once every two months in Geneva.",
      "The Trade Negotiations Committee, required to meet at least once every year.",
      "The Ministerial Conference, required to meet at least once every two years.",
      "The Dispute Settlement Body, required to meet at least once every month."
    ],
    answer: 2,
    expPlain: "依《WTO 設立協定》第 4.1 條，最高決策機構是全體會員部長組成的「**部長會議（Ministerial Conference）**」，規定「**至少每兩年召開一次（at least once every two years）**」；休會期間由總理事會代行職權。",
    expTrap: "別把平時在日內瓦運作的「總理事會（General Council）」誤當成最高決策機構！",
    expEn: "Under WTO Agreement Art. IV:1, the Ministerial Conference is the supreme decision-making body and must meet at least once every two years.",
    tags: ["部長會議", "WTO組織"]
  },
  {
    id: "q055",
    module: 3,
    pages: "p. 24–25",
    isHighlighted: false,
    question: "Although carried out by the WTO in practice, which of the following is NOT expressly enumerated as a core function in Article III of the WTO Agreement?",
    plainQuestion: "下列哪一項雖然 WTO 實務上確實有在推動，但在《WTO 設立協定》第 3 條「WTO 之職能」條文中並未明文列舉？",
    keywords: [["Article III", "WTO協定第3條職能"], ["technical assistance", "技術協助"]],
    options: [
      "Facilitating the implementation, administration, and operation of the WTO agreements.",
      "Providing technical assistance and capacity-building programs to developing-country Members.",
      "Administering the Dispute Settlement Understanding and the Trade Policy Review Mechanism.",
      "Providing a forum for multilateral trade negotiations and cooperating with the IMF and World Bank."
    ],
    answer: 1,
    expPlain: "超細條文考點！《WTO 設立協定》第 3 條明文列出的五大職能是：① 促進協定實施管理、② 提供談判論壇、③ 管理 DSU 爭端解決、④ 管理 TPRM 貿易政策檢討、⑤ 與 IMF 及世界銀行合作。「提供開發中國家技術協助（B）」在實務上很重要（簡報 p. 25 也特別註記），但**並未明文寫在第 3 條條文裡**！",
    expTrap: "因為小考(二)有提到 WTO 實務上會提供技術協助，很多同學會以為它有寫在第 3 條；這題專門考「條文明文列舉（expressly enumerated in Article III）」！",
    expEn: "Article III of the WTO Agreement lists implementation, negotiations, DSU, TPRM, and IMF/World Bank cooperation; technical assistance is performed in practice but not expressly listed in Article III.",
    tags: ["WTO職能", "Art.III條文細節"]
  },

  // ==================== MODULE 4 (q016–q019) ====================
  {
    id: "q016",
    module: 4,
    pages: "p. 31",
    isHighlighted: false,
    question: "Under Footnote 1 to Article IX:1 of the WTO Agreement, when is a decision deemed to have been reached by 'consensus'?",
    plainQuestion: "依《WTO 設立協定》第 9.1 條註腳 1，何謂「共識決（consensus）」通過？",
    keywords: [["consensus", "共識決"], ["formally objects", "正式提出異議"]],
    options: [
      "When no Member present at the meeting formally objects to the proposed decision.",
      "When every WTO Member casts an affirmative vote either in person or by proxy.",
      "When at least three-fourths of the Members present approve the proposed text.",
      "When no major trading power raises an objection during Green Room consultations."
    ],
    answer: 0,
    expPlain: "WTO 的共識決不是「全員舉手投贊成票（B 錯）」，而是「**出席會議的會員中，沒有任何一方正式提出異議（no Member present formally objects）**」就算通過（棄權或缺席都不影響共識）！",
    expTrap: "B 把「共識決（consensus）」誤寫成「全體一致贊成票（unanimity）」，這是國際組織法最經典的區別！",
    expEn: "Per Footnote 1 to WTO Agreement Art. IX:1, consensus is reached if no Member present at the meeting formally objects to the proposed decision (distinct from unanimity).",
    tags: ["共識決", "投票機制"]
  },
  {
    id: "q017",
    module: 4,
    pages: "p. 32",
    isHighlighted: false,
    question: "If consensus cannot be reached, which WTO decision requires a three-fourths (3/4) majority vote under Article IX of the WTO Agreement?",
    plainQuestion: "若無法達成共識而進入表決，下列哪一項決策依第 9 條需要高達「四分之三（3/4）」多數決？",
    keywords: [["three-fourths majority", "四分之三多數決"], ["authoritative interpretation", "權威解釋"], ["waiver", "豁免"]],
    options: [
      "Adopting an authoritative interpretation or granting a waiver.",
      "Approving the annual WTO budget and financial regulations under Article VII:3.",
      "Approving the negotiated accession terms of a new WTO Member under Article XII:2.",
      "Establishing a dispute settlement panel at the second DSB meeting under DSU Art. 6."
    ],
    answer: 0,
    expPlain: "必背表決門檻配對：\n• **3/4 多數決**：權威解釋（Art. IX:2）、義務豁免 Waiver（Art. IX:3）\n• **2/3 多數決**：新會員入會（Art. XII:2）、年度預算（Art. VII:3，且須逾半會員）、多數條文修正（Art. X）\n• **反共識決**：DSB 設立小組、採認報告、授權報復！",
    expTrap: "B（預算）與 C（入會）都是 **2/3 多數決**，超常跟 3/4 搞混！",
    expEn: "A 3/4 majority is required for authoritative interpretations (Art. IX:2) and waivers (Art. IX:3), whereas accession and the budget require a 2/3 majority.",
    tags: ["3/4多數決", "權威解釋與豁免"]
  },
  {
    id: "q018",
    module: 4,
    pages: "p. 32",
    isHighlighted: false,
    question: "Under the WTO Agreement's voting rules, approving a new Member's accession (Art. XII:2) or the WTO annual budget (Art. VII:3) requires:",
    plainQuestion: "依《WTO 設立協定》表決規定，核准新會員入會（第 12.2 條）或年度預算（第 7.3 條）需要何種門檻？",
    keywords: [["accession", "入會"], ["budget", "預算"], ["two-thirds majority", "三分之二多數決"]],
    options: [
      "A simple majority of votes cast by Members present at the session.",
      "A three-fourths majority of all WTO Members.",
      "A two-thirds majority of WTO Members.",
      "Reverse consensus within the General Council."
    ],
    answer: 2,
    expPlain: "核准新會員入會（Art. XII:2）與年度預算（Art. VII:3，須包含過半數會員）均為 **三分之二（2/3）多數決**！",
    expTrap: "注意與 3/4（權威解釋／豁免）和一般簡單多數（Art. IX:1 預設投票）做精準區分。",
    expEn: "Both accession decisions (Art. XII:2) and budget approval (Art. VII:3, comprising more than half of Members) require a two-thirds (2/3) majority.",
    tags: ["2/3多數決", "入會與預算"]
  },
  {
    id: "q019",
    module: 4,
    pages: "p. 33",
    isHighlighted: false,
    question: "In debates over WTO decision-making, what does 'internal transparency' refer to, and what is the legal force of WTO 'recommendations'?",
    plainQuestion: "在 WTO 決策機制的討論中，「內部透明化（internal transparency）」指什麼？WTO 機構的「建議（recommendations）」是否具法律拘束力？",
    keywords: [["internal transparency", "內部透明化"], ["external transparency", "外部透明化"], ["recommendations", "建議"]],
    options: [
      "Internal transparency concerns NGO access to WTO meetings; WTO recommendations are legally binding.",
      "Internal transparency concerns public access to WTO documents; WTO recommendations are legally binding.",
      "Internal transparency concerns Member participation inside WTO bodies; recommendations are non-binding.",
      "Internal transparency concerns external Secretariat budget audits; WTO decisions and recommendations are both non-binding."
    ],
    answer: 2,
    expPlain: "兩組名詞一次記清：\n• **內部透明化（Internal transparency）**＝WTO **內部會員**（尤其是開發中／小型會員）參與非正式諮商（如綠屋會議）的平等程度；NGO 與大眾參與叫「外部透明化（External transparency）」。\n• **決定（Decisions）**原則上具拘束力，**建議（Recommendations）**則**不具法律拘束力（non-binding）**！",
    expTrap: "A 和 B 把「內部透明化」跟「外部透明化（NGO／大眾公開）」搞反了！",
    expEn: "Internal transparency refers to inclusive participation of all (especially developing) Members inside WTO deliberations (external = public/NGOs); WTO recommendations are not legally binding.",
    tags: ["內部透明化", "決議效力"]
  },

  // ==================== MODULE 5 (q020–q027, q056) ====================
  {
    id: "q020",
    module: 5,
    pages: "p. 38–39",
    isHighlighted: true,
    question: "Which statement accurately compares ad valorem customs duties with specific customs duties?",
    plainQuestion: "比較「從價稅（ad valorem）」與「從量稅（specific duty）」，下列哪一項敘述正確？",
    keywords: [["ad valorem", "從價稅"], ["specific duty", "從量稅"], ["inflation", "通貨膨脹"]],
    options: [
      "Specific duties automatically maintain their real protection level during inflation and dominate industrial goods.",
      "Ad valorem duties are more transparent, adjust with price inflation, and are used mainly for industrial goods.",
      "Ad valorem duties are assessed strictly by weight or volume, thereby eliminating customs valuation disputes.",
      "Specific duties are prohibited by GATT Article II:1(b) unless authorized by a three-fourths waiver."
    ],
    answer: 1,
    expPlain: "從價稅（按價格百分比課徵）三大優勢：① 稅負透明好比較、② 隨物價通膨自動調整保護幅度、③ 廣泛用於工業品（缺點是須處理海關估價爭議）；而從量稅（按重量／數量）通膨時實質保護力會縮水，較常見於農產品。",
    expTrap: "C 把從價稅與從量稅定義對調了；D 錯在 GATT 完全允許從量稅，並未禁止！",
    expEn: "Ad valorem duties (percentage of value) are transparent, adjust automatically with inflation, and prevail in industrial goods; specific duties (per weight/unit) avoid valuation disputes but erode under inflation.",
    tags: ["從價稅vs從量稅", "⭐劃記考點"]
  },
  {
    id: "q021",
    module: 5,
    pages: "p. 40–41",
    isHighlighted: true,
    question: "When a developing country uses tariffs to rationally allocate scarce foreign exchange reserves, which tariff structure is typically adopted?",
    plainQuestion: "當開發中國家運用關稅來「合理配置有限的外匯存底」時，通常會採用哪一種稅率結構？",
    keywords: [["foreign exchange reserves", "外匯存底"], ["capital goods", "資本財"], ["luxury goods", "奢侈品"]],
    options: [
      "Higher tariffs on capital machinery and lower tariffs on luxury consumer goods.",
      "Prohibitive tariffs on raw industrial inputs and zero tariffs on imported cosmetics.",
      "A uniform ad valorem tariff applied equally to machinery, raw materials, and luxuries.",
      "Lower tariffs on capital equipment and higher tariffs on luxury consumer goods."
    ],
    answer: 3,
    expPlain: "外匯有限要花在刀口上！把珍貴外匯留給能幫國家蓋工廠、提升產能的「**資本財／機器設備（低關稅）**」，同時對耗費外匯的「**奢侈品如化妝品（高關稅）**」課重稅抑制進口！",
    expTrap: "A 和 B 剛好把「資本財」跟「奢侈品」的高低稅率寫反了！",
    expEn: "To allocate scarce foreign exchange rationally, governments impose lower tariffs on productive capital goods/machinery and higher tariffs on luxury consumer imports.",
    tags: ["關稅功能", "⭐劃記考點"]
  },
  {
    id: "q022",
    module: 5,
    pages: "p. 40",
    isHighlighted: true,
    question: "How is a 'preferential customs duty' distinguished from an MFN customs duty?",
    plainQuestion: "「優惠關稅（preferential customs duty）」與「最惠國（MFN）關稅」如何區分？",
    keywords: [["preferential customs duty", "優惠關稅"], ["MFN tariff", "最惠國關稅"], ["GSP", "普遍化優惠關稅制度"]],
    options: [
      "It is granted selectively to RTA partners or developing beneficiaries below MFN rates.",
      "It is applied immediately and unconditionally to all WTO Members pursuant to GATT Article I:1.",
      "It is levied exclusively on goods originating from non-WTO trading partners as a trade penalty.",
      "It is calculated by combining an ad valorem tariff rate and a specific tariff rate on the same item."
    ],
    answer: 0,
    expPlain: "關稅依對象分三種：MFN 稅率（給全體 WTO 會員）、**優惠關稅 Preferential（透過 FTA/CU 或 GSP 給特定夥伴／開發中國家的更低稅率）**、以及一般／非 MFN 稅率（給非 WTO 會員）。",
    expTrap: "D 描述的是「複合稅（compound duty）」，不是優惠關稅！",
    expEn: "Preferential duties grant lower-than-MFN rates selectively to RTA partners or developing/LDC countries (e.g., under the Enabling Clause/GSP).",
    tags: ["優惠關稅", "⭐劃記考點"]
  },
  {
    id: "q023",
    module: 5,
    pages: "p. 42, 44",
    isHighlighted: false,
    question: "What does 'tariff escalation' mean in international trade, and what is its primary economic effect?",
    plainQuestion: "國際貿易中的「關稅升級（tariff escalation）」是指什麼？它對開發中國家有何影響？",
    keywords: [["tariff escalation", "關稅升級"], ["raw materials", "原物料"], ["processed goods", "加工成品"]],
    options: [
      "Automatically raising bound customs tariffs each year to offset domestic consumer price inflation.",
      "Applying lower tariffs to raw materials and progressively higher rates to processed goods.",
      "Increasing bound MFN tariffs temporarily during an unexpected import surge under GATT Article XIX.",
      "Imposing progressively higher border tariffs on services than on manufactured goods in trade rounds."
    ],
    answer: 1,
    expPlain: "關稅升級＝「越加工、稅越重」（例如進口原豆可可 0%、可可粉 10%、成品巧克力 30%）！這讓開發中國家只能賣廉價原料，難以發展高附加價值的加工工業。",
    expTrap: "別照字面直覺猜成 A（每年調漲關稅）或 C（防衛措施臨時加稅）！",
    expEn: "Tariff escalation sets low/zero duties on primary raw materials and progressively higher duties on semi-processed and finished goods, discouraging industrialization in developing exporters.",
    tags: ["關稅升級", "開發中國家"]
  },
  {
    id: "q024",
    module: 5,
    pages: "p. 45–49",
    isHighlighted: true,
    question: "Under GATT Article XXXVI:8 and the Enabling Clause, what does 'relative reciprocity' (non-reciprocity) establish in tariff negotiations?",
    plainQuestion: "依 GATT 第 36.8 條與《授權條款》，關稅談判中的「相對互惠（非完全互惠）」確立了什麼原則？",
    keywords: [["relative reciprocity", "相對互惠"], ["Enabling Clause", "授權條款"], ["Article XXXVI:8", "GATT第36條第8項"]],
    options: [
      "Developing countries must match developed countries' tariff concessions strictly dollar-for-dollar.",
      "Only least-developed countries are eligible to participate in product-by-product tariff negotiations.",
      "Developed Members do not expect reciprocity inconsistent with developing Members' development needs.",
      "Developed countries may lawfully withhold MFN tariff cuts from developing Members that do not reciprocate."
    ],
    answer: 2,
    expPlain: "關稅談判兩大原則是「互惠」與「MFN」；但對開發中國家適用 GATT Art. XXXVI:8 的「**相對互惠（relative / less-than-full reciprocity）**」——已開發國家不應期待開發中國家做出不符合其發展、財政與貿易需求的對等減讓！",
    expTrap: "D 是致命陷阱！即使開發中國家沒有對等降稅，已開發國家降下來的 MFN 關稅依 Art. I 仍必須無條件一體給所有會員（這也是 MFN 產生 free-rider 搭便車問題的原因）！",
    expEn: "Under GATT Art. XXXVI:8 and the Enabling Clause (para. 5), developed Members do not expect full reciprocity inconsistent with developing Members' development, financial, and trade needs.",
    tags: ["相對互惠", "⭐劃記考點"]
  },
  {
    id: "q025",
    module: 5,
    pages: "p. 51",
    isHighlighted: false,
    question: "Which tariff negotiation formula, famously used in the Tokyo Round, cuts high tariffs by a greater percentage than low tariffs?",
    plainQuestion: "哪一種曾在東京回合採用的數學公式降稅法，能讓「高關稅減幅比低關稅更大」以縮短稅率差距？",
    keywords: [["harmonization formula", "調和公式（瑞士公式）"], ["linear reduction", "線性降稅"]],
    options: [
      "The product-by-product (request-and-offer) approach.",
      "The linear (across-the-board) percentage reduction approach.",
      "The harmonization formula approach (such as the Swiss formula).",
      "The zero-for-zero sectoral elimination approach."
    ],
    answer: 2,
    expPlain: "區分四種降稅談判法：① 逐項請求回應（早期 GATT）→ ② 線性統降（甘迺迪回合，大家等比例同降）→ ③ **調和公式／瑞士公式（東京回合，高稅率砍得更重、有效消除關稅高峰）** → ④ 部門歸零（如 ITA 資訊科技協定）！",
    expTrap: "最容易跟 B（線性降稅）混淆：線性降稅是高稅率、低稅率都降「相同百分比」（例如統統降 30%），調和公式才是「高稅率降的百分比更大」！",
    expEn: "A harmonization formula (e.g., the Tokyo Round Swiss formula) cuts higher tariff peaks by a larger percentage than lower tariffs, narrowing tariff dispersion.",
    tags: ["關稅談判方式", "瑞士公式"]
  },
  {
    id: "q026",
    module: 5,
    pages: "p. 53, 56–59",
    isHighlighted: true,
    question: "In Argentina—Textiles and Apparel, Country A bound a tariff at 35% ad valorem in its Schedule but later applied a specific duty on the same product. Does changing the type of duty violate GATT Article II:1(b)?",
    plainQuestion: "承《阿根廷紡織品案》，若會員減讓表約束為 35% 從價稅，後來改課「從量稅」，此種改變稅率型態的行為是否違反 GATT 第 2.1(b) 條？",
    keywords: [["Argentina—Textiles", "阿根廷紡織品案"], ["Article II:1(b)", "關稅減讓上限"], ["type of duty", "關稅種類"]],
    options: [
      "Yes, changing from an ad valorem duty to a specific duty is per se inconsistent with GATT Article II:1(b).",
      "No, changing the type of customs duty is lawful only if the Member first secures an Article IX:3 waiver.",
      "No, applied customs duties are domestic fiscal matters fully exempt from Article II:1(b) review.",
      "Not per se, but it violates Article II:1(b) whenever the specific duty exceeds the 35% ceiling."
    ],
    answer: 3,
    expPlain: "《阿根廷紡織品案》經典判例：單純把從價稅改成從量稅「本身不當然違法（not per se illegal）」，但若沒有設計上限封頂機制，一旦遇上低價進口貨導致換算後實際稅率「超過 35% 約束上限」，即構成違反 GATT Art. II:1(b)！",
    expTrap: "這題是小考(三) Q3 的延伸進階版——選項 A 的「per se inconsistent（本身當然違法）」太絕對，是標準法學院陷阱！",
    expEn: "In Argentina—Textiles and Apparel, switching duty type is not a per se violation of GATT Art. II:1(b), but violates it whenever the applied specific duty exceeds the bound ad valorem ceiling.",
    tags: ["阿根廷紡織品案", "⭐劃記考點"]
  },
  {
    id: "q027",
    module: 5,
    pages: "p. 56, 60–63",
    isHighlighted: false,
    question: "Under GATT Article XXVIII, when a Member seeks to modify or withdraw a bound tariff concession, which Members have the right to NEGOTIATE AND AGREE versus merely CONSULT?",
    plainQuestion: "依 GATT 第 28 條修改或撤回關稅減讓時，哪些會員有權「談判並達成協議」，哪些會員僅有「諮商權」？",
    keywords: [["Article XXVIII", "修改減讓表"], ["Initial Negotiating Rights (INR)", "初始談判權"], ["principal supplying interest", "主要供應利益"]],
    options: [
      "Negotiate with Members holding INR and principal supplying interest; consult with Members holding a substantial interest.",
      "Negotiate with all WTO Members exporting the product; consult only with the Council for Trade in Goods.",
      "Negotiate with Members holding a substantial interest; consult with Members holding INR and principal supplying interest.",
      "Negotiate exclusively with developing-country suppliers; consult with developed-country suppliers."
    ],
    answer: 0,
    expPlain: "GATT 第 28 條三類利害關係國權限分級：\n• **談判＋達成協議權**：① 初始談判權國（INR）＋ ② 主要供應利益國（principal supplying interest，通常市占最大）\n• **諮商權（consultation）**：③ 實質利益國（substantial interest，通常市占 ≥ 10%）！",
    expTrap: "選項 C 刻意把「談判對象」跟「諮商對象」完全對調，這正是教授最愛考的條文配對陷阱！",
    expEn: "Under GATT Article XXVIII:1, the modifying Member must negotiate and agree with INR holders and principal supplying interest Members, and consult with substantial interest Members.",
    tags: ["修改減讓表", "Art.XXVIII"]
  },
  {
    id: "q056",
    module: 5,
    pages: "p. 54–56",
    isHighlighted: true,
    question: "In EC—Computer Equipment, how did the Appellate Body hold that tariff concessions in a Member's Schedule must be interpreted?",
    plainQuestion: "在《歐盟電腦設備案（EC—Computer Equipment）》中，上訴機構裁定應如何解釋會員的關稅減讓表？",
    keywords: [["EC—Computer Equipment", "歐盟電腦設備案"], ["common intentions", "共同真意"], ["VCLT Article 31", "維也納公約第31條"]],
    options: [
      "According to the unilateral legitimate expectations of the exporting Member at the time of negotiation.",
      "By deferring exclusively to the importing Member's domestic customs classification practice.",
      "Under VCLT Article 31 treaty interpretation rules to ascertain the common intentions of all Members.",
      "As non-binding commercial annexes interpreted strictly in favor of tariff liberalization."
    ],
    answer: 2,
    expPlain: "減讓表依 GATT Art. II:7 構成條約不可分割的一部分！在《歐盟電腦設備案》中，小組原本採出口國（美國）的單方合理期待，但上訴機構推翻之，確立必須依《維也納條約法公約》第 31 條探求全體締約方的「**共同真意（common intentions）**」！",
    expTrap: "選項 A（依出口國單方合理期待）正是當年 Panel 犯的錯、被上訴機構推翻的經典陷阱！",
    expEn: "In EC—Computer Equipment, the Appellate Body reversed the Panel's reliance on the exporter's subjective expectations, holding Schedules must be interpreted under VCLT Art. 31 to find common intentions.",
    tags: ["歐盟電腦設備案", "⭐劃記考點"]
  },

  // ==================== MODULE 6 (q028–q033, q057) ====================
  {
    id: "q028",
    module: 6,
    pages: "p. 65–66",
    isHighlighted: true,
    question: "Which statement accurately describes the relationship between WTO law and the Harmonized System (HS) of tariff classification?",
    plainQuestion: "關於 WTO 法與《國際商品統一分類制度（HS）》之間的關係，下列哪一項敘述正確？",
    keywords: [["Harmonized System (HS)", "國際商品統一分類制度"], ["WCO", "世界關務組織"]],
    options: [
      "GATT 1994 legally obliges every WTO Member to adopt the HS administered by the WTO Secretariat.",
      "GATT mandates no specific nomenclature, but HS is developed by the WCO and must be applied on an MFN basis.",
      "The HS nomenclature covers only industrial manufactures and excludes primary agricultural commodities.",
      "WTO Members may assign identical products from different Members to separate HS headings if applied transparently."
    ],
    answer: 1,
    expPlain: "兩個必背細節：① HS 系統是 **世界關務組織（WCO）** 制定的，不是 WTO 秘書處；② GATT 並沒有法律強制規定會員非用 HS 不可，但會員一旦採用（目前幾乎全體都用），分類時就必須遵守 MFN 原則，不得因來源國不同而歸入不同稅號！",
    expTrap: "選項 A 兩處都錯（GATT 沒強制採用，且 HS 主管機關是 WCO 不是 WTO）！",
    expEn: "The Harmonized System is developed by the WCO (not the WTO); GATT does not mandate a specific nomenclature, though any classification system used must respect MFN.",
    tags: ["HS分類制度", "⭐劃記考點"]
  },
  {
    id: "q029",
    module: 6,
    pages: "p. 71–79",
    isHighlighted: false,
    question: "Under the WTO Customs Valuation Agreement (CVA), what is the primary valuation method, and which two sequential methods may an importer request to reverse?",
    plainQuestion: "依 WTO《海關估價協定（CVA）》，第一順位估價方法為何？進口商依第 4 條得請求對調哪兩個替代方法的順序？",
    keywords: [["transaction value", "交易價格法"], ["deductive value", "演繹價格法"], ["computed value", "計算價格法"]],
    options: [
      "Transaction value (Art. 1); the importer may reverse Articles 2 (identical goods) and 3 (similar goods).",
      "Transaction value (Art. 1); the importer may reverse Articles 5 (deductive value) and 6 (computed value).",
      "Deductive value (Art. 5); the importer may reverse Articles 1 (transaction value) and 7 (fallback method).",
      "Computed value (Art. 6); the importer may choose freely among Articles 1 through 7."
    ],
    answer: 1,
    expPlain: "背熟海關估價六大順序：① 交易價格（Art. 1）→ ② 同樣貨物交易價（Art. 2）→ ③ 類似貨物交易價（Art. 3）→ ④ **演繹價格（Art. 5）** ↔ **計算價格（Art. 6）**（唯一可依進口商請求對調順序的一對，Art. 4！）→ ⑥ 合理方法（Art. 7）！",
    expTrap: "選項 A 故意把可對調的組別換成 Art. 2 與 Art. 3——記住 Art. 2（同樣）永遠在 Art. 3（類似）前面，只有 **Art. 5 與 Art. 6** 可以對調！",
    expEn: "CVA Art. 1 establishes transaction value as the primary basis; under Art. 4, the importer may request reversing the sequential order of Art. 5 (deductive) and Art. 6 (computed) only.",
    tags: ["海關估價順序", "CVA"]
  },
  {
    id: "q030",
    module: 6,
    pages: "p. 80–81",
    isHighlighted: false,
    question: "Under Article 7.2 of the Customs Valuation Agreement, which basis is expressly PROHIBITED when determining customs value under the fallback method?",
    plainQuestion: "依《海關估價協定》第 7.2 條，採用最後順位的合理估價方法時，哪一種基準遭到「明文禁止」？",
    keywords: [["Article 7.2", "禁止估價基準"], ["minimum customs values", "最低海關完稅價格"], ["higher of two alternative values", "二擇其高"]],
    options: [
      "The price actually paid or payable for the imported goods adjusted under Article 8.",
      "The transaction value of identical goods exported to the same country at about the same time.",
      "A computed value based on production materials, fabrication costs, and usual profit.",
      "A system adopting the higher of two alternative values, or minimum or arbitrary customs values."
    ],
    answer: 3,
    expPlain: "CVA 第 7.2 條列出七大禁止估價黑名單：進口國國產貨售價、**二擇其高（higher of two alternative values）**、出口國國內售價、非依 Art. 6 之生產成本、出口至第三國售價、**最低完稅價格（minimum customs values）**、以及**恣意／虛構價格（arbitrary or fictitious values）**！",
    expTrap: "A（Art. 1）、B（Art. 2）、C（Art. 6）全都是 CVA 明文合法的估價方法！",
    expEn: "CVA Article 7.2 expressly prohibits using the higher of two alternative values, minimum customs values, domestic selling prices of locally produced goods, or arbitrary/fictitious values.",
    tags: ["海關估價禁令", "Art.7.2"]
  },
  {
    id: "q031",
    module: 6,
    pages: "p. 71, 82–83",
    isHighlighted: false,
    question: "When adjusting the price actually paid or payable under Article 8.1 of the Customs Valuation Agreement, which cost is EXCLUDED from mandatory addition?",
    plainQuestion: "依《海關估價協定》第 8.1 條調整完稅交易價格時，下列哪一項費用「明確排除」而不須強制加計？",
    keywords: [["Article 8.1", "交易價格調整項目"], ["buying commissions", "買方佣金"]],
    options: [
      "Containers and packing costs (whether for labor or materials) borne by the buyer.",
      "Royalties and license fees related to the imported goods paid as a condition of sale.",
      "Buying commissions paid by the importer to its own purchasing agent.",
      "Proceeds of any subsequent resale of the imported goods that accrue directly to the seller."
    ],
    answer: 2,
    expPlain: "CVA 第 8.1(a)(i) 條超細必背考點：賣方佣金與經紀費要加計，唯獨 **「買方佣金（buying commissions）」明確例外不加計**（因為買方佣金是買方付給自己採購代理人的服務費，不是給賣方的貨款）！",
    expTrap: "A（包裝費）、B（與貨品相關的權利金）、D（轉售歸賣方的收益）全都是 Art. 8.1 規定「必須加計」的項目！",
    expEn: "Under CVA Article 8.1(a)(i), commissions and brokerage must be added to transaction value EXCEPT buying commissions paid by the buyer to its own agent.",
    tags: ["海關估價調整", "買方佣金"]
  },
  {
    id: "q032",
    module: 6,
    pages: "p. 84–93",
    isHighlighted: true,
    question: "Under Article 3(b) of the WTO Agreement on Rules of Origin (post-harmonization), when more than one country is involved in producing a good, how is its country of origin determined?",
    plainQuestion: "依《原產地規則協定》第 3(b) 條（調和完成後），當一個商品由多國共同參與製造時，以哪一國為原產地？",
    keywords: [["Rules of Origin", "原產地規則"], ["last substantial transformation", "最後實質轉型"]],
    options: [
      "The country where the last substantial transformation was carried out.",
      "The country where the primary raw materials were originally extracted or harvested.",
      "The country accounting for the highest single share of retail marketing value.",
      "The country from which the finished good was last shipped before final importation."
    ],
    answer: 0,
    expPlain: "多國共同製造的商品，依《原產地規則協定》第 3(b) 條，認定標準是「**最後進行實質轉型（last substantial transformation）的國家**」（常用認定指標包含稅則號列變更、從價百分比、特定製程）！",
    expTrap: "D（最後裝運出口國／轉運國）不會改變原產地；B（原料開採國）只適用於「完全在一國取得（wholly obtained）」的單一國產品！",
    expEn: "When multiple countries participate in production, Article 3(b) designates the country where the last substantial transformation occurred as the country of origin.",
    tags: ["原產地規則", "⭐劃記考點"]
  },
  {
    id: "q033",
    module: 6,
    pages: "p. 94–99",
    isHighlighted: false,
    question: "Under GATT Articles II:2(c) and VIII:1(a), customs fees and charges (other than tariffs and internal taxes) imposed on importation are WTO-consistent ONLY if they:",
    plainQuestion: "依 GATT 第 2.2(c) 條與第 8.1(a) 條，海關在進口時收取的規費與手續費，必須符合何種條件才合法？",
    keywords: [["Article VIII:1(a)", "海關規費限制"], ["approximate cost of services rendered", "約略相當於所提供服務之成本"]],
    options: [
      "Are limited to the approximate cost of services rendered, not indirect protection or fiscal taxes.",
      "Are calculated uniformly as an uncapped ad valorem percentage of the imported shipment's customs value.",
      "Do not exceed 2% of the Member's bound MFN tariff rate for the corresponding HS tariff heading.",
      "Are levied identically on commercial imports from both WTO Members and non-WTO trading partners."
    ],
    answer: 0,
    expPlain: "依 GATT Art. VIII:1(a) 與《美國海關使用費案（US—Customs User Fee）》：海關規費金額必須「**限於所提供服務的約略成本（approximate cost of services rendered）**」，且不得構成對國產品的間接保護或財政稅收！",
    expTrap: "特別小心 B！《美國海關使用費案》明確裁定：按貨價比例（ad valorem）無上限抽成收手續費，跟海關實際檢驗成本完全脫鉤，違反 Art. VIII:1(a)！",
    expEn: "Under GATT Arts. II:2(c) and VIII:1(a), customs fees must be limited to the approximate cost of services rendered; uncapped ad valorem user fees violate this rule (US—Customs User Fee).",
    tags: ["海關規費", "Art.VIII"]
  },
  {
    id: "q057",
    module: 6,
    pages: "p. 91–92",
    isHighlighted: false,
    question: "Under Article 2 of the Agreement on Rules of Origin (transition-period disciplines), which statement regarding origin assessments and changes to rules of origin is TRUE?",
    plainQuestion: "依《原產地規則協定》第 2 條（過渡期間紀律），關於原產地預先核定（assessments）與規則變更，哪一項敘述正確？",
    keywords: [["origin assessments", "原產地預先核定"], ["retroactively", "溯及既往"], ["positive standard", "正面標準"]],
    options: [
      "Origin assessments remain valid for 1 year, and amended rules may apply retroactively to pending shipments.",
      "Origin assessments remain valid for 3 years, and new or modified rules shall not be applied retroactively.",
      "Rules of origin during the transition period must be based on a negative standard stating what does not confer origin.",
      "Origin assessments need not be issued upon exporter request until the harmonization programme finishes."
    ],
    answer: 1,
    expPlain: "《原產地規則協定》第 2 條三大必背細節：① 原產地預先核定須於請求後 150 天內發出且**有效期 3 年**；② 新訂或修改之原產地規則**不得溯及既往（not retroactively）**；③ 須採「**正面標準（positive standard）**」（明確寫出符合什麼條件即取得原產地）！",
    expTrap: "A 把 3 年偷偷改成 1 年且允許溯及既往；C 把正面標準（positive）偷偷改成負面標準（negative）！",
    expEn: "Under Article 2(h)–(i) of the Agreement on Rules of Origin, origin assessments remain valid for 3 years (if facts remain comparable), changes cannot apply retroactively, and rules must use a positive standard.",
    tags: ["原產地過渡規範", "Art.2"]
  },

  // ==================== MODULE 7 (q034–q039, q058) ====================
  {
    id: "q034",
    module: 7,
    pages: "p. 105",
    isHighlighted: true,
    question: "Which economic and legal rationale explains why GATT strongly prefers tariffs over quantitative restrictions (quotas)?",
    plainQuestion: "基於何種經濟與法律理由，GATT 體系強烈偏好「關稅」勝過「數量限制（配額）」？",
    keywords: [["quota rent", "配額租金"], ["transparency", "透明度"], ["price mechanism", "價格機制"]],
    options: [
      "Quotas yield higher public customs revenue for the importing government while obscuring trade barriers.",
      "Tariffs are easier to modify unilaterally at any time without triggering Article XXVIII compensation claims.",
      "Tariffs are transparent, preserve price competition, and avoid private quota rents.",
      "Quotas cannot legally be applied to agricultural or fisheries commodities under any GATT provision."
    ],
    answer: 2,
    expPlain: "關稅完勝配額的四大原因：① 價格機制還在、維持市場競爭；② 稅收歸國庫，避免產生落入特定進口商口袋的「配額租金（quota rent）」；③ 減少行政發放配額的貪腐與武斷；④ 透明且易於多邊談判逐步降稅！",
    expTrap: "A 剛好講反（關稅才替政府帶來稅收，純配額不收錢反而製造私人配額租金）；D 錯在 Art. XI:2(c) 確實有農漁產品特定例外。",
    expEn: "GATT prefers tariffs over quotas because tariffs are transparent, preserve market price signals, generate public revenue rather than private quota rents, and reduce administrative corruption.",
    tags: ["關稅優於配額", "⭐劃記考點"]
  },
  {
    id: "q035",
    module: 7,
    pages: "p. 106–108",
    isHighlighted: false,
    question: "Which statement accurately describes the legal scope of the general prohibition on quantitative restrictions under GATT Article XI:1?",
    plainQuestion: "關於 GATT 第 11.1 條「一般禁止數量限制」的法律適用範圍，下列哪一項敘述正確？",
    keywords: [["Article XI:1", "禁止數量限制"], ["trade effects", "實際貿易效果"], ["non-binding", "非強制性行政指導"]],
    options: [
      "Article XI:1 prohibits only quantitative import quotas and leaves export restrictions unregulated.",
      "Article XI:1 applies solely to formally enacted statutes that are legally binding on private traders.",
      "A complainant must always demonstrate an actual decline in import volumes to prove a violation.",
      "It covers import and export restrictions, even non-binding ones, without proof of trade damage."
    ],
    answer: 3,
    expPlain: "GATT Art. XI:1 的三大必背判例見解（如《日本半導體案》）：① **進出口皆管**（importation AND exportation）；② 不必是正式法律，連「非強制性但具實質誘因／行政指導（administrative guidance）」也受規範；③ **不須證明實際貿易量下滑**（保護的是競爭機會期待）！",
    expTrap: "A（漏掉出口限制）、B（漏掉非強制行政指導）、C（誤加實際貿易量下滑要件）全都是真實 WTO 案例（Japan—Semiconductors）曾爭辯過的核心考點！",
    expEn: "GATT Art. XI:1 prohibits both import and export restrictions, encompasses non-binding administrative guidance with sufficient government incentives (Japan—Semiconductors), and requires no proof of actual trade decline.",
    tags: ["Art.XI:1範圍", "日本半導體案"]
  },
  {
    id: "q036",
    module: 7,
    pages: "p. 109–110",
    isHighlighted: true,
    question: "Which measure falls within an express exception to the prohibition of quantitative restrictions under GATT Article XI:2?",
    plainQuestion: "下列哪一項措施落入 GATT 第 11 條第 2 項明文允許的「數量限制例外」？",
    keywords: [["Article XI:2(a)", "糧食短缺暫時出口限制"], ["critical shortages", "嚴重短缺"]],
    options: [
      "Permanent import bans enacted to protect emerging domestic semiconductor industries.",
      "Temporary export restrictions applied to prevent or relieve critical shortages of foodstuffs.",
      "Bilateral voluntary export restraints negotiated to shield domestic steel producers.",
      "Non-automatic import licensing applied indefinitely to reduce a bilateral trade deficit."
    ],
    answer: 1,
    expPlain: "GATT 第 11.2 條三項明文例外：(a) 為防止或緩和糧食或其他必需品嚴重短缺所採之「**暫時性出口禁止或限制**」；(b) 為商品分類、分級或行銷標準所必要之限制；(c) 特定農漁產品進口限制！",
    expTrap: "小心關鍵限定詞：Art. XI:2(a) 是「暫時性（temporarily）」且針對「出口（export）」短缺，不是永久性進口禁令（A）或 VER（C）！",
    expEn: "GATT Article XI:2(a) expressly permits export prohibitions or restrictions temporarily applied to prevent or relieve critical shortages of foodstuffs or other essential products.",
    tags: ["Art.XI:2例外", "⭐劃記考點"]
  },
  {
    id: "q037",
    module: 7,
    pages: "p. 111",
    isHighlighted: true,
    question: "Under WTO law, how are tariff-rate quotas (TRQs) and voluntary export restraints (VERs) legally classified?",
    plainQuestion: "在 WTO 法底下，「關稅配額（TRQ）」與「自動出口設限（VER）」各自如何定性？",
    keywords: [["tariff-rate quota (TRQ)", "關稅配額"], ["voluntary export restraint (VER)", "自動出口設限"], ["Safeguards Art. 11.1(b)", "防衛協定第11.1(b)條"]],
    options: [
      "Both TRQs and VERs are treated as prohibited quantitative restrictions under GATT Article XI:1.",
      "TRQs are prohibited under GATT Article XI:1, whereas VERs are allowed as consensual settlements.",
      "TRQs are lawful tariff measures, whereas VERs are barred by Safeguards Art. 11.1(b).",
      "Neither TRQs nor VERs are subject to GATT Article XIII non-discriminatory administration rules."
    ],
    answer: 2,
    expPlain: "兩個極易混淆名詞的精準定性：① **TRQ（關稅配額）不是 QR**——它沒限制總量，只是配額內低關稅、配額外高關稅（但分配上須遵守 Art. XIII 無歧視原則）；② **VER（自動出口設限）是灰色區域措施**，被《防衛協定》第 11.1(b) 條明文禁止！",
    expTrap: "選項 D 也很狡猾：依 GATT Art. XIII:5，TRQ 雖然不是 Art. XI 的 QR，但「仍須適用 Art. XIII」無歧視分配規則！",
    expEn: "TRQs are tariff measures (not prohibited QRs under Art. XI, though subject to Art. XIII administration), whereas VERs are grey-area measures expressly prohibited under Safeguards Art. 11.1(b).",
    tags: ["TRQ與VER", "⭐劃記考點"]
  },
  {
    id: "q038",
    module: 7,
    pages: "p. 112–117",
    isHighlighted: true,
    question: "When a Member is authorized to apply a quantitative restriction or tariff quota, what does GATT Article XIII require regarding administration and allocation?",
    plainQuestion: "當會員獲准實施配額或關稅配額時，GATT 第 13 條就其「管理與配額分配」要求為何？",
    keywords: [["Article XIII", "數量限制無歧視實施"], ["previous representative period", "先前具代表性期間"]],
    options: [
      "It must be administered non-discriminatorily, reflecting a previous representative period if unagreed.",
      "It may be allocated exclusively to RTA partners provided the total global quota volume is published.",
      "Article XIII governs only absolute import prohibitions and does not apply to tariff-rate quotas.",
      "Country-specific quotas must always be allocated by public auction rather than historical trade shares."
    ],
    answer: 0,
    expPlain: "GATT 第 13 條核心就是「**例外合法的 QR 與 TRQ 也必須遵守類似 MFN 的無歧視原則**」！若無法與主要供應國達成協議，國別配額分配應盡量反映「**先前具代表性期間（previous representative period）**」的歷史貿易份額（Art. XIII:2(d)）。",
    expTrap: "選項 C 是經典陷阱——GATT 第 13.5 條明文寫著第 13 條「同樣適用於關稅配額（TRQ）」！",
    expEn: "GATT Article XIII requires non-discriminatory administration of lawful QRs and TRQs (Art. XIII:5); absent agreement, country shares must approximate a previous representative period.",
    tags: ["Art.XIII無歧視配額", "⭐劃記考點"]
  },
  {
    id: "q039",
    module: 7,
    pages: "p. 119–123",
    isHighlighted: false,
    question: "Under Article 2 of the WTO Agreement on Import Licensing Procedures, what characterizes 'automatic import licensing'?",
    plainQuestion: "依 WTO《輸入許可程序協定》第 2 條，「自動輸入許可（automatic import licensing）」的核心要件與最長審核期限為何？",
    keywords: [["automatic import licensing", "自動輸入許可"], ["10 working days", "10個工作日"]],
    options: [
      "Approval of complete applications is granted in all cases, within at most 10 working days.",
      "Approval is granted selectively based on domestic market needs within 30 calendar days.",
      "Approval is granted within 60 days when applications are considered simultaneously by lottery.",
      "Automatic licensing is treated per se as a prohibited quantitative restriction under GATT Article XI:1."
    ],
    answer: 0,
    expPlain: "背熟輸入許可兩大期限對照：\n• **自動許可（Art. 2）**：文件齊備一律核准，立即核發或最遲 **10 個工作日（10 working days）**（通常僅作統計用途，不屬禁止的 QR）！\n• **非自動許可（Art. 3）**：隨到隨審最長 **30 天**，同時審查最長 **60 天**（屬於 QR）！",
    expTrap: "B（30 天）和 C（60 天同時審查）全都是「非自動許可（Art. 3）」的期限，教授最愛把 10 / 30 / 60 三個數字交叉挖坑！",
    expEn: "Under Import Licensing Agreement Art. 2, automatic licensing grants approval in all cases immediately or within a maximum of 10 working days (non-automatic: 30 days / 60 days simultaneously).",
    tags: ["輸入許可程序", "10個工作日"]
  },
  {
    id: "q058",
    module: 7,
    pages: "p. 102–104",
    isHighlighted: false,
    question: "Under the WTO Decision on Notification Procedures for Quantitative Restrictions, what do the notification symbols 'P', 'GQ', and 'NAL' represent respectively?",
    plainQuestion: "依 WTO《數量限制通知程序決議》，通知表格中的代碼 `P`、`GQ`、`NAL` 分別代表何種措施？",
    keywords: [["P / GQ / NAL", "數量限制通知代碼"], ["Non-automatic licensing", "非自動許可制"]],
    options: [
      "Preferential tariff, General quota, and National allocation limit.",
      "Provisional safeguard, Geographic quota, and National agricultural levy.",
      "Price cap, Government quota, and Neutral automatic licensing.",
      "Prohibition, Global quota, and Non-automatic licensing."
    ],
    answer: 3,
    expPlain: "WTO 數量限制通知代碼必背縮寫：**P = Prohibition（禁止）**、**GQ = Global Quota（全球配額）**、**NAL = Non-Automatic Licensing（非自動許可制）**（另有 BQ = 雙邊配額、MP = 最低價格等）！",
    expTrap: "四個選項刻意全都用 P / G / N 開頭的逼真貿易詞彙，必須認清三個標準英文縮寫全文！",
    expEn: "In WTO QR notifications, P stands for Prohibition, GQ for Global Quota, and NAL for Non-Automatic Licensing.",
    tags: ["QR通知代碼", "簡報p.102"]
  },

  // ==================== MODULE 8 (q040–q045, q059) ====================
  {
    id: "q040",
    module: 8,
    pages: "p. 126–129",
    isHighlighted: true,
    question: "Country M bans the sale of asbestos domestically and enforces the same ban on imported asbestos at customs—even though Country M has zero domestic asbestos production. Under Ad Article III and EC—Asbestos, which GATT provision governs?",
    plainQuestion: "M 國在國內全面禁止銷售石綿，並在海關攔截進口石綿（即使 M 國境內完全不產石綿）。依 Ad Article III 與《歐盟石綿案》，該禁令應適用哪一條？",
    keywords: [["Ad Article III", "第3條補充規定"], ["EC—Asbestos", "歐盟石綿案"], ["point of importation", "進口口岸執行"]],
    options: [
      "GATT Article XI:1, because enforcing a total ban at customs directly halts all importation at the border.",
      "Both GATT Article III:4 and Article XI:1 apply simultaneously whenever domestic production is zero.",
      "GATT Article III:4, because an internal ban covering domestic and imported goods stays under Article III.",
      "GATT Article II:1(b), because border enforcement on imported products constitutes an 'other duty or charge'."
    ],
    answer: 2,
    expPlain: "必考《歐盟石綿案》與 Ad Article III 核心規則：只要法規同時適用於國內產品與進口產品，**就算為了行政方便在海關口岸執行攔截（at the point of importation），而且國內產量為零**，依然屬於 **GATT 第 3 條（國內措施）**，不適用第 11 條（Art. III 與 Art. XI 互斥）！",
    expTrap: "選項 A（看到海關攔截就誤選 Art. XI）與選項 B（誤以為兩條同時適用）是這章最經典的兩大失分坑！",
    expEn: "Per Ad Article III and EC—Asbestos, an internal regulation applicable to both domestic and imported products is governed by Article III (not Article XI) even when enforced at the border and even if domestic production is zero.",
    tags: ["Ad Art.III", "歐盟石綿案", "⭐劃記考點"]
  },
  {
    id: "q041",
    module: 8,
    pages: "p. 126, 135–136",
    isHighlighted: true,
    question: "Which of the following fiscal measures is OUTSIDE the scope of 'internal taxes or other internal charges of any kind' on products under GATT Article III:2?",
    plainQuestion: "下列哪一種財政收費「不屬於」GATT 第 3 條第 2 項對產品課徵之「國內稅或其他國內規費」？",
    keywords: [["Article III:2", "國內稅國民待遇"], ["income taxes", "所得稅"], ["Argentina—Hides and Leather", "阿根廷牛皮案"]],
    options: [
      "Value-added taxes (VAT) and general retail sales taxes levied on products.",
      "Excise duties levied on domestic and imported distilled alcoholic spirits.",
      "Corporate income taxes, customs duties, and fines for violating domestic laws.",
      "Tax pre-payment and collection mechanisms applied upon importation (Argentina—Hides and Leather)."
    ],
    answer: 2,
    expPlain: "GATT Art. III:2 只管「**針對產品（on products）**」課徵的間接稅（如 VAT、營業稅、貨物稅、甚至稅務預繳機制如阿根廷牛皮案）；至於針對「人／企業所得」課的**所得稅（income taxes）**、邊境**關稅（customs duties）**、以及違法**罰鍰（fines）**都不在 Art. III:2 範圍內！",
    expTrap: "很多同學會誤選 D！但《阿根廷牛皮案》明確裁定：要求進口商額外預繳 VAT 的「稅務稽徵管理機制」因增加資金成本，仍受 Art. III:2 規範！",
    expEn: "GATT Art. III:2 covers product-based internal taxes (VAT, excise, and tax collection mechanisms as in Argentina—Hides and Leather), but excludes direct income taxes, customs duties, and regulatory fines.",
    tags: ["Art.III:2適用範圍", "⭐劃記考點"]
  },
  {
    id: "q042",
    module: 8,
    pages: "p. 137–138",
    isHighlighted: true,
    question: "In Japan—Alcoholic Beverages II, how did the Appellate Body rule on the 'aims-and-effects' test when assessing 'like products' under GATT Article III:2, first sentence?",
    plainQuestion: "在《日本酒精飲料案 II》中，上訴機構對判斷 Art. III:2 第一句「同類產品」時採行「目的與效果測試（aims-and-effects test）」持何種見解？",
    keywords: [["aims-and-effects test", "目的與效果測試"], ["Japan—Alcoholic Beverages II", "日本酒精飲料案II"]],
    options: [
      "It endorsed the test as a mandatory filter to shield bona fide public-health tax policies from challenge.",
      "It limited the test to cases where two competing products share identical 6-digit HS tariff codes.",
      "It applied the test under Article III:2 first sentence but rejected it under Article III:2 second sentence.",
      "It rejected the test for lacking textual basis and overlapping with Article XX."
    ],
    answer: 3,
    expPlain: "《日本酒精飲料案 II》徹底**駁回（rejected）**「目的與效果測試」！三大理由：① 條文沒有依據、② 立法者主觀意圖難以查明、③ 把正當政策目的放進 Art. III 會架空 Art. XX 的嚴格例外要件！",
    expTrap: "選項 A 和 C 都很像真的法學論述，記住上訴機構在 Art. III 階段一律採取「客觀市場競爭關係（accordion 手風琴）」判斷同類性，正當政策留到 Art. XX 再談！",
    expEn: "In Japan—Alcoholic Beverages II, the Appellate Body rejected the aims-and-effects test as lacking textual basis in Article III and undermining the discipline of Article XX.",
    tags: ["目的與效果測試", "⭐劃記考點"]
  },
  {
    id: "q043",
    module: 8,
    pages: "p. 139",
    isHighlighted: false,
    question: "Suppose imported vodka and domestic shochu are found to be 'like products' under GATT Article III:2, first sentence. If imported vodka is taxed 0.5% higher than shochu, yet vodka imports rise 20%, is there a violation?",
    plainQuestion: "假設進口伏特加與國產燒酒被認定為 GATT 第 3.2 條「第一句」的同類產品，若進口伏特加只多課 0.5% 稅率，且進口量還大增 20%，是否仍構成違法？",
    keywords: [["first sentence", "第3.2條第一句"], ["de minimis", "微量豁免"], ["trade effects test", "貿易效果測試"]],
    options: [
      "Yes, because Article III:2 first sentence applies neither a de minimis threshold nor a trade-effects test.",
      "No, because a 0.5% tax differential falls below the de minimis threshold recognized under Article III:2.",
      "No, because a 20% surge in imports disproves any adverse trade effect on competitive conditions.",
      "Yes, provided the complainant separately proves the tax was applied so as to afford protection."
    ],
    answer: 0,
    expPlain: "Art. III:2 第一句（同類產品）是**最嚴格的零容忍條文**：**既無微量門檻（no de minimis）也無貿易效果測試（no trade-effects test）**，且**不需另外證明「保護國內生產（so as to afford protection）」**——只要進口同類品多課哪怕 0.01% 的稅，直接違法！",
    expTrap: "B（微量門檻 de minimis）與 D（須另證明 so as to afford protection）全都是 **Art. III:2 第二句（DCS 產品）** 的要件！教授最愛把第一句跟第二句的要件互相偷換！",
    expEn: "GATT Art. III:2 first sentence is strict: even the slightest excess tax on like imported products violates it — there is no de minimis threshold, no trade-effects test, and no separate 'so as to afford protection' inquiry.",
    tags: ["Art.III:2第一句", "零容忍原則"]
  },
  {
    id: "q044",
    module: 8,
    pages: "p. 140–144",
    isHighlighted: false,
    question: "Which set of three cumulative elements must a complainant prove to establish a violation of GATT Article III:2, SECOND sentence?",
    plainQuestion: "控訴國要證明被告違反 GATT 第 3.2 條「第二句」（併同 Ad Article III），必須同時證明哪三個累計要件？",
    keywords: [["second sentence", "第3.2條第二句"], ["DCS", "直接競爭或可替代產品"], ["not similarly taxed", "未受類似課稅"]],
    options: [
      "Like products, any excess taxation above zero, and subjective legislative protectionist intent.",
      "DCS products, not similarly taxed (more than de minimis), and applied so as to afford protection.",
      "DCS products, an actual drop in import volume, and injury to foreign exporting industries.",
      "Identical HS tariff lines, a tax gap exceeding 10%, and absence of scientific justification."
    ],
    answer: 1,
    expPlain: "背熟 Art. III:2 第二句（併同 Ad Art. III）經典三要件：① 兩者為「**直接競爭或可替代產品（DCS）**」、② 「**未受類似課稅（not similarly taxed，稅差須大於微量 de minimis）**」、③ 「**適用方式構成對國內生產之保護（so as to afford protection）**」！",
    expTrap: "選項 A 混入了第一句（like products + 任何微小超額）以及被駁回的主觀意圖；選項 C 混入了貿易救濟的損害要件！",
    expEn: "GATT Art. III:2 second sentence requires: (1) directly competitive or substitutable (DCS) products, (2) not similarly taxed (exceeding de minimis), and (3) applied so as to afford protection.",
    tags: ["Art.III:2第二句", "三要件"]
  },
  {
    id: "q045",
    module: 8,
    pages: "p. 143–144",
    isHighlighted: false,
    question: "Under GATT Article III:2, second sentence (as interpreted in Japan—Alcoholic Beverages II and Chile—Alcoholic Beverages), how does a Panel determine whether a tax is applied 'so as to afford protection'?",
    plainQuestion: "依《日本酒稅案 II》與《智利酒稅案》，小組在 Art. III:2 第二句下如何判斷一項稅制是否「構成對國內生產之保護（so as to afford protection）」？",
    keywords: [["so as to afford protection", "構成對國內生產之保護"], ["design, architecture, and revealing structure", "設計、架構與外顯結構"]],
    options: [
      "By deferring to the stated public-health rationale recorded in parliamentary debates.",
      "By examining objectively the design, architecture, and revealing structure of the tax measure.",
      "By balancing higher taxes on imported spirits against lower taxes granted to imported beer.",
      "By checking whether the exporting Member's domestic market share fell below 50%."
    ],
    answer: 1,
    expPlain: "必背黃金判例用語（《智利酒稅案》）：不採立法者口頭說的「主觀動機（subjective intent）」（A 錯），而是客觀檢視稅制的 **「設計、架構與外顯結構（design, architecture, and revealing structure）」**——如果高稅區間幾乎全是進口酒、低稅區間幾乎全是國產酒，就客觀構成保護！",
    expTrap: "選項 C 是另一大考點（《美國第 337 條案》）：較不利待遇不能拿對其他進口商品的優惠來「抵銷（balancing / offsetting）」！",
    expEn: "Panels assess 'so as to afford protection' objectively from the design, architecture, and revealing structure of the tax measure rather than subjective legislative statements.",
    tags: ["智利酒稅案", "客觀結構審查"]
  },
  {
    id: "q059",
    module: 8,
    pages: "p. 128",
    isHighlighted: false,
    question: "In India—Autos, India imposed a 'trade balancing' condition limiting the value of auto kits a firm could import based on its export performance. Which GATT provision did the Panel find this restriction violated?",
    plainQuestion: "在《印度汽車案（India—Autos）》中，印度實施「貿易平衡條件」，依車廠出口實績限制其可進口汽車套件的價值。小組認定此措施違反 GATT 哪一條？",
    keywords: [["India—Autos", "印度汽車案"], ["trade balancing", "貿易平衡條件"], ["Article XI:1", "禁止數量限制"]],
    options: [
      "GATT Article XI:1, because conditioning imports on export value restricts importation.",
      "GATT Article II:1(b), because the export-linking condition functioned as an unauthorized customs surcharge.",
      "GATT Article VII, because the balancing formula distorted the transaction value of imported auto kits.",
      "GATT Article III:2, because the trade-balancing ratio operated as a discriminatory internal excise tax."
    ],
    answer: 0,
    expPlain: "區分《印度汽車案》兩個不同措施：① 要求使用本國零件（indigenization / local content）違反 **Art. III:4**；② 限制企業可「進口」多少套件須綁定出口實績（trade balancing condition），直接限制進口數量／價值，構成違反 **GATT Art. XI:1（進口數量限制）**！",
    expTrap: "看清題幹問的是限制「可進口數量／價值」的邊境進口限制（Art. XI:1），而非國內稅（Art. III:2）或關稅（Art. II）！",
    expEn: "In India—Autos, the trade-balancing condition limiting the volume/value of imports based on exports acted as a restriction on importation violating GATT Article XI:1.",
    tags: ["印度汽車案", "Art.XI vs III"]
  },

  // ==================== MODULE 9 (q046–q049) ====================
  {
    id: "q046",
    module: 9,
    pages: "p. 146–147",
    isHighlighted: false,
    question: "Under GATT Article III:4 jurisprudence (e.g., Canada—Autos and India—Autos), can 'requirements' affecting internal sale or use ever encompass actions taken by private firms?",
    plainQuestion: "依 GATT 第 3.4 條判例（如《加拿大汽車案》與《印度汽車案》），影響國內銷售或使用的「要求（requirements）」是否有可能涵蓋私人企業的行為？",
    keywords: [["Article III:4", "國內規章國民待遇"], ["nexus", "政府關聯性"], ["private actions", "私人行為"]],
    options: [
      "No, Article III:4 strictly covers only formal statutes enacted by a national legislature.",
      "No, voluntary private undertakings are always outside WTO law even if rewarded by the government.",
      "Yes, all private consumer boycotts automatically constitute governmental measures under Article III:4.",
      "Yes, when a private firm's action has a sufficient nexus with governmental incentives or enforcement."
    ],
    answer: 3,
    expPlain: "雖然 WTO 規範的是政府行為（純粹民間自發抵制不算，C 錯），但如果政府透過「給予關稅減免或行政誘因」誘導私人企業簽下自願採購國貨承諾（如《加拿大汽車案》），只要私人行為與政府之間有 **密切關聯（sufficient nexus）**，仍受 GATT Art. III:4 拘束！",
    expTrap: "選項 B 最具誘惑力——很多學生以為「私人企業自願簽的承諾」就不受 WTO 管，但在 WTO 法下只要政府拿優惠去交換該承諾，就跑不掉！",
    expEn: "Under GATT Art. III:4, private actions (such as voluntary sourcing commitments) are covered if there is a sufficient nexus with governmental action, such as government-granted advantages.",
    tags: ["Art.III:4私人行為", "加拿大汽車案"]
  },
  {
    id: "q047",
    module: 9,
    pages: "p. 149",
    isHighlighted: false,
    question: "In EC—Asbestos, how did the Appellate Body describe the scope of 'like products' under GATT Article III:4 compared to Article III:2, first sentence?",
    plainQuestion: "在《歐盟石綿案》中，上訴機構如何比較 GATT 第 3.4 條與第 3.2 條第一句之「同類產品」適用範圍？",
    keywords: [["accordion", "手風琴比喻"], ["Article III:4", "國內規章"], ["Article III:2", "國內稅"]],
    options: [
      "Article III:4 'like products' is narrower than Article III:2 first sentence because regulations are less intrusive.",
      "Article III:4 and Article III:2 first sentence share the exact same narrow scope of product likeness.",
      "Article III:4 is broader than Art. III:2 first sentence, but within Art. III:2's combined scope.",
      "Article III:4 'like products' is determined exclusively by whether two items share an 8-digit HS code."
    ],
    answer: 2,
    expPlain: "必背上訴機構的「手風琴（accordion）」比喻：因為 Art. III:4 沒有像 Art. III:2 那樣分成第一句（同類）和第二句（DCS），所以 Art. III:4 的「同類產品」範圍 **比 Art. III:2 第一句更寬（broader）**，但不會寬過 Art. III:2 第一句＋第二句（like + DCS）的總和！",
    expTrap: "記住寬窄順序：`Art. III:2 第一句（最窄）` ＜ `Art. III:4（較寬）` ≤ `Art. III:2 第一＋二句總和`！",
    expEn: "In EC—Asbestos, the Appellate Body held that 'like products' in Art. III:4 is broader than in Art. III:2 first sentence, but not broader than the combined scope of Art. III:2 first and second sentences.",
    tags: ["手風琴比喻", "同類產品寬窄"]
  },
  {
    id: "q048",
    module: 9,
    pages: "p. 150–151",
    isHighlighted: false,
    question: "When determining 'likeness' under GATT Article III:4, how has WTO jurisprudence treated (1) product health risks (EC—Asbestos) and (2) non-product-related PPMs (US—Tuna)?",
    plainQuestion: "依 WTO 判例，在 GATT 第 3.4 條判斷「同類性」時，(1) 產品本身致癌風險（石綿案）與 (2) 不影響產品特性的製程 PPM（鮪魚案）各自如何處理？",
    keywords: [["health risks", "健康風險"], ["non-product-related PPMs", "非產品相關製程"], ["EC—Asbestos", "歐盟石綿案"]],
    options: [
      "Health risks inform physical properties and consumer tastes, whereas non-product PPMs do not make goods unlike.",
      "Health risks are excluded from Article III:4 and examined strictly under Article XX(b), while PPMs decide likeness.",
      "Neither health risks nor non-product-related PPMs may ever be considered under the four Border Tax criteria.",
      "Both severe health risks and environmentally harmful PPMs automatically render imported products unlike domestic goods."
    ],
    answer: 0,
    expPlain: "兩大經典案例對照：\n• **歐盟石綿案（健康風險）**：石綿纖維本身具高度致癌性（物理特性＋理性消費者絕不願買致癌建材），在 Art. III:4 即可納入考量，認定石綿與替代纖維「**不同類**」！\n• **美國鮪魚海豚案（非產品相關 PPM）**：捕撈方式是否誤捕海豚並不會改變罐頭鮪魚本身的物理特性，因此原則上**不能**單靠製程不同就說兩罐鮪魚不同類（環保考量留待 Art. XX 處理）！",
    expTrap: "選項 B 剛好是當年《歐盟石綿案》Panel 犯的錯（小組以為健康風險不能在 Art. III:4 考量、只能去 Art. XX(b) 審），結果被上訴機構推翻！",
    expEn: "EC—Asbestos held that health risks (carcinogenicity) are relevant to physical properties and consumer tastes under Art. III:4; US—Tuna treated non-product-related PPMs as not rendering otherwise identical goods unlike.",
    tags: ["健康風險與PPM", "石綿案vs鮪魚案"]
  },
  {
    id: "q049",
    module: 9,
    pages: "p. 152–153",
    isHighlighted: false,
    question: "Which statement accurately reflects the legal test for 'treatment no less favourable' under GATT Article III:4?",
    plainQuestion: "關於 GATT 第 3.4 條「不低於本國同類產品之待遇（treatment no less favourable）」的審查標準，下列何者正確？",
    keywords: [["treatment no less favourable", "不低於之待遇"], ["conditions of competition", "競爭條件"], ["balancing", "抵銷"]],
    options: [
      "Formally different treatment for imported products automatically violates Article III:4 even if competition improves.",
      "Formally identical rules can still violate Article III:4 if they de facto modify conditions of competition against imports.",
      "Formally identical domestic regulations applied equally on paper can never violate GATT Article III:4.",
      "Less favourable treatment on one shipment may be lawfully offset by more favourable treatment on another."
    ],
    answer: 1,
    expPlain: "《韓國牛肉案》與《美國第 337 條案》三大核心規則：① **形式不同未必違法**（只要沒惡化進口貨競爭機會，A 錯）；② **形式相同也可能事實上違法**（若實質扭曲競爭條件不利進口，B 對、C 錯）；③ **不可抵銷（no balancing）**（不能拿對別批貨的好處來彌補這批貨的歧視，D 錯）！",
    expTrap: "四個選項看起來都極像真的法律原則，記住核心只有一句：「看有沒有實質惡化進口貨的競爭條件（modify conditions of competition）」！",
    expEn: "Under Art. III:4 (Korea—Beef; US—Section 337), formally identical rules violate NT if they de facto worsen competitive opportunities for imports, and disadvantage cannot be offset by advantages elsewhere.",
    tags: ["Art.III:4競爭條件", "韓國牛肉案"]
  },

  // ==================== MODULE 10 (q050–q053, q060) ====================
  {
    id: "q050",
    module: 10,
    pages: "p. 154–156",
    isHighlighted: false,
    question: "Which statement accurately describes the legal basis and scope of the Most-Favoured-Nation (MFN) obligation in international trade law?",
    plainQuestion: "關於國際貿易法中「最惠國待遇（MFN）」義務的法律基礎與涵蓋類型，下列何者正確？",
    keywords: [["treaty-based obligation", "條約義務"], ["customary international law", "習慣國際法"], ["de jure and de facto", "法律上與事實上"]],
    options: [
      "MFN is a binding rule of customary international law applicable even between non-treaty states.",
      "MFN under GATT Article I:1 prohibits only explicit (de jure) origin-based discrimination.",
      "MFN is strictly a treaty-based obligation that covers both de jure and de facto discrimination.",
      "MFN binds developed WTO Members unconditionally while remaining optional for developing Members."
    ],
    answer: 2,
    expPlain: "兩個必背結論：① MFN **不是習慣國際法**，純粹來自「條約承諾（treaty-based obligation）」（沒簽條約或非 WTO 會員就沒有 MFN 權利）；② GATT Art. I:1 同時禁止「法律上（de jure）」與「事實上（de facto）」歧視（《加拿大汽車案》）！",
    expTrap: "A 是常見法律系陷阱（把 MFN 誤當習慣國際法）；B 則是故意漏掉 de facto 事實上歧視！",
    expEn: "MFN is strictly a treaty-based obligation (not customary international law), and GATT Art. I:1 prohibits both de jure and de facto discrimination (Canada—Autos).",
    tags: ["MFN法源", "de jure與de facto"]
  },
  {
    id: "q051",
    module: 10,
    pages: "p. 157–161",
    isHighlighted: false,
    question: "How does the substantive coverage of GATT Article I:1 (MFN) differ from GATT Article III (National Treatment)?",
    plainQuestion: "GATT 第 1.1 條（最惠國待遇）與 GATT 第 3 條（國民待遇）在實體適用範圍上有何重要差異？",
    keywords: [["importation and exportation", "進口與出口"], ["non-WTO members", "非WTO會員"]],
    options: [
      "MFN applies solely to customs duties, whereas National Treatment covers internal taxes and regulations.",
      "MFN excludes internal taxes and regulations already governed by GATT Articles III:2 and III:4.",
      "MFN covers only products bound in a Member's Schedule, whereas National Treatment covers all goods.",
      "MFN covers both imports and exports (even favors to non-Members); NT covers only imports."
    ],
    answer: 3,
    expPlain: "超經典比較考點！GATT 第 1.1 條（MFN）範圍極廣：① 同時涵蓋 **進口與出口**（Art. III 只管進口貨）；② 涵蓋關稅、邊境規則 **以及** Art. III:2 國內稅與 Art. III:4 國內規章；③ 涵蓋已約束與未約束產品；④ 連給予「非 WTO 會員（any other country）」的優惠都必須無條件擴及所有 WTO 會員！",
    expTrap: "A、B、C 三個都是學生最常以為對的錯誤迷思！記住 MFN 連「出口」和「給非會員國的優惠」都管！",
    expEn: "GATT Art. I:1 (MFN) applies to both imports and exports, bound and unbound goods, internal taxes/regulations (Arts. III:2 & III:4), and advantages granted to non-WTO countries; Art. III covers only imported goods.",
    tags: ["MFN適用範圍", "MFN vs NT"]
  },
  {
    id: "q052",
    module: 10,
    pages: "p. 161–162",
    isHighlighted: false,
    question: "Country X grants a 0% import tariff on auto parts only to foreign automakers that commit to meeting a domestic value-added assembly ratio in Country X. Under Canada—Autos, why does this violate GATT Article I:1?",
    plainQuestion: "X 國規定只有承諾在 X 國達到一定國產附加價值組裝比例的外國車廠，進口零件才能享零關稅。依《加拿大汽車案》，這為何違反 GATT 第 1.1 條？",
    keywords: [["immediately and unconditionally", "立即且無條件"], ["Canada—Autos", "加拿大汽車案"]],
    options: [
      "Because zero-rate tariffs are prohibited unless extended via a multilateral Uruguay Round tariff schedule.",
      "Because GATT Article I:1 strictly prohibits all duty-free exemptions on intermediate industrial inputs.",
      "Because auto parts are governed exclusively by the WTO Agreement on Rules of Origin rather than GATT.",
      "Because conditioning a tariff advantage on domestic assembly breaches 'immediately and unconditionally'."
    ],
    answer: 3,
    expPlain: "《加拿大汽車案（Canada—Autos）》核心判例：GATT 第 1.1 條要求任何關稅優惠必須「**立即且無條件（immediately and unconditionally）**」給予所有 WTO 會員的同類產品；拿「須在境內組裝／僅限特定母公司」當條件來限制特定來源國享有零關稅，即構成事實上違反 MFN！",
    expTrap: "看到關稅優惠綁定額外條件（condition），直接反射聯想 Art. I:1 的 **immediately and unconditionally**！",
    expEn: "In Canada—Autos, conditioning a duty exemption on domestic assembly/manufacturer ties resulted in de facto origin discrimination violating GATT Art. I:1's 'immediately and unconditionally' mandate.",
    tags: ["立即且無條件", "加拿大汽車案"]
  },
  {
    id: "q053",
    module: 10,
    pages: "p. 163–165",
    isHighlighted: false,
    question: "Which statement accurately describes the Most-Favoured-Nation obligation under GATS Article II?",
    plainQuestion: "關於《服務貿易總協定（GATS）》第 2 條的最惠國待遇義務，下列哪一項敘述正確？",
    keywords: [["GATS Article II", "服務貿易MFN"], ["Annex on Article II Exemptions", "第2條豁免附件"]],
    options: [
      "GATS Article II allows no exemptions whatsoever, making it stricter than GATT Article I.",
      "GATS Article II applies to services supplied exclusively in the exercise of governmental authority.",
      "GATS Article II covers only measures directly regulating service suppliers, excluding general laws.",
      "Members may maintain MFN-inconsistent measures listed in the Annex on Article II Exemptions."
    ],
    answer: 3,
    expPlain: "GATS 第 2 條三大必背細節：① 會員可在入會時將例外寫進《**第 2 條豁免附件（Annex on Article II Exemptions）**》（A 錯、D 對）；② 行使政府職權之服務（如央行、警政）排除適用 GATS（B 錯）；③ 只要「影響（affecting）」服務貿易的措施都受規範（歐盟香蕉案，C 錯）！",
    expTrap: "A 故意說 GATS 比 GATT 嚴格無例外——錯！反而 GATS 因為服務業敏感，特別設了《第 2 條豁免附件》！",
    expEn: "Under GATS Article II:2, Members may maintain MFN-inconsistent measures listed in the Annex on Article II Exemptions; GATS excludes governmental-authority services and covers any measure 'affecting' trade in services.",
    tags: ["GATS MFN", "第2條豁免附件"]
  },
  {
    id: "q060",
    module: 10,
    pages: "p. 155, 161",
    isHighlighted: false,
    question: "Which statement correctly identifies a recognized economic drawback of the MFN principle AND its applicability to unbound tariff lines?",
    plainQuestion: "下列哪一項同時正確指出 MFN 原則被公認的「缺點」，以及它對「未約束關稅（unbound）」產品是否適用？",
    keywords: [["free-rider problem", "搭便車問題"], ["unbound products", "未約束產品"]],
    options: [
      "Drawback: increases customs administrative complexity; Coverage: applies only to bound tariff lines.",
      "Drawback: creates a free-rider problem in negotiations; Coverage: applies to both bound and unbound products.",
      "Drawback: distorts comparative advantage among exporters; Coverage: applies only to industrial goods.",
      "Drawback: prevents regional trade agreements altogether; Coverage: excludes preferential tariffs."
    ],
    answer: 1,
    expPlain: "MFN 兩大必考點一次收齊：① **缺點**：在關稅談判中容易出現「**搭便車問題（free-rider problem）**」（有些國家不降稅也能白白享受別人談下來的 MFN 降稅）；② **範圍**：即使某項產品根本沒有寫在減讓表約束（unbound），實際課徵關稅時依然**必須遵守 MFN 原則**！",
    expTrap: "選項 A 是學生最常掉進去的坑：很多人以為「沒約束（unbound）就可以愛課誰高稅就課誰」，錯！沒約束只代表沒有稅率上限，但對所有 WTO 會員仍須一視同仁給 MFN！",
    expEn: "MFN creates a free-rider problem in bilateral tariff bargaining, and GATT Art. I:1 applies equally to both bound and unbound tariff lines.",
    tags: ["搭便車問題", "未約束產品適用MFN"]
  }
];
