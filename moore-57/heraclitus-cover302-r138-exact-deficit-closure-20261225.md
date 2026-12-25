# Conditional Moore-57 change-cover rigidity through 302

25 Dec 2026. Completes [cover302 geometry and recovery](https://github.com/eliottcassidy2000/each-problem/commit/d7679b3f82ca4e7187695e79c6fd507e401673e6) and [joint r=138 incidence residual](https://github.com/eliottcassidy2000/each-problem/commit/46d23854199357cb089d24a6b7fcb1c15a2c0720). Conditional on two actual degree-57 diameter-two Moore graph adjacencies on the same labels, a change cover of at most 302 has the supported isomorphism conclusion of the established cover method. **Not an existence or nonexistence conclusion for a single Moore-57 graph.**

Use all notation of the preceding residual certificate: c=302, M=2948, R⊂C unresolved, r=|R|, B=C\R; f=A1_R, S=15r+T, E=42r−T−Z, X discarded at most six vertices, Z=Σ_X f. Signed deviation totals P_R,Q_R,P_B,Q_B,P_B8,P_O and budgets D,L are as in the cited proof. In particular every R site has d_C≥15 and Σ_R d_C=S. Denote the actual whole exterior cut by K. The exact identity, now retaining the negative term on the unresolved shore, is
`K =57c−2S+7r+P_R−Q_R−2e(B).`
Indeed Σ_R d_C=S, Σ_B d_C=Σ_B f+2e(B), and Σ_R f=7r+P_R−Q_R. Dropping only the last nonpositive term gives the improved necessary upper bound K0. Replace the older K bound in each of the three residual tests by K0, with all other formulas unchanged. The exact 61-row initial bank now has **only 95 relaxed ledgers, all at (r,T,Z)=(138,0,0)**. In particular the previous (138,1,0) survivor disappears.

## Remaining negative-deficit constraint

For each of these 95 ledgers, the unused pair-charge slack
`L−(P_R+Q_R+2Q_B+3P_O)`
is at most five. The exact excess on B below f=7 is a(a+1) for deficit a=7−f. Its already charged 2a leaves unused cost a(a−1). A deficit ≥3 would cost at least six beyond the charged amount, contradiction. Therefore **every B vertex has f≥5**.

All R vertices now have d_C=15 because T=0. Consequently
`Σ_R(f−7)d_C = 15(P_R−Q_R).`
On B write d_C=f+d_B. The pointwise sum (f−7)f=7(f−7)+(f−7)² contributes at least 8P_B−6Q_B. Every actual internal B edge contributes (f(u)−7)+(f(v)−7)≥−4. Thus the signed C deviation obeys
`Σ_C(f−7)d_C ≥ d_*−4e(B),quad d_*=15(P_R−Q_R)+8P_B−6Q_B.`
Use the same exterior signed lower bound −F/7 from the previous proof (with U=2M−E+P_O). Combining its exact identity 5K=399c−(c+56)r+S+Σ_C(f−7)d_C+Σ_out(f−2)d_C with the **exact** K=K0−2e(B) gives a necessary inequality
`7[399c−(c+56)r+S+d_*−5K0]−F+42e(B) ≤0.`
The internal B-edge variable can now be dropped in the favorable direction: its net penalty is positive, not negative. The first part of this inequality is strictly positive on all 95 ledgers, with minimum 2608. Contradiction. This closes all r≥51 survivors using actual incidence, rather than hypothesized B-independence.

## Smaller cases and completion

For 6≤r≤50 the exact pair identity is Σ_w f(w)(f(w)−1)+Σ_R f=r(r−1). On C∪X, each f(f−1)≥f−1; on retained exterior, f=0 or f≥2 implies f(f−1)≥f. Thus r(r−1)≥57r−c−|X|, impossible for 6≤r≤50 since c+|X|≤308 and r(r−1)−57r+308<0 there. Hence r≤5. Apply [cover300 §4](https://github.com/eliottcassidy2000/each-problem/commit/4d6c17a6be4f68cd582181e246e05b8ea6eca560)'s symmetric endpoint selection: seven disjoint resolved same-sign changes would imply 399≤c+84+6+5=397, contradiction. The established residual cover≤35 and small-cover finish apply. No modification to recovery geometry is assumed; its c302 result was already verified in the cited geometry note.

## Exact replay

```js
const c=302,M=2948;
function J(r,S,E){let I=(2*S+r)**2-4*c*S-c*r,t=4*c*r*(r-1);return Math.max(M*(I+4*c*E-t),M*(I-4*c*E-t)+4*c*E*E)}
let rows=[],hits=[],maxSlack=-1,minFinal=Infinity,finalCount=0;
for(let r=51;r<=c;r++){if(J(r,15*r,42*r)>0)continue;for(let T=0;25*T<=2*(r*(r-1)-259*r+56*c);T++)for(let Z=0;2*Z<=T;Z++){
let S=15*r+T,E=42*r-T-Z;if(E<0||J(r,S,E)>0)continue;
let D=S-7*c,L=r*(r-1)-(14*S-56*c+7*r)-E,o=Math.max(E-2*M,0),V=D+L-3*o;if(V<0)continue;
let q0=r-136,old=(5*E-2*(57*c-2*S+7*r))*q0-(2*q0+114)*V-(15*q0+114)*o-114*Z;rows.push([r,T,Z]);if(old>0)continue;
let q=r-138,ct=0;
for(let O=o;3*O<=L;O++)for(let Qr=0;Qr<=L-3*O;Qr++)for(let Qb=0;2*Qb<=L-3*O-Qr;Qb++)for(let pR=0;pR<=Math.min(L-3*O-Qr-2*Qb,D+Qr+Qb);pR++){
let pB=D+Qr+Qb-pR,pB8=Math.min(pB,Math.floor((L-3*O-Qr-2*Qb-pR)/2)),PC=pR+pB;
let ex0=(5*E-2*(57*c-2*S+7*r+pR-Qr))*q0-114*PC-(15*q0+114)*O-114*Z;if(ex0>0)continue;
if(q>0&&(5*M-(57*c-2*S+7*r))*q-(q+42)*pR+q*Qr-48*pB8-54*O-57*Z>0)continue;
let U=2*M-E+O;if(U<0)continue;let k=Math.min(6,Z,U),F=r*U+2*Qb*Math.min(Math.floor(U/2),57)+(399-r)*k-21*O;
let d=8*D+7*pR-7*Qr-49*Qb-7*T;
if(7*(399*c-(c+56)*r+S+d-5*(57*c-2*S+7*r+pR-Qr))-F>0)continue;
ct++;if(r!==138||T!==0||Z!==0)throw Error('wrong row');let slack=L-(pR+Qr+2*Qb+3*O);maxSlack=Math.max(maxSlack,slack);if(slack>=6)throw Error('large B deficit');let d2=15*(pR-Qr)+8*pB-6*Qb;let fin=7*(399*c-(c+56)*r+S+d2-5*(57*c-2*S+7*r+pR-Qr))-F;minFinal=Math.min(minFinal,fin);if(fin<=0)throw Error('survivor');finalCount++;
}if(ct)hits.push([r,T,Z,ct])
}}
if(JSON.stringify(hits)!=='[[138,0,0,95]]'||maxSlack!==5||minFinal!==2608||finalCount!==95)throw Error("census");console.log({rows:rows.length,hits,maxSlack,minFinal,finalCount})
```

For the six-through-fifty inequality also simply verify r(r−1)−57r+308<0 at both endpoints (the quadratic is convex). The remaining next cover size 303 has different recovery and residual budgets, not addressed here.
