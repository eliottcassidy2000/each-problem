# S393 correction: folded danger was a sheet-alias artifact

Source: [S393 actual reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-n16-proof-gauntlet-s393.md), [actual executable](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lrc_n16_proof_gauntlet_s393.py), [stored output](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/lrc_n16_proof_gauntlet_s393.out). The old reflection claimed positive ordinary gaps with zero folded escape mass, and proposed a more complicated endpoint-divergence theorem. This particular phenomenon is an implementation error; the former exact ordinary gap computations are not refuted.

## Exact bug and its mathematical meaning

At s=2t mod 1, the two preimages are t=s/2 and t=(s+1)/2. For even speed 2w their two distances agree. For odd u the two distances differ by a half-turn. In the correct half-domain chart, the low centers are 2a/u **clipped to [0,1]**, and high centers (2a+1)/u clipped to [0,1]; their s-radius is 2/(Nu). The chart is not periodic in either *named* sheet separately: at s=0 and s=1 the two sheets exchange.

The source's folded_report constructs low_centers=[(2a/u) % 1] and high_centers=[((2a+1)/u) % 1], for a=0,...,u-1, then wraps each family as though periodic mod 1. Because u is odd, both are literally the same set {j/u:0<=j<u}. Thus both lists describe **the union of the two killed-side families**, not a single side. At every interior point of the s chart, ||u s||<2/N is equivalent to at least one preimage being forbidden by u, for N>=4. The erroneous calculation's witness is therefore the set where BOTH preimages are good, rather than at least one.

Write G for the ordinary good set in the t-circle, tau(t)=t+1/2 and let P be the projection by t mapsto 2t mod1, with measure in the unit s-circle. The archived folded_witness_length equals exactly |G intersect tau G|, and the correct witness length equals
[
 |P|=2|G|-|G\cap\tau G|.
]
Proof: a fiber of the two-fold map contributes multiplicity zero, one or two. Integration with the normalized chart measure gives 2|G|, while the doubly safe fiber mass is |G cap tau G|. Subtract one copy of double fibers. In particular |P|>=|G|, and strictly positive ordinary witness measure cannot coexist with a zero correct folded witness. At the measure-zero initial segment, the four marked projected boundary points s=1/8,3/8,5/8,7/8 remain; the old length-only routine indeed did not count isolated points.

## Exact correction of every old audited row

Below are |G|, old both-side folded mass, and corrected at-least-one-side folded mass in exact fractions. All 23 printed speed sets in S393 (five structured sets, eight min-cover beams, ten sieve beams) were recomputed from actual speed-owned rational endpoints, and the old both-side mass agrees with the archived erroneous column in every case.

initial | 0 | 0 | 0
single | 1409/128128 | 0 | 1409/64064
ladder | 707/51480 | 101/8580 | 101/6435
seed | 69551/411840 | 749/22880 | 571/1872
random | 99241711611711/688125229792000 | 499634498712509/12386254136256000 | 3073067119309087/12386254136256000
mincover_beam_0 | 7537/320320 | 1/160 | 817/20020
mincover_beam_1 | 29189/960960 | 1/160 | 13093/240240
mincover_beam_2 | 12499/480480 | 1/120 | 3499/80080
mincover_beam_3 | 60149/1921920 | 1/120 | 52141/960960
mincover_beam_4 | 328157/9609600 | 1/600 | 320149/4804800
mincover_beam_5 | 13931/480480 | 1103/68640 | 1831/43680
mincover_beam_6 | 284281/8168160 | 1421/106080 | 91829/1633632
mincover_beam_7 | 1537/43680 | 1/96 | 873/14560
sieve_beam_0 | 172481519/15249803712 | 0 | 172481519/7624901856
sieve_beam_1 | 536453/41385344 | 1/4560 | 419933/16336320
sieve_beam_2 | 163090321/14277943680 | 1/4560 | 8501303/375735360
sieve_beam_3 | 134587/10559208 | 0 | 134587/5279604
sieve_beam_4 | 16879/1372800 | 0 | 16879/686400
sieve_beam_5 | 497995969/40237841280 | 0 | 497995969/20118920640
sieve_beam_6 | 78607/5912192 | 0 | 78607/2956096
sieve_beam_7 | 858576571/71367547680 | 0 | 858576571/35683773840
sieve_beam_8 | 44746087/3826232160 | 247/257520 | 3575927/159426340
sieve_beam_9 | 112451/11085360 | 1/4560 | 3903/194480

For example, the single-16-gate row has good mass 1409/128128 and **correct** folded mass 1409/64064, not zero. The sieve_beam_0 previously zero now has positive folded mass 172481519/7624901856. Every positive-gap row has positive projected mass; no special endpoint-leaf theorem is needed to handle the reported artifact. There might still be an ordinary open cover counterexample (the actual n=16 problem remains open), and proving that no such cover exists is still necessary. An antipodal bound may still be useful, for example the [S392 exact overlap tent](https://github.com/eliottcassidy2000/each-problem/commit/bf7dbd0505ef3b9b3869161231d69cffc8e024ee), but it must retain the sheet mark rather than projecting both unsafe sets independently.

## Reproduction

The following exact routine for any listed speed set uses the union of every projected physical boundary, evaluates both lifts at each rational cell midpoint, and records the two meaningful measures separately. It works directly in the s chart with no wrapping of the individual named sheets.

```js
function g(a,b){return b?g(b,a%b):a<0n?-a:a}
function R(a,b){let z=g(a,b);return[a/z,b/z]}
function add([a,b],[c,d]){return R(a*d+b*c,b*d)}
function sub([a,b],[c,d]){return R(a*d-b*c,b*d)}
function str([a,b]){return b===1n?String(a):`${a}/${b}`}
function audit(V){
 let E=new Map([["0",[0n,1n]],["1",[1n,1n]]]);
 for(let v of V){let Q=16n*BigInt(v);for(let m=0;m<v;m++)for(let sign of [-1n,1n]){
  let a=2n*(16n*BigInt(m)+sign);a=(a%Q+Q)%Q;let z=R(a,Q);E.set(str(z),z)
 }}
 let e=[...E.values()].sort((x,y)=>x[0]*y[1]<y[0]*x[1]?-1:x[0]*y[1]>y[0]*x[1]?1:0),P=[0n,1n],B=[0n,1n];
 function safe(a,b,t){let Q=2n*b,vv=t?a+b:a;
  return V.every(v=>{let d=(BigInt(v)*vv)%Q;return 16n*(d<Q-d?d:Q-d)>=Q})
 }
 for(let i=1;i<e.length;i++){
  let w=sub(e[i],e[i-1]),[a,b]=add(e[i],e[i-1]);b*=2n;
  let l=safe(a,b,false),r=safe(a,b,true);if(l||r)P=add(P,w);if(l&&r)B=add(B,w)
 }
 let z=add(P,B),G=R(z[0],2n*z[1]);return [str(G),str(B),str(P)]
}
console.log(audit(Array.from({length:14},(_,i)=>i+1).concat(16)))
```

Archive relations: [S392 half-turn quotient](https://github.com/eliottcassidy2000/each-problem/commit/bf7dbd0505ef3b9b3869161231d69cffc8e024ee) is the correct equivalence; [S384 marked CRT graph](https://github.com/eliottcassidy2000/each-problem/commit/85d1124aed27180bdb32c8826498a89d9457b4ae) explains why a common lift must be retained; [S387 exact mod-2d fibers](https://github.com/eliottcassidy2000/each-problem/commit/8173fcb999656c45bf6d30d36f5d3572cd4e6946) demonstrate when quotient information is sufficient. This corrects a prior computation and removes its proposed false bottleneck, without claiming the global conjecture.
