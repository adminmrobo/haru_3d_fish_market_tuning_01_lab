/* ---------- EP.12 장면: 생선 가게 영점 잡기 (파트 1~10) ----------
   모든 점·곡선·곡면·막대는 실험 기록 D(tools/experiment.py → data/fish_run.json)에서 온 값으로 그린다.
   화면 좌표 0~12 상자: x1 길이 8~63 cm → 0~12, x2 높이 cm × 0.55, x3 두께 cm × 1.45 */
const ROWS=D.rows, TE=ROWS.filter(r=>!r[4]), TR=ROWS.filter(r=>r[4]);
const M1=v=>(v-8)/4.6, M2=v=>v*.55, M3=v=>v*1.45;
const SPN=D.species.map(s=>s[1]);
const SPC=()=>C.glow?["#f5c451","#b48cff","#4fb4ff","#3cc48c","#ff6a4d","#5fd8f0","#ff7ab8"]:["#d9961a","#8a5cc8","#1f8fd6","#2a9d6f","#e4572e","#1a9fc0","#c94b8e"];
const FACES={};["f_x1","f_x2","f_x3","f_haru","f_fly","f_jup","f_doc"].forEach(k=>{const im=new Image();im.src=HARU[k];FACES[k]=im});
const NARROW=()=>W<560;
const pc=v=>v.toFixed(1)+"%", pp=v=>(v>0?"+":"")+v.toFixed(1)+"%p", f3=v=>v.toFixed(3);
const KN=D.knobs, EN=D.ens, LR20=D.lr20;

function cam(o={}){const s=Math.min(W*(o.wk||1),H)/(o.k||(W<560?24.5:21));return cam3((o.cx??W/2),(o.cy??H*.56),s,o.T||0,{yaw:o.yaw??0.12,pit:o.pit??.34,center:o.center||[6,4.6,6],dist:o.dist||70})}
function axesN(pr,ax,o={}){const L=[12,ax[1].len||10.5,12];c.lineWidth=1;
  for(let i=0;i<=12;i++){const maj=i%2===0;c.strokeStyle=C.grid;c.globalAlpha=(maj?.9:.45)*(o.al??1);let a=pr(i,0,0),b=pr(i,0,12);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();a=pr(0,0,i);b=pr(12,0,i);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}c.globalAlpha=1;
  const k=o.grow??1;
  ax.forEach((A,j)=>{if(A.hide)return;const e=[0,0,0];e[j]=(L[j]+1.6)*k;const o0=pr(0,0,0),p=pr(...e),col=[C.X,C.Y,C.Z][j];c.globalAlpha=A.al??1;c.strokeStyle=col;c.lineWidth=2.6;c.beginPath();c.moveTo(o0[0],o0[1]);c.lineTo(p[0],p[1]);c.stroke();
    const e2=e.slice();e2[j]-=.8;const q=pr(...e2),ang=Math.atan2(p[1]-q[1],p[0]-q[0]);c.fillStyle=col;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(p[0]-9*Math.cos(ang-.4),p[1]-9*Math.sin(ang-.4));c.lineTo(p[0]-9*Math.cos(ang+.4),p[1]-9*Math.sin(ang+.4));c.fill();
    if(k>=.98){const lx=p[0]+16*Math.cos(ang),ly=p[1]+16*Math.sin(ang);
      if(A.face){const fi=FACES[A.face],r=NARROW()?13:17;c.save();c.beginPath();c.arc(lx,ly-r-4,r,0,7);c.fillStyle="#fff";c.fill();if(fi.complete&&fi.naturalWidth){c.clip();c.drawImage(fi,lx-r,ly-2*r-4,2*r,2*r)}c.restore();c.strokeStyle=col;c.lineWidth=2.5;c.beginPath();c.arc(lx,ly-r-4,r,0,7);c.stroke()}
      txt(A.name,lx,ly+10,{a:"center",s:NARROW()?11:13,w:800,col})}
    (A.ticks||[]).forEach(([v,s])=>{const t=[0,0,0];t[j]=v;const P=pr(...t);txt(s,P[0]+(j===1?-8:0),P[1]+(j===1?4:15),{a:j===1?"right":"center",s:9,mono:1,w:600,col,al:.9})});c.globalAlpha=1});
  const o0=pr(0,0,0);txt("(0, 0, 0)",o0[0]-6,o0[1]+16,{a:"right",s:10,mono:1,w:600,col:C.mute,al:o.al??1})}
const AX_F=[{name:"x1 길이",face:"f_x1",ticks:[[M1(20),"20"],[M1(40),"40"],[M1(60),"60cm"]]},{name:"x2 높이",face:"f_x2",ticks:[[M2(5),"5"],[M2(10),"10"],[M2(15),"15"]],len:10.5},{name:"x3 두께",face:"f_x3",ticks:[[M3(2),"2"],[M3(4),"4"],[M3(6),"6"],[M3(8),"8"]]}];
function dots(pts){pts.map(p=>({p,s:p.pr})).sort((a,b)=>a.s[2]-b.s[2]).forEach(({p,s})=>{c.globalAlpha=p.al??1;c.beginPath();c.arc(s[0],s[1],p.r||3.2,0,7);if(p.hollow){c.strokeStyle=p.col;c.lineWidth=1.8;c.stroke()}else{c.fillStyle=p.col;c.fill()}if(p.ring){c.strokeStyle=p.ring;c.lineWidth=p.rw||2;c.beginPath();c.arc(s[0],s[1],(p.r||3.2)+3,0,7);c.stroke()}c.globalAlpha=1})}
function poly(pr,P,fill,stroke,al=1,lw=1){const q=P.map(v=>pr(...v));c.beginPath();q.forEach((s,i)=>i?c.lineTo(s[0],s[1]):c.moveTo(s[0],s[1]));c.closePath();c.globalAlpha=al;if(fill){c.fillStyle=fill;c.fill()}c.globalAlpha=Math.min(1,al*1.6);if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}c.globalAlpha=1}
function line3(pr,a,b,col,lw=1.5,dash){const A=pr(...a),B=pr(...b);c.save();if(dash)c.setLineDash(dash);c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.stroke();c.restore()}
function chips(list,y){const NW=NARROW();let x=12;list.forEach(([a,b,col])=>{c.font=`800 ${NW?11:13}px ui-monospace,Menlo,monospace`;const w1=c.measureText(a).width;c.font=`600 ${NW?9:11}px system-ui`;const w2=c.measureText(b).width,w=w1+w2+22;
  if(x+w>W-8){x=12;y+=NW?26:30}rr(x,y,w,NW?22:26,6);c.fillStyle=C.panel;c.fill();c.strokeStyle=col;c.lineWidth=1.4;c.stroke();txt(a,x+8,y+(NW?15:18),{s:NW?11:13,w:800,mono:1,col});txt(b,x+14+w1,y+(NW?15:17),{s:NW?9:11,w:600,col:C.mute});x+=w+8})}
const KEY=()=>[[pp(D.peek.gap),"시험지로 고른 k · 부풀림",C.plain],[pp(D.knob_gain.C),"C 손잡이 · 20번 평균",C.sum],[pp(D.bag_gain),"나무 하나 → 숲",C.drop]];
const posF=r=>[M1(r[0]),M2(r[1]),M3(r[2])];
function legend(y){const NW=NARROW(),col=SPC();let x=12;SPN.forEach((n,i)=>{c.font=`700 ${NW?9:11}px system-ui`;const w=c.measureText(n).width+18;if(x+w>W-8){x=12;y+=NW?16:18}c.beginPath();c.arc(x+5,y-4,4,0,7);c.fillStyle=col[i];c.fill();txt(n,x+12,y,{s:NW?9:11,w:700,col:C.mute});x+=w})}
/* 2D 막대 (가로): items = [이름, 평균, 최소, 최대, 색] */
function hbars(x,y,w,h,items,o={}){panel(x,y,w,h);const NW=NARROW(),lw=o.lw||(NW?92:138),top=o.title?30:12,rh=(h-top-(o.foot?22:8))/items.length,lo=o.lo??40,hi=o.hi??100,X=v=>x+lw+(v-lo)/(hi-lo)*(w-lw-(NW?44:56));
  if(o.title)txt(o.title,x+10,y+19,{s:NW?11:12,w:800});
  [lo,(lo+hi)/2,hi].forEach(t=>{c.strokeStyle=C.grid;c.lineWidth=1;c.beginPath();c.moveTo(X(t),y+top-4);c.lineTo(X(t),y+top+rh*items.length);c.stroke();if(o.foot)txt(t+"%",X(t),y+h-8,{a:"center",s:9,mono:1,col:C.mute})});
  items.forEach(([n,m,a,b,col,al],i)=>{const yy=y+top+rh*i+rh/2,k=o.k?.(i)??1;if(k<=0)return;c.globalAlpha=(al??1)*k;txt(n,x+8,yy+4,{s:NW?9:11,w:700,col:C.ink});
    if(a!=null){c.strokeStyle=col;c.lineWidth=1.4;c.beginPath();c.moveTo(X(a),yy);c.lineTo(X(b),yy);c.moveTo(X(a),yy-4);c.lineTo(X(a),yy+4);c.moveTo(X(b),yy-4);c.lineTo(X(b),yy+4);c.stroke()}
    c.globalAlpha=(al??1)*k;rr(X(lo),yy-Math.min(7,rh*.28),Math.max(2,(X(lo+(m-lo)*k)-X(lo))),Math.min(14,rh*.56),3);c.fillStyle=col;c.globalAlpha=.75*(al??1)*k;c.fill();c.globalAlpha=(al??1)*k;
    txt(pc(m),Math.max(X(m),X(b??m))+6,yy+4,{s:NW?9:11,mono:1,w:800,col:C.ink});c.globalAlpha=1})}

/* ---------- 1 인트로: 물고기 158마리, 축 셋 ---------- */
function s1(si,f,T){const NW=NARROW(),col=SPC();const pr=cam({T});const grow=si===0?ease(f*1.3):1;axesN(pr,AX_F,{grow});
  const n=si===0?0:si===1?Math.floor(ROWS.length*ease(f*1.4)):ROWS.length;
  dots(ROWS.slice(0,n).map(r=>({pr:pr(...posF(r)),col:col[r[3]],r:NW?2.4:3.2,al:.9})));
  if(si>=1)badge(`물고기 ${n}마리`,NW?W/2:W-80,NW?H-30:H-22,{s:NW?11:13,col:C.sum});
  if(si>=1)legend(NW?H-6:H-44);
  if(si>=2)chips(KEY(),10)}

/* ---------- 2 판 짜기: 봉인된 시험지 ---------- */
function s2(si,f,T){const NW=NARROW(),col=SPC();
  if(si===0){const pr=cam({T});axesN(pr,AX_F);const k=ease(f*1.4);
    dots(ROWS.map(r=>{const p=posF(r);if(!r[4])p[1]+=k*1.4;return{pr:pr(...p),col:col[r[3]],r:NW?2.4:3.1,hollow:!r[4]&&k>.5,al:.9,ring:!r[4]&&k>.5?C.sum:null,rw:1}}));
    badge(`학습 ${D.n_train}마리 ●   시험지 ${D.n_test}마리 ○ 봉인`,W/2,22,{s:NW?11:13,col:C.sum,al:k});return}
  if(si<=3){/* k 표: 학습 · 교차검증 · 시험지 */const x=12,y=12,w=W-24,h=H-24,m=chart(x,y,w,h,{xr:[-.6,5.6],yr:[60,100],xt:[0,1,2,3,4,5],yt:[60,70,80,90,100],xf:i=>"k="+D.k42[i].k,yf:v=>v+"%",title:"KNN · 이웃 수 k에 따른 정답률 (대표 분할)",pl:40,pb:24});
    const ser=[["train","학습 물고기",C.off,1],["cv","교차검증 (학습 안에서 다섯 묶음)",C.drop,si>=3],["test","봉인한 시험지",C.sum,si>=2]],bw=Math.min(30,(m.bw/6)/4);
    ser.forEach(([key,name,cl,on],j)=>{if(!on)return;D.k42.forEach((r,i)=>{const X=m.X(i)+(j-1)*bw*1.15,Y=m.Y(Math.max(60,r[key]));c.fillStyle=cl;c.globalAlpha=key==="train"&&si>=2?.45:.9;c.fillRect(X-bw/2,Y,bw,m.Y(60)-Y);c.globalAlpha=1;
      if((key==="train"&&si===1&&i===0)||(key==="test"&&si>=2&&r.test===Math.max(...D.k42.map(q=>q.test)))||(key==="cv"&&si>=3&&r.cv===Math.max(...D.k42.map(q=>q.cv))))badge(pc(r[key]),X,Y-14,{s:11,col:cl})});
      txt("■ "+name,m.bx+8+j*(NW?96:190),m.by+12,{s:NW?9:11,w:700,col:cl})});
    if(si===2)badge("시험지를 보고 고르기 = 반칙",W/2,H-48,{s:NW?11:13,col:C.plain});
    if(si===3)badge("교차검증으로 고른 k로 시험지를 딱 한 번",W/2,H-48,{s:NW?11:13,col:C.drop});return}
  /* 분할 20번: 시험지로 고른 점수 vs 교차검증으로 고른 점수 */const P=D.peek,m=chart(12,12,W-24,H-24,{xr:[-.5,19.5],yr:[60,100],xt:[0,4,9,14,19],yt:[60,70,80,90,100],xf:i=>"#"+(i+1),yf:v=>v+"%",title:"분할 20번 · 같은 KNN, 고르는 방법만 다르게",pl:40});
  const n=Math.min(20,Math.floor(f*30)+(si===5?20:1));
  [[0,C.plain,"시험지로 고른 k"],[1,C.drop,"교차검증으로 고른 k"]].forEach(([k,cl,name],j)=>{P.runs.slice(0,n).forEach((r,i)=>{c.beginPath();c.arc(m.X(i)+(j?4:-4),m.Y(r[k]),4,0,7);c.fillStyle=cl;c.globalAlpha=.85;c.fill();c.globalAlpha=1});
    const mv=k?P.honest:P.peek;if(n>=20){pline(m,[-.5,19.5],[mv,mv],cl,2,{dash:1});txt(`평균 ${pc(mv)}`,m.bx+m.bw-6,m.Y(mv)+(k?16:-6),{a:"right",s:12,mono:1,w:800,col:cl})}
    txt("● "+name,m.bx+8+j*(NW?110:170),m.by+12,{s:NW?9:11,w:700,col:cl})});
  if(si===5)badge(`부풀림 ${pp(P.gap)}`,W/2,H-46,{s:NW?13:16,col:C.plain})}

/* ---------- 3 정확도는 계단, 손실은 비탈 ---------- */
function s3(si,f,T){const NW=NARROW(),S=D.slice,gap=10,h=(H-24-gap)/2;
  const a=chart(12,12,W-24,h,{xr:[-27,3],yr:[.5,.9],xt:[-25,-20,-15,-10,-5,0],yt:[.5,.6,.7,.8,.9],yf:v=>v.toFixed(1),title:`정답률 · 로치 vs 농어 (w2 = ${S.w2.toFixed(1)}로 고정)`,pl:40,pb:20});
  pline(a,S.x,S.acc,C.sum,2.2);
  const b=chart(12,12+h+gap,W-24,h,{xr:[-27,3],yr:[0,2.4],xt:[-25,-20,-15,-10,-5,0],yt:[0,.8,1.6,2.4],yf:v=>v.toFixed(1),title:"손실 (크로스 엔트로피)",pl:40,pb:20});
  if(si>=3){const k=si===3?ease(f*1.3):1,n=Math.max(2,Math.floor(S.x.length*k));pline(b,S.x.slice(0,n),S.loss.slice(0,n).map(v=>Math.min(2.4,v)),C.drop,2.4)}
  else txt("손실은 다음 대사에서 꺼내요",b.bx+b.bw/2,b.by+b.bh/2,{a:"center",s:12,w:700,col:C.mute});
  const wx=si===0?-20:si<=2?-25+27*ease(f):-25+20*ease(f*1.6),i=Math.round((wx+27)/30*(S.x.length-1)),Y=a.Y(S.acc[i]);
  c.beginPath();c.arc(a.X(S.x[i]),Y,6,0,7);c.fillStyle=C.plain;c.fill();c.strokeStyle=C.ink;c.lineWidth=1.5;c.stroke();txt(`w1 = ${S.x[i].toFixed(1)}`,a.X(S.x[i]),Y-12,{a:"center",s:11,mono:1,w:800,col:C.plain});
  if(si===2){const j0=Math.max(0,i-6),j1=Math.min(S.x.length-1,i+6);if(S.acc[j0]===S.acc[j1])badge("평평한 계단 · 기울기 0",a.X(S.x[i]),Y+26,{s:11,col:C.plain});else badge("뚝! 갑자기 한 계단 바뀜",a.X(S.x[i]),Y+26,{s:11,col:C.plain})}
  if(si>=3){const L=Math.min(2.4,S.loss[i]);c.beginPath();c.arc(b.X(S.x[i]),b.Y(L),6,0,7);c.fillStyle=C.drop;c.fill();c.strokeStyle=C.ink;c.lineWidth=1.5;c.stroke()}
  if(si===3&&f>.65){const j=Math.min(S.x.length-2,i),sl=(S.loss[j+1]-S.loss[j])/(S.x[j+1]-S.x[j]),x0=S.x[i],y0=Math.min(2.4,S.loss[i]),dx=sl>0?-3:3;
    c.save();c.strokeStyle=C.sum;c.lineWidth=3;c.beginPath();c.moveTo(b.X(x0),b.Y(y0));c.lineTo(b.X(x0+dx),b.Y(Math.max(0,y0+sl*dx)));c.stroke();c.restore();badge("내려가는 방향이 보여요",b.X(x0+dx),b.Y(Math.max(0,y0+sl*dx))-16,{s:11,col:C.sum})}}

/* ---------- 4·5 손실 그릇과 경사하강법 ---------- */
const LD=D.land,G1=LD.g1,G2=LD.g2,LC=3,HS=3;
const A0=G1[0],A1=G1[G1.length-1],B0=G2[0],B1=G2[G2.length-1],WX=w=>(w-A0)/(A1-A0)*12, WZ=w=>(w-B0)/(B1-B0)*12, LY=v=>Math.min(LC,v)*HS;
const QUADS=(()=>{const q=[];for(let j=0;j<G2.length-1;j++)for(let i=0;i<G1.length-1;i++)q.push([i,j]);return q})();
function bowl(pr,al=.6){const out=QUADS.map(([i,j])=>{const P=[[WX(G1[i]),LY(LD.L[j][i]),WZ(G2[j])],[WX(G1[i+1]),LY(LD.L[j][i+1]),WZ(G2[j])],[WX(G1[i+1]),LY(LD.L[j+1][i+1]),WZ(G2[j+1])],[WX(G1[i]),LY(LD.L[j+1][i]),WZ(G2[j+1])]],Q=P.map(v=>pr(...v)),dz=(Q[0][2]+Q[2][2])/2,hv=(P[0][1]+P[2][1])/2/(LC*HS);return{Q,dz,hv}});
  out.sort((a,b)=>a.dz-b.dz).forEach(({Q,hv})=>{c.beginPath();Q.forEach((s,k)=>k?c.lineTo(s[0],s[1]):c.moveTo(s[0],s[1]));c.closePath();c.fillStyle=mix(C.drop,C.plain,hv);c.globalAlpha=al;c.fill();c.globalAlpha=al*.6;c.strokeStyle=C.bg;c.lineWidth=.5;c.stroke();c.globalAlpha=1})}
const clampW=(a,b)=>[Math.max(A0,Math.min(A1,a)),Math.max(B0,Math.min(B1,b))];
function ballPath(pr,path,n,col,lab){const pts=path.slice(0,n+1).map(p=>{const[a,b]=clampW(p[0],p[1]);return pr(WX(a),LY(p[2])+.25,WZ(b))});c.strokeStyle=col;c.lineWidth=2.2;c.beginPath();pts.forEach((s,i)=>i?c.lineTo(s[0],s[1]):c.moveTo(s[0],s[1]));c.stroke();
  pts.forEach((s,i)=>{if(i%5===0){c.beginPath();c.arc(s[0],s[1],2,0,7);c.fillStyle=col;c.fill()}});const e=pts[pts.length-1];c.beginPath();c.arc(e[0],e[1],7,0,7);c.fillStyle=col;c.fill();c.strokeStyle=C.ink;c.lineWidth=2;c.stroke();if(lab)txt(lab,e[0]+10,e[1]-8,{s:11,w:800,mono:1,col})}
const AX_W=[{name:"w1",ticks:[[WX(-20),"-20"],[WX(-10),"-10"],[WX(0),"0"]]},{name:"손실",ticks:[[LY(1),"1"],[LY(2),"2"],[LY(3),"3+"]],len:LC*HS+.5},{name:"w2",ticks:[[WZ(10),"10"],[WZ(20),"20"],[WZ(30),"30"]]}];
function bottomMark(pr){const P=pr(WX(LD.w_opt[0]),LY(LD.loss_opt),WZ(LD.w_opt[1]));c.save();c.strokeStyle=C.sum;c.lineWidth=2;c.setLineDash([3,3]);c.beginPath();c.arc(P[0],P[1],9,0,7);c.stroke();c.restore();txt("바닥",P[0]-12,P[1]+4,{a:"right",s:11,w:800,col:C.sum})}
function s4(si,f,T){const NW=NARROW();const pr=cam({T,center:[6,3.4,6],pit:.5});axesN(pr,AX_W);bowl(pr,si===0?.6*ease(f*1.5):.6);bottomMark(pr);
  const path=D.gd["10"];if(si>=1){const n=si===1?Math.floor(80*ease(f)):80;ballPath(pr,path,n,C.sum,`손실 ${path[n][2].toFixed(3)}`)}
  if(si>=2)badge(`그릇 바닥 · 손실 ${f3(LD.loss_opt)} · 정답률 ${pc(LD.acc_opt*100)}`,W/2,20,{s:NW?11:13,col:C.sum});
  if(si===3){/* 영점 비유: 과녁 */const r=NW?34:46,x=W-r-18,y=H-r-18;[1,.66,.33].forEach((k,i)=>{c.beginPath();c.arc(x,y,r*k,0,7);c.fillStyle=i%2?C.panel:C.grid;c.fill();c.strokeStyle=C.ink;c.lineWidth=1;c.stroke()});
    const hx=x+r*.55*(1-ease(f)),hy=y-r*.4*(1-ease(f));c.beginPath();c.arc(hx,hy,5,0,7);c.fillStyle=C.plain;c.fill();line3((a,b,z)=>[a,b,0],[x,y,0],[hx,hy,0],C.plain,1.4,[3,2]);txt("탄착점 ↔ 중심 = 손실",x,y-r-8,{a:"center",s:11,w:800,col:C.plain})}}
const ETA=[["1",C.off,"η 1"],["10",C.sum,"η 10"],["30",C.plain,"η 30"]];
function lrChart(si,f){const NW=NARROW(),m=chart(12,12,W-24,H-24,{xr:[1,100],yr:[0,3],xt:[1,20,40,60,80,100],yt:[0,1,2,3],yf:v=>v.toFixed(0),title:"일곱 어종 · 학습률별 학습 손실 (배치 16, 100바퀴)",pl:34});
  const cols=[C.off,C.dash,C.drop,C.Y,C.sum,C.plain],xs=Array.from({length:100},(_,i)=>i+1);
  D.lr.forEach((r,i)=>{const k=ease(f*1.4),n=Math.max(2,Math.floor(100*k));pline(m,xs.slice(0,n),r.curve.slice(0,n).map(v=>Math.min(3,v)),cols[i],r.lr===10?3:1.8);
    const yy=m.Y(Math.min(3,r.curve[99]));txt(`${r.lr} · ${pc(r.acc)}`,m.bx+m.bw-4,yy+(i%2?12:-4),{a:"right",s:NW?9:11,mono:1,w:800,col:cols[i]})});
  txt("숫자 = 학습률 · 시험지 정답률",m.bx+8,m.by+12,{s:NW?9:11,w:700,col:C.mute});
  const top=D.lr.reduce((a,b)=>b.acc>a.acc?b:a);if(si>=2)badge(`대표 분할 1등 · 학습률 ${top.lr} · ${pc(top.acc)}`,W/2,H-46,{s:NW?11:13,col:C.sum})}
function s5(si,f,T){const NW=NARROW();
  if(si<=1){const pr=cam({T,center:[6,3.4,6],pit:.5});axesN(pr,AX_W);bowl(pr,.45);bottomMark(pr);
    const list=si===0?[ETA[1]]:ETA;list.forEach(([k,cl,lab])=>{const n=si===1?Math.floor(80*ease(f)):80;ballPath(pr,D.gd[k],n,cl,lab)});
    badge(si===0?"한 걸음 크기 = 학습률 η":"80걸음씩 · 너무 작게 / 알맞게 / 너무 크게",W/2,20,{s:NW?11:13,col:C.sum});return}
  if(si===2){lrChart(si,f);return}
  /* 분할 20번 평균 */const it=LR20.map(r=>[`학습률 ${r.lr}`,r.mean,r.min,r.max,r.lr===10?C.sum:r.lr===1?C.drop:C.off]);
  hbars(12,12,W-24,H-24,it,{title:"분할 20번 · 학습률별 시험지 정답률 (평균 · 최소~최대)",lo:40,hi:100,foot:1,k:i=>si===3?ease(f*2-i*.15):1})}

/* ---------- 6 배치 · 에포크 ---------- */
function s6(si,f,T){const NW=NARROW();
  if(si<=1){const m=chart(12,12,W-24,H-24,{xr:[1,100],yr:[0,2],xt:[1,20,40,60,80,100],yt:[0,.5,1,1.5,2],yf:v=>v.toFixed(1),title:"학습률 0.1 · 배치 크기별 학습 손실 (100바퀴)",pl:36});const xs=Array.from({length:100},(_,i)=>i+1),cols=[C.plain,C.sum,C.drop];
    D.batch.forEach((b,i)=>{const n=Math.max(2,Math.floor(100*ease(f*1.3)));pline(m,xs.slice(0,n),b.curve.slice(0,n),cols[i],2.4);txt(`배치 ${b.bs} · 고친 횟수 ${b.ups.toLocaleString()} · 손실 ${f3(b.ep100)}`,m.bx+m.bw-4,m.Y(b.ep100)+(i===2?-8:i===1?-8:14),{a:"right",s:NW?9:11,mono:1,w:800,col:cols[i]})});
    if(si===1)badge(`전체 배치 = 한 바퀴에 한 번만 고침`,W/2,H-46,{s:NW?11:13,col:C.drop});return}
  const E=D.epoch,lx=v=>Math.log10(v),m=chart(12,12,W-24,H-24,{xr:[0,lx(2000)],yr:[0,1.8],xt:[0,1,2,3],yt:[0,.6,1.2,1.8],xf:v=>[1,10,100,1000][v]+"바퀴",yf:v=>v.toFixed(1),title:"에포크 · 학습 손실과 시험지 손실 (배치 16, 학습률 0.1)",pl:36});
  const n=Math.max(2,Math.floor(E.curve_ep.length*(si===2?ease(f*1.3):1)));pline(m,E.curve_ep.slice(0,n).map(lx),E.curve_tr.slice(0,n),C.off,2.2);pline(m,E.curve_ep.slice(0,n).map(lx),E.curve_te.slice(0,n),C.plain,2.6);
  txt("── 학습 손실",m.bx+8,m.by+12,{s:11,w:700,col:C.off});txt("── 시험지 손실",m.bx+(NW?90:110),m.by+12,{s:11,w:700,col:C.plain});
  if(si>=3)Object.entries(E.acc_at).forEach(([e,a])=>{const X=m.X(lx(+e)),k=E.pts.indexOf(+e),Y=m.Y(E.test[k]);c.beginPath();c.arc(X,Y,5,0,7);c.fillStyle=C.sum;c.fill();txt(pc(a),X,Y-10,{a:"center",s:NW?9:11,mono:1,w:800,col:C.sum})});
  if(si>=3)badge(`2,000바퀴 시험지 손실 ${f3(E.test[E.test.length-1])} · 아직 내려가는 중`,W/2,H-46,{s:NW?10:12,col:C.plain})}

/* ---------- 7 손잡이 다시 돌리기: C · 비율 변수 · 흔들림 ---------- */
function s7(si,f,T){const NW=NARROW(),CS=[0.01,0.1,1,10,100,1000],lx=Math.log10,m=chart(12,12,W-24,H-24,{xr:[-2.4,3.4],yr:[35,100],xt:[-2,-1,0,1,2,3],yt:[40,60,80,100],xf:v=>"C="+[0.01,0.1,1,10,100,1000][v+2],yf:v=>v+"%",title:"로지스틱 회귀 · 규제 손잡이 C (분할 20번)",pl:40});
  const k=si===0?ease(f*1.3):1,ms=CS.map(c=>KN["C="+c].mean),n=Math.max(1,Math.ceil(CS.length*k));
  if(si>=3){c.fillStyle=C.sum;c.globalAlpha=.16;c.beginPath();CS.forEach((cc,i)=>{const X=m.X(lx(cc)),Y=m.Y(KN["C="+cc].max);i?c.lineTo(X,Y):c.moveTo(X,Y)});[...CS].reverse().forEach(cc=>c.lineTo(m.X(lx(cc)),m.Y(KN["C="+cc].min)));c.closePath();c.fill();c.globalAlpha=1}
  CS.slice(0,n).forEach((cc,i)=>KN["C="+cc].runs.forEach((v,j)=>{c.globalAlpha=.3;c.fillStyle=C.sum;c.fillRect(m.X(lx(cc))-6+(j%7)*2,m.Y(v)-1.5,3,3);c.globalAlpha=1}));
  pline(m,CS.slice(0,n).map(lx),ms.slice(0,n),C.sum,2.6,{dots:1});CS.slice(0,n).forEach((cc,i)=>txt(pc(ms[i]),m.X(lx(cc)),m.Y(ms[i])-10,{a:"center",s:NW?9:11,mono:1,w:800,col:C.sum}));
  const knn=KN["KNN k=5"].mean;pline(m,[-2.4,3.4],[knn,knn],C.dash,1.2,{dash:1});txt(`KNN k=5 · ${pc(knn)}`,m.bx+6,m.Y(knn)+14,{s:NW?9:11,w:700,col:C.mute});
  if(si>=1)badge(`기본 C=1 → C=${D.knob_gain.bestC} · ${pp(D.knob_gain.C)}`,W/2,H-74,{s:NW?11:13,col:C.sum});
  if(si>=2){const r=KN["비율 변수 (C=1)"].mean,X=m.X(0)+16,Y=m.Y(r);c.fillStyle=C.vio;c.beginPath();c.moveTo(X,Y-7);c.lineTo(X+7,Y);c.lineTo(X,Y+7);c.lineTo(X-7,Y);c.closePath();c.fill();txt(`비율 변수 · ${pp(D.knob_gain.ratio)}`,X+10,Y+18,{s:NW?9:11,w:800,col:C.vio})}
  if(si>=3){const b=KN["C="+D.knob_gain.bestC];badge(`같은 모델도 분할마다 ${pc(b.min)} ~ ${pc(b.max)}`,W/2,H-46,{s:NW?11:13,col:C.plain})}}

/* ---------- 8 사수 여러 명: 앙상블 ---------- */
const FISH=D.ens42.fish;
function s8(si,f,T){const NW=NARROW(),col=SPC();
  if(si<=1){const pr=cam({T});axesN(pr,AX_F,{al:.7});const k=si===1?ease(f*1.3):0;
    FISH.forEach(F=>{const r=ROWS[F.i],p=posF(r);if(k>0){const q=[p[0],p[1]+F.share*3*k,p[2]];line3(pr,p,q,F.bag===F.true?C.drop:C.plain,2.2)}});
    dots(FISH.map(F=>{const r=ROWS[F.i];const wT=F.tree!==F.true,wB=F.bag!==F.true;return{pr:pr(...posF(r)),col:col[F.true],r:NW?3:4,ring:si===0?(wT?C.plain:null):(wB?C.drop:null),rw:2.4}}));
    badge(si===0?`나무 하나 · 시험지 ${pc(D.ens42.tree)} · ○ 틀림`:`숲 100그루 · 시험지 ${pc(D.ens42.bag)} · 막대 = 표가 모인 비율`,W/2,20,{s:NW?11:13,col:si===0?C.plain:C.drop});
    txt("대표 분할 · 시험지 물고기 40마리",W/2,H-12,{a:"center",s:11,w:700,col:C.mute});return}
  const order=["나무 하나","배깅 · 나무 100그루","부스팅 · 그루터기 30개","하드 보팅","소프트 보팅","스태킹",`로지스틱 C=${D.knob_gain.bestC} (튜닝)`],
    show=si===2?2:7,it=order.map((n,i)=>{const e=EN[n];return[n,e.mean,e.min,e.max,i>=6?C.sum:i<2?(i?C.drop:C.off):C.vio,i<show?1:0]});
  hbars(12,12,W-24,H-24,it,{title:"분할 20번 · 시험지 정답률 (평균 · 최소~최대)",lo:30,hi:100,foot:1,lw:NW?118:170});
  if(si===2)badge(`나무 하나 → 숲 ${pp(D.bag_gain)}`,W/2,H-46,{s:NW?11:13,col:C.drop})}

/* ---------- 9 연표 · 결과 ---------- */
const HIST=[[1951,"확률적 경사하강법","로빈스 · 먼로",C.sum],[1992,"스태킹","월퍼트",C.vio],[1995,"교차검증 비교","코하비",C.drop],[1996,"배깅","브라이먼",C.Y],[1997,"에이다부스트","프로인트 · 샤피르",C.plain]];
function s9(si,f,T){const NW=NARROW();
  if(si===0){const pr=cam({T,center:[7,3,3],yaw:.42,pit:.36,k:NW?19:20});line3(pr,[0,0,0],[14.6,0,0],C.X,2.4);const E=pr(15.2,0,0);txt("시간 →",E[0],E[1]+4,{s:12,w:800,col:C.X});
    HIST.forEach(([yr,n,who,col],i)=>{const vis=true,k=ease(f*2.4-i*.4);if(!vis||k<=0)return;const x=1.4+i*3,h=(2+i*1.2)*k,b0=x-.35,b1=x+.35;
      poly(pr,[[b0,0,0],[b1,0,0],[b1,h,0],[b0,h,0]],col,C.ink,.8,1);poly(pr,[[b1,0,0],[b1,0,.7],[b1,h,.7],[b1,h,0]],col,C.ink,.55,1);poly(pr,[[b0,h,0],[b1,h,0],[b1,h,.7],[b0,h,.7]],col,C.ink,.95,1);
      const Y=pr(x,0,0);txt(String(yr),Y[0],Y[1]+16,{a:"center",s:NW?10:12,mono:1,w:800,col:C.X,al:k});const P=pr(x,h+.3,.35);badge(n,P[0],P[1]-26,{s:NW?9:12,col,al:k});txt(who,P[0],P[1]-6,{a:"center",s:NW?9:11,w:600,col:C.mute,al:k})});return}
  const rows=[["층위","무엇을 돌렸나","분할 20번 결과"],["0층위 · 판 짜기","시험지로 k 고르기 → 교차검증",`${pc(D.peek.peek)} → ${pc(D.peek.honest)} (${pp(-D.peek.gap)})`],["① 가중치","경사하강법 · 로치 vs 농어",`손실 ${f3(LD.loss_opt)} · ${pc(LD.acc_opt*100)}`],
    ["② 학습률","대표 분할 1등 10 → 스무 번 평균",`${pc(LR20.find(r=>r.lr===10).mean)} (1은 ${pc(LR20.find(r=>r.lr===1).mean)})`],["② 손잡이 C",`C=1 → C=${D.knob_gain.bestC}`,`${pc(KN["C=1"].mean)} → ${pc(KN["C="+D.knob_gain.bestC].mean)} (${pp(D.knob_gain.C)})`],
    ["③ 결합","나무 하나 → 숲 100그루",`${pc(EN["나무 하나"].mean)} → ${pc(EN["배깅 · 나무 100그루"].mean)} (${pp(D.bag_gain)})`],["③ 결합","스태킹 vs 튜닝 로지스틱",`${pc(EN["스태킹"].mean)} vs ${pc(KN["C="+D.knob_gain.bestC].mean)}`]];
  const x=12,w=W-24,rh=Math.min(44,(H-40)/rows.length),y0=(H-rh*rows.length)/2;panel(x,y0-8,w,rh*rows.length+12);
  rows.forEach((r,i)=>{const y=y0+rh*i+rh*.62,al=i===0?1:Math.min(1,f*9-i+1);if(al<=0)return;r.forEach((v,j)=>txt(v,x+(NW?6:12)+(NW?[0,w*.25,w*.6]:[0,w*.22,w*.56])[j],y,{s:NW?(j===2?9:8):13,w:i===0?700:j===2?800:600,mono:j===2&&i>0,col:i===0?C.mute:j===2?C.sum:C.ink,al}));
    if(i>0){c.strokeStyle=C.grid;c.lineWidth=1;c.beginPath();c.moveTo(x+8,y0+rh*i);c.lineTo(x+w-8,y0+rh*i);c.stroke()}});
  txt(`물고기 ${D.n}마리 · 학습 ${D.n_train} · 시험지 ${D.n_test} · 세 특성 (길이, 높이, 두께)`,W/2,H-8,{a:"center",s:11,col:C.mute})}

/* ---------- 10 정리와 대가 ---------- */
function s10(si,f,T){const NW=NARROW(),col=SPC();const pr=cam({T});axesN(pr,AX_F);dots(ROWS.map(r=>({pr:pr(...posF(r)),col:col[r[3]],r:NW?2.2:2.9,al:.85})));
  const L=[["0층위 · 판 짜기","분할 · 교차검증",C.plain],["① 가중치","경사하강법",C.drop],["② 손잡이","학습률 · 배치 · 에포크 · C",C.sum],["③ 결합","배깅 · 보팅 · 스태킹",C.vio]];
  L.forEach(([a,b,cl],i)=>{const k=si===0?ease(f*2.2-i*.4):1;if(k<=0)return;const y=(NW?16:22)+i*(NW?24:30);rr(10,y-14,NW?170:230,NW?20:24,6);c.fillStyle=C.panel;c.globalAlpha=k;c.fill();c.strokeStyle=cl;c.lineWidth=1.4;c.stroke();txt(a,18,y+1,{s:NW?10:12,w:800,col:cl,al:k});txt(b,NW?92:128,y+1,{s:NW?9:11,w:600,col:C.mute,al:k});c.globalAlpha=1});
  if(si>=2)badge("시험지는 끝까지 봉인",W/2,H-16,{s:NW?11:13,col:C.sum})}

const S=[s1,s2,s3,s4,s5,s6,s7,s8,s9,s10];
