# Transfer 1902 — S588 unit-fibre pincers and exact blocker tariffs

Source [actual S588 pincer synthesis](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56955-L56962). It asks for a bidirectional certificate over pair denominators and shield/anchor obligations.

For V with ≥2 distinct positive speeds, let D(V) be the integers d≥2 dividing at least one distinct pair sum x+y. The [pair-sum-only max theorem](https://github.com/eliottcassidy2000/each-problem/commit/f8f669c415107fd945847fcbff5d0dba8cb8100d) implies the maximum over all time is attained at a reduced fraction k/d with d∈D(V), k∈U(d). The cardinality after deduplication is Σφ(d); reflection pairs k and −k, except d=2.

Fix h=1/n. For speed v and candidate modulus d let g=gcd(v,d), m=d/g. Its strict bad-unit predicate ||vk/d||<h, when m>1, factors through surjective reduction U(d)→U(m) then multiplication by v/g. Exact blocked numerator count:

B(v,d;h)=φ(d)/φ(m) · #{u∈U(m):min(u,m−u)<hm} for m>1,

and φ(d) if m=1. Thus no nonshield speed with m≤n blocks ANY unit numerator. For strict-safe witnesses instead use bad ≤h, changing equality convention. The bottom jaw of the pincer is U(d), the top jaw is union of named bad sets; uncovered unit gives a physical witness, whereas a full cover certifies failure of only that clock. Sum B<φ(d) suffices for a witness, not conversely. The entire modular catalogue is equivalent to the continuous maximum problem; actual coverage, not pairwise summary, is decisive.

Exact direct modular replay of 18,630 triples (d=2…70,v=1…90,n=4,7,14):
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function phi(n){let c=0;for(let k=1;k<=n;k++)if(gcd(k,n)==1)c++;return c}
let tests=0;
for(let d=2;d<=70;d++)for(let v=1;v<=90;v++)for(let n of [4,7,14]){
 let g=gcd(v,d),m=d/g,expected;
 if(m===1)expected=phi(d);else{
  let z=0;for(let u=1;u<m;u++)if(gcd(u,m)==1&&n*Math.min(u,m-u)<m)z++;
  expected=phi(d)/phi(m)*z
 }
 let actual=0;for(let k=1;k<d;k++)if(gcd(k,d)==1&&n*Math.min(v*k%d,d-v*k%d)<d)actual++;
 if(actual!==expected)throw Error([d,v,n,actual,expected]);tests++
}
console.log(tests)
```

## Marked basepoints

For positions {0,…,n−1} and distinguished p, the nonzero distinct absolute relative speeds are {1,…,max(p,n−1−p)}, so M_p=1/[1+max(p,n−1−p)] by the elementary consecutive AP bound. Both extremes are hardest, center best; n14 center sees seven magnitudes and radius 1/8. For any time t let J be least d∈{1,…,n−1} with ||dt||<h, or n if none. Lonely basepoints at t form the exact centered interval n−J≤p≤J−1, count max(0,2J−n), by requiring max(p,n−1−p)<J. For arbitrary distinct positions, number of lost magnitudes at p equals number of symmetric pairs centered at p; summed over all p this is exactly number of 3-term AP triples, at most Σ_j min(j,n−1−j)=floor((n−1)^2/4). AP attains this bound, not uniquely (1,2,3,5 at n=4). Changing the observer changes the relative speed set. Actual counts alone cannot determine physical maximin.

Archive lenses: [fractional base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [marked Bézout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). Compare Erdős's [prescribed-denominator blocker](https://github.com/eliottcassidy2000/each-problem/commit/a95248b37492d1af9672bf7642ef04fa9b9c6ecf) and the [prime-power shield cost](https://github.com/eliottcassidy2000/each-problem/commit/becc70803972c7c94c20dea9d403e707b4ad7d50). Exact modular checker and AP basepoint law, not unrestricted LRC.
