# S86d: dense-set threshold derivative, uniform breakpoint collar and phase-perturbation tariff

Source [archive S86d](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50505-L50522), [LRCDenseCovers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCDenseCovers.lean): actual measure-level inclusion, anchored phaseFinset/denseSet/coverSet on one period. The source's shape-readout boundary is not a uniform physical theorem. Read also [true maxgap construction](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/04-computation/lrc14_true_maxgap_good_kpswf13.py), [THM-565 fixed threshold](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-565-lrc-apex-ruler-three-gap-lemma-rigorous.md), and [THM-667 clamped grid port](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-667-clamped-grid-port.md). The prior fixed-threshold scans use the same affine cells; here we keep the threshold as a free coordinate and derive its exact local stability tariff. Paper proof and independent arithmetic replay, no fresh Lean build.

## 1. Continuous threshold CDF and exact derivative
Let E finite distinct integers, |E|>=2, width W=max E−min E. By translation of all offsets assume min E=0. Put M(x)=max circular gap of {frac(e x):e in E}, F(t)=Leb{x in [0,1):M(x)<=t}. Define collision cells by cuts x=j/d for d a positive element of E−E, integer j. Inside each cell, order and floor offsets fixed; each cyclic gap is a nonconstant affine form a x+b with integer a,b, 0<|a|<=W. The maximum is an upper envelope and may have further breakpoints where two forms cross. The cyclic maxgap is continuous across collisions (small gaps shrink to zero and the others persist); repeated phases at the cut do not affect measure. No constant pieces with |E|>=2.

Every envelope breakpoint x has denominator no larger than 2W: collision denominators <=W, interior intersections satisfy (a−a')x=b'−b, slopes bounded by W. Its height M(x) also has denominator <=2W, since slope/intercept integral. The CDF is continuous piecewise affine: for each strictly monotone linear piece of M on x∈(a,b), the segment contributes length times the clamped linear fraction through its two endpoint heights. Equivalently on one collision cell the sublevel is an interval whose lower bound is max of x>= (t−b)/a for a<0 and left endpoint; upper bound min of x<= (t−b)/a for a>0 and right endpoint. Positive part of their difference gives cell's exact contribution.

The one-sided slope counts active monotone pieces at the mark t:
F'_−(t)=sum 1/|a| over pieces with lower height <t<=upper height;
F'_+(t)=sum 1/|a| over pieces with lower height <=t<upper height.
Derive from the clamped linear fraction; ties in identical affine functions are merged, not counted twice. At a breakpoint slopes can jump both ways. Since denominator bound <=2W, for rational t=p/q in lowest terms the closest DISTINCT breakpoint height is at least 1/(2qW) away. Hence for 0<=epsilon<1/(2qW),
F(t+epsilon)=F(t)+epsilon F'_+(t), F(t−epsilon)=F(t)−epsilon F'_−(t).
The bound permits equality as well by continuity. In particular no need to approximate the entire nearby measure numerically. If a fixed small-part GP is inserted, add its rational boundaries to the time cuts; for integer speeds P and standard threshold1/14 these denominators <=14 max|P|. The same collar works with 2W replaced by max(2W,14 max|P|). It is the joint active slope, not the unmarked marginal, that then matters.

## 2. Robustness to actual phase errors
At a given x let the physical phases be shifted by δ_e(x), real lifts with oscillation <=η uniformly, allowing a common arbitrary phase drift. Subtract the midpoint of the smallest/largest lift, so every shifted phase is within η/2 (circular distance) of its original. The Hausdorff movement <=η/2 implies |M_new−M|<=η: any empty arc in one configuration can be shortened at both ends by η/2 to obtain an empty arc in the other (zero lower bound if too short), and vice versa. For t=p/q and η<=1/(2qW), the loss of dense mass is at most η F'_−(t) and gain at most η F'_+(t). Symmetric difference <=η(F'_−+F'_+). Boundaries are null. These estimates hold even if perturbations depend measurably on x; no assumed common order after perturbation. On safe-part intersection use corresponding restricted slopes if safe event unchanged.

For arbitrary t the global slope <=2|Delta_+|, where Delta_+ is the set of distinct positive differences. Indeed for any interval of heights of length epsilon, M as a cyclic gap is one of frac(±d x) except at finitely many collisions. Each such phase map preserves Haar so union bound gives probability <=2|Delta_+|epsilon. The exact active-cell slopes above can dramatically improve the difference-count bound. The source's d<=p0 inclusion still holds pointwise after perturbation when the anchor is restored; none of this supplies its global wide cap.

## 3. Exact finite census
All primitive anchored E ⊆ [0,14], |E|=8..13, 9892 shapes. Derivatives at 1/7, widths all <=14; sample two points on each side inside uniform safe collar. 633,088 collision cells, 4,034 additional independent threshold-cell controls at extreme witnesses. Exact rational extrema:

|k|shapes|kinks| min left | max left | min right | max right |
|---|---:|---:|---|---|---|---|
|8|3431|378|0|352/105|0|1243/210|
|9|3003|946|0|2311/420|0|2801/420|
|10|2002|1196|0|4049/630|0|1139/140|
|11|1001|829|0|1943/252|0|638/63|
|12|364|331|47/28|132551/13860|95/42|38261/3465|
|13|91|81|13789/2340|146807/13860|23293/6930|2108539/180180|

Thus all 12- and 13-point bounded shapes have positive one-sided rates, and at 13 the consecutive shape minimizes right slope (23293/6930) whereas maximal right slope 2108539/180180 occurs for E={0,1,2,3,4,5,6,7,9,10,11,12,13}. Kinks are common: ignoring side at 1/7 loses genuine information. This is a bounded shape census, not general minimization or LRC.

## Replay
All time-cell computations are exact integer reads on denominator L*Q with L=lcm(1,..,14)=360360, Q=784. No float intermediate exceeds 2^53; division results are integers.
~~~js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,W=14,q=7,Q=8*q*W,L=Array.from({length:W},(_,i)=>i+1).reduce(lcm,1),S=Q*L,T=Q/q;
const cells=[...new Set(Array.from({length:W},(_,i)=>i+1).flatMap(d=>Array.from({length:d+1},(_,j)=>j*L/d)))].sort((a,b)=>a-b);
let stats={},checks=0,nshapes=0;
function get(E){let mass=Array(5).fill(0);for(let j=0;j<cells.length-1;j++){let a=cells[j],b=cells[j+1],x=a+b,ph=E.map(e=>[e,Math.floor(e*x/(2*L)),e*x%(2*L)]).sort((a,b)=>a[2]-b[2]);let gaps=ph.slice(1).map((v,i)=>[v[0]-ph[i][0],ph[i][1]-v[1]]);gaps.push([ph[0][0]-ph.at(-1)[0],1+ph.at(-1)[1]-ph[0][1]]);for(let z=-2;z<=2;z++){let low=a*Q,high=b*Q;for(let [d,c] of gaps){let f=(T+z-c*Q)*L/d;if(d>0)high=Math.min(high,f);else low=Math.max(low,f)}mass[z+2]+=Math.max(0,high-low)}checks++}if(2*mass[1]!==mass[0]+mass[2]||2*mass[3]!==mass[2]+mass[4])throw Error("not linear");return [mass[2],mass[2]-mass[1],mass[3]-mass[2]]}
for(let mask=0;mask<1<<W;mask++){let E=[0];for(let i=0;i<W;i++)if(mask>>i&1)E.push(i+1);let k=E.length;if(k<8||k>13||E.reduce(gcd,0)!==1)continue;nshapes++;let [mass,l,r]=get(E),s=stats[k]??={n:0,kinks:0,minL:Infinity,maxL:-Infinity,minR:Infinity,maxR:-Infinity,minRM:null,maxRM:null};s.n++;if(l!==r)s.kinks++;s.minL=Math.min(s.minL,l);s.maxL=Math.max(s.maxL,l);if(r<s.minR){s.minR=r;s.minRM=E}if(r>s.maxR){s.maxR=r;s.maxRM=E}}
let directs=0;const direct=(E,z)=>{let points=new Set([0,S]);for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){let d=E[j]-E[i];for(let a=0;a<=d;a++)for(let x of [a*Q,a*Q+T+z,a*Q-T-z])if(x>=0&&x<=d*Q)points.add(x*L/d)}let s=[...points].sort((a,b)=>a-b);let sum=0;for(let i=0;i<s.length-1;i++){let t=s[i]+s[i+1],m=2*S,p=E.map(e=>e*t%m).sort((a,b)=>a-b),gap=Math.max(m+p[0]-p.at(-1),...p.slice(1).map((v,j)=>v-p[j]));if(gap*Q<=(T+z)*m)sum+=s[i+1]-s[i];directs++}return sum};
for(let s of Object.values(stats))for(let [E,r] of [[s.minRM,s.minR],[s.maxRM,s.maxR]])if(direct(E,1)-direct(E,0)!==r)throw Error("direct mismatch");
function frac(x){let d=gcd(x,L);return x/d+"/"+L/d}
for(let [k,s] of Object.entries(stats))console.log(k,s.n,s.kinks,frac(s.minL),frac(s.maxL),frac(s.minR),frac(s.maxR),s.minRM,s.maxRM);
console.log({nshapes,checks,directs});
~~~

The result is a transverse/degenerate threshold distinction analogous to the [marked HN angular sector graph](https://github.com/eliottcassidy2000/each-problem/commit/f492a500f6e1e52733116c661c4041f74f31772d) and preceding [CRT event covariance](https://github.com/eliottcassidy2000/each-problem/commit/5ba4b701bfa9be95f98fc15fb882742a8f023e26). A perturbation of a mark should pay the actual active slope, not an arbitrary global complexity factor.
