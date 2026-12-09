---
question_id: "Q07"
title: "急性心腎症候群的腎臟科角色（Ward / ICU / 門診 decompensation）"
category: "心腎交互"
version: "v1.4"
status: ""
last_updated: 2026-12-05
next_review: 2027-04-30
tags:
  - CKM-syndrome
  - cardiorenal-metabolic
  - decision-note
  - acute-cardiorenal
  - WRF
  - pseudo-WRF
  - RRT-timing
  - decongestion
  - VExUS
  - ultrafiltration
description: "Type 1 CRS（acute HF → AKI）腎臟科何時介入？涵蓋 functional Cr rise vs true AKI 鑑別、aggressive decongestion 的腎安全邊界、UF/KRT 啟動時機與住院藥物續用規則。"
quick_answer: ""
seo_title: "Q07 急性心腎症候群的腎臟科角色（Ward / ICU / 門診 decompensation） | CKM Syndrome 腎臟科臨床決策"
---

**臨床問題**

第一型 CRS（acute HF → AKI）患者中，腎臟科何時該介入？如何鑑別「去充血中的功能性 creatinine rise」與 true AKI？Aggressive decongestion 的 renal safety 邊界在哪？Ultrafiltration / KRT 的啟動時機？住院期間 RAASi / ARNI / MRA / SGLT2i 的續用規則？

以下把「**正式 guideline / RCT 支持**」與「**實務門檻 / 專家共識**」明確分開，並標出幾個容易過度延伸、需謹慎解讀的點：
1. 歷史上 ESC 2023 focused update 尚未對 acetazolamide 提出獨立推薦；**2026 ESC HF 指引已取代 2021 年版及 2023 focused update**，對曾接受 loop diuretic 且有 fluid overload 的病人，應考慮短期 IV acetazolamide 或口服 HCTZ（IIa B1）。[34] 此外，**2026 ESC/ERA CVD–CKD 指引已新增正式建議**（Tables 17–18）：符合條件的失代償 HF 合併 CKD 患者，可考慮 upfront acetazolamide（IIa B1）、建議住院早期啟動 SGLT2i（eGFR >20；I B1），以及在仍有鬱血、利尿反應良好、未接受 KRT 時，即使 creatinine 上升至多 50%，仍建議持續去充血（I C）。這不是所有 AKI 的安全門檻。[32]
2. DICTATE-AHF 支持 **early dapagliflozin 的安全性與 GDMT optimization feasibility**，但**主要 hierarchical clinical endpoint 未達統計顯著**。
3. KDIGO 2012 對 KRT 啟動採 **life-threatening indication + broader clinical context** 架構，**沒有**給一組普世固定的 K / pH cutoffs。
4. 「early nephrology consultation 有益」目前主要來自 **ICU-AKI observational data**，屬**間接支持**，不是 AHF-specific RCT。
[1–5,14–16,25]
---

## Why This Matters

急性心腎症候群真正危險的，常常不是「creatinine 多了 0.3 mg/dL」本身，而是**團隊把所有 creatinine rise 都當成 structural AKI**，導致：

- under-decongestion
- 過早停利尿
- 過早停 GDMT
- 或把本來需要升級去充血 / 早期腎臟科協作的病人，拖到 UF / KRT 才求援

目前較可靠的訊息是：

1. **Persistent congestion / poor diuretic response** 比單獨一個 creatinine rise 更接近不良預後訊號；WRF 的風險必須放在 congestion context 裡解讀。[10,26,27]
2. 在 aggressive decongestion 過程中，**modest creatinine rise 常是 functional / hemodynamic**，未必代表 tubular injury；ROSE/AKINESIS/後續 biomarker 分析都不支持把所有 WRF 視為 structural AKI。[9–11]
3. 廣義 ICU-AKI 的大型 RRT timing trials（AKIKI、IDEAL-ICU、STARRT-AKI）**不支持 routine accelerated KRT**；不少 delayed / standard arm 病人最後根本不需要 KRT。[3,21–24]
4. 目前**沒有 Taiwan-specific acute cardiorenal guideline**；床邊判斷仍需整合 HF guideline、AKI guideline、trial data 與本地醫療情境。[1–7]
5. 早期腎臟科介入目前最像「**高風險 phenotype 的 collaborative decongestion / AKI co-management**」，而不是「等到需要透析才會診」。[2,3,25]

---

## Key Evidence

### 1) AKI 定義：仍以 KDIGO 2012 / Taiwan AKI consensus 為主

| Stage | Serum creatinine | Urine output |
|-------|------------------|--------------|
| **Stage 1** | ↑ ≥0.3 mg/dL within 48h **or** 1.5–1.9× baseline within 7d | <0.5 mL/kg/h for ≥6h |
| **Stage 2** | 2.0–2.9× baseline | <0.5 mL/kg/h for ≥12h |
| **Stage 3** | ≥3× baseline **or** ≥4.0 mg/dL **or** KRT initiated | <0.3 mL/kg/h for ≥24h **or** anuria ≥12h |

註：Taiwan AKI Task Force 對 nomenclature / diagnostic criteria **基本沿用 KDIGO 架構**，目前沒有足夠證據改寫 creatinine + urine output 的臨床標準。[3,6]

### 2) 「Pseudo-WRF」較準確的說法：去充血中的 functional / hemodynamic creatinine rise

> 不建議把 pseudo-WRF 當作「只要 creatinine 上升但我覺得沒事」的籠統標籤。
> 比較好的做法是問：**這次 creatinine rise 是否發生在有效去充血、無明顯新腎傷害暴露、且沒有 active urinary clue 的情境？**

| 維度 | 較支持「去充血中的功能性 creatinine rise」 | 較支持 true AKI / 需重新評估 |
|------|------------------------------------------|------------------------------|
| **Congestion trajectory** | edema / JVP / dyspnea 改善；weight 下降；NT-proBNP 往下 | persistent congestion；呼吸 / edema 改善不明顯 |
| **Diuretic response** | 早期 spot urine Na 與 UO 達合理反應目標（依量測時點與臨床狀況）可作**支持性訊號** | poor natriuretic response / oliguria |
| **Hemoconcentration** | Hct / Hb / albumin 上升可支持有效去充血 | 完全沒有 hemoconcentration，且仍很腫 |
| **Urinary clue** | bland sediment，沒有新血尿 / heavy proteinuria | active sediment、新蛋白尿、疑 GN / ATN / obstruction |
| **Hemodynamics / exposure** | 無 shock、無 sepsis、無 contrast / new nephrotoxin | shock、sepsis、contrast、NSAID、RAASi + hypotension、obstruction |
| **Tubular biomarkers** | 研究上常未見與 WRF 平行的 tubular injury pattern | 若 biomarker 明顯異常可增加警訊，但目前**不建議 routine bedside 依賴** |

重點修正：

- **Spot urine Na 50–70 mmol/L** 為既往實務反應目標範圍。2026 ESC/ERA Table 17 支持早期評估利尿反應（IIa B1）；同年 ESC 心衰竭指引以給藥後 2h UNa ≥70 mmol/L 或前 6h UO ≥100 mL/h 作為滿意反應的參考，需結合容量、灌流與趨勢判讀，不是單次診斷切點。[11,28,32,34]
- **NGAL / KIM-1 / TIMP-2·IGFBP7** 目前可作 research / selected adjunct，**不是** acute cardiorenal ward/ICU 的 routine discriminator。[10,11]
- **FeUrea、BUN/Cr ratio** 在 acute HF + loop diuretic 情境下的鑑別價值有限，不宜當作主要判斷依據。

#### ⚠️ 不要混淆兩種「creatinine rise」情境（v1.2 補充）

實務上臨床醫師最容易混淆兩種看似相似但機轉不同的場景：

| 情境 | 主要機轉 | 典型場景 | 管理原則 | 對應證據 |
|---|---|---|---|---|
| **A. 急性去充血中的 functional Cr rise**（本題重點） | 腎靜脈鬱血與去充血期間血流動力、過濾動力改變，可能造成 transient rise | acute HF 住院、aggressive diuresis 期間 | 依鬱血、利尿反應、灌流及 AKI 警訊判斷是否續行 | DOSE / ROSE-AHF / ADVOR / CLOROTIC |
| **B. 啟動藥物期 hemodynamic dip**（不是急性 WRF）| 啟動 RASi / SGLT2i / finerenone / GLP-1 RA 後的 glomerular hypertension 緩解 | 門診穩定病人加 first-line CKM 藥物時 | <30% 不停藥、4 週後複查 | Cherney/Alicic/Bonaca 2026 *Mayo Clin Proc*（PMID 42017862）|

**為什麼要分開**：
- 情境 A 發生在**急性失代償住院期**，必須結合 congestion trajectory + diuretic response 判讀，不能單看 creatinine 數字
- 情境 B 發生在**穩定門診開始新藥**時，主要看 dip 幅度（<30% vs ≥30%）+ 排除其他 AKI 誘因
- 兩者都不應 routine 因為 creatinine 上升就停藥，但**判讀框架不同**

**Cherney 2026 的跨類別共識**：啟動 RASi、SGLT2i、finerenone、GLP-1 RA 後 eGFR dip <30% 是預期 hemodynamic 反應，不需停藥；early dip 與 long-term renal benefit **正相關**。詳見：
- [SGLT2i Q10 — Creatinine Dip vs AKI](/sglt2i/q10-creatinine-dip-vs-aki/)（三步驟鑑別框架）
- [Finerenone Q08 — 監測頻率](/finerenone/q08-monitoring-frequency/)（finerenone-specific dip 解讀）

### 3) Landmark trials — Decongestion

| Trial | Year | N | 介入 | 關鍵結果 | 臨床意涵 |
|------|------|---|------|----------|---------|
| **DOSE**[8] | 2011 | 308 | 高 vs 低 intensification；bolus vs infusion | co-primary endpoints 無明顯差異；**higher-dose** 有較多 fluid/weight loss 與部分 secondary symptom benefit，但 creatinine 有短暫上升 | 不要因 creatinine 小幅上升就把高劑量 loop 當成「錯誤治療」 |
| **ROSE-AHF**[9] | 2013 | 360 | low-dose dopamine / low-dose nesiritide | **皆未改善** decongestion 或 renal endpoints | 「renal-dose dopamine」不應 routine 使用 |
| **ADVOR**[12] | 2022 | 519 | acetazolamide 500 mg IV daily + standardized loop | 成功去充血 **42.2% vs 30.5%**（RR 1.46）；住院天數縮短約 1 天；死亡 / HF rehospitalization 無差 | 支持短期去充血；2026 ESC/ERA 已對符合條件者新增 upfront acetazolamide（IIa B1），非所有 ADHF 病人適用。[32] |
| **CLOROTIC**[13] | 2023 | 230 | HCTZ 25–100 mg/day（依 eGFR）+ IV furosemide | 體重下降 / diuretic response 較佳；但 **creatinine rise 與 hypokalemia 較多**；hard outcome 無明顯差異 | thiazide add-on 可以用，但監測 K / Cr 的成本比 acetazolamide 更高 |
| **DICTATE-AHF**[14] | 2024 | 240 | dapagliflozin 住院早期加入 | **安全**；可幫助 GDMT optimization；主要 hierarchical clinical endpoint **未達統計顯著** | 支持「早期可做、通常安全」，不等於證明「超早期一定改善短期硬結局」 |
| **EMPULSE**[15] | 2022 | 530 | empagliflozin 於 stabilized acute HF 住院期啟動 | clinical benefit win ratio **1.36**（1.09–1.68）；整體耐受性良好 | 支持**穩定後住院期啟動 SGLT2i**；不是 shock / ongoing instability 時就啟動 |
| **PIONEER-HF**[16] | 2019 | 881 | in-hospital sacubitril/valsartan vs enalapril | NT-proBNP 降幅較大；**WRF / hyperkalemia / symptomatic hypotension 無顯著增加**；exploratory clinical outcomes 較佳 | 支持 hemodynamically stable 後住院期起始 ARNI |
| **ATHENA-HF**[17] | 2017 | 360 | spironolactone 100 mg vs usual care | **未改善** NT-proBNP 或 decongestion endpoints | 不建議把高劑量 MRA 當作 routine decongestion tool |

**ADVOR 腎功能預先指定分析（2023）**：519 人的母試驗中，治療期間 WRF（SCr 上升 ≥0.3 mg/dL）在 acetazolamide 組較多（40.5% vs 18.9%），三個月 SCr 無顯著組間差異。ADVOR 排除基線 eGFR <20、SBP <90 mmHg 與使用 SGLT2i 者；不能據此認定個別患者的 WRF 必然無害，也未證實死亡或 HF 再住院改善。[12,33]

### 4) Landmark trials — Ultrafiltration

| Trial | Year | N | 族群 | 結果 | 臨床意涵 |
|------|------|---|------|------|---------|
| **UNLOAD**[18] | 2007 | 200 | AHF + fluid overload | 48h 體重與 fluid loss 較多，90 天 resource utilization 較少 | positive signal，但 open-label、且不是 renal-selected population |
| **CARRESS-HF**[19] | 2012 | 188 | AHF + WRF + persistent congestion | UF 相較 stepped pharmacologic therapy：**creatinine 較差、AE 較多** | 在「AHF + WRF」這個最像 cardiorenal 的族群裡，UF **不是 first-line** |
| **AVOID-HF**[20] | 2016 | 224（原規劃更大） | AHF | trial 提前終止、統計力不足；未能證明 UF 明確優勢 | 不能拿來推翻 CARRESS-HF，頂多表示 patient selection 仍未解 |

結論：**UF 應定位成 selected rescue / refractory congestion tool，而非 routine first-line strategy。**

### 5) Landmark trials — ICU KRT timing（只能間接外推到 CRS-1）

| Trial | Year | N | 族群 | 結果 | 實際意義 |
|------|------|---|------|------|---------|
| **ELAIN**[21] | 2016 | 231 | 單中心、以外科 / post-surgical 為主、biomarker-enriched | early KRT 有 90-day mortality benefit | 族群高度選擇性，不能直接外推所有 cardiorenal ICU |
| **AKIKI**[22] | 2016 | 620 | 多中心 general ICU | early vs delayed **無 mortality 差異**；約半數 delayed arm 最後不需 KRT | 支持 expectant management |
| **IDEAL-ICU**[23] | 2018 | 488 | septic shock + severe AKI | early vs delayed **無明顯獲益** | septic AKI 亦不支持 routine early KRT |
| **STARRT-AKI**[24] | 2020 | 3019 | 多中心全球 ICU | accelerated vs standard **無 mortality 差異**；accelerated 組 90-day dialysis dependence 較多 | 最廣泛的 modern RCT，不支持只因「AKI stage 高」就提早 KRT |

### 6) Guideline / authority summary

| 議題 | 目前較準確的寫法 |
|------|------------------|
| **住院去充血時 creatinine 上升** | AHA/ACC/HFSA 2022：輕微腎功能下降或無症狀血壓下降不應例行停用 diuresis 與 GDMT。[2] 2026 ESC/ERA Table 18：失代償 HF 合併 CKD（未接受 KRT）、仍有鬱血且利尿反應佳，即使 SCr 上升至多 50%，仍建議持續去充血（I C）。須監測並排除其他 AKI 病因；不能視為普世安全界線。[32] |
| **pre-discharge / post-discharge intensification** | 2023 年版 ESC focused update 的歷史性 **Class I B** 建議是：**在出院前與前 6 週快速啟動 / up-titrate evidence-based therapy，並密切追蹤**（主要根據 STRONG-HF），不是 acetazolamide-specific recommendation。[1] 本列僅述 2023 年版，未核對其在 2026 ESC HF 指引中的推薦等級。 |
| **Acetazolamide / HCTZ add-on** | ESC 2023 未有獨立推薦（歷史背景）；2026 ESC HF 指引對曾使用 loop 且有 fluid overload 者，應考慮短期 IV acetazolamide 或口服 HCTZ（IIa B1）。2026 ESC/ERA Table 17 針對合併 CKD 的族群則明列：慢性使用 loop、eGFR ≥20 的失代償 HF 合併 CKD，可考慮 upfront acetazolamide + 足量 IV loop（IIa B1）；未接受 KRT 者可考慮 upfront thiazide + 足量 IV loop（IIb B1）。須個別化用藥與監測。[1,2,32,34] |
| **UF** | 目前 major guideline 並沒有給出「routine early UF」的強推薦；臨床上仍應先完成 optimized pharmacologic decongestion，再評估 UF。[1,2,19,20] |
| **KRT 啟動** | KDIGO 2012：當出現 **life-threatening fluid / electrolyte / acid-base derangements** 時應 emergent KRT，並且**不要靠單一 BUN / Cr threshold** 決定。[3] |
| **KRT modality** | KDIGO 2012：hemodynamically unstable 時，**CRRT 優於 standard intermittent RRT**（2B）；CRRT 抗凝建議 **regional citrate > heparin**（若無 citrate contraindication）。[3] |
| **MRA** | AHA 2022 對 HFrEF：MRA initiation 需 **eGFR >30** 且 **K <5.0**；若 K 無法維持 <5.5，應停用。[2] |
| **住院期 SGLT2i** | 2026 ESC/ERA Table 17：失代償 HF 合併 CKD、eGFR >20，建議於住院早期啟動 SGLT2i（I B1）；實務仍應確認灌流與臨床穩定、排除禁忌及 DKA 風險，非休克期立即啟動。EMPULSE / DICTATE-AHF 是部分支持證據。[14,15,32] |

---

## Clinical Decision

## 1) Ward consult：creatinine 上升時，先判讀「去充血 context」

### 先回答四件事
1. **患者到底還腫不腫？**
   edema、JVP、肺水腫、體重、lung ultrasound / IVC / VExUS（若可用）

2. **利尿有沒有真的在動？**
   UO、24h net balance、早期尿鈉（若可做）

3. **有沒有新 AKI driver？**
   shock、sepsis、contrast、NSAID、RAASi + hypotension、obstruction、rhabdo

4. **有沒有 intrinsic clue？**
   active sediment、新蛋白尿、顯著血尿、快速 oliguria

### 若比較像「去充血中的功能性 creatinine rise」
特徵：
- congestion 在退
- hemodynamics 尚可
- 沒有新的 nephrotoxin / sepsis / obstruction
- urine sediment 不支持 intrinsic AKI

做法：
- **若仍有鬱血且利尿反應佳，且未接受 KRT，不因孤立的 SCr 上升而 reflex 停利尿**；Table 18 支持特定 CKD 族群 SCr 增幅至多 50% 時續行（I C）。灌流不穩、進行性 AKI 或嚴重電解質／酸鹼異常應立即重評估；已達 euvolemia 則調整利尿需求。[32]
- 保留去充血目標；50% 非目標或免除 AKI 評估的安全線
- 24h 內密切追蹤 Cr / K / bicarbonate / UO / BP
- 若需要，加做 spot urine Na、hemoconcentration markers、POCUS congestion reassessment

### 若比較像 true AKI 或 mixed picture
特徵：
- persistent congestion + poor response
- oliguria
- hemodynamic instability
- active sediment / new proteinuria
- 可疑 sepsis / contrast / intrinsic insult

做法：
- 不要只做「停利尿」這一個動作
- 同步做：
  - AKI workup
  - congestion reassessment
  - 利尿策略升級或重設
  - 早期 nephrology / HF / ICU 協作（依場景）

---

## 2) Diuretic escalation：evidence-informed pragmatic ladder

> 以下為 evidence-informed 實務階梯，不是指引要求的固定順序。2026 ESC/ERA Table 17 已支持符合條件者早期合併 acetazolamide（IIa B1）或 thiazide（IIb B1）；因此不必一律等待 loop escalation 失敗才考慮合併。初始 IV loop：未使用利尿劑、有 fluid overload 且未接受 KRT 的 DHF + CKD 可考慮 >40 mg furosemide-equivalent（IIa B2）；慢性使用 loop 且未接受 KRT 者可考慮原每日口服 loop 等效劑量的 2.5 倍（IIb C）。[1,2,12,13,32]

```text
Step 1  Prompt IV loop diuretic
        └─ 2–6 hr 內重評估：
           - UO 有沒有起來？
           - Spot urine Na 是否支持有 natriuresis？
           - congestion objective signs 有沒有開始改善？
                 ↓ 不足
Step 2  Intensify IV loop regimen
        └─ 更高劑量 / 更密集給藥；bolus vs infusion 可依場域，但 DOSE 不支持把 infusion 視為必然 superior
                 ↓ 仍不足
Step 3  Add acetazolamide 500 mg IV daily（通常最多 3 天）
        └─ eGFR ≥20、原已使用 loop 者可考慮 upfront；檢查酸鹼、電解質、灌流及禁忌；ADVOR 未涵蓋合用 SGLT2i 者
                 ↓ 仍不足或不適用
Step 4  Add thiazide-type strategy
        └─ 例如 HCTZ 25–100 mg/day（依 eGFR；CLOROTIC）
        └─ 更密集監測 K / Cr / Na
                 ↓ 仍不足
Step 5  Selected UF / KRT evaluation
        └─ 保留給 true refractory congestion、或已出現 KRT indication 的病人
```

### 關於 urine sodium
- 2026 ESC 心衰竭指引以給藥後 2h UNa ≥70 mmol/L 或前 6h UO ≥100 mL/h 為滿意反應參考；2026 ESC/ERA CVD–CKD 指引支持早期評估利尿反應。2026 ESC HF 指引對尿鈉導引利尿治療的推薦為 IIb B1，尚未證實降低死亡或心衰竭再住院。實務上需配合容量與灌流，不單憑尿鈉調藥。[11,28,32,34]

---

## 3) CICU / ICU：KRT timing 的實際判斷

### KDIGO 真正支持的啟動理由
KDIGO 2012 支持在以下情境 **emergent** 啟動 KRT：[3]

1. **refractory hyperkalemia**
2. **severe acid-base derangement** 且藥物 / 通氣 / 循環調整後仍無法控制
3. **uremic complications**（如 pericarditis、encephalopathy）
4. **refractory pulmonary edema / volume overload**
5. 特定可透析毒物

### 這次修訂特別更正
- **不要把「K ≥6.5、pH <7.15」寫成 KDIGO 的正式 universal threshold。**
- 這些數字比較像 **trial / ICU common practice trigger**，可當 bedside 參考，但**不是 KDIGO 原文標準**。[3,21–24]

### 不建議做法
- 單靠 **Cr / BUN 絕對值**
- 單靠 **KDIGO stage 3**
- 單靠「ELAIN 有 benefit，所以 cardiorenal ICU 都該 early KRT」

### modality 選擇
- **hemodynamically unstable / vasopressor-dependent** → 優先 **CRRT**；SLED 也可作為實務替代
- **hemodynamically stable** → IHD 可接受
- **ICRAKI（NEJM 2026）**：已有 KRT 適應症、多數使用 vasopressor 或呼吸器的重症 AKI，起始 IHD 的 90 天死亡率高於起始 CRRT（63.1% vs 53.5%，HR 1.30），支持 unstable 時優先 CRRT；但主要終點無統計差異，試驗因死亡訊號提早終止（差異幅度可能高估），也沒有比較 SLED。未使用 vasopressor 的次族群只有 139 人，穩定病人的證據仍有限。解讀見 [ICRAKI 試驗：重症 AKI 先用 IHD 還是 CRRT？](/blog/icraki-ihd-vs-crrt-critically-ill-aki/)[31]
- **CRRT anticoagulation** → 若無 citrate contraindication，優先 **regional citrate anticoagulation**。[3]

---

## 4) 住院期 GDMT：改成「證據 + 實務門檻」雙軌寫法

| 藥物 | 較合理的續用 / 起始條件 | 何時應暫停或至少重評估 |
|------|----------------------|---------------------|
| **ARNI / ACEi / ARB** | 已達 hemodynamic stability；無 shock；無 rapidly progressive AKI；**mild creatinine rise 本身不是自動停藥理由** | symptomatic hypotension、vasopressor 需求、progressive AKI / oliguria、persistent severe hyperkalemia |
| **MRA** | 若要起始：依 AHA 2022，**eGFR >30 且 K <5.0**[2]；若已在用且 K 可控，可考慮續用 | K 無法維持 <5.5、progressive oliguric AKI、明顯 hemodynamic collapse |
| **SGLT2i** | 2026 ESC/ERA Table 17：DHF + CKD 且 eGFR >20，建議住院早期啟動（I B1）；仍須確認臨床穩定。EMPULSE 的 practical gate 可參考：SBP ≥100、近 6 h 無 vasodilator、近 24 h 無 inotrope、近 6 h 無加大 IV diuretic；eGFR ≥20（EMPULSE 實務參考，與 2026 Table 17 的 >20 不同）、非 dialysis、無 T1DM / DKA history[15,32] | shock、severe dehydration、ongoing ketosis / DKA risk、dialysis、T1DM、未穩定 acute illness |
| **Finerenone** | chronic HF / CKD 場景有角色；**acute decompensation routine initiation 缺乏直接證據** | 不建議當作 acute decongestion 或住院急性期常規起始藥 |

### 這裡最重要的原則
- **不要因為 mild renal function worsening 就整包停掉 GDMT**。[2]
- 真正該問的是：**病人穩不穩？有沒有 shock？有沒有 persistent severe hyperkalemia？腎功能是在可逆 hemodynamic dip，還是在持續惡化？**

---

## 5) Evidence-informed nephrology consult triggers

> 這是 **evidence-informed pragmatic SOP**，不是依某兩個模型整合而成的規則。

### 建議提早會診腎臟科的情境
1. **Baseline CKD 脆弱**
   - eGFR <30–45
   - advanced CKD / transplant / single kidney

2. **AKI 進展**
   - KDIGO stage ≥2
   - creatinine 持續上升且 24h 內趨勢惡化
   - oliguria 持續

3. **Persistent congestion + diuretic resistance**
   - 已完成 loop intensification
   - 已考慮 / 使用 add-on strategy
   - 仍無法達到去充血方向

4. **Electrolyte / acid-base complexity**
   - recurrent hyperkalemia
   - severe acidosis
   - diuretic escalation 後 Na / K / HCO₃ 問題複雜

5. **Etiology unclear**
   - active sediment
   - new heavy proteinuria / hematuria
   - suspicion of GN / AIN / obstruction / rhabdo
   - recent contrast / toxin / complicated sepsis

6. **Need to discuss UF / KRT**
   - refractory pulmonary edema
   - uncertain timing for KRT
   - modality / anticoagulation selection needed

7. **ICU / shock / multi-organ failure**
   - 任何需要同步做 hemodynamic-congestion-AKI integration 的情境

### 這條證據有多強？
- AHF-specific RCT：**沒有**
- ICU-AKI observational support：**有，但屬間接證據**
  2025 cohort 顯示 nephrology consultation 與較低院內死亡率相關（aHR 約 0.71），但不能直接等同於 CRS-1 專屬結論。[25]

---

## 6) Monitoring bundle

| 時機 | 建議監測 |
|------|----------|
| **至少每日** | Cr、BUN、Na、K、Cl、HCO₃、體重、24h I/O、UO、BP trend |
| **利尿升級後 2–6 h** | UO；若條件允許，加做 **spot urine Na** |
| **ICU / unstable** | lactate、ABG / VBG、K 的更高頻率監測 |
| **每 1–2 日** | Hct / Hb、albumin（支持 hemoconcentration context） |
| **Congestion reassessment** | edema、JVP、lung ultrasound；若熟悉可加 IVC / VExUS |
| **Biomarker trend** | NT-proBNP 可作輔助，但重點是**方向**，不是單一數值 |

### VExUS 的位置
- 可作 **venous congestion adjunct**
- 高分數與較差預後、較差 natriuretic response 相關
- 但**大規模 outcome-guided randomized data 仍不足**，不宜把 VExUS threshold 寫成硬性治療規則。[29,30]

---

## 不建議做法

1. **Cr 升 0.3 就機械停 diuretic**
2. **把所有 WRF 都當 structural AKI**
3. **low-dose dopamine 作 renal protection**
4. **在 AHF + WRF 一開始就 routine UF**
5. **只因 AKI stage 高就 early KRT**
6. **把高劑量 spironolactone 當 decongestion tool**
7. **acute decompensation 常規起始 finerenone**
8. **病人還明顯 congested 就出院**

---

## Critical Troubleshooting

| 情境 | 較合理處理 |
|------|------------|
| **Cr ↑，仍有鬱血，但 congestion 改善、利尿反應佳且 hemodynamics 穩** | 排查其他 AKI 病因，考慮功能性變化；符合 Table 18 條件者持續去充血並密切監測，達 euvolemia 後重設劑量。[32] |
| **Cr ↑ + persistent congestion + poor diuretic response** | 不要停在「停利尿」；改做 **升級去充血 + 早期 nephrology/HF 協作** |
| **K 5.5 左右、但病人仍 congested** | 先處理 MRA、飲食、其他升鉀因子；不要 reflex 停掉所有 RAAS-pathway drugs |
| **K 明顯升高且伴 ECG changes / refractory** | 先做急救處置，再評估 KRT |
| **refractory pulmonary edema** | 這是 KRT / UF discussion 的真正重點，不是 creatinine 數字本身 |
| **SBP 低、但病人仍腫** | 先看是不是 shock / low output；不要用「低壓」當唯一理由停一切利尿與 GDMT |
| **利尿後 creatinine 上升，團隊很焦慮** | 回到三件事：**還腫不腫？利尿有沒有效？有沒有新 AKI driver？** |

---

## Uncertainty

### 高度不確定
- **AHF-specific nephrology consult timing**：缺乏 RCT
- **HF-specific KRT timing**：現有大 trial 都不是以 CRS-1 為主體
- **UF patient selection**：哪種 phenotype、什麼時機、什麼速率最適合，仍未解
- **Finerenone 在 acute / very-early post-discharge phase**：缺乏直接試驗

### 中度不確定
- **VExUS-guided decongestion thresholds**：有觀察性支持，缺 outcome-driven RCT
- **Tubular biomarkers 在 cardiorenal bedside 的 routine role**：目前仍太不穩定
- **「可接受 creatinine rise」的精確 cutoffs**：2026 ESC/ERA Table 18 提供特定情境下至多 50% 的 I C 建議，並非普世 bedside 數字；超過 50%、絕對 SCr 很高或持續惡化均需警覺，結合灌流、利尿反應與其他 AKI 線索。[32]

### 待追蹤
- **KDIGO 2026 AKI/AKD Guideline 正式版**（目前仍是 public review draft）[4]
- **KDIGO 2026 Heart Failure in CKD Conference Report** 的後續落地程度[5]
- **VExUS-guided decongestion trials**[30]
- **acute / post-discharge finerenone-specific studies**

---

## 參考來源（文末索引）

### Official / authority
1. McDonagh TA, et al. **2023 Focused Update of the 2021 ESC Guidelines for the diagnosis and treatment of acute and chronic heart failure**. *Eur Heart J*. 2023;44:3627-3639.（官方 ESC / OUP）
2. Heidenreich PA, et al. **2022 AHA/ACC/HFSA Guideline for the Management of Heart Failure**. *Circulation*. 2022.（官方 AHA / ACC / HFSA）
3. KDIGO. **Clinical Practice Guideline for Acute Kidney Injury**. *Kidney Int Suppl*. 2012.（官方 KDIGO）
4. KDIGO. **2026 AKI/AKD Guideline Public Review Draft**. Official KDIGO public review document.（僅作待追蹤，不當作正式定論）
5. KDIGO. **Heart Failure in CKD Conference Report**. Official KDIGO 2026 conference report.（會議報告，不等同正式 guideline）
6. Yang SY, et al. **Nomenclature and diagnostic criteria for acute kidney injury - 2020 consensus of the Taiwan AKI-task force**. *J Formos Med Assoc*. 2022;121:749-765. PMID: 34446340.
7. Chiang CE, et al. **2023 Consensus of Taiwan Society of Cardiology on the Pharmacological Treatment of Chronic Heart Failure**. *Acta Cardiol Sin*. 2023;39:361-390.

### PubMed / ClinicalTrials.gov
8. Felker GM, et al. **Diuretic strategies in patients with acute decompensated heart failure**. *N Engl J Med*. 2011;364:797-805. PMID: 21366472. ClinicalTrials.gov: **NCT00577135**.
9. Chen HH, et al. **Low-dose dopamine or low-dose nesiritide in acute heart failure with renal dysfunction: the ROSE acute heart failure randomized trial**. *JAMA*. 2013. PMID: 24247300. ClinicalTrials.gov: **NCT01132846**.
10. Ahmad T, et al. **Worsening renal function in patients with acute heart failure undergoing aggressive diuresis is not associated with tubular injury**. *Circulation*. 2018;137:2016-2028. PMID: 29352071.
11. Maisel AS, et al. **The AKINESIS Study**. *J Am Coll Cardiol*. 2016. PMID: 27659464. / Murray PT, et al. **Primary Findings of the Urine N-gal Acute Kidney Injury Biomarker Study**. PMID: 31128242. / Verbrugge FH, et al. **Utility of urine biomarkers and electrolytes for the management of heart failure**. PMID: 31741232.
12. Mullens W, et al. **Acetazolamide in Acute Decompensated Heart Failure with Volume Overload**. *N Engl J Med*. 2022. PMID: 36027559. ClinicalTrials.gov: **NCT03505788**.
13. Trullàs JC, et al. **Combining loop with thiazide diuretics for decompensated heart failure: the CLOROTIC trial**. *Eur Heart J*. 2023. PMID: 36423214. ClinicalTrials.gov: **NCT01647932**.
14. Cox ZL, et al. **Efficacy and Safety of Dapagliflozin in Patients With Acute Heart Failure**. *JACC Heart Fail*. 2024. PMID: 38569758. ClinicalTrials.gov: **NCT04298229**.
15. Voors AA, et al. **The SGLT2 inhibitor empagliflozin in patients hospitalized for acute heart failure: EMPULSE**. *Nat Med*. 2022. PMID: 35228754. ClinicalTrials.gov: **NCT04157751**. Secondary renal analysis: PMID 36066557.
16. Velazquez EJ, et al. **Angiotensin–Neprilysin Inhibition in Acute Decompensated Heart Failure**. *N Engl J Med*. 2019. PMID: 30415601. ClinicalTrials.gov: **NCT02554890**. Exploratory clinical outcomes: Morrow DA, et al. PMID: 30955360.
17. Butler J, et al. **Efficacy and Safety of Spironolactone in Acute Heart Failure: The ATHENA-HF Randomized Clinical Trial**. *JAMA Cardiol*. 2017. PMID: 28700781.
18. Costanzo MR, et al. **Ultrafiltration versus intravenous diuretics for patients hospitalized for acute decompensated heart failure**. *J Am Coll Cardiol*. 2007. PMID: 17291932.
19. Bart BA, et al. **Ultrafiltration in decompensated heart failure with cardiorenal syndrome**. *N Engl J Med*. 2012. PMID: 23131078. ClinicalTrials.gov: **NCT00608491**.
20. Costanzo MR, et al. **Aquapheresis Versus Intravenous Diuretics and Hospitalization for Heart Failure (AVOID-HF)**. *JACC Heart Fail*. 2016. PMID: 26519995. ClinicalTrials.gov: **NCT01474200**.
21. Zarbock A, et al. **Effect of Early vs Delayed Initiation of Renal Replacement Therapy on Mortality in Critically Ill Patients With Acute Kidney Injury**. *JAMA*. 2016. PMID: 27209269.
22. Gaudry S, et al. **Initiation Strategies for Renal-Replacement Therapy in the Intensive Care Unit**. *N Engl J Med*. 2016. PMID: 27181456. ClinicalTrials.gov: **NCT01932190**.
23. Barbar SD, et al. **Timing of Renal-Replacement Therapy in Patients with Acute Kidney Injury and Sepsis**. *N Engl J Med*. 2018. PMID: 30304656. ClinicalTrials.gov: **NCT01682590**.
24. STARRT-AKI Investigators. **Timing of Initiation of Renal-Replacement Therapy in Acute Kidney Injury**. *N Engl J Med*. 2020. PMID: 32668114. ClinicalTrials.gov: **NCT01557361**.
25. Rhee H, et al. **Nephrology consultation improves the clinical outcomes of acute kidney injury patients admitted to the ICU**. *Kidney Res Clin Pract*. 2025. PMID: 37798849.
26. Wattad M, et al. **Interaction between worsening renal function and persistent congestion in acute decompensated heart failure**. *Am J Cardiol*. 2015. PMID: 25700802.
27. Fudim M, et al. **Worsening Renal Function During Decongestion Among Patients Hospitalized for Heart Failure: Findings From the EVEREST Trial**. *J Card Fail*. 2018. PMID: 30121018.
28. Wilson BJ, et al. **Diuretic Strategies in Acute Decompensated Heart Failure**. *Am J Kidney Dis*. 2024. PMID: 38204501. / Verbrugge FH, et al. PMID: 31741232.
29. Sovetova S, et al. **Venous excess ultrasound score is associated with worsening renal function and reduced natriuretic response in patients with acute heart failure**. *J Clin Med*. 2024.
30. Giangregorio F, et al. **Assessing Venous Congestion in Acute and Chronic Heart Failure**. 2025 review; outcome-driven VExUS thresholds remain unvalidated. / ClinicalTrials.gov: **NCT06714409**.
31. Gaudry S, et al. **Intermittent or Continuous Renal-Replacement Therapy in Acute Kidney Injury（ICRAKI）**. *N Engl J Med*. 2026（2026-10-14 線上發表）. PMID: 42873070. ClinicalTrials.gov: **NCT06032884**.

32. ESC/ERA. **2026 ESC Guidelines for the management of cardiovascular disease and chronic kidney disease**. *Eur Heart J*. 2026. Sections 6.3–6.4, Recommendation Tables 17–18. DOI: [10.1093/eurheartj/ehag098](https://doi.org/10.1093/eurheartj/ehag098).
33. Meekers E, et al. **Renal function and decongestion with acetazolamide in acute decompensated heart failure: the ADVOR trial**. *Eur Heart J*. 2023. PMID: [37623428](https://pubmed.ncbi.nlm.nih.gov/37623428/).
34. ESC. **2026 ESC Guidelines for the management of heart failure**. *Eur Heart J*. 2026;47(38):5346–5457. Section 7.5.3, Figure 15. DOI: [10.1093/eurheartj/ehag100](https://doi.org/10.1093/eurheartj/ehag100).

---

## 更新紀錄

- **2026-12-05**：v1.4 依 2026 ESC/ERA Tables 17–18 更新住院去充血、早期合併利尿劑、SGLT2i 啟動與 WRF 判讀；新增 ADVOR 腎功能分析；依 Jarvis 交叉審稿補充 2026 ESC HF 的合併利尿與尿鈉導引推薦，明確標示 2023 版為歷史背景。其餘 KRT、GDMT 門檻及其他主題未全面重審。
- **2026-10-16**：KRT modality 選擇補 ICRAKI 試驗（NEJM 2026）的結果與限制，參考來源加 [31]；其餘內容未重審。

---

## 🔜 下一題

**[Q08 — Obesity-Related Glomerulopathy（ORG）](/ckm/q08-obesity-related-glomerulopathy/)**：急性 cardiorenal 處置完成回到 outpatient 視角後，CKM 的另一條重要 thread 是**肥胖驅動的腎臟病理**——Q08 把 ORG 的診斷標準、生檢適應症與治療決策邊界落實。

---

## 相關問答

依臨床情境分流：

- 想看 **cardiorenal 分型** → [Q03 — Cardiorenal Syndrome 分型](/ckm/q03-cardiorenal-syndrome-types/)（Type 1-5 急慢性決策）
- 想看**容量評估** → [Q04 — CKD + HF 的容量評估](/ckm/q04-volume-assessment/)（POCUS / physical exam / biomarker）
- 想看**利尿策略** → [Q05 — Cardiorenal 利尿策略](/ckm/q05-diuretic-strategy/)
- 想看 **HF 藥物在 CKD 的具體門檻** → [Q06 — HF 藥物在 CKD 的使用門檻](/ckm/q06-hf-drugs-ckd-thresholds/)

---

## 跨 cluster 深化

- [SGLT2i Q10 — Cr Dip vs AKI](/sglt2i/q10-creatinine-dip-vs-aki/) — 啟動後 eGFR 下降判讀
- [SGLT2i Q14 — Acute Illness Hold](/sglt2i/q14-acute-illness-hold/) — sick-day 暫停紀律
- [SGLT2i Q15 — AKI Stop Decision](/sglt2i/q15-aki-stop-decision/) — AKI 後續決策
- [臨床專題：肌酸酐上升，究竟該不該停藥？](/blog/creatinine-rise-medication-decisions/) — 四個臨床情境與五問決策框架
- [HD 透析後腹痛冒冷汗：別漏掉 NOMI](/blog/hd-post-hd-abdominal-pain-nomi/) — 過度脫水的隱形殺手
- [偏鄉腎臟科醫師到底在做什麼？](/rural-nephrology/01-rural-nephrology-role/) — 在地急性場景的腎臟科判斷
