"""대사 원본 → data/haru_lines.json · data/haru_exp.json · data/comic.json
화자는 표정 키로 정한다: 접두어 없음 = 조수 하루, fly_ = 초파리 연구원, jup_ = 주판봇, doc_ = 박사.
숫자는 모두 data/fish_run.json(tools/experiment.py)에서 가져온다. 아래 check()가 길이 · 숫자 개수 · 금지 표현을 본다."""
import json, re

R = json.load(open("data/fish_run.json", encoding="utf-8"))
K, KN, EN, LD = R["knob_gain"], R["knobs"], R["ens"], R["land"]
pc = lambda v: f"{v:.1f}%"
pp = lambda v: f"{v:.1f}%p"
k1 = R["k42"][0]
peek_best = max(R["k42"], key=lambda x: x["test"])
lr = {x["lr"]: x for x in R["lr"]}
lr20 = {x["lr"]: x for x in R["lr20"]}
top = max(R["lr"], key=lambda x: x["acc"])
full = R["batch"][-1]
best = KN[f"C={K['bestC']}"]

COMIC = {
    "t": "만화로 보는 상황", "code": [],
    "img": ["c1_task", "c2_peek", "c3_seal", "c4_axes"],
    "faces": [["f_doc", "f_haru"], ["f_jup"], ["f_fly"], ["f_haru", "f_x1", "f_x2", "f_x3"]],
    "exp": ["doc_point", "jup_sparkle", "fly_think", "sparkle"],
    "lines": [
        f"과제예요. 생선 가게 물고기 {R['n']}마리의 어종을 맞히고, 그 점수를 믿을 수 있게 하세요.",
        "딸깍! 시험지를 슬쩍 보고 k를 고르면 점수가 쑥 올라가요!",
        "그 숫자, 어디서 잰 거예요? 시험지는 봉투에 넣어 봉인할게요.",
        "길이, 높이, 두께… 자가 셋이면 축도 셋! 물고기를 좌표 방에 놓아 볼게요.",
    ],
    "alt": "만화 4장: 생선 상자 앞에서 과제 카드를 내미는 박사와 받아 드는 하루, 시험지 봉투를 몰래 들여다보며 주판을 튕기는 주판봇, 봉투에 봉인 도장을 찍으며 갸웃하는 초파리, 자 세 개로 물고기를 재던 하루 앞에서 빨강·초록·파랑 축이 자라나는 장면.",
}

PARTS = [
    ("인트로: 물고기 한 마리, 점 하나", [1], [
        ("happy", "안녕하세요, 조수 하루예요. 오늘은 생선 가게 물고기와 실험해요."),
        ("point", f"{R['n']}마리를 길이 x1, 높이 x2, 두께 x3 세 축에 찍었어요. 색은 어종이에요."),
        ("doc_point", "점수 세 개를 먼저 보여 줄게요. 모두 분할 20번 평균에서 나왔어요."),
        ("fly_think", "모델은 알아서 최선을 찾는다던데, 그 최선은 누가 짠 판 위의 최선이죠?"),
    ]),
    ("판 짜기: 봉인된 시험지", [2, 3], [
        ("point", f"{R['n_train']}마리로 배우고, {R['n_test']}마리는 시험지로 봉인해요."),
        ("jup_sparkle", f"k=1이면 학습 물고기를 {pc(k1['train'])} 맞혀요! 자기 자신이 이웃이거든요."),
        ("jup_point", f"그럼 시험지 점수가 가장 높은 k를 고를래요. {pc(peek_best['test'])}예요!"),
        ("doc_think", "시험지로 고르면 시험지에 맞춘 점수예요. 학습 물고기를 다섯 묶음으로 돌려 고르세요."),
        ("fly_think", "분할 하나로는 몰라요. 스무 번 다시 나눠서 두 방법을 비교해 봐요."),
        ("surprise", f"스무 번 평균, 시험지로 고른 점수가 {pp(R['peek']['gap'])} 부풀어 있었어요."),
    ]),
    ("정확도는 계단, 손실은 비탈", [4], [
        ("think", "모델 안쪽을 열어 볼게요. 로치와 농어를 가르는 가중치 두 개예요."),
        ("point", "가중치 w1을 조금씩 돌리면 정답률이 계단처럼 뚝뚝 바뀌어요."),
        ("fly_think", "계단 위에선 기울기가 0이라, 어느 쪽으로 돌릴지 알 수 없어요."),
        ("cheer", "손실(크로스 엔트로피)은 매끈한 비탈이라 내려갈 방향이 보여요."),
    ]),
    ("손실 그릇과 경사하강법", [4, 5], [
        ("point", "가중치 두 개를 바닥에, 손실을 높이로 세우면 그릇이 돼요."),
        ("neutral", "가장 가파르게 내려가는 쪽으로 공을 한 걸음씩 굴려요. 경사하강법이에요."),
        ("jup_point", f"그릇 바닥은 손실 {LD['loss_opt']:.3f}, 로치와 농어를 {pc(LD['acc_opt'] * 100)} 갈라요."),
        ("doc_ok", "영점 잡기와 같아요. 탄착점과 과녁 중심의 거리가 손실이에요."),
    ]),
    ("학습률: 몇 클릭 돌릴까", [5, 6, 7], [
        ("point", "한 걸음 크기가 학습률이에요. 영점 손잡이를 몇 클릭 돌릴지예요."),
        ("think", "너무 작으면 제자리걸음, 너무 크면 그릇 벽을 튕겨 다녀요."),
        ("jup_proud", f"일곱 어종 모델에선 학습률 {top['lr']}이 시험지 {pc(top['acc'])}로 가장 높아요!"),
        ("surprise", f"스무 번 다시 나눠 보니 학습률 {top['lr']}은 평균 {pc(lr20[top['lr']]['mean'])}로 밀렸어요."),
    ]),
    ("배치 · 에포크: 몇 발, 몇 바퀴", [6, 7], [
        ("point", "배치는 몇 마리를 보고 한 번 고칠지예요. 몇 발 쏘고 조정할지와 같아요."),
        ("jup_point", f"전체 배치는 한 바퀴에 한 번만 고쳐서 손실이 {full['ep100']:.3f}에 머물러요."),
        ("neutral", "에포크는 학습 물고기 전체를 몇 바퀴 돌지예요."),
        ("fly_point", "2,000바퀴까지 돌려도 시험지 손실이 계속 조금씩 내려가요."),
    ]),
    ("손잡이 다시 돌리기", [8, 9], [
        ("doc_point", "규제 손잡이 C를 돌려 보세요. 작으면 가중치를 붙잡고, 크면 데이터를 믿어요."),
        ("point", f"C를 {K['bestC']}까지 올리니 스무 번 평균이 {pp(K['C'])} 올랐어요."),
        ("jup_think", f"높이를 길이로 나눈 비율 변수를 더하면요? {pp(K['ratio'])} 올랐어요."),
        ("fly_proud", f"튜닝한 모델도 분할에 따라 {pc(best['min'])}에서 {pc(best['max'])}까지 오가요."),
    ]),
    ("사수 여러 명: 앙상블", [10, 11, 9], [
        ("jup_point", f"대표 분할에선 나무 하나가 시험지 {pc(R['ens42']['tree'])}를 맞혀요."),
        ("surprise", f"나무 100그루 숲은 {pc(R['ens42']['bag'])}예요. 숲이 졌어요?"),
        ("fly_think", f"또 분할 하나예요. 스무 번 평균에선 숲이 {pp(R['bag_gain'])} 앞서요."),
        ("point", f"보팅과 스태킹은 세 모델의 판정을 합쳐요. 스태킹이 {pc(EN['스태킹']['mean'])}예요."),
        ("think", f"그래도 튜닝한 로지스틱 하나가 {pc(best['mean'])}. 이번엔 앙상블이 못 넘었어요."),
    ]),
    ("연표와 결과", [], [
        ("jup_point", "1951년 확률적 경사하강법부터 1997년 에이다부스트까지 모았어요."),
        ("point", "층위마다 무엇을 돌렸는지 한 표에 모았어요. 줄마다 코드가 켜져요."),
    ]),
    ("정리와 대가", [], [
        ("cheer", "판 짜기, 가중치, 손잡이, 결합. 최적화는 네 겹이에요."),
        ("fly_think", "대가도 있어요. 스무 번 다시 나누면 계산도 스무 배예요."),
        ("wink", "다음 실험에서 또 만나요. 시험지는 끝까지 봉인!"),
    ]),
]

BANNED = ["\uc0ac\ub2e4\ub9ac", "\uad00\ud1b5", "\uce78", "\uc644\ubcbd", "\ubb34\uc870\uac74", "\uc218\ud3ec\uc790", "\ud1b5\ud3ec\uc790"]   # 지침서 5.3 금지 표현 (유니코드로 적음)
def check():
    n, bad = 0, []
    for t, _, ls in PARTS:
        for ex, s in ls:
            n += 1
            q = re.sub(r"[xXw][123]", "", s)
            nums = re.findall(r"\d[\d,]*\.?\d*", q)
            if len(s) > 66: bad.append(("길이", len(s), s))
            if len(nums) > 2: bad.append(("숫자", nums, s))
            for w in BANNED:
                if w in s: bad.append(("금지", w, s))
    for s in COMIC["lines"]:
        for w in BANNED:
            if w in s: bad.append(("금지", w, s))
    return n, bad

n, bad = check()
print("대사", n, "개 · 점검", bad or "통과")
json.dump([{"t": t, "code": c, "lines": [[s, s] for _, s in ls]} for t, c, ls in PARTS],
          open("data/haru_lines.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
json.dump([[e for e, _ in ls] for _, _, ls in PARTS], open("data/haru_exp.json", "w"))
json.dump(COMIC, open("data/comic.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
