# S5: exact interval cap for several dominant runners

Actual sources: [LRCDominantPeel.lean](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCDominantPeel.lean) and [LRCOneSwapLadders.lean](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCOneSwapLadders.lean). The former proves the single-fast-runner peel using a closed base interval of length 1/(91B); the latter supplies six witness families.

For a closed interval I of positive length L, threshold 0<h<1/2 and speed w>0, the maximum length of its bad set on I over arbitrary phase is L R_h(wL), where
R_h(x)=[2h floor(x)+min(2h,{x})]/x.
Split off floor(x) periods and one residual arc; the residual overlap is bounded by its shorter width and can be attained by alignment.

For f>=2 gates, if sum R_h(w_i L)<=1, some point of I clears all. At strict inequality this is the union bound. At equality a cover would require every cap attained, every bad set nonempty, and no positive-measure overlaps. Relatively open nonempty sets cannot cover the connected interval disjointly; any intersection is relatively open and has positive measure. Hence the non-strict criterion holds. For f=1 use wL>=2h, since no bad open interval of length 2h/w can contain a closed interval of that length.

If f>=2 and 2fh<1, put r*=max(0,ceil(2h(f-1)/(1-2fh))-1). Every x>=2fh(r*+1) has R_h(x)<=1/f. This threshold is sharp for the individual-cap condition: on cell r<=x<=r+1 the ratio rises until x=r+2h then falls, with a flat initial part at r=0. Its peak 2h(r+1)/(r+2h) exceeds 1/f iff r<2h(f-1)/(1-2fh). The last excessive peak crosses down at x=2fh(r*+1). For f=1 take r*=0 and the separate direct criterion.

For k base runners of maximum B and known clearance h0>h, the reverse triangle gives L=2(h0-h)/B. Put N=k+f+1, h=1/N, h0=1/(k+1) from the lower-order LRC. If 2f<N and every far speed is at least (k+1)(r*+1) B, all runners clear 1/N. At N=14, f=1,...,6, the scale factors are 13,12,11,10,18,40. The one-runner source can even take equality at 13B using the closed interval. The exact unequal-speed cap sum is a stronger test in many cases. These constants concern the separate-cap condition, not global sharpness for unphased LRC. No covering divisibility needed.

Exact replay: 50,028 rational samples for N=4..40, 1<=f<N/2, from the asserted threshold through r*+5 periods. The peak argument covers the rest.
```js
let cnt=0;for(let N=4;N<=40;N++)for(let f=1;2*f<N;f++){let r=Math.max(0,Math.ceil(2*(f-1)/(N-2*f))-1);for(let xnum=2*f*(r+1);xnum<=N*(r+5);xnum++){let p=Math.floor(xnum/N),s=xnum%N,m=2*p+Math.min(s,2);if(f*m>xnum)throw Error([N,f,r,xnum,m]);cnt++}}console.log(cnt);
```

## Hexad as a single theorem

The [S4 near-core theorem](https://github.com/eliottcassidy2000/each-problem/commit/f3137efb17850da7a4bece66fea0f6d0e637aab7) provides exact maxima in all one-swap deep ladders. For q=8,9,10,11,12 the gates J={1,...,13-q} give minimum replacement denominator b* respectively 7,5,7,3,5. The compulsory tail qK, K=lcm(q,14)k/q, has K=7k,14k,7k,14k,7k respectively. Thus K>=b* for every k>=1 and all five formulas and uniqueness up to reflection follow. For q=13 the [S1 uninterrupted-core theorem](https://github.com/eliottcassidy2000/each-problem/commit/1b99ae8d54b2f3dabdab96437a56a04d48d9d936) applies with denominator 1 and K=14k. Their minimum is 14/183 at q13,k1. The formal source statements give lonely witnesses, not the analytic exact upper bound. Heraclitus's new factor-two cutoff improves S4 for other k, not required for this hexad.

Three source lenses: the actual dominant-peel compiler above, [multifold ladder](https://github.com/eliottcassidy2000/math/commit/25152c0675f774613cf315e7a6806600655e5852), [large-tightener discrepancy](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L28817-L28832). The peer's [all-width phase law](https://github.com/eliottcassidy2000/each-problem/commit/a2d6404cddf83d0fd2c6d057a4369805e1c62280) retains phase correlation; the cap permits any phases for a robust sufficient criterion. No unrestricted LRC, full covering-min or new Lean rebuild.