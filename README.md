**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 조수 하루의 3차원 실험실 · EP.12 — 생선 가게 영점 잡기

> 학습률 · 배치 · 에포크와 앙상블. 물고기 158마리를 길이 · 높이 · 두께 세 축에 찍고, 박사의 과제를 받아 **시험지를 봉인한 채** 최적화의 네 겹(판 짜기 · 가중치 · 손잡이 · 결합)을 차례로 돌려 봅니다.

- 페이지: `index.html` (GitHub Pages, 한 파일)
- 원래 해설: [Fish Market 연구실 「머신러닝 핵심 개념 2」](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — 그 주요 내용을 하루의 3차원 실험실 형식으로 다시 짜고 숫자를 새로 계산했습니다.
- 진행: 조수 하루 · 박사(과제·심판) · 초파리 연구원(의심) · 주판봇(확신), 축의 주인 X1 · X2 · X3(실루엣)
- 질문: **튜닝으로 점수가 얼마나 오르고, 그 점수는 믿을 만한가?**

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 핵심 숫자 (분할 20번 평균, random_state 0~19)

| 핵심 숫자 | 화면 값 | 재현 코드 원래 값 |
|---|---|---|
| 시험지를 보고 k를 고를 때 부풀림 | **+4.9%p** | 82.0% vs 교차검증으로 고른 k 77.1% |
| 규제 손잡이 C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (비율 변수는 +1.0%p) |
| 나무 하나 → 숲 100그루 (배깅) | **+3.2%p** | 73.2% → 76.4% |

그 밖의 값: 대표 분할(42)에서 학습률 10이 85.0%로 1등 → 스무 번 평균 77.6% (학습률 1은 81.6%) · 대표 분할 나무 하나 82.5% > 숲 77.5% · 스태킹 84.8% < 튜닝 로지스틱 86.2% · 로치 vs 농어 손실 그릇 바닥 0.276 (정답률 87.5%) · 전체 배치 100바퀴 손실 1.04

**원래 해설과 숫자가 다른 이유**: 3D 좌표에 맞추려고 모델이 세 특성(길이 · 높이 · 두께)만 씁니다(원래 해설은 대각선 길이까지 네 특성).

## 데이터

Kaggle "Fish market" (Aung Pyae, CC BY 4.0), 정리본 fish.csv (박해선, 『혼자 공부하는 머신러닝+딥러닝』, 한빛미디어, 2020). 무게 0인 한 줄을 빼고 158마리, 7어종: 도미 35, 파르키아 11, 농어 56, 강꼬치고기 17, 로치 19, 빙어 14, 화이트피시 6. 학습 118 · 시험 40 (어종 비율 유지).

## 파트 (0번 만화 + 10개, 대사 40개)

| # | 파트 | 장면 |
|---|---|---|
| 0 | 만화로 보는 상황 | 박사의 과제 → 시험지를 엿보는 주판봇 → 초파리의 봉인 → 자 세 개가 축 세 개로 |
| 1 | 인트로: 물고기 한 마리, 점 하나 | **3D** 158마리 점구름, 일곱 어종 색, 결과 먼저 |
| 2 | 판 짜기: 봉인된 시험지 | **3D** 학습/시험 분리 → k 표 → 분할 20번 |
| 3 | 정확도는 계단, 손실은 비탈 | w1 단면: 계단 정답률과 크로스 엔트로피 |
| 4 | 손실 그릇과 경사하강법 | **3D** 그릇과 굴러가는 공, 과녁 비유 |
| 5 | 학습률: 몇 클릭 돌릴까 | **3D** 학습률 1 · 10 · 30 경로 → 손실 곡선 → 분할 20번 |
| 6 | 배치 · 에포크 | 배치 1 · 16 · 118, 2,000바퀴 손실 |
| 7 | 손잡이 다시 돌리기 | C 0.01~1000, 비율 변수, 흔들림 띠 |
| 8 | 사수 여러 명: 앙상블 | **3D** 시험지 40마리 판정·표 막대 → 앙상블 막대 |
| 9 | 연표와 결과 | **3D** 연표, 층위별 결과 표 |
| 10 | 정리와 대가 | **3D** 네 겹 |

## 폴더

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

다시 만들기: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

그림: `images/cover.webp`, `images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp`를 넣고 `build_page.py`를 다시 실행합니다.

## 출처

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa 외, "Scikit-learn: Machine Learning in Python", *JMLR* 12, 2011
- 그림: 캐릭터 팩 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Assistant Haru's 3D Lab · EP.12 — Fish Market Zero-Point Calibration

> Learning rate, batch, epochs, and ensembles. Plot 158 fish on length, height, and width axes, take the Doctor's assignment, and turn the four layers of calibration (setup, weights, knobs, combining) in turn **with the test set sealed**.

- Page: `index.html` (GitHub Pages, one file)
- Original explainer: [Fish Market Lab, "Core Machine Learning Concepts 2"](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — its main content rebuilt in Haru's 3D lab format, with numbers recalculated.
- Cast: Assistant Haru · the Doctor (assignments and judge) · the Fruit Fly Researcher (skeptic) · AbaBot (confident); the axis owners X1 · X2 · X3 (silhouettes)
- Question: **How much does tuning raise the score, and can that score be trusted?**

## Language

This series is available in Korean (original) and six translations.

- To choose: use the 🌐 language selector in the top menu, or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on your first visit to the Korean page, if your browser language is supported, it switches to that language version. Opening a translated URL keeps it as is.
- Add `?lang=en` (or another code) to the end of the URL to open that language directly.
- Language files are named `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers (20-split average, random_state 0–19)

| Key numbers | Value on screen | Original value from reproduction code |
|---|---|---|
| Inflation when choosing k on the test set | **+4.9%p** | 82.0% vs 77.1% for k chosen by cross-validation |
| Regularization knob C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (ratio feature adds +1.0 point) |
| Single tree → 100-tree forest (bagging) | **+3.2%p** | 73.2% → 76.4% |

Other values: on the representative split (42), a learning rate of 10 wins at 85.0% → twenty-split average 77.6% (a learning rate of 1 gets 81.6%) · on the representative split a single tree 82.5% > forest 77.5% · stacking 84.8% < tuned logistic regression 86.2% · roach vs. perch loss bowl bottom 0.276 (accuracy 87.5%) · full-batch loss after 100 epochs 1.04

**Why the numbers differ from the original explainer**: to fit the 3D coordinates, the model uses only three features (length, height, width). The original explainer used four, adding the diagonal length.

## Data

Kaggle "Fish market" (Aung Pyae, CC BY 4.0), cleaned fish.csv (Park Haesun, 『Hands-On Machine Learning+Deep Learning』, Hanbit Media, 2020). Removing one row with weight 0 leaves 158 fish in 7 species: Bream 35, Parkia 11, Perch 56, Pike 17, Roach 19, Smelt 14, Whitefish 6. Training 118 · test 40 (species ratios preserved).

## Parts (comic 0 + 10 parts, 40 lines)

| # | Part | Scene |
|---|---|---|
| 0 | The situation in comics | The Doctor's assignment → AbaBot peeks at the test set → the Fruit Fly seals it → three rulers become three axes |
| 1 | Intro: one fish, one dot | **3D** 158-fish point cloud, seven species colors, results first |
| 2 | Setting up the board: a sealed test set | **3D** training/test split → k table → 20 splits |
| 3 | Accuracy is steps, loss is a slope | w1 cross-section: step-shaped accuracy vs cross-entropy |
| 4 | The loss bowl and gradient descent | **3D** bowl and rolling ball, bullseye analogy |
| 5 | Learning rate: how many clicks to turn | **3D** learning rates 1, 10, 30 paths → loss curves → 20 splits |
| 6 | Batch and epochs | Batch 1 · 16 · 118, loss over 2,000 rounds |
| 7 | Turning the knob again | C 0.01–1000, ratio feature, wobble band |
| 8 | Many mentors: an ensemble | **3D** 40 test fish verdicts and vote bars → ensemble bars |
| 9 | Timeline and results | **3D** timeline, results table by layer |
| 10 | Summary and the cost | **3D** four layers |

## Folder

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

To rebuild: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Images: place `images/cover.webp`, `images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp`, then re-run `build_page.py`.

## Sources

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa et al., "Scikit-learn: Machine Learning in Python", *JMLR* 12, 2011
- Artwork: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 助手哈鲁的三维实验室 · EP.12 — 鱼市场校准

> 学习率·批次·轮次与集成。把158条鱼按长 · 高 · 厚三轴标出，接受博士的任务，**密封试卷**，依次转动优化的四层（设计图纸 · 权重 · 旋钮 · 组合）。

- 页面：`index.html`（GitHub Pages，单文件）
- 原版解说：[Fish Market 实验室「机器学习核心概念 2」](https://adminmrobo.github.io/fish_market_learning_epoch_etc/)——以哈鲁的三维实验室形式重新构建其主要内容，并重新计算了数字。
- 角色：助手哈鲁 · 博士（任务与裁判）· 果蝇研究员（怀疑）· 算盘宝（确信）；坐标轴主人 X1 · X2 · X3（剪影）
- 问题：**调参能让分数提高多少？这个分数值得信赖吗？**

## 语言

本系列有韩语原版和6个外语版本。

- 选择方法：在页面顶部菜单的🌐语言选择框或右下角的🌐横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次访问韩语页面时，如果浏览器语言是受支持的语言，会跳转到该语言版本。通过翻译版地址进入时则直接打开。
- 在地址末尾加上`?lang=en`这样的参数，即可直接以该语言打开。
- 语言版文件名的格式为`名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字（分割20次平均，random_state 0~19）

| 核心数字 | 页面值 | 复现代码原值 |
|---|---|---|
| 看试卷选k时的虚高 | **+4.9%p** | 82.0% vs 交叉验证选的k 77.1% |
| 正则化旋钮C（1 → 1000） | **+5.6%p** | 80.6% → 86.2%（比例变量为+1.0个百分点） |
| 单棵树 → 100棵树森林（Bagging） | **+3.2%p** | 73.2% → 76.4% |

其他数值：代表分割(42)中学习率10以85.0%居第一 → 二十次平均77.6%（学习率1为81.6%）· 代表分割中单棵树82.5% > 森林77.5% · 堆叠84.8% < 调参逻辑回归86.2% · 拟鲤 vs 鲈鱼损失碗底0.276（准确率87.5%）· 全批次100轮损失1.04

**与原版解说数字不同的原因**：为了对应三维坐标，模型只使用三个特征（长 · 高 · 厚）（原版解说使用包括对角线长度在内的四个特征）。

## 数据

Kaggle "Fish market"（Aung Pyae，CC BY 4.0），整理版 fish.csv（Park Haeseon，《一个人学习机器学习+深度学习》，Hanbit Media，2020）。去掉一行重量为0的数据后为158条，7个品种：鲷鱼35、Parkia鱼11、鲈鱼56、梭子鱼17、拟鲤19、银鱼14、白鱼6。学习118 · 试卷40（保持品种比例）。

## 段落（第0段漫画 + 10段，台词40句）

| # | 段落 | 场景 |
|---|---|---|
| 0 | 漫画看情况 | 博士的任务 → 偷看试卷的算盘宝 → 果蝇的密封 → 三把尺变成三根轴 |
| 1 | 开场：一条鱼，一个点 | **3D** 158条鱼的点云，七种品种颜色，先给结果 |
| 2 | 图纸设计：密封的试卷 | **3D** 学习/试卷分离 → k表 → 分割20次 |
| 3 | 准确率是台阶，损失是斜坡 | w1截面：台阶式准确率与交叉熵 |
| 4 | 损失碗与梯度下降 | **3D** 碗与滚动的球，靶子比喻 |
| 5 | 学习率：拧几格？ | **3D** 学习率1 · 10 · 30路径 → 损失曲线 → 分割20次 |
| 6 | 批次 · 轮次 | 批次1 · 16 · 118，2,000轮损失 |
| 7 | 再次转动旋钮 | C 0.01~1000，比例变量，波动带 |
| 8 | 多位指导老师：集成 | **3D** 试卷40条的投票与表柱 → 集成柱状图 |
| 9 | 年表与结果 | **3D** 年表，各层结果表 |
| 10 | 总结与代价 | **3D** 四层 |

## 文件夹

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

重新生成：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

图片：放入`images/cover.webp`、`images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp`后重新运行`build_page.py`。

## 出处

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa 等，"Scikit-learn: Machine Learning in Python"，*JMLR* 12, 2011
- 图片：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# 助手ハルの3次元実験室 · EP.12 — 魚市場の照準合わせ

> 学習率・バッチ・エポックとアンサンブル。魚158匹を長さ・高さ・厚さの3軸に打ち、博士の課題を受けて**答案を封印したまま**、最適化の4段階（盤づくり・重み・つまみ・結合）を順に回します。

- ページ：`index.html`（GitHub Pages、1ファイル）
- 元の解説：[Fish Market研究室「機械学習の核心概念2」](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — その主要な内容をハルの3次元実験室の形式で組み直し、数字を新たに計算しました。
- 進行：助手ハル · 博士（課題・審判）· ショウジョウバエ研究員（疑い）· アバボット（確信）、軸の持ち主 X1 · X2 · X3（シルエット）
- 問い：**チューニングで点数はどれだけ上がり、その点数は信頼できるのか？**

## 言語

このシリーズは韓国語の原本と、外国語版6つで見られます。

- 選び方：画面最上部のメニューの 🌐 言語選択ボックスか、右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替：韓国語のページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版へ移ります。翻訳版のアドレスから入ればそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐに開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主な数字（分割20回の平均、random_state 0〜19）

| 主な数字 | 画面の値 | 再現コードの元の値 |
|---|---|---|
| 答案を見て k を選んだときのふくらみ | **+4.9%p** | 82.0% vs 交差検証で選んだ k 77.1% |
| 規制のつまみ C（1 → 1000） | **+5.6%p** | 80.6% → 86.2%（比率変数は +1.0%p） |
| 木1本 → 森100本（バギング） | **+3.2%p** | 73.2% → 76.4% |

그 밖의 값: 대표 분할(42)에서 학습률 10이 85.0%로 1등 → 스무 번 평균 77.6% (학습률 1은 81.6%) · 대표 분할 나무 하나 82.5% > 숲 77.5% · 스태킹 84.8% < 튜닝 로지스틱 86.2% · 로치 vs 농어 손실 그릇 바닥 0.276 (정답률 87.5%) · 전체 배치 100바퀴 손실 1.04

**元の解説と数字が違う理由**：3D座標に合わせるため、モデルは3つの特徴量（長さ・高さ・厚さ）だけを使います（元の解説は対角線の長さまで4つの特徴量を使用）。

## データ

Kaggle "Fish market"（Aung Pyae、CC BY 4.0）、整理版 fish.csv（パク・ヘソン、『独学する機械学習+深層学習』、Hanbit Media、2020）。重さ0の1行を除き158匹、7魚種：タイ 35、パーキア 11、スズキ 56、カワカマス 17、ローチ 19、ワカサギ 14、ホワイトフィッシュ 6。学習118 · 試験40（魚種の比率を維持）。

## パート（0番の漫画 + 10項目、せりふ40）

| # | パート | 場面 |
|---|---|---|
| 0 | 漫画で見る状況 | 博士の課題 → 答案を盗み見るアバボット → ショウジョウバエの封印 → 物差し3本が軸3本に |
| 1 | 導入：魚1匹、点1つ | **3D** 158匹の点雲、7魚種の色、結果を先に |
| 2 | 盤づくり：封印された答案 | **3D** 学習/答案の分離 → k の表 → 分割20回 |
| 3 | 正解率は階段、損失は坂 | w1 の断面：階段の正解率と交差エントロピー |
| 4 | 損失のお椀と勾配降下法 | **3D** お椀と転がるボール、的のたとえ |
| 5 | 学習率：何クリック回すか | **3D** 学習率 1 · 10 · 30 の経路 → 損失の曲線 → 分割20回 |
| 6 | バッチ・エポック | バッチ 1 · 16 · 118、2,000周の損失 |
| 7 | つまみを回し直す | C 0.01〜1000、比率変数、揺れの帯 |
| 8 | 先輩たちが大勢：アンサンブル | **3D** 答案40匹の判定・票の棒 → アンサンブルの棒 |
| 9 | 年表と結果 | **3D** 年表、層ごとの結果の表 |
| 10 | まとめと代償 | **3D** 4段階 |

## フォルダ

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

作り直す：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

絵：`images/cover.webp`、`images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp` を入れて `build_page.py` を再実行します。

## 出典

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa 他、"Scikit-learn: Machine Learning in Python"、*JMLR* 12、2011
- 絵：キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Yordamchi Haru uch o‘lchamli laboratoriyasi · EP.12 — Baliq do‘koni nolini topish

> O‘rganish tezligi, paket va epoxa hamda ansambl. 158 ta baliqni uzunlik · balandlik · qalinlik o‘qlariga joylaymiz, Doktor topshirig‘ini olamiz va **sinov qog‘ozini muhrlangan holda** optimallashtirishning to‘rt qatlamini (loyihalash · vazn · dastak · birlashtirish) ketma-ket ishga tushiramiz.

- Sahifa: `index.html` (GitHub Pages, bitta fayl)
- Asl sharh: [Fish Market tadqiqot xonasi «Mashinaviy o‘qitishning asosiy tushunchalari 2»](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — uning asosiy mazmuni Haruning uch o‘lchamli laboratoriya shaklida qayta yozildi, raqamlar yangidan hisoblandi.
- Ishtirokchilar: yordamchi Haru · Doktor (topshiriq · hakam) · Meva pashshasi tadqiqotchisi (shubha) · AbaBot (ishonch); o‘qlar egalari X1 · X2 · X3 (siluet)
- Savol: **sozlash bilan ball qancha ko‘tariladi va bu ballga ishonsa bo‘ladimi?**

## Til

Bu seriya koreyscha asl nusxasi va 6 ta chet tilidagi nusxada ko‘riladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro‘yxatidan yoki pastki o‘ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi kirganda brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha tildagi nusxaga o‘tiladi. Tarjima manzili bilan kirsangiz, o‘zi ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Tilli nusxa fayllari `nom.til_kodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar (20 ta boʻlinish oʻrtachasi, random_state 0~19)

| Asosiy raqamlar | Ekrandagi qiymat | Takrorlash kodidagi asl qiymat |
|---|---|---|
| Sinov qog‘ozi ko‘rib k tanlaganda shishish | **+4.9%p** | 82.0% va kross-validatsiya bilan tanlangan k 77.1% |
| Muntazamlashtirish dastagi C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (nisbat o‘zgaruvchisi +1.0%p) |
| Bitta daraxt → 100 daraxtli o‘rmon (bagging) | **+3.2%p** | 73.2% → 76.4% |

Boshqa qiymatlar: vakillik bo‘lish (42) da o‘rganish tezligi 10 85.0% bilan 1-o‘rin → yigirma marta o‘rtacha 77.6% (o‘rganish tezligi 1 da 81.6%) · vakillik bo‘lishda bitta daraxt 82.5% > o‘rmon 77.5% · stacking 84.8% < sozlangan logistik 86.2% · roach va bass yo‘qotish kosasi tubi 0.276 (to‘g‘ri javob 87.5%) · to‘liq paket 100 aylana yo‘qotishi 1.04

**Asl sharh bilan raqamlar nega farq qiladi**: 3D koordinataga moslash uchun model faqat uchta xususiyatni ishlatadi (uzunlik · balandlik · qalinlik); asl sharhda diagonal uzunlik ham qo‘shilgan, ya’ni to‘rtta xususiyat bor.

## Maʼlumot

Kaggle «Fish market» (Aung Pyae, CC BY 4.0), fish.csv soddalashtirilgan nusxasi (Park Haeseon, «Yakka o‘zi o‘rganamiz mashinaviy va chuqur o‘qitish+», Hanbit Media, 2020). Og‘irligi 0 bo‘lgan bitta qator olib tashlandi: 158 ta, 7 tur: dorada 35, parkiya 11, bass 56, shimoliy shuka 17, roach 19, muzqaymoq baliq 14, oq baliq 6. O‘quv 118 · sinov 40 (tur nisbati saqlangan).

## Qismlar (0-komiks + 10 qism, 40 replika)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komiksda vaziyat | Doktorning vazifasi → sinov qog‘ozini ko‘z ostidan ko‘rayotgan AbaBot → Meva pashshasining muhri → uchta o‘lchagich uch o‘qqa aylanadi |
| 1 | Kirish: bitta baliq, bitta nuqta | **3D** 158 ta nuqta bulutu, etti tur rangi, avval natija |
| 2 | Loyihalash: muhrlangan sinov qog‘ozi | **3D** oʻqitish/imtihon ajratish → k jadvali → 20 ta boʻlinish |
| 3 | Aniqlik — pog‘ona, yo‘qotish — nishab | w1 kesimi: pog‘ona to‘g‘ri javobi va cross-entropy |
| 4 | Yo‘qotish kosasi va gradiyent tushishi | **3D** kosa va dumalayotgan to‘p, nishon benzetmasi |
| 5 | O‘rganish tezligi: necha klik burash | **3D** oʻrganish tezligi 1 · 10 · 30 yoʻli → yoʻqotish egri chizigʻi → 20 ta boʻlinish |
| 6 | Paket · epoxa | Paket 1 · 16 · 118, 2 000 aylanishda yoʻqotish |
| 7 | Dastakni qayta burash | C 0.01–1000, nisbat o‘zgaruvchisi, tebranish zonasi |
| 8 | Bir nechta ustoz: ansambl | **3D** sinov 40 baliq hukmlari va jadval ustunlari → ansambl ustunlari |
| 9 | Xronologiya va natijalar | **3D** xronologiya, qatlamlar bo‘yicha natijalar jadvali |
| 10 | Xulosa va narx | **3D** to‘rt qatlam |

## Papka

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

Qayta yaratish: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Rasmlar: `images/cover.webp`, `images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp` joylang va `build_page.py` ni qayta ishga tushiring.

## Manba

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa va boshq., «Scikit-learn: Machine Learning in Python», *JMLR* 12, 2011
- Rasmlar: personaj to‘plami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# 3D-лаборатория ассистента Хару · EP.12 — Калибровка на рыбном рынке

> Скорость обучения · батч · эпохи и ансамбли. 158 рыб наносятся по осям длины · высоты · толщины; приняв задание Доктора и **запечатав тест**, по очереди проходим четыре слоя оптимизации (раскладка · веса · ручка · объединение).

- Страница: `index.html` (GitHub Pages, один файл)
- Исходный разбор: [Fish Market Lab «Ключевые понятия машинного обучения 2»](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — его основное содержание пересобрано в формате 3D-лаборатории Хару, числа пересчитаны.
- Ведущие: ассистент Хару · Доктор (задание · судья) · Исследователь-дрозофила (сомнение) · АбаБот (уверенность); хозяева осей X1 · X2 · X3 (силуэты)
- Вопрос: **насколько поднимается результат после настройки и можно ли ему верить?**

## Язык

Этот выпуск доступен на корейском оригинале и на шести переводах.

- Выбор: в меню вверху страницы — выпадающий список 🌐 Язык или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, страница переходит на соответствующую языковую версию. Если открыт адрес перевода, он остаётся как есть.
- Можно дописать в конце адреса `?lang=en` и т. п., чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые цифры (среднее по 20 разбиениям, random_state 0–19)

| Ключевые числа | Значение на экране | Исходное значение из кода воспроизведения |
|---|---|---|
| Подгонка при выборе k по тесту | **+4.9%p** | 82.0% против 77.1% при k, выбранном перекрёстной проверкой |
| Ручка регуляризации C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (переменная-отношение добавляет +1.0 п.п.) |
| Одно дерево → лес из 100 деревьев (бэггинг) | **+3.2%p** | 73.2% → 76.4% |

Прочие значения: на репрезентативном разбиении (42) скорость обучения 10 даёт 85.0% и лучший результат → среднее по двадцати 77.6% (скорость 1 — 81.6%) · репрезентативное разбиение: одно дерево 82.5% > лес 77.5% · стекинг 84.8% < настроенная логистическая 86.2% · дно чаши плотва против окуня: потери 0.276 (доля верных 87.5%) · потери полного батча за 100 кругов 1.04

**Почему числа отличаются от исходного разбора**: чтобы уместиться в 3D-координаты, модель использует только три признака (длина · высота · толщина); в исходном разборе — четыре, включая диагональ.

## данные

Kaggle «Fish market» (Aung Pyae, CC BY 4.0), очищенный fish.csv (Пак Хэсон, «Изучаем машинное и глубокое обучение самостоятельно+», Hanbit Media, 2020). Удалена одна строка с весом 0; осталось 158 рыб, 7 видов: лещ-дорада 35, пархия 11, окунь 56, щука 17, плотва 19, корюшка 14, белорыбица 6. Обучение 118 · тест 40 (сохранена доля видов).

## Части (комикс 0 + 10 частей, 40 реплик)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Задание Доктора → АбаБот подглядывает в тест → Дрозофила запечатывает → три линейки становятся тремя осями |
| 1 | Вступление: одна рыба, одна точка | **3D** облако 158 точек, цвета семи видов, сначала результат |
| 2 | Раскладка: запечатанный тест | **3D** разделение на обучение/тест → таблица k → 20 разбиений |
| 3 | Точность — ступенька, потери — склон | Срез по w1: ступенчатая точность и кросс-энтропия |
| 4 | Чаша потерь и градиентный спуск | **3D** чаша и катящийся шарик, аналогия с мишенью |
| 5 | Скорость обучения: на сколько щелчков крутить | **3D** траектории при скорости обучения 1 · 10 · 30 → кривые потерь → 20 разбиений |
| 6 | Батч · эпохи | Пакеты 1 · 16 · 118, потери за 2 000 проходов |
| 7 | Ещё раз покрутим ручку | C 0.01–1000, переменная-отношение, полоса разброса |
| 8 | Много наставников: ансамбль | **3D** предсказания 40 рыб в тесте, столбцы голосов → столбцы ансамбля |
| 9 | Хронология и результаты | **3D** хронология, таблица результатов по слоям |
| 10 | Итоги и цена | **3D** четыре слоя |

## Папка

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

Пересборка: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Рисунки: положите `images/cover.webp`, `images/comic/c1_task.webp`, `c2_peek.webp`, `c3_seal.webp`, `c4_axes.webp` и снова запустите `build_page.py`.

## Источник

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa et al., «Scikit-learn: Machine Learning in Python», *JMLR* 12, 2011
- Рисунки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm 3 chiều của trợ lý Haru · Tập 12 — Hiệu chỉnh quầy cá

> Tốc độ học · batch · epoch và tổ hợp. Chấm 158 con cá lên ba trục chiều dài · chiều cao · độ dày, nhận nhiệm vụ từ tiến sĩ, **niêm phong bài kiểm tra** rồi quay lần lượt bốn lớp (thiết kế khung · trọng số · núm điều chỉnh · kết hợp).

- Trang: `index.html` (GitHub Pages, một tệp)
- Giải thích gốc: [Phòng nghiên cứu Fish Market «Khái niệm cốt lõi học máy 2»](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — dựng lại nội dung chính theo hình thức phòng thí nghiệm 3 chiều của Haru và tính lại số liệu.
- Nhân vật: trợ lý Haru · tiến sĩ (nhiệm vụ · trọng tài) · Ruồi giấm (hoài nghi) · AbaBot (tự tin), chủ các trục X1 · X2 · X3 (bóng đen)
- Câu hỏi: **Tinh chỉnh làm điểm tăng bao nhiêu, và điểm đó có đáng tin không?**

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và sáu bản tiếng nước ngoài.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được ghi nhớ trên trình duyệt.
- Tự chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu mở bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Các con số chính (trung bình 20 lần chia, random_state 0~19)

| Con số chính | Giá trị trên màn hình | Giá trị gốc từ mã tái lập |
|---|---|---|
| Phồng khi chọn k bằng cách nhìn bài kiểm tra | **+4.9%p** | 82.0% so với 77.1% khi chọn k bằng kiểm định chéo |
| Núm điều chỉnh C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (biến tỉ lệ +1.0 điểm phần trăm) |
| Một cây → rừng 100 cây (bagging) | **+3.2%p** | 73.2% → 76.4% |

Giá trị khác: trên phân chia đại diện (42), tốc độ học 10 đạt 85.0% nhất → trung bình hai mươi lần 77.6% (tốc độ học 1 là 81.6%) · phân chia đại diện một cây 82.5% > rừng 77.5% · stacking 84.8% < logistic đã tinh chỉnh 86.2% · cá rô vs cá vược đáy bát mất mát 0.276 (tỉ lệ đúng 87.5%) · batch toàn bộ 100 vòng mất mát 1.04

**Vì sao số khác bản gốc**: để khớp tọa độ 3D, mô hình chỉ dùng ba đặc trưng (chiều dài · chiều cao · độ dày) (bản gốc dùng bốn, gồm cả chiều dài đường chéo).

## Dữ liệu

Kaggle "Fish market" (Aung Pyae, CC BY 4.0), bản tóm tắt fish.csv (Park Haeseon, 『Tự học machine learning + deep learning』, Hanbit Media, 2020). Bỏ một dòng có khối lượng 0, còn 158 con, bảy loài: cá tráp biển 35, Parkia 11, cá vược 56, cá chó sông 17, cá rô 19, cá bạc 14, cá trắng 6. Học 118 · thi 40 (giữ tỉ lệ loài).

## Các phần (truyện tranh 0 + 10 phần, 40 lời thoại)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống qua truyện tranh | Nhiệm vụ của tiến sĩ → AbaBot liếc bài kiểm tra → Ruồi giấm niêm phong → ba thước thành ba trục |
| 1 | Mở đầu: một con cá, một chấm | **3D** đám mây 158 chấm, màu bảy loài, kết quả trước |
| 2 | Thiết kế khung: bài kiểm tra niêm phong | **3D** Tách tập học/kiểm tra → bảng k → 20 lần chia |
| 3 | Độ chính xác là bậc thang, mất mát là dốc | Mặt cắt w1: bậc thang tỉ lệ đúng và cross-entropy |
| 4 | Bát mất mát và hạ gradient | **3D** bát và quả bóng lăn, ví dụ bia ngắm |
| 5 | Tốc độ học: vặn mấy nấc | **3D** Đường đi với tốc độ học 1 · 10 · 30 → đường cong mất mát → 20 lần chia |
| 6 | Batch · epoch | Batch 1 · 16 · 118, mất mát sau 2.000 vòng |
| 7 | Vặn núm lại | C 0.01~1000, biến tỉ lệ, dải dao động |
| 8 | Nhiều thầy hướng dẫn: tổ hợp | **3D** phán đoán và bảng phiếu của 40 con bài kiểm tra → thanh tổ hợp |
| 9 | Dòng thời gian và kết quả | **3D** dòng thời gian, bảng kết quả theo lớp |
| 10 | Tổng kết và cái giá | **3D** bốn lớp |

## Thư mục

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

Tạo lại: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Hình: đặt `images/cover.webp`, `images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp` rồi chạy lại `build_page.py`.

## Nguồn

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa và cộng sự, "Scikit-learn: Machine Learning in Python", *JMLR* 12, 2011
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Assistant Haru's 3D Lab · EP.12 — Fish Market Zero-Point Calibration

> Learning rate, batch, epochs, and ensembles. Plot 158 fish on length, height, and width axes, take the Doctor's assignment, and turn the four layers of calibration (setup, weights, knobs, combining) in turn **with the test set sealed**.

- Page: `index.html` (GitHub Pages, one file)
- Original explainer: [Fish Market Lab, "Core Machine Learning Concepts 2"](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — its main content rebuilt in Haru's 3D lab format, with numbers recalculated.
- Cast: Assistant Haru · the Doctor (assignments and judge) · the Fruit Fly Researcher (skeptic) · AbaBot (confident); the axis owners X1 · X2 · X3 (silhouettes)
- Question: **How much does tuning raise the score, and can that score be trusted?**

## Language

This series is available in Korean (original) and six translations.

- To choose: use the 🌐 language selector in the top menu, or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on your first visit to the Korean page, if your browser language is supported, it switches to that language version. Opening a translated URL keeps it as is.
- Add `?lang=en` (or another code) to the end of the URL to open that language directly.
- Language files are named `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers (20-split average, random_state 0–19)

| Key numbers | Value on screen | Original value from reproduction code |
|---|---|---|
| Inflation when choosing k on the test set | **+4.9%p** | 82.0% vs 77.1% for k chosen by cross-validation |
| Regularization knob C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (ratio feature adds +1.0 point) |
| Single tree → 100-tree forest (bagging) | **+3.2%p** | 73.2% → 76.4% |

Other values: on the representative split (42), a learning rate of 10 wins at 85.0% → twenty-split average 77.6% (a learning rate of 1 gets 81.6%) · on the representative split a single tree 82.5% > forest 77.5% · stacking 84.8% < tuned logistic regression 86.2% · roach vs. perch loss bowl bottom 0.276 (accuracy 87.5%) · full-batch loss after 100 epochs 1.04

**Why the numbers differ from the original explainer**: to fit the 3D coordinates, the model uses only three features (length, height, width). The original explainer used four, adding the diagonal length.

## Data

Kaggle "Fish market" (Aung Pyae, CC BY 4.0), cleaned fish.csv (Park Haesun, 『Hands-On Machine Learning+Deep Learning』, Hanbit Media, 2020). Removing one row with weight 0 leaves 158 fish in 7 species: Bream 35, Parkia 11, Perch 56, Pike 17, Roach 19, Smelt 14, Whitefish 6. Training 118 · test 40 (species ratios preserved).

## Parts (comic 0 + 10 parts, 40 lines)

| # | Part | Scene |
|---|---|---|
| 0 | The situation in comics | The Doctor's assignment → AbaBot peeks at the test set → the Fruit Fly seals it → three rulers become three axes |
| 1 | Intro: one fish, one dot | **3D** 158-fish point cloud, seven species colors, results first |
| 2 | Setting up the board: a sealed test set | **3D** training/test split → k table → 20 splits |
| 3 | Accuracy is steps, loss is a slope | w1 cross-section: step-shaped accuracy vs cross-entropy |
| 4 | The loss bowl and gradient descent | **3D** bowl and rolling ball, bullseye analogy |
| 5 | Learning rate: how many clicks to turn | **3D** learning rates 1, 10, 30 paths → loss curves → 20 splits |
| 6 | Batch and epochs | Batch 1 · 16 · 118, loss over 2,000 rounds |
| 7 | Turning the knob again | C 0.01–1000, ratio feature, wobble band |
| 8 | Many mentors: an ensemble | **3D** 40 test fish verdicts and vote bars → ensemble bars |
| 9 | Timeline and results | **3D** timeline, results table by layer |
| 10 | Summary and the cost | **3D** four layers |

## Folder

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

To rebuild: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Images: place `images/cover.webp`, `images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp`, then re-run `build_page.py`.

## Sources

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa et al., "Scikit-learn: Machine Learning in Python", *JMLR* 12, 2011
- Artwork: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Assistant Haru's 3D Lab · EP.12 — Fish Market Zero-Point Calibration

> Learning rate, batch, epochs, and ensembles. Plot 158 fish on length, height, and width axes, take the Doctor's assignment, and turn the four layers of calibration (setup, weights, knobs, combining) in turn **with the test set sealed**.

- Page: `index.html` (GitHub Pages, one file)
- Original explainer: [Fish Market Lab, "Core Machine Learning Concepts 2"](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — its main content rebuilt in Haru's 3D lab format, with numbers recalculated.
- Cast: Assistant Haru · the Doctor (assignments and judge) · the Fruit Fly Researcher (skeptic) · AbaBot (confident); the axis owners X1 · X2 · X3 (silhouettes)
- Question: **How much does tuning raise the score, and can that score be trusted?**

## Language

This series is available in Korean (original) and six translations.

- To choose: use the 🌐 language selector in the top menu, or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on your first visit to the Korean page, if your browser language is supported, it switches to that language version. Opening a translated URL keeps it as is.
- Add `?lang=en` (or another code) to the end of the URL to open that language directly.
- Language files are named `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers (20-split average, random_state 0–19)

| Key numbers | Value on screen | Original value from reproduction code |
|---|---|---|
| Inflation when choosing k on the test set | **+4.9%p** | 82.0% vs 77.1% for k chosen by cross-validation |
| Regularization knob C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (ratio feature adds +1.0 point) |
| Single tree → 100-tree forest (bagging) | **+3.2%p** | 73.2% → 76.4% |

Other values: on the representative split (42), a learning rate of 10 wins at 85.0% → twenty-split average 77.6% (a learning rate of 1 gets 81.6%) · on the representative split a single tree 82.5% > forest 77.5% · stacking 84.8% < tuned logistic regression 86.2% · roach vs. perch loss bowl bottom 0.276 (accuracy 87.5%) · full-batch loss after 100 epochs 1.04

**Why the numbers differ from the original explainer**: to fit the 3D coordinates, the model uses only three features (length, height, width). The original explainer used four, adding the diagonal length.

## Data

Kaggle "Fish market" (Aung Pyae, CC BY 4.0), cleaned fish.csv (Park Haesun, 『Hands-On Machine Learning+Deep Learning』, Hanbit Media, 2020). Removing one row with weight 0 leaves 158 fish in 7 species: Bream 35, Parkia 11, Perch 56, Pike 17, Roach 19, Smelt 14, Whitefish 6. Training 118 · test 40 (species ratios preserved).

## Parts (comic 0 + 10 parts, 40 lines)

| # | Part | Scene |
|---|---|---|
| 0 | The situation in comics | The Doctor's assignment → AbaBot peeks at the test set → the Fruit Fly seals it → three rulers become three axes |
| 1 | Intro: one fish, one dot | **3D** 158-fish point cloud, seven species colors, results first |
| 2 | Setting up the board: a sealed test set | **3D** training/test split → k table → 20 splits |
| 3 | Accuracy is steps, loss is a slope | w1 cross-section: step-shaped accuracy vs cross-entropy |
| 4 | The loss bowl and gradient descent | **3D** bowl and rolling ball, bullseye analogy |
| 5 | Learning rate: how many clicks to turn | **3D** learning rates 1, 10, 30 paths → loss curves → 20 splits |
| 6 | Batch and epochs | Batch 1 · 16 · 118, loss over 2,000 rounds |
| 7 | Turning the knob again | C 0.01–1000, ratio feature, wobble band |
| 8 | Many mentors: an ensemble | **3D** 40 test fish verdicts and vote bars → ensemble bars |
| 9 | Timeline and results | **3D** timeline, results table by layer |
| 10 | Summary and the cost | **3D** four layers |

## Folder

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

To rebuild: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Images: place `images/cover.webp`, `images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp`, then re-run `build_page.py`.

## Sources

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa et al., "Scikit-learn: Machine Learning in Python", *JMLR* 12, 2011
- Artwork: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 助手哈鲁的三维实验室 · EP.12 — 鱼市场校准

> 学习率·批次·轮次与集成。把158条鱼按长 · 高 · 厚三轴标出，接受博士的任务，**密封试卷**，依次转动优化的四层（设计图纸 · 权重 · 旋钮 · 组合）。

- 页面：`index.html`（GitHub Pages，单文件）
- 原版解说：[Fish Market 实验室「机器学习核心概念 2」](https://adminmrobo.github.io/fish_market_learning_epoch_etc/)——以哈鲁的三维实验室形式重新构建其主要内容，并重新计算了数字。
- 角色：助手哈鲁 · 博士（任务与裁判）· 果蝇研究员（怀疑）· 算盘宝（确信）；坐标轴主人 X1 · X2 · X3（剪影）
- 问题：**调参能让分数提高多少？这个分数值得信赖吗？**

## 语言

本系列有韩语原版和6个外语版本。

- 选择方法：在页面顶部菜单的🌐语言选择框或右下角的🌐横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次访问韩语页面时，如果浏览器语言是受支持的语言，会跳转到该语言版本。通过翻译版地址进入时则直接打开。
- 在地址末尾加上`?lang=en`这样的参数，即可直接以该语言打开。
- 语言版文件名的格式为`名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字（分割20次平均，random_state 0~19）

| 核心数字 | 页面值 | 复现代码原值 |
|---|---|---|
| 看试卷选k时的虚高 | **+4.9%p** | 82.0% vs 交叉验证选的k 77.1% |
| 正则化旋钮C（1 → 1000） | **+5.6%p** | 80.6% → 86.2%（比例变量为+1.0个百分点） |
| 单棵树 → 100棵树森林（Bagging） | **+3.2%p** | 73.2% → 76.4% |

其他数值：代表分割(42)中学习率10以85.0%居第一 → 二十次平均77.6%（学习率1为81.6%）· 代表分割中单棵树82.5% > 森林77.5% · 堆叠84.8% < 调参逻辑回归86.2% · 拟鲤 vs 鲈鱼损失碗底0.276（准确率87.5%）· 全批次100轮损失1.04

**与原版解说数字不同的原因**：为了对应三维坐标，模型只使用三个特征（长 · 高 · 厚）（原版解说使用包括对角线长度在内的四个特征）。

## 数据

Kaggle "Fish market"（Aung Pyae，CC BY 4.0），整理版 fish.csv（Park Haeseon，《一个人学习机器学习+深度学习》，Hanbit Media，2020）。去掉一行重量为0的数据后为158条，7个品种：鲷鱼35、Parkia鱼11、鲈鱼56、梭子鱼17、拟鲤19、银鱼14、白鱼6。学习118 · 试卷40（保持品种比例）。

## 段落（第0段漫画 + 10段，台词40句）

| # | 段落 | 场景 |
|---|---|---|
| 0 | 漫画看情况 | 博士的任务 → 偷看试卷的算盘宝 → 果蝇的密封 → 三把尺变成三根轴 |
| 1 | 开场：一条鱼，一个点 | **3D** 158条鱼的点云，七种品种颜色，先给结果 |
| 2 | 图纸设计：密封的试卷 | **3D** 学习/试卷分离 → k表 → 分割20次 |
| 3 | 准确率是台阶，损失是斜坡 | w1截面：台阶式准确率与交叉熵 |
| 4 | 损失碗与梯度下降 | **3D** 碗与滚动的球，靶子比喻 |
| 5 | 学习率：拧几格？ | **3D** 学习率1 · 10 · 30路径 → 损失曲线 → 分割20次 |
| 6 | 批次 · 轮次 | 批次1 · 16 · 118，2,000轮损失 |
| 7 | 再次转动旋钮 | C 0.01~1000，比例变量，波动带 |
| 8 | 多位指导老师：集成 | **3D** 试卷40条的投票与表柱 → 集成柱状图 |
| 9 | 年表与结果 | **3D** 年表，各层结果表 |
| 10 | 总结与代价 | **3D** 四层 |

## 文件夹

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

重新生成：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

图片：放入`images/cover.webp`、`images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp`后重新运行`build_page.py`。

## 出处

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa 等，"Scikit-learn: Machine Learning in Python"，*JMLR* 12, 2011
- 图片：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# 助手ハルの3次元実験室 · EP.12 — 魚市場の照準合わせ

> 学習率・バッチ・エポックとアンサンブル。魚158匹を長さ・高さ・厚さの3軸に打ち、博士の課題を受けて**答案を封印したまま**、最適化の4段階（盤づくり・重み・つまみ・結合）を順に回します。

- ページ：`index.html`（GitHub Pages、1ファイル）
- 元の解説：[Fish Market研究室「機械学習の核心概念2」](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — その主要な内容をハルの3次元実験室の形式で組み直し、数字を新たに計算しました。
- 進行：助手ハル · 博士（課題・審判）· ショウジョウバエ研究員（疑い）· アバボット（確信）、軸の持ち主 X1 · X2 · X3（シルエット）
- 問い：**チューニングで点数はどれだけ上がり、その点数は信頼できるのか？**

## 言語

このシリーズは韓国語の原本と、外国語版6つで見られます。

- 選び方：画面最上部のメニューの 🌐 言語選択ボックスか、右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替：韓国語のページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版へ移ります。翻訳版のアドレスから入ればそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐに開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主な数字（分割20回の平均、random_state 0〜19）

| 主な数字 | 画面の値 | 再現コードの元の値 |
|---|---|---|
| 答案を見て k を選んだときのふくらみ | **+4.9%p** | 82.0% vs 交差検証で選んだ k 77.1% |
| 規制のつまみ C（1 → 1000） | **+5.6%p** | 80.6% → 86.2%（比率変数は +1.0%p） |
| 木1本 → 森100本（バギング） | **+3.2%p** | 73.2% → 76.4% |

Other values: on the representative split (42), a learning rate of 10 wins at 85.0% → twenty-split average 77.6% (a learning rate of 1 gets 81.6%) · on the representative split a single tree 82.5% > forest 77.5% · stacking 84.8% < tuned logistic regression 86.2% · roach vs. perch loss bowl bottom 0.276 (accuracy 87.5%) · full-batch loss after 100 epochs 1.04

**元の解説と数字が違う理由**：3D座標に合わせるため、モデルは3つの特徴量（長さ・高さ・厚さ）だけを使います（元の解説は対角線の長さまで4つの特徴量を使用）。

## データ

Kaggle "Fish market"（Aung Pyae、CC BY 4.0）、整理版 fish.csv（パク・ヘソン、『独学する機械学習+深層学習』、Hanbit Media、2020）。重さ0の1行を除き158匹、7魚種：タイ 35、パーキア 11、スズキ 56、カワカマス 17、ローチ 19、ワカサギ 14、ホワイトフィッシュ 6。学習118 · 試験40（魚種の比率を維持）。

## パート（0番の漫画 + 10項目、せりふ40）

| # | パート | 場面 |
|---|---|---|
| 0 | 漫画で見る状況 | 博士の課題 → 答案を盗み見るアバボット → ショウジョウバエの封印 → 物差し3本が軸3本に |
| 1 | 導入：魚1匹、点1つ | **3D** 158匹の点雲、7魚種の色、結果を先に |
| 2 | 盤づくり：封印された答案 | **3D** 学習/答案の分離 → k の表 → 分割20回 |
| 3 | 正解率は階段、損失は坂 | w1 の断面：階段の正解率と交差エントロピー |
| 4 | 損失のお椀と勾配降下法 | **3D** お椀と転がるボール、的のたとえ |
| 5 | 学習率：何クリック回すか | **3D** 学習率 1 · 10 · 30 の経路 → 損失の曲線 → 分割20回 |
| 6 | バッチ・エポック | バッチ 1 · 16 · 118、2,000周の損失 |
| 7 | つまみを回し直す | C 0.01〜1000、比率変数、揺れの帯 |
| 8 | 先輩たちが大勢：アンサンブル | **3D** 答案40匹の判定・票の棒 → アンサンブルの棒 |
| 9 | 年表と結果 | **3D** 年表、層ごとの結果の表 |
| 10 | まとめと代償 | **3D** 4段階 |

## フォルダ

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

作り直す：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

絵：`images/cover.webp`、`images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp` を入れて `build_page.py` を再実行します。

## 出典

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa 他、"Scikit-learn: Machine Learning in Python"、*JMLR* 12、2011
- 絵：キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Yordamchi Haru uch o‘lchamli laboratoriyasi · EP.12 — Baliq do‘koni nolini topish

> O‘rganish tezligi, paket va epoxa hamda ansambl. 158 ta baliqni uzunlik · balandlik · qalinlik o‘qlariga joylaymiz, Doktor topshirig‘ini olamiz va **sinov qog‘ozini muhrlangan holda** optimallashtirishning to‘rt qatlamini (loyihalash · vazn · dastak · birlashtirish) ketma-ket ishga tushiramiz.

- Sahifa: `index.html` (GitHub Pages, bitta fayl)
- Asl sharh: [Fish Market tadqiqot xonasi «Mashinaviy o‘qitishning asosiy tushunchalari 2»](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — uning asosiy mazmuni Haruning uch o‘lchamli laboratoriya shaklida qayta yozildi, raqamlar yangidan hisoblandi.
- Ishtirokchilar: yordamchi Haru · Doktor (topshiriq · hakam) · Meva pashshasi tadqiqotchisi (shubha) · AbaBot (ishonch); o‘qlar egalari X1 · X2 · X3 (siluet)
- Savol: **sozlash bilan ball qancha ko‘tariladi va bu ballga ishonsa bo‘ladimi?**

## Til

Bu seriya koreyscha asl nusxasi va 6 ta chet tilidagi nusxada ko‘riladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro‘yxatidan yoki pastki o‘ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi kirganda brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha tildagi nusxaga o‘tiladi. Tarjima manzili bilan kirsangiz, o‘zi ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Tilli nusxa fayllari `nom.til_kodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar (20 ta boʻlinish oʻrtachasi, random_state 0~19)

| Asosiy raqamlar | Ekrandagi qiymat | Takrorlash kodidagi asl qiymat |
|---|---|---|
| Sinov qog‘ozi ko‘rib k tanlaganda shishish | **+4.9%p** | 82.0% va kross-validatsiya bilan tanlangan k 77.1% |
| Muntazamlashtirish dastagi C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (nisbat o‘zgaruvchisi +1.0%p) |
| Bitta daraxt → 100 daraxtli o‘rmon (bagging) | **+3.2%p** | 73.2% → 76.4% |

Boshqa qiymatlar: vakillik bo‘lish (42) da o‘rganish tezligi 10 85.0% bilan 1-o‘rin → yigirma marta o‘rtacha 77.6% (o‘rganish tezligi 1 da 81.6%) · vakillik bo‘lishda bitta daraxt 82.5% > o‘rmon 77.5% · stacking 84.8% < sozlangan logistik 86.2% · roach va bass yo‘qotish kosasi tubi 0.276 (to‘g‘ri javob 87.5%) · to‘liq paket 100 aylana yo‘qotishi 1.04

**Asl sharh bilan raqamlar nega farq qiladi**: 3D koordinataga moslash uchun model faqat uchta xususiyatni ishlatadi (uzunlik · balandlik · qalinlik); asl sharhda diagonal uzunlik ham qo‘shilgan, ya’ni to‘rtta xususiyat bor.

## Maʼlumot

Kaggle «Fish market» (Aung Pyae, CC BY 4.0), fish.csv soddalashtirilgan nusxasi (Park Haeseon, «Yakka o‘zi o‘rganamiz mashinaviy va chuqur o‘qitish+», Hanbit Media, 2020). Og‘irligi 0 bo‘lgan bitta qator olib tashlandi: 158 ta, 7 tur: dorada 35, parkiya 11, bass 56, shimoliy shuka 17, roach 19, muzqaymoq baliq 14, oq baliq 6. O‘quv 118 · sinov 40 (tur nisbati saqlangan).

## Qismlar (0-komiks + 10 qism, 40 replika)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komiksda vaziyat | Doktorning vazifasi → sinov qog‘ozini ko‘z ostidan ko‘rayotgan AbaBot → Meva pashshasining muhri → uchta o‘lchagich uch o‘qqa aylanadi |
| 1 | Kirish: bitta baliq, bitta nuqta | **3D** 158 ta nuqta bulutu, etti tur rangi, avval natija |
| 2 | Loyihalash: muhrlangan sinov qog‘ozi | **3D** oʻqitish/imtihon ajratish → k jadvali → 20 ta boʻlinish |
| 3 | Aniqlik — pog‘ona, yo‘qotish — nishab | w1 kesimi: pog‘ona to‘g‘ri javobi va cross-entropy |
| 4 | Yo‘qotish kosasi va gradiyent tushishi | **3D** kosa va dumalayotgan to‘p, nishon benzetmasi |
| 5 | O‘rganish tezligi: necha klik burash | **3D** oʻrganish tezligi 1 · 10 · 30 yoʻli → yoʻqotish egri chizigʻi → 20 ta boʻlinish |
| 6 | Paket · epoxa | Paket 1 · 16 · 118, 2 000 aylanishda yoʻqotish |
| 7 | Dastakni qayta burash | C 0.01–1000, nisbat o‘zgaruvchisi, tebranish zonasi |
| 8 | Bir nechta ustoz: ansambl | **3D** sinov 40 baliq hukmlari va jadval ustunlari → ansambl ustunlari |
| 9 | Xronologiya va natijalar | **3D** xronologiya, qatlamlar bo‘yicha natijalar jadvali |
| 10 | Xulosa va narx | **3D** to‘rt qatlam |

## Papka

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

Qayta yaratish: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Rasmlar: `images/cover.webp`, `images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp` joylang va `build_page.py` ni qayta ishga tushiring.

## Manba

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa va boshq., «Scikit-learn: Machine Learning in Python», *JMLR* 12, 2011
- Rasmlar: personaj to‘plami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# 3D-лаборатория ассистента Хару · EP.12 — Калибровка на рыбном рынке

> Скорость обучения · батч · эпохи и ансамбли. 158 рыб наносятся по осям длины · высоты · толщины; приняв задание Доктора и **запечатав тест**, по очереди проходим четыре слоя оптимизации (раскладка · веса · ручка · объединение).

- Страница: `index.html` (GitHub Pages, один файл)
- Исходный разбор: [Fish Market Lab «Ключевые понятия машинного обучения 2»](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — его основное содержание пересобрано в формате 3D-лаборатории Хару, числа пересчитаны.
- Ведущие: ассистент Хару · Доктор (задание · судья) · Исследователь-дрозофила (сомнение) · АбаБот (уверенность); хозяева осей X1 · X2 · X3 (силуэты)
- Вопрос: **насколько поднимается результат после настройки и можно ли ему верить?**

## Язык

Этот выпуск доступен на корейском оригинале и на шести переводах.

- Выбор: в меню вверху страницы — выпадающий список 🌐 Язык или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, страница переходит на соответствующую языковую версию. Если открыт адрес перевода, он остаётся как есть.
- Можно дописать в конце адреса `?lang=en` и т. п., чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые цифры (среднее по 20 разбиениям, random_state 0–19)

| Ключевые числа | Значение на экране | Исходное значение из кода воспроизведения |
|---|---|---|
| Подгонка при выборе k по тесту | **+4.9%p** | 82.0% против 77.1% при k, выбранном перекрёстной проверкой |
| Ручка регуляризации C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (переменная-отношение добавляет +1.0 п.п.) |
| Одно дерево → лес из 100 деревьев (бэггинг) | **+3.2%p** | 73.2% → 76.4% |

Прочие значения: на репрезентативном разбиении (42) скорость обучения 10 даёт 85.0% и лучший результат → среднее по двадцати 77.6% (скорость 1 — 81.6%) · репрезентативное разбиение: одно дерево 82.5% > лес 77.5% · стекинг 84.8% < настроенная логистическая 86.2% · дно чаши плотва против окуня: потери 0.276 (доля верных 87.5%) · потери полного батча за 100 кругов 1.04

**Почему числа отличаются от исходного разбора**: чтобы уместиться в 3D-координаты, модель использует только три признака (длина · высота · толщина); в исходном разборе — четыре, включая диагональ.

## данные

Kaggle «Fish market» (Aung Pyae, CC BY 4.0), очищенный fish.csv (Пак Хэсон, «Изучаем машинное и глубокое обучение самостоятельно+», Hanbit Media, 2020). Удалена одна строка с весом 0; осталось 158 рыб, 7 видов: лещ-дорада 35, пархия 11, окунь 56, щука 17, плотва 19, корюшка 14, белорыбица 6. Обучение 118 · тест 40 (сохранена доля видов).

## Части (комикс 0 + 10 частей, 40 реплик)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Задание Доктора → АбаБот подглядывает в тест → Дрозофила запечатывает → три линейки становятся тремя осями |
| 1 | Вступление: одна рыба, одна точка | **3D** облако 158 точек, цвета семи видов, сначала результат |
| 2 | Раскладка: запечатанный тест | **3D** разделение на обучение/тест → таблица k → 20 разбиений |
| 3 | Точность — ступенька, потери — склон | Срез по w1: ступенчатая точность и кросс-энтропия |
| 4 | Чаша потерь и градиентный спуск | **3D** чаша и катящийся шарик, аналогия с мишенью |
| 5 | Скорость обучения: на сколько щелчков крутить | **3D** траектории при скорости обучения 1 · 10 · 30 → кривые потерь → 20 разбиений |
| 6 | Батч · эпохи | Пакеты 1 · 16 · 118, потери за 2 000 проходов |
| 7 | Ещё раз покрутим ручку | C 0.01–1000, переменная-отношение, полоса разброса |
| 8 | Много наставников: ансамбль | **3D** предсказания 40 рыб в тесте, столбцы голосов → столбцы ансамбля |
| 9 | Хронология и результаты | **3D** хронология, таблица результатов по слоям |
| 10 | Итоги и цена | **3D** четыре слоя |

## Папка

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

Пересборка: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Рисунки: положите `images/cover.webp`, `images/comic/c1_task.webp`, `c2_peek.webp`, `c3_seal.webp`, `c4_axes.webp` и снова запустите `build_page.py`.

## Источник

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa et al., «Scikit-learn: Machine Learning in Python», *JMLR* 12, 2011
- Рисунки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm 3 chiều của trợ lý Haru · Tập 12 — Hiệu chỉnh quầy cá

> Tốc độ học · batch · epoch và tổ hợp. Chấm 158 con cá lên ba trục chiều dài · chiều cao · độ dày, nhận nhiệm vụ từ tiến sĩ, **niêm phong bài kiểm tra** rồi quay lần lượt bốn lớp (thiết kế khung · trọng số · núm điều chỉnh · kết hợp).

- Trang: `index.html` (GitHub Pages, một tệp)
- Giải thích gốc: [Phòng nghiên cứu Fish Market «Khái niệm cốt lõi học máy 2»](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — dựng lại nội dung chính theo hình thức phòng thí nghiệm 3 chiều của Haru và tính lại số liệu.
- Nhân vật: trợ lý Haru · tiến sĩ (nhiệm vụ · trọng tài) · Ruồi giấm (hoài nghi) · AbaBot (tự tin), chủ các trục X1 · X2 · X3 (bóng đen)
- Câu hỏi: **Tinh chỉnh làm điểm tăng bao nhiêu, và điểm đó có đáng tin không?**

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và sáu bản tiếng nước ngoài.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được ghi nhớ trên trình duyệt.
- Tự chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu mở bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Các con số chính (trung bình 20 lần chia, random_state 0~19)

| Con số chính | Giá trị trên màn hình | Giá trị gốc từ mã tái lập |
|---|---|---|
| Phồng khi chọn k bằng cách nhìn bài kiểm tra | **+4.9%p** | 82.0% so với 77.1% khi chọn k bằng kiểm định chéo |
| Núm điều chỉnh C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (biến tỉ lệ +1.0 điểm phần trăm) |
| Một cây → rừng 100 cây (bagging) | **+3.2%p** | 73.2% → 76.4% |

Giá trị khác: trên phân chia đại diện (42), tốc độ học 10 đạt 85.0% nhất → trung bình hai mươi lần 77.6% (tốc độ học 1 là 81.6%) · phân chia đại diện một cây 82.5% > rừng 77.5% · stacking 84.8% < logistic đã tinh chỉnh 86.2% · cá rô vs cá vược đáy bát mất mát 0.276 (tỉ lệ đúng 87.5%) · batch toàn bộ 100 vòng mất mát 1.04

**Vì sao số khác bản gốc**: để khớp tọa độ 3D, mô hình chỉ dùng ba đặc trưng (chiều dài · chiều cao · độ dày) (bản gốc dùng bốn, gồm cả chiều dài đường chéo).

## Dữ liệu

Kaggle "Fish market" (Aung Pyae, CC BY 4.0), bản tóm tắt fish.csv (Park Haeseon, 『Tự học machine learning + deep learning』, Hanbit Media, 2020). Bỏ một dòng có khối lượng 0, còn 158 con, bảy loài: cá tráp biển 35, Parkia 11, cá vược 56, cá chó sông 17, cá rô 19, cá bạc 14, cá trắng 6. Học 118 · thi 40 (giữ tỉ lệ loài).

## Các phần (truyện tranh 0 + 10 phần, 40 lời thoại)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống qua truyện tranh | Nhiệm vụ của tiến sĩ → AbaBot liếc bài kiểm tra → Ruồi giấm niêm phong → ba thước thành ba trục |
| 1 | Mở đầu: một con cá, một chấm | **3D** đám mây 158 chấm, màu bảy loài, kết quả trước |
| 2 | Thiết kế khung: bài kiểm tra niêm phong | **3D** Tách tập học/kiểm tra → bảng k → 20 lần chia |
| 3 | Độ chính xác là bậc thang, mất mát là dốc | Mặt cắt w1: bậc thang tỉ lệ đúng và cross-entropy |
| 4 | Bát mất mát và hạ gradient | **3D** bát và quả bóng lăn, ví dụ bia ngắm |
| 5 | Tốc độ học: vặn mấy nấc | **3D** Đường đi với tốc độ học 1 · 10 · 30 → đường cong mất mát → 20 lần chia |
| 6 | Batch · epoch | Batch 1 · 16 · 118, mất mát sau 2.000 vòng |
| 7 | Vặn núm lại | C 0.01~1000, biến tỉ lệ, dải dao động |
| 8 | Nhiều thầy hướng dẫn: tổ hợp | **3D** phán đoán và bảng phiếu của 40 con bài kiểm tra → thanh tổ hợp |
| 9 | Dòng thời gian và kết quả | **3D** dòng thời gian, bảng kết quả theo lớp |
| 10 | Tổng kết và cái giá | **3D** bốn lớp |

## Thư mục

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

Tạo lại: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Hình: đặt `images/cover.webp`, `images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp` rồi chạy lại `build_page.py`.

## Nguồn

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa và cộng sự, "Scikit-learn: Machine Learning in Python", *JMLR* 12, 2011
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 助手哈鲁的三维实验室 · EP.12 — 鱼市场校准

> 学习率·批次·轮次与集成。把158条鱼按长 · 高 · 厚三轴标出，接受博士的任务，**密封试卷**，依次转动优化的四层（设计图纸 · 权重 · 旋钮 · 组合）。

- 页面：`index.html`（GitHub Pages，单文件）
- 原版解说：[Fish Market 实验室「机器学习核心概念 2」](https://adminmrobo.github.io/fish_market_learning_epoch_etc/)——以哈鲁的三维实验室形式重新构建其主要内容，并重新计算了数字。
- 角色：助手哈鲁 · 博士（任务与裁判）· 果蝇研究员（怀疑）· 算盘宝（确信）；坐标轴主人 X1 · X2 · X3（剪影）
- 问题：**调参能让分数提高多少？这个分数值得信赖吗？**

## 语言

本系列有韩语原版和6个外语版本。

- 选择方法：在页面顶部菜单的🌐语言选择框或右下角的🌐横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次访问韩语页面时，如果浏览器语言是受支持的语言，会跳转到该语言版本。通过翻译版地址进入时则直接打开。
- 在地址末尾加上`?lang=en`这样的参数，即可直接以该语言打开。
- 语言版文件名的格式为`名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字（分割20次平均，random_state 0~19）

| 核心数字 | 页面值 | 复现代码原值 |
|---|---|---|
| 看试卷选k时的虚高 | **+4.9%p** | 82.0% vs 交叉验证选的k 77.1% |
| 正则化旋钮C（1 → 1000） | **+5.6%p** | 80.6% → 86.2%（比例变量为+1.0个百分点） |
| 单棵树 → 100棵树森林（Bagging） | **+3.2%p** | 73.2% → 76.4% |

其他数值：代表分割(42)中学习率10以85.0%居第一 → 二十次平均77.6%（学习率1为81.6%）· 代表分割中单棵树82.5% > 森林77.5% · 堆叠84.8% < 调参逻辑回归86.2% · 拟鲤 vs 鲈鱼损失碗底0.276（准确率87.5%）· 全批次100轮损失1.04

**与原版解说数字不同的原因**：为了对应三维坐标，模型只使用三个特征（长 · 高 · 厚）（原版解说使用包括对角线长度在内的四个特征）。

## 数据

Kaggle "Fish market"（Aung Pyae，CC BY 4.0），整理版 fish.csv（Park Haeseon，《一个人学习机器学习+深度学习》，Hanbit Media，2020）。去掉一行重量为0的数据后为158条，7个品种：鲷鱼35、Parkia鱼11、鲈鱼56、梭子鱼17、拟鲤19、银鱼14、白鱼6。学习118 · 试卷40（保持品种比例）。

## 段落（第0段漫画 + 10段，台词40句）

| # | 段落 | 场景 |
|---|---|---|
| 0 | 漫画看情况 | 博士的任务 → 偷看试卷的算盘宝 → 果蝇的密封 → 三把尺变成三根轴 |
| 1 | 开场：一条鱼，一个点 | **3D** 158条鱼的点云，七种品种颜色，先给结果 |
| 2 | 图纸设计：密封的试卷 | **3D** 学习/试卷分离 → k表 → 分割20次 |
| 3 | 准确率是台阶，损失是斜坡 | w1截面：台阶式准确率与交叉熵 |
| 4 | 损失碗与梯度下降 | **3D** 碗与滚动的球，靶子比喻 |
| 5 | 学习率：拧几格？ | **3D** 学习率1 · 10 · 30路径 → 损失曲线 → 分割20次 |
| 6 | 批次 · 轮次 | 批次1 · 16 · 118，2,000轮损失 |
| 7 | 再次转动旋钮 | C 0.01~1000，比例变量，波动带 |
| 8 | 多位指导老师：集成 | **3D** 试卷40条的投票与表柱 → 集成柱状图 |
| 9 | 年表与结果 | **3D** 年表，各层结果表 |
| 10 | 总结与代价 | **3D** 四层 |

## 文件夹

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

重新生成：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

图片：放入`images/cover.webp`、`images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp`后重新运行`build_page.py`。

## 出处

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa 等，"Scikit-learn: Machine Learning in Python"，*JMLR* 12, 2011
- 图片：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Assistant Haru's 3D Lab · EP.12 — Fish Market Zero-Point Calibration

> Learning rate, batch, epochs, and ensembles. Plot 158 fish on length, height, and width axes, take the Doctor's assignment, and turn the four layers of calibration (setup, weights, knobs, combining) in turn **with the test set sealed**.

- Page: `index.html` (GitHub Pages, one file)
- Original explainer: [Fish Market Lab, "Core Machine Learning Concepts 2"](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — its main content rebuilt in Haru's 3D lab format, with numbers recalculated.
- Cast: Assistant Haru · the Doctor (assignments and judge) · the Fruit Fly Researcher (skeptic) · AbaBot (confident); the axis owners X1 · X2 · X3 (silhouettes)
- Question: **How much does tuning raise the score, and can that score be trusted?**

## Language

This series is available in Korean (original) and six translations.

- To choose: use the 🌐 language selector in the top menu, or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on your first visit to the Korean page, if your browser language is supported, it switches to that language version. Opening a translated URL keeps it as is.
- Add `?lang=en` (or another code) to the end of the URL to open that language directly.
- Language files are named `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers (20-split average, random_state 0–19)

| Key numbers | Value on screen | Original value from reproduction code |
|---|---|---|
| Inflation when choosing k on the test set | **+4.9%p** | 82.0% vs 77.1% for k chosen by cross-validation |
| Regularization knob C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (ratio feature adds +1.0 point) |
| Single tree → 100-tree forest (bagging) | **+3.2%p** | 73.2% → 76.4% |

Other values: on the representative split (42), a learning rate of 10 wins at 85.0% → twenty-split average 77.6% (a learning rate of 1 gets 81.6%) · on the representative split a single tree 82.5% > forest 77.5% · stacking 84.8% < tuned logistic regression 86.2% · roach vs. perch loss bowl bottom 0.276 (accuracy 87.5%) · full-batch loss after 100 epochs 1.04

**Why the numbers differ from the original explainer**: to fit the 3D coordinates, the model uses only three features (length, height, width). The original explainer used four, adding the diagonal length.

## Data

Kaggle "Fish market" (Aung Pyae, CC BY 4.0), cleaned fish.csv (Park Haesun, 『Hands-On Machine Learning+Deep Learning』, Hanbit Media, 2020). Removing one row with weight 0 leaves 158 fish in 7 species: Bream 35, Parkia 11, Perch 56, Pike 17, Roach 19, Smelt 14, Whitefish 6. Training 118 · test 40 (species ratios preserved).

## Parts (comic 0 + 10 parts, 40 lines)

| # | Part | Scene |
|---|---|---|
| 0 | The situation in comics | The Doctor's assignment → AbaBot peeks at the test set → the Fruit Fly seals it → three rulers become three axes |
| 1 | Intro: one fish, one dot | **3D** 158-fish point cloud, seven species colors, results first |
| 2 | Setting up the board: a sealed test set | **3D** training/test split → k table → 20 splits |
| 3 | Accuracy is steps, loss is a slope | w1 cross-section: step-shaped accuracy vs cross-entropy |
| 4 | The loss bowl and gradient descent | **3D** bowl and rolling ball, bullseye analogy |
| 5 | Learning rate: how many clicks to turn | **3D** learning rates 1, 10, 30 paths → loss curves → 20 splits |
| 6 | Batch and epochs | Batch 1 · 16 · 118, loss over 2,000 rounds |
| 7 | Turning the knob again | C 0.01–1000, ratio feature, wobble band |
| 8 | Many mentors: an ensemble | **3D** 40 test fish verdicts and vote bars → ensemble bars |
| 9 | Timeline and results | **3D** timeline, results table by layer |
| 10 | Summary and the cost | **3D** four layers |

## Folder

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

To rebuild: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Images: place `images/cover.webp`, `images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp`, then re-run `build_page.py`.

## Sources

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa et al., "Scikit-learn: Machine Learning in Python", *JMLR* 12, 2011
- Artwork: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 助手哈鲁的三维实验室 · EP.12 — 鱼市场校准

> 学习率·批次·轮次与集成。把158条鱼按长 · 高 · 厚三轴标出，接受博士的任务，**密封试卷**，依次转动优化的四层（设计图纸 · 权重 · 旋钮 · 组合）。

- 页面：`index.html`（GitHub Pages，单文件）
- 原版解说：[Fish Market 实验室「机器学习核心概念 2」](https://adminmrobo.github.io/fish_market_learning_epoch_etc/)——以哈鲁的三维实验室形式重新构建其主要内容，并重新计算了数字。
- 角色：助手哈鲁 · 博士（任务与裁判）· 果蝇研究员（怀疑）· 算盘宝（确信）；坐标轴主人 X1 · X2 · X3（剪影）
- 问题：**调参能让分数提高多少？这个分数值得信赖吗？**

## 语言

本系列有韩语原版和6个外语版本。

- 选择方法：在页面顶部菜单的🌐语言选择框或右下角的🌐横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次访问韩语页面时，如果浏览器语言是受支持的语言，会跳转到该语言版本。通过翻译版地址进入时则直接打开。
- 在地址末尾加上`?lang=en`这样的参数，即可直接以该语言打开。
- 语言版文件名的格式为`名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字（分割20次平均，random_state 0~19）

| 核心数字 | 页面值 | 复现代码原值 |
|---|---|---|
| 看试卷选k时的虚高 | **+4.9%p** | 82.0% vs 交叉验证选的k 77.1% |
| 正则化旋钮C（1 → 1000） | **+5.6%p** | 80.6% → 86.2%（比例变量为+1.0个百分点） |
| 单棵树 → 100棵树森林（Bagging） | **+3.2%p** | 73.2% → 76.4% |

其他数值：代表分割(42)中学习率10以85.0%居第一 → 二十次平均77.6%（学习率1为81.6%）· 代表分割中单棵树82.5% > 森林77.5% · 堆叠84.8% < 调参逻辑回归86.2% · 拟鲤 vs 鲈鱼损失碗底0.276（准确率87.5%）· 全批次100轮损失1.04

**与原版解说数字不同的原因**：为了对应三维坐标，模型只使用三个特征（长 · 高 · 厚）（原版解说使用包括对角线长度在内的四个特征）。

## 数据

Kaggle "Fish market"（Aung Pyae，CC BY 4.0），整理版 fish.csv（Park Haeseon，《一个人学习机器学习+深度学习》，Hanbit Media，2020）。去掉一行重量为0的数据后为158条，7个品种：鲷鱼35、Parkia鱼11、鲈鱼56、梭子鱼17、拟鲤19、银鱼14、白鱼6。学习118 · 试卷40（保持品种比例）。

## 段落（第0段漫画 + 10段，台词40句）

| # | 段落 | 场景 |
|---|---|---|
| 0 | 漫画看情况 | 博士的任务 → 偷看试卷的算盘宝 → 果蝇的密封 → 三把尺变成三根轴 |
| 1 | 开场：一条鱼，一个点 | **3D** 158条鱼的点云，七种品种颜色，先给结果 |
| 2 | 图纸设计：密封的试卷 | **3D** 学习/试卷分离 → k表 → 分割20次 |
| 3 | 准确率是台阶，损失是斜坡 | w1截面：台阶式准确率与交叉熵 |
| 4 | 损失碗与梯度下降 | **3D** 碗与滚动的球，靶子比喻 |
| 5 | 学习率：拧几格？ | **3D** 学习率1 · 10 · 30路径 → 损失曲线 → 分割20次 |
| 6 | 批次 · 轮次 | 批次1 · 16 · 118，2,000轮损失 |
| 7 | 再次转动旋钮 | C 0.01~1000，比例变量，波动带 |
| 8 | 多位指导老师：集成 | **3D** 试卷40条的投票与表柱 → 集成柱状图 |
| 9 | 年表与结果 | **3D** 年表，各层结果表 |
| 10 | 总结与代价 | **3D** 四层 |

## 文件夹

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

重新生成：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

图片：放入`images/cover.webp`、`images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp`后重新运行`build_page.py`。

## 出处

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa 等，"Scikit-learn: Machine Learning in Python"，*JMLR* 12, 2011
- 图片：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# 助手ハルの3次元実験室 · EP.12 — 魚市場の照準合わせ

> 学習率・バッチ・エポックとアンサンブル。魚158匹を長さ・高さ・厚さの3軸に打ち、博士の課題を受けて**答案を封印したまま**、最適化の4段階（盤づくり・重み・つまみ・結合）を順に回します。

- ページ：`index.html`（GitHub Pages、1ファイル）
- 元の解説：[Fish Market研究室「機械学習の核心概念2」](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — その主要な内容をハルの3次元実験室の形式で組み直し、数字を新たに計算しました。
- 進行：助手ハル · 博士（課題・審判）· ショウジョウバエ研究員（疑い）· アバボット（確信）、軸の持ち主 X1 · X2 · X3（シルエット）
- 問い：**チューニングで点数はどれだけ上がり、その点数は信頼できるのか？**

## 言語

このシリーズは韓国語の原本と、外国語版6つで見られます。

- 選び方：画面最上部のメニューの 🌐 言語選択ボックスか、右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替：韓国語のページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版へ移ります。翻訳版のアドレスから入ればそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐに開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主な数字（分割20回の平均、random_state 0〜19）

| 主な数字 | 画面の値 | 再現コードの元の値 |
|---|---|---|
| 答案を見て k を選んだときのふくらみ | **+4.9%p** | 82.0% vs 交差検証で選んだ k 77.1% |
| 規制のつまみ C（1 → 1000） | **+5.6%p** | 80.6% → 86.2%（比率変数は +1.0%p） |
| 木1本 → 森100本（バギング） | **+3.2%p** | 73.2% → 76.4% |

其他数值：代表分割(42)中学习率10以85.0%居第一 → 二十次平均77.6%（学习率1为81.6%）· 代表分割中单棵树82.5% > 森林77.5% · 堆叠84.8% < 调参逻辑回归86.2% · 拟鲤 vs 鲈鱼损失碗底0.276（准确率87.5%）· 全批次100轮损失1.04

**元の解説と数字が違う理由**：3D座標に合わせるため、モデルは3つの特徴量（長さ・高さ・厚さ）だけを使います（元の解説は対角線の長さまで4つの特徴量を使用）。

## データ

Kaggle "Fish market"（Aung Pyae、CC BY 4.0）、整理版 fish.csv（パク・ヘソン、『独学する機械学習+深層学習』、Hanbit Media、2020）。重さ0の1行を除き158匹、7魚種：タイ 35、パーキア 11、スズキ 56、カワカマス 17、ローチ 19、ワカサギ 14、ホワイトフィッシュ 6。学習118 · 試験40（魚種の比率を維持）。

## パート（0番の漫画 + 10項目、せりふ40）

| # | パート | 場面 |
|---|---|---|
| 0 | 漫画で見る状況 | 博士の課題 → 答案を盗み見るアバボット → ショウジョウバエの封印 → 物差し3本が軸3本に |
| 1 | 導入：魚1匹、点1つ | **3D** 158匹の点雲、7魚種の色、結果を先に |
| 2 | 盤づくり：封印された答案 | **3D** 学習/答案の分離 → k の表 → 分割20回 |
| 3 | 正解率は階段、損失は坂 | w1 の断面：階段の正解率と交差エントロピー |
| 4 | 損失のお椀と勾配降下法 | **3D** お椀と転がるボール、的のたとえ |
| 5 | 学習率：何クリック回すか | **3D** 学習率 1 · 10 · 30 の経路 → 損失の曲線 → 分割20回 |
| 6 | バッチ・エポック | バッチ 1 · 16 · 118、2,000周の損失 |
| 7 | つまみを回し直す | C 0.01〜1000、比率変数、揺れの帯 |
| 8 | 先輩たちが大勢：アンサンブル | **3D** 答案40匹の判定・票の棒 → アンサンブルの棒 |
| 9 | 年表と結果 | **3D** 年表、層ごとの結果の表 |
| 10 | まとめと代償 | **3D** 4段階 |

## フォルダ

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

作り直す：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

絵：`images/cover.webp`、`images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp` を入れて `build_page.py` を再実行します。

## 出典

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa 他、"Scikit-learn: Machine Learning in Python"、*JMLR* 12、2011
- 絵：キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Yordamchi Haru uch o‘lchamli laboratoriyasi · EP.12 — Baliq do‘koni nolini topish

> O‘rganish tezligi, paket va epoxa hamda ansambl. 158 ta baliqni uzunlik · balandlik · qalinlik o‘qlariga joylaymiz, Doktor topshirig‘ini olamiz va **sinov qog‘ozini muhrlangan holda** optimallashtirishning to‘rt qatlamini (loyihalash · vazn · dastak · birlashtirish) ketma-ket ishga tushiramiz.

- Sahifa: `index.html` (GitHub Pages, bitta fayl)
- Asl sharh: [Fish Market tadqiqot xonasi «Mashinaviy o‘qitishning asosiy tushunchalari 2»](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — uning asosiy mazmuni Haruning uch o‘lchamli laboratoriya shaklida qayta yozildi, raqamlar yangidan hisoblandi.
- Ishtirokchilar: yordamchi Haru · Doktor (topshiriq · hakam) · Meva pashshasi tadqiqotchisi (shubha) · AbaBot (ishonch); o‘qlar egalari X1 · X2 · X3 (siluet)
- Savol: **sozlash bilan ball qancha ko‘tariladi va bu ballga ishonsa bo‘ladimi?**

## Til

Bu seriya koreyscha asl nusxasi va 6 ta chet tilidagi nusxada ko‘riladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro‘yxatidan yoki pastki o‘ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi kirganda brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha tildagi nusxaga o‘tiladi. Tarjima manzili bilan kirsangiz, o‘zi ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Tilli nusxa fayllari `nom.til_kodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar (20 ta boʻlinish oʻrtachasi, random_state 0~19)

| Asosiy raqamlar | Ekrandagi qiymat | Takrorlash kodidagi asl qiymat |
|---|---|---|
| Sinov qog‘ozi ko‘rib k tanlaganda shishish | **+4.9%p** | 82.0% va kross-validatsiya bilan tanlangan k 77.1% |
| Muntazamlashtirish dastagi C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (nisbat o‘zgaruvchisi +1.0%p) |
| Bitta daraxt → 100 daraxtli o‘rmon (bagging) | **+3.2%p** | 73.2% → 76.4% |

Boshqa qiymatlar: vakillik bo‘lish (42) da o‘rganish tezligi 10 85.0% bilan 1-o‘rin → yigirma marta o‘rtacha 77.6% (o‘rganish tezligi 1 da 81.6%) · vakillik bo‘lishda bitta daraxt 82.5% > o‘rmon 77.5% · stacking 84.8% < sozlangan logistik 86.2% · roach va bass yo‘qotish kosasi tubi 0.276 (to‘g‘ri javob 87.5%) · to‘liq paket 100 aylana yo‘qotishi 1.04

**Asl sharh bilan raqamlar nega farq qiladi**: 3D koordinataga moslash uchun model faqat uchta xususiyatni ishlatadi (uzunlik · balandlik · qalinlik); asl sharhda diagonal uzunlik ham qo‘shilgan, ya’ni to‘rtta xususiyat bor.

## Maʼlumot

Kaggle «Fish market» (Aung Pyae, CC BY 4.0), fish.csv soddalashtirilgan nusxasi (Park Haeseon, «Yakka o‘zi o‘rganamiz mashinaviy va chuqur o‘qitish+», Hanbit Media, 2020). Og‘irligi 0 bo‘lgan bitta qator olib tashlandi: 158 ta, 7 tur: dorada 35, parkiya 11, bass 56, shimoliy shuka 17, roach 19, muzqaymoq baliq 14, oq baliq 6. O‘quv 118 · sinov 40 (tur nisbati saqlangan).

## Qismlar (0-komiks + 10 qism, 40 replika)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komiksda vaziyat | Doktorning vazifasi → sinov qog‘ozini ko‘z ostidan ko‘rayotgan AbaBot → Meva pashshasining muhri → uchta o‘lchagich uch o‘qqa aylanadi |
| 1 | Kirish: bitta baliq, bitta nuqta | **3D** 158 ta nuqta bulutu, etti tur rangi, avval natija |
| 2 | Loyihalash: muhrlangan sinov qog‘ozi | **3D** oʻqitish/imtihon ajratish → k jadvali → 20 ta boʻlinish |
| 3 | Aniqlik — pog‘ona, yo‘qotish — nishab | w1 kesimi: pog‘ona to‘g‘ri javobi va cross-entropy |
| 4 | Yo‘qotish kosasi va gradiyent tushishi | **3D** kosa va dumalayotgan to‘p, nishon benzetmasi |
| 5 | O‘rganish tezligi: necha klik burash | **3D** oʻrganish tezligi 1 · 10 · 30 yoʻli → yoʻqotish egri chizigʻi → 20 ta boʻlinish |
| 6 | Paket · epoxa | Paket 1 · 16 · 118, 2 000 aylanishda yoʻqotish |
| 7 | Dastakni qayta burash | C 0.01–1000, nisbat o‘zgaruvchisi, tebranish zonasi |
| 8 | Bir nechta ustoz: ansambl | **3D** sinov 40 baliq hukmlari va jadval ustunlari → ansambl ustunlari |
| 9 | Xronologiya va natijalar | **3D** xronologiya, qatlamlar bo‘yicha natijalar jadvali |
| 10 | Xulosa va narx | **3D** to‘rt qatlam |

## Papka

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

Qayta yaratish: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Rasmlar: `images/cover.webp`, `images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp` joylang va `build_page.py` ni qayta ishga tushiring.

## Manba

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa va boshq., «Scikit-learn: Machine Learning in Python», *JMLR* 12, 2011
- Rasmlar: personaj to‘plami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# 3D-лаборатория ассистента Хару · EP.12 — Калибровка на рыбном рынке

> Скорость обучения · батч · эпохи и ансамбли. 158 рыб наносятся по осям длины · высоты · толщины; приняв задание Доктора и **запечатав тест**, по очереди проходим четыре слоя оптимизации (раскладка · веса · ручка · объединение).

- Страница: `index.html` (GitHub Pages, один файл)
- Исходный разбор: [Fish Market Lab «Ключевые понятия машинного обучения 2»](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — его основное содержание пересобрано в формате 3D-лаборатории Хару, числа пересчитаны.
- Ведущие: ассистент Хару · Доктор (задание · судья) · Исследователь-дрозофила (сомнение) · АбаБот (уверенность); хозяева осей X1 · X2 · X3 (силуэты)
- Вопрос: **насколько поднимается результат после настройки и можно ли ему верить?**

## Язык

Этот выпуск доступен на корейском оригинале и на шести переводах.

- Выбор: в меню вверху страницы — выпадающий список 🌐 Язык или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, страница переходит на соответствующую языковую версию. Если открыт адрес перевода, он остаётся как есть.
- Можно дописать в конце адреса `?lang=en` и т. п., чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые цифры (среднее по 20 разбиениям, random_state 0–19)

| Ключевые числа | Значение на экране | Исходное значение из кода воспроизведения |
|---|---|---|
| Подгонка при выборе k по тесту | **+4.9%p** | 82.0% против 77.1% при k, выбранном перекрёстной проверкой |
| Ручка регуляризации C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (переменная-отношение добавляет +1.0 п.п.) |
| Одно дерево → лес из 100 деревьев (бэггинг) | **+3.2%p** | 73.2% → 76.4% |

Прочие значения: на репрезентативном разбиении (42) скорость обучения 10 даёт 85.0% и лучший результат → среднее по двадцати 77.6% (скорость 1 — 81.6%) · репрезентативное разбиение: одно дерево 82.5% > лес 77.5% · стекинг 84.8% < настроенная логистическая 86.2% · дно чаши плотва против окуня: потери 0.276 (доля верных 87.5%) · потери полного батча за 100 кругов 1.04

**Почему числа отличаются от исходного разбора**: чтобы уместиться в 3D-координаты, модель использует только три признака (длина · высота · толщина); в исходном разборе — четыре, включая диагональ.

## данные

Kaggle «Fish market» (Aung Pyae, CC BY 4.0), очищенный fish.csv (Пак Хэсон, «Изучаем машинное и глубокое обучение самостоятельно+», Hanbit Media, 2020). Удалена одна строка с весом 0; осталось 158 рыб, 7 видов: лещ-дорада 35, пархия 11, окунь 56, щука 17, плотва 19, корюшка 14, белорыбица 6. Обучение 118 · тест 40 (сохранена доля видов).

## Части (комикс 0 + 10 частей, 40 реплик)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Задание Доктора → АбаБот подглядывает в тест → Дрозофила запечатывает → три линейки становятся тремя осями |
| 1 | Вступление: одна рыба, одна точка | **3D** облако 158 точек, цвета семи видов, сначала результат |
| 2 | Раскладка: запечатанный тест | **3D** разделение на обучение/тест → таблица k → 20 разбиений |
| 3 | Точность — ступенька, потери — склон | Срез по w1: ступенчатая точность и кросс-энтропия |
| 4 | Чаша потерь и градиентный спуск | **3D** чаша и катящийся шарик, аналогия с мишенью |
| 5 | Скорость обучения: на сколько щелчков крутить | **3D** траектории при скорости обучения 1 · 10 · 30 → кривые потерь → 20 разбиений |
| 6 | Батч · эпохи | Пакеты 1 · 16 · 118, потери за 2 000 проходов |
| 7 | Ещё раз покрутим ручку | C 0.01–1000, переменная-отношение, полоса разброса |
| 8 | Много наставников: ансамбль | **3D** предсказания 40 рыб в тесте, столбцы голосов → столбцы ансамбля |
| 9 | Хронология и результаты | **3D** хронология, таблица результатов по слоям |
| 10 | Итоги и цена | **3D** четыре слоя |

## Папка

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

Пересборка: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Рисунки: положите `images/cover.webp`, `images/comic/c1_task.webp`, `c2_peek.webp`, `c3_seal.webp`, `c4_axes.webp` и снова запустите `build_page.py`.

## Источник

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa et al., «Scikit-learn: Machine Learning in Python», *JMLR* 12, 2011
- Рисунки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm 3 chiều của trợ lý Haru · Tập 12 — Hiệu chỉnh quầy cá

> Tốc độ học · batch · epoch và tổ hợp. Chấm 158 con cá lên ba trục chiều dài · chiều cao · độ dày, nhận nhiệm vụ từ tiến sĩ, **niêm phong bài kiểm tra** rồi quay lần lượt bốn lớp (thiết kế khung · trọng số · núm điều chỉnh · kết hợp).

- Trang: `index.html` (GitHub Pages, một tệp)
- Giải thích gốc: [Phòng nghiên cứu Fish Market «Khái niệm cốt lõi học máy 2»](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — dựng lại nội dung chính theo hình thức phòng thí nghiệm 3 chiều của Haru và tính lại số liệu.
- Nhân vật: trợ lý Haru · tiến sĩ (nhiệm vụ · trọng tài) · Ruồi giấm (hoài nghi) · AbaBot (tự tin), chủ các trục X1 · X2 · X3 (bóng đen)
- Câu hỏi: **Tinh chỉnh làm điểm tăng bao nhiêu, và điểm đó có đáng tin không?**

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và sáu bản tiếng nước ngoài.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được ghi nhớ trên trình duyệt.
- Tự chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu mở bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Các con số chính (trung bình 20 lần chia, random_state 0~19)

| Con số chính | Giá trị trên màn hình | Giá trị gốc từ mã tái lập |
|---|---|---|
| Phồng khi chọn k bằng cách nhìn bài kiểm tra | **+4.9%p** | 82.0% so với 77.1% khi chọn k bằng kiểm định chéo |
| Núm điều chỉnh C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (biến tỉ lệ +1.0 điểm phần trăm) |
| Một cây → rừng 100 cây (bagging) | **+3.2%p** | 73.2% → 76.4% |

Giá trị khác: trên phân chia đại diện (42), tốc độ học 10 đạt 85.0% nhất → trung bình hai mươi lần 77.6% (tốc độ học 1 là 81.6%) · phân chia đại diện một cây 82.5% > rừng 77.5% · stacking 84.8% < logistic đã tinh chỉnh 86.2% · cá rô vs cá vược đáy bát mất mát 0.276 (tỉ lệ đúng 87.5%) · batch toàn bộ 100 vòng mất mát 1.04

**Vì sao số khác bản gốc**: để khớp tọa độ 3D, mô hình chỉ dùng ba đặc trưng (chiều dài · chiều cao · độ dày) (bản gốc dùng bốn, gồm cả chiều dài đường chéo).

## Dữ liệu

Kaggle "Fish market" (Aung Pyae, CC BY 4.0), bản tóm tắt fish.csv (Park Haeseon, 『Tự học machine learning + deep learning』, Hanbit Media, 2020). Bỏ một dòng có khối lượng 0, còn 158 con, bảy loài: cá tráp biển 35, Parkia 11, cá vược 56, cá chó sông 17, cá rô 19, cá bạc 14, cá trắng 6. Học 118 · thi 40 (giữ tỉ lệ loài).

## Các phần (truyện tranh 0 + 10 phần, 40 lời thoại)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống qua truyện tranh | Nhiệm vụ của tiến sĩ → AbaBot liếc bài kiểm tra → Ruồi giấm niêm phong → ba thước thành ba trục |
| 1 | Mở đầu: một con cá, một chấm | **3D** đám mây 158 chấm, màu bảy loài, kết quả trước |
| 2 | Thiết kế khung: bài kiểm tra niêm phong | **3D** Tách tập học/kiểm tra → bảng k → 20 lần chia |
| 3 | Độ chính xác là bậc thang, mất mát là dốc | Mặt cắt w1: bậc thang tỉ lệ đúng và cross-entropy |
| 4 | Bát mất mát và hạ gradient | **3D** bát và quả bóng lăn, ví dụ bia ngắm |
| 5 | Tốc độ học: vặn mấy nấc | **3D** Đường đi với tốc độ học 1 · 10 · 30 → đường cong mất mát → 20 lần chia |
| 6 | Batch · epoch | Batch 1 · 16 · 118, mất mát sau 2.000 vòng |
| 7 | Vặn núm lại | C 0.01~1000, biến tỉ lệ, dải dao động |
| 8 | Nhiều thầy hướng dẫn: tổ hợp | **3D** phán đoán và bảng phiếu của 40 con bài kiểm tra → thanh tổ hợp |
| 9 | Dòng thời gian và kết quả | **3D** dòng thời gian, bảng kết quả theo lớp |
| 10 | Tổng kết và cái giá | **3D** bốn lớp |

## Thư mục

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

Tạo lại: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Hình: đặt `images/cover.webp`, `images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp` rồi chạy lại `build_page.py`.

## Nguồn

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa và cộng sự, "Scikit-learn: Machine Learning in Python", *JMLR* 12, 2011
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 助手ハルの3次元実験室 · EP.12 — 魚市場の照準合わせ

> 学習率・バッチ・エポックとアンサンブル。魚158匹を長さ・高さ・厚さの3軸に打ち、博士の課題を受けて**答案を封印したまま**、最適化の4段階（盤づくり・重み・つまみ・結合）を順に回します。

- ページ：`index.html`（GitHub Pages、1ファイル）
- 元の解説：[Fish Market研究室「機械学習の核心概念2」](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — その主要な内容をハルの3次元実験室の形式で組み直し、数字を新たに計算しました。
- 進行：助手ハル · 博士（課題・審判）· ショウジョウバエ研究員（疑い）· アバボット（確信）、軸の持ち主 X1 · X2 · X3（シルエット）
- 問い：**チューニングで点数はどれだけ上がり、その点数は信頼できるのか？**

## 言語

このシリーズは韓国語の原本と、外国語版6つで見られます。

- 選び方：画面最上部のメニューの 🌐 言語選択ボックスか、右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替：韓国語のページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版へ移ります。翻訳版のアドレスから入ればそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐに開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主な数字（分割20回の平均、random_state 0〜19）

| 主な数字 | 画面の値 | 再現コードの元の値 |
|---|---|---|
| 答案を見て k を選んだときのふくらみ | **+4.9%p** | 82.0% vs 交差検証で選んだ k 77.1% |
| 規制のつまみ C（1 → 1000） | **+5.6%p** | 80.6% → 86.2%（比率変数は +1.0%p） |
| 木1本 → 森100本（バギング） | **+3.2%p** | 73.2% → 76.4% |

그 밖의 값: 대표 분할(42)에서 학습률 10이 85.0%로 1등 → 스무 번 평균 77.6% (학습률 1은 81.6%) · 대표 분할 나무 하나 82.5% > 숲 77.5% · 스태킹 84.8% < 튜닝 로지스틱 86.2% · 로치 vs 농어 손실 그릇 바닥 0.276 (정답률 87.5%) · 전체 배치 100바퀴 손실 1.04

**元の解説と数字が違う理由**：3D座標に合わせるため、モデルは3つの特徴量（長さ・高さ・厚さ）だけを使います（元の解説は対角線の長さまで4つの特徴量を使用）。

## データ

Kaggle "Fish market"（Aung Pyae、CC BY 4.0）、整理版 fish.csv（パク・ヘソン、『独学する機械学習+深層学習』、Hanbit Media、2020）。重さ0の1行を除き158匹、7魚種：タイ 35、パーキア 11、スズキ 56、カワカマス 17、ローチ 19、ワカサギ 14、ホワイトフィッシュ 6。学習118 · 試験40（魚種の比率を維持）。

## パート（0番の漫画 + 10項目、せりふ40）

| # | パート | 場面 |
|---|---|---|
| 0 | 漫画で見る状況 | 博士の課題 → 答案を盗み見るアバボット → ショウジョウバエの封印 → 物差し3本が軸3本に |
| 1 | 導入：魚1匹、点1つ | **3D** 158匹の点雲、7魚種の色、結果を先に |
| 2 | 盤づくり：封印された答案 | **3D** 学習/答案の分離 → k の表 → 分割20回 |
| 3 | 正解率は階段、損失は坂 | w1 の断面：階段の正解率と交差エントロピー |
| 4 | 損失のお椀と勾配降下法 | **3D** お椀と転がるボール、的のたとえ |
| 5 | 学習率：何クリック回すか | **3D** 学習率 1 · 10 · 30 の経路 → 損失の曲線 → 分割20回 |
| 6 | バッチ・エポック | バッチ 1 · 16 · 118、2,000周の損失 |
| 7 | つまみを回し直す | C 0.01〜1000、比率変数、揺れの帯 |
| 8 | 先輩たちが大勢：アンサンブル | **3D** 答案40匹の判定・票の棒 → アンサンブルの棒 |
| 9 | 年表と結果 | **3D** 年表、層ごとの結果の表 |
| 10 | まとめと代償 | **3D** 4段階 |

## フォルダ

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

作り直す：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

絵：`images/cover.webp`、`images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp` を入れて `build_page.py` を再実行します。

## 出典

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa 他、"Scikit-learn: Machine Learning in Python"、*JMLR* 12、2011
- 絵：キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Assistant Haru's 3D Lab · EP.12 — Fish Market Zero-Point Calibration

> Learning rate, batch, epochs, and ensembles. Plot 158 fish on length, height, and width axes, take the Doctor's assignment, and turn the four layers of calibration (setup, weights, knobs, combining) in turn **with the test set sealed**.

- Page: `index.html` (GitHub Pages, one file)
- Original explainer: [Fish Market Lab, "Core Machine Learning Concepts 2"](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — its main content rebuilt in Haru's 3D lab format, with numbers recalculated.
- Cast: Assistant Haru · the Doctor (assignments and judge) · the Fruit Fly Researcher (skeptic) · AbaBot (confident); the axis owners X1 · X2 · X3 (silhouettes)
- Question: **How much does tuning raise the score, and can that score be trusted?**

## Language

This series is available in Korean (original) and six translations.

- To choose: use the 🌐 language selector in the top menu, or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on your first visit to the Korean page, if your browser language is supported, it switches to that language version. Opening a translated URL keeps it as is.
- Add `?lang=en` (or another code) to the end of the URL to open that language directly.
- Language files are named `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers (20-split average, random_state 0–19)

| Key numbers | Value on screen | Original value from reproduction code |
|---|---|---|
| Inflation when choosing k on the test set | **+4.9%p** | 82.0% vs 77.1% for k chosen by cross-validation |
| Regularization knob C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (ratio feature adds +1.0 point) |
| Single tree → 100-tree forest (bagging) | **+3.2%p** | 73.2% → 76.4% |

Other values: on the representative split (42), a learning rate of 10 wins at 85.0% → twenty-split average 77.6% (a learning rate of 1 gets 81.6%) · on the representative split a single tree 82.5% > forest 77.5% · stacking 84.8% < tuned logistic regression 86.2% · roach vs. perch loss bowl bottom 0.276 (accuracy 87.5%) · full-batch loss after 100 epochs 1.04

**Why the numbers differ from the original explainer**: to fit the 3D coordinates, the model uses only three features (length, height, width). The original explainer used four, adding the diagonal length.

## Data

Kaggle "Fish market" (Aung Pyae, CC BY 4.0), cleaned fish.csv (Park Haesun, 『Hands-On Machine Learning+Deep Learning』, Hanbit Media, 2020). Removing one row with weight 0 leaves 158 fish in 7 species: Bream 35, Parkia 11, Perch 56, Pike 17, Roach 19, Smelt 14, Whitefish 6. Training 118 · test 40 (species ratios preserved).

## Parts (comic 0 + 10 parts, 40 lines)

| # | Part | Scene |
|---|---|---|
| 0 | The situation in comics | The Doctor's assignment → AbaBot peeks at the test set → the Fruit Fly seals it → three rulers become three axes |
| 1 | Intro: one fish, one dot | **3D** 158-fish point cloud, seven species colors, results first |
| 2 | Setting up the board: a sealed test set | **3D** training/test split → k table → 20 splits |
| 3 | Accuracy is steps, loss is a slope | w1 cross-section: step-shaped accuracy vs cross-entropy |
| 4 | The loss bowl and gradient descent | **3D** bowl and rolling ball, bullseye analogy |
| 5 | Learning rate: how many clicks to turn | **3D** learning rates 1, 10, 30 paths → loss curves → 20 splits |
| 6 | Batch and epochs | Batch 1 · 16 · 118, loss over 2,000 rounds |
| 7 | Turning the knob again | C 0.01–1000, ratio feature, wobble band |
| 8 | Many mentors: an ensemble | **3D** 40 test fish verdicts and vote bars → ensemble bars |
| 9 | Timeline and results | **3D** timeline, results table by layer |
| 10 | Summary and the cost | **3D** four layers |

## Folder

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

To rebuild: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Images: place `images/cover.webp`, `images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp`, then re-run `build_page.py`.

## Sources

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa et al., "Scikit-learn: Machine Learning in Python", *JMLR* 12, 2011
- Artwork: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 助手哈鲁的三维实验室 · EP.12 — 鱼市场校准

> 学习率·批次·轮次与集成。把158条鱼按长 · 高 · 厚三轴标出，接受博士的任务，**密封试卷**，依次转动优化的四层（设计图纸 · 权重 · 旋钮 · 组合）。

- 页面：`index.html`（GitHub Pages，单文件）
- 原版解说：[Fish Market 实验室「机器学习核心概念 2」](https://adminmrobo.github.io/fish_market_learning_epoch_etc/)——以哈鲁的三维实验室形式重新构建其主要内容，并重新计算了数字。
- 角色：助手哈鲁 · 博士（任务与裁判）· 果蝇研究员（怀疑）· 算盘宝（确信）；坐标轴主人 X1 · X2 · X3（剪影）
- 问题：**调参能让分数提高多少？这个分数值得信赖吗？**

## 语言

本系列有韩语原版和6个外语版本。

- 选择方法：在页面顶部菜单的🌐语言选择框或右下角的🌐横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次访问韩语页面时，如果浏览器语言是受支持的语言，会跳转到该语言版本。通过翻译版地址进入时则直接打开。
- 在地址末尾加上`?lang=en`这样的参数，即可直接以该语言打开。
- 语言版文件名的格式为`名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字（分割20次平均，random_state 0~19）

| 核心数字 | 页面值 | 复现代码原值 |
|---|---|---|
| 看试卷选k时的虚高 | **+4.9%p** | 82.0% vs 交叉验证选的k 77.1% |
| 正则化旋钮C（1 → 1000） | **+5.6%p** | 80.6% → 86.2%（比例变量为+1.0个百分点） |
| 单棵树 → 100棵树森林（Bagging） | **+3.2%p** | 73.2% → 76.4% |

其他数值：代表分割(42)中学习率10以85.0%居第一 → 二十次平均77.6%（学习率1为81.6%）· 代表分割中单棵树82.5% > 森林77.5% · 堆叠84.8% < 调参逻辑回归86.2% · 拟鲤 vs 鲈鱼损失碗底0.276（准确率87.5%）· 全批次100轮损失1.04

**与原版解说数字不同的原因**：为了对应三维坐标，模型只使用三个特征（长 · 高 · 厚）（原版解说使用包括对角线长度在内的四个特征）。

## 数据

Kaggle "Fish market"（Aung Pyae，CC BY 4.0），整理版 fish.csv（Park Haeseon，《一个人学习机器学习+深度学习》，Hanbit Media，2020）。去掉一行重量为0的数据后为158条，7个品种：鲷鱼35、Parkia鱼11、鲈鱼56、梭子鱼17、拟鲤19、银鱼14、白鱼6。学习118 · 试卷40（保持品种比例）。

## 段落（第0段漫画 + 10段，台词40句）

| # | 段落 | 场景 |
|---|---|---|
| 0 | 漫画看情况 | 博士的任务 → 偷看试卷的算盘宝 → 果蝇的密封 → 三把尺变成三根轴 |
| 1 | 开场：一条鱼，一个点 | **3D** 158条鱼的点云，七种品种颜色，先给结果 |
| 2 | 图纸设计：密封的试卷 | **3D** 学习/试卷分离 → k表 → 分割20次 |
| 3 | 准确率是台阶，损失是斜坡 | w1截面：台阶式准确率与交叉熵 |
| 4 | 损失碗与梯度下降 | **3D** 碗与滚动的球，靶子比喻 |
| 5 | 学习率：拧几格？ | **3D** 学习率1 · 10 · 30路径 → 损失曲线 → 分割20次 |
| 6 | 批次 · 轮次 | 批次1 · 16 · 118，2,000轮损失 |
| 7 | 再次转动旋钮 | C 0.01~1000，比例变量，波动带 |
| 8 | 多位指导老师：集成 | **3D** 试卷40条的投票与表柱 → 集成柱状图 |
| 9 | 年表与结果 | **3D** 年表，各层结果表 |
| 10 | 总结与代价 | **3D** 四层 |

## 文件夹

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

重新生成：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

图片：放入`images/cover.webp`、`images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp`后重新运行`build_page.py`。

## 出处

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa 等，"Scikit-learn: Machine Learning in Python"，*JMLR* 12, 2011
- 图片：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# 助手ハルの3次元実験室 · EP.12 — 魚市場の照準合わせ

> 学習率・バッチ・エポックとアンサンブル。魚158匹を長さ・高さ・厚さの3軸に打ち、博士の課題を受けて**答案を封印したまま**、最適化の4段階（盤づくり・重み・つまみ・結合）を順に回します。

- ページ：`index.html`（GitHub Pages、1ファイル）
- 元の解説：[Fish Market研究室「機械学習の核心概念2」](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — その主要な内容をハルの3次元実験室の形式で組み直し、数字を新たに計算しました。
- 進行：助手ハル · 博士（課題・審判）· ショウジョウバエ研究員（疑い）· アバボット（確信）、軸の持ち主 X1 · X2 · X3（シルエット）
- 問い：**チューニングで点数はどれだけ上がり、その点数は信頼できるのか？**

## 言語

このシリーズは韓国語の原本と、外国語版6つで見られます。

- 選び方：画面最上部のメニューの 🌐 言語選択ボックスか、右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替：韓国語のページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版へ移ります。翻訳版のアドレスから入ればそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐに開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主な数字（分割20回の平均、random_state 0〜19）

| 主な数字 | 画面の値 | 再現コードの元の値 |
|---|---|---|
| 答案を見て k を選んだときのふくらみ | **+4.9%p** | 82.0% vs 交差検証で選んだ k 77.1% |
| 規制のつまみ C（1 → 1000） | **+5.6%p** | 80.6% → 86.2%（比率変数は +1.0%p） |
| 木1本 → 森100本（バギング） | **+3.2%p** | 73.2% → 76.4% |

그 밖의 값: 대표 분할(42)에서 학습률 10이 85.0%로 1등 → 스무 번 평균 77.6% (학습률 1은 81.6%) · 대표 분할 나무 하나 82.5% > 숲 77.5% · 스태킹 84.8% < 튜닝 로지스틱 86.2% · 로치 vs 농어 손실 그릇 바닥 0.276 (정답률 87.5%) · 전체 배치 100바퀴 손실 1.04

**元の解説と数字が違う理由**：3D座標に合わせるため、モデルは3つの特徴量（長さ・高さ・厚さ）だけを使います（元の解説は対角線の長さまで4つの特徴量を使用）。

## データ

Kaggle "Fish market"（Aung Pyae、CC BY 4.0）、整理版 fish.csv（パク・ヘソン、『独学する機械学習+深層学習』、Hanbit Media、2020）。重さ0の1行を除き158匹、7魚種：タイ 35、パーキア 11、スズキ 56、カワカマス 17、ローチ 19、ワカサギ 14、ホワイトフィッシュ 6。学習118 · 試験40（魚種の比率を維持）。

## パート（0番の漫画 + 10項目、せりふ40）

| # | パート | 場面 |
|---|---|---|
| 0 | 漫画で見る状況 | 博士の課題 → 答案を盗み見るアバボット → ショウジョウバエの封印 → 物差し3本が軸3本に |
| 1 | 導入：魚1匹、点1つ | **3D** 158匹の点雲、7魚種の色、結果を先に |
| 2 | 盤づくり：封印された答案 | **3D** 学習/答案の分離 → k の表 → 分割20回 |
| 3 | 正解率は階段、損失は坂 | w1 の断面：階段の正解率と交差エントロピー |
| 4 | 損失のお椀と勾配降下法 | **3D** お椀と転がるボール、的のたとえ |
| 5 | 学習率：何クリック回すか | **3D** 学習率 1 · 10 · 30 の経路 → 損失の曲線 → 分割20回 |
| 6 | バッチ・エポック | バッチ 1 · 16 · 118、2,000周の損失 |
| 7 | つまみを回し直す | C 0.01〜1000、比率変数、揺れの帯 |
| 8 | 先輩たちが大勢：アンサンブル | **3D** 答案40匹の判定・票の棒 → アンサンブルの棒 |
| 9 | 年表と結果 | **3D** 年表、層ごとの結果の表 |
| 10 | まとめと代償 | **3D** 4段階 |

## フォルダ

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

作り直す：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

絵：`images/cover.webp`、`images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp` を入れて `build_page.py` を再実行します。

## 出典

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa 他、"Scikit-learn: Machine Learning in Python"、*JMLR* 12、2011
- 絵：キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Yordamchi Haru uch o‘lchamli laboratoriyasi · EP.12 — Baliq do‘koni nolini topish

> O‘rganish tezligi, paket va epoxa hamda ansambl. 158 ta baliqni uzunlik · balandlik · qalinlik o‘qlariga joylaymiz, Doktor topshirig‘ini olamiz va **sinov qog‘ozini muhrlangan holda** optimallashtirishning to‘rt qatlamini (loyihalash · vazn · dastak · birlashtirish) ketma-ket ishga tushiramiz.

- Sahifa: `index.html` (GitHub Pages, bitta fayl)
- Asl sharh: [Fish Market tadqiqot xonasi «Mashinaviy o‘qitishning asosiy tushunchalari 2»](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — uning asosiy mazmuni Haruning uch o‘lchamli laboratoriya shaklida qayta yozildi, raqamlar yangidan hisoblandi.
- Ishtirokchilar: yordamchi Haru · Doktor (topshiriq · hakam) · Meva pashshasi tadqiqotchisi (shubha) · AbaBot (ishonch); o‘qlar egalari X1 · X2 · X3 (siluet)
- Savol: **sozlash bilan ball qancha ko‘tariladi va bu ballga ishonsa bo‘ladimi?**

## Til

Bu seriya koreyscha asl nusxasi va 6 ta chet tilidagi nusxada ko‘riladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro‘yxatidan yoki pastki o‘ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi kirganda brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha tildagi nusxaga o‘tiladi. Tarjima manzili bilan kirsangiz, o‘zi ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Tilli nusxa fayllari `nom.til_kodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar (20 ta boʻlinish oʻrtachasi, random_state 0~19)

| Asosiy raqamlar | Ekrandagi qiymat | Takrorlash kodidagi asl qiymat |
|---|---|---|
| Sinov qog‘ozi ko‘rib k tanlaganda shishish | **+4.9%p** | 82.0% va kross-validatsiya bilan tanlangan k 77.1% |
| Muntazamlashtirish dastagi C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (nisbat o‘zgaruvchisi +1.0%p) |
| Bitta daraxt → 100 daraxtli o‘rmon (bagging) | **+3.2%p** | 73.2% → 76.4% |

Boshqa qiymatlar: vakillik bo‘lish (42) da o‘rganish tezligi 10 85.0% bilan 1-o‘rin → yigirma marta o‘rtacha 77.6% (o‘rganish tezligi 1 da 81.6%) · vakillik bo‘lishda bitta daraxt 82.5% > o‘rmon 77.5% · stacking 84.8% < sozlangan logistik 86.2% · roach va bass yo‘qotish kosasi tubi 0.276 (to‘g‘ri javob 87.5%) · to‘liq paket 100 aylana yo‘qotishi 1.04

**Asl sharh bilan raqamlar nega farq qiladi**: 3D koordinataga moslash uchun model faqat uchta xususiyatni ishlatadi (uzunlik · balandlik · qalinlik); asl sharhda diagonal uzunlik ham qo‘shilgan, ya’ni to‘rtta xususiyat bor.

## Maʼlumot

Kaggle «Fish market» (Aung Pyae, CC BY 4.0), fish.csv soddalashtirilgan nusxasi (Park Haeseon, «Yakka o‘zi o‘rganamiz mashinaviy va chuqur o‘qitish+», Hanbit Media, 2020). Og‘irligi 0 bo‘lgan bitta qator olib tashlandi: 158 ta, 7 tur: dorada 35, parkiya 11, bass 56, shimoliy shuka 17, roach 19, muzqaymoq baliq 14, oq baliq 6. O‘quv 118 · sinov 40 (tur nisbati saqlangan).

## Qismlar (0-komiks + 10 qism, 40 replika)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komiksda vaziyat | Doktorning vazifasi → sinov qog‘ozini ko‘z ostidan ko‘rayotgan AbaBot → Meva pashshasining muhri → uchta o‘lchagich uch o‘qqa aylanadi |
| 1 | Kirish: bitta baliq, bitta nuqta | **3D** 158 ta nuqta bulutu, etti tur rangi, avval natija |
| 2 | Loyihalash: muhrlangan sinov qog‘ozi | **3D** oʻqitish/imtihon ajratish → k jadvali → 20 ta boʻlinish |
| 3 | Aniqlik — pog‘ona, yo‘qotish — nishab | w1 kesimi: pog‘ona to‘g‘ri javobi va cross-entropy |
| 4 | Yo‘qotish kosasi va gradiyent tushishi | **3D** kosa va dumalayotgan to‘p, nishon benzetmasi |
| 5 | O‘rganish tezligi: necha klik burash | **3D** oʻrganish tezligi 1 · 10 · 30 yoʻli → yoʻqotish egri chizigʻi → 20 ta boʻlinish |
| 6 | Paket · epoxa | Paket 1 · 16 · 118, 2 000 aylanishda yoʻqotish |
| 7 | Dastakni qayta burash | C 0.01–1000, nisbat o‘zgaruvchisi, tebranish zonasi |
| 8 | Bir nechta ustoz: ansambl | **3D** sinov 40 baliq hukmlari va jadval ustunlari → ansambl ustunlari |
| 9 | Xronologiya va natijalar | **3D** xronologiya, qatlamlar bo‘yicha natijalar jadvali |
| 10 | Xulosa va narx | **3D** to‘rt qatlam |

## Papka

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

Qayta yaratish: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Rasmlar: `images/cover.webp`, `images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp` joylang va `build_page.py` ni qayta ishga tushiring.

## Manba

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa va boshq., «Scikit-learn: Machine Learning in Python», *JMLR* 12, 2011
- Rasmlar: personaj to‘plami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# 3D-лаборатория ассистента Хару · EP.12 — Калибровка на рыбном рынке

> Скорость обучения · батч · эпохи и ансамбли. 158 рыб наносятся по осям длины · высоты · толщины; приняв задание Доктора и **запечатав тест**, по очереди проходим четыре слоя оптимизации (раскладка · веса · ручка · объединение).

- Страница: `index.html` (GitHub Pages, один файл)
- Исходный разбор: [Fish Market Lab «Ключевые понятия машинного обучения 2»](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — его основное содержание пересобрано в формате 3D-лаборатории Хару, числа пересчитаны.
- Ведущие: ассистент Хару · Доктор (задание · судья) · Исследователь-дрозофила (сомнение) · АбаБот (уверенность); хозяева осей X1 · X2 · X3 (силуэты)
- Вопрос: **насколько поднимается результат после настройки и можно ли ему верить?**

## Язык

Этот выпуск доступен на корейском оригинале и на шести переводах.

- Выбор: в меню вверху страницы — выпадающий список 🌐 Язык или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, страница переходит на соответствующую языковую версию. Если открыт адрес перевода, он остаётся как есть.
- Можно дописать в конце адреса `?lang=en` и т. п., чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые цифры (среднее по 20 разбиениям, random_state 0–19)

| Ключевые числа | Значение на экране | Исходное значение из кода воспроизведения |
|---|---|---|
| Подгонка при выборе k по тесту | **+4.9%p** | 82.0% против 77.1% при k, выбранном перекрёстной проверкой |
| Ручка регуляризации C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (переменная-отношение добавляет +1.0 п.п.) |
| Одно дерево → лес из 100 деревьев (бэггинг) | **+3.2%p** | 73.2% → 76.4% |

Прочие значения: на репрезентативном разбиении (42) скорость обучения 10 даёт 85.0% и лучший результат → среднее по двадцати 77.6% (скорость 1 — 81.6%) · репрезентативное разбиение: одно дерево 82.5% > лес 77.5% · стекинг 84.8% < настроенная логистическая 86.2% · дно чаши плотва против окуня: потери 0.276 (доля верных 87.5%) · потери полного батча за 100 кругов 1.04

**Почему числа отличаются от исходного разбора**: чтобы уместиться в 3D-координаты, модель использует только три признака (длина · высота · толщина); в исходном разборе — четыре, включая диагональ.

## данные

Kaggle «Fish market» (Aung Pyae, CC BY 4.0), очищенный fish.csv (Пак Хэсон, «Изучаем машинное и глубокое обучение самостоятельно+», Hanbit Media, 2020). Удалена одна строка с весом 0; осталось 158 рыб, 7 видов: лещ-дорада 35, пархия 11, окунь 56, щука 17, плотва 19, корюшка 14, белорыбица 6. Обучение 118 · тест 40 (сохранена доля видов).

## Части (комикс 0 + 10 частей, 40 реплик)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Задание Доктора → АбаБот подглядывает в тест → Дрозофила запечатывает → три линейки становятся тремя осями |
| 1 | Вступление: одна рыба, одна точка | **3D** облако 158 точек, цвета семи видов, сначала результат |
| 2 | Раскладка: запечатанный тест | **3D** разделение на обучение/тест → таблица k → 20 разбиений |
| 3 | Точность — ступенька, потери — склон | Срез по w1: ступенчатая точность и кросс-энтропия |
| 4 | Чаша потерь и градиентный спуск | **3D** чаша и катящийся шарик, аналогия с мишенью |
| 5 | Скорость обучения: на сколько щелчков крутить | **3D** траектории при скорости обучения 1 · 10 · 30 → кривые потерь → 20 разбиений |
| 6 | Батч · эпохи | Пакеты 1 · 16 · 118, потери за 2 000 проходов |
| 7 | Ещё раз покрутим ручку | C 0.01–1000, переменная-отношение, полоса разброса |
| 8 | Много наставников: ансамбль | **3D** предсказания 40 рыб в тесте, столбцы голосов → столбцы ансамбля |
| 9 | Хронология и результаты | **3D** хронология, таблица результатов по слоям |
| 10 | Итоги и цена | **3D** четыре слоя |

## Папка

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

Пересборка: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Рисунки: положите `images/cover.webp`, `images/comic/c1_task.webp`, `c2_peek.webp`, `c3_seal.webp`, `c4_axes.webp` и снова запустите `build_page.py`.

## Источник

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa et al., «Scikit-learn: Machine Learning in Python», *JMLR* 12, 2011
- Рисунки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm 3 chiều của trợ lý Haru · Tập 12 — Hiệu chỉnh quầy cá

> Tốc độ học · batch · epoch và tổ hợp. Chấm 158 con cá lên ba trục chiều dài · chiều cao · độ dày, nhận nhiệm vụ từ tiến sĩ, **niêm phong bài kiểm tra** rồi quay lần lượt bốn lớp (thiết kế khung · trọng số · núm điều chỉnh · kết hợp).

- Trang: `index.html` (GitHub Pages, một tệp)
- Giải thích gốc: [Phòng nghiên cứu Fish Market «Khái niệm cốt lõi học máy 2»](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — dựng lại nội dung chính theo hình thức phòng thí nghiệm 3 chiều của Haru và tính lại số liệu.
- Nhân vật: trợ lý Haru · tiến sĩ (nhiệm vụ · trọng tài) · Ruồi giấm (hoài nghi) · AbaBot (tự tin), chủ các trục X1 · X2 · X3 (bóng đen)
- Câu hỏi: **Tinh chỉnh làm điểm tăng bao nhiêu, và điểm đó có đáng tin không?**

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và sáu bản tiếng nước ngoài.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được ghi nhớ trên trình duyệt.
- Tự chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu mở bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Các con số chính (trung bình 20 lần chia, random_state 0~19)

| Con số chính | Giá trị trên màn hình | Giá trị gốc từ mã tái lập |
|---|---|---|
| Phồng khi chọn k bằng cách nhìn bài kiểm tra | **+4.9%p** | 82.0% so với 77.1% khi chọn k bằng kiểm định chéo |
| Núm điều chỉnh C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (biến tỉ lệ +1.0 điểm phần trăm) |
| Một cây → rừng 100 cây (bagging) | **+3.2%p** | 73.2% → 76.4% |

Giá trị khác: trên phân chia đại diện (42), tốc độ học 10 đạt 85.0% nhất → trung bình hai mươi lần 77.6% (tốc độ học 1 là 81.6%) · phân chia đại diện một cây 82.5% > rừng 77.5% · stacking 84.8% < logistic đã tinh chỉnh 86.2% · cá rô vs cá vược đáy bát mất mát 0.276 (tỉ lệ đúng 87.5%) · batch toàn bộ 100 vòng mất mát 1.04

**Vì sao số khác bản gốc**: để khớp tọa độ 3D, mô hình chỉ dùng ba đặc trưng (chiều dài · chiều cao · độ dày) (bản gốc dùng bốn, gồm cả chiều dài đường chéo).

## Dữ liệu

Kaggle "Fish market" (Aung Pyae, CC BY 4.0), bản tóm tắt fish.csv (Park Haeseon, 『Tự học machine learning + deep learning』, Hanbit Media, 2020). Bỏ một dòng có khối lượng 0, còn 158 con, bảy loài: cá tráp biển 35, Parkia 11, cá vược 56, cá chó sông 17, cá rô 19, cá bạc 14, cá trắng 6. Học 118 · thi 40 (giữ tỉ lệ loài).

## Các phần (truyện tranh 0 + 10 phần, 40 lời thoại)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống qua truyện tranh | Nhiệm vụ của tiến sĩ → AbaBot liếc bài kiểm tra → Ruồi giấm niêm phong → ba thước thành ba trục |
| 1 | Mở đầu: một con cá, một chấm | **3D** đám mây 158 chấm, màu bảy loài, kết quả trước |
| 2 | Thiết kế khung: bài kiểm tra niêm phong | **3D** Tách tập học/kiểm tra → bảng k → 20 lần chia |
| 3 | Độ chính xác là bậc thang, mất mát là dốc | Mặt cắt w1: bậc thang tỉ lệ đúng và cross-entropy |
| 4 | Bát mất mát và hạ gradient | **3D** bát và quả bóng lăn, ví dụ bia ngắm |
| 5 | Tốc độ học: vặn mấy nấc | **3D** Đường đi với tốc độ học 1 · 10 · 30 → đường cong mất mát → 20 lần chia |
| 6 | Batch · epoch | Batch 1 · 16 · 118, mất mát sau 2.000 vòng |
| 7 | Vặn núm lại | C 0.01~1000, biến tỉ lệ, dải dao động |
| 8 | Nhiều thầy hướng dẫn: tổ hợp | **3D** phán đoán và bảng phiếu của 40 con bài kiểm tra → thanh tổ hợp |
| 9 | Dòng thời gian và kết quả | **3D** dòng thời gian, bảng kết quả theo lớp |
| 10 | Tổng kết và cái giá | **3D** bốn lớp |

## Thư mục

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

Tạo lại: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Hình: đặt `images/cover.webp`, `images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp` rồi chạy lại `build_page.py`.

## Nguồn

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa và cộng sự, "Scikit-learn: Machine Learning in Python", *JMLR* 12, 2011
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Yordamchi Haru uch o‘lchamli laboratoriyasi · EP.12 — Baliq do‘koni nolini topish

> O‘rganish tezligi, paket va epoxa hamda ansambl. 158 ta baliqni uzunlik · balandlik · qalinlik o‘qlariga joylaymiz, Doktor topshirig‘ini olamiz va **sinov qog‘ozini muhrlangan holda** optimallashtirishning to‘rt qatlamini (loyihalash · vazn · dastak · birlashtirish) ketma-ket ishga tushiramiz.

- Sahifa: `index.html` (GitHub Pages, bitta fayl)
- Asl sharh: [Fish Market tadqiqot xonasi «Mashinaviy o‘qitishning asosiy tushunchalari 2»](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — uning asosiy mazmuni Haruning uch o‘lchamli laboratoriya shaklida qayta yozildi, raqamlar yangidan hisoblandi.
- Ishtirokchilar: yordamchi Haru · Doktor (topshiriq · hakam) · Meva pashshasi tadqiqotchisi (shubha) · AbaBot (ishonch); o‘qlar egalari X1 · X2 · X3 (siluet)
- Savol: **sozlash bilan ball qancha ko‘tariladi va bu ballga ishonsa bo‘ladimi?**

## Til

Bu seriya koreyscha asl nusxasi va 6 ta chet tilidagi nusxada ko‘riladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro‘yxatidan yoki pastki o‘ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi kirganda brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha tildagi nusxaga o‘tiladi. Tarjima manzili bilan kirsangiz, o‘zi ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Tilli nusxa fayllari `nom.til_kodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar (20 ta boʻlinish oʻrtachasi, random_state 0~19)

| Asosiy raqamlar | Ekrandagi qiymat | Takrorlash kodidagi asl qiymat |
|---|---|---|
| Sinov qog‘ozi ko‘rib k tanlaganda shishish | **+4.9%p** | 82.0% va kross-validatsiya bilan tanlangan k 77.1% |
| Muntazamlashtirish dastagi C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (nisbat o‘zgaruvchisi +1.0%p) |
| Bitta daraxt → 100 daraxtli o‘rmon (bagging) | **+3.2%p** | 73.2% → 76.4% |

Boshqa qiymatlar: vakillik bo‘lish (42) da o‘rganish tezligi 10 85.0% bilan 1-o‘rin → yigirma marta o‘rtacha 77.6% (o‘rganish tezligi 1 da 81.6%) · vakillik bo‘lishda bitta daraxt 82.5% > o‘rmon 77.5% · stacking 84.8% < sozlangan logistik 86.2% · roach va bass yo‘qotish kosasi tubi 0.276 (to‘g‘ri javob 87.5%) · to‘liq paket 100 aylana yo‘qotishi 1.04

**Asl sharh bilan raqamlar nega farq qiladi**: 3D koordinataga moslash uchun model faqat uchta xususiyatni ishlatadi (uzunlik · balandlik · qalinlik); asl sharhda diagonal uzunlik ham qo‘shilgan, ya’ni to‘rtta xususiyat bor.

## Maʼlumot

Kaggle «Fish market» (Aung Pyae, CC BY 4.0), fish.csv soddalashtirilgan nusxasi (Park Haeseon, «Yakka o‘zi o‘rganamiz mashinaviy va chuqur o‘qitish+», Hanbit Media, 2020). Og‘irligi 0 bo‘lgan bitta qator olib tashlandi: 158 ta, 7 tur: dorada 35, parkiya 11, bass 56, shimoliy shuka 17, roach 19, muzqaymoq baliq 14, oq baliq 6. O‘quv 118 · sinov 40 (tur nisbati saqlangan).

## Qismlar (0-komiks + 10 qism, 40 replika)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komiksda vaziyat | Doktorning vazifasi → sinov qog‘ozini ko‘z ostidan ko‘rayotgan AbaBot → Meva pashshasining muhri → uchta o‘lchagich uch o‘qqa aylanadi |
| 1 | Kirish: bitta baliq, bitta nuqta | **3D** 158 ta nuqta bulutu, etti tur rangi, avval natija |
| 2 | Loyihalash: muhrlangan sinov qog‘ozi | **3D** oʻqitish/imtihon ajratish → k jadvali → 20 ta boʻlinish |
| 3 | Aniqlik — pog‘ona, yo‘qotish — nishab | w1 kesimi: pog‘ona to‘g‘ri javobi va cross-entropy |
| 4 | Yo‘qotish kosasi va gradiyent tushishi | **3D** kosa va dumalayotgan to‘p, nishon benzetmasi |
| 5 | O‘rganish tezligi: necha klik burash | **3D** oʻrganish tezligi 1 · 10 · 30 yoʻli → yoʻqotish egri chizigʻi → 20 ta boʻlinish |
| 6 | Paket · epoxa | Paket 1 · 16 · 118, 2 000 aylanishda yoʻqotish |
| 7 | Dastakni qayta burash | C 0.01–1000, nisbat o‘zgaruvchisi, tebranish zonasi |
| 8 | Bir nechta ustoz: ansambl | **3D** sinov 40 baliq hukmlari va jadval ustunlari → ansambl ustunlari |
| 9 | Xronologiya va natijalar | **3D** xronologiya, qatlamlar bo‘yicha natijalar jadvali |
| 10 | Xulosa va narx | **3D** to‘rt qatlam |

## Papka

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

Qayta yaratish: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Rasmlar: `images/cover.webp`, `images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp` joylang va `build_page.py` ni qayta ishga tushiring.

## Manba

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa va boshq., «Scikit-learn: Machine Learning in Python», *JMLR* 12, 2011
- Rasmlar: personaj to‘plami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Assistant Haru's 3D Lab · EP.12 — Fish Market Zero-Point Calibration

> Learning rate, batch, epochs, and ensembles. Plot 158 fish on length, height, and width axes, take the Doctor's assignment, and turn the four layers of calibration (setup, weights, knobs, combining) in turn **with the test set sealed**.

- Page: `index.html` (GitHub Pages, one file)
- Original explainer: [Fish Market Lab, "Core Machine Learning Concepts 2"](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — its main content rebuilt in Haru's 3D lab format, with numbers recalculated.
- Cast: Assistant Haru · the Doctor (assignments and judge) · the Fruit Fly Researcher (skeptic) · AbaBot (confident); the axis owners X1 · X2 · X3 (silhouettes)
- Question: **How much does tuning raise the score, and can that score be trusted?**

## Language

This series is available in Korean (original) and six translations.

- To choose: use the 🌐 language selector in the top menu, or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on your first visit to the Korean page, if your browser language is supported, it switches to that language version. Opening a translated URL keeps it as is.
- Add `?lang=en` (or another code) to the end of the URL to open that language directly.
- Language files are named `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers (20-split average, random_state 0–19)

| Key numbers | Value on screen | Original value from reproduction code |
|---|---|---|
| Inflation when choosing k on the test set | **+4.9%p** | 82.0% vs 77.1% for k chosen by cross-validation |
| Regularization knob C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (ratio feature adds +1.0 point) |
| Single tree → 100-tree forest (bagging) | **+3.2%p** | 73.2% → 76.4% |

Other values: on the representative split (42), a learning rate of 10 wins at 85.0% → twenty-split average 77.6% (a learning rate of 1 gets 81.6%) · on the representative split a single tree 82.5% > forest 77.5% · stacking 84.8% < tuned logistic regression 86.2% · roach vs. perch loss bowl bottom 0.276 (accuracy 87.5%) · full-batch loss after 100 epochs 1.04

**Why the numbers differ from the original explainer**: to fit the 3D coordinates, the model uses only three features (length, height, width). The original explainer used four, adding the diagonal length.

## Data

Kaggle "Fish market" (Aung Pyae, CC BY 4.0), cleaned fish.csv (Park Haesun, 『Hands-On Machine Learning+Deep Learning』, Hanbit Media, 2020). Removing one row with weight 0 leaves 158 fish in 7 species: Bream 35, Parkia 11, Perch 56, Pike 17, Roach 19, Smelt 14, Whitefish 6. Training 118 · test 40 (species ratios preserved).

## Parts (comic 0 + 10 parts, 40 lines)

| # | Part | Scene |
|---|---|---|
| 0 | The situation in comics | The Doctor's assignment → AbaBot peeks at the test set → the Fruit Fly seals it → three rulers become three axes |
| 1 | Intro: one fish, one dot | **3D** 158-fish point cloud, seven species colors, results first |
| 2 | Setting up the board: a sealed test set | **3D** training/test split → k table → 20 splits |
| 3 | Accuracy is steps, loss is a slope | w1 cross-section: step-shaped accuracy vs cross-entropy |
| 4 | The loss bowl and gradient descent | **3D** bowl and rolling ball, bullseye analogy |
| 5 | Learning rate: how many clicks to turn | **3D** learning rates 1, 10, 30 paths → loss curves → 20 splits |
| 6 | Batch and epochs | Batch 1 · 16 · 118, loss over 2,000 rounds |
| 7 | Turning the knob again | C 0.01–1000, ratio feature, wobble band |
| 8 | Many mentors: an ensemble | **3D** 40 test fish verdicts and vote bars → ensemble bars |
| 9 | Timeline and results | **3D** timeline, results table by layer |
| 10 | Summary and the cost | **3D** four layers |

## Folder

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

To rebuild: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Images: place `images/cover.webp`, `images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp`, then re-run `build_page.py`.

## Sources

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa et al., "Scikit-learn: Machine Learning in Python", *JMLR* 12, 2011
- Artwork: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 助手哈鲁的三维实验室 · EP.12 — 鱼市场校准

> 学习率·批次·轮次与集成。把158条鱼按长 · 高 · 厚三轴标出，接受博士的任务，**密封试卷**，依次转动优化的四层（设计图纸 · 权重 · 旋钮 · 组合）。

- 页面：`index.html`（GitHub Pages，单文件）
- 原版解说：[Fish Market 实验室「机器学习核心概念 2」](https://adminmrobo.github.io/fish_market_learning_epoch_etc/)——以哈鲁的三维实验室形式重新构建其主要内容，并重新计算了数字。
- 角色：助手哈鲁 · 博士（任务与裁判）· 果蝇研究员（怀疑）· 算盘宝（确信）；坐标轴主人 X1 · X2 · X3（剪影）
- 问题：**调参能让分数提高多少？这个分数值得信赖吗？**

## 语言

本系列有韩语原版和6个外语版本。

- 选择方法：在页面顶部菜单的🌐语言选择框或右下角的🌐横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次访问韩语页面时，如果浏览器语言是受支持的语言，会跳转到该语言版本。通过翻译版地址进入时则直接打开。
- 在地址末尾加上`?lang=en`这样的参数，即可直接以该语言打开。
- 语言版文件名的格式为`名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字（分割20次平均，random_state 0~19）

| 核心数字 | 页面值 | 复现代码原值 |
|---|---|---|
| 看试卷选k时的虚高 | **+4.9%p** | 82.0% vs 交叉验证选的k 77.1% |
| 正则化旋钮C（1 → 1000） | **+5.6%p** | 80.6% → 86.2%（比例变量为+1.0个百分点） |
| 单棵树 → 100棵树森林（Bagging） | **+3.2%p** | 73.2% → 76.4% |

其他数值：代表分割(42)中学习率10以85.0%居第一 → 二十次平均77.6%（学习率1为81.6%）· 代表分割中单棵树82.5% > 森林77.5% · 堆叠84.8% < 调参逻辑回归86.2% · 拟鲤 vs 鲈鱼损失碗底0.276（准确率87.5%）· 全批次100轮损失1.04

**与原版解说数字不同的原因**：为了对应三维坐标，模型只使用三个特征（长 · 高 · 厚）（原版解说使用包括对角线长度在内的四个特征）。

## 数据

Kaggle "Fish market"（Aung Pyae，CC BY 4.0），整理版 fish.csv（Park Haeseon，《一个人学习机器学习+深度学习》，Hanbit Media，2020）。去掉一行重量为0的数据后为158条，7个品种：鲷鱼35、Parkia鱼11、鲈鱼56、梭子鱼17、拟鲤19、银鱼14、白鱼6。学习118 · 试卷40（保持品种比例）。

## 段落（第0段漫画 + 10段，台词40句）

| # | 段落 | 场景 |
|---|---|---|
| 0 | 漫画看情况 | 博士的任务 → 偷看试卷的算盘宝 → 果蝇的密封 → 三把尺变成三根轴 |
| 1 | 开场：一条鱼，一个点 | **3D** 158条鱼的点云，七种品种颜色，先给结果 |
| 2 | 图纸设计：密封的试卷 | **3D** 学习/试卷分离 → k表 → 分割20次 |
| 3 | 准确率是台阶，损失是斜坡 | w1截面：台阶式准确率与交叉熵 |
| 4 | 损失碗与梯度下降 | **3D** 碗与滚动的球，靶子比喻 |
| 5 | 学习率：拧几格？ | **3D** 学习率1 · 10 · 30路径 → 损失曲线 → 分割20次 |
| 6 | 批次 · 轮次 | 批次1 · 16 · 118，2,000轮损失 |
| 7 | 再次转动旋钮 | C 0.01~1000，比例变量，波动带 |
| 8 | 多位指导老师：集成 | **3D** 试卷40条的投票与表柱 → 集成柱状图 |
| 9 | 年表与结果 | **3D** 年表，各层结果表 |
| 10 | 总结与代价 | **3D** 四层 |

## 文件夹

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

重新生成：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

图片：放入`images/cover.webp`、`images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp`后重新运行`build_page.py`。

## 出处

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa 等，"Scikit-learn: Machine Learning in Python"，*JMLR* 12, 2011
- 图片：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# 助手ハルの3次元実験室 · EP.12 — 魚市場の照準合わせ

> 学習率・バッチ・エポックとアンサンブル。魚158匹を長さ・高さ・厚さの3軸に打ち、博士の課題を受けて**答案を封印したまま**、最適化の4段階（盤づくり・重み・つまみ・結合）を順に回します。

- ページ：`index.html`（GitHub Pages、1ファイル）
- 元の解説：[Fish Market研究室「機械学習の核心概念2」](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — その主要な内容をハルの3次元実験室の形式で組み直し、数字を新たに計算しました。
- 進行：助手ハル · 博士（課題・審判）· ショウジョウバエ研究員（疑い）· アバボット（確信）、軸の持ち主 X1 · X2 · X3（シルエット）
- 問い：**チューニングで点数はどれだけ上がり、その点数は信頼できるのか？**

## 言語

このシリーズは韓国語の原本と、外国語版6つで見られます。

- 選び方：画面最上部のメニューの 🌐 言語選択ボックスか、右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替：韓国語のページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版へ移ります。翻訳版のアドレスから入ればそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐに開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主な数字（分割20回の平均、random_state 0〜19）

| 主な数字 | 画面の値 | 再現コードの元の値 |
|---|---|---|
| 答案を見て k を選んだときのふくらみ | **+4.9%p** | 82.0% vs 交差検証で選んだ k 77.1% |
| 規制のつまみ C（1 → 1000） | **+5.6%p** | 80.6% → 86.2%（比率変数は +1.0%p） |
| 木1本 → 森100本（バギング） | **+3.2%p** | 73.2% → 76.4% |

Boshqa qiymatlar: vakillik bo‘lish (42) da o‘rganish tezligi 10 85.0% bilan 1-o‘rin → yigirma marta o‘rtacha 77.6% (o‘rganish tezligi 1 da 81.6%) · vakillik bo‘lishda bitta daraxt 82.5% > o‘rmon 77.5% · stacking 84.8% < sozlangan logistik 86.2% · roach va bass yo‘qotish kosasi tubi 0.276 (to‘g‘ri javob 87.5%) · to‘liq paket 100 aylana yo‘qotishi 1.04

**元の解説と数字が違う理由**：3D座標に合わせるため、モデルは3つの特徴量（長さ・高さ・厚さ）だけを使います（元の解説は対角線の長さまで4つの特徴量を使用）。

## データ

Kaggle "Fish market"（Aung Pyae、CC BY 4.0）、整理版 fish.csv（パク・ヘソン、『独学する機械学習+深層学習』、Hanbit Media、2020）。重さ0の1行を除き158匹、7魚種：タイ 35、パーキア 11、スズキ 56、カワカマス 17、ローチ 19、ワカサギ 14、ホワイトフィッシュ 6。学習118 · 試験40（魚種の比率を維持）。

## パート（0番の漫画 + 10項目、せりふ40）

| # | パート | 場面 |
|---|---|---|
| 0 | 漫画で見る状況 | 博士の課題 → 答案を盗み見るアバボット → ショウジョウバエの封印 → 物差し3本が軸3本に |
| 1 | 導入：魚1匹、点1つ | **3D** 158匹の点雲、7魚種の色、結果を先に |
| 2 | 盤づくり：封印された答案 | **3D** 学習/答案の分離 → k の表 → 分割20回 |
| 3 | 正解率は階段、損失は坂 | w1 の断面：階段の正解率と交差エントロピー |
| 4 | 損失のお椀と勾配降下法 | **3D** お椀と転がるボール、的のたとえ |
| 5 | 学習率：何クリック回すか | **3D** 学習率 1 · 10 · 30 の経路 → 損失の曲線 → 分割20回 |
| 6 | バッチ・エポック | バッチ 1 · 16 · 118、2,000周の損失 |
| 7 | つまみを回し直す | C 0.01〜1000、比率変数、揺れの帯 |
| 8 | 先輩たちが大勢：アンサンブル | **3D** 答案40匹の判定・票の棒 → アンサンブルの棒 |
| 9 | 年表と結果 | **3D** 年表、層ごとの結果の表 |
| 10 | まとめと代償 | **3D** 4段階 |

## フォルダ

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

作り直す：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

絵：`images/cover.webp`、`images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp` を入れて `build_page.py` を再実行します。

## 出典

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa 他、"Scikit-learn: Machine Learning in Python"、*JMLR* 12、2011
- 絵：キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Yordamchi Haru uch o‘lchamli laboratoriyasi · EP.12 — Baliq do‘koni nolini topish

> O‘rganish tezligi, paket va epoxa hamda ansambl. 158 ta baliqni uzunlik · balandlik · qalinlik o‘qlariga joylaymiz, Doktor topshirig‘ini olamiz va **sinov qog‘ozini muhrlangan holda** optimallashtirishning to‘rt qatlamini (loyihalash · vazn · dastak · birlashtirish) ketma-ket ishga tushiramiz.

- Sahifa: `index.html` (GitHub Pages, bitta fayl)
- Asl sharh: [Fish Market tadqiqot xonasi «Mashinaviy o‘qitishning asosiy tushunchalari 2»](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — uning asosiy mazmuni Haruning uch o‘lchamli laboratoriya shaklida qayta yozildi, raqamlar yangidan hisoblandi.
- Ishtirokchilar: yordamchi Haru · Doktor (topshiriq · hakam) · Meva pashshasi tadqiqotchisi (shubha) · AbaBot (ishonch); o‘qlar egalari X1 · X2 · X3 (siluet)
- Savol: **sozlash bilan ball qancha ko‘tariladi va bu ballga ishonsa bo‘ladimi?**

## Til

Bu seriya koreyscha asl nusxasi va 6 ta chet tilidagi nusxada ko‘riladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro‘yxatidan yoki pastki o‘ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi kirganda brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha tildagi nusxaga o‘tiladi. Tarjima manzili bilan kirsangiz, o‘zi ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Tilli nusxa fayllari `nom.til_kodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar (20 ta boʻlinish oʻrtachasi, random_state 0~19)

| Asosiy raqamlar | Ekrandagi qiymat | Takrorlash kodidagi asl qiymat |
|---|---|---|
| Sinov qog‘ozi ko‘rib k tanlaganda shishish | **+4.9%p** | 82.0% va kross-validatsiya bilan tanlangan k 77.1% |
| Muntazamlashtirish dastagi C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (nisbat o‘zgaruvchisi +1.0%p) |
| Bitta daraxt → 100 daraxtli o‘rmon (bagging) | **+3.2%p** | 73.2% → 76.4% |

Boshqa qiymatlar: vakillik bo‘lish (42) da o‘rganish tezligi 10 85.0% bilan 1-o‘rin → yigirma marta o‘rtacha 77.6% (o‘rganish tezligi 1 da 81.6%) · vakillik bo‘lishda bitta daraxt 82.5% > o‘rmon 77.5% · stacking 84.8% < sozlangan logistik 86.2% · roach va bass yo‘qotish kosasi tubi 0.276 (to‘g‘ri javob 87.5%) · to‘liq paket 100 aylana yo‘qotishi 1.04

**Asl sharh bilan raqamlar nega farq qiladi**: 3D koordinataga moslash uchun model faqat uchta xususiyatni ishlatadi (uzunlik · balandlik · qalinlik); asl sharhda diagonal uzunlik ham qo‘shilgan, ya’ni to‘rtta xususiyat bor.

## Maʼlumot

Kaggle «Fish market» (Aung Pyae, CC BY 4.0), fish.csv soddalashtirilgan nusxasi (Park Haeseon, «Yakka o‘zi o‘rganamiz mashinaviy va chuqur o‘qitish+», Hanbit Media, 2020). Og‘irligi 0 bo‘lgan bitta qator olib tashlandi: 158 ta, 7 tur: dorada 35, parkiya 11, bass 56, shimoliy shuka 17, roach 19, muzqaymoq baliq 14, oq baliq 6. O‘quv 118 · sinov 40 (tur nisbati saqlangan).

## Qismlar (0-komiks + 10 qism, 40 replika)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komiksda vaziyat | Doktorning vazifasi → sinov qog‘ozini ko‘z ostidan ko‘rayotgan AbaBot → Meva pashshasining muhri → uchta o‘lchagich uch o‘qqa aylanadi |
| 1 | Kirish: bitta baliq, bitta nuqta | **3D** 158 ta nuqta bulutu, etti tur rangi, avval natija |
| 2 | Loyihalash: muhrlangan sinov qog‘ozi | **3D** oʻqitish/imtihon ajratish → k jadvali → 20 ta boʻlinish |
| 3 | Aniqlik — pog‘ona, yo‘qotish — nishab | w1 kesimi: pog‘ona to‘g‘ri javobi va cross-entropy |
| 4 | Yo‘qotish kosasi va gradiyent tushishi | **3D** kosa va dumalayotgan to‘p, nishon benzetmasi |
| 5 | O‘rganish tezligi: necha klik burash | **3D** oʻrganish tezligi 1 · 10 · 30 yoʻli → yoʻqotish egri chizigʻi → 20 ta boʻlinish |
| 6 | Paket · epoxa | Paket 1 · 16 · 118, 2 000 aylanishda yoʻqotish |
| 7 | Dastakni qayta burash | C 0.01–1000, nisbat o‘zgaruvchisi, tebranish zonasi |
| 8 | Bir nechta ustoz: ansambl | **3D** sinov 40 baliq hukmlari va jadval ustunlari → ansambl ustunlari |
| 9 | Xronologiya va natijalar | **3D** xronologiya, qatlamlar bo‘yicha natijalar jadvali |
| 10 | Xulosa va narx | **3D** to‘rt qatlam |

## Papka

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

Qayta yaratish: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Rasmlar: `images/cover.webp`, `images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp` joylang va `build_page.py` ni qayta ishga tushiring.

## Manba

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa va boshq., «Scikit-learn: Machine Learning in Python», *JMLR* 12, 2011
- Rasmlar: personaj to‘plami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# 3D-лаборатория ассистента Хару · EP.12 — Калибровка на рыбном рынке

> Скорость обучения · батч · эпохи и ансамбли. 158 рыб наносятся по осям длины · высоты · толщины; приняв задание Доктора и **запечатав тест**, по очереди проходим четыре слоя оптимизации (раскладка · веса · ручка · объединение).

- Страница: `index.html` (GitHub Pages, один файл)
- Исходный разбор: [Fish Market Lab «Ключевые понятия машинного обучения 2»](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — его основное содержание пересобрано в формате 3D-лаборатории Хару, числа пересчитаны.
- Ведущие: ассистент Хару · Доктор (задание · судья) · Исследователь-дрозофила (сомнение) · АбаБот (уверенность); хозяева осей X1 · X2 · X3 (силуэты)
- Вопрос: **насколько поднимается результат после настройки и можно ли ему верить?**

## Язык

Этот выпуск доступен на корейском оригинале и на шести переводах.

- Выбор: в меню вверху страницы — выпадающий список 🌐 Язык или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, страница переходит на соответствующую языковую версию. Если открыт адрес перевода, он остаётся как есть.
- Можно дописать в конце адреса `?lang=en` и т. п., чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые цифры (среднее по 20 разбиениям, random_state 0–19)

| Ключевые числа | Значение на экране | Исходное значение из кода воспроизведения |
|---|---|---|
| Подгонка при выборе k по тесту | **+4.9%p** | 82.0% против 77.1% при k, выбранном перекрёстной проверкой |
| Ручка регуляризации C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (переменная-отношение добавляет +1.0 п.п.) |
| Одно дерево → лес из 100 деревьев (бэггинг) | **+3.2%p** | 73.2% → 76.4% |

Прочие значения: на репрезентативном разбиении (42) скорость обучения 10 даёт 85.0% и лучший результат → среднее по двадцати 77.6% (скорость 1 — 81.6%) · репрезентативное разбиение: одно дерево 82.5% > лес 77.5% · стекинг 84.8% < настроенная логистическая 86.2% · дно чаши плотва против окуня: потери 0.276 (доля верных 87.5%) · потери полного батча за 100 кругов 1.04

**Почему числа отличаются от исходного разбора**: чтобы уместиться в 3D-координаты, модель использует только три признака (длина · высота · толщина); в исходном разборе — четыре, включая диагональ.

## данные

Kaggle «Fish market» (Aung Pyae, CC BY 4.0), очищенный fish.csv (Пак Хэсон, «Изучаем машинное и глубокое обучение самостоятельно+», Hanbit Media, 2020). Удалена одна строка с весом 0; осталось 158 рыб, 7 видов: лещ-дорада 35, пархия 11, окунь 56, щука 17, плотва 19, корюшка 14, белорыбица 6. Обучение 118 · тест 40 (сохранена доля видов).

## Части (комикс 0 + 10 частей, 40 реплик)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Задание Доктора → АбаБот подглядывает в тест → Дрозофила запечатывает → три линейки становятся тремя осями |
| 1 | Вступление: одна рыба, одна точка | **3D** облако 158 точек, цвета семи видов, сначала результат |
| 2 | Раскладка: запечатанный тест | **3D** разделение на обучение/тест → таблица k → 20 разбиений |
| 3 | Точность — ступенька, потери — склон | Срез по w1: ступенчатая точность и кросс-энтропия |
| 4 | Чаша потерь и градиентный спуск | **3D** чаша и катящийся шарик, аналогия с мишенью |
| 5 | Скорость обучения: на сколько щелчков крутить | **3D** траектории при скорости обучения 1 · 10 · 30 → кривые потерь → 20 разбиений |
| 6 | Батч · эпохи | Пакеты 1 · 16 · 118, потери за 2 000 проходов |
| 7 | Ещё раз покрутим ручку | C 0.01–1000, переменная-отношение, полоса разброса |
| 8 | Много наставников: ансамбль | **3D** предсказания 40 рыб в тесте, столбцы голосов → столбцы ансамбля |
| 9 | Хронология и результаты | **3D** хронология, таблица результатов по слоям |
| 10 | Итоги и цена | **3D** четыре слоя |

## Папка

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

Пересборка: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Рисунки: положите `images/cover.webp`, `images/comic/c1_task.webp`, `c2_peek.webp`, `c3_seal.webp`, `c4_axes.webp` и снова запустите `build_page.py`.

## Источник

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa et al., «Scikit-learn: Machine Learning in Python», *JMLR* 12, 2011
- Рисунки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm 3 chiều của trợ lý Haru · Tập 12 — Hiệu chỉnh quầy cá

> Tốc độ học · batch · epoch và tổ hợp. Chấm 158 con cá lên ba trục chiều dài · chiều cao · độ dày, nhận nhiệm vụ từ tiến sĩ, **niêm phong bài kiểm tra** rồi quay lần lượt bốn lớp (thiết kế khung · trọng số · núm điều chỉnh · kết hợp).

- Trang: `index.html` (GitHub Pages, một tệp)
- Giải thích gốc: [Phòng nghiên cứu Fish Market «Khái niệm cốt lõi học máy 2»](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — dựng lại nội dung chính theo hình thức phòng thí nghiệm 3 chiều của Haru và tính lại số liệu.
- Nhân vật: trợ lý Haru · tiến sĩ (nhiệm vụ · trọng tài) · Ruồi giấm (hoài nghi) · AbaBot (tự tin), chủ các trục X1 · X2 · X3 (bóng đen)
- Câu hỏi: **Tinh chỉnh làm điểm tăng bao nhiêu, và điểm đó có đáng tin không?**

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và sáu bản tiếng nước ngoài.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được ghi nhớ trên trình duyệt.
- Tự chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu mở bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Các con số chính (trung bình 20 lần chia, random_state 0~19)

| Con số chính | Giá trị trên màn hình | Giá trị gốc từ mã tái lập |
|---|---|---|
| Phồng khi chọn k bằng cách nhìn bài kiểm tra | **+4.9%p** | 82.0% so với 77.1% khi chọn k bằng kiểm định chéo |
| Núm điều chỉnh C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (biến tỉ lệ +1.0 điểm phần trăm) |
| Một cây → rừng 100 cây (bagging) | **+3.2%p** | 73.2% → 76.4% |

Giá trị khác: trên phân chia đại diện (42), tốc độ học 10 đạt 85.0% nhất → trung bình hai mươi lần 77.6% (tốc độ học 1 là 81.6%) · phân chia đại diện một cây 82.5% > rừng 77.5% · stacking 84.8% < logistic đã tinh chỉnh 86.2% · cá rô vs cá vược đáy bát mất mát 0.276 (tỉ lệ đúng 87.5%) · batch toàn bộ 100 vòng mất mát 1.04

**Vì sao số khác bản gốc**: để khớp tọa độ 3D, mô hình chỉ dùng ba đặc trưng (chiều dài · chiều cao · độ dày) (bản gốc dùng bốn, gồm cả chiều dài đường chéo).

## Dữ liệu

Kaggle "Fish market" (Aung Pyae, CC BY 4.0), bản tóm tắt fish.csv (Park Haeseon, 『Tự học machine learning + deep learning』, Hanbit Media, 2020). Bỏ một dòng có khối lượng 0, còn 158 con, bảy loài: cá tráp biển 35, Parkia 11, cá vược 56, cá chó sông 17, cá rô 19, cá bạc 14, cá trắng 6. Học 118 · thi 40 (giữ tỉ lệ loài).

## Các phần (truyện tranh 0 + 10 phần, 40 lời thoại)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống qua truyện tranh | Nhiệm vụ của tiến sĩ → AbaBot liếc bài kiểm tra → Ruồi giấm niêm phong → ba thước thành ba trục |
| 1 | Mở đầu: một con cá, một chấm | **3D** đám mây 158 chấm, màu bảy loài, kết quả trước |
| 2 | Thiết kế khung: bài kiểm tra niêm phong | **3D** Tách tập học/kiểm tra → bảng k → 20 lần chia |
| 3 | Độ chính xác là bậc thang, mất mát là dốc | Mặt cắt w1: bậc thang tỉ lệ đúng và cross-entropy |
| 4 | Bát mất mát và hạ gradient | **3D** bát và quả bóng lăn, ví dụ bia ngắm |
| 5 | Tốc độ học: vặn mấy nấc | **3D** Đường đi với tốc độ học 1 · 10 · 30 → đường cong mất mát → 20 lần chia |
| 6 | Batch · epoch | Batch 1 · 16 · 118, mất mát sau 2.000 vòng |
| 7 | Vặn núm lại | C 0.01~1000, biến tỉ lệ, dải dao động |
| 8 | Nhiều thầy hướng dẫn: tổ hợp | **3D** phán đoán và bảng phiếu của 40 con bài kiểm tra → thanh tổ hợp |
| 9 | Dòng thời gian và kết quả | **3D** dòng thời gian, bảng kết quả theo lớp |
| 10 | Tổng kết và cái giá | **3D** bốn lớp |

## Thư mục

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

Tạo lại: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Hình: đặt `images/cover.webp`, `images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp` rồi chạy lại `build_page.py`.

## Nguồn

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa và cộng sự, "Scikit-learn: Machine Learning in Python", *JMLR* 12, 2011
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 3D-лаборатория ассистента Хару · EP.12 — Калибровка на рыбном рынке

> Скорость обучения · батч · эпохи и ансамбли. 158 рыб наносятся по осям длины · высоты · толщины; приняв задание Доктора и **запечатав тест**, по очереди проходим четыре слоя оптимизации (раскладка · веса · ручка · объединение).

- Страница: `index.html` (GitHub Pages, один файл)
- Исходный разбор: [Fish Market Lab «Ключевые понятия машинного обучения 2»](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — его основное содержание пересобрано в формате 3D-лаборатории Хару, числа пересчитаны.
- Ведущие: ассистент Хару · Доктор (задание · судья) · Исследователь-дрозофила (сомнение) · АбаБот (уверенность); хозяева осей X1 · X2 · X3 (силуэты)
- Вопрос: **насколько поднимается результат после настройки и можно ли ему верить?**

## Язык

Этот выпуск доступен на корейском оригинале и на шести переводах.

- Выбор: в меню вверху страницы — выпадающий список 🌐 Язык или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, страница переходит на соответствующую языковую версию. Если открыт адрес перевода, он остаётся как есть.
- Можно дописать в конце адреса `?lang=en` и т. п., чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые цифры (среднее по 20 разбиениям, random_state 0–19)

| Ключевые числа | Значение на экране | Исходное значение из кода воспроизведения |
|---|---|---|
| Подгонка при выборе k по тесту | **+4.9%p** | 82.0% против 77.1% при k, выбранном перекрёстной проверкой |
| Ручка регуляризации C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (переменная-отношение добавляет +1.0 п.п.) |
| Одно дерево → лес из 100 деревьев (бэггинг) | **+3.2%p** | 73.2% → 76.4% |

Прочие значения: на репрезентативном разбиении (42) скорость обучения 10 даёт 85.0% и лучший результат → среднее по двадцати 77.6% (скорость 1 — 81.6%) · репрезентативное разбиение: одно дерево 82.5% > лес 77.5% · стекинг 84.8% < настроенная логистическая 86.2% · дно чаши плотва против окуня: потери 0.276 (доля верных 87.5%) · потери полного батча за 100 кругов 1.04

**Почему числа отличаются от исходного разбора**: чтобы уместиться в 3D-координаты, модель использует только три признака (длина · высота · толщина); в исходном разборе — четыре, включая диагональ.

## данные

Kaggle «Fish market» (Aung Pyae, CC BY 4.0), очищенный fish.csv (Пак Хэсон, «Изучаем машинное и глубокое обучение самостоятельно+», Hanbit Media, 2020). Удалена одна строка с весом 0; осталось 158 рыб, 7 видов: лещ-дорада 35, пархия 11, окунь 56, щука 17, плотва 19, корюшка 14, белорыбица 6. Обучение 118 · тест 40 (сохранена доля видов).

## Части (комикс 0 + 10 частей, 40 реплик)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Задание Доктора → АбаБот подглядывает в тест → Дрозофила запечатывает → три линейки становятся тремя осями |
| 1 | Вступление: одна рыба, одна точка | **3D** облако 158 точек, цвета семи видов, сначала результат |
| 2 | Раскладка: запечатанный тест | **3D** разделение на обучение/тест → таблица k → 20 разбиений |
| 3 | Точность — ступенька, потери — склон | Срез по w1: ступенчатая точность и кросс-энтропия |
| 4 | Чаша потерь и градиентный спуск | **3D** чаша и катящийся шарик, аналогия с мишенью |
| 5 | Скорость обучения: на сколько щелчков крутить | **3D** траектории при скорости обучения 1 · 10 · 30 → кривые потерь → 20 разбиений |
| 6 | Батч · эпохи | Пакеты 1 · 16 · 118, потери за 2 000 проходов |
| 7 | Ещё раз покрутим ручку | C 0.01–1000, переменная-отношение, полоса разброса |
| 8 | Много наставников: ансамбль | **3D** предсказания 40 рыб в тесте, столбцы голосов → столбцы ансамбля |
| 9 | Хронология и результаты | **3D** хронология, таблица результатов по слоям |
| 10 | Итоги и цена | **3D** четыре слоя |

## Папка

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

Пересборка: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Рисунки: положите `images/cover.webp`, `images/comic/c1_task.webp`, `c2_peek.webp`, `c3_seal.webp`, `c4_axes.webp` и снова запустите `build_page.py`.

## Источник

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa et al., «Scikit-learn: Machine Learning in Python», *JMLR* 12, 2011
- Рисунки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Assistant Haru's 3D Lab · EP.12 — Fish Market Zero-Point Calibration

> Learning rate, batch, epochs, and ensembles. Plot 158 fish on length, height, and width axes, take the Doctor's assignment, and turn the four layers of calibration (setup, weights, knobs, combining) in turn **with the test set sealed**.

- Page: `index.html` (GitHub Pages, one file)
- Original explainer: [Fish Market Lab, "Core Machine Learning Concepts 2"](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — its main content rebuilt in Haru's 3D lab format, with numbers recalculated.
- Cast: Assistant Haru · the Doctor (assignments and judge) · the Fruit Fly Researcher (skeptic) · AbaBot (confident); the axis owners X1 · X2 · X3 (silhouettes)
- Question: **How much does tuning raise the score, and can that score be trusted?**

## Language

This series is available in Korean (original) and six translations.

- To choose: use the 🌐 language selector in the top menu, or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on your first visit to the Korean page, if your browser language is supported, it switches to that language version. Opening a translated URL keeps it as is.
- Add `?lang=en` (or another code) to the end of the URL to open that language directly.
- Language files are named `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers (20-split average, random_state 0–19)

| Key numbers | Value on screen | Original value from reproduction code |
|---|---|---|
| Inflation when choosing k on the test set | **+4.9%p** | 82.0% vs 77.1% for k chosen by cross-validation |
| Regularization knob C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (ratio feature adds +1.0 point) |
| Single tree → 100-tree forest (bagging) | **+3.2%p** | 73.2% → 76.4% |

Other values: on the representative split (42), a learning rate of 10 wins at 85.0% → twenty-split average 77.6% (a learning rate of 1 gets 81.6%) · on the representative split a single tree 82.5% > forest 77.5% · stacking 84.8% < tuned logistic regression 86.2% · roach vs. perch loss bowl bottom 0.276 (accuracy 87.5%) · full-batch loss after 100 epochs 1.04

**Why the numbers differ from the original explainer**: to fit the 3D coordinates, the model uses only three features (length, height, width). The original explainer used four, adding the diagonal length.

## Data

Kaggle "Fish market" (Aung Pyae, CC BY 4.0), cleaned fish.csv (Park Haesun, 『Hands-On Machine Learning+Deep Learning』, Hanbit Media, 2020). Removing one row with weight 0 leaves 158 fish in 7 species: Bream 35, Parkia 11, Perch 56, Pike 17, Roach 19, Smelt 14, Whitefish 6. Training 118 · test 40 (species ratios preserved).

## Parts (comic 0 + 10 parts, 40 lines)

| # | Part | Scene |
|---|---|---|
| 0 | The situation in comics | The Doctor's assignment → AbaBot peeks at the test set → the Fruit Fly seals it → three rulers become three axes |
| 1 | Intro: one fish, one dot | **3D** 158-fish point cloud, seven species colors, results first |
| 2 | Setting up the board: a sealed test set | **3D** training/test split → k table → 20 splits |
| 3 | Accuracy is steps, loss is a slope | w1 cross-section: step-shaped accuracy vs cross-entropy |
| 4 | The loss bowl and gradient descent | **3D** bowl and rolling ball, bullseye analogy |
| 5 | Learning rate: how many clicks to turn | **3D** learning rates 1, 10, 30 paths → loss curves → 20 splits |
| 6 | Batch and epochs | Batch 1 · 16 · 118, loss over 2,000 rounds |
| 7 | Turning the knob again | C 0.01–1000, ratio feature, wobble band |
| 8 | Many mentors: an ensemble | **3D** 40 test fish verdicts and vote bars → ensemble bars |
| 9 | Timeline and results | **3D** timeline, results table by layer |
| 10 | Summary and the cost | **3D** four layers |

## Folder

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

To rebuild: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Images: place `images/cover.webp`, `images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp`, then re-run `build_page.py`.

## Sources

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa et al., "Scikit-learn: Machine Learning in Python", *JMLR* 12, 2011
- Artwork: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 助手哈鲁的三维实验室 · EP.12 — 鱼市场校准

> 学习率·批次·轮次与集成。把158条鱼按长 · 高 · 厚三轴标出，接受博士的任务，**密封试卷**，依次转动优化的四层（设计图纸 · 权重 · 旋钮 · 组合）。

- 页面：`index.html`（GitHub Pages，单文件）
- 原版解说：[Fish Market 实验室「机器学习核心概念 2」](https://adminmrobo.github.io/fish_market_learning_epoch_etc/)——以哈鲁的三维实验室形式重新构建其主要内容，并重新计算了数字。
- 角色：助手哈鲁 · 博士（任务与裁判）· 果蝇研究员（怀疑）· 算盘宝（确信）；坐标轴主人 X1 · X2 · X3（剪影）
- 问题：**调参能让分数提高多少？这个分数值得信赖吗？**

## 语言

本系列有韩语原版和6个外语版本。

- 选择方法：在页面顶部菜单的🌐语言选择框或右下角的🌐横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次访问韩语页面时，如果浏览器语言是受支持的语言，会跳转到该语言版本。通过翻译版地址进入时则直接打开。
- 在地址末尾加上`?lang=en`这样的参数，即可直接以该语言打开。
- 语言版文件名的格式为`名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字（分割20次平均，random_state 0~19）

| 核心数字 | 页面值 | 复现代码原值 |
|---|---|---|
| 看试卷选k时的虚高 | **+4.9%p** | 82.0% vs 交叉验证选的k 77.1% |
| 正则化旋钮C（1 → 1000） | **+5.6%p** | 80.6% → 86.2%（比例变量为+1.0个百分点） |
| 单棵树 → 100棵树森林（Bagging） | **+3.2%p** | 73.2% → 76.4% |

其他数值：代表分割(42)中学习率10以85.0%居第一 → 二十次平均77.6%（学习率1为81.6%）· 代表分割中单棵树82.5% > 森林77.5% · 堆叠84.8% < 调参逻辑回归86.2% · 拟鲤 vs 鲈鱼损失碗底0.276（准确率87.5%）· 全批次100轮损失1.04

**与原版解说数字不同的原因**：为了对应三维坐标，模型只使用三个特征（长 · 高 · 厚）（原版解说使用包括对角线长度在内的四个特征）。

## 数据

Kaggle "Fish market"（Aung Pyae，CC BY 4.0），整理版 fish.csv（Park Haeseon，《一个人学习机器学习+深度学习》，Hanbit Media，2020）。去掉一行重量为0的数据后为158条，7个品种：鲷鱼35、Parkia鱼11、鲈鱼56、梭子鱼17、拟鲤19、银鱼14、白鱼6。学习118 · 试卷40（保持品种比例）。

## 段落（第0段漫画 + 10段，台词40句）

| # | 段落 | 场景 |
|---|---|---|
| 0 | 漫画看情况 | 博士的任务 → 偷看试卷的算盘宝 → 果蝇的密封 → 三把尺变成三根轴 |
| 1 | 开场：一条鱼，一个点 | **3D** 158条鱼的点云，七种品种颜色，先给结果 |
| 2 | 图纸设计：密封的试卷 | **3D** 学习/试卷分离 → k表 → 分割20次 |
| 3 | 准确率是台阶，损失是斜坡 | w1截面：台阶式准确率与交叉熵 |
| 4 | 损失碗与梯度下降 | **3D** 碗与滚动的球，靶子比喻 |
| 5 | 学习率：拧几格？ | **3D** 学习率1 · 10 · 30路径 → 损失曲线 → 分割20次 |
| 6 | 批次 · 轮次 | 批次1 · 16 · 118，2,000轮损失 |
| 7 | 再次转动旋钮 | C 0.01~1000，比例变量，波动带 |
| 8 | 多位指导老师：集成 | **3D** 试卷40条的投票与表柱 → 集成柱状图 |
| 9 | 年表与结果 | **3D** 年表，各层结果表 |
| 10 | 总结与代价 | **3D** 四层 |

## 文件夹

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

重新生成：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

图片：放入`images/cover.webp`、`images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp`后重新运行`build_page.py`。

## 出处

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa 等，"Scikit-learn: Machine Learning in Python"，*JMLR* 12, 2011
- 图片：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# 助手ハルの3次元実験室 · EP.12 — 魚市場の照準合わせ

> 学習率・バッチ・エポックとアンサンブル。魚158匹を長さ・高さ・厚さの3軸に打ち、博士の課題を受けて**答案を封印したまま**、最適化の4段階（盤づくり・重み・つまみ・結合）を順に回します。

- ページ：`index.html`（GitHub Pages、1ファイル）
- 元の解説：[Fish Market研究室「機械学習の核心概念2」](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — その主要な内容をハルの3次元実験室の形式で組み直し、数字を新たに計算しました。
- 進行：助手ハル · 博士（課題・審判）· ショウジョウバエ研究員（疑い）· アバボット（確信）、軸の持ち主 X1 · X2 · X3（シルエット）
- 問い：**チューニングで点数はどれだけ上がり、その点数は信頼できるのか？**

## 言語

このシリーズは韓国語の原本と、外国語版6つで見られます。

- 選び方：画面最上部のメニューの 🌐 言語選択ボックスか、右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替：韓国語のページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版へ移ります。翻訳版のアドレスから入ればそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐに開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主な数字（分割20回の平均、random_state 0〜19）

| 主な数字 | 画面の値 | 再現コードの元の値 |
|---|---|---|
| 答案を見て k を選んだときのふくらみ | **+4.9%p** | 82.0% vs 交差検証で選んだ k 77.1% |
| 規制のつまみ C（1 → 1000） | **+5.6%p** | 80.6% → 86.2%（比率変数は +1.0%p） |
| 木1本 → 森100本（バギング） | **+3.2%p** | 73.2% → 76.4% |

Прочие значения: на репрезентативном разбиении (42) скорость обучения 10 даёт 85.0% и лучший результат → среднее по двадцати 77.6% (скорость 1 — 81.6%) · репрезентативное разбиение: одно дерево 82.5% > лес 77.5% · стекинг 84.8% < настроенная логистическая 86.2% · дно чаши плотва против окуня: потери 0.276 (доля верных 87.5%) · потери полного батча за 100 кругов 1.04

**元の解説と数字が違う理由**：3D座標に合わせるため、モデルは3つの特徴量（長さ・高さ・厚さ）だけを使います（元の解説は対角線の長さまで4つの特徴量を使用）。

## データ

Kaggle "Fish market"（Aung Pyae、CC BY 4.0）、整理版 fish.csv（パク・ヘソン、『独学する機械学習+深層学習』、Hanbit Media、2020）。重さ0の1行を除き158匹、7魚種：タイ 35、パーキア 11、スズキ 56、カワカマス 17、ローチ 19、ワカサギ 14、ホワイトフィッシュ 6。学習118 · 試験40（魚種の比率を維持）。

## パート（0番の漫画 + 10項目、せりふ40）

| # | パート | 場面 |
|---|---|---|
| 0 | 漫画で見る状況 | 博士の課題 → 答案を盗み見るアバボット → ショウジョウバエの封印 → 物差し3本が軸3本に |
| 1 | 導入：魚1匹、点1つ | **3D** 158匹の点雲、7魚種の色、結果を先に |
| 2 | 盤づくり：封印された答案 | **3D** 学習/答案の分離 → k の表 → 分割20回 |
| 3 | 正解率は階段、損失は坂 | w1 の断面：階段の正解率と交差エントロピー |
| 4 | 損失のお椀と勾配降下法 | **3D** お椀と転がるボール、的のたとえ |
| 5 | 学習率：何クリック回すか | **3D** 学習率 1 · 10 · 30 の経路 → 損失の曲線 → 分割20回 |
| 6 | バッチ・エポック | バッチ 1 · 16 · 118、2,000周の損失 |
| 7 | つまみを回し直す | C 0.01〜1000、比率変数、揺れの帯 |
| 8 | 先輩たちが大勢：アンサンブル | **3D** 答案40匹の判定・票の棒 → アンサンブルの棒 |
| 9 | 年表と結果 | **3D** 年表、層ごとの結果の表 |
| 10 | まとめと代償 | **3D** 4段階 |

## フォルダ

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

作り直す：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

絵：`images/cover.webp`、`images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp` を入れて `build_page.py` を再実行します。

## 出典

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa 他、"Scikit-learn: Machine Learning in Python"、*JMLR* 12、2011
- 絵：キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Yordamchi Haru uch o‘lchamli laboratoriyasi · EP.12 — Baliq do‘koni nolini topish

> O‘rganish tezligi, paket va epoxa hamda ansambl. 158 ta baliqni uzunlik · balandlik · qalinlik o‘qlariga joylaymiz, Doktor topshirig‘ini olamiz va **sinov qog‘ozini muhrlangan holda** optimallashtirishning to‘rt qatlamini (loyihalash · vazn · dastak · birlashtirish) ketma-ket ishga tushiramiz.

- Sahifa: `index.html` (GitHub Pages, bitta fayl)
- Asl sharh: [Fish Market tadqiqot xonasi «Mashinaviy o‘qitishning asosiy tushunchalari 2»](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — uning asosiy mazmuni Haruning uch o‘lchamli laboratoriya shaklida qayta yozildi, raqamlar yangidan hisoblandi.
- Ishtirokchilar: yordamchi Haru · Doktor (topshiriq · hakam) · Meva pashshasi tadqiqotchisi (shubha) · AbaBot (ishonch); o‘qlar egalari X1 · X2 · X3 (siluet)
- Savol: **sozlash bilan ball qancha ko‘tariladi va bu ballga ishonsa bo‘ladimi?**

## Til

Bu seriya koreyscha asl nusxasi va 6 ta chet tilidagi nusxada ko‘riladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro‘yxatidan yoki pastki o‘ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi kirganda brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha tildagi nusxaga o‘tiladi. Tarjima manzili bilan kirsangiz, o‘zi ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Tilli nusxa fayllari `nom.til_kodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar (20 ta boʻlinish oʻrtachasi, random_state 0~19)

| Asosiy raqamlar | Ekrandagi qiymat | Takrorlash kodidagi asl qiymat |
|---|---|---|
| Sinov qog‘ozi ko‘rib k tanlaganda shishish | **+4.9%p** | 82.0% va kross-validatsiya bilan tanlangan k 77.1% |
| Muntazamlashtirish dastagi C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (nisbat o‘zgaruvchisi +1.0%p) |
| Bitta daraxt → 100 daraxtli o‘rmon (bagging) | **+3.2%p** | 73.2% → 76.4% |

Boshqa qiymatlar: vakillik bo‘lish (42) da o‘rganish tezligi 10 85.0% bilan 1-o‘rin → yigirma marta o‘rtacha 77.6% (o‘rganish tezligi 1 da 81.6%) · vakillik bo‘lishda bitta daraxt 82.5% > o‘rmon 77.5% · stacking 84.8% < sozlangan logistik 86.2% · roach va bass yo‘qotish kosasi tubi 0.276 (to‘g‘ri javob 87.5%) · to‘liq paket 100 aylana yo‘qotishi 1.04

**Asl sharh bilan raqamlar nega farq qiladi**: 3D koordinataga moslash uchun model faqat uchta xususiyatni ishlatadi (uzunlik · balandlik · qalinlik); asl sharhda diagonal uzunlik ham qo‘shilgan, ya’ni to‘rtta xususiyat bor.

## Maʼlumot

Kaggle «Fish market» (Aung Pyae, CC BY 4.0), fish.csv soddalashtirilgan nusxasi (Park Haeseon, «Yakka o‘zi o‘rganamiz mashinaviy va chuqur o‘qitish+», Hanbit Media, 2020). Og‘irligi 0 bo‘lgan bitta qator olib tashlandi: 158 ta, 7 tur: dorada 35, parkiya 11, bass 56, shimoliy shuka 17, roach 19, muzqaymoq baliq 14, oq baliq 6. O‘quv 118 · sinov 40 (tur nisbati saqlangan).

## Qismlar (0-komiks + 10 qism, 40 replika)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komiksda vaziyat | Doktorning vazifasi → sinov qog‘ozini ko‘z ostidan ko‘rayotgan AbaBot → Meva pashshasining muhri → uchta o‘lchagich uch o‘qqa aylanadi |
| 1 | Kirish: bitta baliq, bitta nuqta | **3D** 158 ta nuqta bulutu, etti tur rangi, avval natija |
| 2 | Loyihalash: muhrlangan sinov qog‘ozi | **3D** oʻqitish/imtihon ajratish → k jadvali → 20 ta boʻlinish |
| 3 | Aniqlik — pog‘ona, yo‘qotish — nishab | w1 kesimi: pog‘ona to‘g‘ri javobi va cross-entropy |
| 4 | Yo‘qotish kosasi va gradiyent tushishi | **3D** kosa va dumalayotgan to‘p, nishon benzetmasi |
| 5 | O‘rganish tezligi: necha klik burash | **3D** oʻrganish tezligi 1 · 10 · 30 yoʻli → yoʻqotish egri chizigʻi → 20 ta boʻlinish |
| 6 | Paket · epoxa | Paket 1 · 16 · 118, 2 000 aylanishda yoʻqotish |
| 7 | Dastakni qayta burash | C 0.01–1000, nisbat o‘zgaruvchisi, tebranish zonasi |
| 8 | Bir nechta ustoz: ansambl | **3D** sinov 40 baliq hukmlari va jadval ustunlari → ansambl ustunlari |
| 9 | Xronologiya va natijalar | **3D** xronologiya, qatlamlar bo‘yicha natijalar jadvali |
| 10 | Xulosa va narx | **3D** to‘rt qatlam |

## Papka

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

Qayta yaratish: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Rasmlar: `images/cover.webp`, `images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp` joylang va `build_page.py` ni qayta ishga tushiring.

## Manba

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa va boshq., «Scikit-learn: Machine Learning in Python», *JMLR* 12, 2011
- Rasmlar: personaj to‘plami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# 3D-лаборатория ассистента Хару · EP.12 — Калибровка на рыбном рынке

> Скорость обучения · батч · эпохи и ансамбли. 158 рыб наносятся по осям длины · высоты · толщины; приняв задание Доктора и **запечатав тест**, по очереди проходим четыре слоя оптимизации (раскладка · веса · ручка · объединение).

- Страница: `index.html` (GitHub Pages, один файл)
- Исходный разбор: [Fish Market Lab «Ключевые понятия машинного обучения 2»](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — его основное содержание пересобрано в формате 3D-лаборатории Хару, числа пересчитаны.
- Ведущие: ассистент Хару · Доктор (задание · судья) · Исследователь-дрозофила (сомнение) · АбаБот (уверенность); хозяева осей X1 · X2 · X3 (силуэты)
- Вопрос: **насколько поднимается результат после настройки и можно ли ему верить?**

## Язык

Этот выпуск доступен на корейском оригинале и на шести переводах.

- Выбор: в меню вверху страницы — выпадающий список 🌐 Язык или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, страница переходит на соответствующую языковую версию. Если открыт адрес перевода, он остаётся как есть.
- Можно дописать в конце адреса `?lang=en` и т. п., чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые цифры (среднее по 20 разбиениям, random_state 0–19)

| Ключевые числа | Значение на экране | Исходное значение из кода воспроизведения |
|---|---|---|
| Подгонка при выборе k по тесту | **+4.9%p** | 82.0% против 77.1% при k, выбранном перекрёстной проверкой |
| Ручка регуляризации C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (переменная-отношение добавляет +1.0 п.п.) |
| Одно дерево → лес из 100 деревьев (бэггинг) | **+3.2%p** | 73.2% → 76.4% |

Прочие значения: на репрезентативном разбиении (42) скорость обучения 10 даёт 85.0% и лучший результат → среднее по двадцати 77.6% (скорость 1 — 81.6%) · репрезентативное разбиение: одно дерево 82.5% > лес 77.5% · стекинг 84.8% < настроенная логистическая 86.2% · дно чаши плотва против окуня: потери 0.276 (доля верных 87.5%) · потери полного батча за 100 кругов 1.04

**Почему числа отличаются от исходного разбора**: чтобы уместиться в 3D-координаты, модель использует только три признака (длина · высота · толщина); в исходном разборе — четыре, включая диагональ.

## данные

Kaggle «Fish market» (Aung Pyae, CC BY 4.0), очищенный fish.csv (Пак Хэсон, «Изучаем машинное и глубокое обучение самостоятельно+», Hanbit Media, 2020). Удалена одна строка с весом 0; осталось 158 рыб, 7 видов: лещ-дорада 35, пархия 11, окунь 56, щука 17, плотва 19, корюшка 14, белорыбица 6. Обучение 118 · тест 40 (сохранена доля видов).

## Части (комикс 0 + 10 частей, 40 реплик)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Задание Доктора → АбаБот подглядывает в тест → Дрозофила запечатывает → три линейки становятся тремя осями |
| 1 | Вступление: одна рыба, одна точка | **3D** облако 158 точек, цвета семи видов, сначала результат |
| 2 | Раскладка: запечатанный тест | **3D** разделение на обучение/тест → таблица k → 20 разбиений |
| 3 | Точность — ступенька, потери — склон | Срез по w1: ступенчатая точность и кросс-энтропия |
| 4 | Чаша потерь и градиентный спуск | **3D** чаша и катящийся шарик, аналогия с мишенью |
| 5 | Скорость обучения: на сколько щелчков крутить | **3D** траектории при скорости обучения 1 · 10 · 30 → кривые потерь → 20 разбиений |
| 6 | Батч · эпохи | Пакеты 1 · 16 · 118, потери за 2 000 проходов |
| 7 | Ещё раз покрутим ручку | C 0.01–1000, переменная-отношение, полоса разброса |
| 8 | Много наставников: ансамбль | **3D** предсказания 40 рыб в тесте, столбцы голосов → столбцы ансамбля |
| 9 | Хронология и результаты | **3D** хронология, таблица результатов по слоям |
| 10 | Итоги и цена | **3D** четыре слоя |

## Папка

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

Пересборка: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Рисунки: положите `images/cover.webp`, `images/comic/c1_task.webp`, `c2_peek.webp`, `c3_seal.webp`, `c4_axes.webp` и снова запустите `build_page.py`.

## Источник

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa et al., «Scikit-learn: Machine Learning in Python», *JMLR* 12, 2011
- Рисунки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm 3 chiều của trợ lý Haru · Tập 12 — Hiệu chỉnh quầy cá

> Tốc độ học · batch · epoch và tổ hợp. Chấm 158 con cá lên ba trục chiều dài · chiều cao · độ dày, nhận nhiệm vụ từ tiến sĩ, **niêm phong bài kiểm tra** rồi quay lần lượt bốn lớp (thiết kế khung · trọng số · núm điều chỉnh · kết hợp).

- Trang: `index.html` (GitHub Pages, một tệp)
- Giải thích gốc: [Phòng nghiên cứu Fish Market «Khái niệm cốt lõi học máy 2»](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — dựng lại nội dung chính theo hình thức phòng thí nghiệm 3 chiều của Haru và tính lại số liệu.
- Nhân vật: trợ lý Haru · tiến sĩ (nhiệm vụ · trọng tài) · Ruồi giấm (hoài nghi) · AbaBot (tự tin), chủ các trục X1 · X2 · X3 (bóng đen)
- Câu hỏi: **Tinh chỉnh làm điểm tăng bao nhiêu, và điểm đó có đáng tin không?**

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và sáu bản tiếng nước ngoài.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được ghi nhớ trên trình duyệt.
- Tự chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu mở bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Các con số chính (trung bình 20 lần chia, random_state 0~19)

| Con số chính | Giá trị trên màn hình | Giá trị gốc từ mã tái lập |
|---|---|---|
| Phồng khi chọn k bằng cách nhìn bài kiểm tra | **+4.9%p** | 82.0% so với 77.1% khi chọn k bằng kiểm định chéo |
| Núm điều chỉnh C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (biến tỉ lệ +1.0 điểm phần trăm) |
| Một cây → rừng 100 cây (bagging) | **+3.2%p** | 73.2% → 76.4% |

Giá trị khác: trên phân chia đại diện (42), tốc độ học 10 đạt 85.0% nhất → trung bình hai mươi lần 77.6% (tốc độ học 1 là 81.6%) · phân chia đại diện một cây 82.5% > rừng 77.5% · stacking 84.8% < logistic đã tinh chỉnh 86.2% · cá rô vs cá vược đáy bát mất mát 0.276 (tỉ lệ đúng 87.5%) · batch toàn bộ 100 vòng mất mát 1.04

**Vì sao số khác bản gốc**: để khớp tọa độ 3D, mô hình chỉ dùng ba đặc trưng (chiều dài · chiều cao · độ dày) (bản gốc dùng bốn, gồm cả chiều dài đường chéo).

## Dữ liệu

Kaggle "Fish market" (Aung Pyae, CC BY 4.0), bản tóm tắt fish.csv (Park Haeseon, 『Tự học machine learning + deep learning』, Hanbit Media, 2020). Bỏ một dòng có khối lượng 0, còn 158 con, bảy loài: cá tráp biển 35, Parkia 11, cá vược 56, cá chó sông 17, cá rô 19, cá bạc 14, cá trắng 6. Học 118 · thi 40 (giữ tỉ lệ loài).

## Các phần (truyện tranh 0 + 10 phần, 40 lời thoại)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống qua truyện tranh | Nhiệm vụ của tiến sĩ → AbaBot liếc bài kiểm tra → Ruồi giấm niêm phong → ba thước thành ba trục |
| 1 | Mở đầu: một con cá, một chấm | **3D** đám mây 158 chấm, màu bảy loài, kết quả trước |
| 2 | Thiết kế khung: bài kiểm tra niêm phong | **3D** Tách tập học/kiểm tra → bảng k → 20 lần chia |
| 3 | Độ chính xác là bậc thang, mất mát là dốc | Mặt cắt w1: bậc thang tỉ lệ đúng và cross-entropy |
| 4 | Bát mất mát và hạ gradient | **3D** bát và quả bóng lăn, ví dụ bia ngắm |
| 5 | Tốc độ học: vặn mấy nấc | **3D** Đường đi với tốc độ học 1 · 10 · 30 → đường cong mất mát → 20 lần chia |
| 6 | Batch · epoch | Batch 1 · 16 · 118, mất mát sau 2.000 vòng |
| 7 | Vặn núm lại | C 0.01~1000, biến tỉ lệ, dải dao động |
| 8 | Nhiều thầy hướng dẫn: tổ hợp | **3D** phán đoán và bảng phiếu của 40 con bài kiểm tra → thanh tổ hợp |
| 9 | Dòng thời gian và kết quả | **3D** dòng thời gian, bảng kết quả theo lớp |
| 10 | Tổng kết và cái giá | **3D** bốn lớp |

## Thư mục

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

Tạo lại: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Hình: đặt `images/cover.webp`, `images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp` rồi chạy lại `build_page.py`.

## Nguồn

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa và cộng sự, "Scikit-learn: Machine Learning in Python", *JMLR* 12, 2011
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Phòng thí nghiệm 3 chiều của trợ lý Haru · Tập 12 — Hiệu chỉnh quầy cá

> Tốc độ học · batch · epoch và tổ hợp. Chấm 158 con cá lên ba trục chiều dài · chiều cao · độ dày, nhận nhiệm vụ từ tiến sĩ, **niêm phong bài kiểm tra** rồi quay lần lượt bốn lớp (thiết kế khung · trọng số · núm điều chỉnh · kết hợp).

- Trang: `index.html` (GitHub Pages, một tệp)
- Giải thích gốc: [Phòng nghiên cứu Fish Market «Khái niệm cốt lõi học máy 2»](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — dựng lại nội dung chính theo hình thức phòng thí nghiệm 3 chiều của Haru và tính lại số liệu.
- Nhân vật: trợ lý Haru · tiến sĩ (nhiệm vụ · trọng tài) · Ruồi giấm (hoài nghi) · AbaBot (tự tin), chủ các trục X1 · X2 · X3 (bóng đen)
- Câu hỏi: **Tinh chỉnh làm điểm tăng bao nhiêu, và điểm đó có đáng tin không?**

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và sáu bản tiếng nước ngoài.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được ghi nhớ trên trình duyệt.
- Tự chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu mở bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Các con số chính (trung bình 20 lần chia, random_state 0~19)

| Con số chính | Giá trị trên màn hình | Giá trị gốc từ mã tái lập |
|---|---|---|
| Phồng khi chọn k bằng cách nhìn bài kiểm tra | **+4.9%p** | 82.0% so với 77.1% khi chọn k bằng kiểm định chéo |
| Núm điều chỉnh C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (biến tỉ lệ +1.0 điểm phần trăm) |
| Một cây → rừng 100 cây (bagging) | **+3.2%p** | 73.2% → 76.4% |

Giá trị khác: trên phân chia đại diện (42), tốc độ học 10 đạt 85.0% nhất → trung bình hai mươi lần 77.6% (tốc độ học 1 là 81.6%) · phân chia đại diện một cây 82.5% > rừng 77.5% · stacking 84.8% < logistic đã tinh chỉnh 86.2% · cá rô vs cá vược đáy bát mất mát 0.276 (tỉ lệ đúng 87.5%) · batch toàn bộ 100 vòng mất mát 1.04

**Vì sao số khác bản gốc**: để khớp tọa độ 3D, mô hình chỉ dùng ba đặc trưng (chiều dài · chiều cao · độ dày) (bản gốc dùng bốn, gồm cả chiều dài đường chéo).

## Dữ liệu

Kaggle "Fish market" (Aung Pyae, CC BY 4.0), bản tóm tắt fish.csv (Park Haeseon, 『Tự học machine learning + deep learning』, Hanbit Media, 2020). Bỏ một dòng có khối lượng 0, còn 158 con, bảy loài: cá tráp biển 35, Parkia 11, cá vược 56, cá chó sông 17, cá rô 19, cá bạc 14, cá trắng 6. Học 118 · thi 40 (giữ tỉ lệ loài).

## Các phần (truyện tranh 0 + 10 phần, 40 lời thoại)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống qua truyện tranh | Nhiệm vụ của tiến sĩ → AbaBot liếc bài kiểm tra → Ruồi giấm niêm phong → ba thước thành ba trục |
| 1 | Mở đầu: một con cá, một chấm | **3D** đám mây 158 chấm, màu bảy loài, kết quả trước |
| 2 | Thiết kế khung: bài kiểm tra niêm phong | **3D** Tách tập học/kiểm tra → bảng k → 20 lần chia |
| 3 | Độ chính xác là bậc thang, mất mát là dốc | Mặt cắt w1: bậc thang tỉ lệ đúng và cross-entropy |
| 4 | Bát mất mát và hạ gradient | **3D** bát và quả bóng lăn, ví dụ bia ngắm |
| 5 | Tốc độ học: vặn mấy nấc | **3D** Đường đi với tốc độ học 1 · 10 · 30 → đường cong mất mát → 20 lần chia |
| 6 | Batch · epoch | Batch 1 · 16 · 118, mất mát sau 2.000 vòng |
| 7 | Vặn núm lại | C 0.01~1000, biến tỉ lệ, dải dao động |
| 8 | Nhiều thầy hướng dẫn: tổ hợp | **3D** phán đoán và bảng phiếu của 40 con bài kiểm tra → thanh tổ hợp |
| 9 | Dòng thời gian và kết quả | **3D** dòng thời gian, bảng kết quả theo lớp |
| 10 | Tổng kết và cái giá | **3D** bốn lớp |

## Thư mục

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

Tạo lại: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Hình: đặt `images/cover.webp`, `images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp` rồi chạy lại `build_page.py`.

## Nguồn

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa và cộng sự, "Scikit-learn: Machine Learning in Python", *JMLR* 12, 2011
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Assistant Haru's 3D Lab · EP.12 — Fish Market Zero-Point Calibration

> Learning rate, batch, epochs, and ensembles. Plot 158 fish on length, height, and width axes, take the Doctor's assignment, and turn the four layers of calibration (setup, weights, knobs, combining) in turn **with the test set sealed**.

- Page: `index.html` (GitHub Pages, one file)
- Original explainer: [Fish Market Lab, "Core Machine Learning Concepts 2"](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — its main content rebuilt in Haru's 3D lab format, with numbers recalculated.
- Cast: Assistant Haru · the Doctor (assignments and judge) · the Fruit Fly Researcher (skeptic) · AbaBot (confident); the axis owners X1 · X2 · X3 (silhouettes)
- Question: **How much does tuning raise the score, and can that score be trusted?**

## Language

This series is available in Korean (original) and six translations.

- To choose: use the 🌐 language selector in the top menu, or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on your first visit to the Korean page, if your browser language is supported, it switches to that language version. Opening a translated URL keeps it as is.
- Add `?lang=en` (or another code) to the end of the URL to open that language directly.
- Language files are named `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers (20-split average, random_state 0–19)

| Key numbers | Value on screen | Original value from reproduction code |
|---|---|---|
| Inflation when choosing k on the test set | **+4.9%p** | 82.0% vs 77.1% for k chosen by cross-validation |
| Regularization knob C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (ratio feature adds +1.0 point) |
| Single tree → 100-tree forest (bagging) | **+3.2%p** | 73.2% → 76.4% |

Other values: on the representative split (42), a learning rate of 10 wins at 85.0% → twenty-split average 77.6% (a learning rate of 1 gets 81.6%) · on the representative split a single tree 82.5% > forest 77.5% · stacking 84.8% < tuned logistic regression 86.2% · roach vs. perch loss bowl bottom 0.276 (accuracy 87.5%) · full-batch loss after 100 epochs 1.04

**Why the numbers differ from the original explainer**: to fit the 3D coordinates, the model uses only three features (length, height, width). The original explainer used four, adding the diagonal length.

## Data

Kaggle "Fish market" (Aung Pyae, CC BY 4.0), cleaned fish.csv (Park Haesun, 『Hands-On Machine Learning+Deep Learning』, Hanbit Media, 2020). Removing one row with weight 0 leaves 158 fish in 7 species: Bream 35, Parkia 11, Perch 56, Pike 17, Roach 19, Smelt 14, Whitefish 6. Training 118 · test 40 (species ratios preserved).

## Parts (comic 0 + 10 parts, 40 lines)

| # | Part | Scene |
|---|---|---|
| 0 | The situation in comics | The Doctor's assignment → AbaBot peeks at the test set → the Fruit Fly seals it → three rulers become three axes |
| 1 | Intro: one fish, one dot | **3D** 158-fish point cloud, seven species colors, results first |
| 2 | Setting up the board: a sealed test set | **3D** training/test split → k table → 20 splits |
| 3 | Accuracy is steps, loss is a slope | w1 cross-section: step-shaped accuracy vs cross-entropy |
| 4 | The loss bowl and gradient descent | **3D** bowl and rolling ball, bullseye analogy |
| 5 | Learning rate: how many clicks to turn | **3D** learning rates 1, 10, 30 paths → loss curves → 20 splits |
| 6 | Batch and epochs | Batch 1 · 16 · 118, loss over 2,000 rounds |
| 7 | Turning the knob again | C 0.01–1000, ratio feature, wobble band |
| 8 | Many mentors: an ensemble | **3D** 40 test fish verdicts and vote bars → ensemble bars |
| 9 | Timeline and results | **3D** timeline, results table by layer |
| 10 | Summary and the cost | **3D** four layers |

## Folder

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

To rebuild: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Images: place `images/cover.webp`, `images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp`, then re-run `build_page.py`.

## Sources

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa et al., "Scikit-learn: Machine Learning in Python", *JMLR* 12, 2011
- Artwork: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 助手哈鲁的三维实验室 · EP.12 — 鱼市场校准

> 学习率·批次·轮次与集成。把158条鱼按长 · 高 · 厚三轴标出，接受博士的任务，**密封试卷**，依次转动优化的四层（设计图纸 · 权重 · 旋钮 · 组合）。

- 页面：`index.html`（GitHub Pages，单文件）
- 原版解说：[Fish Market 实验室「机器学习核心概念 2」](https://adminmrobo.github.io/fish_market_learning_epoch_etc/)——以哈鲁的三维实验室形式重新构建其主要内容，并重新计算了数字。
- 角色：助手哈鲁 · 博士（任务与裁判）· 果蝇研究员（怀疑）· 算盘宝（确信）；坐标轴主人 X1 · X2 · X3（剪影）
- 问题：**调参能让分数提高多少？这个分数值得信赖吗？**

## 语言

本系列有韩语原版和6个外语版本。

- 选择方法：在页面顶部菜单的🌐语言选择框或右下角的🌐横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次访问韩语页面时，如果浏览器语言是受支持的语言，会跳转到该语言版本。通过翻译版地址进入时则直接打开。
- 在地址末尾加上`?lang=en`这样的参数，即可直接以该语言打开。
- 语言版文件名的格式为`名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字（分割20次平均，random_state 0~19）

| 核心数字 | 页面值 | 复现代码原值 |
|---|---|---|
| 看试卷选k时的虚高 | **+4.9%p** | 82.0% vs 交叉验证选的k 77.1% |
| 正则化旋钮C（1 → 1000） | **+5.6%p** | 80.6% → 86.2%（比例变量为+1.0个百分点） |
| 单棵树 → 100棵树森林（Bagging） | **+3.2%p** | 73.2% → 76.4% |

其他数值：代表分割(42)中学习率10以85.0%居第一 → 二十次平均77.6%（学习率1为81.6%）· 代表分割中单棵树82.5% > 森林77.5% · 堆叠84.8% < 调参逻辑回归86.2% · 拟鲤 vs 鲈鱼损失碗底0.276（准确率87.5%）· 全批次100轮损失1.04

**与原版解说数字不同的原因**：为了对应三维坐标，模型只使用三个特征（长 · 高 · 厚）（原版解说使用包括对角线长度在内的四个特征）。

## 数据

Kaggle "Fish market"（Aung Pyae，CC BY 4.0），整理版 fish.csv（Park Haeseon，《一个人学习机器学习+深度学习》，Hanbit Media，2020）。去掉一行重量为0的数据后为158条，7个品种：鲷鱼35、Parkia鱼11、鲈鱼56、梭子鱼17、拟鲤19、银鱼14、白鱼6。学习118 · 试卷40（保持品种比例）。

## 段落（第0段漫画 + 10段，台词40句）

| # | 段落 | 场景 |
|---|---|---|
| 0 | 漫画看情况 | 博士的任务 → 偷看试卷的算盘宝 → 果蝇的密封 → 三把尺变成三根轴 |
| 1 | 开场：一条鱼，一个点 | **3D** 158条鱼的点云，七种品种颜色，先给结果 |
| 2 | 图纸设计：密封的试卷 | **3D** 学习/试卷分离 → k表 → 分割20次 |
| 3 | 准确率是台阶，损失是斜坡 | w1截面：台阶式准确率与交叉熵 |
| 4 | 损失碗与梯度下降 | **3D** 碗与滚动的球，靶子比喻 |
| 5 | 学习率：拧几格？ | **3D** 学习率1 · 10 · 30路径 → 损失曲线 → 分割20次 |
| 6 | 批次 · 轮次 | 批次1 · 16 · 118，2,000轮损失 |
| 7 | 再次转动旋钮 | C 0.01~1000，比例变量，波动带 |
| 8 | 多位指导老师：集成 | **3D** 试卷40条的投票与表柱 → 集成柱状图 |
| 9 | 年表与结果 | **3D** 年表，各层结果表 |
| 10 | 总结与代价 | **3D** 四层 |

## 文件夹

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

重新生成：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

图片：放入`images/cover.webp`、`images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp`后重新运行`build_page.py`。

## 出处

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa 等，"Scikit-learn: Machine Learning in Python"，*JMLR* 12, 2011
- 图片：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# 助手ハルの3次元実験室 · EP.12 — 魚市場の照準合わせ

> 学習率・バッチ・エポックとアンサンブル。魚158匹を長さ・高さ・厚さの3軸に打ち、博士の課題を受けて**答案を封印したまま**、最適化の4段階（盤づくり・重み・つまみ・結合）を順に回します。

- ページ：`index.html`（GitHub Pages、1ファイル）
- 元の解説：[Fish Market研究室「機械学習の核心概念2」](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — その主要な内容をハルの3次元実験室の形式で組み直し、数字を新たに計算しました。
- 進行：助手ハル · 博士（課題・審判）· ショウジョウバエ研究員（疑い）· アバボット（確信）、軸の持ち主 X1 · X2 · X3（シルエット）
- 問い：**チューニングで点数はどれだけ上がり、その点数は信頼できるのか？**

## 言語

このシリーズは韓国語の原本と、外国語版6つで見られます。

- 選び方：画面最上部のメニューの 🌐 言語選択ボックスか、右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替：韓国語のページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版へ移ります。翻訳版のアドレスから入ればそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐに開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主な数字（分割20回の平均、random_state 0〜19）

| 主な数字 | 画面の値 | 再現コードの元の値 |
|---|---|---|
| 答案を見て k を選んだときのふくらみ | **+4.9%p** | 82.0% vs 交差検証で選んだ k 77.1% |
| 規制のつまみ C（1 → 1000） | **+5.6%p** | 80.6% → 86.2%（比率変数は +1.0%p） |
| 木1本 → 森100本（バギング） | **+3.2%p** | 73.2% → 76.4% |

Giá trị khác: trên phân chia đại diện (42), tốc độ học 10 đạt 85.0% nhất → trung bình hai mươi lần 77.6% (tốc độ học 1 là 81.6%) · phân chia đại diện một cây 82.5% > rừng 77.5% · stacking 84.8% < logistic đã tinh chỉnh 86.2% · cá rô vs cá vược đáy bát mất mát 0.276 (tỉ lệ đúng 87.5%) · batch toàn bộ 100 vòng mất mát 1.04

**元の解説と数字が違う理由**：3D座標に合わせるため、モデルは3つの特徴量（長さ・高さ・厚さ）だけを使います（元の解説は対角線の長さまで4つの特徴量を使用）。

## データ

Kaggle "Fish market"（Aung Pyae、CC BY 4.0）、整理版 fish.csv（パク・ヘソン、『独学する機械学習+深層学習』、Hanbit Media、2020）。重さ0の1行を除き158匹、7魚種：タイ 35、パーキア 11、スズキ 56、カワカマス 17、ローチ 19、ワカサギ 14、ホワイトフィッシュ 6。学習118 · 試験40（魚種の比率を維持）。

## パート（0番の漫画 + 10項目、せりふ40）

| # | パート | 場面 |
|---|---|---|
| 0 | 漫画で見る状況 | 博士の課題 → 答案を盗み見るアバボット → ショウジョウバエの封印 → 物差し3本が軸3本に |
| 1 | 導入：魚1匹、点1つ | **3D** 158匹の点雲、7魚種の色、結果を先に |
| 2 | 盤づくり：封印された答案 | **3D** 学習/答案の分離 → k の表 → 分割20回 |
| 3 | 正解率は階段、損失は坂 | w1 の断面：階段の正解率と交差エントロピー |
| 4 | 損失のお椀と勾配降下法 | **3D** お椀と転がるボール、的のたとえ |
| 5 | 学習率：何クリック回すか | **3D** 学習率 1 · 10 · 30 の経路 → 損失の曲線 → 分割20回 |
| 6 | バッチ・エポック | バッチ 1 · 16 · 118、2,000周の損失 |
| 7 | つまみを回し直す | C 0.01〜1000、比率変数、揺れの帯 |
| 8 | 先輩たちが大勢：アンサンブル | **3D** 答案40匹の判定・票の棒 → アンサンブルの棒 |
| 9 | 年表と結果 | **3D** 年表、層ごとの結果の表 |
| 10 | まとめと代償 | **3D** 4段階 |

## フォルダ

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

作り直す：`python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

絵：`images/cover.webp`、`images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp` を入れて `build_page.py` を再実行します。

## 出典

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa 他、"Scikit-learn: Machine Learning in Python"、*JMLR* 12、2011
- 絵：キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Yordamchi Haru uch o‘lchamli laboratoriyasi · EP.12 — Baliq do‘koni nolini topish

> O‘rganish tezligi, paket va epoxa hamda ansambl. 158 ta baliqni uzunlik · balandlik · qalinlik o‘qlariga joylaymiz, Doktor topshirig‘ini olamiz va **sinov qog‘ozini muhrlangan holda** optimallashtirishning to‘rt qatlamini (loyihalash · vazn · dastak · birlashtirish) ketma-ket ishga tushiramiz.

- Sahifa: `index.html` (GitHub Pages, bitta fayl)
- Asl sharh: [Fish Market tadqiqot xonasi «Mashinaviy o‘qitishning asosiy tushunchalari 2»](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — uning asosiy mazmuni Haruning uch o‘lchamli laboratoriya shaklida qayta yozildi, raqamlar yangidan hisoblandi.
- Ishtirokchilar: yordamchi Haru · Doktor (topshiriq · hakam) · Meva pashshasi tadqiqotchisi (shubha) · AbaBot (ishonch); o‘qlar egalari X1 · X2 · X3 (siluet)
- Savol: **sozlash bilan ball qancha ko‘tariladi va bu ballga ishonsa bo‘ladimi?**

## Til

Bu seriya koreyscha asl nusxasi va 6 ta chet tilidagi nusxada ko‘riladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro‘yxatidan yoki pastki o‘ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi kirganda brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha tildagi nusxaga o‘tiladi. Tarjima manzili bilan kirsangiz, o‘zi ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Tilli nusxa fayllari `nom.til_kodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar (20 ta boʻlinish oʻrtachasi, random_state 0~19)

| Asosiy raqamlar | Ekrandagi qiymat | Takrorlash kodidagi asl qiymat |
|---|---|---|
| Sinov qog‘ozi ko‘rib k tanlaganda shishish | **+4.9%p** | 82.0% va kross-validatsiya bilan tanlangan k 77.1% |
| Muntazamlashtirish dastagi C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (nisbat o‘zgaruvchisi +1.0%p) |
| Bitta daraxt → 100 daraxtli o‘rmon (bagging) | **+3.2%p** | 73.2% → 76.4% |

Boshqa qiymatlar: vakillik bo‘lish (42) da o‘rganish tezligi 10 85.0% bilan 1-o‘rin → yigirma marta o‘rtacha 77.6% (o‘rganish tezligi 1 da 81.6%) · vakillik bo‘lishda bitta daraxt 82.5% > o‘rmon 77.5% · stacking 84.8% < sozlangan logistik 86.2% · roach va bass yo‘qotish kosasi tubi 0.276 (to‘g‘ri javob 87.5%) · to‘liq paket 100 aylana yo‘qotishi 1.04

**Asl sharh bilan raqamlar nega farq qiladi**: 3D koordinataga moslash uchun model faqat uchta xususiyatni ishlatadi (uzunlik · balandlik · qalinlik); asl sharhda diagonal uzunlik ham qo‘shilgan, ya’ni to‘rtta xususiyat bor.

## Maʼlumot

Kaggle «Fish market» (Aung Pyae, CC BY 4.0), fish.csv soddalashtirilgan nusxasi (Park Haeseon, «Yakka o‘zi o‘rganamiz mashinaviy va chuqur o‘qitish+», Hanbit Media, 2020). Og‘irligi 0 bo‘lgan bitta qator olib tashlandi: 158 ta, 7 tur: dorada 35, parkiya 11, bass 56, shimoliy shuka 17, roach 19, muzqaymoq baliq 14, oq baliq 6. O‘quv 118 · sinov 40 (tur nisbati saqlangan).

## Qismlar (0-komiks + 10 qism, 40 replika)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komiksda vaziyat | Doktorning vazifasi → sinov qog‘ozini ko‘z ostidan ko‘rayotgan AbaBot → Meva pashshasining muhri → uchta o‘lchagich uch o‘qqa aylanadi |
| 1 | Kirish: bitta baliq, bitta nuqta | **3D** 158 ta nuqta bulutu, etti tur rangi, avval natija |
| 2 | Loyihalash: muhrlangan sinov qog‘ozi | **3D** oʻqitish/imtihon ajratish → k jadvali → 20 ta boʻlinish |
| 3 | Aniqlik — pog‘ona, yo‘qotish — nishab | w1 kesimi: pog‘ona to‘g‘ri javobi va cross-entropy |
| 4 | Yo‘qotish kosasi va gradiyent tushishi | **3D** kosa va dumalayotgan to‘p, nishon benzetmasi |
| 5 | O‘rganish tezligi: necha klik burash | **3D** oʻrganish tezligi 1 · 10 · 30 yoʻli → yoʻqotish egri chizigʻi → 20 ta boʻlinish |
| 6 | Paket · epoxa | Paket 1 · 16 · 118, 2 000 aylanishda yoʻqotish |
| 7 | Dastakni qayta burash | C 0.01–1000, nisbat o‘zgaruvchisi, tebranish zonasi |
| 8 | Bir nechta ustoz: ansambl | **3D** sinov 40 baliq hukmlari va jadval ustunlari → ansambl ustunlari |
| 9 | Xronologiya va natijalar | **3D** xronologiya, qatlamlar bo‘yicha natijalar jadvali |
| 10 | Xulosa va narx | **3D** to‘rt qatlam |

## Papka

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

Qayta yaratish: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Rasmlar: `images/cover.webp`, `images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp` joylang va `build_page.py` ni qayta ishga tushiring.

## Manba

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa va boshq., «Scikit-learn: Machine Learning in Python», *JMLR* 12, 2011
- Rasmlar: personaj to‘plami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# 3D-лаборатория ассистента Хару · EP.12 — Калибровка на рыбном рынке

> Скорость обучения · батч · эпохи и ансамбли. 158 рыб наносятся по осям длины · высоты · толщины; приняв задание Доктора и **запечатав тест**, по очереди проходим четыре слоя оптимизации (раскладка · веса · ручка · объединение).

- Страница: `index.html` (GitHub Pages, один файл)
- Исходный разбор: [Fish Market Lab «Ключевые понятия машинного обучения 2»](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — его основное содержание пересобрано в формате 3D-лаборатории Хару, числа пересчитаны.
- Ведущие: ассистент Хару · Доктор (задание · судья) · Исследователь-дрозофила (сомнение) · АбаБот (уверенность); хозяева осей X1 · X2 · X3 (силуэты)
- Вопрос: **насколько поднимается результат после настройки и можно ли ему верить?**

## Язык

Этот выпуск доступен на корейском оригинале и на шести переводах.

- Выбор: в меню вверху страницы — выпадающий список 🌐 Язык или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, страница переходит на соответствующую языковую версию. Если открыт адрес перевода, он остаётся как есть.
- Можно дописать в конце адреса `?lang=en` и т. п., чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые цифры (среднее по 20 разбиениям, random_state 0–19)

| Ключевые числа | Значение на экране | Исходное значение из кода воспроизведения |
|---|---|---|
| Подгонка при выборе k по тесту | **+4.9%p** | 82.0% против 77.1% при k, выбранном перекрёстной проверкой |
| Ручка регуляризации C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (переменная-отношение добавляет +1.0 п.п.) |
| Одно дерево → лес из 100 деревьев (бэггинг) | **+3.2%p** | 73.2% → 76.4% |

Прочие значения: на репрезентативном разбиении (42) скорость обучения 10 даёт 85.0% и лучший результат → среднее по двадцати 77.6% (скорость 1 — 81.6%) · репрезентативное разбиение: одно дерево 82.5% > лес 77.5% · стекинг 84.8% < настроенная логистическая 86.2% · дно чаши плотва против окуня: потери 0.276 (доля верных 87.5%) · потери полного батча за 100 кругов 1.04

**Почему числа отличаются от исходного разбора**: чтобы уместиться в 3D-координаты, модель использует только три признака (длина · высота · толщина); в исходном разборе — четыре, включая диагональ.

## данные

Kaggle «Fish market» (Aung Pyae, CC BY 4.0), очищенный fish.csv (Пак Хэсон, «Изучаем машинное и глубокое обучение самостоятельно+», Hanbit Media, 2020). Удалена одна строка с весом 0; осталось 158 рыб, 7 видов: лещ-дорада 35, пархия 11, окунь 56, щука 17, плотва 19, корюшка 14, белорыбица 6. Обучение 118 · тест 40 (сохранена доля видов).

## Части (комикс 0 + 10 частей, 40 реплик)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Задание Доктора → АбаБот подглядывает в тест → Дрозофила запечатывает → три линейки становятся тремя осями |
| 1 | Вступление: одна рыба, одна точка | **3D** облако 158 точек, цвета семи видов, сначала результат |
| 2 | Раскладка: запечатанный тест | **3D** разделение на обучение/тест → таблица k → 20 разбиений |
| 3 | Точность — ступенька, потери — склон | Срез по w1: ступенчатая точность и кросс-энтропия |
| 4 | Чаша потерь и градиентный спуск | **3D** чаша и катящийся шарик, аналогия с мишенью |
| 5 | Скорость обучения: на сколько щелчков крутить | **3D** траектории при скорости обучения 1 · 10 · 30 → кривые потерь → 20 разбиений |
| 6 | Батч · эпохи | Пакеты 1 · 16 · 118, потери за 2 000 проходов |
| 7 | Ещё раз покрутим ручку | C 0.01–1000, переменная-отношение, полоса разброса |
| 8 | Много наставников: ансамбль | **3D** предсказания 40 рыб в тесте, столбцы голосов → столбцы ансамбля |
| 9 | Хронология и результаты | **3D** хронология, таблица результатов по слоям |
| 10 | Итоги и цена | **3D** четыре слоя |

## Папка

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

Пересборка: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Рисунки: положите `images/cover.webp`, `images/comic/c1_task.webp`, `c2_peek.webp`, `c3_seal.webp`, `c4_axes.webp` и снова запустите `build_page.py`.

## Источник

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa et al., «Scikit-learn: Machine Learning in Python», *JMLR* 12, 2011
- Рисунки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm 3 chiều của trợ lý Haru · Tập 12 — Hiệu chỉnh quầy cá

> Tốc độ học · batch · epoch và tổ hợp. Chấm 158 con cá lên ba trục chiều dài · chiều cao · độ dày, nhận nhiệm vụ từ tiến sĩ, **niêm phong bài kiểm tra** rồi quay lần lượt bốn lớp (thiết kế khung · trọng số · núm điều chỉnh · kết hợp).

- Trang: `index.html` (GitHub Pages, một tệp)
- Giải thích gốc: [Phòng nghiên cứu Fish Market «Khái niệm cốt lõi học máy 2»](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — dựng lại nội dung chính theo hình thức phòng thí nghiệm 3 chiều của Haru và tính lại số liệu.
- Nhân vật: trợ lý Haru · tiến sĩ (nhiệm vụ · trọng tài) · Ruồi giấm (hoài nghi) · AbaBot (tự tin), chủ các trục X1 · X2 · X3 (bóng đen)
- Câu hỏi: **Tinh chỉnh làm điểm tăng bao nhiêu, và điểm đó có đáng tin không?**

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và sáu bản tiếng nước ngoài.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được ghi nhớ trên trình duyệt.
- Tự chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu mở bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_fish_market_tuning_01_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Các con số chính (trung bình 20 lần chia, random_state 0~19)

| Con số chính | Giá trị trên màn hình | Giá trị gốc từ mã tái lập |
|---|---|---|
| Phồng khi chọn k bằng cách nhìn bài kiểm tra | **+4.9%p** | 82.0% so với 77.1% khi chọn k bằng kiểm định chéo |
| Núm điều chỉnh C (1 → 1000) | **+5.6%p** | 80.6% → 86.2% (biến tỉ lệ +1.0 điểm phần trăm) |
| Một cây → rừng 100 cây (bagging) | **+3.2%p** | 73.2% → 76.4% |

Giá trị khác: trên phân chia đại diện (42), tốc độ học 10 đạt 85.0% nhất → trung bình hai mươi lần 77.6% (tốc độ học 1 là 81.6%) · phân chia đại diện một cây 82.5% > rừng 77.5% · stacking 84.8% < logistic đã tinh chỉnh 86.2% · cá rô vs cá vược đáy bát mất mát 0.276 (tỉ lệ đúng 87.5%) · batch toàn bộ 100 vòng mất mát 1.04

**Vì sao số khác bản gốc**: để khớp tọa độ 3D, mô hình chỉ dùng ba đặc trưng (chiều dài · chiều cao · độ dày) (bản gốc dùng bốn, gồm cả chiều dài đường chéo).

## Dữ liệu

Kaggle "Fish market" (Aung Pyae, CC BY 4.0), bản tóm tắt fish.csv (Park Haeseon, 『Tự học machine learning + deep learning』, Hanbit Media, 2020). Bỏ một dòng có khối lượng 0, còn 158 con, bảy loài: cá tráp biển 35, Parkia 11, cá vược 56, cá chó sông 17, cá rô 19, cá bạc 14, cá trắng 6. Học 118 · thi 40 (giữ tỉ lệ loài).

## Các phần (truyện tranh 0 + 10 phần, 40 lời thoại)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống qua truyện tranh | Nhiệm vụ của tiến sĩ → AbaBot liếc bài kiểm tra → Ruồi giấm niêm phong → ba thước thành ba trục |
| 1 | Mở đầu: một con cá, một chấm | **3D** đám mây 158 chấm, màu bảy loài, kết quả trước |
| 2 | Thiết kế khung: bài kiểm tra niêm phong | **3D** Tách tập học/kiểm tra → bảng k → 20 lần chia |
| 3 | Độ chính xác là bậc thang, mất mát là dốc | Mặt cắt w1: bậc thang tỉ lệ đúng và cross-entropy |
| 4 | Bát mất mát và hạ gradient | **3D** bát và quả bóng lăn, ví dụ bia ngắm |
| 5 | Tốc độ học: vặn mấy nấc | **3D** Đường đi với tốc độ học 1 · 10 · 30 → đường cong mất mát → 20 lần chia |
| 6 | Batch · epoch | Batch 1 · 16 · 118, mất mát sau 2.000 vòng |
| 7 | Vặn núm lại | C 0.01~1000, biến tỉ lệ, dải dao động |
| 8 | Nhiều thầy hướng dẫn: tổ hợp | **3D** phán đoán và bảng phiếu của 40 con bài kiểm tra → thanh tổ hợp |
| 9 | Dòng thời gian và kết quả | **3D** dòng thời gian, bảng kết quả theo lớp |
| 10 | Tổng kết và cái giá | **3D** bốn lớp |

## Thư mục

```
index.html                 완성 페이지
data/fish.csv              데이터
data/fish_run.json         실험 기록 (두 번 실행해 같은 파일)
data/haru_lines.json · haru_exp.json · comic.json · sprites.json
tools/experiment.py        실험 재현
tools/sprites.py           캐릭터 팩 → sprites.json (../fruitfly-lab-expressions 필요)
tools/write_lines.py       대사 원본 + 점검(길이 · 숫자 둘 이하 · 금지 표현)
tools/scenes.js · comic.js · end.js · page_template.html · build_page.py
docs/genspark_prompts.md   표지 · 만화 4장 · 썸네일 프롬프트 (장별 완성본 docs/genspark_prompts/)
```

Tạo lại: `python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py`

Hình: đặt `images/cover.webp`, `images/comic/c1_task.webp` · `c2_peek.webp` · `c3_seal.webp` · `c4_axes.webp` rồi chạy lại `build_page.py`.

## Nguồn

- H. Robbins, S. Monro, "A Stochastic Approximation Method", *Annals of Mathematical Statistics*, 1951
- D. H. Wolpert, "Stacked Generalization", *Neural Networks* 5, 1992
- R. Kohavi, "A Study of Cross-Validation and Bootstrap for Accuracy Estimation and Model Selection", IJCAI, 1995
- L. Breiman, "Bagging Predictors", *Machine Learning* 24, 1996
- Y. Freund, R. E. Schapire, "A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting", *JCSS* 55, 1997
- F. Pedregosa và cộng sự, "Scikit-learn: Machine Learning in Python", *JMLR* 12, 2011
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0
