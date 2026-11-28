# EP.12 Genspark 이미지 프롬프트 — 생선 가게 영점 잡기

모든 그림 공통: 16비트 RPG 픽셀아트, 16:9, **그림 안에 글자·숫자·로고 없음**(말은 페이지 말풍선으로).
**참고 그림을 같이 올립니다.** 캐릭터 팩(fruitfly-lab-expressions)에서 하루·초파리 연구원·주판봇·박사·X1~X3 원형 그림을 첨부하세요.
파일마다 꼬리까지 붙은 완성본은 `docs/genspark_prompts/*.txt`에 있습니다(그대로 복사해 붙여 넣기). 그림을 저장 이름대로 넣고 `python3 tools/build_page.py`를 다시 돌리면 빈 만화 자리가 그림으로 바뀝니다.

## 공통 꼬리 (매 프롬프트 끝에 붙임)

```
16-bit SNES-era RPG pixel art, crisp hard pixel edges, limited palette, clean dark outlines, soft dithering, no anti-aliasing blur, no text, no letters, no numbers, no logos, no watermark. 16:9.
Keep each character identical to the attached reference sheets.
Characters (keep exactly):
- HARU: young woman lab assistant, long straight pink hair with navy-blue streaks, two hair buns on top, one ahoge strand, big blue eyes, lavender hoodie under a white lab coat.
- FRUIT FLY RESEARCHER: anthropomorphic fruit fly, big red compound eyes, blue-and-gold helmet, two pink and blue curly antenna cables, translucent wings, black body in a white lab coat.
- JUPANBOT: boxy beige retro robot, CRT monitor head with a green screen showing a simple pixel face, short thin antenna with a small dark-brown tip, gray segmented arms, tank treads, holding a wooden abacus.
- DOCTOR: middle-aged man, spiky black hair with one white streak at the front and a short low ponytail, thick dark eyebrows, teal rectangular glasses, calm smile, black vest and dark tie under a white lab coat.
- X1, X2, X3 (mystery newcomers, pure black silhouettes, only white curved smiling eyes and pink blush visible):
  X1 = girl with a long ponytail and a pink ribbon bow; X2 = person with a beret and teal round glasses; X3 = small hooded cloak with cat ears and two gold pom-pom drawstrings.
```

## 1. 표지

저장: `images/cover.webp (960×540)` · 쓰는 곳: 머리글 오른쪽, 2층 실험대 들어가기, 만화 그림이 없을 때 대신

```
Wide cover illustration inside a bright white 3D coordinate lab room: a cream floor with a light-gray grid seen from a high three-quarter angle. Three thick axes rise from one floor corner: a red-orange axis to the right, a green axis straight up, a blue axis to the left, with the black silhouettes X1, X2, X3 standing at the axis tips. Between the axes floats a diagonal cloud of small pixel fish in seven colors (gold, violet, blue, green, red, cyan, pink), each fish a tiny glowing point. In front, a smooth translucent bowl-shaped surface, blue at the bottom and red-orange at the rim, with a small gold ball rolling down a dotted trail toward the bottom. Foreground left: HARU holds three wooden rulers fanned out like cards, eyes sparkling. Center: the DOCTOR holds up a sealed paper envelope with a red wax seal. Right: JUPANBOT flicks its abacus and the FRUIT FLY RESEARCHER squints suspiciously at the envelope. Cheerful, clean, educational mood.
```
(+ 공통 꼬리)

## 2. 만화 1장 — 박사의 과제

저장: `images/comic/c1_task.webp` · 쓰는 곳: 0번 파트 1장 (말하는 사람: 박사)

```
Comic panel. A fish market stall set up inside the lab: wooden crates full of shiny fish of seven different shapes and colors on crushed ice. The DOCTOR stands beside the crates and hands a blank task card with a simple fish pictogram to HARU, who takes it with both hands and a determined smile. Bright morning light, fresh and lively mood.
```
(+ 공통 꼬리)

## 3. 만화 2장 — 슬쩍 보는 주판봇

저장: `images/comic/c2_peek.webp` · 쓰는 곳: 0번 파트 2장 (말하는 사람: 주판봇)

```
Comic panel. JUPANBOT secretly lifts the corner of a paper envelope labeled only with a red stripe and peeks inside, its green screen face showing sparkling greedy eyes, while flicking its abacus with the other arm; tiny beads fly up. In the background the fish crates and a small scoreboard pictogram with a rising arrow. Mischievous, comedic mood.
```
(+ 공통 꼬리)

## 4. 만화 3장 — 봉인 도장

저장: `images/comic/c3_seal.webp` · 쓰는 곳: 0번 파트 3장 (말하는 사람: 초파리 연구원)

```
Comic panel. The FRUIT FLY RESEARCHER hovers over a lab table and presses a big red wax seal stamp onto the envelope, closing it firmly, with a skeptical side glance at JUPANBOT. JUPANBOT's screen shows a sweat-drop face, arms raised. Small sparkles around the fresh red seal. Light comedic mood.
```
(+ 공통 꼬리)

## 5. 만화 4장 — 자 세 개, 축 세 개

저장: `images/comic/c4_axes.webp` · 쓰는 곳: 0번 파트 4장 (말하는 사람: 하루) — 페이지가 이 그림 위로 좌표 격자를 자라게 함

```
Comic panel. HARU measures a single fish on a cream table with three wooden rulers: one along its length, one along its height, one across its thickness. The three rulers glow red-orange, green and blue and begin to stretch into long glowing axes rising from one table corner, while a light-gray grid spreads across the floor. At each axis tip a black silhouette X1, X2, X3 appears waving. HARU's eyes sparkle with the idea. Magical, inspiring mood.
```
(+ 공통 꼬리)

## 6. 홈 썸네일

저장: `thumbs/haru_lab/ep12.webp (960 폭)` · 쓰는 곳: 홈 막대 카드 (ahnboat_lab_cover_status)

```
Simple wide thumbnail: white coordinate room with three colored axes, a small diagonal cloud of seven-color pixel fish dots, a translucent blue-to-orange bowl with a gold ball near its bottom, and a sealed envelope with a red wax seal standing on the floor. HARU waves from the left edge. Lots of white space.
```
(+ 공통 꼬리)
