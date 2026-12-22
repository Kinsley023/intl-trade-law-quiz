/* =====================================================================
   Interactive Concept & Rule Cards for all 19 Modules
   Each module contains:
   (a) tree: Collapsible 4-tier flowchart (Rule -> Elements -> Exceptions -> Exam Trap)
   (b) flashcards: 4 flip cards (front: Exact English Legal Term, back: zh + 1-line exam cue)
   (c) comparison: Side-by-side table of easily confused concepts + 1-line memory tip
   ===================================================================== */

window.CONCEPT_CARDS = {
  1: {
    tree: {
      rule: {
        title: "國際貿易需要『規則導向（Rule-Oriented）』的國際公法體系",
        summary: "自由貿易透過比較利益讓整體社會更富裕，但市場不會自動防止各國保護主義，因此需要 WTO 等國際公法規範來提供可預測性並保護弱國。"
      },
      elements: [
        "【公法 vs 私法分流】WTO 條約屬政府間「國際貿易公法」；FOB、CIF、信用狀（L/C）屬企業間「國際貿易私法」。",
        "【經濟全球化雙推手】科技創新降低「自然障礙」（運輸／通訊）；貿易自由化與投資降低「人為障礙」。",
        "【比較利益法則（David Ricardo）】即使一國所有產業絕對效率都落後，只要專注生產「相對最擅長」的產品仍能從貿易獲利。",
        "【保護主義成因】公共選擇理論（少數受損者遊說力強）、幼稚產業、最適關稅、策略貿易、國安與非經濟社會價值。"
      ],
      exceptions: [
        "自由貿易並非不可妥協的唯一價值：效率（經濟）與公平（社會安定、環境、文化）須透過多邊架構與國內再分配政策加以平衡。",
        "開發中國家關切：若未配套改善制度與補助，過度快速開放可能擴大貧富與產業衝擊。"
      ],
      trap: "考題常把『Adam Smith（絕對利益）』跟『David Ricardo（比較利益）』對調，或把 FOB/CIF/信用狀誤當作國際貿易公法！"
    },
    flashcards: [
      { term: "Comparative Advantage", tag: "David Ricardo · p. 9", zh: "比較利益理論：各國專注生產自己『相對效率最高』的產品並交換，即使絕對效能全輸他國依然互利。", cue: "題幹看到『lower productivity in every product, yet still benefits』秒選 Comparative Advantage。" },
      { term: "Public Choice Theory", tag: "保護主義成因 · p. 10", zh: "公共選擇理論：少數受害廠商損失集中、拼命遊說政府；多數消費者每人損失微小、懶得反抗，導致政府採取保護措施。", cue: "題幹看到『small group severe harm vs. majority minor harm / lobbying』秒選它。" },
      { term: "Rule-Oriented System", tag: "國際規範功能 · p. 12", zh: "規則導向體系：依事先寫好的客觀法律規則處理貿易，而非靠國力大小（power-oriented）施壓，讓弱國獲得較公平對待。", cue: "題幹問為何弱國需要 WTO，抓關鍵字『rule-oriented rather than power-oriented』。" },
      { term: "Infant Industry Argument", tag: "保護理由 · p. 10", zh: "幼稚／萌芽產業論：在國內新興產業剛起步、還打不過外國大廠時，暫時用關稅或限制保護它長大。", cue: "看到『newly emerging domestic industry / temporary protection to grow』即指此概念。" }
    ],
    comparison: {
      title: "國際貿易公法 vs. 國際貿易私法",
      headers: ["比較維度", "國際貿易公法 (Public)", "國際貿易私法 (Private)"],
      rows: [
        ["規範主體", "國家與國家／政府間（WTO 會員）", "私人企業與進出口商之間"],
        ["核心法源", "國際公法、國際條約（WTO 協定、FTA）", "商事契約、貿易慣例（Incoterms、UCP）"],
        ["典型考點例子", "關稅減讓、不歧視原則、貿易救濟、DSU", "貿易條件（FOB、CIF）、信用狀（L/C）"],
        ["本課程重心", "★ 本課程與期末考核心範圍", "僅於第一章概論區分用"]
      ],
      tip: "一秒區分：看到「FOB / CIF / 信用狀」就是私法；看到「條約 / WTO / 政府措施」就是公法！"
    }
  },

  2: {
    tree: {
      rule: {
        title: "WTO 採『單一整體協定（Single Undertaking）』，且為整體國際公法的一部分",
        summary: "1994 馬喀拉什協定與各多邊附件構成一個不可分割的法律套餐；WTO 法並非封閉孤島（US—Gasoline），國內法本身及其適用皆須符合 WTO（Art. XVI:4）。"
      },
      elements: [
        "【核心法源架構】主協定（16 條）＋附件 1A（貨品 GATT 等）、1B（GATS）、1C（TRIPS）、附件 2（DSU）、附件 3（TPRM）。",
        "【衝突位階①】WTO 設立協定 vs. 任一附件 → WTO 設立協定優先（Art. XVI:3）。",
        "【衝突位階②】GATT 1994 vs. 附件 1A 其他貨品協定 → 有衝突時『其他專門協定優先』；無衝突時『同時適用』（Argentina—Footwear）。",
        "【國內法義務】不僅國內法條本身，連實際行政適用都必須符合 WTO（India—Patents），並採符合條約之解釋原則。"
      ],
      exceptions: [
        "【附件四複邊協定（PTA）】不在單一整體協定範圍內，只拘束自願簽署的會員國。",
        "【部長會議決議與宣言】不能直接提起爭端解決，亦未創設新的權利義務。",
        "【國內直接效力】WTO 並未強制各國法院賦予 WTO 法直接效力（多數國家採間接適用說，保留民主與主權彈性）。"
      ],
      trap: "超常搞反！在附件 1A 裡，GATT 1994 與專門貨品協定（如 SPS/TBT/防衛）衝突時，不是 GATT 優先，而是『其他專門協定優先』！"
    },
    flashcards: [
      { term: "Single Undertaking", tag: "WTO 協定性質 · p. 16", zh: "單一整體協定：所有多邊貿易協定（附件 1–3）視為一個不可拆分的整體，會員必須全部接受。", cue: "題幹問哪個附件「例外不屬於」單一整體協定 → 秒選 Annex 4（複邊協定 PTA）！" },
      { term: "General Interpretative Note to Annex 1A", tag: "衝突規則 · p. 16", zh: "附件 1A 解釋註釋：當 GATT 1994 與其他貨品多邊協定衝突時，其他協定優先適用。", cue: "看到『conflict between GATT 1994 and another Annex 1A agreement』→ 其他協定勝出。" },
      { term: "Not in Clinical Isolation", tag: "US—Gasoline · p. 18", zh: "WTO 法是整體國際公法的一部分，解釋條文時不能脫離國際公法（如維也納條約法公約）孤立看待。", cue: "題幹問 WTO 法是否為『self-contained（獨立自足孤島）』→ 答案是 NO（引用 US—Gasoline）！" },
      { term: "Direct Effect vs. Indirect Effect", tag: "內國法關係 · p. 19", zh: "直接適用說（人權／憲法化，法院可直接援引 WTO）vs. 間接適用說（民主／主權彈性，須轉化為國內法）。", cue: "看到『domestic courts directly invoke WTO law』就是在考 Direct Effect 爭議。" }
    ],
    comparison: {
      title: "WTO 法源兩大衝突處理規則比一比",
      headers: ["比較維度", "WTO 設立協定 vs. 附件", "GATT 1994 vs. 附件 1A 其他協定"],
      rows: [
        ["衝突時誰優先", "WTO 設立協定優先（Art. XVI:3）", "附件 1A 其他專門協定優先（特別法優先）"],
        ["無衝突時如何處理", "同時適用", "同時適用（Argentina—Footwear (EC)）"],
        ["法律依據", "Art. II & Art. XVI of WTO Agreement", "Interpretative Note to Annex 1A"],
        ["GATT vs. GATS 呢？", "分屬附件 1A 與 1B", "可並行適用同一措施（EC—Bananas III）"]
      ],
      tip: "口訣：『主約壓附件，專門壓 GATT；沒衝突就一起用！』"
    }
  },

  3: {
    tree: {
      rule: {
        title: "WTO 承接 GATT 1947 八回合成果，以『部長會議—總理事會』雙層運作並開放獨立關稅領域入會",
        summary: "1948 ITO 流產讓 GATT 1947 成了事實上的國際貿易組織，直到烏拉圭回合才建立正式 WTO，會員涵蓋國家、歐盟與獨立關稅領域（台灣、香港）。"
      },
      elements: [
        "【歷史關鍵年】1944 布列敦森林（IMF/WB）→ 1947 PPA（含祖父條款）→ 1948 哈瓦納憲章流產 → 1986 烏拉圭回合（東峽宣言納入服務與智財）。",
        "【會員資格】國家、獨立關稅領域（Separate Customs Territories：台灣、香港）、歐盟（Art. XI）。",
        "【入會兩途徑】原始會員（Art. XI，1997/3 前共 123 國）vs. 入會談判（Art. XII，無期限，經 4 階段與市場開放談判）。",
        "【組織層級】最高＝部長會議（2 年 1 次）→ 日常＝總理事會（2 個月 1 次，兼任 DSB & TPRB）→ 三大特別理事會＋準司法 Panel/AB。"
      ],
      exceptions: [
        "【義務豁免 Waiver（Art. IX:3）】特殊情況經部長會議核准，可暫時豁免一部或全部義務（經典例子：Kimberley Process 血鑽石）。",
        "【不適用條款（Art. XIII）】限於『入會當時』決定彼此不適用 WTO 協定。",
        "【退會（Art. XV）】會員可通知退出 WTO。"
      ],
      trap: "三大必考坑：① WTO 設立協定『完全不得保留（Art. XVI:5）』；② 開發中國家採『自我認定（self-selection）』，只有 LDCs 看『聯合國名單』；③ 技術協助未明文列於 Art. III！"
    },
    flashcards: [
      { term: "Protocol of Provisional Application (PPA)", tag: "GATT 1947 · p. 21", zh: "1947 暫時適用議定書：透過『祖父條款（grandfather rights）』允許各國暫時保留既有不符 GATT 的強制性國內法。", cue: "題幹看到『grandfather rights / 1947 / pre-existing mandatory domestic laws』秒選 PPA。" },
      { term: "Separate Customs Territory", tag: "會員資格 · p. 26", zh: "獨立關稅領域：擁有完全自主對外貿易權限的地區（如台灣、香港），可成為 WTO 正式會員。", cue: "看到『Only sovereign states can join WTO』一定是錯的，因為有獨立關稅領域！" },
      { term: "Waiver (Art. IX:3)", tag: "義務豁免 · p. 28", zh: "義務豁免：在特殊情況下經部長會議以 3/4 多數決核准豁免特定 WTO 義務（如 Kimberley Process 血鑽石）。", cue: "題幹提到『blood diamonds / Kimberley Process』就是考 Waiver！" },
      { term: "Non-Application Clause (Art. XIII)", tag: "不適用條款 · p. 28", zh: "入會當時申請國與特定既有會員可決定彼此間不適用 WTO 協定，事後不可任意援引。", cue: "關鍵判斷詞：『must be decided AT THE TIME OF ACCESSION』。" }
    ],
    comparison: {
      title: "開發中國家 vs. 最低開發國家（＆ 原始會員 vs. 入會）",
      headers: ["比較維度", "開發中國家 (Developing)", "最低開發國家 (LDCs)"],
      rows: [
        ["身分認定方式", "自我認定（Self-selection）", "聯合國名單（UN Lists）"],
        ["原始會員 vs 入會", "原始會員（Art. XI）：1997/3 前加入（123 國）", "入會（Art. XII）：無期限，須談市場開放與減讓"],
        ["條約保留（Art. XVI:5）", "WTO 設立協定：不得保留", "附件協定：依各該協定規定為之"],
        ["最高機構 vs 日常機構", "部長會議（最高，2 年一次）", "總理事會（使節日常，2 個月一次，兼 DSB/TPRB）"]
      ],
      tip: "一秒記住：『開發中＝自己喊（self-selection）；最低開發＝看聯合國名單（UN lists）』！"
    }
  },

  4: {
    tree: {
      rule: {
        title: "WTO 決策以『共識決（Consensus）』為原則，特定重大事項適用『3/4 或 2/3 多數決』與『反面共識決』",
        summary: "實務上 WTO 幾乎不投票而以共識決運作，但條約明文規定了一套完整的特殊表決門檻與法律效力區分。"
      },
      elements: [
        "【一般共識決（Art. IX）】在場無任何會員明確反對即通過，無須投票（優點：樂於遵循；缺點：人人有否決權、易癱瘓）。",
        "【一般多數決】共識不成時採一國一票、簡單多數決（須達法定最低出席數 quorum）。",
        "【3/4 多數決（最嚴）】① 條文有權解釋（Art. IX:2）；② 義務豁免 Waiver（Art. IX:3）。",
        "【2/3 多數決】① 入會（Art. XII:2）；② 條文修正（Art. X:1）；③ 預算及財務（Art. VII:3）。"
      ],
      exceptions: [
        "【反面共識決（DSU Art. 2.4）】專用於爭端解決：除非全體一致反對，否則自動通過（小組成立、報告採認、報復授權）。",
        "【法律效力差異】決定（Decisions）具法律拘束力（分外部拘束會員／內部拘束下級組織）；建議（Recommendations）不具拘束力。"
      ],
      trap: "考場雙陷阱：① 共識決 ≠ 無異議決（Unanimous 不必人人投贊成）；② 內部透明化是『開發中國家』參與，外部透明化才是『NGO』參與！"
    },
    flashcards: [
      { term: "Consensus", tag: "Art. IX · p. 31", zh: "共識決：只要出席會議的會員中『沒有人明確反對』就通過，無須正式表決。", cue: "看到『no Member present formally objects』＝ Consensus（不要錯選 Unanimous！）。" },
      { term: "Reverse Consensus", tag: "DSU Art. 2.4 · p. 32", zh: "反面共識決：除非全體會員一致同意『不採納』，否則自動通過，防止敗訴國單方阻擋。", cue: "題幹涉及 DSU 小組成立、報告採納、授權報復 → 秒選 Reverse Consensus。" },
      { term: "Authoritative Interpretation", tag: "Art. IX:2 · p. 32", zh: "條文有權解釋：由部長會議或總理事會以『四分之三（3/4）』多數決作成，具拘束力。", cue: "背口訣『解釋與豁免＝3/4；入會修正預算＝2/3』！" },
      { term: "Internal vs. External Transparency", tag: "決策爭議 · p. 33", zh: "內部透明化＝開發中國家在 WTO 內的參與問題（反綠室）；外部透明化＝NGO 與公眾對 WTO 的參與問題。", cue: "看到『developing countries excluded from Green Room』→ Internal transparency！" }
    ],
    comparison: {
      title: "WTO 四大決策方式與門檻總整理",
      headers: ["比較維度", "共識決 (Consensus)", "反面共識決 (Reverse)", "特殊多數決 (3/4 vs 2/3)"],
      rows: [
        ["通過條件", "無在場會員明確反對即過", "除非全體一致反對，否則自動過", "達 3/4 或 2/3 票數門檻"],
        ["否決難度", "任何 1 國即可擋下", "幾乎不可能擋下（勝訴國必不反對）", "須集結超過 1/4 或 1/3 反對"],
        ["適用情境", "WTO 一般日常決策原則", "DSU 小組成立、採認報告、報復授權", "3/4：解釋、豁免｜2/3：入會、修正、預算"],
        ["與無異議決差別", "沈默／缺席不算反對", "與共識決剛好相反方向", "須正式投票（一國一票）"]
      ],
      tip: "門檻秒背口訣：『解（釋）豁（免）四分三，入（會）修（正）預（算）三分二』！"
    }
  },

  5: {
    tree: {
      rule: {
        title: "關稅是合法的貿易保護工具，但須受『關稅減讓表（拘束上限）』保護並透過互惠談判逐步降低",
        summary: "⭐ 簡報劃記大重點！WTO 允許收關稅，但收費不得超過減讓表承諾上限（Art. II:1(b)），且減讓表是條約一部（Art. II:7），須用維也納公約探求共同真意。"
      },
      elements: [
        "【計稅類型】從價稅（Ad Valorem，按價格百分比，工業品、透明抗通膨）vs. 從量稅（Specific，按重量／數量，農產品）vs. 混合稅。",
        "【關稅目的】政府歲收、保護國內產業、合理配置外匯（資本財低稅、奢侈品高稅）。",
        "【減讓談判原則】互惠原則（已開發國完全互惠；對開發中國家依 Art. XXXVI:8 & 授權條款採『相對互惠』）＋ MFN 原則（衍生搭便車問題）。",
        "【減讓表保護】Art. II:1(a) 不低於減讓表待遇（一般禁止）；Art. II:1(b) 不超過減讓表關稅上限（特定義務）。"
      ],
      exceptions: [
        "【優惠性關稅（Preferential Duties）】依 RTA／雙邊協定或給開發中／低度開發國家較低關稅。",
        "【修正或撤回減讓（Art. XXVIII）】須與 INR 及主要供應利益國談判並補償、與實質利益國諮商；談不成仍可改，但對方可撤回相當減讓。",
        "【改變課稅類型】從價改從量本身『不當然違法』，須看實際換算稅額有無超過上限！"
      ],
      trap: "⭐ 劃記必考：① 工業品＝從價稅、農產品＝從量稅；② 單純換課稅方式不違法，超額才違法；③ 減讓表解釋看『共同真意（EC—Computer Equipment）』而非單方期待！"
    },
    flashcards: [
      { term: "Ad Valorem Customs Duty", tag: "⭐ 劃記 · p. 38–39", zh: "從價稅：依進口產品價值之一定百分比課徵；最透明、隨通膨自動調整，工業產品為主。", cue: "題幹看到『percentage of value / transparent / adjusts with inflation / industrial』秒選它！" },
      { term: "Tariff Escalation", tag: "關稅障礙 · p. 42, 44", zh: "關稅升級：對原料課低稅、對加工成品課高稅，阻礙開發中國家發展加工業（Art. XXXVII:1 要求優先消除）。", cue: "看到『primary form vs. processed form / discourages industrialization』即為 Tariff Escalation。" },
      { term: "Relative Reciprocity (Enabling Clause)", tag: "⭐ 劃記 · p. 45–49", zh: "相對互惠：已開發國不期待開發中／低度開發國作出超出其發展、財政與貿易需求的對等減讓。", cue: "看到『less than full reciprocity / GATT Art. XXXVI:8 / Enabling Clause』秒選它！" },
      { term: "Bound vs. Applied Tariff Rate", tag: "⭐ 劃記 · p. 57", zh: "拘束稅率（減讓表法律上限）vs. 實際適用稅率（各國單方調降、通常較低但欠缺可預測性）。", cue: "實際適用稅率可自由調高，只要『不超過』拘束稅率上限就不違反 Art. II:1(b)。" }
    ],
    comparison: {
      title: "⭐ 從價稅 (Ad Valorem) vs. 從量稅 (Specific)",
      headers: ["比較維度", "從價稅 (Ad Valorem Duty)", "從量稅 (Specific Duty)"],
      rows: [
        ["課稅基礎", "進口產品『價值』之一定百分比（如 10%）", "進口產品之重量、數量或體積（如每公斤 5 元）"],
        ["主要適用產品", "工業產品（Industrial products）", "農產品（Agricultural products）"],
        ["透明度與扭曲", "較透明、貿易扭曲效果小", "較不透明、易受國內利益團體遊說訂高稅"],
        ["物價／通膨反應", "隨價格與通膨指數自動調整，維持保護度", "無法自動調整，須隨時修法才能維持歲收與保護"]
      ],
      tip: "⭐ 簡報紅線秒背：『工從價（透明抗通膨），農從量（按重算）』！"
    }
  },

  6: {
    tree: {
      rule: {
        title: "課徵關稅取決於三大決定因素：『關稅分類（HS）』、『關稅估價（CVA）』與『原產地認定（RoO）』",
        summary: "⭐ 估價一律先看實際發票交易價值（Art. 1），禁止恣意估價；跨國製造的原產地於調和後以『最後實質轉變』為準；海關規費則限於實際服務成本（Art. VIII）。"
      },
      elements: [
        "【關稅分類】GATT 不強迫特定系統（須符 MFN）；實務採 WCO 制訂的 HS 制度（21 類、99 章）。",
        "【估價順序（CVA）】Art. 1 交易價值 → Art. 2 相同貨 → Art. 3 類似貨 → Art. 5 減除價值 → Art. 6 計算價值 → Art. 7 最後合理法。",
        "【原產地判斷】價值增加原則（通常 50%）與關稅分類變更原則；過渡期後（Art. 3(b)）＝『完全獲得』或『最後實質轉變』。",
        "【其他稅費（ODCs）】非通常關稅的附加稅費須登錄於減讓表（Art. II:1(b) 第二句）。"
      ],
      exceptions: [
        "【順序反轉（CVA Art. 4）】進口商可要求把 Art. 5（減除）與 Art. 6（計算）適用順序對調。",
        "【買方佣金排除（CVA Art. 8.1）】佣金仲介費須加計於交易價，但『買方佣金（buying commissions）』除外；運費與保險費則由各國依 Art. 8.2 自選增減。",
        "【合法海關規費（Art. II:2(c) & VIII:1(a)）】與提供服務成本大約相當的規費合法，但不得作間接保護或財政稅收。"
      ],
      trap: "三大考場殺手：① HS 是 WCO（不是 WTO）訂的；② Art. 7.2 嚴禁『兩法取其高』與『最低關稅價值』；③ Art. 8.1 排除『買方佣金』；④ 原產地預核定有效 3 年且新規不溯及既往！"
    },
    flashcards: [
      { term: "Transaction Value (CVA Art. 1)", tag: "海關估價 · p. 71–72", zh: "交易價值：進口貨實際支付或應支付之價格，為海關估價絕對第一順位。", cue: "題幹問『primary basis for customs valuation』秒選 Transaction Value！" },
      { term: "Buying Commissions", tag: "CVA Art. 8.1 · p. 82", zh: "買方佣金：買方付給自己採購代理人的佣金，Art. 8.1 明文規定『不必』加進海關估價。", cue: "題幹考『which cost is EXCLUDED from mandatory addition under Art. 8.1』→ 秒選 buying commissions！" },
      { term: "Last Substantial Transformation", tag: "RoO Art. 3(b) · p. 89, 93", zh: "最後實質轉變：產品經多個國家共同生產時，以發生最後一次實質轉變之國家為原產地。", cue: "單一國家＝Wholly Obtained；多國製造＝Last Substantial Transformation。" },
      { term: "Cost of Services Rendered", tag: "GATT Art. VIII:1(a) · p. 97–98", zh: "所提供服務之成本：海關手續費等規費的合法金額上限，不得作為間接保護或財政課稅。", cue: "看到『customs fee / percentage of import value / fiscal purpose』即違反 Art. VIII:1(a)！" }
    ],
    comparison: {
      title: "非優惠性原產地規則 vs. 優惠性原產地規則",
      headers: ["比較維度", "非優惠性原產地 (Non-Preferential)", "優惠性原產地 (Preferential)"],
      rows: [
        ["法律依據", "Agreement on Rules of Origin Art. 1", "Agreement on Rules of Origin Annex II"],
        ["適用目的", "MFN、反傾銷、平衡稅、防衛、產地標示、配額、統計", "決定貨物能否享有 RTA/FTA 或開發中國家優惠低關稅"],
        ["WTO 調和計畫", "有進行全球調和工作計畫（Art. 9）", "無統一調和，由各 RTA 自行約定"],
        ["⭐ 常用認定原則", "完全獲得 / 最後實質轉變（Art. 3(b)）", "價值增加原則（常為 50%）或關稅分類變更原則"]
      ],
      tip: "一秒區分：用在 MFN 或貿易救濟的是『非優惠性』；用在 FTA/RTA 搶免稅優惠的是『優惠性』！"
    }
  },

  7: {
    tree: {
      rule: {
        title: "GATT Art. XI:1 原則全面禁止『數量限制（進口與出口）』，合法配額仍須依 Art. XIII 不歧視管理",
        summary: "⭐ 簡報劃記重災區！WTO 偏好關稅勝過配額（因關稅透明、無配額租、防貪腐），且 Art. XI:1 不問措施有無強制力、也不需證明實際貿易損害。"
      },
      elements: [
        "【關稅優於配額 4 理由】① 透明好算成本；② 避免『配額租（quota rent）』落入進口商口袋；③ 避免行政貪腐黑箱；④ 促進自由競爭。",
        "【Art. XI:1 廣義禁止】涵蓋進口與出口、絕對禁止／配額／非自動許可／最低進口價／國營獨占，無強制力指導亦屬之（Japan—Semi-Conductors）。",
        "【保護貿易機會】不須證明實際進口量下跌即違法（EEC—Oilseeds I）。",
        "【Art. XIII 不歧視管理】涵蓋配額、關稅配額與出口限制；國家配額協議不成時，按『先前代表期間』歷史比例分配。"
      ],
      exceptions: [
        "【Art. XI:2 三大特定產品例外】① 糧食等重要產品『嚴重短缺』暫時禁止／限制出口；② 分類分級行銷標準；③ 農漁產品過剩限制。",
        "【Art. XX 一般例外】與【Art. XIX 防衛措施】等其他例外。",
        "【自動輸入許可（Import Licensing Art. 2）】所有合格申請一律核准，最遲須於『10 個工作日』內核發，且不得因微小文件或重量差異拒發。"
      ],
      trap: "⭐ 期末必考雙煞：①『關稅配額（Tariff Quota）』名字有配額，但『不是數量限制』（超過只付高稅、不禁止進口）；②『自願出口設限（VER）』已被防衛協定 Art. 11.1(b) 禁止！"
    },
    flashcards: [
      { term: "Quota Rent", tag: "⭐ 劃記 · p. 105", zh: "配額租：數量限制造成市場缺貨大漲價，超額獨占利潤歸『進口商』賺走（關稅則歸政府）。", cue: "題幹問為何關稅優於數量限制，看到『quota rent goes to importers vs. tariff revenue to government』秒選！" },
      { term: "Tariff Quota (TRQ)", tag: "⭐ 劃記 · p. 111", zh: "關稅配額：一定數量內課低稅，超過該數量仍可進口但課較高稅率，性質上『非』數量限制。", cue: "題幹問 Tariff Quota 是否違反 Art. XI:1 → NO（它不是 QR，但管理仍受 Art. XIII 拘束）！" },
      { term: "Previous Representative Period", tag: "Art. XIII:2(d) · p. 117", zh: "先前代表期間：分配國家配額若無法與實質利益國達成協議，應依過去正常時期的市占比例分配。", cue: "看到『quota allocation without agreement among supplying countries』秒選它！" },
      { term: "Automatic Import Licensing (10 Days)", tag: "ILA Art. 2 · p. 121–122", zh: "自動輸入許可：申請在『所有情況下』皆須核准，最慢在收件後『10 個工作日』內核發。", cue: "背關鍵數字：『approved in all cases + maximum of 10 working days』！" }
    ],
    comparison: {
      title: "⭐ 數量限制／配額 (QR) vs. 關稅配額 (Tariff Quota)",
      headers: ["比較維度", "數量限制／配額 (QR / Quota)", "關稅配額 (Tariff Quota / TRQ)"],
      rows: [
        ["超過數量後能否進口？", "完全不能進口（硬天花板）", "可以進口，只是超過部分改課『較高關稅』"],
        ["GATT Art. XI:1 合法性", "原則禁止（屬數量限制）", "不違反 Art. XI:1（性質上『非』數量限制！）"],
        ["受 Art. XIII 不歧視拘束嗎？", "是（Art. XIII:1）", "是！（Art. XIII:5 明文納入關稅配額）"],
        ["利益歸屬（配額租）", "產生配額租，利潤歸進口商", "關稅收入歸政府（配額內仍有部分租）"]
      ],
      tip: "⭐ 超級口訣：『關稅配額非 QR，過量加稅照樣進；管理仍要守十三（Art. XIII）』！"
    }
  },

  8: {
    tree: {
      rule: {
        title: "國民待遇內地稅（GATT Art. III:2）：過海關後不得用『境內稅捐』保護國產貨，依產品親疏分兩句審查",
        summary: "⭐ Art. III:2 第一句管「同類產品」（零容忍、無微量例外），第二句管「直接競爭可替代產品」（稅差須大於微量＋客觀構成保護國內產業）。"
      },
      elements: [
        "【境內稅範圍】對產品課徵之增值稅（VAT）、銷售稅、貨物稅與稽徵管理皆屬之（排除所得稅、關稅、罰則、保證金）。",
        "【第一句（同類產品）】狹義個案判斷（特性、最終用途、消費者喜好、稅則分類；拒絕『目的與效果審查』）；超額課稅零容忍（無貿易效果、無 de minimis）。",
        "【第二句（DCS 產品）】較寬，含動態與潛在需求、交叉需求彈性；稅負差異須『大於微量（more than de minimis）』。",
        "【第二句最終要件】『提供國內產業保護（so as to afford protection）』：從稅制設計、架構與結果『客觀』認定，不猜主觀動機。"
      ],
      exceptions: [
        "【Ad Article III Note】同時適用國產貨與進口貨的稅規，即使在『海關口岸』徵收執行，仍屬 Art. III 境內措施（即使國內無生產同類貨亦同，EC—Asbestos）。",
        "【適用非拘束產品】國民待遇不限於減讓表拘束的產品，所有產品一體適用（Japan—Alcoholic Beverages II）。",
        "【Art. XX 例外】若違反 Art. III:2，須另行透過 Art. XX 試圖正當化。"
      ],
      trap: "最常考混：① 第一句『不採』de minimis（多收 1 分錢就違法），第二句才要『超過』de minimis；② 日本酒稅案已明確『拒絕』aims-and-effects 審查；③ 兩句皆『不可』用其他優惠產品抵銷！"
    },
    flashcards: [
      { term: "Ad Article III Note", tag: "境內 vs 邊境 · p. 127–129", zh: "若稅費或法規同時適用於進口貨與國內同類貨，即使在進口口岸徵收執行，仍歸 Art. III 管轄。", cue: "題幹問在海關攔截但國內同禁（如 EC—Asbestos）適用第幾條 → 秒選 Art. III！" },
      { term: "Aims and Effects Test (Rejected)", tag: "Japan—Alcoholic Beverages II · p. 138", zh: "目的與效果審查：主張考量立法保護目的來判斷同類產品，但已在日本酒稅案遭上訴機構明確『否定』。", cue: "看到『Japan—Alcoholic Beverages II + aims and effects』→ 記住『REJECTED（否定）』！" },
      { term: "De Minimis Test", tag: "微量標準 · p. 139, 143", zh: "第一句（同類產品）不採微量標準（零容忍）；第二句（DCS 產品）要求稅差須『more than de minimis』。", cue: "題幹給一個 0.5% 微小稅差問第一句違不違法 → YES（零容忍）！" },
      { term: "So As To Afford Protection", tag: "Art. III:2 第二句 · p. 144", zh: "提供國內保護：依稅制設計、架構與適用結果『客觀』認定，而非探究立法者主觀意圖。", cue: "高濃度酒幾乎全進口卻課重稅 → 客觀架構顯示保護國產酒，違反第二句！" }
    ],
    comparison: {
      title: "⭐ GATT Art. III:2 第一句 vs. 第二句 終極對照",
      headers: ["比較維度", "Art. III:2 第一句 (1st Sentence)", "Art. III:2 第二句 (2nd Sentence)"],
      rows: [
        ["比較對象", "同類產品（Like products，狹義）", "直接競爭或可替代產品（DCS，較寬、含潛在需求）"],
        ["代表案例（日本燒酒）", "伏特加（Vodka）vs. 燒酒", "威士忌／白蘭地 vs. 燒酒"],
        ["課稅差異門檻", "In excess of（任何超額即違法，無 de minimis）", "Not similarly taxed（須『大於微量』more than de minimis）"],
        ["須另審保護國內產業？", "不須另審（直接違反）", "必須審『so as to afford protection』（客觀看架構）"]
      ],
      tip: "口訣：『一句窄而嚴（多一毛就死），二句寬而鬆（大於微量＋客觀保護）』！"
    }
  },

  9: {
    tree: {
      rule: {
        title: "國民待遇內地規則（GATT Art. III:4）：所有影響銷售、運輸、配銷與使用的政府規範，不得給予進口同類產品較差待遇",
        summary: "核心保護『有效的公平競爭機會』——範圍極廣（含程序法與跟政府有關連的私人行為），且『同類產品』範圍比 Art. III:2 第一句更寬！"
      },
      elements: [
        "【要件 1：政府規範影響】laws, regulations, requirements 涵蓋實體與程序規範、個案要求，以及與政府有緊密關連（nexus）的私人行為。",
        "【要件 2：同類產品（較寬）】相當於 Art. III:2 第一句＋第二句之總和；採 4 因素個案判斷，EC—Asbestos 將『健康風險』納入物理特性與消費者偏好。",
        "【要件 3：不低於之待遇】看是否變更或剝奪『有效的公平競爭機會（effective equality of competitive opportunity）』。"
      ],
      exceptions: [
        "【優惠進口不違法】形式上不同但給予進口產品『優於』國產品之待遇，不違反 Art. III:4。",
        "【PPM 原則無關】產品的製程／製造方法（如 US—Tuna 捕鮪魚方式）若未改變產品物理特性，不影響同類產品判斷。",
        "【Art. XX 正當化】違反 Art. III:4 後仍可主張 Art. XX 一般例外。"
      ],
      trap: "三大必考陷阱：① Art. III:4 的 like products 比 Art. III:2 第一句『更寬』；② 形式上完全相同的法規（如全面禁菸品廣告、最低酒價）仍可能構成『事實上歧視』而違法；③ 不可主張用其他優惠抵銷！"
    },
    flashcards: [
      { term: "Affecting (Internal Sale, etc.)", tag: "Art. III:4 · p. 147", zh: "『影響』一詞解釋極廣：包含一切會變更進口與國內產品間競爭條件的實體、程序規範與政府相關私人行為。", cue: "題幹問私人行為能不能落入 Art. III:4 → 只要與政府行為有『nexus（緊密關連）』就可以！" },
      { term: "Accordion of 'Like Products'", tag: "寬窄比較 · p. 149", zh: "同類產品手風琴概念：Art. III:4 的同類產品比 Art. III:2 第一句寬，涵蓋市場上的競爭與可替代關係。", cue: "比較題問誰的 like products 較寬 → Art. III:4 > Art. III:2 第一句！" },
      { term: "Health Risks under Physical Properties", tag: "EC—Asbestos · p. 150", zh: "石綿案認定致癌等健康風險反映在產品物理特性與理性消費者偏好上，故石綿與替代纖維『非』同類產品。", cue: "看到『EC—Asbestos + health risk + like products』→ 納入物理特性與消費者偏好考量！" },
      { term: "No Offsetting Principle", tag: "p. 152", zh: "不得抵銷原則：不能以對該進口貨在其他方面給予優待，來抵銷本案給予較差待遇的違法性。", cue: "選項出現『offset worse treatment with advantages elsewhere』一律是錯的！" }
    ],
    comparison: {
      title: "法律上歧視 (De Jure) vs. 事實上歧視 (De Facto)",
      headers: ["比較維度", "法律上差別待遇 (De Jure)", "事實上差別待遇 (De Facto)"],
      rows: [
        ["法條表面寫法", "明文依產品國籍或來源地區分待遇", "法條字面完全中性，對國內外寫法一模一樣"],
        ["是否必然違法？", "若對進口貨『較優』則不違法；若較差則違法", "須看實際是否削弱進口貨的『公平競爭機會』"],
        ["經典判例例子", "明文規定進口酒才須透過批發商販售", "全面禁菸廣告（Thailand）、最低酒價（Canada）、公車運啤酒（US）"],
        ["Art. III:4 涵蓋嗎？", "涵蓋", "涵蓋！（兩者皆受 Art. III:4 規範）"]
      ],
      tip: "一秒判斷：『字面一樣不保證合法（看實質競爭機會）；字面不同也不必死（對進口更好就合法）』！"
    }
  },

  10: {
    tree: {
      rule: {
        title: "最惠國待遇（MFN）：給予『任何國家（含非會員）』之任何利益，須『立即且無條件』給予所有 WTO 會員國之同類產品",
        summary: "GATT Art. I:1 是條約義務（非國際習慣法），同時涵蓋進口與出口、關稅與內地稅規、拘束與非拘束產品，並禁止法律上與事實上歧視。"
      },
      elements: [
        "【要件 1：任何利益】關稅、進出口規費、付款匯兌、以及 GATT Art. III:2 內地稅與 Art. III:4 內地規則全包！",
        "【要件 2：同類產品】依特性、最終用途、稅則、消費者習慣判斷；不影響物理外觀之 PPM 原則無關。",
        "【要件 3：立即且無條件】不能附加條件（例如要求國內組裝汽車零件、簽合作契約才給免稅）。",
        "【GATS Art. II】服務業 MFN 涵蓋四模式與一切『影響』服務貿易之措施（排除公權力服務）。"
      ],
      exceptions: [
        "【區域貿易協定（GATT Art. XXIV & GATS Art. V）】CU 與 FTA 構成 MFN 最大例外。",
        "【授權條款（Enabling Clause）】對開發中／最低開發國家給予較優惠關稅（GSP）。",
        "【GATS 第 2 條豁免附件】GATS Art. II:2 允許會員在附件中列明特定最惠國豁免項目。"
      ],
      trap: "三大高頻陷阱：① MFN『不是』國際習慣法；② 國民待遇只管『進口』，但 MFN 連『出口』跟『給非 WTO 會員國的優惠』都管；③ GATS 中『同類服務』不等於自動是『同類服務提供者』！"
    },
    flashcards: [
      { term: "Treaty Obligation (Not Customary Law)", tag: "MFN 性質 · p. 154", zh: "MFN 是協定下的條約義務，尚未構成國際習慣法——沒簽條約就沒有 MFN 義務。", cue: "題幹說『MFN is a rule of customary international law』→ 必錯！" },
      { term: "Immediately and Unconditionally", tag: "GATT Art. I:1 · p. 157, 162", zh: "立即且無條件：不能拖延、也不能附帶任何條件（如要求國內組裝或對等合作契約）。", cue: "看到『domestic assembly condition / cooperation agreement』→ 違反 unconditionally！" },
      { term: "Imports, Exports & Non-Members", tag: "Art. I:1 範圍 · p. 159", zh: "GATT MFN 同時管『進口與出口』，且就算把好處給『非 WTO 會員國』，也必須立刻同給全體 WTO 會員。", cue: "題幹考 MFN 與 NT 範圍差別 → 抓『imports AND exports + non-WTO members』！" },
      { term: "Annex on Article II Exemptions", tag: "GATS Art. II:2 · p. 163", zh: "服務貿易最惠國豁免附件：允許會員在符合附件條件下維持特定不符合 GATS MFN 的措施。", cue: "GATS 允許列明 MFN 豁免清單，而 GATT Art. I 沒有這張附件清單。" }
    ],
    comparison: {
      title: "最惠國待遇 (MFN, Art. I) vs. 國民待遇 (NT, Art. III)",
      headers: ["比較維度", "最惠國待遇 (MFN · Art. I:1)", "國民待遇 (NT · Art. III)"],
      rows: [
        ["平等比較對象", "外國 vs. 其他外國（含非會員國）", "外國進口貨 vs. 本國國產貨"],
        ["適用邊境還是境內？", "邊境（關稅／規費）＋境內（Art. III:2 & 4）全包", "僅適用境內措施（內地稅與內地規則）"],
        ["管進口還是管出口？", "進口 AND 出口都管！", "僅管進口產品（不管出口）"],
        ["適用非拘束產品嗎？", "是（拘束與非拘束皆適用）", "是（拘束與非拘束皆適用）"]
      ],
      tip: "口訣：『MFN 對外不偏心（進出全包），NT 對內不欺外（只管進口境內）』！"
    }
  },

  11: {
    tree: {
      rule: {
        title: "GATT Art. XX 一般例外採『先各款、後本文』兩層次審查，衡平自由貿易與健康／環保等社會價值",
        summary: "⭐ 簡報劃記超級核心！唯有先違反 GATT 其他條文才需援引 Art. XX（US—Section 337），採衡平個案解釋，並以本文（Chapeau）防止權利濫用。"
      },
      elements: [
        "【第一層：各款暫時正當化】依序檢驗是否落入列舉事由：(a) 公共道德（necessary）；(b) 人動植物生命健康（necessary）；(d) 確保合規國內法遵循（necessary）；(g) 保存可耗盡自然資源（relating to＋國內同步限制）。",
        "【必要性測試（(b) & (d)）】權衡衡量法（Korea—Beef）：保護價值重要性、措施貢獻度、貿易限制程度，以及有無『合理可採用』之較輕微替代方案（Thailand—Cigarettes vs. EC—Asbestos）。",
        "【Art. XX(g) 三要件】① 可耗盡自然資源（含海龜等活體資源）；② 密切且真正關連（relating to）；③ 與國內生產／消費限制一體適用（even-handed）。",
        "【第二層：本文 Chapeau】不得構成相同條件國家間之『恣意或不正當歧視』，或對國際貿易之『偽裝限制』（客觀看設計架構）。"
      ],
      exceptions: [
        "【各國保護程度自主（EC—Asbestos）】WTO 尊重會員自訂健康／環保保護水準（如零風險），控訴國不能質疑保護程度過高。",
        "【管轄關連性（US—Shrimp）】AB 推翻 Panel 見解，單邊措施非一概排除；洄游海龜與美國海域具足夠關連性。",
        "【安全例外（GATT Art. XXI）】核分裂物質、軍火軍需、戰時或國際關係緊急狀態（『which it considers necessary』高度裁量）及 UN 憲章義務。"
      ],
      trap: "⭐ 簡報 p. 169、170、176 滿頁螢光筆：① 順序必為『先各款、後本文』；② (b)/(d) 用嚴格的『necessary』，(g) 用較寬的『relating to』；③ US—Gasoline 與 US—Shrimp 都過了 (g) 款、全敗在『本文』！"
    },
    flashcards: [
      { term: "Two-Tier Test (Art. XX)", tag: "⭐ 劃記 · p. 169, 176", zh: "兩層次審查：第一步先審是否暫時符合特定款次（a–j），第二步再審是否符合本文（Chapeau）。", cue: "題幹問『sequence of analysis under Art. XX』→ 永遠是『Subparagraph FIRST, Chapeau SECOND』！" },
      { term: "Weighing and Balancing (Korea—Beef)", tag: "Art. XX(d) · p. 183", zh: "個案權衡衡量法：綜合評估（1）價值重要性、（2）措施貢獻度、（3）貿易限制程度與合理替代方案。", cue: "看到『Korea—Various Measures on Beef / necessity』→ 秒連這三大衡量因素！" },
      { term: "Exhaustible Natural Resources", tag: "⭐ Art. XX(g) · p. 184", zh: "可耗盡自然資源：依 WTO 前言永續發展目標解釋，不只礦物，也包括海龜等有生命可再生資源。", cue: "題幹說 Art. XX(g) 只限『non-living minerals』→ 必錯（US—Shrimp 納入活體生物）！" },
      { term: "Chapeau (Abus de Droit / Good Faith)", tag: "本文條款 · p. 186–188", zh: "第 20 條本文體現善意與禁止權利濫用：禁恣意不正當歧視（含單邊未協商、對不同條件強套同規）及偽裝限制。", cue: "US—Gasoline 與 US—Shrimp 兩案的敗訴共同點 → 都死在 Chapeau！" }
    ],
    comparison: {
      title: "⭐ GATT Art. XX(b)/(d) vs. Art. XX(g) 關鍵要件比較",
      headers: ["比較維度", "Art. XX(b) 健康 / (d) 守法", "Art. XX(g) 保存自然資源"],
      rows: [
        ["政策目標", "(b) 人動植物生命健康；(d) 確保合規國內法遵循", "保存可耗盡自然資源（含礦物與活體生物）"],
        ["⭐ 關聯性用語", "necessary to（所必要 — 門檻較嚴格！）", "relating to（與之有關 — 密切且真正關連，較寬）"],
        ["核心檢驗重點", "權衡衡量＋有無合理可採用之較輕替代方案", "必須『同步限制國內生產或消費』（even-handed）"],
        ["代表案例結果", "泰國菸草失敗；歐盟石綿（零風險）成功", "美汽油案、美海龜蝦案：皆過 (g) 款，敗在本文"]
      ],
      tip: "⭐ 簡報螢光筆口訣：『(a)(b)(d) 看 necessary（有無替代）；(g) 看 relating to（＋國內同步限）！』"
    }
  },

  12: {
    tree: {
      rule: {
        title: "區域貿易協定（RTA）是 MFN 的重要例外，核心宗旨為『對內促進貿易創造、對外不得變貴變嚴』",
        summary: "⭐ GATT Art. XXIV 允許關稅同盟（CU）、自由貿易區（FTA）與過渡協定（IA），援引抗辯者須通過 Turkey—Textiles 兩層檢驗（被告舉證）。"
      },
      elements: [
        "【對內標準（Art. XXIV:8）】須就『絕大部分貿易（substantially all the trade：質＋量如 95%）』消除關稅與其他限制性商業規章（ORRCs）。",
        "【對外標準（Art. XXIV:5）】對非成員的關稅與商業規章（ORCs）不得比成立前更高或更嚴格。",
        "【CU 額外要件（Art. XXIV:8(a)(ii)）】對外須採行『實質上相同的共同對外關稅（CET）』與對外貿易體制。",
        "【Turkey—Textiles 兩層檢驗】被告須證明：① RTA 符合 XXIV:5 & 8；② 該措施於成立時導入，且『不採行就會阻礙 RTA 成立』（必要性）。"
      ],
      exceptions: [
        "【過渡協定（Art. XXIV:5(c)）】合理期間完成整合，依 1994 瞭解書除例外情況『不得超過 10 年』。",
        "【對內保留限制】必要時可保留 Art. XI、XII、XIII、XIV、XV、XX 所允許之措施（無邊境障礙而非無管制）。",
        "【GATS Art. V 服務業 RTA】涵蓋相當部門（不得事前排除任一模式）、消除絕大部分國民待遇歧視、不提高對外整體障礙。"
      ],
      trap: "⭐ 簡報藍字必考：① CU 有共同對外關稅，FTA 各自決定對外關稅；② CU 對外看『整體平均（on the whole）』可調高單項再補償（Art. XXIV:6），FTA 則『任何單項關稅都不可調高』；③ CRTA 審 GATT 24/GATS 5，CTD 審授權條款！"
    },
    flashcards: [
      { term: "Customs Union vs. Free-Trade Area", tag: "⭐ 藍字筆記 · p. 205–206", zh: "CU 對外採統一的『共同對外關稅（CET）』；FTA 成員對外各自決定關稅（故需優惠原產地規則）。", cue: "題幹問『difference between FTA and CU』→ 秒找 Common External Tariff (CET)！" },
      { term: "Turkey—Textiles Two-Tier Test", tag: "Art. XXIV 抗辯 · p. 203, 209", zh: "被告須證明（1）符合 XXIV:5 & 8 實體要件，且（2）若不許該違法措施將『阻礙（prevent）』CU/FTA 成立。", cue: "看到『burden of proof / prevent the formation of CU』→ 秒連 Turkey—Textiles！" },
      { term: "10-Year Rule (Interim Agreement)", tag: "1994 Understanding · p. 207", zh: "過渡協定須於合理期間內完成整合，除例外情形外『不得超過 10 年』。", cue: "數字速記：過渡協定＝10 年！" },
      { term: "CRTA vs. CTD", tag: "透明化審查 · p. 223", zh: "CRTA（區域貿易協定委員會）負責 GATT 24 與 GATS 5；CTD（貿易與發展委員會）負責授權條款（開發中國家）RTA。", cue: "看到『Enabling Clause RTA』→ 選 CTD；看到『GATT Art. XXIV / GATS Art. V』→ 選 CRTA！" }
    ],
    comparison: {
      title: "⭐ 關稅同盟 (CU) vs. 自由貿易區 (FTA) 全面對照",
      headers: ["比較維度", "關稅同盟 (Customs Union, CU)", "自由貿易區 (Free-Trade Area, FTA)"],
      rows: [
        ["GATT 條文", "Art. XXIV:8(a) & XXIV:5(a)", "Art. XXIV:8(b) & XXIV:5(b)"],
        ["對內貿易", "消除絕大部分貿易之關稅與 ORRCs", "消除原產貨物絕大部分貿易之關稅與 ORRCs"],
        ["⭐ 對外關稅", "採統一『共同對外關稅（CET）』", "各成員對外『各自獨立決定關稅』（如美加墨）"],
        ["對外不變貴檢驗", "看整體加權平均（on the whole）；個別調高依 XXIV:6 補償", "逐項對比（corresponding）；成立時『不可調高任何單項關稅』"]
      ],
      tip: "⭐ 秒殺口訣：『CU 統一對外看平均；FTA 各自對外不准單項漲』！"
    }
  },

  13: {
    tree: {
      rule: {
        title: "TBT 規範『一般技術規章與標準』，SPS 專管『進口國境內食安與動植物檢疫』並要求科學證據與風險分析",
        summary: "兩協定皆鼓勵採用國際標準並提供合規推定，但彼此互斥（檢疫歸 SPS、不歸 TBT）；SPS 因攸關農產品與公衛，對科學證據要求更嚴格。"
      },
      elements: [
        "【TBT 名詞（Annex 1）】技術性規章（強制性）vs. 標準（自願非強制）vs. 符合性評定程序。",
        "【TBT 義務】不歧視（2.1）、不造成不必要障礙（2.2）、採國際標準為基礎（2.4）、符合國際標準與合法目的推定合法（可反證，2.5）。",
        "【SPS 範圍（Annex A）】保護『進口國境內』人／動／植物免於有害食品或病蟲害風險；符合 SPS 推定符合 GATT 1994（2.4）。",
        "【SPS 風險分析】風險評估（科學驗證『真正、特定』風險，可借用他國／國際報告，Art. 5.1）＋風險管理（政策決定保護程度與降低貿易限制，Art. 5.4–5.6）。"
      ],
      exceptions: [
        "【TBT 排除範圍】不適用 SPS 檢疫事項（Art. 1.5）與政府採購規格（Art. 1.4）。",
        "【SPS 採高於國際標準（Art. 3.3）】允許各國設定比國際標準更高的保護水準，但必須有足夠科學證據與風險分析支持。",
        "【SPS 預防暫時措施（Art. 5.7）】科學證據不足時，允許先採取『暫時性措施』。"
      ],
      trap: "四大必考細節：① TBT 規章＝強制、標準＝自願；② SPS 只保護『進口會員國境內』，不管境外生態；③ 風險評估不必『自行』做、不能只靠理論不確定性；④ 科學證據不足仍有 Art. 5.7 暫時措施！"
    },
    flashcards: [
      { term: "Technical Regulation vs. Standard", tag: "TBT Annex 1 · p. 227", zh: "技術性規章（compliance is MANDATORY 強制遵守）vs. 標準（NON-MANDATORY 自願非強制）。", cue: "題幹問兩者最大差別 → 秒抓『mandatory vs. voluntary』！" },
      { term: "SPS Territorial Limitation", tag: "SPS Annex A · p. 232", zh: "SPS 措施所保護的人類或動植物生命健康『必須限於該進口會員國境內』，排除境外衛生問題。", cue: "題幹出現保護公海海龜或外國森林 → 不適用 SPS（回頭找 GATT Art. XX）！" },
      { term: "Risk Assessment vs. Risk Management", tag: "SPS Art. 5 · p. 236–238", zh: "風險評估＝科學驗證程序（證明真正特定風險）；風險管理＝政策決定保護程度與措施（考量社會價值與成本效益）。", cue: "記住『Assessment = 科學家驗證；Management = 政府做政策決定』！" },
      { term: "Provisional SPS Measures (Art. 5.7)", tag: "風險管理 · p. 300", zh: "當相關科學證據不足時，SPS Art. 5.7 允許會員國先採行暫時性檢疫措施。", cue: "看到『insufficient scientific evidence / provisional measures』秒選 SPS Art. 5.7！" }
    ],
    comparison: {
      title: "TBT 協定 vs. SPS 協定 核心分工對照",
      headers: ["比較維度", "TBT（技術性貿易障礙協定）", "SPS（動植物衛生檢疫協定）"],
      rows: [
        ["管制核心", "一般產品規格、安全標示、包裝、相關 PPM", "進口國『境內』有害食品與動植物病蟲害檢疫"],
        ["兩者關係", "明確排除 SPS 事項與政府採購（Art. 1.4–1.5）", "兩者互斥；符合 SPS 推定符合 GATT 1994（Art. 2.4）"],
        ["國際標準地位", "原則應採用（2.4），依國際標準『可反證推定』合法（2.5）", "鼓勵一致（3.1）；高於國際標準須科學證據＋風險分析（3.3）"],
        ["科學證據不足", "依可獲得科學／技術資訊風險評估（2.2）", "Art. 5.7 明文允許採行『暫時性措施』"]
      ],
      tip: "一秒區分：『插頭、標示、安規看 TBT；吃下肚的毒物與病蟲害（限境內）看 SPS』！"
    }
  },

  14: {
    tree: {
      rule: {
        title: "WTO 不直接禁止傾銷（私人行為），但若造成國內產業『實質損害』且有因果關係，進口國可單邊課徵反傾銷稅",
        summary: "反傾銷（GATT Art. VI & ADA）透過比較正常價值與出口價格算出傾銷差額，並設有嚴格調查時限與非歸屬因果審查。"
      },
      elements: [
        "【要件 1：傾銷（正常價值 > 出口價）】正常價值＝母國內銷常規交易價（排除低於成本／關係人交易）；於『出廠階段（ex-factory）』公平比較。",
        "【要件 2：實質損害或之虞】基於明確證據客觀審查進口量、價格與產業影響；損害之虞須具可預見性與立即性（Art. 3.7）。",
        "【要件 3：因果與非歸屬（Art. 3.5）】不得將景氣下滑、消費改變等其他已知因素所致損害歸咎於傾銷。",
        "【三大救濟形式】暫時性措施（Art. 7）、自願價格具結（Art. 8）、終局反傾銷稅（Art. 9，鼓勵較低稅額規則）。"
      ],
      exceptions: [
        "【無正常價值時（Art. 2.2）】改採『銷往第三國價格』或『成本＋利潤建構價』；非市場經濟國可自行建構。",
        "【無可靠出口價時（Art. 2.3）】依進口後第一次轉售獨立買主之價格推算。",
        "【針對性傾銷（Art. 2.4.2）】出口價依買主／地區／期間顯著價差時，例外可用『加權平均正常價 vs 逐筆出口價』。",
        "【地區產業（Art. 4.1）】特殊分割市場可將單一區域生產者視為國內產業。"
      ],
      trap: "三大必背數字與概念：① WTO『不禁止』傾銷本身；② 暫時性措施須於展開調查『60 天後』、原則不逾『4 個月』（出口商要求 6 個月；較低稅審查 6/9 個月）；③ 反傾銷稅絕不可超過傾銷差額！"
    },
    flashcards: [
      { term: "Normal Value vs. Export Price", tag: "ADA Art. 2 · p. 244–249", zh: "正常價值（母國常規內銷價）大於出口價格即構成傾銷，須調整至『出廠階段（ex-factory）』公平比較。", cue: "題幹問如何排除母國關係人或低於成本銷售 → 因不屬『ordinary course of trade』！" },
      { term: "Non-Attribution (Art. 3.5)", tag: "因果關係 · p. 254", zh: "非歸屬要件：主管機關必須區分其他已知致損因素，不得將非傾銷造成的損害算在傾銷頭上。", cue: "看到『other known factors / must not attribute injury』秒選 Non-Attribution！" },
      { term: "Price Undertaking (Art. 8)", tag: "價格具結 · p. 259–260", zh: "出口商於主管機關作成『初步肯定認定後』，『自願』承諾調漲價格或停止傾銷，以換取暫停／終止調查。", cue: "兩大重點：必須『自願（voluntary）』＋必須在『初步肯定認定之後』！" },
      { term: "Lesser Duty Rule (Art. 9.1)", tag: "終局反傾銷稅 · p. 261", zh: "較低稅額規則：若課徵低於傾銷差額的稅額已足夠消除損害，協定鼓勵採較低稅額課徵。", cue: "看到『less than the dumping margin if adequate to remove injury』秒選 Lesser Duty Rule！" }
    ],
    comparison: {
      title: "暫時性反傾銷措施 (Art. 7) vs. 價格具結 (Art. 8)",
      headers: ["比較維度", "暫時性措施 (Provisional Measures)", "價格具結 (Price Undertaking)"],
      rows: [
        ["發動性質", "進口國主管機關單方採行", "出口商『自願』提出並獲主管機關同意"],
        ["啟動時機", "初步肯定認定後＋展開調查滿『60 天』後", "初步肯定認定後（不可於初判前強迫）"],
        ["形式與上限", "臨時稅、現金擔保／債券或暫緩估價；不逾傾銷差額", "修正出口價或停售傾銷價；漲幅不逾排除差額所需"],
        ["期間／失效", "原則不逾 4 個月（可延至 6 個月；較低稅 6/9 月）", "若終判認定未構成傾銷，具結自動失效"]
      ],
      tip: "記住數字鐵律：『暫時措施 60 天後啟、4 個月止；價格具結要自願、終判無罪就失效』！"
    }
  },

  15: {
    tree: {
      rule: {
        title: "SCM 協定僅規範具備『特定性』之政府補貼，並依扭曲程度分為紅燈（禁止）、黃燈（可控訴）與綠燈",
        summary: "補貼必須滿足『財務支出＋政府／公部門＋受領人市場利益＋特定性』；因屬政府行為，受害國可採『單邊（平衡稅）＋多邊（WTO 提告）』雙軌救濟！"
      },
      elements: [
        "【補貼定義（Art. 1.1）】① 財務支出（撥款、貸款、擔保、免稅、低價供貨等）或所得／價格支持；② 政府、地方政府、國營事業或受託私人機構所為；③ 給予『利益（benefit）』。",
        "【利益判斷基準】從『受領人』觀點對照『市場行情』，並非看政府成本！",
        "【特定性（Art. 2）】限針對特定企業、特定產業、特定區域或禁止補貼（含法律上 de jure 與事實上 de facto 特定性）。",
        "【紅燈禁止補貼（Art. 3）】出口補貼（以出口表現為條件）與進口替代補貼（以買國貨為條件），直接禁止！"
      ],
      exceptions: [
        "【一般性公共建設】政府修馬路、建一般基礎建設人人可用，不具特定性，不受 SCM 規範。",
        "【黃燈可控訴補貼（Art. 5）】非絕對禁止，須證明造成『他國產業損害、GATT 利益減損、或嚴重損害利益』始可控訴。",
        "【雙軌救濟】多邊救濟（SCM Art. 4/7 告上 WTO 要求撤銷）＋單邊救濟（平衡稅／自願具結）。"
      ],
      trap: "雙重大雷：① 判斷『conferring a benefit』看的是『受領人的市場基準』，不是政府成本！② 傾銷只能單邊救濟，補貼可以『單邊＋多邊』雙軌救濟！"
    },
    flashcards: [
      { term: "Conferring a Benefit (Recipient Benchmark)", tag: "SCM Art. 1.1 · p. 266–267", zh: "利益給予：以『受領人』觀點比照『市場條件』判斷是否拿得比市場更優惠，而非以政府成本衡量。", cue: "選項寫『cost to the government』→ 100% 是錯的誘答！" },
      { term: "Specificity (De Jure & De Facto)", tag: "SCM Art. 2 · p. 268–270", zh: "特定性：企業、產業、區域、禁止補貼 4 類；法條表面中性但實際集中發給少數企業（de facto）仍具特定性。", cue: "看到『general infrastructure』＝無特定性；看到『limited number of firms in practice』＝de facto specificity！" },
      { term: "Prohibited Subsidies (Red Light)", tag: "SCM Art. 3 · p. 271", zh: "禁止補貼僅兩類：（1）以出口表現為條件的『出口補貼』；（2）以使用國產品為條件的『進口替代補貼』。", cue: "題幹問哪兩種補貼絕對禁止 → 秒選 Export + Import Substitution！" },
      { term: "Countervailing Duty (CVD)", tag: "單邊救濟 · p. 278–279", zh: "平衡稅：進口國證明補貼、實質損害與因果關係後，單邊課徵以抵銷外國政府補貼效果的關稅。", cue: "反傾銷稅（AD）對抗廠商傾銷；平衡稅（CVD）對抗外國政府補貼！" }
    ],
    comparison: {
      title: "傾銷 (Dumping) vs. 補貼 (Subsidies) 核心差異（p. 280）",
      headers: ["比較維度", "傾銷 (Dumping)", "補貼 (Subsidies)"],
      rows: [
        ["行為主體", "特定私人廠商或企業", "政府、公部門或受政府指示之私人機構"],
        ["WTO 規範性質", "不公平貿易；傾銷本身不直接禁止", "不公平貿易；紅燈補貼直接禁止、黃燈可控訴"],
        ["救濟途徑", "僅可『單邊救濟』（課反傾銷稅／具結）", "可『單邊（平衡稅）』＋『多邊（WTO 提告撤銷）』"],
        ["外交能見度", "常為政府所忽略（企業層級）", "常造成較高層級的外交衝突與能見度"]
      ],
      tip: "一秒區分：『傾銷＝私人只單邊；補貼＝政府雙軌救（單邊＋多邊）』！"
    }
  },

  16: {
    tree: {
      rule: {
        title: "防衛措施是針對『公平貿易』進口暴增的緊急安全瓣：門檻最高（嚴重損害）、須 MFN 適用並給予補償",
        summary: "GATT Art. XIX 與防衛協定必須同時適用（Argentina—Footwear），禁止灰色領域措施，暫時期限 4～8 年讓國內產業自我調整。"
      },
      elements: [
        "【GATT Art. XIX 要件】必須證明『不可預見之發展（unforeseen developments）』及履行 GATT 義務之結果。",
        "【進口增加（Art. 2.1）】絕對增加或相對增加（相較於國內產量），且須為『近期、突然、急遽且大量』。",
        "【嚴重損害（Art. 4.1）】標準比反傾銷／補貼的『實質損害』更嚴格！涵蓋同類或直接競爭產品之國內產業。",
        "【因果與非歸屬（Art. 4.2）】區分並解釋非進口增加所致之其他損害因素。",
        "【形式、期間與補償】提高關稅或採數量限制；最長『4 年』（展延總計不逾『8 年』）；須與受影響出口國協商補償。"
      ],
      exceptions: [
        "【原則不歧視（Art. 2.2）】須適用所有來源國進口貨（MFN）；例外僅二：① 配額調控（Art. 5.2(b) 特定國暴增比例過大）；② 排除開發中國家（Art. 9.1）。",
        "【特別／過渡防衛】農業協定 Art. 5、紡織品 Art. 6、中國入會議定書 12 年過渡防衛機制（至 2013）。",
        "【灰色領域明文禁止】嚴禁 VERs（自願出口設限）、VRAs、OMAs。"
      ],
      trap: "三大高頻坑：① 防衛措施針對『公平貿易』；② 傷害標準是更高的『Serious Injury（嚴重損害）』而非 Material Injury；③ 即使防衛協定沒寫，仍須證明『unforeseen developments』！"
    },
    flashcards: [
      { term: "Unforeseen Developments", tag: "Argentina—Footwear · p. 286", zh: "不可預見之發展（GATT Art. XIX）：與防衛協定同時適用，採行防衛措施時仍必須證明。", cue: "題幹問為何防衛協定沒寫這句卻還是要證明 → 因 GATT Art. XIX 與防衛協定『同時適用』！" },
      { term: "Serious Injury (vs. Material Injury)", tag: "SG Art. 4.1 · p. 294", zh: "嚴重損害：防衛措施的損害門檻，認定標準遠比反傾銷與補貼的『實質損害（material injury）』更嚴格。", cue: "看到『fair trade / safety valve / stricter injury threshold』→ 秒選 Serious Injury！" },
      { term: "Grey-Area Measures (VERs / VRAs / OMAs)", tag: "SG Art. 11.1(b) · p. 285", zh: "灰色領域措施：避開補償且專挑主要出口國設限的變相協議，已被 WTO 防衛協定明文禁止。", cue: "題幹出現 VER、VRA 或 OMA → 記住一律『PROHIBITED（禁止）』！" },
      { term: "4 Years / Max 8 Years", tag: "SG Art. 7 · p. 288", zh: "防衛措施屬暫時性喘息措施，最長 4 年；若仍必要且產業正在調整，展延後總計絕不超過 8 年。", cue: "數字速配：防衛措施＝4 年（展延總計 8 年）！" }
    ],
    comparison: {
      title: "★ 貿易救濟三巨頭終極對照表（簡報 p. 297 原表）",
      headers: ["比較維度", "反傾銷 (Anti-Dumping)", "補貼 (Subsidies / CVM)", "防衛措施 (Safeguards)"],
      rows: [
        ["對象與性質", "不公平貿易（廠商行為）", "不公平貿易（政府行為）", "★ 公平貿易（緊急安全瓣）"],
        ["傷害門檻", "實質損害（Material Injury）", "實質損害／利益減損／嚴重危害", "★ 嚴重損害（Serious Injury，最嚴）"],
        ["適用對象", "針對特定傾銷廠商／國家", "針對特定補貼出口國", "★ 原則不分來源國（MFN，有兩例外）"],
        ["採行措施／補償", "反傾銷稅、暫時措施、價格具結（無補償）", "撤銷補貼、平衡稅、暫時措施、具結（無補償）", "提高關稅、數量限制、暫時防衛（★ 須補償）"]
      ],
      tip: "★ 考前必看總表：只有防衛措施是『公平貿易 ＋ 嚴重損害 ＋ 原則 MFN ＋ 可用配額 ＋ 要給補償』！"
    }
  },

  17: {
    tree: {
      rule: {
        title: "GATS 採『正面表列（特定承諾表）』：僅對寫進表內的服務部門受市場進入（Art. XVI）與國民待遇（Art. XVII）拘束",
        summary: "服務具無形、不可儲存與緊密互動特性，障礙主要來自國內法規；GATS 目的不在解除管制，而是透過四種服務型態逐步自由化。"
      },
      elements: [
        "【四種提供型態】Mode 1 跨國提供（線上）、Mode 2 海外消費（觀光／留學，限制最少）、Mode 3 商業呈現（外商開分行）、Mode 4 自然人移動（專家出差，限制最多）。",
        "【總義務（全體適用）】MFN（Art. II）、透明化（Art. III）、國內規章公正合理（Art. VI）。",
        "【特定承諾（寫表才綁）】Art. XVI 市場進入、Art. XVII 國民待遇、Art. XVIII 額外承諾（含水平承諾＋部門承諾，12 大部門逾 150 子部門）。",
        "【Art. XVI:2 六大市場進入障礙】4 種『最高』數量上限（家數、資產交易額、據點產出、僱用人數）＋法律組織／合資限制＋外資持股上限。"
      ],
      exceptions: [
        "【非市場進入障礙（p. 306）】服務『品質』、語言要求、專業證照（如工程師執照）及『最低』門檻，不屬 Art. XVI:2 禁止類型！",
        "【未列舉不受拘束】未寫進特定承諾表的部門，或填入『Unbound（無拘束）』者，各國可自由設限。",
        "【GATS 例外】GATS Art. XIV 一般例外、Art. XIV bis 安全例外、Art. V 區域整合例外。"
      ],
      trap: "三大必殺陷阱：①『None』＝沒有限制（完全開放），『Unbound』＝無拘束（不作承諾），千萬別看反！② 專業執照與最低標準『不是』Art. XVI:2 障礙；③ 在 GATS 下，國民待遇是『特定承諾』不是總義務！"
    },
    flashcards: [
      { term: "Modes 1–4 of Supply", tag: "GATS · p. 302", zh: "Mode 1 跨國、Mode 2 海外消費（消費者出國）、Mode 3 商業呈現（設據點）、Mode 4 自然人移動（人員出國）。", cue: "留學觀光＝Mode 2（最鬆）；外銀開分行＝Mode 3；外籍顧問飛來＝Mode 4（最嚴）！" },
      { term: "None vs. Unbound", tag: "特定承諾表 · p. 311", zh: "欄位標題是『限制』：填 None 代表無限制（完全承諾開放）；填 Unbound 代表無拘束（保留設限自由）。", cue: "看到『full commitment』秒連 None；看到『no commitment』秒連 Unbound！" },
      { term: "GATS Art. XVI:2 (6 Barriers)", tag: "市場進入 · p. 304–306", zh: "4 種『最高』數量限制＋特定法律組織／合資限制＋外資上限；不含品質、語言、專業證照與『最低』門檻。", cue: "題幹問『requiring engineers to hold a license』屬不屬 Art. XVI:2 → NO！" },
      { term: "Standstill Binding", tag: "談判現狀 · p. 312", zh: "維持現狀之拘束：多數服務承諾只鎖住現有開放程度不再倒退，給予業者確定性與預見性。", cue: "看到『current state of GATS negotiations』→ 抓關鍵字 standstill binding！" }
    ],
    comparison: {
      title: "GATS 特定承諾用語『None』vs.『Unbound』（＆ Mode 2 vs. Mode 4）",
      headers: ["比較維度", "None（無限制）", "Unbound（無拘束）"],
      rows: [
        ["承諾程度", "完全承諾（Full commitment）", "沒有承諾／技術上不可行（No commitment）"],
        ["能否採 Art. XVI:2 設限？", "不行！保證全面開放不設限", "可以！各國保留自由設限的權力"],
        ["對比：GATS 總義務 vs 特定承諾", "總義務：MFN（Art. II）、透明化（Art. III）", "特定承諾：市場進入（XVI）、國民待遇（XVII）"],
        ["對比：Mode 2 vs Mode 4 限制", "Mode 2 海外消費：實務上限制『最少』", "Mode 4 自然人移動：因勞動市場考量限制『最多』"]
      ],
      tip: "一秒防呆：表格問你『要設什麼限制？』答『None』＝零限制全開；答『Unbound』＝不受綁隨便我！"
    }
  },

  18: {
    tree: {
      rule: {
        title: "TRIPS 訂立全球智財『最低保護標準』：所有技術領域符合三要件即給至少『20 年（自申請日起）』專利，並兼顧公衛彈性",
        summary: "整合 1883 巴黎公約與 1886 伯恩公約，平衡北方創新保護與南方發展需求（過渡期、Bolar 例外、Art. 31 強制授權）。"
      },
      elements: [
        "【專利三要件（Art. 27.1）】所有技術領域產品或方法＋新穎性（Novelty）＋進步性（Inventive step）＋產業利用性（Utility）。",
        "【揭露與期限】Art. 29 須清楚完整揭露（最佳實施例 best mode 為選擇性『may』）；Art. 33 自『申請日（filing date）』起算至少 20 年。",
        "【排他權（Art. 28）】產品專利防製造使用販賣進口；方法專利並及於該方法『直接製成』之產品。",
        "【舉證責任倒置（Art. 34）】限『方法專利』訴訟：產品為新產品，或極可能以該法製造且原告難查證時，命被告自證清白。"
      ],
      exceptions: [
        "【可排除專利標的（Art. 27.2–27.3）】公序良俗（須為必要）、診斷治療手術『方法』、動植物、實質生物方法——★ 但『微生物（micro-organisms）』與非生物／微生物方法『必須給專利』！",
        "【有限例外（Art. 30）】不合理衝突正常利用之有限例外：實驗研究、學名藥『Bolar 例外』、平行輸入（權利耗盡 Art. 6）、先使用權。",
        "【強制授權（Art. 31）】緊急危難／非營利公用／反競爭免事前協商（仍須通知）；非專屬、不可轉讓、主供國內、給『適當（adequate）』補償。",
        "【過渡期與 EMR（Arts. 65–66, 70.8–70.9）】開發中國家 5/10 年（NT/MFN 無過渡期）、LDCs 11 年；藥品／農化品信箱機制＋最長 5 年 EMR。"
      ],
      trap: "五大高頻考點：① 20 年從『申請日』起算（非核准日）；②『微生物』不可排除專利；③ 強制授權補償用字是『adequate』；④ 舉證倒置只限『方法專利』；⑤ 過渡期不含 NT 與 MFN！"
    },
    flashcards: [
      { term: "20 Years from Filing Date (Art. 33)", tag: "專利期間 · p. 327", zh: "專利保護期不得早於自『申請日（filing date）』起算 20 年屆滿前終止。", cue: "選項寫『from the granting date（核准日）』→ 100% 是陷阱！" },
      { term: "Bolar Exception (Art. 30)", tag: "有限例外 · p. 330", zh: "波拉／早期實施例外：允許學名藥廠在原廠專利到期前先進行測試並申請上市核准。", cue: "看到『generic drug / regulatory approval before expiration』秒選 Bolar Exception！" },
      { term: "Compulsory Licensing — Adequate Remuneration", tag: "Art. 31 · p. 332–337", zh: "強制授權：未經專利人同意授權使用；緊急狀態／公用／反競爭免事前協商，補償標準為『adequate（適當）』。", cue: "補償字眼三選一：不是 full（美）、不是 reasonable（印），選『adequate（歐）』！" },
      { term: "Reversal of Burden of Proof (Art. 34)", tag: "方法專利 · p. 340", zh: "舉證責任倒置：方法專利侵權訴訟中，若製成產品為『新產品』或極可能使用該法，可命被告證明是用別的方法做的。", cue: "看到『defendant to prove the difference / process patent / new product』秒選 Art. 34！" }
    ],
    comparison: {
      title: "TRIPS Art. 30 有限例外 vs. Art. 31 強制授權",
      headers: ["比較維度", "Art. 30 有限例外 (Limited Exceptions)", "Art. 31 強制授權 (Compulsory Licensing)"],
      rows: [
        ["是否須個案政府核准？", "不須（由法律直接規定一般例外）", "須個案審查核准（不可針對特定產業自動發照）"],
        ["是否須事前向專利人協商？", "不須", "原則須先合理商業協商（緊急／公用／反競爭例外）"],
        ["是否須支付補償金？", "不須支付補償金", "必須支付『適當（adequate）』經濟價值補償"],
        ["典型例子", "科學實驗、教學、學名藥『Bolar 例外』", "公衛緊急危難製藥、反競爭救濟、從屬專利（31(l)）"]
      ],
      tip: "一秒區分：『Art. 30 直接免談免付錢（Bolar／實驗）；Art. 31 個案核准給適當補償（緊急救命藥）』！"
    }
  },

  19: {
    tree: {
      rule: {
        title: "WTO 爭端解決（DSU）具『強制、專屬、爭議』三大管轄權，僅限『政府對政府』，採兩審制與反面共識決",
        summary: "因應美國 301 單邊制裁而誕生，三大創新為『半自動採納、嚴格時限、上訴機制』；最終救濟為撤銷違法措施，暫時補償／報復僅向將來適用。"
      },
      elements: [
        "【涵蓋範圍與資格】涵蓋 WTO 協定、GATT、貨品多邊、GATS、TRIPS、DSU（★ 排除 TPRM！）；僅 WTO 會員國可提告（個人／企業／NGO 不可）。",
        "【四大階段與時程】① 諮商（Art. 4）→ ② 小組程序（原則 9 個月，實務 1 年）→ ③ 上訴程序（90 天）→ ④ 實施與執行。",
        "【DSB 反面共識決三事項】① 小組成立（第二次 DSB 會議）；② 採認小組／上訴報告；③ 授權報復（停止減讓）。",
        "【救濟架構】最終救濟＝立即或於合理期間內撤銷／修正違法措施；暫時救濟＝自願補償或報復（★ 皆『僅向將來適用』，不賠過去！）。"
      ],
      exceptions: [
        "【特別爭端規則優先（DSU Art. 1.2）】若涵蓋協定另有特別爭端規則且與 DSU 衝突，優先適用特別規則。",
        "【上訴例外審事實】上訴機構僅審法律爭議，唯有當事國主張小組認定事實違反『DSU Art. 11 客觀評估』時才例外審查。",
        "【無發回更審（No Remand）】若小組漏審爭點，上訴機構不能發回更審，只能『自行完成法律分析』或『遺留未決』。"
      ],
      trap: "五大期末必考雷：① TPRM『不是』涵蓋協定；② 企業個人不可提告；③ 第三國不可上訴；④ 上訴機構 3 人庭『不避國籍』且『無發回更審權』；⑤ 補償與報復『不賠償過去損失』！"
    },
    flashcards: [
      { term: "Compulsory & Exclusive Jurisdiction", tag: "DSU Art. 23 · p. 351", zh: "強制管轄（會員資格即同意，無須另簽同意書）＋專屬管轄（禁止未經 WTO 程序單邊認定違法，US—Section 301）。", cue: "看到『US—Section 301 Trade Act / no unilateral determination』秒選 Exclusive Jurisdiction！" },
      { term: "TPRM Excluded from Covered Agreements", tag: "DSU Art. 1.1 · p. 350", zh: "貿易政策審查機制（TPRM）不屬於 DSU 涵蓋協定，不能作為提起爭端解決之法律依據。", cue: "題幹問哪項協定『NOT covered by DSU』→ 秒選 TPRM！" },
      { term: "No Remand Authority", tag: "AB 權限 · p. 364", zh: "上訴機構只能支持、修正或駁回小組裁決（Art. 17.13），WTO 沒有『發回更審（remand）』制度。", cue: "看到『remand the case back to the Panel』→ 100% 錯！AB 只能自行完成法律分析或留待未決。" },
      { term: "Prospective Remedies Only", tag: "DSU Art. 22 · p. 354–355", zh: "補償（自願性）與報復（停止減讓）均為暫時性且『僅向將來適用』，不得請求賠償過去已發生之損害。", cue: "選項出現『retroactive damages for past losses』→ 必錯！" }
    ],
    comparison: {
      title: "爭端解決小組 (Panel) vs. 上訴機構 (Appellate Body)",
      headers: ["比較維度", "爭端解決小組 (Panel)", "常設上訴機構 (Appellate Body)"],
      rows: [
        ["機構性質", "臨時設立（Ad hoc），裁決後自動解散", "常設機構（Standing body）"],
        ["成員人數與任期", "原則 3 人（當事國同意可 5 人）；20 天選不出由秘書長派", "共 7 名兼職成員（4 年一任得連任一次）；輪流 3 人聽審"],
        ["★ 國籍迴避規則", "當事國及第三國國籍之人『不得』擔任", "輪流選任 3 人小組『不考慮』成員國籍！"],
        ["審查範圍與提起權", "事實＋法律全面審查（原則 9 個月）；會員提告", "僅限『法律爭議』（90 天）；僅爭端當事國可上訴（第三國不可）"]
      ],
      tip: "終極口訣：『小組臨時 3 人避國籍（審事實＋法）；上訴常設 7 抽 3 不避國籍（只審法、90 天、無發回）』！"
    }
  }
};
