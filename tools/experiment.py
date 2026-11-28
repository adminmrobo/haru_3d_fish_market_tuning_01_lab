"""EP.12 생선 가게 영점 잡기 — 실험 재현 (저장소 맨 위 폴더에서 실행)
   python3 tools/experiment.py  →  data/fish_run.json

데이터: data/fish.csv (Kaggle "Fish market", Aung Pyae, CC BY 4.0 · 정리본 박해선 2020)
무게 0인 한 줄을 빼면 158마리, 7어종.
세 축: x1 길이(Length), x2 높이(Height), x3 두께(Width) — 모든 모델이 이 세 특성만 쓴다.
분할: 시험 25%, 어종 비율 유지(stratify). 대표 분할은 random_state=42, 신뢰도는 0~19 스무 번.
무작위 수는 모두 고정해 두 번 실행해도 같은 파일이 나온다."""
import json, warnings
import numpy as np, pandas as pd
warnings.filterwarnings("ignore")
from sklearn.model_selection import train_test_split, cross_val_score, StratifiedKFold
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.neighbors import KNeighborsClassifier
from sklearn.svm import SVC
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import VotingClassifier, BaggingClassifier, AdaBoostClassifier, StackingClassifier

R = {}
df = pd.read_csv("data/fish.csv")
df = df[df.Weight > 0].reset_index(drop=True)
F = ["Length", "Height", "Width"]
KO = {"Bream": "도미", "Parkki": "파르키아", "Perch": "농어", "Pike": "강꼬치고기", "Roach": "로치", "Smelt": "빙어", "Whitefish": "화이트피시"}
CL = sorted(df.Species.unique())
R["n"] = len(df)
R["species"] = [[c, KO[c], int((df.Species == c).sum())] for c in CL]
r3 = lambda v: round(float(v), 3)
p1 = lambda v: round(float(v) * 100, 1)          # 맞힌 비율 → % (소수 첫째 자리)

def split(s):
    a, b = train_test_split(df, test_size=0.25, stratify=df.Species, random_state=s)
    sc = StandardScaler().fit(a[F])
    return a, b, sc.transform(a[F]), sc.transform(b[F]), a.Species.values, b.Species.values

tr, te, A, B, ya, yb = split(42)
R["n_train"], R["n_test"] = len(tr), len(te)
# 물고기 한 마리 = 한 점 (길이 cm, 높이 cm, 두께 cm, 어종 번호, 학습 1 / 시험 0)
R["rows"] = [[round(r.Length, 1), round(r.Height, 2), round(r.Width, 2), CL.index(r.Species), int(i in tr.index)] for i, r in df.iterrows()]
cv = StratifiedKFold(5, shuffle=True, random_state=42)
KS = [1, 3, 5, 7, 9, 15]

# ---------- 2 판 짜기: 봉인된 시험지 ----------
def k_table(A, B, ya, yb):
    out = []
    for k in KS:
        m = KNeighborsClassifier(k).fit(A, ya)
        out.append(dict(k=k, train=p1(m.score(A, ya)), cv=p1(cross_val_score(KNeighborsClassifier(k), A, ya, cv=cv).mean()), test=p1(m.score(B, yb))))
    return out
R["k42"] = k_table(A, B, ya, yb)
peek, honest = [], []
for s in range(20):
    t = k_table(*split(s)[2:])
    peek.append(max(x["test"] for x in t))                                  # 시험지를 보고 고른 k
    honest.append(max(t, key=lambda x: (x["cv"], -x["k"]))["test"])          # 교차검증으로 고른 k
R["peek"] = dict(peek=round(np.mean(peek), 1), honest=round(np.mean(honest), 1), gap=round(np.mean(peek) - np.mean(honest), 1),
                 runs=[[a, b] for a, b in zip(peek, honest)])

# ---------- 3·4 손실과 경사하강법: 로치 vs 농어, 가중치 두 개 ----------
d2 = tr[tr.Species.isin(["Roach", "Perch"])]
X2 = StandardScaler().fit_transform(d2[["Height", "Width"]]); y2 = (d2.Species == "Perch").values.astype(float)
opt = LogisticRegression(C=1e6, max_iter=20000).fit(X2, y2)
b0 = float(opt.intercept_[0])
def loss(w1, w2):
    z = X2 @ np.array([w1, w2]) + b0
    return float(np.mean(np.logaddexp(0, z) - y2 * z))
def acc(w1, w2):
    return float(np.mean(((X2 @ np.array([w1, w2]) + b0) > 0) == (y2 > .5)))
G1, G2 = np.linspace(-27, 3, 36), np.linspace(0, 30, 36)   # 그릇 바닥이 가운데 오도록
R["land"] = dict(n=len(d2), n_perch=int(y2.sum()), b=r3(b0), w_opt=[r3(v) for v in opt.coef_[0]],
                 loss_opt=r3(loss(*opt.coef_[0])), acc_opt=r3(acc(*opt.coef_[0])),
                 g1=[r3(v) for v in G1], g2=[r3(v) for v in G2],
                 L=[[r3(loss(a, b)) for a in G1] for b in G2], A=[[r3(acc(a, b)) for a in G1] for b in G2])
w2s = float(opt.coef_[0][1]); xs = np.linspace(-27, 3, 151)                 # 한 줄로 자른 단면: w2 고정
R["slice"] = dict(w2=r3(w2s), x=[r3(v) for v in xs], loss=[r3(loss(v, w2s)) for v in xs], acc=[r3(acc(v, w2s)) for v in xs])
def gd(eta, steps, w=(1.0, 2.0)):
    w = np.array(w); path = [[r3(w[0]), r3(w[1]), r3(loss(*w))]]
    for _ in range(steps):
        z = X2 @ w + b0; p = 1 / (1 + np.exp(-z)); g = X2.T @ (p - y2) / len(y2)
        w = w - eta * g; path.append([r3(w[0]), r3(w[1]), r3(loss(*w))])
    return path
R["gd"] = {str(e): gd(e, 80) for e in [1, 10, 30]}

# ---------- 5·6 학습률·배치·에포크: 소프트맥스 SGD를 직접 ----------
ci = {c: i for i, c in enumerate(CL)}
def sm(z):
    z = z - z.max(1, keepdims=True); e = np.exp(z); return e / e.sum(1, keepdims=True)
def sgd(A, B, ya, yb, lr, bs, ep, seed=42):
    Y = np.eye(7)[[ci[c] for c in ya]]; yi = np.array([ci[c] for c in yb]); Yb = np.eye(7)[yi]
    rng = np.random.default_rng(seed); W = np.zeros((3, 7)); b = np.zeros(7); hist, vh, ups = [], [], 0
    for _ in range(ep):
        perm = rng.permutation(len(A))
        for s in range(0, len(A), bs):
            j = perm[s:s + bs]; g = (sm(A[j] @ W + b) - Y[j]) / len(j)
            W -= lr * A[j].T @ g; b -= lr * g.sum(0); ups += 1
        hist.append(float(-np.mean(np.log(np.clip((sm(A @ W + b) * Y).sum(1), 1e-12, 1)))))
        vh.append(float(-np.mean(np.log(np.clip((sm(B @ W + b) * Yb).sum(1), 1e-12, 1)))))
    return hist, vh, p1((sm(B @ W + b).argmax(1) == yi).mean()), ups
LRS = [0.001, 0.01, 0.1, 1, 10, 50]
R["lr"] = []
for l in LRS:
    h, _, a, _ = sgd(A, B, ya, yb, l, 16, 100)
    R["lr"].append(dict(lr=l, ep1=r3(h[0]), ep100=r3(h[-1]), max=r3(max(h)), acc=a, curve=[r3(min(v, 9.99)) for v in h]))
lr20 = {l: [] for l in LRS}
for s in range(20):
    a_, b_, A_, B_, ya_, yb_ = split(s)
    for l in LRS: lr20[l].append(sgd(A_, B_, ya_, yb_, l, 16, 100)[2])
R["lr20"] = [dict(lr=l, mean=round(np.mean(v), 1), std=round(np.std(v), 1), min=min(v), max=max(v), wins=int(sum(x >= max(lr20[q][i] for q in LRS) for i, x in enumerate(v)))) for l, v in lr20.items()]
R["batch"] = []
for bs in [1, 16, len(A)]:
    h, _, a, u = sgd(A, B, ya, yb, 0.1, bs, 100)
    R["batch"].append(dict(bs=bs, ups=u, ep1=r3(h[0]), ep100=r3(h[-1]), acc=a, curve=[r3(v) for v in h]))
h, v, _, _ = sgd(A, B, ya, yb, 0.1, 16, 2000)
pts = [1, 5, 10, 30, 100, 300, 1000, 2000]
R["epoch"] = dict(pts=pts, train=[r3(h[e - 1]) for e in pts], test=[r3(v[e - 1]) for e in pts],
                  best=int(np.argmin(v)) + 1, best_loss=r3(min(v)),
                  curve_tr=[r3(h[int(e) - 1]) for e in np.unique(np.round(np.geomspace(1, 2000, 60)))],
                  curve_te=[r3(v[int(e) - 1]) for e in np.unique(np.round(np.geomspace(1, 2000, 60)))],
                  curve_ep=[int(e) for e in np.unique(np.round(np.geomspace(1, 2000, 60)))],
                  acc_at={str(e): sgd(A, B, ya, yb, 0.1, 16, e)[2] for e in [1, 10, 100, 300]})

# ---------- 7 손잡이 다시 돌리기: C · 비율 변수 · 스무 번 ----------
CS = [0.01, 0.1, 1, 10, 100, 1000]
rep = {f"C={c}": [] for c in CS}; rep["비율 변수 (C=1)"] = []; rep["KNN k=5"] = []
for s in range(20):
    a_, b_, A_, B_, ya_, yb_ = split(s)
    for c in CS:
        rep[f"C={c}"].append(p1(LogisticRegression(C=c, max_iter=20000).fit(A_, ya_).score(B_, yb_)))
    cols = F + ["HL"]; a2 = a_.assign(HL=a_.Height / a_.Length); b2 = b_.assign(HL=b_.Height / b_.Length)
    s2 = StandardScaler().fit(a2[cols])
    rep["비율 변수 (C=1)"].append(p1(LogisticRegression(max_iter=20000).fit(s2.transform(a2[cols]), ya_).score(s2.transform(b2[cols]), yb_)))
    rep["KNN k=5"].append(p1(KNeighborsClassifier(5).fit(A_, ya_).score(B_, yb_)))
st = lambda v: dict(mean=round(np.mean(v), 1), std=round(np.std(v), 1), min=min(v), max=max(v), runs=v)
R["knobs"] = {k: st(v) for k, v in rep.items()}
R["C_cv42"] = [[c, p1(cross_val_score(LogisticRegression(C=c, max_iter=20000), A, ya, cv=cv).mean())] for c in CS]
bestC = max(CS, key=lambda c: R["knobs"][f"C={c}"]["mean"])
R["knob_gain"] = dict(bestC=bestC, C=round(R["knobs"][f"C={bestC}"]["mean"] - R["knobs"]["C=1"]["mean"], 1),
                      ratio=round(R["knobs"]["비율 변수 (C=1)"]["mean"] - R["knobs"]["C=1"]["mean"], 1))

# ---------- 8 사수 여러 명: 앙상블 ----------
def models(s):
    v = [("lr", LogisticRegression(C=bestC, max_iter=20000)), ("knn", KNeighborsClassifier(5)), ("svc", SVC(probability=True, random_state=s))]
    return {"나무 하나": DecisionTreeClassifier(random_state=s),
            "배깅 · 나무 100그루": BaggingClassifier(DecisionTreeClassifier(), n_estimators=100, random_state=s),
            "하드 보팅": VotingClassifier(v, voting="hard"), "소프트 보팅": VotingClassifier(v, voting="soft"),
            "부스팅 · 그루터기 30개": AdaBoostClassifier(DecisionTreeClassifier(max_depth=1), n_estimators=30, random_state=s),
            "스태킹": StackingClassifier(v, final_estimator=LogisticRegression(max_iter=20000), cv=5),
            f"로지스틱 C={bestC} (튜닝)": LogisticRegression(C=bestC, max_iter=20000)}
ens = {}
for s in range(20):
    a_, b_, A_, B_, ya_, yb_ = split(s)
    for k, m in models(s).items(): ens.setdefault(k, []).append(p1(m.fit(A_, ya_).score(B_, yb_)))
R["ens"] = {k: st(v) for k, v in ens.items()}
R["bag_gain"] = round(R["ens"]["배깅 · 나무 100그루"]["mean"] - R["ens"]["나무 하나"]["mean"], 1)
# 대표 분할: 시험 물고기마다 나무 하나 / 숲의 판정과 숲의 표 비율
t1 = DecisionTreeClassifier(random_state=42).fit(A, ya)
bg = BaggingClassifier(DecisionTreeClassifier(), n_estimators=100, random_state=42).fit(A, ya)
pv = np.zeros((len(B), 7))                                                  # 나무 100그루의 표 (어종 순서 = CL)
for e, fs in zip(bg.estimators_, bg.estimators_features_):
    pv[np.arange(len(B)), e.predict(B[:, fs]).astype(int)] += 1
R["ens42"] = dict(tree=p1(t1.score(B, yb)), bag=p1(bg.score(B, yb)),
                  fish=[dict(i=int(te.index[j]), true=ci[yb[j]], tree=ci[t1.predict(B[j:j + 1])[0]], bag=ci[bg.predict(B[j:j + 1])[0]],
                             share=r3(pv[j].max() / 100), top=int(pv[j].argmax())) for j in range(len(B))])

json.dump(R, open("data/fish_run.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
show = {k: R[k] for k in ["n", "n_train", "n_test", "k42", "knob_gain", "bag_gain", "C_cv42", "ens42"] if k != "ens42"}
show["peek"] = {k: v for k, v in R["peek"].items() if k != "runs"}
show["land"] = {k: R["land"][k] for k in ["n", "n_perch", "b", "w_opt", "loss_opt", "acc_opt"]}
show["gd_end"] = {k: v[-1] for k, v in R["gd"].items()}
show["lr"] = [{k: v for k, v in x.items() if k != "curve"} for x in R["lr"]]
show["lr20"] = R["lr20"]
show["batch"] = [{k: v for k, v in x.items() if k != "curve"} for x in R["batch"]]
show["epoch"] = {k: v for k, v in R["epoch"].items() if not k.startswith("curve")}
show["knobs"] = {k: {a: b for a, b in v.items() if a != "runs"} for k, v in R["knobs"].items()}
show["ens"] = {k: {a: b for a, b in v.items() if a != "runs"} for k, v in R["ens"].items()}
show["ens42"] = {k: v for k, v in R["ens42"].items() if k != "fish"}
print(json.dumps(show, ensure_ascii=False, indent=1))
