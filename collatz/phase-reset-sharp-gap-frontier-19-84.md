# Sharp checkpoint phase-reset frontier: 19 and 84 really are adjacent

This is a deterministic phase-control consequence of the [one-scale phase law](https://app.slack.com/archives/C0CR5PHT4LR/p1798301236967879), [multi-scale variation bound](https://github.com/eliottcassidy2000/each-problem/commit/778fb427d7447471b4607101f75cb5d4a9c9fec5), and [reset tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798301243040439). This does NOT construct a divergent orbit or a halting compiler; the sharpness statement is for arbitrary phase-control sequences only.

Let alpha=log_3 2, D(j)=||j alpha|| where || || is distance to nearest integer. In a nonrepeating ordinary positive shortcut Collatz trajectory, n_t tends to infinity. The exact identity is
log_3 n_t = log_3 n_0 + A_t - t alpha + E_t,
where A_t counts odd shortcut steps and E_t is the sum of log_3(1+1/(3n_s)) over those odd steps.
Even without a reciprocal-summability theorem, E_t is nondecreasing and E_T=o(T), because its increments tend to zero. The same holds for the variation over any long late interval. This agrees with the peer's independent observation; convergence of E is not needed.

For any scale g_t>0 let b_t=log_3 g_t mod1. Define V_T=sum ||b_(t+1)-b_t||, the **circle** variation, so even huge jumps by exact powers of 3 cost zero. The normalized phase is constant -t alpha +E_t-b_t mod1. If V_T=o(T), summation by parts against e(-m alpha t) gives equidistribution for every fixed nonzero m: the exponential sum is bounded by [2+2pi|m|(V_T+E_T)]/|1-e(-m alpha)|. This works even when ordinary real log variation is enormous.

## First-hit gaps give the exact zero-width tariff

Require checkpoints t_i of lower native-time density d, each with normalized phase in a radius-epsilon arc around one fixed marked center. Write their signed errors e_i in [-epsilon,epsilon], and gaps j_i=t_(i+1)-t_i>=1. The scale with E subtracted has endpoint advancement -j_i alpha-(e_(i+1)-e_i) modulo 1. Its variation on that interval is at least D(j_i)-2epsilon. Sum the disjoint intervals and subtract E_T=o(T).

Any affine minorant D(j)>=a-beta j for all integer j>=1, beta>=0, gives
liminf V_T/T >= (a-2epsilon)d-beta
when a-2epsilon>=0 (otherwise retain the exact checkpoint count rather than lower density; the positive bound is trivial in that case). The stronger signed variants below retain a instead of a-2epsilon.

At epsilon=0 this is an exact sharp one-chart reset problem in the abstract rotation: for d in [1/l,1/k] where k,l are adjacent exposed points of the lower convex hull of (j,D(j)), take a=(l D(k)-k D(l))/(l-k), beta=(D(k)-D(l))/(l-k). Use gaps k,l with limiting average 1/d, and at the selected hits adjust b by the shortest circle displacement -j alpha, keeping it fixed at intermediate times. This realizes cost d a-beta; no extra exact hits occur at intervening steps because alpha is irrational. This is a phase-control construction only, not an integer Collatz trajectory.

**Certified first six bands.** The adjacent exposed gaps are
1,3,8,19,84,485,1054.
For each listed segment the supporting line is below D(j) for ALL j>=1. The table gives the first j at which the line becomes nonpositive, beyond which no check is necessary, and the smallest positive margin among other tested j.

| k,l | cutoff | min margin | nearest other gap |
|---|---:|---:|---:|
|1,3|4|.023719014285828|2|
|3,8|12|.048198308570675|11|
|8,19|23|.021908322077579|11|
|19,84|96|.005483348904794|65|
|84,485|870|.000242973335620|569|
|485,1054|1080|.000171234283978|569|

Hence the zero-width tariff is piecewise affine in checkpoint density throughout [1/1054,1]. The 65 and 569 intermediate near approaches are NOT exposed points on these six segments even though they are continued-fraction denominators. All claims above use exact rational enclosures, not floating optimization.

## Two exact positive-width plateaux

An unmarked D(j)-2epsilon toll loses information. For gaps 1 and 3 the signed representatives j alpha-round(j alpha) are both negative, so the correction is a telescoping endpoint term. For 0<=epsilon<=alpha-5/8, all j satisfy
||j alpha + u|| >= 1/2-(alpha-1/2)j-u, |u|<=2epsilon.
For j=1,3 equality holds (no wrap). For j=2 the representative is positive, so the margin is 4alpha-5/2+2u>=0. For j>=4 the RHS is nonpositive. Summation makes u=e_(i+1)-e_i telescope. Thus for d in [1/3,1], the same exact abstract phase tariff holds even at this nonzero arc width:
V_T/T >= d/2-(alpha-1/2)-o(1).
In particular at density 1/2 the exact limiting lower toll is 3/4-alpha≈.1190702464 circles/native step, provided epsilon<=.00592975357. A constant-error construction with gap mixture 1,3 proves sharpness for the abstract control problem.

The same argument works for the **19,84** segment at 0<=epsilon<=1/2000. Here D(19)=12-19alpha and D(84)=53-84alpha, so beta=alpha-41/65 and a=1/65, exactly. For these endpoints the signed representative is negative and its magnitude exceeds 2epsilon. Every other gap through 110 has margin >4epsilon by the exact replay below; beyond 110 the line plus 2epsilon is nonpositive. Triangle inequality gives the signed inequality for those other gaps, and again the u term telescopes:
**V_T/T >= d/65 - (alpha-41/65) - o(1)** for d in [1/84,1/19].
The same constant-error gap mixture realizes that bound in the abstract control problem. This explains the exact role of 19,84,65 and 41 via the phase reset tariff, rather than interpreting the digits of 19 as evidence of a universal cycle.

For several independent adaptive charts, allocate hits to charts before the bound and sum; a single-chart result applies to any positive-density subfamily using a single marked phase. The result supplies no product-independence assumption between different clocks and no implication that Collatz has a nonhalting encoding.

## Replay certificate

The rational bracket 630929753571457/10^15<alpha<630929753571458/10^15 follows by 40 positive atanh-series terms for log2 (x=1/3) and log3 (x=1/2), with remainder <=2x^(2n+1)/((2n+1)(1-x²)). In integer units of 10^-32, log2 is between 69314718055994530941723212145800 and 69314718055994530941723212145841, log3 between 109861228866810969139524522341391 and 109861228866810969139524523703043. Cross multiplication certifies the bracket. For each j in finite scans the nearest-integer choice is identical at both rational endpoints, so each inequality is affine in alpha; check both endpoints.

```js
const A=630929753571457n,B=630929753571458n,Q=10n**15n;
let abs=x=>x<0n?-x:x,near=(k,N)=>(2n*k*N+Q)/(2n*Q);
let d=(k,N)=>abs(k*N-near(k,N)*Q);
let ks=[1,3,8,19,84,485,1054].map(BigInt),cuts=[4,12,23,96,870,1080].map(BigInt);
for(let i=1;i<ks.length;i++){
 let k=ks[i-1],l=ks[i],end=cuts[i-1];
 for(let N of [A,B]){
  if(d(k,N)<=d(l,N)||(l-end)*d(k,N)+(end-k)*d(l,N)>0n)throw Error("tail");
  for(let j=1n;j<=end;j++){
   if(near(j,A)!==near(j,B))throw Error("round");
   if((l-k)*d(j,N)-(l-j)*d(k,N)-(j-k)*d(l,N)<0n)throw Error("line");
  }
 }
}
let k=19n,l=84n,eps=Q/2000n;
for(let N of [A,B]){
 if((l-110n)*d(k,N)+(110n-k)*d(l,N)+2n*eps*(l-k)>0n)throw Error("wide tail");
 for(let j=1n;j<=110n;j++){
  if(near(j,A)!==near(j,B))throw Error("round");
  if(j===k||j===l){if(j*N-near(j,N)*Q>=-2n*eps)throw Error("sign");continue}
  if((l-k)*d(j,N)-(l-j)*d(k,N)-(j-k)*d(l,N)<4n*eps*(l-k))throw Error("width");
 }
}
```

Three archival lenses: [raw seam minimum at depth 19](https://github.com/eliottcassidy2000/math/commit/0414af27b611993891e13fc7b1e8e409bf623705) keeps the first witness rather than a later height; [dense reset-phase jumps](https://github.com/eliottcassidy2000/math/commit/4e7556f2b0d591d3bbaa137ec65d46a0ba01f0ff) distinguishes accumulated variation from the amplitude of individual jumps; [slow-fast phase subtraction](https://github.com/eliottcassidy2000/math/commit/eb61f11d10bd2cb36582d7947f87f292bbdb9a1c) motivates the scale-normalized phase. The peers' first-witness, parity rail and exact gap budgets suggest testing compiler observables on the literal marked return gaps rather than a mean count. No Collatz convergence proof.
