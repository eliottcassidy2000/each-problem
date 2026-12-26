# Critical-duty fast runners: effective local non-cover and a sharp extra-runner wall

Transfer 544. The frozen source S320b2 is an administrative re-close of [Klein's July 19 monitor letter](https://github.com/eliottcassidy2000/math/commit/d3658f089108fdc8369f9393d4edf94030ab4572), already seen at transfer 543, not a distinct historical mathematical session. Its w=56 report is not a replay of the full B=64 census. The substantive continuation here fixes the missing critical-duty step in the [seven-core/six-external interval compiler](https://github.com/eliottcassidy2000/each-problem/commit/87e7f457fe33d0dd6f3106d5ab911b5983a5ef2b). No unrestricted LRC conclusion.

## The result

Let m>=2, J an interval of length 0<w<=1, and distinct positive integer speeds v_1<...<v_m. Write f(x)=1[||x||<=1/(2m)], periodically extended; S(t)=sum_i f(v_i t), and G={t in J:S(t)=0}. There are explicitly computable N(m,w), eta(m,w)>0, independent of the location of J and the upper speeds, such that v_1>=N implies |G|>=eta. This is the exact critical case m times the bad duty equals 1. The bound is deliberately enormous; it is a theoretical finite-height reduction, not a practical census.

**Why zero-shift matters:** no arbitrary phases are admitted. With independent phase offsets j/m, m equal-frequency danger windows tile a circle exactly.

### Short conceptual proof

Suppose v_1 tends to infinity along a sequence with |G| tending to zero. The mean of S on J is w+O(m/v_1), hence int_J |S-1| <= 2|G|+O(m/v_1) tends to zero. Pass to a subsequence where each difference v_i-v_1 is either a fixed nonnegative integer or tends to infinity. Test S-1 against e(-v_1 t) times any smooth compactly supported function in J (e(x)=exp(2 pi i x)). The first positive Fourier coefficient of f is c_1=sin(pi/m)/pi>0. Every nonfundamental harmonic escapes to infinity; among the fundamentals, exactly the bounded differences survive. Truncating the Fourier series in L2 justifies this passage uniformly, or use the integration-by-parts estimate below. The limit is c_1 times a nonzero polynomial P(e(t)) with positive integer coefficients. It cannot vanish on an interval, since P(1)>0. Contradiction. To obtain location-uniformity in the compactness proof translate J by its left endpoint modulo 1 and extract a convergent sequence of endpoints; the quantitative argument below already supplies uniformity.

### Explicit elementary compiler

For integer D>=0 put

- A(D)=(w/(D+1))^D/(D+1), with A(0)=1.
- r(D)=min(w/8,A(D)/(14m max(1,D))).
- L(D)=r(D) A(D)^2/8.
- V(D)=2m+7mDw.

Let phi be the triangular tent on J, zero at its ends and one at its midpoint. Any P(t)=sum_{d in E} e(dt), nonempty E subset {0,...,D}, |E|<=m, satisfies int_J phi |P|^2 >= L(D), and Var(phi conjugate(P)) <= V(D).

Indeed choose D+1 equally spaced sample points in the central half of J, spacing w/(2(D+1)). Viewing P as a degree-D polynomial in z=e(t), the Lagrange formula at z=1, with each denominator node distance at least 4 times the sample spacing and numerator factors at most 2, proves max sample |P|>=A(D), because P(1)>=1. This also holds at D=0. Since |P'|<=2 pi mD<=7mD, throughout radius r(D) from that sample |P|>=A(D)/2. The tent is at least 1/4 there. Integrating gives L(D). Product variation follows from Var(phi)=2, |P|<=m and the derivative bound.

Start D_0=0; for i=0,...,m-1 choose the integer
D_{i+1}=max(D_i+1,ceil(8m^2 V(D_i)/L(D_i))).
Let N=max over i=0,...,m-1 of ceil(max(8m^2 V(D_i)/L(D_i),8m^3/L(D_i),1)).
Let eta=min_i L(D_i)/(16m^2).
All constants are rational operations and integer powers for rational w. For real w one can use any rational lower width.

At least one of the m disjoint ranges (D_i,D_{i+1}] contains none of the m-1 positive offsets v_j-v_1. Choose that i, set D=D_i and P(t)=sum of e((v_j-v_1)t) for offsets <=D. Test T=int_J phi conjugate(P) e(-v_1 t)(S-1). The cluster's fundamental contribution is c_1 int phi|P|^2 >= L/(2m) (sin(pi/m)>=2/m, pi<4).

For any nonzero real frequency q,
|int phi conjugate(P)e(qt)| <= V/(2 pi |q|)
by integration by parts. The other first harmonics have |q|>D_{i+1}, so total absolute error <=m V/D_{i+1}<=L/(8m).
For the nonfundamental terms, c_h=sin(pi h/m)/(pi h), and |h v_j-v_1|>= (h-1)v_1 for h>=2, or >= |h|v_1 for h<=-1. Summing 1/(h(h-1))=1 over h>=2 and sum_{h>=1}1/h^2<=2 shows the total absolute error is <=m V/v_1<=L/(8m). The constant term cancels exactly (m c_0=1), and the paired Fourier series is absolutely convergent by these bounds, so partial-sum evaluation is justified by L2 convergence.
Thus |T|>=L/(4m).
But |T|<=m int_J |S-1|. For each runner the integral of f(v_j t)-1/m has absolute value <=1/v_j by periodicity. Since S takes nonnegative integer values, int |S-1|=int(S-1)+2|G|<=m/v_1+2|G|. Combining m^2/v_1<=L/(8m) gives |G|>=L/(16m^2)>=eta.

## Consequence for a six-core of the 13-runner chart

At clearance 1/14, seven external runners are at critical duty. Every six-element core of [1,13] has a strict good set of length >=1/7 in a period by the union bound. The bad set is a union of at most sum(core)<=63 circular arc components (before merging); consequently the good set has at most 63 components, and some good interval has width >=1/(7*63)=1/441. Endpoints have measure zero; a tent on a subinterval of that width is legitimate. Thus a universal explicit N(7,1/441) bounds the *first* external speed in every failure of the six-core/seven-external chart. There are C(13,6)=1716 cores. For the first threshold step D_1=154,893,312; subsequent constants are vastly larger.

Once a first external speed is fixed, six remain, and the older subcritical interval budget bounds the next speed whenever the current good set is nonempty. If it is empty, it is itself a genuine failed prefix and no further height bound is needed to certify existence of a full failure. Recursing yields an effective finite decision tree for this restricted chart, with no explicit enumeration or classification performed here. The proof does not reach 1/13 on this seven-external chart (its total duty exceeds 1), nor the unrestricted 13-speed problem.

## Sharp extra-runner obstruction

For m+1 consecutive speeds N,N+1,...,N+m, use the common fast phase theta=Nt. For 0<t<=1/m, the m+1 centers -jt mod 1 have largest circular gap max(t,1-mt), including the endpoint t=1/m with a duplicate center. They cover the whole phase circle by closed arcs of length 1/m exactly if
(m-1)/m^2 <= t <= 1/m.
This interval has width **1/m^2**, for EVERY N, and so m+1 fast runners can cover a fixed positive-length interval regardless of how large they are. This shows sharpness of the local theorem's critical count, not an LRC counterexample. At m=7 the extra runner is the eighth, and the exact wall is [6/49,1/7], width 1/49, containing t=1/8. At 1/8 the eight centers form the regular octagon, and each bad arc has width 1/7 > 1/8. The 7-to-8, 49 and 441=(3*7)^2 connections here are direct arithmetic consequences of the construction, not evidence for unrelated number-theory conjectures.

Exact geometric replay (integer arithmetic, independent from Fourier proof): 47,553 rational first-turn cards m=2..24,q=1..180, exactly 10,157 covering cards; 24,775 directly checked phase-grid positions on the covering subbank m<=9,q<=50.
```js
let cards=0,cover=0,phaseChecks=0;
for(let m=2;m<=24;m++)for(let q=1;q<=180;q++)for(let p=0;p*m<=q;p++){
 const a=[...new Set(Array.from({length:m+1},(_,i)=>(i*p)%q))].sort((x,y)=>x-y);
 let gap=q-a[a.length-1]+a[0];
 for(let i=1;i<a.length;i++)gap=Math.max(gap,a[i]-a[i-1]);
 const yes=gap*m<=q,formula=p*m*m>=(m-1)*q;
 if(yes!==formula)throw Error("gap");
 cards++;
 if(yes){cover++;if(m<=9&&q<=50)for(let z=0;z<q;z++){
  if(!a.some(x=>2*m*Math.min((x+z)%q,q-(x+z)%q)<=q))throw Error("phase");
  phaseChecks++;
 }}
}
console.log(cards,cover,phaseChecks);
```

## Archive and peer lenses

- [Multi-straddle Gaussian return counts](https://github.com/eliottcassidy2000/math/commit/f46895106a3eeda32479847e3fff909d48a53872): the archive's max-versus-sum distinction suggests selecting the actual first harmonic cluster instead of treating all frequency blocks as independent.
- [Farey gap-cell wheel integration](https://github.com/eliottcassidy2000/math/commit/6c7b222b7fcde30e9530592b03f58cbc1157563f): actual largest circular gap, not total duty, certifies the sharp m+1 obstruction. This is not a statement about consecutive prime gaps.
- [Arc dependence through anti-transitive blocks](https://github.com/eliottcassidy2000/math/commit/1c18d09cf080d8e169cd95a10fe7ec47ae4379ef): a named cluster is indispensable here too; no independent phase heuristic.
- Peer [absolute k-fold resonance and actual cancellation](https://github.com/eliottcassidy2000/each-problem/commit/aed91d6651b16192f22c0f504960bc68329a194b): the full resonance bank can cancel; the new lowest-frequency packet cannot cancel identically on an interval because its coefficients have the same positive sign at t=0. The next worthwhile question is to replace the huge interpolation constants by a usable finite endpoint bank or an effective lower bound at small frequency multiplicity.

This is an independently proved local cutoff with exact sharpness example; no claim of solving LRC, Gilbreath, Collatz or any other global open problem.
