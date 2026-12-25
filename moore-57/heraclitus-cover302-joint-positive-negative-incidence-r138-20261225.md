# Moore change-cover 302: joint signed incidence leaves only r=138

2026-12-25. Conditional on two actual degree-57 diameter-two Moore graphs and the existing recovery setup. Extends [cover302 geometry](https://github.com/eliottcassidy2000/each-problem/commit/d7679b3f82ca4e7187695e79c6fd507e401673e6) and [cover301's residual capacity method](https://github.com/eliottcassidy2000/each-problem/commit/e624f14c0f2f680dfb2716a7deffb0a73cf95418). The large-r bank now has only two unresolved parameter rows, (r,T,Z)=(138,0,0),(138,1,0). This is not cover302 rigidity or nonexistence of Moore-57.

Use their c=302, M=3250−c=2948, unresolved R⊂C, f=A1_R, discarded X of at most six outside sites, retained exterior O. Write S=15r+T=sum_C f, Z=sum_X f, E=sum_O f=42r−T−Z, T≥2Z. For each v∈R, d_C(v)≥15; sum_R d_C=S. Let B=C\R, and P_R,Q_R be the positive/negative deviations of f from 7 on R; P_B,Q_B the corresponding on B. Let P_B8=sum_B(f−8)_+, P_O=sum_O(f−2)_+. Put D=S−7c and L=r(r−1)−(14S−56c+7r)−E.

The exact pair identity (including the R adjacency charge) gives
`D=P_R+P_B−Q_R−Q_B,`
`P_R+Q_R+2Q_B+2P_B8+3P_O≤L.`
Indeed on R the excess is (f−7)^2; on B it is (f−7)(f−8); on O it is f(f−2), since retained nonzero f≥2. Also P_B8≤P_B, P_O≥max(0,E−2M). The whole exterior cut K=Σ_out d_C satisfies
`K≤57c−2S+7r+P_R` (not P_R+P_B), because Σ_R f≤7r+P_R.

## Three simultaneous charges

1. The old f=2 bank with q0=r−136>0 gives a necessary scaled inequality
`(5E−2(57c−2S+7r+P_R))q0−114(P_R+P_B)−(15q0+114)P_O−114Z ≤0`.
This is the previous argument using the sharper whole-cut upper bound.

2. Use baseline **7 on R, 8 on B, 2 outside C**. For every outside w, with a=d_C(w) and exactly f(w) neighbors in R, the baseline sum over N(w) is 114+6a−f(w). The Moore equation Af(w)=r−f(w) gives total neighbor deviation r−114−6a, entirely independent of f(w). If a≤4 and r≥139, this is at least (r−138)(5−a). Thus every exterior site, including f=0, contributes to the low-degree tariff. Positive deviations on R can be charged by at most 42 exterior neighbors, on B with f≥9 by at most 48, on O with f≥3 by at most 54, and on X by at most 57. Therefore with q=r−138>0, a necessary inequality is
`(5M−(57c−2S+7r))q−(q+42)P_R−48P_B8−54P_O−57Z≤0.`

3. A signed *lower* incidence bound must hold on the same ledger. Use baseline 7 on C and 2 outside C in the exact sum over C:
`5K=399c−(c+56)r+S+Σ_C(f−7)d_C+Σ_out(f−2)d_C.`
On R the signed deviation is at least 15(P_R−Q_R)−7T, because Σ_R(d_C−15)=T. On B positive deviations charge at least 8 and deficits lose at most 57. Consequently the combined C deviation is at least
`d=8D+7P_R−7Q_R−49Q_B−7T`.
For exterior zero and one sites count N0,N1 respectively. N1≤min(6,Z). With U=2M−E+P_O, the exact sum gives 2N0+N1≤U (the positive excess of X is at most Z). A zero site has no R neighbor and Af(w)=r. Thus
`7 e(C,O0)≤r N0+Q_B min(N0,57)`
by summing its nonnegative actual f-neighbor totals and charging each B deficit at most min(N0,57) times. At f=1 charge no more than 57 per site. Positive exterior deviation from O pays at least 3P_O. Therefore 7 times the negative exterior loss after paying these positive terms is at most
`F=rU+2Q_B min(floor(U/2),57)+(399−r)min(6,Z,U)−21P_O.`
Combine with the upper K bound to get another necessary inequality:
`7[399c−(c+56)r+S+d−5(57c−2S+7r+P_R)]−F≤0.`
The two new charges constrain the *same* P_R,Q_R,P_B,Q_B,P_O ledger. Maximizing separately loses the result: the remaining large-r obstruction in each charge uses incompatible distributions of R-positive and B-negative deviations.

## Exact relaxed census

Start with the 61 overapproximating (r,T,Z) rows determined by the old Jensen and L constraints (the replay reports the actual count). Keep only those passing the old r−136 test with its relaxed ledger. For each, enumerate integer P_O,Q_R,Q_B,P_R, determine P_B from D, and set P_B8 to its largest allowed value (which only weakens charge 2). Apply the three necessary inequalities above. Only the following two rows survive:
- (138,0,0): 1167 relaxed ledgers;
- (138,1,0): 1 relaxed ledger.

This eliminates r=139,140,141 jointly, in addition to the old exclusions. No surviving ledger is asserted physically realizable.

```js
const c=302,M=2948;
function J(r,S,E){let I=(2*S+r)**2-4*c*S-c*r,t=4*c*r*(r-1);return Math.max(M*(I+4*c*E-t),M*(I-4*c*E-t)+4*c*E*E)}
let rows=[],hits=[];
for(let r=51;r<=c;r++){if(J(r,15*r,42*r)>0)continue;for(let T=0;25*T<=2*(r*(r-1)-259*r+56*c);T++)for(let Z=0;2*Z<=T;Z++){
let S=15*r+T,E=42*r-T-Z;if(E<0||J(r,S,E)>0)continue;
let D=S-7*c,L=r*(r-1)-(14*S-56*c+7*r)-E,o=Math.max(E-2*M,0),V=D+L-3*o;if(V<0)continue;
let q0=r-136,old=(5*E-2*(57*c-2*S+7*r))*q0-(2*q0+114)*V-(15*q0+114)*o-114*Z;rows.push([r,T,Z]);if(old>0)continue;
let q=r-138,ct=0;
for(let O=o;3*O<=L;O++)for(let Qr=0;Qr<=L-3*O;Qr++)for(let Qb=0;2*Qb<=L-3*O-Qr;Qb++)for(let pR=0;pR<=Math.min(L-3*O-Qr-2*Qb,D+Qr+Qb);pR++){
let pB=D+Qr+Qb-pR,pB8=Math.min(pB,Math.floor((L-3*O-Qr-2*Qb-pR)/2)),PC=pR+pB;
let ex0=(5*E-2*(57*c-2*S+7*r+pR))*q0-114*PC-(15*q0+114)*O-114*Z;if(ex0>0)continue;
if(q>0&&(5*M-(57*c-2*S+7*r))*q-(q+42)*pR-48*pB8-54*O-57*Z>0)continue;
let U=2*M-E+O;if(U<0)continue;let k=Math.min(6,Z,U),F=r*U+2*Qb*Math.min(Math.floor(U/2),57)+(399-r)*k-21*O;
let d=8*D+7*pR-7*Qr-49*Qb-7*T;
if(7*(399*c-(c+56)*r+S+d-5*(57*c-2*S+7*r+pR))-F>0)continue;
ct++;
}if(ct)hits.push([r,T,Z,ct])
}}
if(JSON.stringify(hits)!=='[[138,0,0,1167],[138,1,0,1]]')throw Error(JSON.stringify(hits));console.log(rows.length,hits);
```

The next useful constraint is peculiar to r=138: the second baseline has exactly zero cost at an exterior degree-four site. A marked deviation constraint, rather than simply another positive-charge bound, is needed there.
