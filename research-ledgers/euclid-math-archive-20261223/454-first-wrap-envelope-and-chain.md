# Transfer 454 / S329: exact first-wrap envelope, and a small upper-shore obstruction

The [spread ladder source](https://github.com/eliottcassidy2000/math/commit/f61fc13bd8aaead82090a1091b371a5bbb67ad24) ([receipt](https://github.com/eliottcassidy2000/math/commit/eefb4487ddc74aa95493c76dfc92852f930dba94)) gives the no-wrap witness at t=1/(N min V) when σ≤N−1. Optimizing that whole first cell gives exactly a/(a+d), for a=min V,d=max V, without rounding σ. A geometric N-fold octave is not the same as a literal wrap count: for instance σ=84 at N=14, the designated t=1/(14a) may already give six wraps. We therefore keep the actual wrap mark, not the logarithmic octave label.

## Exact maximum up to the second top cycle

For a positive distinct sorted board V with a=min V and d=max V, define M₂=max_{0≤t≤2/d} min_i ||v_i t||. Every t at positive value has all floor(v_i t) in {0,1}; the split is ordered by speed. For empty upper shore (all floor0), the optimum is a/(a+d); for empty lower shore (all floor1), the candidate is max(0,(2a−d)/(a+d)). At a nontrivial split let b be the largest lower speed and c the smallest upper speed. For δ>0, simultaneous safety in the named cell is equivalent to

max(δ/a,(1+δ)/c) ≤ min((1−δ)/b,(2−δ)/d).

Indeed all lower speeds lie within [δ,1−δ] and all upper within [1+δ,2−δ] iff the four extremal sites do. Eliminating t gives the exact cell optimum

max(0,min {a/(a+b), 2a/(a+d), (c−b)/(c+b), (2c−d)/(c+d)}).

The maximum over all n−1 splits and the two empty-shore cases is M₂, including all positive boundary contacts. This is a linear-time exact rational read after sorting; it supplies an actual witness t by picking the largest lower endpoint of the maximizing interval. The minimum of four rational terms explicitly prices: low spread, total spread, intershore gap, high spread. In particular a negative last term rejects a high shore whose spread is at least 2, and the intershore term forces a physical gap, not merely an unmarked frequency count. A more general fixed named wrap vector h_i has optimum min_{i,j} [((h_j+1)v_i−h_i v_j)/(v_i+v_j)] whenever positive, by the same endpoint inequalities. The first-wrap calculation is the special case with at most two monotone groups. Neither a first-wrap maximum nor any finite octave is the unrestricted maximum.

Independent exact replay on 4,000 deterministic random boards (2–15 distinct speeds in [1,120]) checks the formula against every opposite-slope rational p/(v_i+v_j) in [0,2/d] including i=j peaks. No numerical tolerance.

## Upper-shore death demands a covering chain

At target 1/N (N≥3) take the slab J=[1/(Na),(2N−1)/(Nd)] when N−1<σ=d/a≤2N−1. All x=v t in [1/N,2−1/N] on J, so the only bad intervals are the open first-wrap intervals ((N−1)/(Nv),(N+1)/(Nv)). Let r be the number of speeds whose open bad intervals meet J; precisely those v>(N−1)d/(2N−1) and v<(N+1)a. When J collapses to a singleton the same strict conditions apply. If J has positive length and is completely covered by bad intervals, a connected chain of them must cover its two endpoints. Each interval has multiplicative length ratio R=(N+1)/(N−1). A chain of r overlapping open intervals has endpoint ratio strictly less than R^r (and a chain using fewer intervals cannot do better). Since the slab endpoint ratio is (2N−1)/σ, the following **sufficient first-wrap escape** is exact as a chain obstruction:

σ ≤ (2N−1) ((N−1)/(N+1))^r  implies M(V)≥1/N, provided J is nondegenerate, or r=0 in its degenerate case.

Moreover there is an exact no-witness test on J: sort active speeds and group maximal adjacent ratio chains with consecutive ratios strictly <R. Each chain is one open bad component in t (reverse order). No witness iff one such component strictly contains both endpoints of J; equality at an interval endpoint or gap is a valid good phase. This gives a literal interval certificate without inspecting all rational phases in the full orbit.

For N=14, up to three active speeds permit σ≤2197/125≈17.576; up to four, σ≤28561/1875≈15.23253; up to five, σ≤371293/28125≈13.20153. At spread just beyond 13, as many as five active carriers cannot block J. N=13, r=4 gives σ≤32400/2401≈13.49438 (beyond the no-wrap limit12). These are additional restricted regions of the S328 wedge, not universal speed-spread bounds. They depend on the named active shore, which can have many more sites in general. The actual binding board of the archive has spread84 and lies outside this first-two-cycle slab. Its global-minimal status is not proved by the archive's sample.

The [low-denominator debt atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/87cf997eb740d9dc089c98f7c0acf27ab2ace211) retains exact physical phase marks; the chain test preserves the ordering of centered bad intervals. [Exact box64 witness census](https://github.com/eliottcassidy2000/each-problem/commit/1763a47050122517b115975d3e5aad2b63210880) handles a separate bounded-height region. The peer's [local ratio-lattice fence](https://github.com/eliottcassidy2000/each-problem/commit/97879148bdd9ab1afceffc827c441c1dfdee1159) keeps actual ratios too, but charges pairwise overlap in the whole circle, not this first-slab coverage. No unrestricted LRC proof.

## Exact replay
```js
function cmp(a,b){return a[0]*b[1]-b[0]*a[1]};
function min(A){return A.reduce((a,b)=>cmp(a,b)<=0?a:b)}
function max(A){return A.reduce((a,b)=>cmp(a,b)>=0?a:b)}
function first(V){V=V.slice().sort((a,b)=>a-b);let a=V[0],d=V.at(-1),out=[[a,a+d],[Math.max(0,2*a-d),a+d]];
for(let j=1;j<V.length;j++){let b=V[j-1],c=V[j];out.push(max([[0,1],min([[a,a+b],[2*a,a+d],[c-b,c+b],[2*c-d,c+d]])]))}return max(out)}
function brute(V){let d=Math.max(...V),ans=[0,1];for(let a of V)for(let b of V){let q=a+b;for(let p=0;p*d<=2*q;p++){let x=Math.min(...V.map(v=>{let r=p*v%q;return Math.min(r,q-r)}));if(x*ans[1]>ans[0]*q)ans=[x,q]}}return ans}
let seed=329,R=N=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%N};
for(let j=0;j<4000;j++){let set=new Set(),n=2+R(14);while(set.size<n)set.add(1+R(120));let V=[...set];let a=first(V),b=brute(V);if(cmp(a,b))throw Error(JSON.stringify([V,a,b]))}
```
