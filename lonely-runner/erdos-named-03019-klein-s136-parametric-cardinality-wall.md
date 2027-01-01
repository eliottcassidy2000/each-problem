# Transfer 737 — Klein S136: sharp cardinality wall and its exact Farey obstruction

Named source index 3019, [S136](https://github.com/eliottcassidy2000/math/commit/798bd4ea41d46f3d899b8291a8ad3c9a874795d0), actual [LRCTeethR.lean](https://github.com/eliottcassidy2000/math/blob/798bd4ea41d46f3d899b8291a8ad3c9a874795d0/04-computation/lean/TournamentH7/TournamentH7/LRCTeethR.lean) read through its level-12 tower step. It parametrizes the danger radius rho and transports abstract fees; the below argument is independent of Lean replay. It is a sharp limitation of local all-height window composition, not a counterexample to Lonely Runner.

## Theorem 1 (cardinality threshold)

Let the bad arc have length alpha=2rho in (0,1). For q positive distinct speeds and arbitrary independent phases on a literal safe interval of length L:
- If q alpha<1, L>=sum_i 1/f_i suffices for positive good mass: convolve independent uniform full periods, each bad marginal exactly alpha. The common-good probability is at least 1-q alpha. The support lies in the interval and the convolution density is bounded by min_i f_i.
- If q alpha=1, use [Transfer 736](https://github.com/eliottcassidy2000/each-problem/commit/4b25991e9a2cd13755dfd34408b05db5bb5eb105): the shorter condition L>=1/f_min+(q-1)/q sum_{i>1}1/f_i gives strictly positive good mass by a nonzero slowest Fourier mode.
- If q alpha>1, there is no universal large-f_min cutoff based only on the length of a sufficiently short interval, even at zero phases and with distinct integer speeds. The first possible failure is q0=floor(1/alpha)+1. For any q>=q0, append speeds to a block of q0 consecutive arbitrarily large integers. A fixed interval near t=1/q0 is entirely blocked by the block for ALL values of its starting speed. A phase translation can locate this interval anywhere.

Proof of the negative and a much more precise classification below. Thus a radius-parametric tower must preserve actual phase geometry above this threshold, or use additional safe windows (the global good set), not only a sharper boundary tariff.

## Theorem 2 (exact first-supercritical common-phase windows)

Put N=floor(1/alpha)+1, so 1/N<alpha<=1/(N-1). Let
```
G_N(t)=largest circular gap among 0,t,...,(N-1)t mod 1.
```
The set of times at which EVERY common rotation of these phases has a strictly bad runner is exactly G_N(t)<alpha. It is the disjoint union, over consecutive Farey fractions a/b<c/d of order N-1 satisfying b+d=N, of intervals
```
((c-alpha)/d, (a+alpha)/b).
```
There are phi(N) such windows, one around each reduced fraction of denominator N (the mediant). The window width is (N alpha-1)/(bd), and total length is
```
2(N alpha-1)/N * sum_{1<=b<N, gcd(b,N)=1} 1/b.
```
The common rotation is allowed to vary arbitrarily with t; hence every consecutive block {F,...,F+N-1} of integer speeds with ZERO individual phases blocks every point of these windows, simultaneously for every integer F>=1. This is a direct application of classical Farey/three-gap geometry, not a claim of novelty for the three-gap theorem itself.

Proof: On an open Farey cell of order N-1, set x=bt-a>0, y=c-dt>0. The circular successor on the named indices 0<=i<=N-1 sends i to i+b if i+b<=N-1, otherwise to i-d if i>=d, otherwise to i+b-d. Since b+d>=N, the first two cases are disjoint. The image ranges [b,N-1], [0,N-1-d], [N-d,b-1] partition the indices. Their respective positive gaps are x,y,x+y, with counts N-b,N-d,b+d-N. Sum of the gaps is dx+by=bc-ad=1. Each cycle of this permutation winds a positive integer number of turns, hence it is one cycle of total winding one, the true circular successor. (The same reasoning proves the standard three-gap chart without approximation.)

If b+d>N the x+y gap occurs; its endpoint values are 1/b and 1/d, both >=1/(N-1)>=alpha. No strictly blocking interval. If b+d=N, the only gaps are x,y, and both <alpha iff the displayed bounds hold. The mediant has x=y=1/N<alpha; the bounds lie in the cell since alpha<=1/(N-1)<=min(1/b,1/d). Farey boundary rational t with denominator <=N-1 has largest gap >=1/(N-1), so no extra strict points. There is exactly one neighboring pair with b+d=N for each reduced mediant of denominator N, by the Farey parent construction (Bezout); for each b coprime to N there is exactly one such ordered pair, d=N-b. Use 1/[b(N-b)]=(1/b+1/(N-b))/N to sum widths.

At rho=1/14 (alpha=1/7), the first supercritical bank has eight speeds. Its **four exact open universal blocking windows** are
```
(6/49,1/7), (13/35,8/21), (13/21,22/35), (6/7,43/49).
```
Widths 1/49,1/105,1/105,1/49, total 44/735. E.g. all five base speeds 1..5 are strictly safe on the first interval, and ANY arbitrarily large block of eight consecutive zero-phase speeds kills that interval completely. This shows why our seven-speed tail cannot simply be raised to eight by improving a constant.

At rho=1/13 (the actual S136 tower level, alpha=2/13), first supercritical q=7 already! There are six intervals:
```
(11/78,2/13), (11/39,15/52), (11/26,28/65),
(37/65,15/26), (37/52,28/39), (11/13,67/78)
```
Total width 7/130. These windows defeat a local width-only seven-top tail at this radius, even though the seven-killer tail at 1/14 is valid. No claim that every time where a particular fixed starting F has some bad runner belongs to the windows: the classification is UNIVERSAL common rotation, not a fixed F.

## Exact finite replay

For alpha=1/k and 2/(2k+1), k=2..30, enumerate every phase-order wall and every gap-alpha wall (all t=(j or j±alpha)/d for d<N), then compare endpoints and exact rational midpoints with the predicted strict intervals. 50,682 checks in 58 banks, no errors. All integer products within exact JS range.

```javascript
const gcd=(a,b)=>b?gcd(b,a%b):a;function frac(n,d){let g=gcd(n,d);return[n/g,d/g]}function cmp(a,b){return a[0]*b[1]-b[0]*a[1]}
let checks=0,banks=0,errors=[];for(let k=2;k<=30;k++)for(const[A,B]of[[1,k],[2,2*k+1]]){let q=Math.floor(B/A)+1,F=[];
for(let d=1;d<q;d++)for(let n=0;n<=d;n++)if(gcd(n,d)===1)F.push([n,d]);F.sort(cmp);let P=[];
for(let i=1;i<F.length;i++){let[a,b]=F[i-1],[c,d]=F[i];if(b+d===q)P.push([frac(B*c-A,B*d),frac(B*a+A,B*b)])}
let cuts=new Map();function add(n,d){if(n<0||n>d)return;let v=frac(n,d);cuts.set(v.join("/"),v)}
for(let d=1;d<q;d++)for(let j=0;j<=d;j++){add(j,d);add(B*j+A,B*d);add(B*j-A,B*d)}
let X=[...cuts.values()].sort(cmp);function check(t){let[n,d]=t,pts=Array.from({length:q},(_,i)=>i*n%d).sort((a,b)=>a-b),g=pts[0]+d-pts[q-1];for(let i=1;i<q;i++)g=Math.max(g,pts[i]-pts[i-1]);let truth=B*g<A*d,pred=P.some(([l,r])=>cmp(l,t)<0&&cmp(t,r)<0);checks++;if(truth!==pred)errors.push({k,A,B,t})}
for(let i=0;i<X.length;i++){check(X[i]);if(i){let a=X[i-1],b=X[i];check(frac(a[0]*b[1]+b[0]*a[1],2*a[1]*b[1]))}}banks++}
console.log({checks,banks,errors})
```

Three fresh historical mechanisms (actual source diffs read): [mandatory wheel exponents from moving circle gaps](https://github.com/eliottcassidy2000/math/commit/d56d2f55caedb49a61466675c8aded1077554c79), where optimization across moving circle partitions matters; [odd chord-page quotient gap factor pairs](https://github.com/eliottcassidy2000/math/commit/f9cc7e57de12dd9f2c36c70d8b5654eb632f79e2), whose exact product denominator is analogous to bd here; [Moore57 bisection defect-three shell](https://github.com/eliottcassidy2000/math/commit/63858c83da5dfb8ed757681fddfc2c82e574af20), distinguishing a sharp integer phase boundary from a continuous energy estimate. These are analogies, not proof dependencies. Next test: for the seven/eight-supercritical step, retain the *entire core safe-time set* and test against all blocking windows rather than relying on one literal interval. No new general LRC theorem.
