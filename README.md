# 조수 하루의 3차원 실험실 · EP.12 — 생선 가게 영점 잡기

> 학습률 · 배치 · 에포크와 앙상블. 물고기 158마리를 길이 · 높이 · 두께 세 축에 찍고, 박사의 과제를 받아 **시험지를 봉인한 채** 최적화의 네 겹(판 짜기 · 가중치 · 손잡이 · 결합)을 차례로 돌려 봅니다.

- 페이지: `index.html` (GitHub Pages, 한 파일)
- 원래 해설: [Fish Market 연구실 「머신러닝 핵심 개념 2」](https://adminmrobo.github.io/fish_market_learning_epoch_etc/) — 그 주요 내용을 하루의 3차원 실험실 형식으로 다시 짜고 숫자를 새로 계산했습니다.
- 진행: 조수 하루 · 박사(과제·심판) · 초파리 연구원(의심) · 주판봇(확신), 축의 주인 X1 · X2 · X3(실루엣)
- 질문: **튜닝으로 점수가 얼마나 오르고, 그 점수는 믿을 만한가?**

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
