"""index.html 만들기 — 틀에 실험 데이터·대사·그림·장면 코드를 넣는다.

순서 (저장소 맨 위 폴더에서)
  1) python3 tools/experiment.py      # data/fish_run.json
  2) python3 tools/sprites.py         # 캐릭터 팩 → data/sprites.json (../fruitfly-lab-expressions 필요)
  3) python3 tools/write_lines.py     # data/haru_lines.json · haru_exp.json · comic.json (대사 점검 포함)
  4) python3 tools/build_page.py      # index.html
"""
import json, os

run = json.load(open("data/fish_run.json", encoding="utf-8"))
sprites = open("data/sprites.json", encoding="utf-8").read()
s = open("tools/page_template.html", encoding="utf-8").read()
s = s.replace("__SCENES__", open("tools/scenes.js", encoding="utf-8").read())
s = s.replace("__HARU__", sprites)
s = s.replace("__DATA__", json.dumps(run, ensure_ascii=False, separators=(",", ":")))
lines = json.load(open("data/haru_lines.json", encoding="utf-8"))
comic = json.load(open("data/comic.json", encoding="utf-8"))            # 0번 파트: 만화로 보는 상황
lines = [{"t": comic["t"], "code": [], "lines": [[x, x] for x in comic["lines"]]}] + lines
exp = [comic["exp"]] + json.load(open("data/haru_exp.json", encoding="utf-8"))
comic["img"] = [x if os.path.exists(f"images/comic/{x}.webp") else None for x in comic["img"]]   # 아직 없는 그림은 표지로 대신
head = (f"const COMIC={json.dumps({k: comic[k] for k in ('img', 'faces', 'alt')}, ensure_ascii=False)},"
        f"COMIC_BASE='images/comic/',COVER_SRC='images/cover.webp';\n")
s = s.replace("__COMIC__", head + open("tools/comic.js", encoding="utf-8").read())
s = s.replace("__EXP__", json.dumps(exp))

pc = lambda v: f"{v:.1f}%"
pp = lambda v: f"{v:+.1f}%p"
K, KN, EN, P, LD = run["knob_gain"], run["knobs"], run["ens"], run["peek"], run["land"]
lr20 = {x["lr"]: x for x in run["lr20"]}
top = max(run["lr"], key=lambda x: x["acc"])
best = KN[f"C={K['bestC']}"]
ALT = [
    f"좌표 방에 물고기 {run['n']}마리가 (x1 길이, x2 높이, x3 두께) 점으로 찍혀 있고 색은 일곱 어종입니다. 핵심 결과: 시험지로 고른 k의 부풀림 {pp(P['gap'])}, C 손잡이 {pp(K['C'])}, 나무 하나 → 숲 {pp(run['bag_gain'])} (모두 분할 20번 평균).",
    f"학습 {run['n_train']}마리와 봉인한 시험지 {run['n_test']}마리. KNN k=1은 학습 정답률 {pc(run['k42'][0]['train'])}. 분할 20번 평균: 시험지로 고른 k {pc(P['peek'])}, 교차검증으로 고른 k {pc(P['honest'])}, 부풀림 {pp(P['gap'])}.",
    f"로치 vs 농어, 가중치 w1만 움직인 단면: 정답률은 계단 모양(기울기 0), 크로스 엔트로피 손실은 매끈한 비탈입니다.",
    f"가중치 두 개(w1, w2)를 바닥, 손실을 높이로 세운 그릇. 학습률 10으로 80걸음 굴린 공이 바닥(손실 {LD['loss_opt']:.3f}, 정답률 {pc(LD['acc_opt'] * 100)}) 근처로 내려갑니다.",
    f"학습률 1 · 10 · 30의 공 경로, 일곱 어종 학습 손실 곡선. 대표 분할 1등은 학습률 {top['lr']} ({pc(top['acc'])}), 분할 20번 평균에서는 학습률 {top['lr']} {pc(lr20[top['lr']]['mean'])}, 학습률 1 {pc(lr20[1]['mean'])}.",
    f"배치 1 · 16 · 118의 고친 횟수 11,800 · 800 · 100번과 손실 곡선, 2,000바퀴까지 학습 손실과 시험지 손실이 함께 내려갑니다.",
    f"규제 손잡이 C (0.01~1000) 분할 20번 평균 정답률: C=1 {pc(KN['C=1']['mean'])}, C={K['bestC']} {pc(best['mean'])} ({pp(K['C'])}). 비율 변수 {pp(K['ratio'])}. 같은 모델도 분할마다 {pc(best['min'])}~{pc(best['max'])}.",
    f"대표 분할 시험지 40마리: 나무 하나 {pc(run['ens42']['tree'])}, 숲 100그루 {pc(run['ens42']['bag'])}. 분할 20번 평균: 나무 하나 {pc(EN['나무 하나']['mean'])}, 숲 {pc(EN['배깅 · 나무 100그루']['mean'])}, 스태킹 {pc(EN['스태킹']['mean'])}, 튜닝 로지스틱 {pc(best['mean'])}.",
    "연표: 1951 확률적 경사하강법(로빈스 · 먼로), 1992 스태킹(월퍼트), 1995 교차검증 비교(코하비), 1996 배깅(브라이먼), 1997 에이다부스트(프로인트 · 샤피르). 이어서 층위별 결과 표.",
    "최적화의 네 겹: 0층위 판 짜기(분할 · 교차검증), ① 가중치(경사하강법), ② 손잡이(학습률 · 배치 · 에포크 · C), ③ 결합(배깅 · 보팅 · 스태킹).",
]
s = s.replace("__ALT__", json.dumps(ALT, ensure_ascii=False))
cards = [
    {"name": "봉인 안 한 시험지", "val": pp(P["gap"]), "note": "k를 시험지로 고르면 부풀림", "col": "plain"},
    {"name": "C 손잡이", "val": pp(K["C"]), "note": f"C=1 → {K['bestC']} · 20번 평균", "col": "sum"},
    {"name": "나무 하나 → 숲", "val": pp(run["bag_gain"]), "note": "배깅 100그루 · 20번 평균", "col": "drop"},
    {"name": f"학습률 {top['lr']}", "val": f"{top['acc']:.1f} → {lr20[top['lr']]['mean']:.1f}", "note": "한 번 1등 → 스무 번 평균", "col": "vio"},
    {"name": "튜닝 로지스틱", "val": pc(best["mean"]), "note": f"스태킹 {pc(EN['스태킹']['mean'])}보다 높음", "col": "cyan"},
    {"name": "물고기", "val": f"{run['n']}마리", "note": "세 축 · 일곱 어종", "col": "plain"},
]
lab = "https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html"
end = {"title": "EP.12 CLEAR!", "sub": "판 짜기 · 가중치 · 손잡이 · 결합, 네 겹을 모두 돌렸어요", "cards": cards,
       "line": "완주! 시험지를 끝까지 봉인한 채 영점을 잡았어요. X1, X2, X3도 고마워요!",
       "links": [["↺ 처음부터", ""], ["원래 해설 ↗", "https://adminmrobo.github.io/fish_market_learning_epoch_etc/"], ["2층 실험실 ↗", lab]],
       "alt": "EP.12 클리어: " + ", ".join(f"{c['name']} {c['val']}" for c in cards) + ". X1·X2·X3가 차례로 인사합니다."}
s = s.replace("__END__", f"const END={json.dumps(end, ensure_ascii=False)};\n" + open("tools/end.js", encoding="utf-8").read())
s = s.replace("__SCRIPT__", json.dumps(lines, ensure_ascii=False, separators=(",", ":")))
open("index.html", "w", encoding="utf-8").write(s)
print("index.html", len(s.encode()), "bytes")
