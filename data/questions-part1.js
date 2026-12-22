/* =====================================================================
   Question Bank Part 1: Modules 1–10 (60 English MCQs)
   Beginner-friendly plain-language guides, bilingual keyword chips,
   and 3-layer explanations grounded in Prof. Pei-Kan Yang's slides.
   ===================================================================== */

window.QUIZ_QUESTIONS_PART1 = [
  // ==================== MODULE 1 (p. 3–13) ====================
  {
    id: "q001",
    module: 1,
    pages: "p. 4, 13",
    isHighlighted: false,
    tags: ["Public vs. Private Trade Law"],
    question: "Which of the following belongs to PRIVATE international trade law rather than PUBLIC international trade law?",
    plainQuestion: "這題在問：下列哪一項屬於「國際貿易私法」（企業對企業），而不是政府之間的「國際貿易公法」？",
    keywords: [["private international trade law", "國際貿易私法"], ["public international trade law", "國際貿易公法"], ["Incoterms (FOB/CIF)", "貿易條件"], ["Letter of Credit", "信用狀"]],
    options: [
      "Commercial trade terms such as FOB, CIF, and Letters of Credit between private traders",
      "The Marrakesh Agreement Establishing the WTO and its multilateral annexes",
      "Bilateral free trade agreements negotiated between two sovereign governments",
      "Public international treaty law governing tariff reductions among states"
    ],
    answer: 0,
    expPlain: "國際貿易「私法」管的是私人買賣雙方做生意的契約工具，例如 FOB、CIF 貿易條件與銀行信用狀（L/C）；而 WTO、FTA 與條約都是政府對政府的「公法」。",
    expTrap: "選項 B、C、D 都是國家與國家之間簽訂的協定或公法規範，屬於國際貿易公法。",
    expEn: "Private international trade law governs commercial transactions between private parties (e.g., FOB, CIF, letters of credit), whereas WTO agreements and FTAs are public international trade law."
  },
  {
    id: "q002",
    module: 1,
    pages: "p. 6",
    isHighlighted: false,
    tags: ["Economic Globalization"],
    question: "In the context of economic globalization, reducing 'natural barriers' primarily refers to:",
    plainQuestion: "這題在問：經濟全球化裡，降低「自然障礙」主要是指透過什麼方式降低成本？",
    keywords: [["economic globalization", "經濟全球化"], ["natural barriers", "自然障礙"], ["man-made barriers", "人為障礙"]],
    options: [
      "Eliminating import quotas and lowering tariff rates through WTO rounds",
      "Signing regional trade agreements to attract foreign direct investment",
      "Lowering transportation, communication, and computing costs through technological innovation",
      "Removing domestic subsidies for agricultural producers"
    ],
    answer: 2,
    expPlain: "「自然障礙」是指地理距離帶來的麻煩（運費貴、聯絡慢、計算難），靠科技創新（貨櫃、網路、電腦）來克服；關稅、配額和投資限制則是政府設下的「人為障礙」。",
    expTrap: "選項 A、B、D 都是在消除政府造成的「人為障礙（man-made barriers）」，不是自然障礙。",
    expEn: "Natural barriers to economic globalization are reduced via technological innovation that lowers transport, communication, and computing costs, whereas trade liberalization lowers man-made barriers."
  },
  {
    id: "q003",
    module: 1,
    pages: "p. 9",
    isHighlighted: false,
    tags: ["Comparative Advantage", "David Ricardo"],
    question: "According to David Ricardo's Theory of Comparative Advantage, if Country B has lower absolute productivity than Country A in EVERY product:",
    plainQuestion: "這題在問：依李嘉圖的「比較利益理論」，如果 B 國生產『每一樣東西』的效率都輸給 A 國，B 國參與貿易還划得來嗎？",
    keywords: [["Comparative Advantage", "比較利益理論"], ["absolute productivity", "絕對生產效能"], ["relative efficiency", "相對效能"]],
    options: [
      "Country B cannot gain anything from international trade and should adopt protectionism",
      "Trade is mutually beneficial only when both countries have identical production costs",
      "Country A will suffer an economic loss if it trades with Country B",
      "International trade can still benefit Country B if it specializes in the product where its relative efficiency is higher"
    ],
    answer: 3,
    expPlain: "這就是比較利益最神奇的地方！就算 B 國什麼都比 A 國弱，只要 B 國挑自己「輸得最少（相對效能最高）」的產品專心做，再拿去跟 A 國交換，兩國都能雙贏。",
    expTrap: "很多人會直覺選 A（以為全輸就沒得賺），那是把「絕對利益（Adam Smith）」跟「比較利益（David Ricardo）」搞混了！",
    expEn: "Under Ricardo's comparative advantage, even if Country B is less efficient than Country A in every good, B still benefits from specializing in goods where its relative efficiency is higher."
  },
  {
    id: "q004",
    module: 1,
    pages: "p. 10",
    isHighlighted: false,
    tags: ["Protectionism", "Public Choice Theory"],
    question: "How does 'Public Choice Theory' explain why governments frequently adopt trade protectionist policies even when free trade benefits consumers overall?",
    plainQuestion: "這題在問：「公共選擇理論」如何解釋——明明自由貿易對多數消費者有利，政府卻常常還是會採取保護主義？",
    keywords: [["Public Choice Theory", "公共選擇理論"], ["protectionist policies", "貿易保護政策"], ["lobbying", "遊說"]],
    options: [
      "Because consumers organize stronger political lobbies than domestic manufacturers",
      "Because a small group suffers concentrated severe harm while the majority's loss is dispersed and less noticeable",
      "Because tariffs are always prohibited by domestic constitutions",
      "Because governments prioritize international peace over domestic employment"
    ],
    answer: 1,
    expPlain: "白話就是「會吵的小孩有糖吃」：進口競爭讓少數國內廠商和勞工飯碗不保（損失集中、痛到不行，拼命去遊說政府）；但關稅漲價讓全國消費者每人只多花 50 元（多數人無感、懶得抗議），所以政府常向少數產業妥協。",
    expTrap: "選項 A 說反了——消費者人數多但分散，通常很難像特定產業公會那樣團結遊說。",
    expEn: "Public choice theory explains protectionism by noting that concentrated, severe harm to a small domestic group motivates intense lobbying, whereas dispersed small losses to the majority generate weak opposition."
  },
  {
    id: "q005",
    module: 1,
    pages: "p. 12",
    isHighlighted: false,
    tags: ["Rule-Oriented System"],
    question: "Which of the following is a key reason why international trade requires international legal rules such as the WTO?",
    plainQuestion: "這題在問：為什麼國際貿易不能只靠自由市場，還需要 WTO 這種國際法規範？",
    keywords: [["rule-oriented", "規則導向"], ["power-oriented", "實力導向"], ["predictability", "可預測性"]],
    options: [
      "To replace market mechanisms completely with central global economic planning",
      "To allow powerful nations to resolve trade disputes purely through power-oriented diplomacy",
      "To guarantee that all countries maintain identical domestic tax rates",
      "To help governments resist domestic protectionist lobbying and establish a rule-oriented system fairer to weaker nations"
    ],
    answer: 3,
    expPlain: "國際貿易法有四大功用：幫政府擋住國內保護遊說、給商人可預測的規則降低風險、協調各國法律衝突，以及讓弱國能靠「規則導向」而不是「拳頭大小（實力導向）」被公平對待。",
    expTrap: "選項 B 的 `power-oriented`（實力導向）剛好是 WTO 想避免的！WTO 追求的是 `rule-oriented`（規則導向）。",
    expEn: "International trade rules constrain protectionism, help governments resist domestic lobbies, provide predictability for traders, and create a rule-oriented system fairer to weaker countries."
  },

  // ==================== MODULE 2 (p. 14–19) ====================
  {
    id: "q006",
    module: 2,
    pages: "p. 15–16",
    isHighlighted: false,
    tags: ["WTO Legal Sources", "Annexes"],
    question: "Which WTO Annex contains the Plurilateral Trade Agreements (PTAs), which are NOT binding on all WTO Members under the single undertaking?",
    plainQuestion: "這題在問：哪一個 WTO 附件放的是「複邊貿易協定」（不用所有會員國都強制簽署）？",
    keywords: [["Plurilateral Trade Agreements", "複邊貿易協定"], ["single undertaking", "單一整體協定"], ["Annex", "附件"]],
    options: [
      "Annex 4",
      "Annex 2",
      "Annex 3",
      "Annex 1A"
    ],
    answer: 0,
    expPlain: "記好附件編號：附件 1A 貨品（GATT）、1B 服務（GATS）、1C 智財（TRIPS）、附件 2 爭端解決（DSU）、附件 3 政策審查（TPRM），這三個都要全包（單一整體協定）；只有「附件 4」的複邊協定（如政府採購協定）是自願加入的！",
    expTrap: "別把附件 3（TPRM 貿易政策審查）跟附件 4（複邊協定）搞混。",
    expEn: "Annex 4 contains the Plurilateral Trade Agreements (PTAs), which bind only those WTO Members that expressly accept them, outside the single undertaking."
  },
  {
    id: "q007",
    module: 2,
    pages: "p. 16",
    isHighlighted: false,
    tags: ["Conflict Rules", "Annex 1A", "Argentina—Footwear"],
    question: "If a provision of GATT 1994 conflicts with a provision of another multilateral agreement on trade in goods in Annex 1A (such as the SPS or TBT Agreement), which one prevails?",
    plainQuestion: "這題在問：如果貨品貿易總協定（GATT 1994）和附件 1A 裡其他專門協定（例如 SPS 或 TBT）發生衝突，要聽誰的？",
    keywords: [["conflicts with", "發生衝突"], ["Annex 1A", "附件一A（貨品多邊協定）"], ["prevails", "優先適用"]],
    options: [
      "GATT 1994 always prevails because it is the oldest trade agreement",
      "The provision of the other Annex 1A agreement prevails to the extent of the conflict",
      "Neither applies until the Ministerial Conference adopts a new amendment",
      "The complaining Member may freely choose whichever agreement favors its claim"
    ],
    answer: 1,
    expPlain: "記住法學的「特別法優於普通法」：附件 1A 裡的專門協定（如 SPS、TBT、反傾銷）比較細，所以跟 GATT 1994 衝突時，依附件 1A 解釋註釋是「其他專門協定優先」；若沒衝突就「兩個一起適用」（Argentina—Footwear）。",
    expTrap: "注意分清楚兩層衝突規則：①「WTO 設立協定」打贏所有附件；② 在附件 1A 內，「其他專門貨品協定」打贏 GATT 1994！",
    expEn: "Under the General Interpretative Note to Annex 1A, in the event of conflict between GATT 1994 and another Annex 1A agreement, the other agreement prevails to the extent of the conflict."
  },
  {
    id: "q008",
    module: 2,
    pages: "p. 16",
    isHighlighted: false,
    tags: ["WTO Agreement", "Ministerial Decisions"],
    question: "Which statement accurately describes the legal hierarchy and nature of WTO sources?",
    plainQuestion: "這題在問：關於 WTO 主法源的位階與「部長會議決議」的性質，下列哪個敘述正確？",
    keywords: [["WTO Agreement", "馬喀拉什設立WTO協定"], ["Ministerial Decisions", "部長會議決議"], ["dispute settlement", "爭端解決"]],
    options: [
      "GATS and GATT 1994 are mutually exclusive and can never apply to the same government measure",
      "Ministerial Declarations create binding new obligations enforceable directly in WTO dispute settlement",
      "In a conflict between the WTO Agreement and any of its Annexes, the WTO Agreement prevails",
      "WTO dispute settlement reports are primary treaty sources equivalent to the Marrakesh Agreement"
    ],
    answer: 2,
    expPlain: "《馬喀拉什設立 WTO 協定》就像憲法或主合約，跟底下任何附件衝突時，依 Art. XVI:3 由「WTO 協定優先」！",
    expTrap: "B 錯在部長決議「不能拿去爭端解決、也未創設新權義」；A 錯在 EC—Bananas III 確認 GATT 與 GATS 可以同時適用；D 錯在爭端報告屬於「補充法源」。",
    expEn: "Under Article XVI:3 of the Marrakesh Agreement, the WTO Agreement prevails over any conflicting provision of a Multilateral Trade Agreement in its Annexes."
  },
  {
    id: "q009",
    module: 2,
    pages: "p. 18",
    isHighlighted: false,
    tags: ["WTO & International Law", "US—Gasoline"],
    question: "In US—Gasoline, how did the Appellate Body characterize the relationship between WTO law and public international law?",
    plainQuestion: "這題在問：在美國汽油案（US—Gasoline）中，上訴機構如何定位「WTO 法」和「國際公法」的關係？",
    keywords: [["self-contained regime", "獨立自足的封閉體系"], ["public international law", "國際公法"], ["US—Gasoline", "美國汽油案"]],
    options: [
      "WTO law is a completely self-contained legal system isolated from public international law",
      "Customary international law always overrides explicit WTO treaty text",
      "WTO law is an integral part of public international law and cannot be read in isolation from it",
      "WTO Panels are prohibited from consulting the Vienna Convention on the Law of Treaties"
    ],
    answer: 2,
    expPlain: "US—Gasoline 留下一句經典名言：GATT／WTO 法不能在「臨床隔離（脫離國際法）」的狀態下解釋——它是整體國際公法的一部分，解釋條文時也要遵守習慣國際法（維也納條約法公約）！",
    expTrap: "選項 A 的 `self-contained`（獨立自足孤島說）正好是上訴機構所否定的觀點。",
    expEn: "In US—Gasoline, the Appellate Body affirmed that WTO law is part of public international law and is not to be read in clinical isolation from it."
  },
  {
    id: "q010",
    module: 2,
    pages: "p. 19",
    isHighlighted: false,
    tags: ["WTO & Domestic Law", "India—Patents", "Art. XVI:4"],
    question: "Under Article XVI:4 of the WTO Agreement and the India—Patents ruling, what must a WTO Member ensure regarding its domestic law?",
    plainQuestion: "這題在問：依 WTO 協定第 16 條第 4 項與印度專利案，會員國對於自己的國內法要負什麼義務？",
    keywords: [["domestic law", "國內法"], ["direct effect", "直接效力"], ["India—Patents", "印度專利案"]],
    options: [
      "Every Member must grant WTO law direct effect so private citizens can sue in domestic courts",
      "Domestic courts are forbidden from interpreting national statutes in harmony with WTO treaties",
      "Only newly enacted domestic statutes must comply, while pre-1995 statutes are permanently exempt",
      "Both the domestic legislation itself AND its administrative application must conform to WTO obligations"
    ],
    answer: 3,
    expPlain: "印度專利案告訴我們：不是嘴巴說「行政實務上沒問題」或「法條寫好看的」就行——國內「法令本身」以及它的「實際適用」兩者都必須符合 WTO 規範！",
    expTrap: "選項 A 錯在 WTO 並沒有強制各國承認「直接效力（direct effect）」，這是各國國內法自己決定的（多數大國採間接適用）。",
    expEn: "Under Article XVI:4 and India—Patents, both a Member's domestic laws/regulations themselves and their actual application must conform to WTO obligations."
  },

  // ==================== MODULE 3 (p. 20–30) ====================
  {
    id: "q011",
    module: 3,
    pages: "p. 21",
    isHighlighted: false,
    tags: ["GATT 1947", "PPA", "Grandfather Rights"],
    question: "What was the purpose of the 'grandfather rights' contained in the 1947 Protocol of Provisional Application (PPA) of GATT?",
    plainQuestion: "這題在問：1947 年 GATT 暫時適用議定書（PPA）裡的「祖父條款（grandfather rights）」是做什麼用的？",
    keywords: [["Protocol of Provisional Application (PPA)", "暫時適用議定書"], ["grandfather rights", "祖父條款"], ["ITO", "國際貿易組織"]],
    options: [
      "To allow contracting parties to maintain pre-existing mandatory domestic legislation inconsistent with GATT Part II",
      "To grant founding members permanent veto power over future tariff rounds",
      "To exempt developing countries from paying WTO membership dues",
      "To merge the IMF and World Bank into the Havana Charter"
    ],
    answer: 0,
    expPlain: "1947 年大家急著先上路減關稅，來不及先去改各國國會原有的舊法，所以 PPA 設了「祖父條款」：允許各國在「不牴觸現有強制性國內法」的範圍內暫時適用 GATT 第二部分。",
    expTrap: "祖父條款不是給創始國否決權（選項 B），而是保護 1947 年前「已經存在的舊國內法」。",
    expEn: "Through grandfather rights in the 1947 PPA, GATT contracting parties applied Part II only to the fullest extent not inconsistent with existing mandatory domestic legislation."
  },
  {
    id: "q012",
    module: 3,
    pages: "p. 22–23",
    isHighlighted: false,
    tags: ["GATT Rounds", "Uruguay Round", "Punta del Este"],
    question: "Which GATT negotiation round expanded the multilateral trading system to include trade in services (GATS) and intellectual property (TRIPS), leading to the creation of the WTO?",
    plainQuestion: "這題在問：哪一個回合談判正式把「服務貿易」與「智慧財產權」納入，並催生了 WTO？",
    keywords: [["negotiation round", "回合談判"], ["trade in services", "服務貿易"], ["intellectual property", "智慧財產權"]],
    options: [
      "The Dillon Round (1960–1961)",
      "The Uruguay Round (1986–1994)",
      "The Tokyo Round (1973–1979)",
      "The Kennedy Round (1964–1967)"
    ],
    answer: 1,
    expPlain: "八回合談判必記三個里程碑：第 6 回合甘乃迪（非關稅障礙）、第 7 回合東京（複邊協定）、第 8 回合「烏拉圭回合（1986 東峽宣言納入服務與智財，1994 成立 WTO）」！",
    expTrap: "甘乃迪回合是首次處理非關稅障礙（並採線性減讓），東京回合是複邊協定與調和公式，不要跟烏拉圭回合搞混。",
    expEn: "The eighth round—the Uruguay Round (launched by the Punta del Este Declaration)—brought trade in services and IP into the system and established the WTO."
  },
  {
    id: "q013",
    module: 3,
    pages: "p. 26",
    isHighlighted: false,
    tags: ["WTO Membership", "Separate Customs Territory", "Self-Selection"],
    question: "Which of the following statements about WTO membership status is CORRECT?",
    plainQuestion: "這題在問：關於 WTO 會員資格與「開發中國家／最低開發國家」的認定方式，哪一項說法正確？",
    keywords: [["separate customs territory", "獨立關稅領域"], ["self-selection", "自我認定"], ["least-developed countries (LDCs)", "最低開發國家"]],
    options: [
      "Only sovereign states recognized by the United Nations may become WTO Members",
      "Developing country status is determined by self-selection, whereas least-developed countries (LDCs) follow UN lists",
      "The European Union cannot hold WTO membership alongside its individual member states",
      "Separate customs territories such as Taiwan and Hong Kong can only participate as non-voting observers"
    ],
    answer: 1,
    expPlain: "這題一次考兩個超高頻點：① 台灣跟香港以「獨立關稅領域」當正式會員（不只主權國家）；② 開發中國家由各國「自我認定（self-selection）」，但最低開發國家（LDCs）則是照「聯合國名單（UN lists）」認定！",
    expTrap: "選項 A、D 都錯在忽略「獨立關稅領域（separate customs territories）」是正式會員；選項 C 錯在歐盟依 Art. XI 也是 WTO 原始會員。",
    expEn: "WTO membership is open to states, separate customs territories (e.g., Taiwan, Hong Kong), and the EU. Developing country status relies on self-selection, while LDCs are identified by UN lists."
  },
  {
    id: "q014",
    module: 3,
    pages: "p. 27–28",
    isHighlighted: false,
    tags: ["Reservations", "Waiver", "Non-Application"],
    question: "Under Articles XVI:5, IX:3, and XIII of the WTO Agreement, which statement regarding Member obligations is TRUE?",
    plainQuestion: "這題在問：關於 WTO 會員的「條約保留」、「義務豁免（Waiver）」與「不適用條款」，哪一項是對的？",
    keywords: [["reservations", "條約保留"], ["waiver", "義務豁免"], ["non-application clause", "不適用條款"]],
    options: [
      "Members may freely make reservations to any article of the WTO Establishment Agreement",
      "Waivers under Article IX:3 can never be granted for non-economic reasons such as blood diamonds",
      "A Member may invoke the non-application clause at any time after a trade dispute arises",
      "No reservations may be made to the WTO Agreement, while the non-application clause (Art. XIII) must be invoked at the time of accession"
    ],
    answer: 3,
    expPlain: "依 Art. XVI:5，對「WTO 設立協定」完全不能提保留；而 Art. XIII「不適用條款」只能在『入會當時』決定彼此不適用，事後吵架不能反悔亂喊不適用！",
    expTrap: "選項 B 是錯的——簡報特別舉的 Kimberley Process（禁止血鑽石貿易）就是經由 WTO 豁免（Waiver）核准的經典例子！",
    expEn: "Article XVI:5 forbids reservations to the WTO Agreement; Article XIII non-application must be decided upon accession; and waivers (e.g., Kimberley Process) may be granted in exceptional circumstances."
  },
  {
    id: "q015",
    module: 3,
    pages: "p. 29–30",
    isHighlighted: false,
    tags: ["Institutional Structure", "Ministerial Conference", "General Council"],
    question: "What is the highest decision-making body of the WTO, and how often is it required to meet?",
    plainQuestion: "這題在問：WTO 最高決策機構是誰？原則上多久開會一次？",
    keywords: [["Ministerial Conference", "部長會議"], ["General Council", "總理事會"], ["highest decision-making body", "最高決策機構"]],
    options: [
      "The General Council, meeting once every two months",
      "The Trade Negotiations Committee (TNC), meeting annually",
      "The Ministerial Conference, meeting at least once every two years",
      "The Dispute Settlement Body (DSB), meeting once every month"
    ],
    answer: 2,
    expPlain: "把 WTO 想像成大公司：「部長會議（Ministerial Conference）」就像股東大會，是最高權力機構，每「2 年」開一次；「總理事會（General Council）」像董事會，由駐日內瓦使節每 2 個月開一次管日常事務跟預算。",
    expTrap: "總理事會雖然平常最常開會（且同時兼任 DSB 和 TPRB），但「最高決策機構」依然是部長會議！",
    expEn: "The Ministerial Conference is the WTO's highest decision-making body and meets at least once every two years; the General Council handles day-to-day functions between sessions."
  },

  // ==================== MODULE 4 (p. 31–33) ====================
  {
    id: "q016",
    module: 4,
    pages: "p. 31",
    isHighlighted: false,
    tags: ["Consensus", "Art. IX"],
    question: "Under Article IX of the WTO Agreement, when is a decision deemed to have been reached by 'consensus'?",
    plainQuestion: "這題在問：WTO 決策的「共識決（consensus）」怎麼樣才算通過？",
    keywords: [["consensus", "共識決"], ["unanimous", "無異議／全體一致贊成"], ["formally objects", "明確反對"]],
    options: [
      "When no Member present at the meeting formally objects to the proposed decision",
      "Only when every single WTO Member casts an affirmative 'yes' vote",
      "When at least two-thirds of the major trading powers approve in a Green Room meeting",
      "When the Director-General issues a binding ruling after consultations"
    ],
    answer: 0,
    expPlain: "共識決不是「全部人都舉手贊成（那叫無異議 unanimous）」，而是「只要在場沒有人正式舉手反對，就算通過，根本不用投票」！缺點是每個會員等於都有否決權，容易卡關。",
    expTrap: "選項 B 混淆了「共識決（沒人反對）」與「全體一致贊成（unanimous）」。缺席或沈默在共識決中都不算反對。",
    expEn: "Consensus is achieved if no Member present at the meeting formally objects to the proposed decision; unlike unanimity, it does not require affirmative votes from all Members."
  },
  {
    id: "q017",
    module: 4,
    pages: "p. 32",
    isHighlighted: false,
    tags: ["Special Voting", "3/4 Majority"],
    question: "Which of the following WTO decisions requires a THREE-FOURTHS (3/4) majority vote under special procedures?",
    plainQuestion: "這題在問：下列哪一組 WTO 特殊決策需要高達「四分之三（3/4）」多數決？",
    keywords: [["three-fourths majority", "四分之三多數決"], ["authoritative interpretation", "條文有權解釋"], ["waiver", "義務豁免"]],
    options: [
      "Adopting an authoritative interpretation of WTO agreements (Art. IX:2) or granting a waiver (Art. IX:3)",
      "Approving the annual WTO budget and financial regulations",
      "Admitting a new Member through accession (Art. XII:2)",
      "Establishing a dispute settlement panel at the second DSB meeting"
    ],
    answer: 0,
    expPlain: "背起來最省力：3/4 只有兩個——「條文有權解釋」與「義務豁免（Waiver）」！其他入會、修約、預算全部都是 2/3。",
    expTrap: "選項 B（預算）和 C（入會）都是 2/3 多數決；選項 D（成立爭端小組）則是反面共識決。",
    expEn: "Authoritative interpretations (Art. IX:2) and waivers of obligations (Art. IX:3) require a three-fourths (3/4) majority, whereas accession, amendments, and budget require two-thirds (2/3)."
  },
  {
    id: "q018",
    module: 4,
    pages: "p. 32",
    isHighlighted: false,
    tags: ["Special Voting", "2/3 Majority"],
    question: "Under the WTO Agreement's special voting procedures, approving the ACCESSION of a new Member (Art. XII:2) or the WTO BUDGET (Art. VII:3) requires:",
    plainQuestion: "這題在問：核准新會員「入會」或通過 WTO「預算」，需要多少比例的多數決？",
    keywords: [["accession", "入會"], ["budget", "預算與財務"], ["two-thirds majority", "三分之二多數決"]],
    options: [
      "A simple majority of Members present",
      "A three-fourths (3/4) majority",
      "A two-thirds (2/3) majority",
      "Reverse consensus"
    ],
    answer: 2,
    expPlain: "口訣再複習一次：入會（Art. XII:2）、條文修正（Art. X:1）、預算財務（Art. VII:3）通通是「三分之二（2/3）多數決」！（實務上 WTO 仍盡量先求共識決。）",
    expTrap: "別跟 3/4（有權解釋、豁免）搞混了！",
    expEn: "Accession decisions (Art. XII:2), amendments (Art. X:1), and budget/financial regulations (Art. VII:3) require a two-thirds (2/3) majority."
  },
  {
    id: "q019",
    module: 4,
    pages: "p. 33",
    isHighlighted: false,
    tags: ["Transparency", "Decisions vs. Recommendations"],
    question: "In criticisms of WTO decision-making, what does 'internal transparency' refer to, and what is the legal effect of WTO 'recommendations'?",
    plainQuestion: "這題在問：大家批評 WTO 決策缺乏「內部透明化」是指誰的參與問題？另外 WTO 做出的「建議（recommendations）」有法律拘束力嗎？",
    keywords: [["internal transparency", "內部透明化"], ["external transparency", "外部透明化"], ["recommendations", "建議"], ["decisions", "決定"]],
    options: [
      "Internal transparency concerns NGO participation; recommendations are legally binding",
      "Internal transparency concerns judicial review of national laws; both decisions and recommendations are non-binding",
      "Internal transparency concerns Secretariat salaries; decisions are never legally binding",
      "Internal transparency concerns developing countries' participation inside the WTO; recommendations are NOT legally binding"
    ],
    answer: 3,
    expPlain: "內外很好分：「內部」是指 WTO 自己會員裡面的『開發中國家』被排除在密室協商外；「外部」是指 WTO 外面的『非政府組織（NGO）』。至於效力：決定（decisions）有拘束力，建議（recommendations）沒拘束力！",
    expTrap: "選項 A 把內部跟外部透明化對調了，還把建議說成有拘束力，兩處都是陷阱。",
    expEn: "Internal transparency refers to developing Members' participation in WTO decision-making (whereas external transparency concerns NGOs/civil society). WTO decisions are legally binding, while recommendations are not."
  },

  // ==================== MODULE 5 (p. 34–63) ⭐ ====================
  {
    id: "q020",
    module: 5,
    pages: "p. 38–39",
    isHighlighted: true,
    tags: ["Ad Valorem Duty", "Specific Duty"],
    question: "Why are AD VALOREM customs duties generally considered superior to SPECIFIC customs duties, and which product sector predominantly uses ad valorem duties?",
    plainQuestion: "這題在問：為什麼「從價稅」通常優於「從量稅」？哪一類產品最常採從價稅？",
    keywords: [["ad valorem customs duty", "從價稅"], ["specific customs duty", "從量稅"], ["inflation", "通貨膨脹"], ["industrial products", "工業產品"]],
    options: [
      "Ad valorem duties are easier to conceal from exporters and are used mostly for agricultural products",
      "Ad valorem duties are more transparent, automatically adjust with price/inflation changes, and are used mostly for industrial products",
      "Ad valorem duties are based strictly on weight or volume, making them immune to valuation disputes",
      "Ad valorem duties are levied only on non-WTO members and luxury goods"
    ],
    answer: 1,
    expPlain: "⭐ 簡報紅線重點！從價稅是按「價格百分比」抽稅，所以最透明、不怕通膨（價格漲稅收自動跟著漲，保護程度不縮水），主要用於「工業產品」；「農產品」才多採按重量／數量算的從量稅！",
    expTrap: "選項 C 講的是「從量稅（specific duty）」的定義（按重量、數量或體積計算）。",
    expEn: "Ad valorem duties (a percentage of value) are more transparent and automatically adjust with inflation/price changes; they are predominantly applied to industrial products, while agricultural products often use specific duties."
  },
  {
    id: "q021",
    module: 5,
    pages: "p. 40–41",
    isHighlighted: true,
    tags: ["Preferential Duties", "Purpose of Tariffs"],
    question: "When a government uses tariffs to allocate scarce foreign exchange reserves rationally, how does it typically structure its tariff rates?",
    plainQuestion: "這題在問：政府如果想用關稅來「合理配置有限的外匯存底」，對資本財（機器設備）和奢侈品（化妝品）通常怎麼課稅？",
    keywords: [["foreign exchange reserves", "外匯存底"], ["capital goods", "資本財（機器設備）"], ["luxury goods", "奢侈品"]],
    options: [
      "Higher tariffs on capital goods (machinery) and lower tariffs on luxury goods (cosmetics)",
      "Prohibitive tariffs on raw materials combined with zero tariffs on finished luxury products",
      "A uniform zero tariff on all imported consumer products",
      "Lower tariffs on capital goods (machinery/equipment) and higher tariffs on luxury goods (cosmetics)"
    ],
    answer: 3,
    expPlain: "⭐ 簡報紅線重點！外匯存底很寶貴，要花在刀口上：政府會對幫助國家蓋工廠賺錢的「資本財（機器、設備）」課「較低」關稅，對非必要的「奢侈品（化妝品）」課「較高」關稅來減少外匯流失。",
    expTrap: "選項 A 剛好把高低寫反了，讀英文時注意看清楚 `lower` 跟 `higher` 分別配哪個名詞！",
    expEn: "To allocate limited foreign exchange rationally, governments impose lower tariffs on capital goods (e.g., machinery and equipment) and higher tariffs on luxury goods (e.g., cosmetics)."
  },
  {
    id: "q022",
    module: 5,
    pages: "p. 40",
    isHighlighted: true,
    tags: ["MFN Duties", "Preferential Duties"],
    question: "Preferential customs duties are most accurately described as tariffs:",
    plainQuestion: "這題在問：「優惠性關稅（preferential duties）」最準確的定義是什麼？",
    keywords: [["preferential duties", "優惠性關稅"], ["MFN duties", "最惠國關稅"], ["regional trade agreements", "區域貿易協定"]],
    options: [
      "Applied to specific partners under regional/bilateral trade agreements or granted to developing/least-developed countries",
      "Applied equally to all WTO Members under GATT Article I:1",
      "Applied exclusively to countries that are NOT Members of the WTO",
      "Calculated by combining a specific duty with an ad valorem duty"
    ],
    answer: 0,
    expPlain: "⭐ 簡報紅線重點！三種關稅對象要分清：① MFN 關稅給所有 WTO 會員；②「優惠性關稅」比 MFN 更便宜，來自 RTA／雙邊協定，或給開發中／最低開發國家的優惠；③ 非 MFN 也非優惠的稅率給非 WTO 會員。",
    expTrap: "選項 B 是 MFN 關稅；選項 C 是給非 WTO 會員的稅率；選項 D 是混合稅（mixed/compound duty）。",
    expEn: "Preferential duties grant lower-than-MFN rates to specific countries under regional or bilateral trade agreements, or unilaterally to developing and least-developed countries."
  },
  {
    id: "q023",
    module: 5,
    pages: "p. 42, 44",
    isHighlighted: false,
    tags: ["Tariff Escalation", "Tariff Peaks", "Art. XXXVII:1"],
    question: "What does the term 'tariff escalation' refer to, and why does it hurt developing countries?",
    plainQuestion: "這題在問：「關稅升級（tariff escalation）」是什麼意思？為什麼對開發中國家的經濟發展不利？",
    keywords: [["tariff escalation", "關稅升級"], ["primary products", "初級原料產品"], ["processed forms", "加工成品"]],
    options: [
      "Gradually raising tariffs every year to match domestic inflation",
      "Imposing lower tariffs on raw/primary materials and progressively higher tariffs on processed/finished goods, discouraging industrialization in developing countries",
      "Imposing temporary tariffs during a sudden import surge under Article XIX",
      "Charging higher tariffs on luxury services than on basic industrial goods"
    ],
    answer: 1,
    expPlain: "「關稅升級」就是已開發國進口咖啡豆（原料）收 0% 關稅，但進口烘焙好的咖啡粉（加工品）卻收 30% 關稅！這會逼得開發中國家永遠只能賣廉價原料，沒辦法升級做高附加價值的加工業。",
    expTrap: "別照字面以為是「每年調高關稅」（選項 A）；它指的是隨著「加工階段升級」，關稅也跟著越爬越高！",
    expEn: "Tariff escalation occurs when importing countries levy lower duties on raw materials and higher duties on processed products, hindering developing countries from moving up the value chain."
  },
  {
    id: "q024",
    module: 5,
    pages: "p. 45–49",
    isHighlighted: true,
    tags: ["Relative Reciprocity", "Enabling Clause", "Free Riders"],
    question: "Under GATT Article XXXVI:8 and the Enabling Clause (para. 5), what does 'relative reciprocity' mean in tariff negotiations, and what problem does MFN create during product-by-product negotiations?",
    plainQuestion: "這題在問：關稅談判裡的「相對互惠」是什麼意思？另外 MFN 原則在逐項談判時會帶來什麼問題？",
    keywords: [["relative reciprocity", "相對互惠"], ["Enabling Clause", "授權條款"], ["free riders", "搭便車者"]],
    options: [
      "Developing countries must match developed countries' tariff cuts dollar-for-dollar; MFN causes quota rent",
      "Only LDCs receive MFN treatment; MFN eliminates the need for schedules of concessions",
      "Developed countries do not expect full reciprocity inconsistent with developing countries' needs; MFN creates the 'free rider' problem",
      "Developing countries are barred from tariff negotiations; MFN causes tariff escalation"
    ],
    answer: 2,
    expPlain: "⭐ 簡報紅線重點！對開發中國家採「相對互惠（less than full reciprocity）」：大國降稅時，不強求窮國給出超出其發展與財政能力的對等讓步。而 MFN 因為讓所有會員自動同享降稅好處，會讓沒出力的國家「搭便車（free riders）」！",
    expTrap: "選項 A 說的「完全對等」是 `full reciprocity`（已開發國之間才用），不是相對互惠。",
    expEn: "Relative reciprocity means developed Members do not expect concessions inconsistent with developing Members' development, financial, and trade needs. MFN creates a free-rider problem in request-and-offer talks."
  },
  {
    id: "q025",
    module: 5,
    pages: "p. 51",
    isHighlighted: false,
    tags: ["Negotiation Approaches", "Kennedy", "Tokyo"],
    question: "Which tariff negotiation approach reduces HIGH tariffs by a larger percentage than LOW tariffs using a mathematical formula, as adopted in the Tokyo Round?",
    plainQuestion: "這題在問：東京回合採用、讓「高關稅減幅大、低關稅減幅小」的談判方式叫什麼？",
    keywords: [["harmonization formula", "調和式減讓公式"], ["linear reduction", "全面性（線性）減讓"], ["product-by-product", "逐項談判"]],
    options: [
      "Product-by-product (request-and-offer) approach",
      "Linear reduction approach",
      "Harmonization formula approach",
      "Sector elimination approach"
    ],
    answer: 2,
    expPlain: "四種減讓法很好記：逐項談判（一個一個喊價）→ 線性減讓（甘乃迪回合，大家統一砍 50%）→「調和式公式（東京回合，高的砍多、低的砍少，把大家拉齊）」→ 部門零關稅（如電子產品全免）。",
    expTrap: "別跟甘乃迪回合的 `linear reduction`（全部產品統一減相同比例）搞混！",
    expEn: "The harmonization formula approach (used in the Tokyo Round) cuts high tariffs more deeply than low tariffs, narrowing disparities across tariff lines."
  },
  {
    id: "q026",
    module: 5,
    pages: "p. 53, 56–59",
    isHighlighted: true,
    tags: ["Schedule of Concessions", "GATT Art. II:1(b)", "EC—Computer Equipment"],
    question: "If a WTO Member's Schedule binds a tariff at 10% ad valorem, and the Member later switches to a specific duty on that same product, does changing the TYPE of duty automatically violate GATT Article II:1(b)?",
    plainQuestion: "這題在問：如果一國在減讓表承諾 10% 從價稅，後來改成課「從量稅」，單純「改變課稅類型」本身算不算違反 GATT 第 2 條第 1 項 (b)？",
    keywords: [["Schedule of Concessions", "關稅減讓表"], ["GATT Art. II:1(b)", "關稅拘束保護"], ["bound ceiling", "拘束上限"]],
    options: [
      "Yes, any change in the type of customs duty is per se illegal under Article II:1(b)",
      "No, because applied tariffs are completely exempt from WTO disciplines even if they exceed bound rates",
      "Yes, unless the importing Member first obtains a 3/4 waiver from the Ministerial Conference",
      "No, changing the duty type does not violate Article II:1(b) per se, as long as the actual duty collected does not exceed the bound tariff ceiling"
    ],
    answer: 3,
    expPlain: "⭐ 簡報 p. 57 藍字筆記重點！改變課稅方式（從價改從量）本身「不當然違法」，WTO 真正在乎的是：換算之後實際收取的稅額「有沒有超過減讓表承諾的上限」！一旦超過就違反 Art. II:1(b)。",
    expTrap: "選項 B 錯在後半段：實際適用稅率若「低於」拘束稅率可以隨時調回上限內，但絕不能「超過」拘束稅率！",
    expEn: "Changing the type of customs duty does not in itself violate GATT Article II:1(b); a violation occurs only if the actual duty levied exceeds the bound rate in the Member's Schedule."
  },
  {
    id: "q027",
    module: 5,
    pages: "p. 56, 60–63",
    isHighlighted: false,
    tags: ["GATT Art. XXVIII", "EC—Computer Equipment"],
    question: "Under GATT Article XXVIII, when a Member wishes to modify or withdraw a tariff concession, with whom must it NEGOTIATE AND REACH AGREEMENT, and with whom must it CONSULT?",
    plainQuestion: "這題在問：依 GATT 第 28 條想修改或撤回關稅減讓時，必須跟哪些國家「談判協議」，又必須跟哪些國家「諮商」？",
    keywords: [["Initial Negotiation Rights (INR)", "初始談判權"], ["principal supplying interest", "主要供應利益"], ["substantial interest", "實質利益"]],
    options: [
      "Negotiate with Members holding Initial Negotiation Rights (INR) and principal supplying interest; consult with Members having a substantial interest",
      "Negotiate with all 160+ WTO Members; consult only with the WTO Secretariat",
      "Negotiate only with developing countries; consult with non-WTO members",
      "No negotiation is needed; a Member may unilaterally raise bound tariffs after 60 days' notice"
    ],
    answer: 0,
    expPlain: "改價目表不能說改就改！關係最深的兩類人——「初始談判權國（當初跟你談出這個稅率的國家）」和「主要供應利益國」——必須跟他們『談判並給補償』；次一級的「實質利益國」則必須跟他們『諮商』。若談判破局仍可改，但對方也能報復撤回相當減讓。",
    expTrap: "注意區分「談判（negotiation）」對象（INR＋主要供應利益）與「諮商（consultation）」對象（實質利益）。",
    expEn: "Under GATT Article XXVIII:1, the applicant Member must negotiate and agree with INR holders and principal supplying interest Members, and consult with Members having a substantial interest."
  },

  // ==================== MODULE 6 (p. 64–99) ⭐ ====================
  {
    id: "q028",
    module: 6,
    pages: "p. 65–66",
    isHighlighted: true,
    tags: ["HS System", "WCO", "Customs Classification"],
    question: "Which statement regarding customs classification and the Harmonized System (HS) is CORRECT?",
    plainQuestion: "這題在問：關於「關稅分類」與「HS 國際貨品分類系統」，下列哪項敘述正確？",
    keywords: [["customs classification", "關稅分類"], ["Harmonized System (HS)", "國際商品統一分類制度"], ["World Customs Organization (WCO)", "世界關稅組織"]],
    options: [
      "GATT legally requires every WTO Member to adopt the HS System developed by the WTO Secretariat",
      "GATT does not mandate a specific classification system, but once adopted it must be applied on an MFN basis; the HS System is developed by the WCO",
      "The HS System applies exclusively to agricultural commodities and has 10 chapters",
      "Members may classify identical products from different WTO Members under different tariff headings"
    ],
    answer: 1,
    expPlain: "⭐ 簡報紅線重點！GATT 條文其實沒有硬規定一定要用哪套分類法，只要求選定後必須「依 MFN 原則平等適用」；而大家通用的 HS 系統（21 類 99 章）是由「世界關稅組織（WCO）」制訂，不是 WTO 訂的！",
    expTrap: "選項 A 有兩個坑：① GATT 沒強制規定用 HS；② HS 是 WCO（世界關稅組織）訂的，不是 WTO 秘書處。",
    expEn: "GATT does not mandate a particular classification system, though any system used must follow MFN. The HS (21 sections, 99 chapters) is established by the World Customs Organization (WCO)."
  },
  {
    id: "q029",
    module: 6,
    pages: "p. 71–79",
    isHighlighted: false,
    tags: ["Customs Valuation", "CVA Art. 1–7", "Art. 4"],
    question: "Under the WTO Customs Valuation Agreement (CVA), what is the primary basis for customs valuation, and which two alternative methods may be REVERSED in order at the request of the importer?",
    plainQuestion: "這題在問：海關估價的第一順位是什麼？若要走替代方法，進口商可以要求把哪兩個條文的順序對調？",
    keywords: [["transaction value", "交易價值"], ["deductive value (Art. 5)", "減除價值法"], ["computed value (Art. 6)", "計算價值法"]],
    options: [
      "Domestic selling price; the importer may reverse Article 2 and Article 3",
      "Transaction value (Art. 1); the importer may reverse the order of Article 5 (deductive) and Article 6 (computed) under Article 4",
      "Minimum customs value; the importer may reverse Article 1 and Article 7",
      "Export-country domestic price; the importer may choose any method freely"
    ],
    answer: 1,
    expPlain: "海關估價永遠先看「交易價值（Art. 1，實際付了或該付多少錢）」；不行才照順序用 Art. 2（相同貨）→ Art. 3（類似貨）→ Art. 5（減除法）→ Art. 6（計算法）→ Art. 7（最後合理法）。唯一能讓進口商要求對調的，就是 Art. 4 規定的「Art. 5 跟 Art. 6」！",
    expTrap: "只有 Art. 5（減除價值）跟 Art. 6（計算價值）可以由進口商申請反轉順序，Art. 2 跟 Art. 3 不能反轉！",
    expEn: "Transaction value (Art. 1) is the primary valuation method. Under Article 4, if Articles 1–3 cannot apply, Article 5 precedes Article 6 unless the importer requests reversing their order."
  },
  {
    id: "q030",
    module: 6,
    pages: "p. 80–81",
    isHighlighted: false,
    tags: ["CVA Art. 7.2", "Prohibited Valuation"],
    question: "Under Article 7.2 of the Customs Valuation Agreement, customs value shall NEVER be determined on the basis of which of the following?",
    plainQuestion: "這題在問：依關稅估價協定第 7.2 條，海關估價「絕對禁止」採用下列哪一種方法？",
    keywords: [["higher of two alternative values", "兩法中取較高價值"], ["minimum customs values", "最低關稅價值"], ["arbitrary or fictitious values", "恣意或憑空價值"]],
    options: [
      "The price actually paid or payable for the imported goods adjusted under Article 8",
      "The transaction value of identical goods exported at about the same time",
      "A computed value based on materials, fabrication, and usual profit under Article 6",
      "A system providing for the acceptance of the higher of two alternative values, or minimum/arbitrary customs values"
    ],
    answer: 3,
    expPlain: "為了防止海關故意把貨價估超高來多收稅，Art. 7.2 列出七大禁區：不能用進口國國產貨價、不能「兩種估價挑高的那個」、不能用出口國內銷價、不能用銷往第三國價、不能設「最低關稅價值」、不能憑空亂喊價！",
    expTrap: "選項 A、B、C 分別是合法的 Art. 1、Art. 2、Art. 6 估價方法。",
    expEn: "CVA Article 7.2 prohibits using domestic goods' selling prices, the higher of two alternative values, export-country domestic prices, third-country export prices, minimum customs values, or arbitrary/fictitious values."
  },
  {
    id: "q031",
    module: 6,
    pages: "p. 71, 82–83",
    isHighlighted: false,
    tags: ["CVA Art. 8.1", "Buying Commissions"],
    question: "Under Article 8.1 of the Customs Valuation Agreement, which of the following costs is expressly EXCLUDED from mandatory addition to the transaction value?",
    plainQuestion: "這題在問：依海關估價協定第 8.1 條調整交易價值時，下列哪一項費用明確「例外不必」加計進去？",
    keywords: [["buying commissions", "買方佣金"], ["royalties and licence fees", "權利金與執照費"], ["packing costs", "包裝費"]],
    options: [
      "Packing costs (for labor or materials)",
      "Royalties and license fees related to the imported goods",
      "Buying commissions paid by the buyer to its own purchasing agent",
      "Proceeds of any subsequent resale that accrue to the seller"
    ],
    answer: 2,
    expPlain: "Art. 8.1 規定要把賣方相關的佣金、仲介費、容器包裝費、權利金、轉售回饋都加回貨價裡算稅，但特別把「買方佣金（buying commissions）」除外——因為那是買方自己花錢請代購幫手，不算付給賣方的貨款！",
    expTrap: "看到 `commissions` 別急著排除！賣方佣金要加計，只有「買方佣金（buying commissions）」才是例外排除！",
    expEn: "Under CVA Article 8.1(a), commissions and brokerage must be added to the price actually paid or payable, EXCEPT buying commissions."
  },
  {
    id: "q032",
    module: 6,
    pages: "p. 84–93",
    isHighlighted: true,
    tags: ["Rules of Origin", "Value Added", "Substantial Transformation"],
    question: "Under the WTO Agreement on Rules of Origin, once the harmonization work programme is completed (Art. 3(b)), how is a product's country of origin determined when MORE THAN ONE country is involved in its production?",
    plainQuestion: "這題在問：如果一個產品經過好幾個國家共同製造，在原產地規則調和後（Art. 3(b)），要認定哪一國是它的原產地？",
    keywords: [["wholly obtained", "完全獲得"], ["last substantial transformation", "最後實質轉變"], ["Rules of Origin", "原產地規則"]],
    options: [
      "The country where the last substantial transformation was carried out",
      "The country where the raw materials were originally mined, regardless of processing",
      "The country where the product is ultimately consumed",
      "The country with the lowest MFN tariff rate"
    ],
    answer: 0,
    expPlain: "⭐ 簡報重點！單一國家從頭做到尾叫「完全獲得（wholly obtained）」；如果跨多國加工，就看哪一個國家讓這個產品發生「最後一次實質轉變（last substantial transformation）」（實務上常用『價值增加原則』通常 50% 或『關稅分類變更原則』來判斷）。",
    expTrap: "「完全獲得（wholly obtained）」只適用全部都在單一國家產出的東西（如水果、礦石），多國製造看的是「最後實質轉變」。",
    expEn: "Under Article 3(b) of the Agreement on Rules of Origin, origin is the country where the good is wholly obtained, or—if multiple countries are involved—where the last substantial transformation occurred."
  },
  {
    id: "q033",
    module: 6,
    pages: "p. 94–99",
    isHighlighted: false,
    tags: ["Other Duties or Charges", "GATT Art. VIII:1(a)"],
    question: "Under GATT Articles II:2(c) and VIII:1(a), customs fees and charges imposed in connection with importation or exportation are lawful ONLY if they:",
    plainQuestion: "這題在問：海關在進出口時額外收取的「報關手續費或其他規費」，要符合什麼條件才合法？",
    keywords: [["cost of services rendered", "所提供服務之成本"], ["fiscal purposes", "財政歲收目的"], ["indirect protection", "間接保護"]],
    options: [
      "Are limited in amount to the approximate cost of services rendered and do not represent indirect protection or fiscal taxation",
      "Are calculated as a fixed percentage of the imported product's value to maximize government revenue",
      "Apply only to products imported from non-preferential trading partners",
      "Are approved unilaterally by the importing country's finance ministry"
    ],
    answer: 0,
    expPlain: "手續費就是「工本費」概念！依 Art. II:2(c) 與 Art. VIII:1(a)，收費金額只能反映海關實際提供服務的「大約成本（approximate cost of services rendered）」，絕不能藉機當成變相關稅來保護國內產業或賺財政稅收。",
    expTrap: "選項 B 說「按貨價比例抽成增加歲收」正是經典違法做法，因為貨品越貴不代表海關蓋章的工本費越高！",
    expEn: "Under GATT Articles II:2(c) and VIII:1(a), import/export fees must be limited to the approximate cost of services rendered and must not constitute indirect protection or fiscal taxation."
  },

  // ==================== MODULE 7 (p. 100–123) ⭐ ====================
  {
    id: "q034",
    module: 7,
    pages: "p. 105",
    isHighlighted: true,
    tags: ["Tariffs vs. QRs", "Quota Rent"],
    question: "Why does the WTO system strongly prefer TARIFFS over QUANTITATIVE RESTRICTIONS (quotas)?",
    plainQuestion: "這題在問：為什麼 WTO 寧願各國收「關稅」，也要原則禁止「數量限制（配額）」？",
    keywords: [["quota rent", "配額租"], ["transparency", "透明性"], ["quantitative restrictions", "數量限制"]],
    options: [
      "Because quotas generate more tax revenue for the importing government than tariffs",
      "Because tariffs are easier to hide from trading partners during WTO reviews",
      "Because tariffs are more transparent, avoid 'quota rent' going to importers, reduce administrative corruption, and better preserve competition",
      "Because quotas can never be applied to agricultural products"
    ],
    answer: 2,
    expPlain: "⭐ 簡報 p. 105 螢光筆大重點！收關稅有四大好處：① 透明好算成本；② 稅收進國庫，避免「配額租（quota rent）」讓搶到配額的進口商獨占大漲價；③ 避免官員發配額時的貪腐與黑箱關說；④ 較不扭曲自由競爭！",
    expTrap: "選項 A 剛好相反！關稅的錢歸『政府』，配額造成的超額利潤（配額租）是歸『進口商』。",
    expEn: "Tariffs are preferred over QRs because they are transparent, channel revenue to the government instead of creating importer quota rents, avoid administrative corruption, and better preserve competition."
  },
  {
    id: "q035",
    module: 7,
    pages: "p. 106–108",
    isHighlighted: false,
    tags: ["GATT Art. XI:1", "Japan—Semi-Conductors", "EEC—Oilseeds I"],
    question: "Regarding the general prohibition of quantitative restrictions under GATT Article XI:1, which statement is TRUE?",
    plainQuestion: "這題在問：關於 GATT 第 11 條第 1 項「原則禁止數量限制」的適用範圍，下列哪項正確？",
    keywords: [["GATT Art. XI:1", "數量限制一般禁止"], ["legally binding", "法律拘束力"], ["export restrictions", "出口限制"]],
    options: [
      "Article XI:1 prohibits only IMPORT quotas and does not apply to export restrictions",
      "Article XI:1 applies only to formally enacted statutes that are legally mandatory",
      "A complaining Member must prove an actual drop in import volume to establish a violation of Article XI:1",
      "Article XI:1 covers both import and export restrictions, even if not legally binding, and requires no proof of actual trade damage"
    ],
    answer: 3,
    expPlain: "Art. XI:1 的網撒得非常廣：① 進口跟出口限制都管；② 就算政府只用「行政指導」沒有法律強制力，只要實質擋了數量一樣違法（Japan—Semi-Conductors）；③ 不必等貿易量真的掉下來才算違法，因為它保護的是「貿易機會」（EEC—Oilseeds I）！",
    expTrap: "選項 A（漏掉出口）、B（漏掉非強制性指導）、C（誤以為要證明實際損害）全都是經典考題陷阱。",
    expEn: "GATT Article XI:1 prohibits both import and export QRs, covers non-mandatory measures (Japan—Semi-Conductors), and protects competitive opportunities without requiring proof of actual trade injury (EEC—Oilseeds I)."
  },
  {
    id: "q036",
    module: 7,
    pages: "p. 109–110",
    isHighlighted: true,
    tags: ["GATT Art. XI:2", "Critical Shortages"],
    question: "Which of the following is an express EXCEPTION to the prohibition of quantitative restrictions under GATT Article XI:2?",
    plainQuestion: "這題在問：下列哪一項是 GATT 第 11 條第 2 項明文允許的「數量限制例外」？",
    keywords: [["critical shortages", "嚴重短缺"], ["foodstuffs", "糧食"], ["export prohibitions", "暫時出口禁止"]],
    options: [
      "Permanent import bans to protect domestic high-tech infant industries",
      "Export prohibitions or restrictions temporarily applied to prevent or relieve critical shortages of foodstuffs or other essential products",
      "Voluntary export restraints negotiated bilaterally to protect domestic steel producers",
      "Non-automatic import licensing used to balance a country's bilateral trade deficit"
    ],
    answer: 1,
    expPlain: "⭐ 簡報 p. 109 螢光筆重點！Art. XI:2 有三個特定例外：①「糧食」或其他重要產品「嚴重短缺」時，可暫時禁止或限制出口；② 商品分類、分級、行銷標準所必要；③「農漁產品」過剩時配合國內減產的進口限制。",
    expTrap: "注意 Art. XI:2(a) 是針對糧食嚴重短缺的「出口」暫時限制（怕國內鬧飢荒），不是進口限制！",
    expEn: "GATT Article XI:2(a) expressly allows temporary export prohibitions or restrictions to prevent or relieve critical shortages of foodstuffs or other essential products."
  },
  {
    id: "q037",
    module: 7,
    pages: "p. 111",
    isHighlighted: true,
    tags: ["Tariff Quota", "VER", "Safeguards Art. 11.1(b)"],
    question: "How are TARIFF QUOTAS (TRQs) and VOLUNTARY EXPORT RESTRAINTS (VERs) treated under WTO law?",
    plainQuestion: "這題在問：「關稅配額（Tariff Quota）」和「自願出口設限（VER）」在 WTO 法下各自怎麼被定性與對待？",
    keywords: [["tariff quota", "關稅配額"], ["voluntary export restraint (VER)", "自願性出口設限"], ["non-QR", "非數量限制"]],
    options: [
      "Both tariff quotas and VERs are illegal quantitative restrictions under GATT Article XI:1",
      "Neither tariff quotas nor VERs are subject to any WTO rules",
      "Tariff quotas are prohibited, while VERs are encouraged as peaceful bilateral solutions",
      "A tariff quota is NOT a quantitative restriction (imports above the quota simply pay a higher tariff), whereas VERs are prohibited by Article 11.1(b) of the Safeguards Agreement"
    ],
    answer: 3,
    expPlain: "⭐ 簡報 p. 111 整頁畫滿螢光筆跟紅線！關稅配額（Tariff Quota）只是「配額內低關稅、超過配額付較高關稅」，並沒有禁止你進口，所以性質上「不是數量限制」；至於自願出口設限（VER）則是 WTO 防衛協定 Art. 11.1(b) 明文禁止的！",
    expTrap: "看到 `Tariff Quota` 裡有 `Quota` 兩個字就以為它是數量限制，這幾乎是每屆國貿法必考的文字陷阱！",
    expEn: "A tariff quota is NOT a quantitative restriction because imports beyond the threshold are still allowed at a higher tariff rate. Conversely, VERs are expressly prohibited under Safeguards Agreement Article 11.1(b)."
  },
  {
    id: "q038",
    module: 7,
    pages: "p. 112–117",
    isHighlighted: true,
    tags: ["GATT Art. XIII", "Global Quota", "EEC—Apples I"],
    question: "Under GATT Article XIII, how must lawful quotas or tariff quotas be administered and allocated?",
    plainQuestion: "這題在問：依 GATT 第 13 條，合法的配額（含關稅配額）在管理和分配時必須遵守什麼原則？",
    keywords: [["non-discrimination", "不歧視原則"], ["global quota", "全球配額"], ["previous representative period", "先前代表期間"]],
    options: [
      "Restrictions must be applied non-discriminatorily to all third countries, aiming for trade shares reflecting a previous representative period if no agreement is reached",
      "Members may freely allocate country quotas to political allies without consulting other suppliers",
      "Article XIII applies only to absolute bans and does not apply to tariff quotas",
      "Global quotas must always be auctioned to the highest bidder even if the auction fee exceeds bound tariffs"
    ],
    answer: 0,
    expPlain: "⭐ 簡報重點！Art. XIII 同時管數量限制、關稅配額與出口限制（Art. XIII:5）。原則是「不歧視（所有第三國都要同受限制）」；分配國家配額時先跟實質利益國協議，談不成就要照「先前代表期間」的歷史市占比例分配，讓貿易分布盡量接近沒有設限時的樣子！",
    expTrap: "選項 D 錯在拍賣配額可能變相加稅而踩到「關稅拘束」紅線，所以全球配額實務常改用「先到先配」或「抽籤」等無償分配。",
    expEn: "GATT Article XIII requires non-discriminatory administration of QRs and tariff quotas; where country shares cannot be agreed upon, they must reflect proportions during a previous representative period."
  },
  {
    id: "q039",
    module: 7,
    pages: "p. 119–123",
    isHighlighted: false,
    tags: ["Import Licensing Agreement", "Automatic Licensing"],
    question: "Under the WTO Agreement on Import Licensing Procedures, what defines AUTOMATIC import licensing and what is its maximum approval timeframe?",
    plainQuestion: "這題在問：輸入許可協定中，「自動輸入許可」的定義是什麼？最長幾天內一定要核准？",
    keywords: [["automatic import licensing", "自動輸入許可"], ["10 working days", "10個工作日"], ["minor errors", "微小錯誤"]],
    options: [
      "Approval is granted selectively based on economic needs, within 30 calendar days",
      "Approval of complete applications is granted in ALL cases, immediately on receipt or within a maximum of 10 working days",
      "Approval is granted only for agricultural products, within 60 days",
      "Applications may be refused for any minor clerical error or tiny weight variance during shipment"
    ],
    answer: 1,
    expPlain: "「自動輸入許可」通常只是政府用來統計進口量，所以合規申請「一律核准（in all cases）」，而且最慢要在「10 個工作日」內發照，否則就會被視為具有限制貿易效果！",
    expTrap: "選項 D 違反 Art. 1.7（不可因不影響基本資料的微小文件錯誤拒發）與 Art. 1.8（不可因運送中正常的微小數量／重量差異拒絕進口）。",
    expEn: "Automatic import licensing grants approval in all cases; to avoid trade-restricting effects, complete applications must be approved immediately or within a maximum of 10 working days."
  },

  // ==================== MODULE 8 (p. 124–144) ⭐ ====================
  {
    id: "q040",
    module: 8,
    pages: "p. 126–129",
    isHighlighted: true,
    tags: ["National Treatment", "Ad Article III", "EC—Asbestos"],
    question: "A country enforces a public-health ban on asbestos products at the border (point of importation), while the exact same ban applies to domestic asbestos products—even though the country produces NO asbestos domestically. Under Ad Article III and EC—Asbestos, which GATT Article governs this measure?",
    plainQuestion: "這題在問：某國因為健康考量在海關口岸攔截禁止石綿進口，同時國內也全面禁止石綿（即使國內根本沒生產石綿）。這應該適用第 3 條（境內）還是第 11 條（邊境）？",
    keywords: [["Ad Article III", "第3條補充註釋"], ["border vs. internal measure", "邊境措施 vs 境內措施"], ["EC—Asbestos", "歐盟石綿案"]],
    options: [
      "GATT Article XI (border quantitative restriction), because it is enforced at the border and there is no domestic production",
      "GATT Article II, because any border enforcement is treated as a customs duty",
      "GATT Article III (internal measure), because the rule applies to both imported and domestic products even if collected/enforced at importation",
      "Neither Article III nor Article XI applies when domestic production is zero"
    ],
    answer: 2,
    expPlain: "⭐ 簡報重點！只要規則「對國內外同類產品都一體適用」，就算海關在港口順便幫你攔截或收稅（Ad Article III），它本質上還是「境內措施（Art. III）」！歐盟石綿案更明確說：就算國內剛好沒人在做石綿，依然適用 Art. III！",
    expTrap: "很多小白看到「在海關禁止進口」就直接選 Art. XI，記住要看「國內是不是也一樣被管」——國內外一起管就是 Art. III！",
    expEn: "Under Ad Article III and EC—Asbestos, an internal regulation applying to both imported and like domestic products remains governed by Article III even if enforced at importation and even if no domestic production exists."
  },
  {
    id: "q041",
    module: 8,
    pages: "p. 126, 135–136",
    isHighlighted: true,
    tags: ["Internal Taxation", "Scope of Art. III:2"],
    question: "Which of the following is NOT considered an 'internal tax or other internal charge' on products under GATT Article III:2?",
    plainQuestion: "這題在問：下列哪一項「不屬於」GATT 第 3 條第 2 項規範的針對貨品課徵之「內地稅」？",
    keywords: [["internal tax", "內地稅"], ["value added tax (VAT)", "增值稅"], ["excise tax", "貨物稅"], ["income tax", "所得稅"]],
    options: [
      "Value-added taxes (VAT) and sales taxes levied on goods",
      "Excise taxes levied on alcoholic beverages",
      "Income taxes, customs duties, and penalties for violating domestic regulations",
      "Tax collection and administration measures affecting imported products (Argentina—Hides and Leather)"
    ],
    answer: 2,
    expPlain: "內地稅必須滿足兩個條件：① 針對「貨品（products）」課稅（直接針對貨品或間接針對製造過程）；② 在「境內」課稅。所以「所得稅」（針對人／公司所得，非貨品）、「關稅」（邊境稅）與「罰則」（US—Tobacco）通通不是內地稅！",
    expTrap: "注意選項 D 是對的——稅捐稽徵與管理措施（Argentina—Hides and Leather）也受 Art. III:2 管轄喔！",
    expEn: "GATT Article III:2 covers internal taxes directly or indirectly on products (VAT, sales, excise taxes, and tax administration). Income taxes, customs duties, penalties, and contract security deposits are excluded."
  },
  {
    id: "q042",
    module: 8,
    pages: "p. 137–138",
    isHighlighted: true,
    tags: ["Art. III:2 First Sentence", "Like Products", "Japan—Alcoholic Beverages II"],
    question: "In Japan—Alcoholic Beverages II, how did the Appellate Body treat the 'aims and effects' test when determining whether two products are 'like products' under GATT Article III:2, first sentence?",
    plainQuestion: "這題在問：在日本酒稅案中，上訴機構對於判斷 Art. III:2 第一句「同類產品」時要不要納入「目的與效果審查（aims-and-effects test）」，採取什麼立場？",
    keywords: [["aims and effects test", "目的與效果審查"], ["like products", "同類產品"], ["Japan—Alcoholic Beverages II", "日本酒稅案"]],
    options: [
      "It adopted the aims-and-effects test as the single decisive criterion",
      "It held that products made by small domestic firms can never be 'like' those made by multinationals",
      "It ruled that tariff bindings alone determine whether two products are like",
      "It REJECTED the aims-and-effects test because it lacks textual basis, subjective intent is hard to ascertain, and it would overlap with Article XX"
    ],
    answer: 3,
    expPlain: "⭐ 必考判例！日本酒稅案把「目的與效果審查」直接打槍——理由有三：條文沒寫、立法者心裡想什麼很難猜、而且把政策目的塞進 Art. III 會跟 Art. XX 一般例外重複。判斷第一句同類產品要採「狹義、個案判斷」（看產品特性、最終用途、消費者喜好、稅則分類）！",
    expTrap: "選項 C、B 也都是簡報明確否定的錯誤標準：『關稅拘束』跟『中小企業／跨國企業』都不拿來判斷同類產品。",
    expEn: "In Japan—Alcoholic Beverages II, the Appellate Body rejected the aims-and-effects test under Article III:2 first sentence, relying instead on narrow, case-by-case Border Tax Adjustments criteria."
  },
  {
    id: "q043",
    module: 8,
    pages: "p. 139",
    isHighlighted: false,
    tags: ["Art. III:2 First Sentence", "In Excess Of", "De Minimis"],
    question: "Under GATT Article III:2, FIRST sentence, if an imported 'like product' is taxed even 0.5% higher than a domestic like product—and even if import volume still rises—is there a violation?",
    plainQuestion: "這題在問：在 Art. III:2 第一句（同類產品）下，如果進口貨只比國產貨多課 0.5% 的微小稅差，而且進口量還照樣成長，這樣還算違法嗎？",
    keywords: [["in excess of", "超額課稅"], ["de minimis test", "微量損害標準"], ["trade effect test", "貿易效果標準"]],
    options: [
      "Yes, because Article III:2 first sentence applies NEITHER a trade effect test NOR a de minimis test—even the slightest excess violates it",
      "No, because rising import volume proves there is no adverse trade effect",
      "No, because a 0.5% difference is excused under the de minimis threshold",
      "Yes, ONLY if the complainant proves the legislature subjectively intended protectionism"
    ],
    answer: 0,
    expPlain: "Art. III:2 第一句超級嚴格，對超額課稅是「零容忍」！不看貿易量有沒有掉（不採貿易效果標準）、也不管稅差多小或多短暫（不採微量標準 de minimis），只要多收一毛錢就立刻構成違法！",
    expTrap: "記住對比：第一句「零容忍（無 de minimis）」；第二句（競爭可替代產品）才要求稅差須「大於微量（more than de minimis）」！",
    expEn: "Article III:2 first sentence is strictly enforced: there is no trade effects test and no de minimis exception—even the smallest or temporary tax excess on imported like products violates it."
  },
  {
    id: "q044",
    module: 8,
    pages: "p. 140–144",
    isHighlighted: false,
    tags: ["Art. III:2 Second Sentence", "DCS", "Afford Protection"],
    question: "Which set of three elements must be proven to establish a violation of GATT Article III:2, SECOND sentence (read with Ad Article III)?",
    plainQuestion: "這題在問：要告一個國家違反 Art. III:2「第二句」（直接競爭或可替代產品），必須同時證明哪三個要件？",
    keywords: [["directly competitive or substitutable (DCS)", "直接競爭或可替代"], ["not similarly taxed", "未課徵相同或類似稅負"], ["so as to afford protection", "提供國內產業保護"]],
    options: [
      "Like products + any tiny tax excess + subjective legislative intent",
      "Directly competitive or substitutable (DCS) products + not similarly taxed (more than de minimis) + applied so as to afford protection to domestic production (judged objectively)",
      "Identical tariff headings + drop in import volume + injury to foreign exporters",
      "Bound tariff products only + tax difference over 20% + lack of scientific evidence"
    ],
    answer: 1,
    expPlain: "第二句三步走：① 兩產品處於「直接競爭或可替代（DCS）」關係（比第一句寬，含潛在需求）；②「未類似課稅」（差距須『大於微量』）；③「提供國內產業保護」——而且是看稅制『設計、架構與適用結果』客觀判斷，不是去猜立法者動機！",
    expTrap: "選項 A 是把第一句要件跟錯誤的主觀意圖混在一起了。",
    expEn: "Article III:2 second sentence requires: (1) directly competitive or substitutable products, (2) not similarly taxed (more than de minimis difference), and (3) applied so as to afford protection (assessed objectively via design, architecture, and structure)."
  },
  {
    id: "q045",
    module: 8,
    pages: "p. 143–144",
    isHighlighted: false,
    tags: ["Not Similarly Taxed", "Objective Assessment"],
    question: "A country imposes a very high excise tax on high-alcohol spirits claiming it wants to curb heavy drinking, but in reality almost all high-alcohol spirits are imported while domestic liquor falls in the low-tax bracket. How does WTO jurisprudence assess 'so as to afford protection'?",
    plainQuestion: "這題在問：某國對高濃度酒課重稅，口頭說是要勸導少喝酒，但實際上高濃度酒幾乎都是進口的、低稅的都是國產酒。WTO 會怎麼認定它有沒有「保護國內產業」？",
    keywords: [["design, architecture, and structure", "設計、架構與適用結果"], ["subjective intent", "主觀意圖"], ["afford protection", "提供保護"]],
    options: [
      "It defers completely to the legislature's stated public-health motive",
      "It objectively examines the design, architecture, and revealing structure of the tax measure rather than subjective legislative intent",
      "It allows the Member to offset the high tax on spirits by pointing to low taxes on imported beer",
      "It automatically exempts the tax whenever alcohol is involved"
    ],
    answer: 1,
    expPlain: "這正是簡報 p. 144 的真實案例！不管政府嘴上說得多好聽（減少烈酒消費），WTO 不猜主觀意圖，而是直接看這個稅制的「設計、架構與實際適用結果」——如果稅率級距剛好精準把進口酒切在高稅區、國產酒留在低稅區，就客觀認定構成保護國內產業！",
    expTrap: "選項 C 犯了「抵銷大忌」：WTO 不允許用別項產品的優惠稅率來抵銷這項產品的歧視課稅。",
    expEn: "Whether a tax is applied 'so as to afford protection' is determined objectively from the measure's design, architecture, and structure—not legislators' subjective statements—and cannot be offset by favorable tax treatment on other products."
  },

  // ==================== MODULE 9 (p. 145–153) ====================
  {
    id: "q046",
    module: 9,
    pages: "p. 146–147",
    isHighlighted: false,
    tags: ["GATT Art. III:4", "Requirements", "Private Action"],
    question: "Under GATT Article III:4, can 'requirements' affecting the internal sale or distribution of products ever cover PRIVATE actions?",
    plainQuestion: "這題在問：GATT 第 3 條第 4 項規範的「要求（requirements）」，有沒有可能涵蓋到「私人的行為」？",
    keywords: [["laws, regulations and requirements", "法律、規則與要求"], ["private action", "私人行為"], ["nexus", "緊密關連"]],
    options: [
      "No, GATT Article III:4 strictly covers only formal statutes passed by a national parliament",
      "No, Article III:4 applies only to substantive laws and excludes procedural enforcement rules",
      "Yes, all purely private consumer boycotts automatically violate Article III:4",
      "Yes, if the private action has a close nexus with governmental action (e.g., government-induced commitments)"
    ],
    answer: 3,
    expPlain: "Art. III:4 涵蓋面很廣：不只包含一般性法律規章、個案要求、實體與程序規則，連「私人行為」只要跟政府行為之間有「緊密關連（nexus）」（例如政府提供誘因促使廠商簽下只買國貨的承諾），一樣落入 Art. III:4！",
    expTrap: "選項 C 過頭了（純粹民間自發抵制跟政府無關，不算）；選項 B 錯在 Art. III:4 也包含程序規範（例如專利侵權執行程序）。",
    expEn: "Article III:4 covers general laws, specific requirements, substantive and procedural rules, and even private actions where there is a sufficient nexus with governmental action."
  },
  {
    id: "q047",
    module: 9,
    pages: "p. 149",
    isHighlighted: false,
    tags: ["Art. III:4 Like Products", "Scope Comparison"],
    question: "How does the scope of 'like products' under GATT Article III:4 compare to 'like products' under Article III:2, first sentence?",
    plainQuestion: "這題在問：Art. III:4（內地規則）的「同類產品」範圍，跟 Art. III:2 第一句（內地稅）比起來，哪一個比較寬？",
    keywords: [["narrower", "較窄"], ["broader", "較寬"], ["competitive relationship", "競爭關係"]],
    options: [
      "Article III:4 'like products' is narrower than Article III:2 first sentence",
      "Both provisions have the exact same narrow scope",
      "Article III:4 'like products' is BROADER than Article III:2 first sentence, roughly matching the combined scope of like and DCS products under Article III:2",
      "Article III:4 applies only to products sharing the exact same 8-digit HS tariff code"
    ],
    answer: 2,
    expPlain: "超好記邏輯：Art. III:2（內地稅）拆成兩句（第一句窄＋第二句寬），但 Art. III:4（內地規則）『只有一句』！為了避免保護主義漏網，Art. III:4 的「同類產品」必須畫得比較寬，大約等於 Art. III:2 第一句＋第二句加起來的範圍！",
    expTrap: "別以為名字都叫 `like products` 範圍就一樣——這個「手風琴理論（accordion）」寬窄比較是期末考常勝軍！",
    expEn: "The scope of 'like products' in Article III:4 is broader than in Article III:2 first sentence, roughly encompassing the combined competitive relationship of Article III:2 first and second sentences."
  },
  {
    id: "q048",
    module: 9,
    pages: "p. 150–151",
    isHighlighted: false,
    tags: ["EC—Asbestos", "US—Tuna", "PPM"],
    question: "When determining 'like products' under GATT Article III:4, how did WTO panels/AB treat (1) health risks (EC—Asbestos) and (2) non-product-related production methods/PPMs (US—Tuna)?",
    plainQuestion: "這題在問：判斷 Art. III:4 同類產品時，① 產品本身的健康風險（石綿案）跟 ② 製造／捕捉方法 PPM（鮪魚海豚案）各怎麼處理？",
    keywords: [["health risks", "健康風險"], ["physical characteristics", "物理特性"], ["PPM", "製程或製造方法"]],
    options: [
      "Health risks can be considered under physical characteristics and consumer habits (EC—Asbestos), whereas PPMs unrelated to product properties are generally irrelevant (US—Tuna)",
      "Neither health risks nor PPMs may ever be considered",
      "PPMs are the decisive factor, while health risks are excluded until Article XX",
      "Both health risks and PPMs automatically make imported products 'unlike' domestic products"
    ],
    answer: 0,
    expPlain: "分清楚兩案差異：石綿的「致癌毒性」就在石綿纖維的『物理特性』裡，且理性消費者知道會致癌就不會買，所以納入 Art. III:4 考量（認定非同類產品）；但抓鮪魚有沒有誤殺海豚（PPM）沒有改變鮪魚肉本身的特性，所以不影響同類產品認定！",
    expTrap: "別把 PPM 說成可以直接排除同類產品（選項 C、D）——在 GATT Art. III 下，未改變產品本身特性的 PPM 原則上無關。",
    expEn: "In EC—Asbestos, health risks were relevant to physical properties and consumer tastes under Article III:4, whereas non-product-related PPMs (such as dolphin-safe fishing in US—Tuna) do not render products unlike."
  },
  {
    id: "q049",
    module: 9,
    pages: "p. 152–153",
    isHighlighted: false,
    tags: ["Treatment No Less Favourable", "De Facto", "No Offsetting"],
    question: "Which statement accurately describes 'treatment no less favourable' under GATT Article III:4?",
    plainQuestion: "這題在問：關於 Art. III:4 的「不低於國內產品之待遇」，下列哪一個說法才是正確的？",
    keywords: [["effective equality of competitive opportunity", "有效的公平競爭機會"], ["formally identical", "形式上相同"], ["offsetting", "抵銷"]],
    options: [
      "Formally identical rules can still violate Article III:4 if they de facto worsen competitive opportunities for imports, and less favorable treatment cannot be offset by advantages elsewhere",
      "Any formal difference in treatment automatically violates Article III:4, even if imported goods are treated better",
      "Formally identical regulations applied to domestic and imported goods can NEVER violate Article III:4",
      "A Member may defend worse treatment on one imported product by showing it grants extra favors to another imported product"
    ],
    answer: 0,
    expPlain: "看實質、不看表面！① 表面給進口貨「更好」待遇→不違法；② 表面字句一模一樣（如禁止所有菸品廣告 Thailand—Cigarettes、最低售價 Canada—Liquor、規定用大眾運輸運啤酒 US—Malt Beverages），但事實上害進口貨難以競爭→照樣違法！③ 嚴禁「截長補短（不得抵銷）」。",
    expTrap: "選項 C、B 都掉進了「只看表面形式」的陷阱；選項 D 則是違反「不得抵銷原則」。",
    expEn: "Article III:4 protects effective equality of competitive opportunity: formally identical rules may still cause de facto less favorable treatment, better treatment for imports is lawful, and offsetting across cases/products is disallowed."
  },

  // ==================== MODULE 10 (p. 154–165) ====================
  {
    id: "q050",
    module: 10,
    pages: "p. 154–156",
    isHighlighted: false,
    tags: ["MFN Nature", "Customary International Law"],
    question: "What is the legal basis of the Most-Favoured-Nation (MFN) obligation in international law?",
    plainQuestion: "這題在問：最惠國待遇（MFN）義務的法律來源是什麼？它算是「國際習慣法」嗎？",
    keywords: [["treaty obligation", "條約／協定下之義務"], ["customary international law", "國際習慣法"], ["de jure and de facto", "法律上與事實上"]],
    options: [
      "It is a universal rule of customary international law binding all nations even without a treaty",
      "It binds only developed countries under WTO law",
      "It is strictly a treaty-based obligation (NOT customary international law) and covers both de jure and de facto discrimination",
      "It prohibits only explicit (de jure) origin-based discrimination, not de facto discrimination"
    ],
    answer: 2,
    expPlain: "這題超愛考觀念題！MFN 並「不是」國際習慣法——沒有簽 WTO 或相關貿易協定，國家就沒有義務給別國最惠國待遇。一旦簽了 GATT，它就同時禁止「法律上（明寫國名）」和「事實上（暗中偏心）」的歧視。",
    expTrap: "別因為 MFN 很有名就誤以為它是「國際習慣法」（選項 A）！",
    expEn: "MFN treatment is a treaty-based obligation—not customary international law—and GATT Article I:1 prohibits both de jure and de facto discrimination."
  },
  {
    id: "q051",
    module: 10,
    pages: "p. 157–161",
    isHighlighted: false,
    tags: ["GATT Art. I:1 Scope", "MFN vs. NT"],
    question: "How does the scope of GATT Article I:1 (MFN) differ from GATT Article III (National Treatment)?",
    plainQuestion: "這題在問：GATT 第 1 條（最惠國待遇）的適用範圍，和第 3 條（國民待遇）有什麼關鍵差別？",
    keywords: [["imports and exports", "進口與出口"], ["non-WTO Members", "非WTO會員國"], ["bound and unbound", "拘束與非拘束產品"]],
    options: [
      "MFN applies only to customs duties, whereas National Treatment applies to both tariffs and internal taxes",
      "MFN never covers internal taxes or internal regulations under Article III:2 and III:4",
      "MFN applies only to products bound in a Member's tariff schedule, whereas National Treatment applies to all products",
      "MFN covers BOTH imports AND exports (as well as advantages granted to non-WTO members), whereas National Treatment applies only to imported products"
    ],
    answer: 3,
    expPlain: "把 MFN 想成超級廣角鏡：① 它連「出口」都管（國民待遇只管進口）；② 它連「關稅、內地稅、內地規則（Art. III:2 & 4）」通通包進去；③ 就算你是給一個「非 WTO 會員國」好處，也得立刻分給所有 WTO 會員；④ 拘束跟非拘束產品都適用！",
    expTrap: "選項 A、C、B 都把 MFN 的範圍寫太窄了——記得 Art. I:1 條文裡直接把 `paragraphs 2 and 4 of Article III` 都拉進來適用！",
    expEn: "GATT Article I:1 covers customs duties, charges, and Article III:2/III:4 internal matters, applies to BOTH imports and exports (unlike NT), covers bound and unbound goods, and extends advantages granted even to non-WTO Members."
  },
  {
    id: "q052",
    module: 10,
    pages: "p. 161–162",
    isHighlighted: false,
    tags: ["Immediately and Unconditionally", "PPM"],
    question: "Country X lowers its import tariff on auto parts to 0% for any WTO Member whose carmakers agree to assemble vehicles inside Country X. Why does this violate GATT Article I:1?",
    plainQuestion: "這題在問：X 國規定「只要外國車廠願意來 X 國境內組裝汽車，進口零件就免關稅」。這踩到了 GATT 第 1 條的哪一條紅線？",
    keywords: [["immediately and unconditionally", "立即且無條件"], ["domestic assembly", "進口國內組裝"], ["condition", "附加條件"]],
    options: [
      "Because zero tariffs are prohibited under GATT Article II",
      "Because attaching a domestic-assembly condition violates the requirement to accord any advantage 'immediately and unconditionally' to like products of all Members",
      "Because auto parts are excluded from the HS System",
      "Because MFN applies only to agricultural products"
    ],
    answer: 1,
    expPlain: "簡報 p. 162 直接點名這個例子！最惠國待遇的利益必須「立即且『無條件』」給予所有會員國的同類產品。要求外國必須在進口國內組裝汽車或簽合作契約才給免稅，就明顯違反了「無條件（unconditionally）」要件！",
    expTrap: "別以為只要「每個國家都可以來設廠組裝」就沒歧視——附加與進口國有關的特定條件就已違反 Art. I:1 的無條件原則。",
    expEn: "Conditioning a tariff advantage on domestic assembly or cooperation agreements violates GATT Article I:1's mandate that advantages be accorded 'immediately and unconditionally' to like products of all Members."
  },
  {
    id: "q053",
    module: 10,
    pages: "p. 163–165",
    isHighlighted: false,
    tags: ["GATS Art. II", "Services MFN"],
    question: "Which statement is TRUE regarding the Most-Favoured-Nation obligation under GATS Article II?",
    plainQuestion: "這題在問：關於服務貿易總協定（GATS）第 2 條的最惠國待遇，下列哪個敘述是正確的？",
    keywords: [["GATS Art. II", "GATS最惠國待遇"], ["Annex on Article II Exemptions", "第2條豁免附件"], ["like services vs. like suppliers", "同類服務 vs 同類服務提供者"]],
    options: [
      "GATS Article II allows no exemptions whatsoever, making it stricter than GATT Article I",
      "GATS Article II applies to services supplied in the exercise of governmental authority",
      "GATS Article II covers only measures that directly regulate service providers, not general laws that merely 'affect' trade in services",
      "A Member may maintain an MFN-inconsistent measure if listed in the Annex on Article II Exemptions, and 'like services' do not automatically mean 'like service suppliers'"
    ],
    answer: 3,
    expPlain: "GATS 第 2 條三個細節一次掌握：① 允許會員在「第 2 條豁免附件」列出不給 MFN 的項目（Art. II:2）；② 排除政府行使公權力的服務；③ 涵蓋所有「影響（affect）」服務貿易的措施；④「同類服務」不一定等於「同類服務提供者」！",
    expTrap: "選項 B 錯（政府公權力服務被排除）；選項 C 錯（GATS 涵蓋的是廣義『影響 affect』服務貿易的措施，不只直接規管）。",
    expEn: "Under GATS Article II, Members may maintain MFN-inconsistent measures listed in the Annex on Article II Exemptions; governmental-authority services are excluded; and 'like services' do not automatically imply 'like service suppliers'."
  },

  // Extra high-yield cross-check questions for Modules 1–10 (bringing Part 1 to 60!)
  {
    id: "q054",
    module: 1,
    pages: "p. 7–8",
    isHighlighted: false,
    tags: ["Globalization Critique", "Developing Countries"],
    question: "Which of the following is a primary argument raised by DEVELOPING countries against economic globalization?",
    plainQuestion: "這題在問：開發中國家反對或批評經濟全球化的主要論點是什麼？",
    keywords: [["developing countries", "開發中國家"], ["comparative advantage markets", "相對優勢市場"], ["negotiation resources", "談判資源"]],
    options: [
      "Developing countries are pressured to open domestic markets rapidly while developed countries fail to open sectors where developing countries hold comparative advantages",
      "Developed countries opened their agricultural and textile markets too rapidly",
      "Globalization strengthens every government's sovereign capacity to fund social safety nets",
      "Developing countries possess excessive legal resources in WTO dispute settlement"
    ],
    answer: 0,
    expPlain: "簡報 p. 7 列出開發中國家三大不滿：① 被迫快速全面開放自家市場；② 已開發國卻遲遲不開放開發中國家有優勢的市場（如農產品、紡織品）；③ 缺乏資源與資訊去有效談判跟主張有利規範。",
    expTrap: "選項 C 剛好說反了——簡報 p. 8 指出全球化反而「削弱」政府提供境內社會安全保障的能力，制約國家主權行使。",
    expEn: "Developing countries argue they face rapid domestic market opening while developed nations keep comparative-advantage sectors closed, and that they lack resources to negotiate and enforce favorable trade rules."
  },
  {
    id: "q055",
    module: 3,
    pages: "p. 24–25",
    isHighlighted: false,
    tags: ["WTO Functions", "Art. III"],
    question: "Which of the following is NOT expressly listed among the WTO's core functions under Article III of the WTO Agreement (though carried out in practice)?",
    plainQuestion: "這題在問：下列哪一項雖然 WTO 實務上有做，但在 WTO 協定第 3 條的功能條文中「並未明文列出」？",
    keywords: [["WTO Functions (Art. III)", "WTO功能與任務"], ["technical assistance", "技術協助"], ["TPRM", "貿易政策審查機制"]],
    options: [
      "Facilitating the implementation and operation of WTO agreements",
      "Providing technical assistance to developing countries",
      "Administering the Dispute Settlement Understanding (DSU) and the Trade Policy Review Mechanism (TPRM)",
      "Providing a permanent forum for multilateral trade negotiations"
    ],
    answer: 1,
    expPlain: "簡報 p. 25 特別用括號標註的小細節！Art. III 明文寫了五大功能（協助執行協定、提供永久談判場域、管理 DSU、管理 TPRM、與 IMF／世界銀行等合作），唯獨「對開發中國家之技術協助」旁邊註明了『（未明文）』！",
    expTrap: "選項 A、D、C 都是 Art. III 條文明白寫出來的核心任務。",
    expEn: "While the WTO provides technical assistance to developing countries in practice, it is not expressly enumerated among the core functions in Article III of the Marrakesh Agreement."
  },
  {
    id: "q056",
    module: 5,
    pages: "p. 54–56",
    isHighlighted: true,
    tags: ["Schedule Interpretation", "Vienna Convention"],
    question: "In EC—Computer Equipment, how did the Appellate Body rule that a Member's tariff Schedule of Concessions must be interpreted?",
    plainQuestion: "這題在問：在歐盟電腦設備案（EC—Computer Equipment）中，上訴機構認為應該用什麼規則來解釋一國的「關稅減讓表」？",
    keywords: [["Schedule of Concessions", "關稅減讓表"], ["common intentions", "共同真意"], ["Vienna Convention", "維也納條約法公約"]],
    options: [
      "Solely according to the subjective expectations of the exporting Member",
      "By deferring completely to the importing Member's unilateral customs authority",
      "Using the general rules of treaty interpretation under Article 31 of the Vienna Convention to ascertain the common intentions of the parties",
      "By ignoring GATT Article II:7 because Schedules are merely non-binding appendices"
    ],
    answer: 2,
    expPlain: "依 GATT Art. II:7，各國的關稅減讓表就是條約不可分割的一部分！所以解釋時不能只聽出口國單方面的「主觀期待」，也不能聽進口國自己喊，必須用《維也納條約法公約》第 31 條找出締約雙方的「共同真意（common intentions）」。",
    expTrap: "選項 A（只看出口國主觀期待）正是當時 Panel 犯錯、被上訴機構推翻的見解！",
    expEn: "In EC—Computer Equipment, the Appellate Body held that Schedules are integral treaty terms (Art. II:7) and must be interpreted under Vienna Convention Article 31 to ascertain the parties' common intentions."
  },
  {
    id: "q057",
    module: 6,
    pages: "p. 91–92",
    isHighlighted: false,
    tags: ["Rules of Origin Art. 2", "Transitional Rules"],
    question: "Under Article 2 of the Agreement on Rules of Origin (disciplines during the transition period), which rule applies to origin assessments and changes to rules of origin?",
    plainQuestion: "這題在問：原產地規則協定第 2 條（過渡時期規範）對於「原產地預先核定（assessments）」的有效期及「新規則的適用」怎麼規定？",
    keywords: [["assessments of origin", "原產地核定"], ["valid for three years", "有效期間三年"], ["retroactively", "溯及既往"]],
    options: [
      "Rules of origin may be kept confidential and unpublished if they involve strategic sectors",
      "Origin assessments expire after 30 days, and new rules may be applied retroactively to protect domestic industry",
      "Origin assessments remain valid for 3 years, and new/changed rules of origin shall NOT be applied retroactively",
      "Rules of origin should be based on a negative standard rather than a positive standard"
    ],
    answer: 2,
    expPlain: "為了讓貿易商有安全感，Art. 2 規定：① 原產地核定須盡速核發且「有效 3 年（valid for three years）」；② 修改原產地規則「不得溯及既往（not retroactively）」；③ 須採「正面標準（positive standard）」、公開透明、且受司法或行政複審！",
    expTrap: "選項 A（須公開，只有機密商業資訊才保密）與 D（須採正面標準，不是負面標準）皆與 Art. 2 相反。",
    expEn: "Under Rules of Origin Article 2, origin assessments remain valid for three years, changes cannot be applied retroactively, rules must be published and based on a positive standard, and decisions must be promptly reviewable."
  },
  {
    id: "q058",
    module: 7,
    pages: "p. 102–104",
    isHighlighted: false,
    tags: ["QR Notification", "Symbols"],
    question: "Under the WTO Decision on Notification Procedure for Quantitative Restrictions, what do the symbols 'P', 'GQ', and 'NAL' stand for respectively?",
    plainQuestion: "這題在問：向 WTO 秘書處通知數量限制時，代碼 `P`、`GQ`、`NAL` 分別代表什麼意思？",
    keywords: [["Prohibition", "禁止"], ["Global quota", "全球配額"], ["Non-automatic licensing", "非自動許可"]],
    options: [
      "Preferential tariff, General quota, National allocation limit",
      "Provisional measure, Geographic quota, National agricultural levy",
      "Price cap, Government quota, Neutral automatic licensing",
      "Prohibition, Global quota, Non-automatic licensing"
    ],
    answer: 3,
    expPlain: "簡報 p. 104 通知代碼超直觀：`P` = Prohibition（禁止）、`CP` = 有條件禁止、`GQ` = Global quota（全球配額）、`BQ` = 雙邊配額、`AL` = 自動許可、`NAL` = Non-automatic licensing（非自動許可）、`VER` = 自願出口設限；字尾 `-S` 表季節性、`-X` 表出口限制。",
    expTrap: "記住 `AL` 是自動許可、`NAL` 是非自動許可（加了 N 就是 Non-automatic）。",
    expEn: "In WTO QR notifications, P = Prohibition, GQ = Global quota, and NAL = Non-automatic licensing (with suffixes -S for seasonal and -X for export restrictions)."
  },
  {
    id: "q059",
    module: 8,
    pages: "p. 128",
    isHighlighted: false,
    tags: ["Border vs. Internal", "India—Autos"],
    question: "In India—Autos, India restricted the quantity of auto parts a manufacturer could import based on how many domestic parts it used. Under which GATT provision did the Panel find this measure fell?",
    plainQuestion: "這題在問：在印度汽車案（India—Autos）中，印度規定廠商能「進口」多少汽車零件要看用了多少國產零件，這被認定適用哪一條？",
    keywords: [["India—Autos", "印度汽車案"], ["quantitative restriction", "數量限制"], ["GATT Art. XI", "第11條邊境措施"]],
    options: [
      "GATT Article XI (quantitative restriction on importation)",
      "GATT Article II (tariff binding)",
      "GATT Article VII (customs valuation)",
      "GATT Article XXI (national security exception)"
    ],
    answer: 0,
    expPlain: "這題跟歐盟石綿案放在同一頁（p. 128）做對比！石綿案是境內外一起禁→適用 Art. III；印度汽車案直接限制「進口的數量」→屬於邊境數量限制，適用 Art. XI！",
    expTrap: "別跟歐盟石綿案搞混：石綿案是 Art. III，印度汽車案是 Art. XI。",
    expEn: "In India—Autos, tying the permissible quantity of imported auto parts to domestic component usage acted as a quantitative restriction on importation under GATT Article XI."
  },
  {
    id: "q060",
    module: 10,
    pages: "p. 155, 161",
    isHighlighted: false,
    tags: ["MFN Pros & Cons", "Bound & Unbound"],
    question: "Which statement correctly identifies a recognized DRAWBACK of the MFN principle AND its coverage of unbound products?",
    plainQuestion: "這題在問：最惠國待遇（MFN）被公認的「缺點」是什麼？還有它是否適用於「沒有在關稅減讓表拘束」的產品？",
    keywords: [["drawback", "缺點"], ["free-rider problem", "搭便車問題"], ["unbound products", "非拘束產品"]],
    options: [
      "Drawback: increases administrative costs; Coverage: applies ONLY to bound products",
      "Drawback: free-rider problem in tariff negotiations; Coverage: applies equally to BOTH bound and unbound products",
      "Drawback: violates comparative advantage; Coverage: excludes industrial products",
      "Drawback: increases international political tension; Coverage: applies only to preferential tariffs"
    ],
    answer: 1,
    expPlain: "MFN 優點超多（比較利益、降低國際緊張、易管理、減行政干預），最大缺點就是「搭便車（free-rider）」；而且無論該產品有沒有被減讓表拘束，通通一體適用 MFN 原則（跟國民待遇一樣不限於拘束產品）！",
    expTrap: "選項 A 的「只適用拘束產品」是常見誤解——Art. I（MFN）跟 Art. III（NT）都同時適用於拘束與非拘束產品！",
    expEn: "The main drawback of MFN is the free-rider problem in tariff negotiations; MFN applies equally to both bound and unbound products."
  }
];
