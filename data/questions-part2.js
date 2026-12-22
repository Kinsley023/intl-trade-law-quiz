/* =====================================================================
   Question Bank Part 2: Modules 11–19 (55 English MCQs)
   Total across Part 1 + Part 2 = 115 English MCQs covering all 19 modules
   ===================================================================== */

window.QUIZ_QUESTIONS_PART2 = [
  // ==================== MODULE 11 (p. 166–190) ⭐ ====================
  {
    id: "q061",
    module: 11,
    pages: "p. 169, 176",
    isHighlighted: true,
    tags: ["GATT Art. XX", "Two-Tier Test", "US—Gasoline", "US—Shrimp"],
    question: "Under GATT Article XX, what is the mandatory two-tier sequence of analysis established in US—Gasoline and US—Shrimp?",
    plainQuestion: "這題在問：審查一個措施能不能用 GATT 第 20 條免責時，上訴機構確立的「兩層次審查順序」是先看什麼、再看什麼？",
    keywords: [["two-tier test", "兩層次審查"], ["subparagraph", "各款事由(a–j)"], ["chapeau", "本文／序言"]],
    options: [
      "Examine compliance with the chapeau first, and then check whether the measure falls under a specific subparagraph",
      "Examine provisional justification under a specific subparagraph (a)–(j) first, and then examine whether its application satisfies the chapeau",
      "Examine only the chapeau whenever an environmental measure is challenged",
      "Prove that domestic industry suffered serious injury before invoking Article XX"
    ],
    answer: 1,
    expPlain: "⭐ 簡報 p. 169、176 螢光筆大重點！把第 20 條想成兩道關卡：第一關先查「各款（理由對不對，例如健康或環保）」，縮小範圍後，第二關再過大門「本文（Chapeau）」，檢查執法上有沒有恣意歧視或偽裝限制！",
    expTrap: "選項 A 把順序倒過來了，是最經典的期末考陷阱！",
    expEn: "Under the mandatory two-tier test (US—Gasoline, US—Shrimp), a measure must first be provisionally justified under a specific subparagraph of Article XX and then satisfy the requirements of the chapeau."
  },
  {
    id: "q062",
    module: 11,
    pages: "p. 172–175",
    isHighlighted: false,
    tags: ["Art. XX Nature", "US—Section 337", "US—Shrimp"],
    question: "Which statement about the nature and interpretation of GATT Article XX is CORRECT?",
    plainQuestion: "這題在問：關於 GATT 第 20 條例外條款的「性質」與「解釋原則」，哪一項說法正確？",
    keywords: [["affirmative defense", "例外正當化抗辯"], ["balanced interpretation", "衡平解釋"], ["unilateral measures", "單邊措施"]],
    options: [
      "Members may invoke Article XX for any unlisted social policy goal even outside subparagraphs (a)–(j)",
      "Article XX must always be interpreted as narrowly as possible under the maxim 'singularia non sunt extendenda'",
      "As held by the Appellate Body in US—Shrimp, unilateral environmental measures are categorically excluded from Article XX",
      "Article XX is invoked only after a measure is found inconsistent with another GATT provision, and is interpreted in a balanced, case-by-case manner rather than strictly/narrowly"
    ],
    answer: 3,
    expPlain: "一次掌握三個重點：① 只有「先違反」GATT 其他條文才需要搬出 Art. XX（US—Section 337）；② 不採死板的限縮解釋，而是在自由貿易與社會價值間做「衡平、個案解釋」；③ Art. XX 是有限列舉（只能在 a–j 款內）。",
    expTrap: "選項 C 錯在 US—Shrimp 上訴機構「推翻」了 Panel 的見解，認為單邊措施並非一概不能援引 Art. XX！",
    expEn: "Article XX justifies otherwise GATT-inconsistent measures (US—Section 337), is limited to enumerated grounds, and is interpreted on a balanced, case-by-case basis (US—Gasoline, US—Shrimp)."
  },
  {
    id: "q063",
    module: 11,
    pages: "p. 169, 177–181",
    isHighlighted: true,
    tags: ["GATT Art. XX(b)", "Thailand—Cigarettes", "EC—Asbestos"],
    question: "Why did Thailand's import ban FAIL under GATT Article XX(b) in Thailand—Cigarettes, whereas France's total ban on asbestos SUCCEEDED in EC—Asbestos?",
    plainQuestion: "這題在問：同樣是為了健康援引 Art. XX(b)，為什麼泰國禁洋菸「失敗」，法國全面禁石綿卻「成功」？",
    keywords: [["necessary to", "所必要"], ["less trade-restrictive alternative", "較不限制貿易的替代方案"], ["level of protection", "保護程度"]],
    options: [
      "Because Thailand did not prove cigarettes were unhealthy, whereas France did",
      "Because Article XX(b) applies to industrial materials but not to agricultural goods like tobacco",
      "In Thailand—Cigarettes, less trade-restrictive alternatives (labeling, ad bans, ingredient controls) were reasonably available; in EC—Asbestos, France was entitled to set a zero-risk level of protection that 'controlled use' could not achieve",
      "Because France obtained prior consent from Canada before banning asbestos"
    ],
    answer: 2,
    expPlain: "⭐ 超經典對比！泰國說要減少抽菸，但其實用「禁廣告、貼警語、管成分」就能做到，不需要一刀切禁進口（沒過必要性）；但法國對致癌石綿設了「零風險」的保護程度，WTO 尊重各國自訂保護程度，而「管制使用」根本達不到零風險，所以全面禁止是必要的！",
    expTrap: "記住 US—Gasoline 與 EC—Asbestos 的重點：WTO 審查的是「手段是否必要」，並不是質疑各國「保護程度設太高」！",
    expEn: "Thailand—Cigarettes failed necessity because GATT-consistent alternatives could achieve Thailand's goal, whereas in EC—Asbestos, France could choose a zero-risk level of protection that 'controlled use' could not meet."
  },
  {
    id: "q064",
    module: 11,
    pages: "p. 170, 182–183",
    isHighlighted: false,
    tags: ["GATT Art. XX(d)", "Korea—Beef", "Weighing and Balancing"],
    question: "In Korea—Various Measures on Beef, what 'weighing and balancing' factors did the Appellate Body articulate to evaluate whether a measure is 'necessary' under GATT Article XX(d)?",
    plainQuestion: "這題在問：韓國牛肉案（Korea—Beef）判斷 Art. XX(d) 必要性時，提出了哪三個「權衡衡量（weighing and balancing）」考量因素？",
    keywords: [["weighing and balancing", "個案衡量原則"], ["relative importance", "保護價值之重要性"], ["contribution", "達成目標之貢獻度"], ["restrictive effects", "貿易限制程度"]],
    options: [
      "The relative importance of the societal interests/values, the contribution of the measure to the end pursued, and its trade-restrictive impact",
      "Tariff level, GDP per capita, and export volume",
      "Whether the domestic law is inconsistent with GATT and whether the complainant agrees",
      "The duration of the measure and whether compensation was paid to exporters"
    ],
    answer: 0,
    expPlain: "記住「重要性 × 貢獻度 × 貿易限制」三要素天平！保護的價值越重要（像人命安全）、措施越有效達成目的、對貿易限制越輕微，就越容易通過必要性審查！另外別忘了 Art. XX(d) 所要確保遵循的「國內法本身」不能違反 GATT。",
    expTrap: "選項 C 錯在 Art. XX(d) 明確要求該國內法必須「不違反 GATT（not inconsistent with this Agreement）」。",
    expEn: "Korea—Beef established a weighing and balancing test considering (1) the relative importance of the values protected, (2) the measure's contribution to the goal, and (3) its trade-restrictive effect."
  },
  {
    id: "q065",
    module: 11,
    pages: "p. 170, 184–185",
    isHighlighted: true,
    tags: ["GATT Art. XX(g)", "US—Shrimp", "Even-Handed"],
    question: "Which of the following correctly states the three requirements of GATT Article XX(g) as interpreted in US—Gasoline and US—Shrimp?",
    plainQuestion: "這題在問：GATT 第 20 條 (g) 款「保存可耗盡自然資源」必須滿足哪三個要件？（簡報 p. 170 特別藍字註記「三個要件」）",
    keywords: [["exhaustible natural resources", "可耗盡自然資源"], ["relating to", "與之有關（密切且真正關連）"], ["even-handed", "與國內生產消費限制一體適用"]],
    options: [
      "Concerns exhaustible natural resources (including living/renewable resources) + 'relating to' conservation (close and real relationship) + made effective in conjunction with restrictions on domestic production or consumption (even-handed)",
      "Limited to non-living minerals + strictly 'necessary' + applies only to imported goods",
      "Concerns public morals + approved by the UN + no impact on developing countries",
      "Concerns critical food shortages + lasts under 4 years + provides tariff compensation"
    ],
    answer: 0,
    expPlain: "⭐ 簡報 p. 170 螢光筆＋藍字『三個要件』必考！①「可耗盡自然資源」連活的、可再生的海龜都算（以 WTO 前言永續發展解釋）；② 用字是較寬鬆的「relating to（密切且真正關連）」；③ 必須同步限制國內生產或消費（even-handed，不能只管外國不管自己）！",
    expTrap: "選項 B 有兩個坑：活體資源也算可耗盡資源，且 (g) 款用的是 `relating to` 而不是嚴格的 `necessary`！",
    expEn: "Article XX(g) requires: (1) exhaustible natural resources (including living resources like sea turtles), (2) a close and real relationship ('relating to') conservation, and (3) even-handed restrictions on domestic production or consumption."
  },
  {
    id: "q066",
    module: 11,
    pages: "p. 186–190",
    isHighlighted: false,
    tags: ["Art. XX Chapeau", "US—Shrimp", "Art. XXI Security"],
    question: "Why did the US shrimp import ban ultimately FAIL the Article XX CHAPEAU in US—Shrimp, even though it passed Article XX(g)?",
    plainQuestion: "這題在問：美國海龜蝦案明明過了第一關 Art. XX(g)，最後為什麼還是敗在第二關「本文（Chapeau）」？",
    keywords: [["chapeau", "本文條款"], ["arbitrary or unjustifiable discrimination", "恣意或不正當歧視"], ["multilateral negotiations", "多邊協商"]],
    options: [
      "Because sea turtles were held not to be exhaustible natural resources",
      "Because Article XX never applies to measures affecting migratory species outside US waters",
      "Because the US acted unilaterally without engaging in serious multilateral negotiations and rigidly imposed identical requirements across countries with different conditions, causing unjustifiable discrimination",
      "Because the US invoked Article XXI instead of Article XX"
    ],
    answer: 2,
    expPlain: "本文（Chapeau）體現的是「善意原則」與「禁止權利濫用」。美國只給部分國家談判跟過渡期，對其他國家卻直接搞單邊禁令、還硬逼不同條件的國家採用一模一樣的美國規格，構成「恣意或不正當歧視」，所以過了 (g) 款還是敗在本文！",
    expTrap: "選項 A、B 都錯——上訴機構認定海龜算可耗盡資源，且洄游海龜跟美國海域有「足夠管轄關連性」。",
    expEn: "Although provisionally justified under Article XX(g), the US ban failed the chapeau in US—Shrimp due to unilateralism without serious multilateral negotiations and rigid, inflexible application across differing country conditions."
  },
  {
    id: "q067",
    module: 11,
    pages: "p. 190",
    isHighlighted: false,
    tags: ["GATT Art. XXI", "Security Exceptions"],
    question: "Under GATT Article XXI (Security Exceptions), which of the following actions is expressly covered?",
    plainQuestion: "這題在問：GATT 第 21 條「國家安全例外」明文涵蓋了下列哪些行為？",
    keywords: [["essential security interests", "基本安全利益"], ["fissionable materials", "核分裂物質"], ["UN Charter", "聯合國憲章"]],
    options: [
      "Exempting all state-owned enterprises from National Treatment",
      "Protecting domestic agricultural self-sufficiency during economic recessions",
      "Imposing anti-dumping duties on foreign semiconductors without conducting an injury investigation",
      "Refusing to disclose info contrary to essential security interests; actions relating to fissionable materials, arms/military traffic, or war/international emergencies; and UN Charter peace/security obligations"
    ],
    answer: 3,
    expPlain: "Art. XXI 三款超清楚：(a) 拒絕揭露危害基本國安的機密；(b) 它『認為必要（which it considers necessary）』保護基本安全利益之措施（限：核分裂物質、軍火軍需物資、戰時或國際關係緊急狀態）；(c) 履行聯合國憲章維護國際和平安全之義務。",
    expTrap: "平常經濟衰退或糧食自給（選項 B）不能隨便拿 Art. XXI 國家安全例外當藉口喔！",
    expEn: "GATT Article XXI covers withholding sensitive security info (a), necessary actions for fissionable materials, arms/military supplies, or war/emergencies in international relations (b), and UN Charter obligations (c)."
  },

  // ==================== MODULE 12 (p. 191–224) ⭐ ====================
  {
    id: "q068",
    module: 12,
    pages: "p. 205–206",
    isHighlighted: true,
    tags: ["CU vs. FTA", "GATT Art. XXIV:8", "Common External Tariff"],
    question: "What is the fundamental difference between a CUSTOMS UNION (CU) and a FREE-TRADE AREA (FTA) under GATT Article XXIV:8?",
    plainQuestion: "這題在問：關稅同盟（CU）和自由貿易區（FTA）最核心的差別是什麼？（簡報 p. 206 藍字重點）",
    keywords: [["Customs Union (CU)", "關稅同盟"], ["Free-Trade Area (FTA)", "自由貿易區"], ["Common External Tariff (CET)", "共同對外關稅"]],
    options: [
      "Only FTAs eliminate internal tariffs, while CUs keep internal tariffs intact",
      "CU members apply substantially the same external duties and trade regulations (a Common External Tariff) to non-members, whereas FTA members keep their own independent external tariffs",
      "FTAs are prohibited under GATT Article XXIV, while CUs are automatically exempt",
      "CUs apply only to trade in services, while FTAs apply only to trade in goods"
    ],
    answer: 1,
    expPlain: "⭐ 簡報 p. 206 藍字筆記必考！CU 跟 FTA 對內都消除絕大部分貿易障礙，最大差別在「對外」：FTA（像美加墨）各國對外「各自決定關稅」（所以要有原產地規則防洗產地）；CU（像歐盟）對外則是大家統一收「相同的共同對外關稅（Common External Tariff）」！",
    expTrap: "不要搞混誰要統一對外關稅——記「Customs Union = 結合成單一關稅領域 = 統一對外關稅」！",
    expEn: "While both CUs and FTAs eliminate duties/ORRCs on substantially all internal trade, a CU also applies substantially the same external duties and regulations (Common External Tariff) to third parties, whereas FTA members maintain independent external tariffs."
  },
  {
    id: "q069",
    module: 12,
    pages: "p. 202–203, 208–209",
    isHighlighted: true,
    tags: ["Turkey—Textiles", "Two-Tier Defense", "Burden of Proof"],
    question: "Under Turkey—Textiles, who bears the burden of proof when invoking the GATT Article XXIV RTA defense, and what two-tier test must be satisfied?",
    plainQuestion: "這題在問：依土耳其紡織品案（Turkey—Textiles），拿 Art. XXIV 區域貿易協定當抗辯時，舉證責任在誰？必須通過哪兩層檢驗？",
    keywords: [["Turkey—Textiles", "土耳其紡織品案"], ["burden of proof", "舉證責任"], ["prevent the formation", "阻礙成立"]],
    options: [
      "The complainant must prove trade diversion occurred",
      "Any measure adopted 5 years after the formation of a CU is automatically exempted",
      "The WTO Secretariat automatically certifies any notified RTA as immune from dispute settlement",
      "The defendant must prove (1) the RTA fully meets Article XXIV:5 and XXIV:8 requirements, AND (2) formation of the CU/FTA would be prevented if the WTO-inconsistent measure were not allowed"
    ],
    answer: 3,
    expPlain: "⭐ 必考判例！因為 Art. XXIV 是「例外抗辯」，舉證責任在「被告」。被告必須過兩關：① 這個 CU/FTA 符合 Art. XXIV:5 & 8 所有條件；② 該措施必須在成立『當時』採行，且「沒有它就組不成這個 CU/FTA（必要性測試）」！",
    expTrap: "選項 B 錯在 Art. XXIV 豁免的是「成立當時（upon formation）」導入的措施，事後才加碼的措施不受豁免！",
    expEn: "In Turkey—Textiles, the defendant bears the burden of proving that (1) the CU/FTA satisfies Articles XXIV:5 and XXIV:8, and (2) the WTO-inconsistent measure introduced upon formation is necessary—without it, formation would be prevented."
  },
  {
    id: "q070",
    module: 12,
    pages: "p. 207",
    isHighlighted: false,
    tags: ["Interim Agreement", "10-Year Rule"],
    question: "Under GATT Article XXIV:5(c) and paragraph 3 of the 1994 Understanding on Article XXIV, an INTERIM AGREEMENT leading to a CU or FTA must be completed within a 'reasonable period of time,' which should exceed how many years ONLY in exceptional cases?",
    plainQuestion: "這題在問：過渡協定（Interim Agreement）必須在「合理期間」內完成整合，除例外情況外不得超過幾年？",
    keywords: [["interim agreement", "過渡協定"], ["reasonable period of time", "合理期間"], ["10 years", "10年"]],
    options: [
      "10 years",
      "5 years",
      "3 years",
      "20 years"
    ],
    answer: 0,
    expPlain: "數字送分題！依 1994 年關於第 24 條解釋瞭解書第 3 段，過渡協定的合理期間只有在例外情形才能超過「10 年」！（對比一下其他數字：防衛措施 4/8 年、TRIPS 專利 20 年、RTA 過渡協定 10 年！）",
    expTrap: "別跟防衛措施（4/8 年）或 TRIPS 開發中國家過渡期（5/10 年）記混了。",
    expEn: "Paragraph 3 of the 1994 Understanding on GATT Article XXIV specifies that the 'reasonable period of time' for an interim agreement should exceed 10 years only in exceptional cases."
  },
  {
    id: "q071",
    module: 12,
    pages: "p. 214–218",
    isHighlighted: false,
    tags: ["Art. XXIV:5(a) vs. (b)", "External Trade Standards"],
    question: "How does the 'not higher or more restrictive' external trade test differ between a Customs Union (Art. XXIV:5(a)) and a Free-Trade Area (Art. XXIV:5(b))?",
    plainQuestion: "這題在問：對外不准變貴或更嚴的標準，在「關稅同盟（CU）」和「自由貿易區（FTA）」有什麼不一樣？",
    keywords: [["general incidence / on the whole", "整體平均水準"], ["corresponding duties", "個別相對應關稅"], ["Art. XXIV:6", "調高關稅補償協商"]],
    options: [
      "An FTA may raise individual tariffs freely, whereas a CU may never adjust any single tariff line",
      "A CU is assessed 'on the whole' (general incidence / weighted average, allowing a specific duty to rise with Art. XXIV:6 negotiation), whereas in an FTA NO specific duty may be increased above corresponding pre-existing rates",
      "Both CUs and FTAs are required to harmonize all internal domestic regulations",
      "External ORCs include export restrictions to third parties but exclude import barriers"
    ],
    answer: 1,
    expPlain: "超好理解！CU 因為要大家統一成一套「共同對外關稅」，有的成員原本 5%、有的原本 15%，取平均變 10% 時，原本 5% 的國家勢必調高個別關稅——所以 CU 看「整體平均（on the whole）」且依 Art. XXIV:6 協商補償；但 FTA 根本不用統一對外關稅，所以「任何單項關稅」成立時都不准比以前高！",
    expTrap: "選項 C 錯（CU 也不必調和境內法規）；選項 D 錯（外部 ORC 管的是自第三國『進口』，不管『出口』）。",
    expEn: "For CUs (Art. XXIV:5(a)), duties/ORCs are assessed 'on the whole' (weighted average, with Art. XXIV:6 compensation if specific duties rise), whereas for FTAs (Art. XXIV:5(b)), corresponding individual duties cannot be increased."
  },
  {
    id: "q072",
    module: 12,
    pages: "p. 199–200, 219–223",
    isHighlighted: false,
    tags: ["GATS Art. V", "CRTA vs. CTD", "Trade Diversion"],
    question: "Which WTO body reviews RTAs notified under GATT Article XXIV and GATS Article V, and what is a key requirement for a services RTA under GATS Article V:1?",
    plainQuestion: "這題在問：哪個 WTO 委員會負責審查 GATT 第 24 條與 GATS 第 5 條的區域貿易協定？另外 GATS 第 5 條有什麼重要門檻？",
    keywords: [["CRTA", "區域貿易協定委員會"], ["CTD", "貿易與發展委員會"], ["substantial sectoral coverage", "相當部門涵蓋"]],
    options: [
      "CTD reviews all RTAs; GATS Art. V allows members to exclude Mode 4 completely a priori",
      "DSB reviews RTAs; GATS Art. V requires eliminating all domestic service regulations",
      "CRTA reviews GATT Art. XXIV & GATS Art. V RTAs (while CTD handles Enabling Clause RTAs); GATS Art. V requires substantial sectoral coverage without a priori exclusion of any mode of supply",
      "TPRM reviews RTAs; GATS Art. V requires adopting a common external service tariff"
    ],
    answer: 2,
    expPlain: "兩個機構對好位：一般 GATT 24 與 GATS 5 的 RTA 給「CRTA（區域貿易協定委員會）」審；開發中國家依授權條款簽的 RTA 給「CTD（貿易與發展委員會）」審。而且 GATS 第 5 條要求涵蓋「相當部門」且『不得事前排除任何一種服務模式』！",
    expTrap: "選項 A 把 CRTA 跟 CTD 搞混，還違反了 GATS Art. V「不得事前排除任一模式」的規定。",
    expEn: "The CRTA oversees RTAs under GATT Article XXIV and GATS Article V (the CTD oversees Enabling Clause RTAs). GATS Article V requires substantial sectoral coverage with no a priori exclusion of any mode of supply."
  },

  // ==================== MODULE 13 (p. 225–238, 300) ====================
  {
    id: "q073",
    module: 13,
    pages: "p. 227–228",
    isHighlighted: false,
    tags: ["TBT Annex 1", "Technical Regulation vs. Standard"],
    question: "Under Annex 1 of the TBT Agreement, what is the key difference between a 'technical regulation' and a 'standard,' and which measures are EXCLUDED from the TBT Agreement?",
    plainQuestion: "這題在問：TBT 協定中，「技術性規章」和「標準」最大的差異是什麼？哪些項目被排除在 TBT 適用範圍外？",
    keywords: [["technical regulation", "技術性規章（強制）"], ["standard", "標準（自願）"], ["SPS & government procurement", "檢疫與政府採購"]],
    options: [
      "Technical regulations are voluntary and standards are mandatory; TBT covers SPS measures",
      "Both technical regulations and standards are mandatory; TBT applies only to industrial goods",
      "Technical regulations are MANDATORY while standards are VOLUNTARY (non-mandatory); TBT excludes SPS measures and government procurement specifications",
      "TBT applies solely to central government bodies and excludes local or non-governmental bodies"
    ],
    answer: 2,
    expPlain: "超好記：Regulation（規章）＝法律「強制遵守」；Standard（標準）＝「自願非強制」。TBT 同時管工業品、農產品與中央／地方／非政府機構，但明確『踢出』兩樣東西：SPS 檢疫措施（Art. 1.5）與政府採購規格（Art. 1.4）！",
    expTrap: "別以為 TBT 只管工業品（它也管農產品的一般標示規格），也別以為它涵蓋 SPS（兩者互斥）！",
    expEn: "Under TBT Annex 1, compliance with a technical regulation is mandatory whereas a standard is voluntary. TBT covers industrial and agricultural goods across central, local, and non-governmental bodies, but excludes SPS measures and government procurement."
  },
  {
    id: "q074",
    module: 13,
    pages: "p. 229–230",
    isHighlighted: false,
    tags: ["TBT Art. 2.4 & 2.5", "International Standards"],
    question: "Under TBT Agreement Articles 2.4 and 2.5, what happens when a Member prepares a technical regulation for a legitimate objective and IN ACCORDANCE WITH relevant international standards?",
    plainQuestion: "這題在問：如果一國為了合法目的（如安全、環保），而且依據「國際標準」訂定技術性規章，在 TBT 協定下會產生什麼法律效果？",
    keywords: [["international standards", "國際標準"], ["rebuttably presumed", "推定（得以反證推翻）"], ["unnecessary obstacle to trade", "不必要之貿易障礙"]],
    options: [
      "It is irrebuttably immune from any challenge under WTO law",
      "It automatically violates TBT Article 2.1 unless adopted by consensus",
      "It must still pass a mandatory risk assessment under SPS Article 5.1",
      "It is rebuttably presumed NOT to create an unnecessary obstacle to international trade"
    ],
    answer: 3,
    expPlain: "這叫「安全港推定（Art. 2.5）」：會員國有義務以現有國際標準為基礎（除非無效或不適當，Art. 2.4）；只要你是為了合法目的且照國際標準訂，就「推定」不會造成不必要的貿易障礙——但注意這個推定是「可以舉反證推翻（rebuttably presumed）」的！",
    expTrap: "選項 A 說「絕對不能被推翻（irrebuttably）」錯了，簡報 p. 230 明確寫「惟該推定得以反證推翻」。",
    expEn: "Under TBT Article 2.5, a technical regulation prepared for an enumerated legitimate objective and in accordance with relevant international standards is rebuttably presumed not to create an unnecessary obstacle to trade."
  },
  {
    id: "q075",
    module: 13,
    pages: "p. 232–233",
    isHighlighted: false,
    tags: ["SPS Scope", "Territorial Limit", "SPS Art. 2.4"],
    question: "Which of the following is TRUE regarding the territorial scope of the SPS Agreement and its relationship with GATT 1994?",
    plainQuestion: "這題在問：SPS 協定保護的對象在「地理範圍」上有什麼限制？還有符合 SPS 跟 GATT 1994 是什麼關係？",
    keywords: [["within the territory", "限於該會員國境內"], ["extraterritorial", "境外"], ["presumed consistent", "推定符合"]],
    options: [
      "SPS applies ONLY to protect human, animal, or plant life/health WITHIN the territory of the importing Member, and measures conforming to SPS are presumed to conform to GATT 1994 (Art. 2.4)",
      "SPS protects human, animal, and plant life/health worldwide, including extraterritorial wildlife",
      "A measure conforming to SPS must still separately prove compliance with GATT Article XX(b)",
      "SPS applies exclusively to industrial chemical safety, not foodborne or pest risks"
    ],
    answer: 0,
    expPlain: "記住 SPS 的「境內限定」大原則（簡報 p. 232）：SPS 只保護「本國境內」的人／動／植物免於有害食品或病蟲害風險（像美國想保護公海海龜就不是 SPS，要回頭用 GATT Art. XX）！而且只要過了 SPS，依 Art. 2.4 就直接推定符合 GATT 1994！",
    expTrap: "別把境外生態保護（像海龜、海豚）算進 SPS——SPS 只管進口國「境內」的食安與病蟲害！",
    expEn: "SPS measures protect human, animal, or plant life or health strictly within the importing Member's territory (excluding extraterritorial concerns). Under SPS Article 2.4, SPS-conforming measures are presumed to comply with GATT 1994."
  },
  {
    id: "q076",
    module: 13,
    pages: "p. 234–235",
    isHighlighted: false,
    tags: ["SPS Art. 3.3", "Higher Level of Protection"],
    question: "Under SPS Agreement Article 3, may a WTO Member adopt an SPS measure that achieves a HIGHER level of health protection than existing international standards?",
    plainQuestion: "這題在問：會員國能不能採取比國際標準「更嚴格、保護程度更高」的衛生檢疫（SPS）措施？",
    keywords: [["higher level of protection", "較高的保護標準"], ["scientific justification", "足夠科學證據"], ["risk analysis", "風險分析"]],
    options: [
      "No, all WTO Members are legally forced to adopt exact international standards",
      "Yes, provided there is scientific justification (sufficient scientific evidence) and it is based on a proper risk analysis (Art. 3.3)",
      "Yes, without providing any scientific evidence as long as the measure is non-discriminatory",
      "Yes, but only after obtaining a 3/4 waiver from the Ministerial Conference"
    ],
    answer: 1,
    expPlain: "SPS 沒逼各國一定要降標準（鼓勵一致但不強迫）：照國際標準做就「推定符合 SPS（3.2）」；但如果你想要「比國際標準更嚴格（3.3）」，完全可以，只要拿出「足夠的科學證據」並做「風險分析（評估＋管理）」證明正當性！",
    expTrap: "選項 A（強迫照國際標準）跟 C（不用科學證據就能變嚴）都各錯一半！",
    expEn: "Under SPS Article 3.3, Members may adopt a higher level of sanitary or phytosanitary protection than international standards if there is scientific justification based on a risk assessment."
  },
  {
    id: "q077",
    module: 13,
    pages: "p. 236–238, 300",
    isHighlighted: false,
    tags: ["Risk Assessment vs. Management", "SPS Art. 5.1 & 5.7"],
    question: "Which statement accurately distinguishes RISK ASSESSMENT from RISK MANAGEMENT and describes provisional measures under SPS Article 5?",
    plainQuestion: "這題在問：「風險評估」跟「風險管理」怎麼區分？另外科學證據不足時（Art. 5.7）怎麼辦？",
    keywords: [["risk assessment", "風險評估（科學驗證）"], ["risk management", "風險管理（政策制訂）"], ["provisional measures (Art. 5.7)", "暫時性措施"]],
    options: [
      "Each Member must conduct its own laboratory risk assessment and may never rely on international organizations' assessments",
      "Risk assessment is a scientific process evaluating actual specific risks (and may rely on other Members' or international assessments); risk management is a policy process; Art. 5.7 allows provisional measures when scientific evidence is insufficient",
      "Theoretical scientific uncertainty alone is sufficient to satisfy a risk assessment under Art. 5.1",
      "When scientific evidence is insufficient, Members are strictly forbidden from taking any precautionary SPS action"
    ],
    answer: 1,
    expPlain: "一句話分清楚：風險評估＝「科學家的工作」（證明『真正的、特定型態』風險，可質可量，也可借用他國或國際組織的報告！）；風險管理＝「政策決定者的工作」（考量社會偏好與成本效益、把貿易限制降到最低）。如果科學證據真的不夠，Art. 5.7 允許先採「暫時性措施」！",
    expTrap: "選項 A 錯（Art. 5.1 不要求一定要『自行』做評估）；選項 C 錯（風險評估不能只是「理論上不確定性」，必須證明真正風險）。",
    expEn: "Risk assessment is a scientific evaluation of actual, specific risks (Members may rely on external assessments); risk management is policy-making; and Art. 5.7 permits provisional measures where scientific evidence is insufficient."
  },

  // ==================== MODULE 14 (p. 239–261) ====================
  {
    id: "q078",
    module: 14,
    pages: "p. 240–243",
    isHighlighted: false,
    tags: ["Dumping", "WTO Attitude", "GATT Art. VI"],
    question: "What is the WTO's legal stance toward 'dumping' (exporting a product below its normal value)?",
    plainQuestion: "這題在問：WTO 法律對於「傾銷（出口價低於正常價值）」本身是什麼態度？",
    keywords: [["dumping", "傾銷"], ["private enterprise conduct", "廠商私人行為"], ["material injury", "實質損害"]],
    options: [
      "Dumping is strictly prohibited per se as a violation of WTO law by the exporting government",
      "Importing Members may bring a direct WTO dispute against the private foreign company engaged in dumping",
      "Dumping is allowed only for agricultural goods from developing countries",
      "Dumping is private enterprise conduct and is NOT prohibited per se; it is condemnable only if it causes (or threatens) material injury to the importing Member's domestic industry, allowing unilateral anti-dumping remedies"
    ],
    answer: 3,
    expPlain: "這題超多小白會選錯！因為 WTO 規範原則上只綁「政府行為」，而傾銷是「私人企業」的低價策略，所以 WTO 並「不直接禁止」傾銷！只有當傾銷造成進口國國內產業「實質損害」且具因果關係時，進口國政府才可以依 GATT Art. VI 單邊課徵反傾銷稅。",
    expTrap: "千萬別選 A（傾銷本身不當然違法）或 B（WTO 不能告私人企業）！",
    expEn: "Because dumping is private business conduct, WTO law does not prohibit it per se. It is condemnable only when it causes or threatens material injury to domestic industry, permitting unilateral anti-dumping measures under GATT Article VI."
  },
  {
    id: "q079",
    module: 14,
    pages: "p. 245–249",
    isHighlighted: false,
    tags: ["Normal Value", "Ex-Factory Level", "ADA Art. 2"],
    question: "Under Article 2 of the Anti-Dumping Agreement, how is 'normal value' primarily determined, and at what level of trade should normal value and export price be compared?",
    plainQuestion: "這題在問：反傾銷調查中，「正常價值」原則上怎麼找？跟出口價格比較時，應該拉齊到哪一個階段來比才公平？",
    keywords: [["normal value", "正常價值"], ["ordinary course of trade", "常規交易"], ["ex-factory level", "出廠階段"]],
    options: [
      "Retail price in the importing country; compared at the retail shelf level",
      "Lowest price sold to related affiliated companies; compared at the border CIF level",
      "Comparable price of the like product sold for domestic consumption in the exporting country in the ordinary course of trade; compared at the ex-factory level",
      "World average market price published by the WTO; compared annually"
    ],
    answer: 2,
    expPlain: "正常價值就是「同類產品在出口國自己國內『常規交易』（排除低於成本或關係人交易）的內銷價」；而且為了公平起見，要把運費、稅費、銷售條件差異都扣調乾淨，統一拉回「出廠階段（ex-factory level）」來比！",
    expTrap: "關係人交易或低於成本的賤賣不屬於「常規交易（ordinary course of trade）」，不能拿來算正常價值。",
    expEn: "Normal value is primarily the domestic consumption price of the like product in the exporting country in the ordinary course of trade, compared fairly against export price at the ex-factory level (Art. 2.4)."
  },
  {
    id: "q080",
    module: 14,
    pages: "p. 250",
    isHighlighted: false,
    tags: ["Dumping Margin", "ADA Art. 2.4.2"],
    question: "Under Article 2.4.2 of the Anti-Dumping Agreement, when may an investigating authority compare a WEIGHTED-AVERAGE normal value against INDIVIDUAL (transaction-by-transaction) export prices?",
    plainQuestion: "這題在問：計算傾銷差額時，什麼情況下主管機關才可以使用第三種方法「加權平均正常價值 vs 逐筆出口交易價格」？",
    keywords: [["weighted-average", "加權平均"], ["transaction-by-transaction", "逐筆交易"], ["pattern of export prices", "出口價格模式顯著價差"]],
    options: [
      "Only when there is a pattern of export prices differing significantly among different purchasers, regions, or time periods, and the authority explains why the two normal methods cannot account for it",
      "At any time, as the default primary method for all investigations",
      "Only when the exporting country is a non-market economy",
      "Never; Article 2.4.2 strictly prohibits asymmetrical comparisons"
    ],
    answer: 0,
    expPlain: "平常只能對稱比較（平均對平均、或逐筆對逐筆）；只有抓到出口商搞「針對性傾銷」（對特定買家、特定地區或特定時段呈現顯著價差），而且主管機關能說明為何前兩種方法抓不出來時，才破例允許用「加權平均正常價對逐筆出口價」！",
    expTrap: "這種不對稱算法是「例外第三法」，不是預設方法（選項 B 錯）。",
    expEn: "Weighted-average-to-transaction comparison is permitted exceptionally under ADA Article 2.4.2 when export prices differ significantly across purchasers, regions, or time periods and symmetrical methods cannot take those differences into account."
  },
  {
    id: "q081",
    module: 14,
    pages: "p. 251–254",
    isHighlighted: false,
    tags: ["Domestic Industry", "Non-Attribution", "Threat of Injury"],
    question: "Under Article 3.5 of the Anti-Dumping Agreement, what does the 'non-attribution' requirement oblige investigating authorities to do?",
    plainQuestion: "這題在問：反傾銷協定第 3.5 條因果關係裡的「非歸屬要件（non-attribution）」要求主管機關做到什麼？",
    keywords: [["non-attribution", "非歸屬要件"], ["causation", "因果關係"], ["other known factors", "其他已知因素"]],
    options: [
      "Examine any known factors other than dumped imports that are injuring the domestic industry at the same time, and NOT attribute the injury caused by those other factors to dumped imports",
      "Attribute all domestic industry losses automatically to dumped imports once dumping is found",
      "Exclude non-dumped imports from all trade statistics",
      "Prove that dumped imports are the sole and exclusive cause of domestic injury"
    ],
    answer: 0,
    expPlain: "白話說就是「冤有頭債有主，不能亂牽拖」！如果國內產業虧錢同時是因為景氣差、消費習慣改變或自家技術落後，調查機關必須把這些「其他已知因素」造成的傷害區分開來，絕對不能全部算在傾銷頭上！",
    expTrap: "選項 B 跟非歸屬原則完全相反；選項 D 過頭了（不需要證明傾銷是唯一原因，但不能把別的原因混算進去）。",
    expEn: "Under ADA Article 3.5 (non-attribution), authorities must examine other known factors injuring the domestic industry simultaneously and ensure injury caused by those other factors is not attributed to dumped imports."
  },
  {
    id: "q082",
    module: 14,
    pages: "p. 255–261",
    isHighlighted: false,
    tags: ["Provisional Measures", "Price Undertakings", "Lesser Duty Rule"],
    question: "Which of the following accurately states the timing and rules for Anti-Dumping measures under Articles 7, 8, and 9 of the ADA?",
    plainQuestion: "這題在問：關於三種反傾銷措施（暫時性措施、價格具結、終局反傾銷稅）的時間門檻與規則，哪一項完全正確？",
    keywords: [["60 days", "展開調查滿60日後"], ["4 months", "不逾4個月"], ["price undertaking", "價格具結"], ["lesser duty rule", "較低稅額原則"]],
    options: [
      "Provisional measures may be imposed immediately on Day 1 of an investigation for up to 2 years",
      "Exporters can be legally forced into price undertakings before any preliminary determination",
      "Provisional measures cannot be applied sooner than 60 days after initiation and generally last no longer than 4 months; price undertakings are voluntary after a preliminary affirmative determination; a lesser duty is encouraged if sufficient to remove injury",
      "Definitive anti-dumping duties must always be set higher than the dumping margin to deter future dumping"
    ],
    answer: 2,
    expPlain: "一次記住反傾銷三大措施關鍵數字：① 暫時性措施：展開調查滿「60 天」後才能課，原則不超過「4 個月」（出口商要求可至 6 個月；審查較低稅額可為 6/9 個月）；② 價格具結：初步肯定認定後「自願」約定漲價，若最後認定沒傾銷則自動失效；③ 終局稅：絕不能超過傾銷差額，若低於差額就能消除損害則鼓勵課較低稅！",
    expTrap: "選項 B（價格具結必須是自願且在初步認定後）跟 D（反傾銷稅絕對『不能』超過傾銷差額）都是必考陷阱！",
    expEn: "Provisional measures require at least 60 days from initiation and normally max out at 4 months (Art. 7); price undertakings are voluntary after a preliminary affirmative determination (Art. 8); and definitive duties cannot exceed the dumping margin, with a lesser duty encouraged (Art. 9.1)."
  },

  // ==================== MODULE 15 (p. 262–280) ====================
  {
    id: "q083",
    module: 15,
    pages: "p. 262, 264–267",
    isHighlighted: false,
    tags: ["SCM Art. 1.1", "Conferring a Benefit", "Recipient Perspective"],
    question: "Under Article 1.1 of the SCM Agreement, how is the existence of 'conferring a benefit' determined when a government provides a loan or purchases goods from a company?",
    plainQuestion: "這題在問：依補貼協定（SCM）第 1.1 條，怎麼判斷政府的貸款或採購到底有沒有「給予利益（conferring a benefit）」？",
    keywords: [["conferring a benefit", "給予利益"], ["recipient's perspective", "受領人觀點"], ["market benchmark", "市場行情基準"]],
    options: [
      "By measuring whether the transaction incurred a net budgetary cost to the government",
      "Only direct cash grants count as conferring a benefit; loans and equity infusions never count",
      "Any financial interaction between a government and a private firm automatically confers a benefit",
      "From the RECIPIENT'S perspective using the MARKET as a benchmark—i.e., whether the recipient receives terms more favorable than available in the market"
    ],
    answer: 3,
    expPlain: "超經典考題！判斷有沒有給好處，「不是」看政府自己有沒有賠錢（cost to government），而是站在「受領人（企業）」的角度，跟「市場行情」比一比：如果市場借錢利率 5%，政府借你 1%，你就拿到了優於市場的利益！",
    expTrap: "選項 A（以政府成本為標準）是簡報 p. 267 明確點出來「不是這樣判斷」的經典干擾選項！",
    expEn: "Under SCM Article 1.1, whether a financial contribution confers a benefit is determined from the recipient's perspective against a market benchmark—not by the cost to the government."
  },
  {
    id: "q084",
    module: 15,
    pages: "p. 268–270",
    isHighlighted: false,
    tags: ["Specificity", "SCM Art. 2", "De Facto Specificity"],
    question: "Why does the SCM Agreement require 'specificity' (Art. 2), and which of the following is TRUE about specificity?",
    plainQuestion: "這題在問：為什麼補貼協定要求具備「特定性（specificity）」？關於特定性的分類與認定，哪項說法正確？",
    keywords: [["specificity", "特定性"], ["de jure and de facto", "法律上與事實上"], ["enterprise / industry / regional", "企業／產業／區域"]],
    options: [
      "WTO regulates ALL government spending including general public roads and schools",
      "Only specific subsidies (enterprise, industry, regional, or prohibited subsidies) are regulated, and specificity covers BOTH de jure and de facto specificity",
      "If a subsidy law appears neutral on paper, it can never be found specific in fact",
      "Regional subsidies offered to a specific province are never considered specific"
    ],
    answer: 1,
    expPlain: "WTO 不管政府修一般馬路、蓋公立學校這種人人受惠的支出；它只管「偏心給特定對象」的 4 種特定補貼（特定企業、特定產業、特定區域、以及自動推定特定性的禁止補貼）！就算法律字面寫誰都能申請，實際上只發給少數企業（de facto 事實上特定性）照樣受規範！",
    expTrap: "選項 C 錯（SCM Art. 2.1 明確包含事實上特定性）；選項 D 錯（針對境內特定區域生產者就是『區域特定性』，Art. 2.2）。",
    expEn: "SCM disciplines apply only to specific subsidies (enterprise, industry, regional, and prohibited subsidies) and encompass both de jure and de facto specificity."
  },
  {
    id: "q085",
    module: 15,
    pages: "p. 263, 271–272",
    isHighlighted: false,
    tags: ["Prohibited Subsidies", "Actionable Subsidies", "SCM Art. 3 & 5"],
    question: "Under Article 3 of the SCM Agreement, which TWO types of subsidies are strictly PROHIBITED ('red-light' subsidies)?",
    plainQuestion: "這題在問：SCM 協定第 3 條紅燈區「絕對禁止」的是哪兩種補貼？",
    keywords: [["prohibited subsidies", "禁止補貼"], ["export performance", "以出口表現為條件"], ["import substitution", "進口替代（使用國貨）"]],
    options: [
      "Research & development subsidies and environmental compliance subsidies",
      "All loans provided by state-owned banks regardless of interest rate",
      "Regional infrastructure subsidies and agricultural crop insurance",
      "Export subsidies (contingent upon export performance) and import substitution subsidies (contingent upon the use of domestic over imported goods)"
    ],
    answer: 3,
    expPlain: "紅燈區兩種直接出局：①「出口補貼」（你出口越多我發越多獎金／退稅）；②「進口替代補貼」（你買國產零件我就補助你）。這兩種扭曲貿易太嚴重，連損害都不用證明就直接禁止！",
    expTrap: "其他一般具有特定性的國內補貼多屬於黃燈「可控訴補貼（actionable）」，必須另外證明造成負面影響（損害、利益減損或嚴重侵害）。",
    expEn: "SCM Article 3 strictly prohibits (1) export subsidies (contingent in law or fact upon export performance) and (2) import substitution subsidies (contingent upon using domestic over imported goods)."
  },
  {
    id: "q086",
    module: 15,
    pages: "p. 278–280",
    isHighlighted: false,
    tags: ["Dumping vs. Subsidies", "Multilateral vs. Unilateral"],
    question: "What is a major difference in REMEDIES between dumping (Anti-Dumping Agreement) and subsidies (SCM Agreement)?",
    plainQuestion: "這題在問：「傾銷」跟「補貼」在「救濟途徑」上最大的差別是什麼？",
    keywords: [["multilateral remedy", "多邊救濟（WTO提告）"], ["unilateral remedy", "單邊救濟（課反傾銷／平衡稅）"], ["government conduct", "政府行為"]],
    options: [
      "Dumping is private conduct permitting ONLY unilateral remedies (anti-dumping measures), whereas subsidies are government conduct permitting BOTH multilateral remedies (SCM Arts. 4/7) AND unilateral countervailing measures",
      "Dumping allows multilateral WTO remedies, whereas subsidies allow only unilateral duties",
      "Neither dumping nor subsidies allows provisional measures or undertakings",
      "Countervailing duties may be imposed without proving injury or causation"
    ],
    answer: 0,
    expPlain: "抓準核心差別：傾銷是「廠商」搞的，WTO 不能直接叫廠商改，所以受害國只能自己課稅（「僅可單邊救濟」）；補貼是「政府」發的，所以受害國除了自己課平衡稅（單邊救濟），還能直接告上 WTO 逼對方政府撤銷補貼（「多邊救濟」）！",
    expTrap: "選項 D 錯——走單邊課徵平衡稅（CVD）前，一樣必須證明「補貼＋損害＋因果關係」（Art. 11.2）。",
    expEn: "Because dumping is private conduct, only unilateral remedies exist; because subsidies are government actions, affected Members may pursue both multilateral remedies (SCM Arts. 4/7) and unilateral countervailing measures."
  },
  {
    id: "q087",
    module: 15,
    pages: "p. 274–277",
    isHighlighted: false,
    tags: ["Actionable Subsidies", "Adverse Effects", "Like Product"],
    question: "Under Article 5 of the SCM Agreement, which three 'adverse effects' make an actionable subsidy challengeable by another WTO Member?",
    plainQuestion: "這題在問：依 SCM 第 5 條，可控訴補貼造成哪三種「負面影響」時，他國可以提起控訴？",
    keywords: [["adverse effects", "負面影響"], ["nullification or impairment", "利益之喪失或減損"], ["serious prejudice", "嚴重損害利益"]],
    options: [
      "Price inflation, currency depreciation, and labor shortages",
      "Injury to another Member's domestic industry; nullification or impairment of GATT benefits; or serious prejudice (or threat thereof) to another Member's interests",
      "Only total bankruptcy of domestic firms in the importing country",
      "Violation of domestic environmental standards, consumer complaints, and tariff escalation"
    ],
    answer: 1,
    expPlain: "可控訴補貼（黃燈）三種負面影響：① 害到他國國內產業（實質損害、之虞或阻礙產業建立）；② 讓別國基於 GATT 原本拿到的好處喪失或減損；③ 對他國利益造成嚴重危害（serious prejudice）或之虞。",
    expTrap: "注意簡報 p. 274 提醒：在補貼損害認定中，「同類產品」的概念比一般情形更狹窄、門檻較高。",
    expEn: "Under SCM Article 5, actionable subsidies cause adverse effects through (1) injury to domestic industry, (2) nullification or impairment of GATT benefits, or (3) serious prejudice (or threat thereof) to another Member's interests."
  },

  // ==================== MODULE 16 (p. 281–297) ====================
  {
    id: "q088",
    module: 16,
    pages: "p. 281, 285–286",
    isHighlighted: false,
    tags: ["Safeguards", "Unforeseen Developments", "Argentina—Footwear"],
    question: "In Argentina—Footwear (EC), what crucial requirement from GATT Article XIX did the Appellate Body hold STILL applies alongside the WTO Agreement on Safeguards?",
    plainQuestion: "這題在問：在阿根廷鞋類案中，雖然防衛協定沒寫，上訴機構還是堅持必須同時證明 GATT 第 19 條的哪一個要件？",
    keywords: [["unforeseen developments", "不可預見之發展"], ["Argentina—Footwear (EC)", "阿根廷鞋類案"], ["cumulative application", "同時適用"]],
    options: [
      "Proof that the exporting government provided prohibited export subsidies",
      "Proof that exporting firms engaged in predatory pricing below normal value",
      "Proof that the import surge resulted from 'unforeseen developments' and the effect of GATT obligations",
      "Prior approval by a two-thirds majority of the General Council"
    ],
    answer: 2,
    expPlain: "因為 GATT 第 19 條跟防衛協定沒有衝突，所以要「同時適用」！雖然烏拉圭回合寫的防衛協定漏掉了這句，上訴機構仍要求啟動防衛措施必須證明進口暴增是源於關稅減讓當時無法預見的「不可預見之發展（unforeseen developments）」！",
    expTrap: "選項 A（補貼）與 B（傾銷）都是針對『不公平貿易』，而防衛措施針對的是『公平貿易』！",
    expEn: "In Argentina—Footwear (EC), the Appellate Body held that GATT Article XIX and the Safeguards Agreement apply cumulatively, so Members must still demonstrate 'unforeseen developments.'"
  },
  {
    id: "q089",
    module: 16,
    pages: "p. 285, 287–288",
    isHighlighted: false,
    tags: ["Grey-Area Measures", "Duration 4/8 Years"],
    question: "What is the maximum initial duration and total extended duration of a safeguard measure (Art. 7), and how does the Safeguards Agreement treat 'grey-area measures' (VERs, VRAs, OMAs)?",
    plainQuestion: "這題在問：防衛措施最長可以實施幾年（含展延）？另外防衛協定對 VERs、VRAs、OMAs 等「灰色領域措施」怎麼規定？",
    keywords: [["4 years / 8 years", "4年／總計不超過8年"], ["grey-area measures", "灰色領域措施"], ["prohibited", "禁止"]],
    options: [
      "Initial max 2 years (total 4 years); grey-area measures are permitted if notified",
      "Indefinite duration as long as imports remain high; VERs are preferred over tariffs",
      "Initial max 4 years (total max 8 years with extension if necessary and industry is adjusting); grey-area measures (VERs, VRAs, OMAs) are PROHIBITED",
      "Initial max 10 years; OMAs are allowed for steel and textiles"
    ],
    answer: 2,
    expPlain: "記住防衛措施只是暫時喘息的「安全瓣」：原則不超過「4 年」，若證明仍有必要且國內產業確實在進行調整，展延後總計絕不能超過「8 年」！至於躲避補償又挑國家打的灰色領域措施（VERs、VRAs、OMAs）一律禁止！",
    expTrap: "別把防衛措施的 4/8 年跟 RTA 過渡協定的 10 年或 TRIPS 專利的 20 年搞混！",
    expEn: "Safeguard measures may last up to 4 years initially and no more than 8 years total upon justified extension (Art. 7). Grey-area measures (VERs, VRAs, OMAs) are prohibited."
  },
  {
    id: "q090",
    module: 16,
    pages: "p. 289–291",
    isHighlighted: false,
    tags: ["Safeguards MFN", "Exceptions", "Compensation"],
    question: "Under Article 2.2 of the Safeguards Agreement, safeguard measures must generally be applied to imports irrespective of source (MFN basis). Which TWO exceptions allow selective application or exemption?",
    plainQuestion: "這題在問：防衛措施原則上要「不分來源國（MFN）」一體適用，但防衛協定開了哪兩個例外？",
    keywords: [["irrespective of source", "不論來源國（不歧視）"], ["quota modulation (Art. 5.2(b))", "配額比例異常暴增例外"], ["developing countries (Art. 9.1)", "開發中國家排除"]],
    options: [
      "Exempting all RTA partners and targeting only non-market economies",
      "There are zero exceptions to MFN under the Safeguards Agreement",
      "Targeting only countries with a bilateral trade surplus, AND exempting agricultural goods",
      "Quota modulation where imports from certain Members surged disproportionately (Art. 5.2(b)), AND exempting products originating in developing countries (Art. 9.1)"
    ],
    answer: 3,
    expPlain: "因為防衛措施打的是無辜的「公平貿易」，原則必須對所有國家一視同仁（不可挑特定國家打），還要談補償！唯二例外：① 採「配額」方式時，若有明白證據顯示某特定國進口暴增比例遠大於總進口（Art. 5.2(b)）；② 依 Art. 9.1 不應針對「開發中國家」產品適用。",
    expTrap: "反傾銷和平衡稅是針對特定國家／廠商的，但防衛措施原則上是「不分來源國（MFN）」！",
    expEn: "Safeguards generally apply on an MFN basis (Art. 2.2), with two exceptions: quota modulation for disproportionate surges from specific Members (Art. 5.2(b)) and exemption of developing country Members (Art. 9.1)."
  },
  {
    id: "q091",
    module: 16,
    pages: "p. 292–297",
    isHighlighted: false,
    tags: ["Three Remedies Comparison", "Serious Injury"],
    question: "Comparing Anti-Dumping, Subsidies/CVM, and Safeguards (Slide p. 297), which statement is CORRECT?",
    plainQuestion: "這題在問：對照「反傾銷、補貼平衡稅、防衛措施」三大貿易救濟制度（簡報 p. 297 總表），哪一項敘述完全正確？",
    keywords: [["fair vs. unfair trade", "公平貿易 vs 不公平貿易"], ["serious injury vs. material injury", "嚴重損害 vs 實質損害"], ["forms of measures", "採行措施"]],
    options: [
      "Safeguards target FAIR trade, require a stricter 'serious injury' threshold (with recent/sudden/sharp/significant import increase), allow tariff hikes or QRs, and require compensation to affected exporters",
      "All three target unfair trade practices and require the exact same 'material injury' threshold",
      "Safeguards can ONLY be imposed as tariffs and may never take the form of quantitative restrictions",
      "Anti-dumping requires proving 'serious injury,' whereas safeguards require only 'material injury'"
    ],
    answer: 0,
    expPlain: "這張 p. 297 比較表是期末考黃金考點！防衛措施與另外兩者三大不同：① 對象是『公平貿易』；② 門檻是更嚴格的『嚴重損害（serious injury）』；③ 形式不限關稅，也可以用「數量限制」，但因為人家沒作弊，所以要給受影響出口國「補償」！",
    expTrap: "選項 D 把 `serious injury`（防衛）跟 `material injury`（反傾銷／補貼）講反了，千萬別中計！",
    expEn: "Unlike anti-dumping and CVMs (unfair trade, material injury), safeguards address FAIR trade surges, demand a higher 'serious injury' standard, may use tariffs or QRs, and require compensation."
  },
  {
    id: "q092",
    module: 16,
    pages: "p. 282–284",
    isHighlighted: false,
    tags: ["China Accession Protocol", "Transitional Safeguard"],
    question: "Under China's WTO Accession Protocol, the Transitional Product-Specific Safeguard Mechanism allowed WTO Members to limit Chinese imports causing market disruption for how many years after accession?",
    plainQuestion: "這題在問：中國 WTO 入會議定書裡特別訂的「過渡性特定產品防衛機制」，在入會後幾年終止適用？",
    keywords: [["Transitional Product-Specific Safeguard", "過渡性特定產品防衛機制"], ["market disruption", "市場擾亂"], ["12 years", "12年（至2013）"]],
    options: [
      "5 years after accession",
      "12 years after accession (until 2013)",
      "8 years after accession",
      "20 years after accession"
    ],
    answer: 1,
    expPlain: "簡報 p. 282–284 特別節錄了這段條文：中國入會議定書允許其他會員在發生「市場擾亂」且 60 天諮商不成時，單獨針對中國產品撤回減讓或設限，並於入會滿「12 年（西元 2013 年）」後終止！",
    expTrap: "注意這條是「60 天諮商期＋12 年落日條款」，別跟一般防衛措施的 4/8 年搞混。",
    expEn: "Section 16 of China's WTO Accession Protocol provided a Transitional Product-Specific Safeguard Mechanism for market disruption (with 60-day consultations) terminating 12 years after accession."
  },

  // ==================== MODULE 17 (p. 298–312) ====================
  {
    id: "q093",
    module: 17,
    pages: "p. 299, 303",
    isHighlighted: false,
    tags: ["Characteristics of Services", "Domestic Regulation"],
    question: "Why do barriers to trade in services primarily take the form of DOMESTIC REGULATIONS rather than border tariffs?",
    plainQuestion: "這題在問：為什麼服務貿易的主要障礙來自「國內規範」，而不是像貨品那樣在海關收「邊境關稅」？",
    keywords: [["non-storability", "不可儲存性"], ["intangible", "無形產品"], ["domestic regulations", "國內規範"]],
    options: [
      "Because GATS prohibits all governments from regulating service industries",
      "Because services are intangible and non-storable (produced and consumed simultaneously inside national territories) rather than physical goods crossing customs borders",
      "Because tariffs on services are already bound at 0% under GATT Article II",
      "Because services can only be traded electronically"
    ],
    answer: 1,
    expPlain: "剪頭髮、看醫生、做法律諮詢都是「無形的」而且具「不可儲存性（生產跟消費同時發生）」、多在國內境內進行，海關根本攔不到箱子來貼關稅，所以障礙自然來自國內的設立門檻、執照與法規！而且 GATS 並不反對各國為了正當目的管制服務業。",
    expTrap: "選項 A 錯——簡報 p. 303 特別強調：GATS 的目標「不在於解除服務業之管制」！",
    expEn: "Because services are intangible and non-storable (simultaneous production and consumption inside domestic markets), barriers arise mainly from domestic regulations rather than border tariffs; GATS does not aim to deregulate."
  },
  {
    id: "q094",
    module: 17,
    pages: "p. 302",
    isHighlighted: false,
    tags: ["GATS Four Modes", "Modes of Supply"],
    question: "A Taiwanese student travels to London to enroll in a university degree program, while a Japanese bank opens a physical branch office in Taipei. Which GATS Modes of Supply do these two examples represent respectively?",
    plainQuestion: "這題在問：「台灣學生去倫敦唸大學」和「日本銀行來台北開實體分行」，分別屬於 GATS 的哪兩種服務提供型態？",
    keywords: [["Mode 1: cross-border", "跨國提供"], ["Mode 2: consumption abroad", "海外消費"], ["Mode 3: commercial presence", "商業呈現"], ["Mode 4: natural persons", "自然人移動"]],
    options: [
      "Mode 1 (cross-border supply) and Mode 4 (presence of natural persons)",
      "Mode 4 (presence of natural persons) and Mode 1 (cross-border supply)",
      "Mode 3 (commercial presence) and Mode 2 (consumption abroad)",
      "Mode 2 (consumption abroad) and Mode 3 (commercial presence)"
    ],
    answer: 3,
    expPlain: "用「誰移動」一秒秒殺四模式：人都沒動、服務自己飛過去（線上課程）＝Mode 1；『消費者』出國去花錢（留學、觀光）＝Mode 2；外商『公司』來設分行／子公司＝Mode 3；外國『個人專家』飛來出差提供服務＝Mode 4！",
    expTrap: "最常搞混的是 Mode 2（消費者出國）vs Mode 4（服務提供者出國）——學生去英國花錢上課是消費者，所以是 Mode 2！",
    expEn: "A student studying abroad is Mode 2 (consumption abroad), and a foreign bank opening a local branch is Mode 3 (commercial presence)."
  },
  {
    id: "q095",
    module: 17,
    pages: "p. 304–306",
    isHighlighted: false,
    tags: ["GATS Art. XVI:2", "Market Access Limitations"],
    question: "Which of the following is NOT one of the six types of Market Access limitations prohibited (when committed) under GATS Article XVI:2?",
    plainQuestion: "這題在問：下列哪一項「不屬於」GATS 第 16 條第 2 項列舉的六大市場進入障礙？",
    keywords: [["GATS Art. XVI:2", "服務市場進入障礙"], ["maximum quantitative limits", "最高數量限制"], ["professional qualification", "專業執照／資格"]],
    options: [
      "Limiting the maximum number of foreign banks allowed to operate in the country",
      "Requiring foreign service suppliers to form a joint venture with a local company",
      "Requiring all engineers to pass a professional licensing exam or hold minimum quality qualifications",
      "Capping foreign equity participation in telecom companies at 49%"
    ],
    answer: 2,
    expPlain: "簡報 p. 306 超級考點！GATS Art. XVI:2 只管「4 種『最高』數量限制（家數、金額、據點、人數）＋ 法律組織／合資限制 ＋ 外資比例上限」。至於服務「品質」、語言要求、專業證照（如工程師執照）以及「最低」門檻，都『不是』Art. XVI:2 的市場進入障礙（歸 Art. VI 國內規章管）！",
    expTrap: "看到「要求考工程師執照」或「最低資本額」感覺像障礙，但它們不是 Art. XVI:2 的六大市場進入障礙！",
    expEn: "GATS Article XVI:2 covers four types of MAXIMUM quantitative limits, legal entity/joint-venture requirements, and foreign equity caps. Service quality, professional licensing/qualifications, and minimum requirements fall outside Art. XVI:2."
  },
  {
    id: "q096",
    module: 17,
    pages: "p. 307–311",
    isHighlighted: false,
    tags: ["Specific Commitments", "None vs. Unbound"],
    question: "In a WTO Member's GATS Schedule of Specific Commitments, what do the entries 'None' and 'Unbound' mean in the Market Access column?",
    plainQuestion: "這題在問：在 GATS 特定承諾表的市場進入欄位裡，填寫 `None` 和 `Unbound` 各代表什麼意思？",
    keywords: [["None", "無限制（完全承諾開放）"], ["Unbound", "無拘束（不作承諾）"], ["Schedule of Specific Commitments", "特定承諾表"]],
    options: [
      "'None' means FULL commitment (no Article XVI:2 limitations), while 'Unbound' means NO commitment (the Member retains freedom to impose restrictions)",
      "'None' means NO market access is allowed (closed market), while 'Unbound' means full free-market openness",
      "'None' applies only to horizontal commitments, while 'Unbound' applies only to Mode 2",
      "Both 'None' and 'Unbound' legally prohibit the Member from adopting any domestic regulations"
    ],
    answer: 0,
    expPlain: "小白最容易看反的字！欄位標題是「市場進入之『限制（Limitations）』」，所以填 **None**＝「**沒有**限制」＝完全開放承諾；填 **Unbound**＝「**不受**拘束」＝不承諾，保留隨時設限的自由！",
    expTrap: "選項 B 正是照字面直覺猜錯的經典陷阱——記住欄位問的是「有什麼『限制』？」回答 None 就是沒限制！",
    expEn: "Because the GATS Schedule column lists 'Limitations on Market Access,' entering 'None' indicates a full commitment (no restrictions), whereas 'Unbound' means no commitment is made."
  },
  {
    id: "q097",
    module: 17,
    pages: "p. 308–309, 312",
    isHighlighted: false,
    tags: ["Horizontal Commitments", "Mode 2 vs. Mode 4"],
    question: "In GATS negotiations and Schedules, what is the function of 'horizontal commitments,' and which Mode of Supply typically faces the MOST restrictions versus the FEWEST?",
    plainQuestion: "這題在問：特定承諾表裡的「水平承諾」有何功能？實務上哪種服務型態限制「最多」，哪種限制「最少」？",
    keywords: [["horizontal commitments", "水平承諾"], ["standstill binding", "維持現狀拘束"], ["Mode 2 vs. Mode 4", "海外消費 vs 自然人移動"]],
    options: [
      "Horizontal commitments apply across all listed sectors to avoid repetition; Mode 4 (natural persons) faces the MOST restrictions while Mode 2 (consumption abroad) faces the FEWEST",
      "Horizontal commitments apply only to financial services; Mode 2 faces the most restrictions",
      "Horizontal commitments replace MFN obligations; Mode 4 is completely unrestricted worldwide",
      "Horizontal commitments bind only Mode 1 electronic commerce"
    ],
    answer: 0,
    expPlain: "「水平承諾」就像統一寫在開頭的共同條款，適用表內所有部門、省得每個部門重複抄寫。談判現狀上，各國最不在意自己人出國花錢（Mode 2 海外消費幾乎無限制），但最怕外國勞工搶飯碗，所以 Mode 4（自然人移動）限制最多！",
    expTrap: "記住：Mode 2 最鬆（難管也沒必要管），Mode 4 最嚴（怕衝擊國內勞動市場）。",
    expEn: "Horizontal commitments apply to all scheduled sectors to avoid repetition. In practice, Mode 2 (consumption abroad) has the fewest restrictions, while Mode 4 (movement of natural persons) faces the most."
  },

  // ==================== MODULE 18 (p. 313–344) ====================
  {
    id: "q098",
    module: 18,
    pages: "p. 314, 317–319",
    isHighlighted: false,
    tags: ["TRIPS Precursors", "North-South Trade-Off"],
    question: "Which two pre-existing international IP conventions served as major precursors to the TRIPS Agreement, and what did the 'South' (developing countries) gain in the North-South trade-off?",
    plainQuestion: "這題在問：TRIPS 的兩大歷史前身公約是哪兩個？在南北談判交換中，開發中國家（南方）換到了什麼好處？",
    keywords: [["Paris Convention (1883)", "巴黎公約（工業財產）"], ["Berne Convention (1886)", "伯恩公約（著作權）"], ["North-South trade-off", "南北交換"]],
    options: [
      "Havana Charter and Kyoto Convention; the South gained permanent exemption from all patent laws",
      "Vienna Convention and Chicago Convention; the South gained free patent licenses forever",
      "Paris Convention (1883, industrial property) and Berne Convention (1886, literary/artistic works); the South gained multilateral dispute settlement, minimum-only standards, and 5–11 year transitional periods",
      "Bretton Woods Agreements; the South gained veto power over TRIPS Council decisions"
    ],
    answer: 2,
    expPlain: "兩大前身：1883 巴黎公約（專利／商標等工業財產）＋ 1886 伯恩公約（文學藝術著作權）。南北交換：北方拿到全球統一「最低保護標準」；南方換到「不能單邊制裁（走多邊爭端解決）」、「不強迫超過最低標準」、以及「5～11 年過渡期」！",
    expTrap: "TRIPS 是「最低標準（minimum standards）」協定——各國可以保護得更嚴，但沒義務比 TRIPS 更高。",
    expEn: "TRIPS built upon the 1883 Paris Convention and 1886 Berne Convention. In the North-South bargain, developing nations gained multilateral dispute settlement, minimum-only obligations, and 5–11 year transitional periods."
  },
  {
    id: "q099",
    module: 18,
    pages: "p. 321–324",
    isHighlighted: false,
    tags: ["TRIPS Art. 27", "Patentability", "Micro-organisms"],
    question: "Under TRIPS Article 27.3(b), which of the following MUST be eligible for patent protection (i.e., CANNOT be excluded from patentability)?",
    plainQuestion: "這題在問：依 TRIPS 第 27.3(b) 條，雖然有些生物項目可以排除專利，但下列哪一項「必須」給予專利保護（不可排除）？",
    keywords: [["patentability (Art. 27.1)", "可專利性要件"], ["micro-organisms", "微生物"], ["non-biological and microbiological processes", "非生物與微生物方法"]],
    options: [
      "Diagnostic, therapeutic, and surgical methods for treating humans or animals",
      "Higher plants and animals",
      "Essentially biological processes for the production of plants or animals",
      "Micro-organisms, as well as non-biological and microbiological processes"
    ],
    answer: 3,
    expPlain: "Art. 27.3 是生技專利超級必考條文！可以排除不給專利的是：① 人類動物診斷／治療／手術『方法』；② 動植物；③ 實質生物方法。但「但書中的例外」——**微生物（micro-organisms）**以及**非生物與微生物方法**——絕對『不能』排除，必須給專利！",
    expTrap: "條文寫 `other than micro-organisms`（微生物除外），意思是動植物可以不給專利，但「微生物一定要給」！",
    expEn: "While TRIPS Article 27.3 permits excluding diagnostic/therapeutic/surgical methods, plants/animals, and essentially biological processes, Members MUST grant patents for micro-organisms and non-biological/microbiological processes."
  },
  {
    id: "q100",
    module: 18,
    pages: "p. 326–327",
    isHighlighted: false,
    tags: ["TRIPS Art. 29 & 33", "Patent Duration", "Filing Date"],
    question: "Under TRIPS Articles 29 and 33, how long is the minimum duration of patent protection, from what date is it counted, and is indicating the 'best mode' mandatory?",
    plainQuestion: "這題在問：TRIPS 規定的專利最低保護期是幾年？從哪一天開始算？還有申請書揭露「最佳實施例（best mode）」是強制還是選擇性的？",
    keywords: [["20 years", "20年"], ["filing date", "申請日"], ["granting date", "核准日"], ["best mode", "最佳實施例"]],
    options: [
      "15 years from the granting date; indicating the best mode is strictly mandatory",
      "At least 20 years counted from the FILING date; Members MAY (optionally) require indicating the best mode",
      "20 years counted from the date the invention was first conceived; best mode is prohibited",
      "50 years from the filing date; disclosure is not required"
    ],
    answer: 1,
    expPlain: "兩個數字跟字眼記死：① 保護期自「申請日（filing date）」起算不得少於「20 年」（不是核准日！）；② Art. 29.1 強制要求清楚完整揭露讓熟習該技術者能做出來（`shall`），但「最佳實施例（best mode）」條文用的是 `may`（各國可自行決定要不要要求）！",
    expTrap: "選項 A 寫「從核准日（granting date）起算」是每年必出的經典陷阱！",
    expEn: "Under TRIPS Article 33, patent protection must last at least 20 years counted from the FILING date. Under Article 29.1, clear/complete disclosure is mandatory, whereas requiring the 'best mode' is optional ('may')."
  },
  {
    id: "q101",
    module: 18,
    pages: "p. 328–331",
    isHighlighted: false,
    tags: ["TRIPS Art. 28 & 30", "Bolar Exception", "Exhaustion"],
    question: "What is the 'Bolar' (early-working) exception under TRIPS Article 30?",
    plainQuestion: "這題在問：TRIPS 第 30 條底下最著名的「波拉例外（Bolar exception）」是什麼意思？",
    keywords: [["Bolar exception", "波拉例外／早期實施例外"], ["generic drug", "學名藥"], ["regulatory approval", "上市審查許可"]],
    options: [
      "Prohibiting all parallel imports of patented pharmaceuticals",
      "Allowing governments to revoke any pharmaceutical patent without judicial review",
      "Extending a patent's term by an extra 10 years for agricultural chemicals",
      "Allowing generic drug makers to initiate regulatory approval procedures BEFORE a patent expires so generic drugs can enter the market promptly upon expiration"
    ],
    answer: 3,
    expPlain: "超實用的生活概念！新藥上市要跑好幾年食藥署審查，如果學名藥廠一定要等到 20 年專利到期那天才准開始實驗送審，原廠等於變相多獨占好幾年。「波拉例外」允許學名藥廠在專利到期『之前』先做測試與跑上市審查，但不能提前開賣或違法囤貨！",
    expTrap: "波拉例外屬於 Art. 30 有限例外（不需付補償金），別跟 Art. 31 強制授權搞混。",
    expEn: "The Bolar (regulatory/early-working) exception under TRIPS Article 30 allows generic manufacturers to conduct testing and seek regulatory approval before patent expiration without infringing the patent."
  },
  {
    id: "q102",
    module: 18,
    pages: "p. 332–338",
    isHighlighted: false,
    tags: ["Compulsory Licensing", "TRIPS Art. 31", "Adequate Remuneration"],
    question: "Under TRIPS Article 31 (Compulsory Licensing), in which situations may the requirement of PRIOR negotiation with the patent holder be WAIVED, and what standard of remuneration applies?",
    plainQuestion: "這題在問：發放「強制授權（Art. 31）」時，什麼情況可以『跳過』事前向專利權人協商？另外給專利權人的補償標準用哪個英文詞？",
    keywords: [["compulsory licensing", "強制授權"], ["waived", "免除事前協商"], ["adequate remuneration", "適當補償"]],
    options: [
      "Prior authorization may be waived in cases of national emergency/extreme urgency, public non-commercial use, or anti-competitive practices (with prompt notification); remuneration must be 'adequate'",
      "Prior negotiation can NEVER be waived; remuneration must be 'full market value'",
      "Prior authorization is waived only for semiconductor patents; remuneration must be 'zero'",
      "Prior authorization is waived for any commercial export business; remuneration must be 'reasonable'"
    ],
    answer: 0,
    expPlain: "Art. 31 強制授權考點超集中：原則要先找專利權人談，但遇「國家緊急危難／極度緊急」、「非營利公用」、「反競爭行為」三大狀況可『免事前協商』（但還是要盡快通知專利權人）！補償用字是歐盟折衷版的 **adequate（適當）**，不是美國喊的 full 也不是印度喊的 reasonable！",
    expTrap: "注意強制授權還必須是「非專屬、不可單獨轉讓、主要供應國內市場（反競爭除外）」，且法院審查僅限於『法律效力』！",
    expEn: "Under TRIPS Article 31, prior negotiation may be waived for national emergency/extreme urgency, public non-commercial use, or anti-competitive practices (though the right-holder must still be notified), and remuneration must be 'adequate.'"
  },
  {
    id: "q103",
    module: 18,
    pages: "p. 339–340",
    isHighlighted: false,
    tags: ["TRIPS Art. 34", "Reversal of Burden of Proof", "Art. 32"],
    question: "Under TRIPS Article 34, when may a judicial authority order the DEFENDANT to prove that it used a different manufacturing process (reversal of burden of proof)?",
    plainQuestion: "這題在問：依 TRIPS 第 34 條，什麼樣的訴訟中法院可以把「舉證責任倒置」，要求『被告』自己證明沒侵權？",
    keywords: [["reversal of burden of proof", "舉證責任倒置"], ["process patent", "方法專利"], ["new product", "新產品"]],
    options: [
      "In any copyright or trademark infringement lawsuit",
      "In PROCESS patent litigation, if the product obtained by the patented process is 'new' OR there is a substantial likelihood it was made by the process and the patent owner cannot determine the actual process through reasonable efforts",
      "In all product patent lawsuits whenever the plaintiff is a multinational firm",
      "Only when the defendant refuses to pay a compulsory license fee"
    ],
    answer: 1,
    expPlain: "為什麼只有「方法專利」要舉證責任倒置？因為產品擺在眼前看得出來，但人家在自家工廠關起門用什麼『製程方法』做的，專利權人根本看不到！所以若做出的東西是「新產品」，或「極可能用該方法製造且原告盡合理努力仍查不到」，就改由被告自證清白（同時保護被告營業秘密）。",
    expTrap: "只適用於「方法專利（process patent）」，不是產品專利或著作權！",
    expEn: "TRIPS Article 34 allows reversing the burden of proof onto the defendant in PROCESS patent infringement cases if the obtained product is new, or if there is a substantial likelihood the patented process was used and the owner could not determine it despite reasonable efforts."
  },
  {
    id: "q104",
    module: 18,
    pages: "p. 341–343",
    isHighlighted: false,
    tags: ["Transitional Periods", "EMR", "Mailbox Art. 70.8–70.9"],
    question: "Which statement correctly describes TRIPS transitional periods (Arts. 65–66) and Exclusive Marketing Rights (EMRs, Art. 70.9)?",
    plainQuestion: "這題在問：關於 TRIPS 的「過渡期間」和藥品／農化品的「專屬行銷權（EMR）」，哪一個敘述是對的？",
    keywords: [["transitional periods", "過渡期間"], ["Exclusive Marketing Rights (EMR)", "專屬行銷權"], ["mailbox provision (Art. 70.8)", "信箱條款"]],
    options: [
      "EMRs granted broader rights than a patent, including preventing production for export",
      "Transitional periods also exempted developing countries from National Treatment and MFN obligations",
      "Developing countries had a 5-year transition (10 years for new product-patent tech like pharma), LDCs had 11 years, NT & MFN were NOT delayed, and EMRs lasted up to 5 years (or until patent grant/rejection, whichever shorter)",
      "Developing countries had to formally notify the WTO to claim transitional periods"
    ],
    answer: 2,
    expPlain: "這題把最後三頁（p. 341–343）精華全收齊：① 開發中國家 5 年（原無藥品等產品專利者 10 年）、LDCs 11 年，自動適用不須通知，但「NT 與 MFN 沒過渡期」立刻生效；② 針對藥品與農化品的 EMR 配合 1995/1/1 後的「信箱收件」，最長 5 年或到專利准駁止（較短者），權利比專利小（不能禁出口生產）。",
    expTrap: "選項 B（NT/MFN 不可延後）、A（EMR 權利比專利更有限）、D（過渡期自動適用不須通知）全都是簡報白紙黑字點出的陷阱！",
    expEn: "Developing countries received 5 years (10 for unpatented tech areas) and LDCs 11 years automatically, excluding NT/MFN. EMRs for pharmaceuticals/agrochemicals lasted 5 years after marketing approval or until patent grant/rejection (whichever shorter) and were narrower than patents."
  },

  // ==================== MODULE 19 (p. 345–364) ====================
  {
    id: "q105",
    module: 19,
    pages: "p. 346–347",
    isHighlighted: false,
    tags: ["DSU History", "Section 301", "3 Innovations"],
    question: "What were the THREE major institutional innovations introduced by the WTO Dispute Settlement Understanding (DSU) in response to unilateral trade sanctions such as US Section 301?",
    plainQuestion: "這題在問：烏拉圭回合為了換取美國撤回 301 單邊制裁而訂出的 WTO 爭端解決瞭解書（DSU），有哪「三大創新發明」？",
    keywords: [["semi-automatic adoption", "半自動採納"], ["strict timeframes", "嚴格時限"], ["appellate review", "上訴機制"]],
    options: [
      "Private citizen standing, retroactive monetary damages, and remand authority",
      "Positive consensus voting, advisory legal opinions, and binding diplomatic mediation",
      "Semi-automatic adoption (reverse consensus) of panels/reports/retaliation, strict timeframes at each stage, and the right to appellate review",
      "Elimination of consultations, mandatory 5-member panels, and open public voting"
    ],
    answer: 2,
    expPlain: "簡報 p. 347 原封不動的三大創新：① 半自動採納（小組成立、報告採認、授權報復採反面共識決）；② 各階段訂有嚴格時限；③ 提供向常設上訴機構上訴的機會！",
    expTrap: "選項 A 裡三個全部都是 WTO『沒有』的東西（無私人當事人資格、無追溯賠償、無發回更審）！",
    expEn: "The WTO DSU introduced three key innovations: (1) semi-automatic adoption via reverse consensus, (2) strict timeframes at every stage, and (3) appellate review by a standing Appellate Body."
  },
  {
    id: "q106",
    module: 19,
    pages: "p. 350",
    isHighlighted: false,
    tags: ["Covered Agreements", "TPRM Excluded", "DSU Art. 1"],
    question: "Which of the following WTO instruments is NOT a 'covered agreement' subject to the WTO dispute settlement system?",
    plainQuestion: "這題在問：下列哪一個 WTO 機制「不包含」在爭端解決制度的「涵蓋協定（covered agreements）」範圍內？",
    keywords: [["covered agreements", "涵蓋協定"], ["TPRM", "貿易政策審查機制"], ["DSU Art. 1.1", "爭端解決管轄"]],
    options: [
      "GATT 1994 and the multilateral agreements on trade in goods",
      "The General Agreement on Trade in Services (GATS)",
      "The TRIPS Agreement",
      "The Trade Policy Review Mechanism (TPRM)"
    ],
    answer: 3,
    expPlain: "簡報 p. 350 特別寫了『注意』兩個字！TPRM（貿易政策審查機制）只是定期體檢大家貿易政策、增加透明度的機制，『不是』可以拿來打官司的涵蓋協定！",
    expTrap: "只要題目問哪個不在 DSU 管轄內，看到 **TPRM** 直接選下去就對了！",
    expEn: "The Trade Policy Review Mechanism (TPRM, Annex 3) is NOT a covered agreement under the DSU and cannot be the basis of WTO dispute settlement claims."
  },
  {
    id: "q107",
    module: 19,
    pages: "p. 351–352",
    isHighlighted: false,
    tags: ["Compulsory & Exclusive Jurisdiction", "Standing", "US—Section 301"],
    question: "Which statement accurately describes the JURISDICTION and STANDING of the WTO dispute settlement system?",
    plainQuestion: "這題在問：關於 WTO 爭端解決的「管轄權性質」與「誰有資格提告」，下列哪個敘述完全正確？",
    keywords: [["compulsory jurisdiction", "強制管轄"], ["exclusive jurisdiction", "專屬管轄"], ["contentious jurisdiction", "爭議管轄"], ["government-to-government", "政府對政府"]],
    options: [
      "It is strictly government-to-government (only WTO Members have standing), with compulsory, exclusive (no unilateral determinations, US—Section 301), and contentious (no advisory opinions) jurisdiction",
      "Multinational corporations and NGOs may directly initiate WTO panel proceedings against foreign governments",
      "A responding Member must sign a separate consent agreement before a Panel can hear each dispute",
      "Members may request non-binding legal advisory opinions from the Appellate Body even without an actual dispute"
    ],
    answer: 0,
    expPlain: "四個關鍵詞一次吃透：① 強制管轄（加入 WTO 就等於同意受審，被告不能拒絕）；② 專屬管轄（不得單邊認定他國違法，US—Section 301）；③ 爭議管轄（只判真實爭端，不開法律諮詢服務）；④ 政府對政府（只有 WTO 會員國能告，個人／企業／NGO 都不行）。",
    expTrap: "企業遇到貿易障礙只能去請求自己國家政府出面告，絕不能自己去 WTO 告外國政府（選項 B 錯）。",
    expEn: "WTO dispute settlement is exclusively government-to-government (Members only) and features compulsory jurisdiction, exclusive jurisdiction (US—Section 301), and contentious jurisdiction (no advisory opinions)."
  },
  {
    id: "q108",
    module: 19,
    pages: "p. 353–355",
    isHighlighted: false,
    tags: ["DSU Timeframes", "Remedies", "Prospective Compensation"],
    question: "What is the standard timeframe for appellate review, and what is the nature of FINAL versus TEMPORARY remedies under the DSU?",
    plainQuestion: "這題在問：WTO 上訴程序的標準時限是幾天？另外敗訴後的「最終救濟」和「暫時救濟（補償／報復）」各有什麼特性？",
    keywords: [["90 days", "上訴程序90天"], ["withdrawal or amendment", "撤銷或修正違法措施"], ["prospective only", "僅向將來適用"]],
    options: [
      "Appellate review takes 2 years; final remedy is retroactive financial damages paid for past losses",
      "Appellate review takes 90 days; final remedy is withdrawal/amendment of the WTO-inconsistent measure, while temporary compensation is voluntary and PROSPECTIVE only (no compensation for past harm)",
      "Appellate review takes 30 days; retaliation is the preferred permanent remedy over withdrawal",
      "Compensation is mandatory and automatically covers all past profits lost by private exporters"
    ],
    answer: 1,
    expPlain: "時間很好記：小組程序原則 9 個月（實務約 1 年）、上訴程序「90 天」。救濟最愛考「不賠過去」：最終目標永遠是叫敗訴國「撤銷或修正」違法措施；若合理期間內沒改，才啟動暫時性的「自願補償」或「報復（停止減讓）」——而且通通「只向將來適用（prospective）」，過去虧的錢不能追討！",
    expTrap: "別被一般民法打官司的習慣誤導——WTO 爭端解決「沒有」追溯賠償過去損失的制度！",
    expEn: "Appellate review takes up to 90 days. The final remedy is withdrawal or amendment of the unlawful measure; temporary compensation and retaliation are prospective only and do not redress past harm."
  },
  {
    id: "q109",
    module: 19,
    pages: "p. 357, 360",
    isHighlighted: false,
    tags: ["DSB", "Reverse Consensus"],
    question: "For which THREE critical decisions does the Dispute Settlement Body (DSB) apply REVERSE CONSENSUS (meaning the decision passes automatically unless ALL Members oppose it)?",
    plainQuestion: "這題在問：爭端解決機構（DSB）原則用一般共識決，但哪「三項關鍵決定」改用「反面共識決」？",
    keywords: [["Dispute Settlement Body (DSB)", "爭端解決機構"], ["reverse consensus", "反面共識決"]],
    options: [
      "Appointing Appellate Body members, approving the WTO budget, and admitting new Members",
      "Establishing a panel (at the second DSB meeting), adopting Panel/Appellate Body reports, and authorizing retaliation (suspension of concessions)",
      "Granting waivers, adopting authoritative interpretations, and amending GATT",
      "Initiating consultations, selecting panel chairs, and issuing TPRM reports"
    ],
    answer: 1,
    expPlain: "背這「反面共識決三連擊」就穩拿分：① 成立小組（第一次會議用一般共識決常被被告擋掉，第二次會議就改用反面共識決半自動成立！）；② 採認小組與上訴機構報告；③ 授權勝訴國報復（撤回減讓）。",
    expTrap: "注意「任命上訴機構（AB）成員」（選項 A）用的還是「一般共識決」（這也是近年美國能擋住 AB 任命的原因）！",
    expEn: "The DSB applies reverse consensus to three key decisions: (1) panel establishment (at the second DSB meeting), (2) adoption of Panel and Appellate Body reports, and (3) authorization of retaliation."
  },
  {
    id: "q110",
    module: 19,
    pages: "p. 359, 361–362",
    isHighlighted: false,
    tags: ["Panels vs. Appellate Body", "Composition & Nationality"],
    question: "How do Dispute Settlement PANELS and the APPELLATE BODY differ in permanence, size, and nationality rules?",
    plainQuestion: "這題在問：「爭端解決小組（Panel）」跟「上訴機構（Appellate Body）」在常設性、人數與國籍迴避規則上有什麼不同？",
    keywords: [["ad hoc vs. standing", "臨時設立 vs 常設機構"], ["3 (or 5) panelists", "小組3人（可5人）"], ["7 AB members / division of 3", "上訴7人／輪流3人審理"]],
    options: [
      "Appellate Body members from disputing countries are strictly barred from sitting on the 3-member division",
      "Both Panels and the Appellate Body are permanent bodies of 7 full-time judges living in Geneva",
      "Panels hear appeals in divisions of 7, while the Appellate Body is created ad hoc for each dispute",
      "Panels are ad hoc (3 panelists, or 5 if agreed; citizens of parties/third parties excluded), whereas the Appellate Body is standing (7 part-time members, 4-year term renewable once; hears cases in divisions of 3 REGARDLESS of nationality)"
    ],
    answer: 3,
    expPlain: "超經典比較表！Panel＝「臨時設（結案解散）、3 人（同意可 5 人）、要迴避當事國及第三國國籍（20 天選不出由秘書長派）」；Appellate Body＝「常設機構、7 名兼職成員（4 年一任得連任一次）、輪流抽 3 人審理且『不考慮國籍』」！",
    expTrap: "選項 A 最愛考：小組要避國籍，但上訴機構 3 人庭基於輪流原則「不考慮成員國籍」！另外上訴成員是「兼職」且不要求常駐日內瓦。",
    expEn: "Panels are ad hoc (normally 3 panelists; excluding parties'/third parties' nationals). The Appellate Body is standing (7 part-time members, 4-year terms renewable once), sitting in 3-member divisions selected by rotation regardless of nationality."
  },
  {
    id: "q111",
    module: 19,
    pages: "p. 363–364",
    isHighlighted: false,
    tags: ["Appellate Review Scope", "DSU Art. 17.13", "No Remand"],
    question: "Which statement accurately describes who may appeal, the scope of appellate review, and the Appellate Body's powers under DSU Article 17.13?",
    plainQuestion: "這題在問：誰可以提起上訴？上訴機構審查什麼範圍？如果小組漏審爭點，上訴機構能不能「發回小組更審」？",
    keywords: [["parties only (not third parties)", "僅爭端當事國可上訴"], ["issues of law", "僅限法律爭議"], ["no remand authority", "無發回更審制度"]],
    options: [
      "Third parties may freely appeal; the AB reviews all factual evidence de novo and may remand cases back to Panels",
      "The AB can only uphold or annul a Panel report and can never modify legal findings",
      "Only parties to the dispute (NOT third parties) may appeal; review is limited to issues of law (except claims under DSU Art. 11 objective assessment); the AB may uphold, modify, or reverse, and has NO remand authority",
      "Any WTO Member can appeal a Panel report even if it did not participate in the dispute"
    ],
    answer: 2,
    expPlain: "把上訴機構四個死規則記起來：① 只有「爭端當事國」能上訴（第三國不行！）；② 只審「法律爭議」（例外：主張小組認定事實違反 DSU Art. 11 客觀評估）；③ 權限是支持、修正、駁回（Art. 17.13）；④ WTO「沒有發回更審（remand）」制度，所以上訴機構只能自己完成法律分析，或者乾脆留著未決！",
    expTrap: "很多人用國內法院常識以為上級可以「發回更審」，這是 WTO DSU 最獨特也最愛考的制度缺口！",
    expEn: "Only parties (not third parties) may appeal; review is limited to issues of law (plus DSU Art. 11 objective-assessment claims); under Art. 17.13 the AB may uphold, modify, or reverse, and has NO remand authority."
  },

  // Extra high-yield questions for Modules 11, 12, 13, 18 to hit 115 balanced MCQs!
  {
    id: "q112",
    module: 11,
    pages: "p. 187–188",
    isHighlighted: false,
    tags: ["Art. XX Chapeau", "Disguised Restriction"],
    question: "Under GATT Article XX's chapeau, how do WTO adjudicators evaluate whether a measure constitutes a 'disguised restriction on international trade,' and what forms of discrimination are prohibited?",
    plainQuestion: "這題在問：在 GATT 第 20 條本文下，要怎麼判斷是不是「偽裝的貿易限制」？還有本文禁止的歧視包含哪幾種國家之間？",
    keywords: [["disguised restriction", "偽裝之限制"], ["design, architecture, structure", "設計、結構或架構"], ["same conditions prevail", "相同條件下"]],
    options: [
      "Adjudicators examine the measure's design, architecture, and structure to see if it genuinely pursues an Art. XX objective; prohibited discrimination covers both between exporting countries AND between importing and exporting countries (including treating different conditions identically)",
      "Only secret, unpublished restrictions count as disguised restrictions; discrimination is prohibited only between exporting countries",
      "Any measure that reduces imports by more than 10% is automatically a disguised restriction",
      "Justifiable discrimination is also completely prohibited by the chapeau"
    ],
    answer: 0,
    expPlain: "本文兩個精細考點：① 不只禁止「出口國之間」歧視，也禁止「進口國與出口國之間」歧視；而且把相同標準硬套在「不同條件」國家身上也算恣意歧視！（注意：本文並不禁止『正當』歧視。）② 偽裝限制一樣是客觀看該措施的「設計、結構與架構」。",
    expTrap: "選項 D 錯在本文禁止的是『恣意或不正當（arbitrary or unjustifiable）』歧視，並不是禁止一切歧視。",
    expEn: "Disguised restriction is assessed via the measure's design, architecture, and structure. The chapeau prohibits arbitrary or unjustifiable discrimination both among exporting countries and between importing and exporting countries."
  },
  {
    id: "q113",
    module: 12,
    pages: "p. 210–213",
    isHighlighted: false,
    tags: ["Substantially All the Trade", "ORRCs", "Art. XXIV:8"],
    question: "Under GATT Article XXIV:8, what does the internal trade standard 'duties and other restrictive regulations of commerce (ORRCs) eliminated on substantially all the trade' mean?",
    plainQuestion: "這題在問：RTA 對內貿易標準要求就「絕大部分貿易」消除關稅與其他限制商業規章（ORRCs），這句話在 WTO 實務上怎麼理解？",
    keywords: [["substantially all the trade", "絕大部分貿易"], ["ORRCs", "其他限制性商業規章"], ["border-free, not regulation-free", "無邊境障礙而非無管制"]],
    options: [
      "Between 'some' and 'all' trade (assessed qualitatively by major sectors and quantitatively e.g. ~95%), aiming to be border-free rather than regulation-free, while allowing listed exceptions (Arts. XI, XII, XIII, XIV, XV, XX) where necessary",
      "100% of all trade and all domestic laws must be abolished immediately",
      "Eliminating tariffs on at least 50% of industrial products while excluding agriculture entirely",
      "Eliminating only customs duties while keeping all import quotas intact"
    ],
    answer: 0,
    expPlain: "上訴機構說 `substantially all the trade` 介於「部分（some）」與「全部（all）」之間——既看「量」（如 95% 貿易量／稅號），也看「質」（不能把農業這種整個主要經濟部門整塊排除掉）！目標是「無邊境障礙，而不是無政府管制」，必要時仍可保留 Art. XI, XII, XIII, XIV, XV, XX 允許的限制。",
    expTrap: "選項 B（要求 100% 且無管制）跟選項 C（才 50% 且排除整塊農業）都違背 Art. XXIV:8！",
    expEn: "'Substantially all the trade' falls between 'some' and 'all' (evaluated qualitatively across major sectors and quantitatively, e.g. ~95%). Eliminating duties and ORRCs aims for border-free—not regulation-free—trade, with enumerated exceptions permitted where necessary."
  },
  {
    id: "q114",
    module: 17,
    pages: "p. 301, 308",
    isHighlighted: false,
    tags: ["GATS General Obligations", "Part III Specific Commitments"],
    question: "Under the GATS architecture, which obligations are GENERAL obligations applying across all services (unless exempted), versus SPECIFIC commitments that apply ONLY to sectors inscribed in a Member's Schedule?",
    plainQuestion: "這題在問：在 GATS 架構中，哪些是全體適用（正面表列之前就綁定）的「總義務」？哪些是寫進承諾表才受拘束的「特定承諾」？",
    keywords: [["general obligations", "總義務（全體適用）"], ["specific commitments", "特定承諾（寫表才綁）"], ["Market Access & NT", "市場進入與國民待遇"]],
    options: [
      "Market Access (Art. XVI) and National Treatment (Art. XVII) are general obligations; MFN (Art. II) applies only when scheduled",
      "All GATS obligations apply only if inscribed in a Member's Schedule",
      "MFN (Art. II) and Transparency (Art. III) are general obligations; Market Access (Art. XVI), National Treatment (Art. XVII), and Additional Commitments (Art. XVIII) are specific commitments",
      "All GATS obligations apply automatically to every service sector without schedules"
    ],
    answer: 2,
    expPlain: "這正是 GATS 跟 GATT 超大的架構差別！在 GATT，國民待遇（Art. III）對所有貨品都自動適用；但在 GATS，只有「MFN（Art. II）、透明化（Art. III）、國內規章（Art. VI）」屬於總義務，而「市場進入（Art. XVI）與國民待遇（Art. XVII）」必須寫進特定承諾表才受拘束！",
    expTrap: "超多人拿 GATT 的習慣以為 GATS 的國民待遇也是自動適用——錯！在 GATS 下，國民待遇（Art. XVII）是『特定承諾』！",
    expEn: "Under GATS, MFN (Art. II) and Transparency (Art. III) are general obligations, whereas Market Access (Art. XVI), National Treatment (Art. XVII), and Additional Commitments (Art. XVIII) bind a Member only to the extent inscribed in its Schedule."
  },
  {
    id: "q115",
    module: 18,
    pages: "p. 338",
    isHighlighted: false,
    tags: ["Dependent Patents", "TRIPS Art. 31(l)"],
    question: "Under TRIPS Article 31(l), when a compulsory license is granted to allow exploitation of a SECOND (dependent) patent that would otherwise infringe an EARLIER (first) patent, which additional conditions must be met?",
    plainQuestion: "這題在問：針對「從屬專利（第二專利會侵害第一專利）」發放強制授權時，TRIPS 第 31(l) 條額外要求哪三個條件？",
    keywords: [["dependent patent", "從屬專利"], ["important technical advance", "重要技術進步"], ["cross-license", "交互授權"]],
    options: [
      "The first patent is automatically revoked and no cross-license is permitted",
      "The second patent owner does not need to pay any remuneration to the first patent owner",
      "The second patent need only make a minor cosmetic change to the first patent",
      "The second patent must involve an important technical advance of considerable economic significance; the first patent owner is entitled to a cross-license on reasonable terms; and the authorized use is non-assignable (except with the second patent)"
    ],
    answer: 3,
    expPlain: "舉例：甲發明了觸控螢幕（第一專利），乙在上面研發出革命性的折疊觸控技術（第二專利），但乙要量產就會踩到甲的專利。TRIPS Art. 31(l) 規定要強制授權給乙必須滿足：① 乙的技術具有「相當經濟意義的重要技術進步」；② 甲有權拿到乙的「合理條件交互授權（cross-license）」；③ 授權不可單獨轉讓（除非連第二專利一起轉）。",
    expTrap: "注意簡報 p. 338 的精確用語是 `important technical advance of considerable economic significance`，門檻非常高，不是小改良就行！",
    expEn: "For dependent patents under TRIPS Art. 31(l): (1) the second patent must involve an important technical advance of considerable economic significance, (2) the first patentee is entitled to a cross-license on reasonable terms, and (3) the use is non-assignable except with assignment of the second patent."
  }
];
