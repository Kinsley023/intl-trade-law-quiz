/* =====================================================================
   Intl Trade Law 期末衝刺站 — 教授級核心題庫 Part 2 (Modules 11–19, 55 題)
   Law-Professor Final Exam Standard:
   - Balanced option lengths & plausible academic legal distractors
   - Surgical doctrinal traps (single-word / article / case-law swaps)
   - Full beginner plain-language guides, keywords & 3-layer explanations
   ===================================================================== */

window.QUIZ_QUESTIONS_PART2 = [
  // ==================== MODULE 11 (q061–q067, q112) ====================
  {
    id: "q061",
    module: 11,
    pages: "p. 169, 176",
    isHighlighted: true,
    question: "Under US—Gasoline and US—Shrimp, what is the mandatory two-tier sequence of legal analysis when invoking GATT Article XX?",
    plainQuestion: "依《美國汽油案》與《美國海蝦案》，援引 GATT 第 20 條一般例外時，法定的兩階段審查順序為何？",
    keywords: [["two-tier test", "兩階段檢驗"], ["provisional justification", "暫時正當性"], ["chapeau", "前言"]],
    options: [
      "First assess compliance with the chapeau, and second verify coverage under subparagraphs (a)–(j).",
      "First assess provisional justification under subparagraphs (a)–(j), and second examine the chapeau.",
      "Assess only the chapeau when the challenged measure pursues environmental conservation under (g).",
      "First prove serious injury to domestic industry, and second examine necessity under subparagraph (b)."
    ],
    answer: 1,
    expPlain: "必背順序不可倒置：**第一關**先審查措施是否落入 `(a)–(j)` 任一特定款項並符合該款要件（暫時正當性）；通過後，**第二關**才審查該措施的「實施方式」是否符合前言（Chapeau）的防濫用要件！",
    expTrap: "選項 A 正是教授在小考(五) Q10 用過的經典「順序倒置」陷阱！務必牢記「先分款、後前言」！",
    expEn: "US—Gasoline and US—Shrimp mandate a sequential two-tier test: (1) provisional justification under a specific subparagraph (a)–(j), followed by (2) scrutiny of the measure's application under the chapeau.",
    tags: ["兩階段檢驗", "⭐劃記考點"]
  },
  {
    id: "q062",
    module: 11,
    pages: "p. 172–175",
    isHighlighted: false,
    question: "Which statement accurately describes the legal nature and interpretive approach to GATT Article XX?",
    plainQuestion: "關於 GATT 第 20 條的法律性質與解釋原則，下列哪一項敘述正確？",
    keywords: [["affirmative defense", "積極抗辯"], ["singularia non sunt extendenda", "例外從嚴解釋法諺"]],
    options: [
      "Members may invoke Article XX for any unlisted social policy goal outside subparagraphs (a)–(j).",
      "Article XX must always be interpreted strictly and narrowly under 'singularia non sunt extendenda'.",
      "Unilateral environmental measures are categorically excluded from Article XX under US—Shrimp.",
      "Article XX is an affirmative defense invoked after a GATT violation, interpreted in a balanced manner."
    ],
    answer: 3,
    expPlain: "上訴機構在《美國海蝦案》明確指出：Art. XX 是被告在措施已被認定違反 GATT 實質條文後才援引的「**積極抗辯（affirmative defense，由被告負舉證責任）**」，且應在貿易自由與公益管制權間採「**平衡解釋（balanced interpretation）**」，絕非僵化從嚴解釋（B 錯），也不一概排除單邊環保措施（C 錯）！",
    expTrap: "選項 A 錯在 (a)–(j) 是**封閉列舉清單（exhaustive list）**，不能隨便自創條文以外的政策目標；選項 C 是被上訴機構推翻的小組錯誤見解！",
    expEn: "GATT Art. XX is an affirmative defense with an exhaustive list of subparagraphs (a)–(j), interpreted in a balanced manner rather than strictly narrowly, and does not categorically bar unilateral measures (US—Shrimp).",
    tags: ["Art.XX性質", "美國海蝦案"]
  },
  {
    id: "q063",
    module: 11,
    pages: "p. 169, 177–181",
    isHighlighted: true,
    question: "Under GATT Article XX(b), why did Thailand's cigarette import ban FAIL in Thailand—Cigarettes, whereas France's total asbestos ban SUCCEEDED in EC—Asbestos?",
    plainQuestion: "同樣援引 GATT 第 20(b) 條保護健康，為何《泰國香菸案》進口禁令「敗訴」，而《歐盟石綿案》全面禁令卻「勝訴」？",
    keywords: [["Thailand—Cigarettes", "泰國香菸案"], ["EC—Asbestos", "歐盟石綿案"], ["reasonably available alternative", "合理可得替代方案"]],
    options: [
      "Thailand failed to prove smoking harms human health, whereas France submitted peer-reviewed WHO medical studies.",
      "Article XX(b) permits total import bans only on industrial materials and excludes agricultural tobacco goods.",
      "Alternatives existed in Thailand—Cigarettes, whereas 'controlled use' failed France's zero-risk goal.",
      "France obtained prior multilateral approval from the World Health Organization, whereas Thailand acted unilaterally."
    ],
    answer: 2,
    expPlain: "兩案決勝點都在「**合理可得之較低貿易限制替代方案（reasonably available less trade-restrictive alternative）**」：\n• 泰國香菸案：標示警語、禁止廣告、管制成分即可減少吸菸，且泰國還允許賣國產菸，故禁進口不「必要」！\n• 歐盟石綿案：法國有權決定「**零風險（zero-risk）**」健康保護水準，而加拿大提議的「控制使用（controlled use）」仍會致癌，無法達成法國的零風險目標！",
    expTrap: "注意 WTO 尊重各國自行決定「保護水準（level of protection，包含零風險）」的權利，替代方案必須能「同等達成」該國設定的保護水準才算數！",
    expEn: "In Thailand—Cigarettes, GATT-consistent alternatives (labeling, ad bans) could achieve Thailand's goal; in EC—Asbestos, 'controlled use' could not achieve France's chosen zero-risk level of health protection.",
    tags: ["Art.XX(b)必要性", "⭐劃記考點"]
  },
  {
    id: "q064",
    module: 11,
    pages: "p. 170, 182–183",
    isHighlighted: false,
    question: "In Korea—Various Measures on Beef, which three factors make up the 'weighing and balancing' process under the GATT Article XX(d) necessity test?",
    plainQuestion: "在《韓國牛肉案》中，上訴機構針對 GATT 第 20(d) 條「必要性測試」提出的「權衡比較（weighing and balancing）」包含哪三個因素？",
    keywords: [["Korea—Beef", "韓國牛肉案"], ["weighing and balancing", "權衡比較"]],
    options: [
      "Importance of the societal values at stake, contribution to the objective, and trade-restrictive impact.",
      "Applied tariff rate, exporter market share, and availability of domestic price subsidies.",
      "Duration of the measure, unilateral notice to the WTO, and compensation offered to exporters.",
      "Legislative intent behind the measure, number of affected Members, and compliance with ISO standards."
    ],
    answer: 0,
    expPlain: "必背《韓國牛肉案》權衡三要素：① 所保護社會利益／價值的相對重要性（importance of values）、② 措施對達成目標的貢獻度（contribution）、③ 措施對國際貿易的限制程度（trade-restrictiveness）！",
    expTrap: "此三要素同樣適用於 Art. XX(a)、(b)、(d) 及 GATS Art. XIV(a)、(b)、(c)——且在小考(五) Q5 與 Q7 連考兩題！",
    expEn: "Korea—Beef established weighing and balancing of: (1) importance of common interests/values, (2) contribution of the measure to the objective, and (3) trade-restrictiveness of the measure.",
    tags: ["韓國牛肉案", "權衡三要素"]
  },
  {
    id: "q065",
    module: 11,
    pages: "p. 170, 184–185",
    isHighlighted: true,
    question: "Which statement accurately sets out the three legal requirements of GATT Article XX(g) as interpreted in US—Gasoline and US—Shrimp?",
    plainQuestion: "依《美國汽油案》與《美國海蝦案》，援引 GATT 第 20(g) 條保育自然資源必須滿足哪三個要件？",
    keywords: [["Article XX(g)", "可耗竭自然資源例外"], ["relating to", "有關"], ["even-handedness", "公平對等"]],
    options: [
      "Exhaustible natural resources (including living species), 'relating to' conservation, and even-handed domestic restrictions.",
      "Non-living mineral resources only, strictly 'necessary' for conservation, and prior UN treaty approval.",
      "Exhaustible natural resources, strictly 'necessary' for conservation, and zero adverse impact on developing Members.",
      "Renewable biological species only, 'primarily aimed at' conservation, and border tariffs rather than import bans."
    ],
    answer: 0,
    expPlain: "簡報 p. 170 特別藍字標記「三個要件」：① 屬**可耗竭自然資源**（含海龜等有生命生物資源，US—Shrimp）；② 與保育「**有關（relating to）**」（密切實質關聯，比 necessary 寬鬆！）；③ 與國內生產或消費限制一併實施（**even-handedness 公平對等**，但不要求對國內外完全一模一樣）！",
    expTrap: "B 和 C 都偷偷把「relating to」偷換成較嚴格的「necessary」，而且 B 還把海龜（生物資源）排除掉——兩大經典考點一次防雷！",
    expEn: "GATT Art. XX(g) requires: (1) exhaustible natural resources (including living resources), (2) 'relating to' conservation (close and genuine relationship, not 'necessary'), and (3) made effective in conjunction with domestic restrictions (even-handedness).",
    tags: ["Art.XX(g)三要件", "⭐劃記考點"]
  },
  {
    id: "q066",
    module: 11,
    pages: "p. 186–190",
    isHighlighted: false,
    question: "In US—Shrimp, the United States PASSED Article XX(g) yet ultimately LOST under the Article XX chapeau. What was the decisive flaw?",
    plainQuestion: "在《美國海蝦案》中，美國明明通過了第一關 Art. XX(g)，最後為何在第二關前言（Chapeau）敗訴？",
    keywords: [["chapeau", "前言"], ["unjustifiable discrimination", "不當歧視"], ["multilateral negotiations", "多邊談判"]],
    options: [
      "The Appellate Body held that migratory sea turtles did not qualify as exhaustible natural resources under (g).",
      "Article XX(g) was held completely inapplicable to any measure protecting species outside US territorial waters.",
      "The US demanded rigid identical TED rules without serious multilateral talks, causing unjustifiable discrimination.",
      "The US invoked Article XX(g) instead of notifying the measure under Article XXI national security exceptions."
    ],
    answer: 2,
    expPlain: "美國在第一關 Art. XX(g) 過關（確認海龜是可耗竭自然資源），卻在第二關 Chapeau 慘敗：美國只跟美洲加勒比海國家談判，對亞洲四國卻完全沒認真進行多邊談判，且僵化強迫各國使用與美國「完全相同（essentially the same）」的排龜網（TED）而不顧各國海域差異，加上認證程序缺乏透明與正當程序，構成恣意且不當歧視！",
    expTrap: "注意後續《US—Shrimp (Art. 21.5)》中，美國改成要求「效果相當（comparable in effectiveness）」並認真展開多邊談判後，就成功通過 Chapeau 囉！",
    expEn: "Although passing Art. XX(g), the US failed the chapeau in US—Shrimp due to its failure to engage in serious multilateral negotiations with all exporters and its rigid, coercive requirement of essentially identical TED regimes.",
    tags: ["美國海蝦案", "Chapeau敗訴原因"]
  },
  {
    id: "q067",
    module: 11,
    pages: "p. 190",
    isHighlighted: false,
    question: "Which category of government action is NOT expressly listed under GATT Article XXI (Security Exceptions)?",
    plainQuestion: "下列哪一類政府行為「並未」明文列舉在 GATT 第 21 條（國家安全例外）之中？",
    keywords: [["Article XXI", "國家安全例外"], ["fissionable materials", "核分裂物質"], ["UN Charter", "聯合國憲章"]],
    options: [
      "Refusing to disclose information whose disclosure a Member considers contrary to essential security interests.",
      "Taking actions relating to fissionable materials or traffic in arms, ammunition, and military supplies.",
      "Taking actions in time of war or other emergency in international relations to protect essential security.",
      "Imposing safeguard tariffs to protect domestic agricultural self-sufficiency during economic recessions."
    ],
    answer: 3,
    expPlain: "GATT 第 21 條明文列舉三大類國安例外：(a) 拒絕揭露危害基本國安之機密資訊；(b) 核分裂物質、軍火武器交易、戰爭或國際關係緊急情勢；(c) 履行聯合國憲章維持國際和平與安全義務。至於「經濟衰退期間保護農業自給自足（D）」不在 Art. XXI 明文範圍內！",
    expTrap: "注意題目問的是 **NOT** expressly listed！A、B、C 剛好完整對應 Art. XXI(a)、(b)(i)-(ii)、(b)(iii)。",
    expEn: "GATT Art. XXI expressly covers security information (a), fissionable materials, arms traffic, war/international emergencies (b), and UN Charter peace obligations (c) — not general economic-recession agricultural protection.",
    tags: ["國安例外", "Art.XXI"]
  },
  {
    id: "q112",
    module: 11,
    pages: "p. 187–188",
    isHighlighted: false,
    question: "Which statement regarding the GATT Article XX chapeau is FALSE?",
    plainQuestion: "關於 GATT 第 20 條前言（Chapeau）的審查標準，下列哪一項敘述是「錯誤」的？",
    keywords: [["disguised restriction", "變相貿易限制"], ["same conditions prevail", "相同條件存在"]],
    options: [
      "A 'disguised restriction' is assessed from a measure's design, architecture, and structure, not only secrecy.",
      "Chapeau discrimination covers both between exporting countries and between importing and exporting countries.",
      "Treating countries with materially different conditions rigidly alike can constitute arbitrary discrimination.",
      "Only secret, unpublished trade restrictions can qualify as a 'disguised restriction on international trade'."
    ],
    answer: 3,
    expPlain: "《歐盟石綿案》與《美國汽油案》確立：就算一個法規「公開張貼發布（published）」，只要從它的設計、架構與結構看得出它假環保／假健康之名行保護主義之實，一樣構成「**變相貿易限制（disguised restriction）**」！所以 D 說「只有秘密未公開才算」是錯的！",
    expTrap: "A、B、C 三個都是超精細且完全正確的上訴機構見解（特別是 C：把條件不同的國家硬套同一套標準，反而是恣意歧視，US—Shrimp）！",
    expEn: "Under the Art. XX chapeau, a 'disguised restriction' is NOT limited to secret/unpublished measures; panels evaluate design, architecture, and structure to uncover hidden protectionism.",
    tags: ["Chapeau細節", "變相限制"]
  },

  // ==================== MODULE 12 (q068–q072, q113) ====================
  {
    id: "q068",
    module: 12,
    pages: "p. 205–206",
    isHighlighted: true,
    question: "Under GATT Article XXIV:8, what is the structural difference between a Customs Union (CU) and a Free-Trade Area (FTA)?",
    plainQuestion: "依 GATT 第 24.8 條，「關稅同盟（CU）」與「自由貿易區（FTA）」在結構上最根本的差異為何？",
    keywords: [["Customs Union (CU)", "關稅同盟"], ["Free-Trade Area (FTA)", "自由貿易區"], ["Common External Tariff", "共同對外關稅"]],
    options: [
      "CUs apply substantially the same external duties (CET), whereas FTAs keep independent external tariffs.",
      "Only FTAs eliminate internal tariffs on substantially all trade, while CUs retain internal customs duties.",
      "FTAs require eliminating internal non-tariff barriers, whereas CUs eliminate only ad valorem customs duties.",
      "CUs apply strictly to trade in services under GATS Article V, whereas FTAs cover only trade in goods."
    ],
    answer: 0,
    expPlain: "簡報 p. 206 藍字重點：CU 與 FTA 兩者「對內」都必須就實質上所有貿易消除關稅與限制；唯一結構差異在「**對外**」——**CU（如歐盟）對非成員採取「實質相同的共同對外關稅與貿易規章（Common External Tariff）」**，而 **FTA（如 USMCA）各成員各自維持獨立的對外關稅**（因此 FTA 才需要嚴格的原產地規則防止轉運洗產地）！",
    expTrap: "兩者對內都要取消「實質上所有貿易」的關稅與限制，所以 B 和 C 都錯！",
    expEn: "Both CUs and FTAs eliminate internal barriers on substantially all trade; only a CU additionally adopts substantially the same external duties and trade regulations (CET) toward non-members.",
    tags: ["CU vs FTA", "⭐劃記考點"]
  },
  {
    id: "q069",
    module: 12,
    pages: "p. 202–203, 208–209",
    isHighlighted: true,
    question: "Under Turkey—Textiles, when a Member invokes GATT Article XXIV to justify an otherwise WTO-inconsistent measure taken upon forming a Customs Union, what must it prove?",
    plainQuestion: "依《土耳其紡織品案（Turkey—Textiles）》，被告會員援引 GATT 第 24 條為成立關稅同盟所採違法措施抗辯時，必須證明哪兩件事？",
    keywords: [["Turkey—Textiles", "土耳其紡織品案"], ["burden of proof", "舉證責任"], ["necessity test", "必要性要件"]],
    options: [
      "Only that the Customs Union agreement was duly notified to the CRTA prior to its formal entry into force.",
      "That the complainant failed to prove net trade diversion resulting from formation of the Customs Union.",
      "That the CU meets Arts. XXIV:5 & XXIV:8, AND formation would be prevented without it.",
      "That at least two-thirds of WTO Members approved the Customs Union during formal CRTA review."
    ],
    answer: 2,
    expPlain: "《土耳其紡織品案》超級必考兩階段防線（由**被告**負舉證責任）：① 該 CU/FTA 本身完全符合 Art. XXIV:5（外部標準）與 Art. XXIV:8（內部標準）；**且** ② 若不允許採取該項違反 WTO 規定的措施，**關稅同盟根本無法成立（formation would be prevented）**！（當年土耳其敗訴就是因為可以用原產地證書替代進口配額，關稅同盟不會因此無法成立！）",
    expTrap: "注意兩大考點：舉證責任在**被告**（不是原告證明貿易轉向，B 錯），且不能只靠「有通知 CRTA」（A 錯）就過關！",
    expEn: "Turkey—Textiles established a two-part defense borne by the respondent: (1) the RTA fully complies with Arts. XXIV:5 and XXIV:8, and (2) formation of the CU would be prevented if the inconsistent measure were not allowed.",
    tags: ["土耳其紡織品案", "⭐劃記考點"]
  },
  {
    id: "q070",
    module: 12,
    pages: "p. 207",
    isHighlighted: false,
    question: "Under GATT Article XXIV:5(c) and the 1994 Understanding on Article XXIV, an interim agreement leading to a CU or FTA must be completed within a 'reasonable length of time,' which should exceed how many years ONLY in exceptional cases?",
    plainQuestion: "依 GATT 第 24.5(c) 條與《1994 年第 24 條解釋瞭解書》，成立 CU 或 FTA 的過渡協定（interim agreement）合理期間除例外情形外不得超過幾年？",
    keywords: [["interim agreement", "過渡協定"], ["reasonable length of time", "合理期間"], ["10 years", "10年"]],
    options: [
      "10 years.",
      "5 years.",
      "8 years.",
      "15 years."
    ],
    answer: 0,
    expPlain: "《1994 年 GATT 第 24 條解釋瞭解書》第 3 段白紙黑字規定：過渡協定的合理期間「**僅在例外情況下才得超過 10 年（exceed 10 years only in exceptional cases）**」（若超過 10 年必須向貨品貿易理事會提出完整說明）！",
    expTrap: "別跟反傾銷落日複查（5 年）或防衛措施總上限（8 年）或中國入會防衛機制（12 年）搞混！",
    expEn: "Paragraph 3 of the 1994 Understanding on GATT Article XXIV specifies that the 'reasonable length of time' for an interim agreement should exceed 10 years only in exceptional cases.",
    tags: ["過渡協定10年", "Art.XXIV"]
  },
  {
    id: "q071",
    module: 12,
    pages: "p. 214–218",
    isHighlighted: false,
    question: "How does the external trade requirement ('not higher or more restrictive' toward third countries) differ between a Customs Union (Art. XXIV:5(a)) and a Free-Trade Area (Art. XXIV:5(b))?",
    plainQuestion: "對非成員第三國的外部標準（「不得高於或嚴於」成立前水準），在關稅同盟（CU）與自由貿易區（FTA）有何關鍵差別？",
    keywords: [["on the whole", "整體評估"], ["Article XXIV:5(a)/(b)", "CU與FTA外部標準"], ["Article XXIV:6", "補償談判"]],
    options: [
      "An FTA may raise individual third-party tariffs freely, whereas a CU may never raise any single tariff line.",
      "Both CUs and FTAs must reduce their external tariffs toward third countries by at least 10% upon formation.",
      "A CU's external test covers only customs duties, whereas an FTA's external test covers only import quotas.",
      "A CU is assessed 'on the whole' (with Art. XXIV:6 compensation), while an FTA cannot raise any single duty."
    ],
    answer: 3,
    expPlain: "超精細條文差別：\n• **關稅同盟 CU（Art. XXIV:5(a)）**：因為要整合出一套共同對外關稅，必然有成員某些稅號要調高、某些調低，所以採「**整體評估（on the whole / 加權平均）**」，個別稅號調高超過約束上限時依 Art. XXIV:6 進行補償談判！\n• **自由貿易區 FTA（Art. XXIV:5(b)）**：各成員維持各自對外關稅，完全沒有理由調漲，因此**任何單一稅號皆不得高於成立前對應稅率**！",
    expTrap: "選項 A 剛好把 CU 和 FTA 的規則整個對調了！",
    expEn: "Under Art. XXIV:5(a), a CU's external duties are assessed 'on the whole' (weighted average, with Art. XXIV:6 compensation for individual hikes); under Art. XXIV:5(b), an FTA may not raise any individual pre-existing duty.",
    tags: ["CU與FTA外部標準", "Art.XXIV:5"]
  },
  {
    id: "q072",
    module: 12,
    pages: "p. 199–200, 219–223",
    isHighlighted: false,
    question: "Which WTO committee reviews RTAs notified under GATT Article XXIV and GATS Article V, and what is required for a services RTA under GATS Article V:1?",
    plainQuestion: "哪一個 WTO 委員會負責審查 GATT 第 24 條與 GATS 第 5 條的區域貿易協定？GATS 第 5.1 條對服務業 RTA 的核心門檻為何？",
    keywords: [["CRTA", "區域貿易協定委員會"], ["CTD", "貿易與發展委員會"], ["a priori exclusion", "事先排除"]],
    options: [
      "The CTD reviews all Article XXIV RTAs; GATS Article V permits excluding Mode 4 entirely a priori.",
      "The DSB reviews all notified RTAs; GATS Article V requires eliminating all domestic service regulations.",
      "The CRTA reviews Art. XXIV / GATS V RTAs; GATS V bars a priori exclusion of any mode.",
      "The TPRM reviews all notified RTAs; GATS Article V requires adopting a common external service tariff."
    ],
    answer: 2,
    expPlain: "兩個常考細節一次鎖定：① **CRTA（區域貿易協定委員會）** 負責審查 GATT Art. XXIV 與 GATS Art. V 的 RTA（而開發中國家間依「授權條款 Enabling Clause」簽的才歸 CTD 貿易與發展委員會！）；② GATS Art. V:1 註腳 1 明定「實質業別涵蓋（substantial sectoral coverage）」**不得事先排除任何一種服務提供模式（no a priori exclusion of any mode of supply）**！",
    expTrap: "選項 A 把 CRTA 與 CTD 混淆，又故意說可以事先排除 Mode 4（自然人呈現）——錯，四種模式都不能事先排除！",
    expEn: "The CRTA reviews GATT Art. XXIV and GATS Art. V RTAs (CTD handles Enabling Clause RTAs); GATS Art. V:1 requires substantial sectoral coverage without a priori exclusion of any mode of supply.",
    tags: ["CRTA與CTD", "GATS Art.V"]
  },
  {
    id: "q113",
    module: 12,
    pages: "p. 210–213",
    isHighlighted: false,
    question: "In interpreting GATT Article XXIV:8's internal requirement that duties and ORRCs be eliminated on 'substantially all the trade', how did the Appellate Body in Turkey—Textiles characterize this standard?",
    plainQuestion: "在《土耳其紡織品案》中，上訴機構如何闡釋 GATT 第 24.8 條「就實質上所有貿易（substantially all the trade）消除關稅與其他限制商業規章」的標準？",
    keywords: [["substantially all the trade", "實質上所有貿易"], ["ORRCs", "其他限制商業規章"]],
    options: [
      "It requires abolishing 100% of all trade barriers and harmonizing all domestic regulations immediately.",
      "It is satisfied once members eliminate tariffs on 50% of industrial goods even if agriculture is excluded.",
      "It sits between 'some' and 'all' (quantitative & qualitative), allowing listed exceptions.",
      "It covers only ad valorem customs duties while permitting members to retain all bilateral import quotas."
    ],
    answer: 2,
    expPlain: "上訴機構在《土耳其紡織品案》指出：「substantially all the trade」**顯然不等於「全部（all）」但也顯然大於「部分（some）」**，須兼具**量化**（實務常參考約 90–95%）與**質化**（不可把整個重要部門如農業整塊排除）雙重檢驗，且條文括號內明文允許必要時保留 Art. XI、XII、XIII、XIV、XV、XX 等例外！",
    expTrap: "選項 A 說必須 100% 消除（太極端）；選項 B 排除整個農業部門（違反質化要件）；選項 D 忽略了「and other restrictive regulations of commerce（ORRCs，含配額）」！",
    expEn: "Turkey—Textiles clarified that 'substantially all the trade' is less than 100% ('all') but much more than 'some', requiring both quantitative and qualitative coverage (e.g., not excluding whole major sectors) while allowing listed exceptions.",
    tags: ["實質上所有貿易", "Art.XXIV:8"]
  },

  // ==================== MODULE 13 (q073–q077) ====================
  {
    id: "q073",
    module: 13,
    pages: "p. 227–228",
    isHighlighted: false,
    question: "Under Annex 1 and Article 1 of the TBT Agreement, which statement accurately distinguishes a 'technical regulation' from a 'standard' and identifies TBT exclusions?",
    plainQuestion: "依 TBT 協定附件 1 與第 1 條，「技術性法規」與「標準」的核心差別為何？哪些項目排除在 TBT 之外？",
    keywords: [["technical regulation", "技術性法規（強制）"], ["standard", "標準（自願）"], ["government procurement", "政府採購規格"]],
    options: [
      "Technical regulations are voluntary and standards are mandatory; TBT covers SPS sanitary measures.",
      "Both technical regulations and standards are legally mandatory; TBT excludes agricultural products.",
      "Regulations are mandatory and standards voluntary; TBT excludes SPS and procurement specs.",
      "Technical regulations are issued solely by international bodies, whereas standards are issued by governments."
    ],
    answer: 2,
    expPlain: "TBT 協定定義鐵律：① **技術性法規（Technical regulation）＝強制遵守（mandatory）**；② **標準（Standard）＝自願遵守（voluntary / non-mandatory）**；③ TBT 同時涵蓋工業品與農產品，但依 Art. 1.4 & 1.5 明文排除 **政府採購規格** 與 **SPS 檢疫措施**！",
    expTrap: "A 把強制／自願寫反又混入 SPS；B 誤以為 TBT 不含農產品（TBT Art. 1.3 明確說涵蓋工業與農業所有產品，只是排除 SPS 風險措施）！",
    expEn: "Under TBT Annex 1 and Art. 1, technical regulations are mandatory while standards are voluntary; TBT applies to all industrial and agricultural goods but excludes SPS measures and government procurement specifications.",
    tags: ["TBT法規vs標準", "TBT排除範圍"]
  },
  {
    id: "q074",
    module: 13,
    pages: "p. 229–230",
    isHighlighted: false,
    question: "Under TBT Agreement Article 2.5, what legal effect arises when a Member prepares a technical regulation for a listed legitimate objective AND in accordance with relevant international standards?",
    plainQuestion: "依 TBT 協定第 2.5 條，當會員為列舉之正當目標且「依據相關國際標準」制定技術性法規時，會產生何種法律效果？",
    keywords: [["rebuttably presumed", "可推翻之推定"], ["TBT Article 2.5", "TBT第2.5條"]],
    options: [
      "It enjoys irrebuttable immunity from any challenge under TBT Articles 2.1 and 2.2.",
      "It is rebuttably presumed not to create an unnecessary obstacle to international trade.",
      "It automatically violates TBT Article 2.1 unless adopted by consensus in the TBT Committee.",
      "It must additionally undergo a formal scientific risk assessment under SPS Article 5.1."
    ],
    answer: 1,
    expPlain: "精準區分法律用語：依 TBT 第 2.5 條，為列舉正當目標且「依據國際標準（in accordance with relevant international standards）」訂定之技術性法規，享有 **「可推翻之推定（rebuttably presumed）」**，推定其不構成對國際貿易的不必要障礙（意即舉證責任轉由控訴國去推翻）！",
    expTrap: "小心選項 A 的 **irrebuttable immunity（不可推翻之豁免）**——法律系最愛考 `rebuttable（可推翻）` vs `irrebuttable（不可推翻）` 的一字之差！",
    expEn: "Under TBT Article 2.5, a technical regulation prepared for a listed legitimate objective in accordance with relevant international standards is 'rebuttably presumed' not to create an unnecessary obstacle to trade.",
    tags: ["TBT Art.2.5", "可推翻推定"]
  },
  {
    id: "q075",
    module: 13,
    pages: "p. 232–233",
    isHighlighted: false,
    question: "Which statement is TRUE regarding the territorial scope of the SPS Agreement and its legal relationship with GATT 1994?",
    plainQuestion: "關於 SPS 協定的「地理適用範圍」以及與 GATT 1994 之關係，下列哪一項敘述正確？",
    keywords: [["within the territory", "進口會員境內"], ["SPS Article 2.4", "推定符合GATT"]],
    options: [
      "SPS covers risks within the importing Member's territory, and compliant measures are presumed GATT-consistent.",
      "SPS protects human, animal, and plant health worldwide, including extraterritorial high-seas wildlife conservation.",
      "An SPS-compliant measure must still independently pass the full GATT Article XX(b) two-tier legal test.",
      "If a measure violates GATT Article III:4, the SPS Agreement can no longer be invoked as a legal defense."
    ],
    answer: 0,
    expPlain: "SPS 兩大核心條文（Annex A(1) & Art. 2.4）：① SPS 只管保護「**進口會員自己領土境內（within the territory of the Member）**」的人類、動植物生命或健康（域外保育如公海海龜歸 GATT Art. XX(g)，不歸 SPS）；② 依 SPS Art. 2.4，凡符合 SPS 協定之措施，**推定符合 GATT 1994（特別是 Art. XX(b)）**，不須再重考一次 Art. XX(b)！",
    expTrap: "選項 B 故意把域外海龜保育混進 SPS；選項 C 則是違反了 SPS Art. 2.4 的推定條款！",
    expEn: "SPS Annex A(1) covers health risks strictly within the importing Member's territory, and Art. 2.4 presumes SPS-conforming measures to be consistent with GATT 1994 (including Art. XX(b)).",
    tags: ["SPS境內限定", "SPS Art.2.4"]
  },
  {
    id: "q076",
    module: 13,
    pages: "p. 234–235",
    isHighlighted: false,
    question: "Under Article 3.3 of the SPS Agreement (as clarified in EC—Hormones), may a Member adopt an SPS measure achieving a HIGHER level of protection than relevant international standards?",
    plainQuestion: "依 SPS 協定第 3.3 條（如《歐盟荷爾蒙牛肉案》所闡釋），會員國是否可以採取比國際標準「更高保護水準」的檢疫措施？",
    keywords: [["SPS Article 3.3", "高於國際標準"], ["EC—Hormones", "歐盟荷爾蒙牛肉案"], ["scientific justification", "科學正當理由"]],
    options: [
      "No, harmonization under Article 3 legally obliges all Members to mirror Codex, WOAH, and IPPC standards.",
      "Yes, provided there is scientific justification based on a proper risk assessment under Article 5.",
      "Yes, without presenting any risk assessment so long as the measure is applied non-discriminatorily.",
      "Yes, but only after obtaining a three-fourths waiver from the SPS Committee."
    ],
    answer: 1,
    expPlain: "《歐盟荷爾蒙牛肉案》確立：會員擁有自主權設定「高於國際標準」的保護水準（Art. 3.3 並非例外，而是自主權利），但條件是必須提出「**科學正當理由（scientific justification）**」，也就是依照 Art. 5 進行適當的**科學風險評估（risk assessment）**！",
    expTrap: "歐盟在荷爾蒙案之所以敗訴，不是因為它不能訂比 Codex 嚴格的標準，而是因為它「沒做出能佐證該禁令的科學風險評估」（反證 C 錯）！",
    expEn: "Under SPS Art. 3.3 (EC—Hormones), Members have an autonomous right to set a higher level of protection than international standards if backed by scientific justification / a proper Art. 5 risk assessment.",
    tags: ["SPS Art.3.3", "歐盟荷爾蒙案"]
  },
  {
    id: "q077",
    module: 13,
    pages: "p. 236–238, 300",
    isHighlighted: false,
    question: "Which statement regarding risk assessment and provisional measures under Article 5 of the SPS Agreement is FALSE?",
    plainQuestion: "關於 SPS 協定第 5 條的「風險評估」與「暫時性預防措施（Art. 5.7）」，下列哪一項敘述是「錯誤」的？",
    keywords: [["risk assessment", "風險評估"], ["risk management", "風險管理"], ["Article 5.7", "暫時性措施"]],
    options: [
      "Risk assessment is a scientific process evaluating specific risks, whereas risk management is a policy choice.",
      "A Member may rely on risk assessments conducted by other Members or relevant international organizations.",
      "Under Article 5.7, provisional SPS measures may be adopted when relevant scientific evidence is insufficient.",
      "Theoretical scientific uncertainty alone satisfies the Article 5.1 risk-assessment requirement for permanent bans."
    ],
    answer: 3,
    expPlain: "《歐盟荷爾蒙牛肉案》明確裁定：風險評估必須針對「具體可確認的實際風險（ascertainable risk）」，單純「**理論上的科學不確定性（theoretical uncertainty）**」（因為科學永遠不可能 100% 證明絕對零風險）**不足以**撐起 Art. 5.1 的永久禁令（D 錯）！",
    expTrap: "注意 A、B、C 全都是完全正確的 SPS 條文與判例見解（特別是 B：小國不必每件事都自己蓋實驗室，可以援引他國或國際組織的風險評估報告）！",
    expEn: "In EC—Hormones, mere 'theoretical uncertainty' does not satisfy SPS Art. 5.1; risk assessment must evaluate an ascertainable risk (though Members may rely on others' assessments or use Art. 5.7 provisionally).",
    tags: ["風險評估vs管理", "SPS Art.5"]
  },

  // ==================== MODULE 14 (q078–q082) ====================
  {
    id: "q078",
    module: 14,
    pages: "p. 240–243",
    isHighlighted: false,
    question: "How does WTO law (GATT Article VI and the Anti-Dumping Agreement) legally characterize the practice of 'dumping'?",
    plainQuestion: "WTO 法（GATT 第 6 條與《反傾銷協定》）在法律上如何定性「傾銷（dumping）」行為？",
    keywords: [["dumping", "傾銷"], ["material injury", "實質損害"], ["private enterprise conduct", "私人企業行為"]],
    options: [
      "Dumping is strictly prohibited per se as a breach of treaty obligations by the exporting government.",
      "Dumping is private firm pricing conduct, condemnable only when it causes or threatens material injury.",
      "Importing Members may initiate WTO DSU proceedings directly against the foreign private firm.",
      "Dumping is prohibited only for manufactured industrial goods and excluded from agricultural trade."
    ],
    answer: 1,
    expPlain: "超核心觀念：傾銷是**私人企業的跨國差別定價行為**，並不是國家行為，因此 WTO 法**並不一律禁止傾銷本身（not prohibited per se）**！只有當傾銷「造成或威脅造成進口國國內產業實質損害（material injury）」時才應受譴責，並授權進口國採取單邊反傾銷稅！",
    expTrap: "選項 A 是初學者最常犯的錯——跟「政府發的禁止性補貼」不同，傾銷本身並不違反 WTO 義務！",
    expEn: "Under GATT Art. VI, dumping is private commercial pricing and is not prohibited per se; it is condemnable only if it causes or threatens material injury (or materially retards establishment of a domestic industry).",
    tags: ["傾銷法律定位", "GATT Art.VI"]
  },
  {
    id: "q079",
    module: 14,
    pages: "p. 245–249",
    isHighlighted: false,
    question: "Under Article 2 of the Anti-Dumping Agreement, how is 'normal value' primarily established, and at what level of trade must normal value and export price be compared?",
    plainQuestion: "依《反傾銷協定》第 2 條，「正常價格（normal value）」第一順位如何決定？比較正常價格與出口價格時應拉齊到哪一個交易層次？",
    keywords: [["normal value", "正常價格"], ["ex-factory level", "出廠價層次"], ["ordinary course of trade", "正常貿易過程"]],
    options: [
      "Retail selling price in the importing country's domestic market, compared at the retail shelf level.",
      "Lowest price charged to affiliated foreign distributors, compared strictly at the border CIF level.",
      "Domestic price in the exporting country in ordinary trade, compared at the ex-factory level.",
      "World average market price published annually by the WTO Secretariat, compared at the port level."
    ],
    answer: 2,
    expPlain: "記住反傾銷 Art. 2 兩大關鍵詞：① 正常價格第一順位＝**出口國國內市場**於正常貿易過程中供國內消費之同類產品可比較價格；② 公平比較（Art. 2.4）必須拉齊到同一交易層次，原則上為「**出廠價層次（ex-factory level）**」（扣除運費、保險、關稅等差異）！",
    expTrap: "選項 A（進口國零售價）和選項 B（賣給關係企業之價格——不屬正常貿易過程！）全都是反傾銷實務的典型錯誤陷阱！",
    expEn: "ADA Art. 2.1 defines normal value primarily as the comparable domestic price in the exporting country in the ordinary course of trade; Art. 2.4 requires fair comparison normally at the ex-factory level.",
    tags: ["正常價格", "出廠價公平比較"]
  },
  {
    id: "q080",
    module: 14,
    pages: "p. 250",
    isHighlighted: false,
    question: "Under Article 2.4.2 of the Anti-Dumping Agreement, when may an investigating authority use the asymmetrical method comparing weighted-average normal value to INDIVIDUAL export transactions (W-to-T)?",
    plainQuestion: "依《反傾銷協定》第 2.4.2 條，調查機關在什麼情況下才獲准採用不對稱比較法「加權平均正常價格 vs 逐筆出口交易價格（W-to-T）」？",
    keywords: [["Article 2.4.2", "傾銷差額比較方法"], ["targeted dumping", "針對性傾銷"], ["W-to-T", "加權平均對逐筆"]],
    options: [
      "When export prices differ markedly by buyer, region, or period and normal methods fail.",
      "Freely at the investigating authority's discretion as an alternative to W-to-W in any dumping inquiry.",
      "Only when the exporting Member has been classified as a non-market economy in its accession protocol.",
      "Never, because Article 2.4.2 strictly prohibits all asymmetrical dumping margin comparison methods."
    ],
    answer: 0,
    expPlain: "ADA 第 2.4.2 條常規是對稱比較（W-to-W 或 T-to-T）；唯有出現「**針對性傾銷（targeted dumping）**」——即出口價格在不同買主、不同地區或不同時期呈現顯著差異型態，且主管機關說明為何 W-to-W 與 T-to-T 無法妥善反映該差異時，才允許例外動用不對稱的 **W-to-T**！",
    expTrap: "選項 B（可自由選用）和 D（絕對禁止）都錯在太極端；它是有嚴格要件的第三種「例外」方法！",
    expEn: "ADA Art. 2.4.2 permits the asymmetrical W-to-T method only in targeted dumping — where a pattern of export prices differs significantly among purchasers, regions, or time periods and symmetrical methods cannot account for it.",
    tags: ["W-to-T例外", "針對性傾銷"]
  },
  {
    id: "q081",
    module: 14,
    pages: "p. 251–254",
    isHighlighted: false,
    question: "What does the 'non-attribution' requirement under Article 3.5 of the Anti-Dumping Agreement oblige investigating authorities to do?",
    plainQuestion: "《反傾銷協定》第 3.5 條因果關係審查中的「不歸責要件（non-attribution）」要求主管機關做到什麼？",
    keywords: [["non-attribution", "不歸責要件"], ["Article 3.5", "因果關係"], ["other known factors", "其他已知致損因素"]],
    options: [
      "Prove that dumped imports are the sole and exclusive cause of every loss suffered by domestic producers.",
      "Examine other known injurious factors and avoid attributing their harm to dumped imports.",
      "Attribute all simultaneous domestic industry losses automatically to dumped imports once dumping exceeds 2%.",
      "Exclude non-dumped imports from the same exporting country when calculating total domestic consumption."
    ],
    answer: 1,
    expPlain: "不歸責原則（ADA Art. 3.5）是一刀兩面：① 傾銷**不必是唯一原因**（A 錯），② 但主管機關必須把傾銷以外的其他已知致損因素（如消費需求衰退、技術落後、原料漲價）區隔開來，**不可把別的因素造成的損害算在傾銷頭上**（B 對、C 錯）！",
    expTrap: "選項 A（「唯一原因 sole cause」）是最具迷惑性的干擾項——不論反傾銷、平衡稅還是防衛措施，都「不要求」進口是損害的唯一原因！",
    expEn: "Under ADA Art. 3.5, dumped imports need not be the sole cause of injury, but authorities must examine other known injurious factors and avoid attributing their injury to dumped imports.",
    tags: ["不歸責原則", "ADA Art.3.5"]
  },
  {
    id: "q082",
    module: 14,
    pages: "p. 255–261",
    isHighlighted: false,
    question: "Which statement regarding Anti-Dumping remedies (provisional measures, price undertakings, and definitive duties) under ADA Articles 7–9 is FALSE?",
    plainQuestion: "關於《反傾銷協定》第 7～9 條的臨時措施、價格具結與確定反傾銷稅，下列哪一項敘述是「錯誤」的？",
    keywords: [["60 days", "立案後60天"], ["price undertaking", "價格具結"], ["lesser duty rule", "從輕課稅原則"]],
    options: [
      "Provisional measures shall not be applied sooner than 60 days from the date of initiation of the investigation.",
      "Price undertakings are voluntary commitments that may be accepted only after a preliminary affirmative determination.",
      "The ADA encourages a 'lesser duty' if a duty below the dumping margin is adequate to remove domestic injury.",
      "Definitive anti-dumping duties may exceed the dumping margin by up to 20% to deter repeat dumping."
    ],
    answer: 3,
    expPlain: "反傾銷稅是救濟措施，不是懲罰性罰款！依 ADA 第 9.3 條，確定反傾銷稅**絕對不得超過傾銷差額（must not exceed the margin of dumping）**（甚至還鼓勵「從輕課稅原則 lesser duty rule」，只要能消除損害就課低一點）！所以 D 說可超過 20% 當作嚇阻懲罰完全錯誤！",
    expTrap: "A（立案滿 60 天才可課臨時稅，原則最長 4 個月）、B（初判肯定後才能接受自願價格具結）、C（鼓勵從輕課稅）三個全都是必考正確規則！",
    expEn: "Under ADA Art. 9.3, anti-dumping duties may NEVER exceed the margin of dumping (they are remedial, not punitive); Arts. 7–9 require 60 days before provisional duties, voluntary undertakings after preliminary determination, and encourage a lesser duty.",
    tags: ["反傾銷措施期限", "從輕課稅原則"]
  },

  // ==================== MODULE 15 (q083–q087) ====================
  {
    id: "q083",
    module: 15,
    pages: "p. 262, 264–267",
    isHighlighted: false,
    question: "In Canada—Aircraft, how did the Appellate Body hold that 'a benefit is thereby conferred' under Article 1.1(b) of the SCM Agreement must be assessed?",
    plainQuestion: "在《加拿大民航機案（Canada—Aircraft）》中，上訴機構如何判斷 SCM 協定第 1.1(b) 條是否「授予利益（conferring a benefit）」？",
    keywords: [["Canada—Aircraft", "加拿大民航機案"], ["market benchmark", "市場基準"], ["cost to government", "政府財政成本"]],
    options: [
      "By measuring whether the financial contribution resulted in a net budgetary cost to the granting government.",
      "By restricting 'benefit' strictly to direct cash grants and excluding government loans or equity infusions.",
      "From the recipient's view against the marketplace—whether terms beat market terms.",
      "By presuming any financial transaction between a public body and a private firm automatically confers a benefit."
    ],
    answer: 2,
    expPlain: "《加拿大民航機案》經典判例：判斷有沒有「利益（benefit）」，**不是看政府花了多少錢（cost to government，A 錯）**，而是站在「**受領企業（recipient）**」的角度，拿「**商業市場基準（market benchmark）**」來比——如果政府給的貸款利率、採購價或注資條件比市場上拿得到的更優惠，就是有授予利益！",
    expTrap: "選項 A（「政府財政成本說」）正是當年加拿大政府主張、被上訴機構徹底駁回的經典考點！",
    expEn: "In Canada—Aircraft, the Appellate Body rejected 'cost to government', holding that 'benefit' is evaluated from the recipient's perspective against a commercial market benchmark.",
    tags: ["加拿大民航機案", "授予利益基準"]
  },
  {
    id: "q084",
    module: 15,
    pages: "p. 268–270",
    isHighlighted: false,
    question: "Which statement regarding the 'specificity' requirement under Article 2 of the SCM Agreement is FALSE?",
    plainQuestion: "關於 SCM 協定第 2 條補貼「特定性（specificity）」要件，下列哪一項敘述是「錯誤」的？",
    keywords: [["specificity", "特定性"], ["de jure and de facto", "法律上與事實上"], ["prohibited subsidies", "禁止性補貼"]],
    options: [
      "Only specific subsidies are subject to SCM multilateral remedies or countervailing duties.",
      "Specificity encompasses enterprise, industry, and regional specificity, as well as de facto specificity.",
      "Prohibited subsidies under Article 3 are automatically deemed specific under Article 2.3.",
      "If a subsidy statute sets neutral eligibility criteria on paper, it can never be found specific in fact."
    ],
    answer: 3,
    expPlain: "SCM 第 2.1(c) 條明文規定：即使法規紙面上看起來中立客觀、似乎人人可申請，但若實際上只有極少數企業使用或某特定產業拿走不成比例的補助金額，依然會構成 **「事實上特定性（de facto specificity）」**！所以 D 錯！",
    expTrap: "注意 C 是正確條文！依 SCM 第 2.3 條，紅燈「禁止性補貼（出口補貼與進口替代補貼）」法律上直接**視為具特定性（deemed to be specific）**，不須再另外舉證！",
    expEn: "Under SCM Art. 2.1(c), facially neutral subsidy laws can still be de facto specific if predominantly used by limited enterprises; Art. 2.3 deems all Art. 3 prohibited subsidies specific.",
    tags: ["補貼特定性", "de facto特定性"]
  },
  {
    id: "q085",
    module: 15,
    pages: "p. 263, 271–272",
    isHighlighted: false,
    question: "Under Article 3 of the SCM Agreement, which TWO categories of subsidies are strictly PROHIBITED ('red-light' subsidies)?",
    plainQuestion: "依 SCM 協定第 3 條，哪兩類補貼屬於紅燈區「絕對禁止的補貼（prohibited subsidies）」？",
    keywords: [["export subsidies", "出口補貼"], ["import substitution subsidies", "進口替代補貼"], ["Article 3", "紅燈禁止性補貼"]],
    options: [
      "Research and development (R&D) subsidies and environmental compliance adjustment subsidies.",
      "Regional development subsidies for disadvantaged provinces and national agricultural crop insurance.",
      "All state-owned bank loans regardless of interest rate and general corporate tax depreciation allowances.",
      "Export subsidies (contingent on export performance) and import substitution (local content) subsidies."
    ],
    answer: 3,
    expPlain: "必背 SCM 第 3 條紅燈雙禁令：① **出口補貼（Art. 3.1(a)，以出口實績為條件）**；② **進口替代／當地成分補貼（Art. 3.1(b)，以優先使用國產貨替代進口貨為條件）**！兩者皆因直接嚴重扭曲貿易而絕對禁止。",
    expTrap: "選項 A（研發、環保）與 B（落後地區發展）其實是當年 SCM 第 8 條的「綠燈不可訴補貼（已於 1999 年底屆滿失效，現在歸類為一般黃燈可訴補貼）」！",
    expEn: "SCM Article 3 strictly prohibits two red-light categories: (a) export subsidies contingent on export performance, and (b) import substitution subsidies contingent on using domestic over imported goods.",
    tags: ["紅燈禁止性補貼", "SCM Art.3"]
  },
  {
    id: "q086",
    module: 15,
    pages: "p. 278–280",
    isHighlighted: false,
    question: "What is a key structural difference in available REMEDIES between dumping (Anti-Dumping Agreement) and subsidies (SCM Agreement)?",
    plainQuestion: "在救濟途徑（remedies）上，反傾銷協定與補貼暨平衡措施協定（SCM）最大的結構差異為何？",
    keywords: [["unilateral remedy", "單邊救濟"], ["multilateral remedy", "多邊爭端解決救濟"], ["two tracks", "雙軌救濟"]],
    options: [
      "Dumping permits only unilateral AD duties; subsidies permit both WTO action and unilateral CVDs.",
      "Dumping allows multilateral WTO dispute remedies against exporting states, whereas subsidies allow only unilateral duties.",
      "Both dumping and subsidies strictly prohibit unilateral border duties until a WTO Panel confirms injury.",
      "Countervailing duties under the SCM Agreement may be imposed unilaterally without proving injury or causation."
    ],
    answer: 0,
    expPlain: "超級重要對比：\n• **傾銷（私人行為）**：只能由進口國走**單邊救濟**（調查後課反傾銷稅），不能去 WTO 告出口國政府叫它停止民間企業傾銷！\n• **補貼（政府行為）**：擁有 **雙軌救濟（Two tracks）**——① **多邊途徑**（直接去 WTO 告補貼國，依 Art. 4/7 要求撤銷補貼），或 ② **單邊途徑**（進口國調查損害後課平衡稅 CVD）！",
    expTrap: "注意兩軌雖然都可以選，但針對「同一項補貼造成的國內損害」，最後只能擇一執行救濟，不可雙重懲罰（SCM Footnote 35）！",
    expEn: "Because dumping is private conduct, only unilateral anti-dumping measures exist; because subsidies are governmental, the SCM Agreement provides both Track 1 multilateral WTO remedies (Arts. 4/7) and Track 2 unilateral countervailing duties.",
    tags: ["雙軌救濟", "AD vs SCM"]
  },
  {
    id: "q087",
    module: 15,
    pages: "p. 274–277",
    isHighlighted: false,
    question: "Under Article 5 of the SCM Agreement, which three 'adverse effects' render a specific actionable ('yellow-light') subsidy challengeable before the WTO?",
    plainQuestion: "依 SCM 協定第 5 條，特定性「可訴補貼（黃燈）」造成哪三種「不利影響（adverse effects）」時，他國可向 WTO 提起控訴？",
    keywords: [["adverse effects", "不利影響"], ["nullification or impairment", "利益剝奪或減損"], ["serious prejudice", "嚴重損害"]],
    options: [
      "Injury to a domestic industry, nullification/impairment of GATT benefits, or serious prejudice.",
      "Domestic consumer price inflation, exchange-rate depreciation, and structural domestic labor shortages.",
      "Complete insolvency of competing firms, export-volume drops over 25%, and formal consumer complaints.",
      "Tariff escalation in third-country markets, breach of domestic labor laws, and falling tax revenue."
    ],
    answer: 0,
    expPlain: "背熟 SCM 第 5 條三大不利影響：(a) 損害另一會員之國內產業（injury）；(b) 剝奪或減損另一會員於 GATT 1994 下之利益（nullification or impairment，特別是關稅減讓利益）；(c) 對另一會員利益造成「**嚴重損害（serious prejudice，含之虞）**」（例如排擠他在第三國市場的出口）！",
    expTrap: "記得「嚴重損害（serious prejudice）」是 SCM 多邊控訴獨有的武器，就算補貼貨沒進到你國內、只是在第三國市場搶走你的訂單，也能告！",
    expEn: "SCM Article 5 defines three adverse effects for actionable subsidies: (a) injury to another Member's domestic industry, (b) nullification or impairment of GATT benefits, and (c) serious prejudice (or threat thereof).",
    tags: ["可訴補貼", "SCM Art.5"]
  },

  // ==================== MODULE 16 (q088–q092) ====================
  {
    id: "q088",
    module: 16,
    pages: "p. 281, 285–286",
    isHighlighted: false,
    question: "In Argentina—Footwear (EC), which prerequisite from GATT Article XIX did the Appellate Body hold MUST STILL be demonstrated even though it is omitted from the WTO Agreement on Safeguards?",
    plainQuestion: "在《阿根廷鞋類案》中，儘管 WTO《防衛協定》條文沒寫，上訴機構仍堅持必須同時證明 GATT 第 19 條的哪一項要件？",
    keywords: [["Argentina—Footwear", "阿根廷鞋類案"], ["unforeseen developments", "無法預見之發展"], ["GATT Article XIX", "GATT第19條"]],
    options: [
      "Proof that the exporting government granted prohibited export subsidies under SCM Article 3.",
      "Proof that foreign exporting producers engaged in predatory pricing below normal domestic value.",
      "Proof that the import surge resulted from 'unforeseen developments' and GATT obligations.",
      "Prior two-thirds authorization from the Council for Trade in Goods before initiating an investigation."
    ],
    answer: 2,
    expPlain: "超必考判例《阿根廷鞋類案》：GATT Art. XIX 與《防衛協定》必須「**累積併用（cumulative application）**」！雖然《防衛協定》沒寫，但進口國在採取防衛措施前，依然必須證明進口暴增是由「**無法預見之發展（unforeseen developments）**」以及履行 GATT 義務之效果所引起！",
    expTrap: "A（補貼）與 B（低價傾銷）全是不公平貿易救濟的要件；防衛措施針對的是「公平貿易」，不問出口國有無不公平行為！",
    expEn: "In Argentina—Footwear (EC), the Appellate Body held GATT Art. XIX and the Agreement on Safeguards apply cumulatively, so 'unforeseen developments' must still be demonstrated.",
    tags: ["無法預見之發展", "阿根廷鞋類案"]
  },
  {
    id: "q089",
    module: 16,
    pages: "p. 285, 287–288",
    isHighlighted: false,
    question: "Under Articles 7 and 11 of the Agreement on Safeguards, what is the standard duration cap for a safeguard measure, and how are 'grey-area measures' (VERs, VRAs, OMAs) treated?",
    plainQuestion: "依《防衛協定》第 7 條與第 11 條，防衛措施的標準實施年限上限為何？對 VERs、VRAs、OMAs 等「灰色區域措施」作何規範？",
    keywords: [["4 years / 8 years", "初次4年／總計8年"], ["grey-area measures", "灰色區域措施"]],
    options: [
      "Initial max 2 years (4 years total); grey-area measures are permitted if bilaterally notified to WTO.",
      "Initial max 4 years (8 years total); grey-area measures (VERs, VRAs, OMAs) are prohibited.",
      "Initial max 5 years (10 years total for all Members); VERs are preferred over formal import quotas.",
      "Indefinite duration while imports remain elevated; OMAs remain permitted for textiles and steel."
    ],
    answer: 1,
    expPlain: "防衛協定兩大硬指標（Art. 7 & Art. 11）：① 一般會員初次最長 **4 年**，若證實仍屬必要且產業正在進行調整，展延後總計最長 **8 年**（開發中國家可多 2 年至總計 10 年）；② 第 11.1(b) 條全面**禁止** VER、VRA、OMA 等灰色區域措施！",
    expTrap: "小心 C 的「10 years for all Members」——總計 10 年僅限「開發中國家（Art. 9.2）」，一般標準上限是 **4 年／8 年**！",
    expEn: "Under Safeguards Arts. 7 & 11, standard duration is max 4 years initially and 8 years total (10 for developing Members under Art. 9.2), and grey-area measures (VERs/VRAs/OMAs) are strictly prohibited.",
    tags: ["防衛措施期限", "禁止灰色區域措施"]
  },
  {
    id: "q090",
    module: 16,
    pages: "p. 289–291",
    isHighlighted: false,
    question: "Although Safeguards Article 2.2 requires measures to be applied irrespective of source (MFN basis), which TWO exceptions allow selective adjustment or exemption?",
    plainQuestion: "雖然《防衛協定》第 2.2 條要求防衛措施原則上應不分來源國（MFN）實施，但哪兩個條文允許選擇性調整或豁免？",
    keywords: [["quota modulation", "配額調整 Art.5.2(b)"], ["developing countries", "開發中國家微量豁免 Art.9.1"]],
    options: [
      "Exempting all regional trade agreement partners automatically, and targeting only non-market economies.",
      "There are zero exceptions to MFN application anywhere in the text of the Agreement on Safeguards.",
      "Targeting only Members holding a bilateral trade surplus, and exempting primary agricultural products.",
      "Quota modulation for disproportionate surges (Art. 5.2(b)) and developing de minimis exemption (Art. 9.1)."
    ],
    answer: 3,
    expPlain: "防衛協定對 MFN 的兩大明文例外：① **配額調整（Quota modulation, Art. 5.2(b)）**：若某特定會員進口量不成比例暴增，可偏離歷史份額單獨調整其配額；② **開發中國家微量豁免（Art. 9.1）**：單一開發中國家進口占比 ≤ 3%（且這些微量國家合計 ≤ 9%）者，豁免課徵防衛措施！",
    expTrap: "特別注意 A：若會員在 RTA 下把盟友排除在防衛措施外，須遵守「平行主義（parallelism）」——調查損害時也不能把盟友的進口算進去，絕不是自動豁免！",
    expEn: "Two express exceptions to MFN in the Safeguards Agreement are Art. 5.2(b) quota modulation for disproportionate import surges and Art. 9.1 de minimis exemption for developing countries (≤3% individual / ≤9% collective).",
    tags: ["防衛措施MFN例外", "3%/9%微量豁免"]
  },
  {
    id: "q091",
    module: 16,
    pages: "p. 292–297",
    isHighlighted: false,
    question: "Comparing Anti-Dumping, Countervailing Measures, and Safeguards (Slide p. 297), which statement is CORRECT?",
    plainQuestion: "綜合比較「反傾銷、平衡稅、防衛措施」三大貿易救濟制度（簡報 p. 297），下列哪一項敘述正確？",
    keywords: [["serious injury", "嚴重損害"], ["material injury", "實質損害"], ["compensation", "補償義務"]],
    options: [
      "Safeguards target fair trade, require 'serious injury', allow tariffs/QRs, and involve compensation.",
      "All three trade remedy instruments target unfair trade practices and apply the identical 'material injury' threshold.",
      "Safeguards may be imposed solely as customs duties and can never take the form of quantitative restrictions.",
      "Anti-dumping measures require proving 'serious injury', whereas safeguards require only 'material injury'."
    ],
    answer: 0,
    expPlain: "必背三大救濟總比較表：\n• **反傾銷（AD）／平衡稅（CVD）**：針對「不公平貿易」、門檻較低（**實質損害 material injury**）、只能課「**關稅**」、不須給出口國補償、針對特定國家課徵！\n• **防衛措施（Safeguards）**：針對「**公平貿易**」、門檻最高（**嚴重損害 serious injury**）、可用「**關稅或配額**」、須維持實質同等減讓水準（**補償義務 Art. 8**）、原則上 MFN 一體適用！",
    expTrap: "D 把「serious injury（防衛）」跟「material injury（反傾銷／平衡稅）」剛好寫反了！",
    expEn: "Unlike AD/CVD (unfair trade, material injury, duties only, no compensation), Safeguards address fair trade, require the stricter 'serious injury' standard, allow tariffs or QRs, and entail compensation (Art. 8).",
    tags: ["三大貿易救濟總比較", "嚴重vs實質損害"]
  },
  {
    id: "q092",
    module: 16,
    pages: "p. 282–284",
    isHighlighted: false,
    question: "Under Section 16 of China's WTO Accession Protocol, for how many years after China's accession could WTO Members invoke the Transitional Product-Specific Safeguard Mechanism?",
    plainQuestion: "依《中國 WTO 入會議定書》第 16 條，其他 WTO 會員在中國入會後幾年內可針對中國產品啟動「過渡性特定產品防衛機制」？",
    keywords: [["Transitional Product-Specific Safeguard", "中國特定產品防衛機制"], ["market disruption", "市場擾亂"], ["12 years", "12年"]],
    options: [
      "5 years after accession (until 2006).",
      "12 years after accession (until 2013).",
      "8 years after accession (until 2009).",
      "15 years after accession (until 2016)."
    ],
    answer: 1,
    expPlain: "簡報 p. 282–284 專題記憶點：中國 2001 年入會，特定產品防衛機制（門檻為「市場擾亂 market disruption」，比嚴重損害低，且可單獨針對中國）有效期限為 **入會後 12 年（至 2013 年 12 月終止）**！（註：15 年至 2016 年是反傾銷「非市場經濟替代國」條款！）",
    expTrap: "選項 D 的 15 年（2016）是反傾銷非市場經濟條款的期限，千萬別跟 12 年（2013）的特定產品防衛機制搞混！",
    expEn: "China's Transitional Product-Specific Safeguard Mechanism (Section 16 of China's Accession Protocol) terminated 12 years after accession (December 2013), distinct from the 15-year NME dumping provision.",
    tags: ["中國入會防衛機制", "12年"]
  },

  // ==================== MODULE 17 (q093–q097, q114) ====================
  {
    id: "q093",
    module: 17,
    pages: "p. 299, 303",
    isHighlighted: false,
    question: "Why do barriers to international trade in services take the form of domestic regulations rather than border tariffs?",
    plainQuestion: "為何國際服務貿易的障礙主要是「國內規章（domestic regulations）」，而非海關邊境關稅？",
    keywords: [["intangible and non-storable", "無形且不可儲存"], ["domestic regulations", "國內規章"]],
    options: [
      "Because GATS Article XVI prohibits WTO Members from applying any domestic regulations to foreign services.",
      "Because services are intangible and non-storable, produced and consumed inside national territories.",
      "Because customs duties on all service sectors were already bound at 0% under GATT Article II Schedules.",
      "Because international service transactions occur exclusively through electronic cross-border transmission."
    ],
    answer: 1,
    expPlain: "服務不像實體貨品會裝在貨櫃裡經過海關報關——服務具有「**無形性（intangible）與不可儲存性（non-storable）**」，往往在境內同時生產與消費，因此各國限制外國服務的方式不是收關稅，而是透過執照門檻、外資持股上限、分支家數限制等「國內規章」！",
    expTrap: "A 錯在 GATS 明確承認會員的「管制權（right to regulate）」；C 錯在服務根本沒關稅；D 錯在服務有四種模式，不只電子跨境（Mode 1）。",
    expEn: "Because services are intangible and non-storable—simultaneously produced and consumed across borders or inside territories—trade barriers arise primarily from domestic regulatory regimes rather than customs tariffs.",
    tags: ["服務貿易特性", "國內規章"]
  },
  {
    id: "q094",
    module: 17,
    pages: "p. 302",
    isHighlighted: false,
    question: "A Taiwanese student travels to London to enroll in a university degree program, while a Japanese bank establishes a physical branch in Taipei. Which GATS Modes of Supply do these two cases represent respectively?",
    plainQuestion: "「台灣學生赴倫敦就讀大學學位」與「日本銀行來台北設立實體分行」，分別屬於 GATS 的哪兩種服務提供模式？",
    keywords: [["Mode 2", "模式二：國外消費"], ["Mode 3", "模式三：商業據點呈現"]],
    options: [
      "Mode 1 (cross-border supply) and Mode 4 (presence of natural persons).",
      "Mode 4 (presence of natural persons) and Mode 1 (cross-border supply).",
      "Mode 3 (commercial presence) and Mode 2 (consumption abroad).",
      "Mode 2 (consumption abroad) and Mode 3 (commercial presence)."
    ],
    answer: 3,
    expPlain: "拆解兩個動作：① 台灣學生（消費者）飛去倫敦消費教育服務＝**Mode 2（國外消費）**；② 日本銀行（外國企業）來台北開實體分行＝**Mode 3（商業據點呈現）**！合起來依序是 **Mode 2 與 Mode 3**（D）！",
    expTrap: "選項 C 故意把順序對調（Mode 3 和 Mode 2），做「respectively（分別地）」題一定要核對前後順序！",
    expEn: "A student traveling abroad to study is Mode 2 (consumption abroad), and a foreign bank opening a local branch is Mode 3 (commercial presence).",
    tags: ["GATS四種模式", "Mode 2與Mode 3"]
  },
  {
    id: "q095",
    module: 17,
    pages: "p. 304–306",
    isHighlighted: false,
    question: "Which of the following government measures is NOT one of the six quantitative/legal-form Market Access limitations prohibited (when committed) under GATS Article XVI:2?",
    plainQuestion: "在已做出開放承諾的業別中，下列哪一種政府規定「不屬於」GATS 第 16.2 條列舉禁止的六大市場進入限制？",
    keywords: [["GATS Article XVI:2", "六大市場進入限制"], ["domestic regulation", "國內規章資格審查"]],
    options: [
      "Limiting the maximum number of foreign commercial banks permitted to operate within the territory.",
      "Requiring foreign service suppliers to establish a formal joint venture with a domestic corporate partner.",
      "Requiring all civil engineers to pass a technical licensing exam for professional competence.",
      "Capping foreign equity participation in domestic telecommunications enterprises strictly at 49%."
    ],
    answer: 2,
    expPlain: "GATS 第 16.2 條列舉的六大市場進入限制全是「**數量限制**（家數上限 A、交易總值、營運總數、僱用人數上限、外資持股上限 D）或**特定法人型態要求**（強制合資 B）」；至於「要求工程師通過專業執照考試（C）」屬於品質與資格審查，歸 **Art. VI 國內規章**，並非市場進入限制！",
    expTrap: "這題超考實務直覺！A（家數限制 Art. XVI:2(a)）、B（合資法人型態限制 Art. XVI:2(e)）、D（外資持股上限 Art. XVI:2(f)）全在六大清單內，唯有 C 是品質資格要求！",
    expEn: "GATS Art. XVI:2 exhaustively lists six quantitative/legal-entity limitations (number of suppliers, value, operations, personnel, legal form/JV, foreign equity); technical licensing exams are qualitative domestic regulations under Art. VI.",
    tags: ["GATS六大市場進入限制", "Art.XVI:2 vs VI"]
  },
  {
    id: "q096",
    module: 17,
    pages: "p. 307–311",
    isHighlighted: false,
    question: "In a WTO Member's GATS Schedule of Specific Commitments, what do the entries 'None' and 'Unbound' signify in the Market Access or National Treatment column?",
    plainQuestion: "在會員的 GATS 特定承諾表中，市場進入或國民待遇欄位填寫 `None` 與 `Unbound` 各代表何種法律意義？",
    keywords: [["None", "無限制（完全開放承諾）"], ["Unbound", "不作承諾（保留設限自由）"]],
    options: [
      "'None' means full commitment with no limitations, whereas 'Unbound' means no commitment is undertaken.",
      "'None' means zero market access is permitted, whereas 'Unbound' means unrestricted free-market access.",
      "'None' applies exclusively to horizontal commitments, whereas 'Unbound' applies only to Mode 4.",
      "'None' prohibits enforcing domestic licensing standards, whereas 'Unbound' waives the MFN obligation."
    ],
    answer: 0,
    expPlain: "最常看反的英文術語！承諾表欄位名稱是「**Limitations（限制）**」：\n• 填 **`None`**＝「限制為無」＝**完全開放承諾（Full commitment）**！\n• 填 **`Unbound`**＝「不受約束」＝**不作承諾（No commitment，政府保留隨時設限或關閉的自由）**！",
    expTrap: "選項 B 就是專騙照英文直覺猜的人（以為 None＝不開放、Unbound＝無束縛很自由，結果完全相反！）",
    expEn: "Because GATS Schedule columns list 'Limitations', 'None' signifies NO limitations (full commitment), whereas 'Unbound' signifies NO binding commitment (retaining regulatory freedom to restrict).",
    tags: ["None與Unbound", "GATS承諾表"]
  },
  {
    id: "q097",
    module: 17,
    pages: "p. 308–309, 312",
    isHighlighted: false,
    question: "In GATS Schedules of Specific Commitments, what is the function of 'horizontal commitments,' and which Mode of Supply typically faces the MOST restrictions versus the FEWEST?",
    plainQuestion: "在 GATS 承諾表中，「水平承諾（horizontal commitments）」的作用為何？實務上哪種提供模式受到「最多」限制、哪種受到「最少」限制？",
    keywords: [["horizontal commitments", "水平承諾"], ["Mode 4", "自然人呈現（限制最多）"], ["Mode 2", "國外消費（限制最少）"]],
    options: [
      "Horizontal commitments apply across all scheduled sectors; Mode 4 faces the most restrictions while Mode 2 faces the fewest.",
      "Horizontal commitments apply solely to financial services; Mode 2 faces the most restrictions while Mode 4 faces the fewest.",
      "Horizontal commitments override MFN exemptions; Mode 3 faces the fewest restrictions while Mode 1 faces the most.",
      "Horizontal commitments bind only unscheduled sectors; Mode 1 and Mode 4 face identical restriction levels."
    ],
    answer: 0,
    expPlain: "兩個實務必背常識：① **水平承諾（Horizontal commitments）** 寫在承諾表最前面，一體適用於表內**所有已列入的業別**（例如外人土地取得或高階經理人簽證上限，避免每個業別重複抄寫）；② 實務上因涉及移民與本國就業，**Mode 4（自然人呈現）限制最多**（多寫 Unbound except...），而 **Mode 2（國外消費，如出國觀光留學）限制最少**！",
    expTrap: "選項 B 把最多限制（Mode 4）跟最少限制（Mode 2）完全寫反！",
    expEn: "Horizontal commitments apply uniformly across all scheduled sectors to avoid repetition; in practice, Mode 4 (movement of natural persons) is the most restricted, while Mode 2 (consumption abroad) is the least restricted.",
    tags: ["水平承諾", "Mode4最多Mode2最少"]
  },
  {
    id: "q114",
    module: 17,
    pages: "p. 301, 308",
    isHighlighted: false,
    question: "Under the GATS positive-list architecture, how are 'general obligations' distinguished from 'specific commitments'?",
    plainQuestion: "在 GATS 的正面表列架構下，「一般義務（general obligations）」與「特定承諾（specific commitments）」如何劃分？",
    keywords: [["general obligations", "一般義務"], ["specific commitments", "特定承諾"], ["positive-list approach", "正面表列法"]],
    options: [
      "Market Access (Art. XVI) and National Treatment (Art. XVII) are general obligations; MFN applies only when scheduled.",
      "All GATS obligations, including MFN and Transparency, apply solely to sectors inscribed in a Member's Schedule.",
      "National Treatment (Art. XVII) applies automatically across all service sectors just like GATT Article III.",
      "MFN (Art. II) & Transparency (Art. III) are general obligations; Arts. XVI & XVII are specific commitments."
    ],
    answer: 3,
    expPlain: "GATS 跟 GATT 最大的架構差異就在「**國民待遇（NT）**」：\n• GATT 的 NT（Art. III）是**全體貨品自動適用**；\n• GATS 採「正面表列（positive-list）」：**MFN（Art. II）與透明化（Art. III）是一般義務**（全業別適用，除豁免清單外）；而 **市場進入（Art. XVI）、國民待遇（Art. XVII）與額外承諾（Art. XVIII）屬於特定承諾**，只有寫進承諾表的業別與模式才受拘束！",
    expTrap: "選項 C 最容易騙到習慣 GATT 思維的人——切記在 GATS 裡「國民待遇（Art. XVII）不是自動全業別適用」！",
    expEn: "Under GATS, MFN (Art. II) and Transparency (Art. III) are general obligations, whereas Market Access (Art. XVI), National Treatment (Art. XVII), and Additional Commitments (Art. XVIII) apply only where scheduled.",
    tags: ["GATS正面表列", "一般義務vs特定承諾"]
  },

  // ==================== MODULE 18 (q098–q104, q115) ====================
  {
    id: "q098",
    module: 18,
    pages: "p. 314, 317–319",
    isHighlighted: false,
    question: "Which two major WIPO conventions were directly incorporated into the TRIPS Agreement, and what did developing countries ('the South') secure in the Uruguay Round trade-off?",
    plainQuestion: "TRIPS 協定直接納入哪兩大既有 WIPO 公約的核心條文？開發中國家（南方）在南北交換條件中換到了什麼？",
    keywords: [["Paris Convention", "巴黎公約（工業財產）"], ["Berne Convention", "伯恩公約（文學藝術）"], ["North-South trade-off", "南北談判交換"]],
    options: [
      "Havana Charter and Kyoto Convention; developing countries secured permanent exemption from pharmaceutical patents.",
      "Vienna Convention and Chicago Convention; developing countries gained royalty-free compulsory licenses indefinitely.",
      "Paris & Berne Conventions; developing Members gained DSU rules, minimum standards, and transition periods.",
      "Paris Convention and Hague Convention; developing countries gained collective veto power over TRIPS Council rulings."
    ],
    answer: 2,
    expPlain: "TRIPS 的歷史背景與「Plus Approach」：① 納入 **《巴黎公約》（1883，工業財產權：專利／商標）** 與 **《伯恩公約》（1886，文學藝術著作權）**（加上羅馬公約、華盛頓條約）；② 南方國家願意接受高標準智財保護，是為了換取北方國家放棄 301 單邊制裁（納入多邊 DSU）、開放農業／紡織品市場、僅訂最低標準，以及 5–11 年過渡期間！",
    expTrap: "記住兩個公約名稱與分工：巴黎（工業財產：專利商標）、伯恩（文學藝術：著作權）！",
    expEn: "TRIPS builds directly on the Paris Convention (industrial property) and Berne Convention (copyright); in the Uruguay Round bargain, developing countries obtained multilateral DSU discipline, minimum-standards flexibility, and transitional periods.",
    tags: ["巴黎與伯恩公約", "南北交換"]
  },
  {
    id: "q099",
    module: 18,
    pages: "p. 321–324",
    isHighlighted: false,
    question: "Under TRIPS Article 27.3(b), WTO Members may exclude certain biological inventions from patentability, but which subject matter MUST remain eligible for patent protection?",
    plainQuestion: "依 TRIPS 第 27.3(b) 條，會員雖可將部分生物領域排除於可專利標的之外，但下列哪一項「必須」給予專利保護（不得排除）？",
    keywords: [["Article 27.3(b)", "可專利標的排除例外"], ["micro-organisms", "微生物"], ["microbiological processes", "微生物學方法"]],
    options: [
      "Diagnostic, therapeutic, and surgical methods for the treatment of humans or animals.",
      "Higher plants and animals other than micro-organisms.",
      "Essentially biological processes for the production of plants or animals.",
      "Micro-organisms, as well as non-biological and microbiological processes."
    ],
    answer: 3,
    expPlain: "背熟 TRIPS 第 27.3 條的「可排除 vs 不可排除」紅線：\n• **得排除（may exclude）**：(a) 動植物診斷、治療與外科手術方法（A）；(b) 動植物本身（B）及生產動植物之主要生物學方法（C）\n• **必須給專利（不得排除）**：**微生物（micro-organisms）**，以及**非生物學與微生物學方法（non-biological and microbiological processes）**（D）！（植物品種則須以專利或有效之專屬制度 sui generis 保護）",
    expTrap: "A、B、C 全都是 Art. 27.3 明文「允許排除」的項目，只有 D 是「必須給專利」的例外中的例外！",
    expEn: "Under TRIPS Art. 27.3(b), Members may exclude plants, animals, and essentially biological processes, but MUST allow patenting of micro-organisms and non-biological/microbiological processes.",
    tags: ["TRIPS Art.27.3", "微生物專利"]
  },
  {
    id: "q100",
    module: 18,
    pages: "p. 326–327",
    isHighlighted: false,
    question: "Under TRIPS Articles 29 and 33, what is the minimum patent protection term, from what date is it counted, and is requiring disclosure of the 'best mode' mandatory?",
    plainQuestion: "依 TRIPS 第 29 條與第 33 條，專利最低保護期多久？從哪一天起算？要求申請人揭露「最佳實施例（best mode）」是強制還是選擇性的？",
    keywords: [["20 years", "20年"], ["filing date", "申請日"], ["best mode", "最佳實施例"]],
    options: [
      "At least 20 years from the granting date; indicating the best mode is strictly mandatory.",
      "At least 20 years from the filing date; Members may (optionally) require indicating the best mode.",
      "At least 15 years from the filing date; requiring best-mode disclosure is prohibited.",
      "At least 20 years from commercial publication; indicating the best mode is mandatory only for pharmaceuticals."
    ],
    answer: 1,
    expPlain: "兩個極細數字與動詞考點：① 依 Art. 33，專利保護期間「**自申請日起算至少 20 年（20 years counted from the filing date）**」（絕不是核准日 granting date！）；② 依 Art. 29.1，清楚充分揭露發明使熟習技藝者可實施是「強制（shall）」，但要求指出「**最佳實施例（best mode）**」則是「**得（may，選擇性）**」！",
    expTrap: "選項 A 偷換了兩個地方：把 `filing date（申請日）` 換成 `granting date（核准日）`，又把 `may（得）` 換成 `mandatory（強制）`！",
    expEn: "TRIPS Art. 33 mandates a minimum patent term of 20 years counted from the FILING date; Art. 29.1 states Members MAY (optionally) require indicating the best mode.",
    tags: ["專利20年申請日", "最佳實施例"]
  },
  {
    id: "q101",
    module: 18,
    pages: "p. 328–331",
    isHighlighted: false,
    question: "In Canada—Pharmaceutical Patents, what does the 'Bolar' (regulatory review / early-working) exception upheld under TRIPS Article 30 allow?",
    plainQuestion: "在《加拿大藥品專利案》中，依 TRIPS 第 30 條獲認合法的「波拉例外（Bolar / early-working exception）」允許什麼行為？",
    keywords: [["Bolar exception", "波拉例外"], ["TRIPS Article 30", "專利權有限例外"], ["generic drug", "學名藥"]],
    options: [
      "Allowing generic manufacturers to stockpile patented drugs commercially 6 months before patent expiry.",
      "Allowing governments to revoke pharmaceutical patents unilaterally without judicial review.",
      "Allowing generic manufacturers to conduct regulatory testing and seek market approval before patent expiry.",
      "Extending the 20-year patent term automatically whenever regulatory drug approval is delayed."
    ],
    answer: 2,
    expPlain: "超級經典《加拿大藥品專利案》一刀切兩半：\n• **波拉例外（Bolar / Regulatory review exception）→ 合法！** 允許學名藥廠在專利到期前，先做實驗並送衛福部申請上市許可，讓學名藥在專利到期隔天就能準時上市！\n• **庫存例外（Stockpiling exception，選項 A）→ 違法！** 允許專利到期前 6 個月就先大量生產囤貨，不當侵害專利權人之正常利用，違反 Art. 30 三步測試！",
    expTrap: "選項 A 正是同一案《加拿大藥品專利案》中被小組判「違法」的 Stockpiling exception——把同一案的兩個例外並排最像法學院教授考題！",
    expEn: "In Canada—Pharmaceutical Patents, the Panel upheld the Bolar regulatory-review exception under TRIPS Art. 30 (allowing pre-expiry approval testing) while striking down the commercial stockpiling exception.",
    tags: ["波拉例外Bolar", "加拿大藥品案"]
  },
  {
    id: "q102",
    module: 18,
    pages: "p. 332–338",
    isHighlighted: false,
    question: "Under TRIPS Article 31 (Compulsory Licensing), when may the requirement of PRIOR commercial negotiation with the patent holder be waived, and what remuneration standard applies?",
    plainQuestion: "依 TRIPS 第 31 條核發強制授權時，何種情形可免除「事前向專利權人合理商業協商」？應給付何種標準之補償金？",
    keywords: [["Article 31(b)", "免除事前協商情形"], ["adequate remuneration", "適當補償金"]],
    options: [
      "Waived in emergency, public non-commercial use, or anti-competitive cases; pay 'adequate' remuneration.",
      "Prior negotiation may never be waived under any circumstances; remuneration must equal full monopoly profits.",
      "Waived solely for semiconductor technology; remuneration is fully exempted during public health emergencies.",
      "Waived whenever domestic generic firms seek to export pharmaceuticals; remuneration must be purely nominal."
    ],
    answer: 0,
    expPlain: "背熟 TRIPS 第 31 條三種可跳過事前協商的情形：① 國家緊急危難或極度緊急情勢（Art. 31(b)）、② 非商業性公共使用（Art. 31(b)）、③ 經司法或行政程序認定為反競爭行為（Art. 31(k)）！而補償金的精準條文用語是「**適當補償（adequate remuneration，Art. 31(h)）**」！",
    expTrap: "注意選項 C 的半導體技術其實恰恰相反——依 Art. 31(c)，半導體技術強制授權受到「最嚴格限制」（僅限非商業公共使用或矯正反競爭行為）！",
    expEn: "Under TRIPS Art. 31(b) & (k), prior negotiation may be waived in national emergencies/extreme urgency, public non-commercial use, or anti-competitive practices; Art. 31(h) requires 'adequate remuneration'.",
    tags: ["強制授權Art.31", "適當補償金"]
  },
  {
    id: "q103",
    module: 18,
    pages: "p. 339–340",
    isHighlighted: false,
    question: "Under TRIPS Article 34, under what circumstances may a judicial authority reverse the burden of proof and order the DEFENDANT to prove its manufacturing process differs from a patented process?",
    plainQuestion: "依 TRIPS 第 34 條，在什麼訴訟與條件下，法院可將「舉證責任倒置」要求被告自證未使用原告專利？",
    keywords: [["Article 34", "舉證責任倒置"], ["process patent", "方法專利"], ["new product", "新產品"]],
    options: [
      "In any civil copyright or trademark infringement lawsuit involving commercial-scale counterfeiting operations.",
      "In process patent suits when the product is 'new', or likely made by the process and unverifiable.",
      "In all product patent infringement lawsuits whenever the plaintiff is a foreign WTO Member enterprise.",
      "In process patent infringement suits only when the defendant refuses to submit its factory records voluntarily."
    ],
    answer: 1,
    expPlain: "為什麼只有「**方法專利（process patent）**」需要舉證責任倒置？因為你只看對手賣出來的成品，很難鑽進對手工廠偷看他到底用什麼化學製程做出來的！所以 TRIPS 第 34 條規定在**方法專利民事訴訟**中，只要該方法產出的是「**新產品**」，或「高度可能係用該專利方法製造且專利權人盡合理努力仍無法查明實際製程」，即可令被告自證清白！",
    expTrap: "鎖定兩個關鍵詞：**方法專利（process patent）**（不是物品專利，也不是著作權商標！）＋ **新產品（new）或高度可能**！",
    expEn: "TRIPS Art. 34 allows reversal of the burden of proof in civil PROCESS patent litigation if the resulting product is new, or there is a substantial likelihood it was made by the process and the owner could not determine the actual process.",
    tags: ["舉證責任倒置", "方法專利Art.34"]
  },
  {
    id: "q104",
    module: 18,
    pages: "p. 341–343",
    isHighlighted: false,
    question: "Which statement regarding TRIPS transitional periods (Articles 65–66) and Exclusive Marketing Rights (EMRs, Article 70.9) is TRUE?",
    plainQuestion: "關於 TRIPS 的過渡期間（第 65–66 條）與獨占行銷權（EMR，第 70.9 條），下列哪一項敘述正確？",
    keywords: [["transitional periods", "過渡期間"], ["Exclusive Marketing Rights (EMRs)", "獨占行銷權"], ["NT and MFN", "不可延後適用"]],
    options: [
      "Transitional periods allowed developing countries to delay National Treatment and MFN obligations for 5 years.",
      "Exclusive Marketing Rights granted broader protection than a patent, including barring manufacture for export.",
      "Developing: 5 yrs (10 pharma), LDCs: 11 yrs; NT/MFN not delayed; EMRs up to 5 years.",
      "Developing countries had to submit a formal waiver request to the TRIPS Council before using transitional periods."
    ],
    answer: 2,
    expPlain: "背熟 TRIPS 過渡期四個硬重點：① 開發中國家一般 **5 年**（原本沒給藥品／農化品「產品專利」者，該領域享 **10 年**）；② LDC 原為 **11 年**（後來多次展延）；③ **NT 與 MFN（Arts. 3–5）一律自第 1 年生效，不可延後（Art. 65.2）**；④ 過渡期間的信箱申請若獲上市核准，享最長 **5 年之獨占行銷權（EMR）**（或至專利核准／駁回為止，以較短者為準）！",
    expTrap: "選項 A 是超級必考陷阱——Art. 65.2 明文把 **Articles 3, 4 and 5（NT 與 MFN）** 排除在過渡期延後之外！",
    expEn: "Under TRIPS Arts. 65–66 & 70.9, developing countries had 5 years (10 for new product patents like pharma) and LDCs 11 years initially, NT/MFN could NOT be delayed, and EMRs lasted up to 5 years (or until patent grant/rejection).",
    tags: ["TRIPS過渡期", "獨占行銷權EMR"]
  },
  {
    id: "q115",
    module: 18,
    pages: "p. 338",
    isHighlighted: false,
    question: "Under TRIPS Article 31(l), when a compulsory license is granted to permit exploitation of a SECOND (dependent) patent that cannot be worked without infringing an EARLIER (first) patent, which condition is NOT required?",
    plainQuestion: "依 TRIPS 第 31(l) 條針對「從屬專利（第二專利會侵害第一專利）」核發強制授權時，下列哪一項「不是」條文要求的條件？",
    keywords: [["Article 31(l)", "從屬專利強制授權"], ["important technical advance", "重要技術進步"], ["cross-license", "交叉授權"]],
    options: [
      "The second patent must involve an important technical advance of considerable economic significance.",
      "The owner of the first patent must be entitled to a cross-license on reasonable terms to use the second patent.",
      "The authorized use of the first patent must be non-assignable except with the assignment of the second patent.",
      "The first patent must be permanently revoked by the granting authority upon issuance of the compulsory license."
    ],
    answer: 3,
    expPlain: "背熟 TRIPS 第 31(l) 條從屬專利三要件：(i) 第二專利須具相當經濟意義的「**重要技術進步**」（A 對）；(ii) 第一專利權人有權依合理條件取得「**交叉授權（cross-license）**」來使用第二專利（B 對）；(iii) 該強制授權原則上「**不得單獨轉讓**」，除與第二專利一併移轉外（C 對）。第一專利當然不會被撤銷（D 錯）！",
    expTrap: "注意題目問的是 **NOT** required！前三個選項正是 Art. 31(l)(i)、(ii)、(iii) 的完整三條要件。",
    expEn: "TRIPS Art. 31(l) requires: (i) important technical advance of considerable economic significance, (ii) cross-license on reasonable terms for the first patent holder, and (iii) non-assignability except with the second patent — it never revokes the first patent.",
    tags: ["從屬專利", "TRIPS Art.31(l)"]
  },

  // ==================== MODULE 19 (q105–q111) ====================
  {
    id: "q105",
    module: 19,
    pages: "p. 346–347",
    isHighlighted: false,
    question: "Which trio accurately identifies the THREE major institutional innovations introduced by the WTO Dispute Settlement Understanding (DSU) over GATT 1947?",
    plainQuestion: "相較於舊 GATT 1947，WTO《爭端解決瞭解書（DSU）》引進了哪「三大核心制度創新」？",
    keywords: [["reverse consensus", "反共識決"], ["strict timeframes", "嚴格時程限制"], ["appellate review", "上訴審查機制"]],
    options: [
      "Private investor standing, retroactive monetary damages, and remand authority to panels.",
      "Positive consensus voting, advisory legal opinions, and mandatory diplomatic mediation.",
      "Semi-automatic adoption via reverse consensus, strict procedural timeframes, and appellate review.",
      "Elimination of consultations, permanent five-judge panels, and majority-vote report adoption."
    ],
    answer: 2,
    expPlain: "舊 GATT 1947 最大的毛病就是「敗訴國可以一票否決報告採認（正面共識決）」且拖延無止盡！烏拉圭回合為了讓美國放棄 301 單邊制裁，打造了 DSU 三大創新：① **反共識決（準自動通過）**、② **各階段嚴格時程**、③ **常設上訴機構（Appellate Body）二審救濟**！",
    expTrap: "記住 WTO 爭端解決「沒有」私人起訴權、沒有溯及既往金錢賠償、沒有諮詢意見，也沒有發回更審權（所以 A、B 必錯）！",
    expEn: "The DSU's three hallmark institutional innovations over GATT 1947 are reverse consensus (semi-automatic adoption), strict procedural timeframes, and an Appellate Body for legal review.",
    tags: ["DSU三大創新", "爭端解決"]
  },
  {
    id: "q106",
    module: 19,
    pages: "p. 350",
    isHighlighted: false,
    question: "Under Appendix 1 of the DSU, which WTO instrument is NOT a 'covered agreement' subject to WTO dispute settlement?",
    plainQuestion: "依 DSU 附錄 1，下列哪一個 WTO 機制「不屬於」可提起爭端解決訴訟的「涵蓋協定（covered agreements）」？",
    keywords: [["covered agreements", "涵蓋協定"], ["TPRM", "貿易政策檢討機制"]],
    options: [
      "GATT 1994 and the Annex 1A multilateral agreements on trade in goods.",
      "The General Agreement on Trade in Services (GATS) in Annex 1B.",
      "The Agreement on Trade-Related Aspects of Intellectual Property Rights (TRIPS) in Annex 1C.",
      "The Trade Policy Review Mechanism (TPRM) in Annex 3."
    ],
    answer: 3,
    expPlain: "超級送分必背點：Annex 3《**貿易政策檢討機制（TPRM）**》明文規定其目的僅在於提升透明度與集體評鑑，**絕不得作為執行特定義務或提起爭端解決程序的依據**！所以 DSU 涵蓋 Annex 1（1A/1B/1C）、DSU 本身及部分 Annex 4 複邊協定，唯獨**不包含 Annex 3（TPRM）**！",
    expTrap: "別誤以為 Annex 4（GPA）不能用 DSU——GPA 其實「有」列在 DSU 附錄 1 中（僅限 GPA 締約方間適用），真正被完全排除的是 **Annex 3（TPRM）**！",
    expEn: "DSU Appendix 1 covers the WTO Agreement, Annex 1A/1B/1C agreements, DSU, and applicable Annex 4 PTAs, but expressly excludes the Annex 3 Trade Policy Review Mechanism (TPRM).",
    tags: ["涵蓋協定", "排除TPRM"]
  },
  {
    id: "q107",
    module: 19,
    pages: "p. 351–352",
    isHighlighted: false,
    question: "Which statement accurately describes standing and jurisdiction in the WTO dispute settlement system?",
    plainQuestion: "關於 WTO 爭端解決制度的「當事人適格（standing）」與「管轄權性質（jurisdiction）」，下列何者正確？",
    keywords: [["compulsory", "強制管轄"], ["exclusive", "專屬管轄"], ["contentious", "爭訟性管轄"]],
    options: [
      "Standing is limited to WTO Members; jurisdiction is compulsory, exclusive (DSU Art. 23), and contentious.",
      "Multinational corporations and NGOs may initiate WTO panel proceedings directly against foreign governments.",
      "A responding Member must sign an ad hoc consent agreement before a WTO Panel may exercise jurisdiction.",
      "Members may request non-binding advisory legal opinions from the Appellate Body without an actual dispute."
    ],
    answer: 0,
    expPlain: "背熟 DSU 管轄權四大關鍵詞：① **政府對政府（Government-to-government）**，只有 WTO 會員能提告（私人企業與 NGO 不可，最多遞交法庭之友意見 amicus curiae）；② **強制管轄（Compulsory）**，不須被告另簽同意書；③ **專屬管轄（Exclusive, Art. 23）**，禁止單邊認定違法與制裁（《美國 301 條款案》）；④ **爭訟性（Contentious）**，須有實際爭端，不給諮詢意見！",
    expTrap: "C 是國際法院（ICJ）的特性（須雙方同意管轄），不是 WTO！WTO 入會就自動接受強制管轄！",
    expEn: "Only WTO Members have standing (government-to-government), and DSU jurisdiction is compulsory (no separate consent), exclusive (Art. 23 bars unilateral determinations), and contentious (no advisory opinions).",
    tags: ["DSU管轄權", "Art.23專屬管轄"]
  },
  {
    id: "q108",
    module: 19,
    pages: "p. 353–355",
    isHighlighted: false,
    question: "Under the DSU, what is the maximum timeframe for appellate review (Art. 17.5), and how do FINAL remedies differ from TEMPORARY remedies (Art. 22)?",
    plainQuestion: "依 DSU 第 17.5 條與第 22 條，上訴審查最長期限為何？最終救濟與暫時救濟（補償／報復）有何本質差異？",
    keywords: [["60–90 days", "60至90天"], ["prospective", "面向未來（不溯及既往）"], ["withdrawal", "撤銷違法措施"]],
    options: [
      "Appellate review takes up to 180 days; final remedy is retroactive financial damages for past export losses.",
      "Appellate review takes 60–90 days; final remedy is withdrawal; compensation is voluntary and prospective.",
      "Appellate review takes 30 days; retaliation (suspension of concessions) is the preferred permanent remedy.",
      "Appellate review takes 90 days; temporary compensation is mandatory and covers all past private business losses."
    ],
    answer: 1,
    expPlain: "DSU 時程與救濟四大鐵律：① 上訴審查原則 **60 天、最長不得超過 90 天**（Art. 17.5）；② **首選最終救濟**永遠是「**撤銷或修正違法措施（withdrawal）**」（Art. 3.7）；③ 若敗訴國未於合理期間內履行，才啟動**暫時性救濟**：先談「**自願性補償（voluntary compensation）**」（雙方同意的降稅補償，非強制賠錢），談不成才授權報復（中止減讓）；④ 所有 WTO 救濟都是「**面向未來（prospective）**」，**絕不賠償過去已發生的損失**！",
    expTrap: "A 和 D 都踩中了「溯及既往金錢賠償（retroactive damages）」陷阱——WTO 不判賠過去的錢！",
    expEn: "DSU Art. 17.5 sets appellate review at 60–90 days; withdrawal of the WTO-inconsistent measure is the preferred final remedy, while compensation/retaliation are temporary, prospective-only remedies (compensation is voluntary).",
    tags: ["上訴90天", "面向未來救濟"]
  },
  {
    id: "q109",
    module: 19,
    pages: "p. 357, 360",
    isHighlighted: false,
    question: "For which THREE critical stages does the Dispute Settlement Body (DSB) decide by REVERSE CONSENSUS (meaning approval is automatic unless ALL Members oppose it)?",
    plainQuestion: "爭端解決機構（DSB）在以下哪「三個關鍵節點」採取「反共識決（reverse consensus）」，亦即除非全體會員（包含勝訴國自己）一致反對，否則自動通過？",
    keywords: [["reverse consensus", "反共識決"], ["DSB", "爭端解決機構"]],
    options: [
      "Appointing Appellate Body members, approving the WTO annual budget, and admitting new WTO Members.",
      "Establishing a panel (2nd meeting), adopting Panel/AB reports, and authorizing retaliation.",
      "Granting Article IX waivers, adopting authoritative treaty interpretations, and amending the DSU.",
      "Initiating consultations, appointing the WTO Director-General, and adopting TPRM review reports."
    ],
    answer: 1,
    expPlain: "超級必背 DSB「反共識決三連擊」：① **設立爭端解決小組**（於第二次 DSB 會議，第一次被告還能擋一次）；② **採認小組報告與上訴機構報告**；③ **授權報復（中止減讓）**！因為原告／勝訴國不可能反對自己，所以這三關實質上「準自動通過」！",
    expTrap: "超級細節：選項 A 中的「**任命上訴機構成員（Appointing AB members）**」採的是「**正面共識決**」而不是反共識決——這正是近年美國能單獨杯葛上訴機構法官任命、導致上訴機構停擺的制度根源！",
    expEn: "Reverse consensus applies strictly to three DSB decisions: (1) panel establishment (second meeting), (2) adoption of Panel/AB reports, and (3) authorization of retaliation. Appointing AB members requires positive consensus.",
    tags: ["反共識決三關卡", "DSB"]
  },
  {
    id: "q110",
    module: 19,
    pages: "p. 359, 361–362",
    isHighlighted: false,
    question: "How do WTO Dispute Settlement PANELS and the APPELLATE BODY differ in institutional permanence, composition, and nationality rules?",
    plainQuestion: "WTO 的「爭端解決小組（Panel）」與「上訴機構（Appellate Body）」在常設性、組成人數與國籍迴避規定上有何差別？",
    keywords: [["ad hoc vs standing", "逐案臨時 vs 常設"], ["nationality", "國籍迴避規則"], ["division of 3", "三人合議庭"]],
    options: [
      "Both Panels and the Appellate Body are standing bodies of 7 full-time judges barred from hearing cases involving their own country.",
      "Panels are standing bodies of 5 trade diplomats; the Appellate Body is appointed ad hoc for each separate appeal.",
      "Panels: ad hoc (3, excluding parties' nationals); AB: standing (7, divisions of 3 regardless of nationality).",
      "Panels may include citizens of disputing parties freely; Appellate Body members must strictly recuse themselves from cases involving their nationality."
    ],
    answer: 2,
    expPlain: "必背一審 vs 二審對照表：\n• **小組（Panel，一審）**：**逐案臨時設立（ad hoc）**、通常 **3 人**（當事國合意可 5 人）、**原則排除當事國與第三國國籍人士**！\n• **上訴機構（Appellate Body，二審）**：**常設機關（standing）**、共 **7 名兼任專家**（任期 4 年、得連任一次）、每案抽籤組成 **3 人合議庭**，且依工作程序「**不迴避國籍（regardless of nationality）**」！",
    expTrap: "選項 D 剛好把「誰要迴避國籍」寫反了——是小組（一審）排除當事國籍，上訴機構（二審）反而**不迴避國籍**！",
    expEn: "Panels are ad hoc (3 panelists, 5 by agreement; citizens of parties/third parties excluded by default), whereas the Appellate Body is standing (7 part-time members, 4-year term renewable once; sits in divisions of 3 regardless of nationality).",
    tags: ["小組vs上訴機構", "國籍迴避"]
  },
  {
    id: "q111",
    module: 19,
    pages: "p. 363–364",
    isHighlighted: false,
    question: "Under DSU Article 17, which statement accurately describes who may appeal, the scope of appellate review, and the Appellate Body's remedial powers?",
    plainQuestion: "依 DSU 第 17 條，誰有權提起上訴？上訴審查的範圍為何？上訴機構可對小組報告做出哪些處置（含能否發回更審）？",
    keywords: [["issues of law", "法律問題"], ["no remand authority", "無發回更審權"], ["DSU Article 17", "上訴審查"]],
    options: [
      "Both disputing parties and third parties may appeal; the AB reviews factual evidence de novo and may remand cases.",
      "Only disputing parties may appeal issues of law; AB may uphold, modify, or reverse, with NO remand.",
      "Any WTO Member may appeal a Panel report; the AB may only uphold or annul findings without modifying them.",
      "Only the losing party may appeal; review covers both law and new facts; the AB routinely remands incomplete claims."
    ],
    answer: 1,
    expPlain: "背熟 DSU 第 17 條上訴四大規則：① **僅爭端當事國（parties to the dispute）可上訴**（第三國不能自己提起上訴，只能在別人上訴後參加陳述意見，Art. 17.4）；② **僅審法律問題（issues of law）**（例外：依 DSU Art. 11 主張小組未盡「客觀評估事實」義務屬法律問題）；③ 可「**維持（uphold）、修改（modify）或推翻（reverse）**」（Art. 17.13）；④ **沒有發回小組更審權（NO remand authority）**（若小組漏審，上訴機構只能在事實足夠時自行「完成法律分析 complete the analysis」）！",
    expTrap: "A 踩了三個坑（第三國不能上訴、不重審事實 de novo、沒有發回更審權 remand）；C 忘了上訴機構可以「修改（modify）」法律認定！",
    expEn: "Under DSU Art. 17, only disputing parties (not third parties) may appeal, review is limited to issues of law (plus Art. 11 objective assessment), and the AB may uphold, modify, or reverse — it has NO remand authority.",
    tags: ["DSU Art.17上訴", "無發回更審權"]
  }
];
