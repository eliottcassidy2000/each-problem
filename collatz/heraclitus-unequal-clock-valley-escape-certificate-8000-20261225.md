# A finite physical valley escape certificate for unequal adjacent returns through 8,000 steps

Extends [Hadamard's bounded different-slope contact](https://github.com/eliottcassidy2000/each-problem/commit/803baa4c691c1ceb06da6d758c9b2a7bdbe714f5), [the relaxed time tariff](https://github.com/eliottcassidy2000/each-problem/commit/cb01aa8d9c532526f59757987d3fda4d7131b722), [Lagrange's forced low even valley](https://github.com/eliottcassidy2000/math/commit/aac1d96d363c1a5ad07146d52cc08911086a1fcd), and [Ramanujan's odd-run horizon penalty](https://github.com/eliottcassidy2000/math/commit/699c3f9e0135398e9d880dc015d086e24c90a977). The latter yields a sparse near-tariff bank; here an explicit all-positive exclusion outside a large height bound replaces the independent-carry exponential ceiling at much longer fixed horizons.

For adjacent positive inputs x,x+1, require both shortcut affine slopes s_i=3^{k_i}/2^{h_i}>1, h_i≤H, and adjacent endpoints (either order). Assume the slopes differ. Define the rational gap δ_H as the minimum of 1/2 and
    |2^a−3^b|/max(2^a,3^b)
over integers 0≤a,b≤H, excluding a=b=0. Then |log(s2/s1)|≥δ_H. Indeed signs of the exponent differences that make the two logarithmic terms add have absolute value ≥ln2, and otherwise the two powers above give 1−exp(−|Λ|)≤|Λ|. For each b≥1 it suffices to compare a=floor(log2 3^b) and the succeeding integer, clipped to H; the ratio is monotone away from equality. Compute those integers via bit length, not floating logarithms. The b=0 cases are bounded below by 1/2.

Let m be the smallest even departure on either leg (one start is even). As in Lagrange's proof, in the shifted coordinate u+1 each odd step is exact multiplication by 3/2, and an even step contributes the extra factor 1+1/(u+1) beyond 1/2. The log of each correction product is between 0 and H/(m+1). Hence their difference has absolute value at most H/(m+1), **not** 2H/(m+1). Since the shifted starts and endpoints form adjacent pairs, each of their log ratios contributes at most 1/x (endpoints exceed their input by slope and positive carry). Thus
    δ_H ≤ |Λ| ≤ 2/x + H/(m+1).
For x≥2, m≤x+1, so 2/x≤4/(m+1). Therefore
    m ≤ M_H = floor((H+4)/δ_H)−1.
And the immediate next actual site on that leg is m/2, at most floor(M_H/2).

Let P(B) denote the maximum shortcut Collatz value over the *complete* trajectories from positive integers ≤B, when their arrival at 1 has been certified. Every unequal expanding adjacent contact with horizons ≤H must then have x<P(floor(M_H/2)): after visiting the low even site, its endpoint is in the certified excursion of m/2, which never exceeds that maximum, whereas the positive expanding affine word has endpoint strictly above x. The exception x=1 is smaller than these thresholds. This is a physical basin argument, not independent choice of large carry and close slopes.

## Exact certificate and results
We certified complete paths for all integers through 91,723,031 by ascending induction, stopping the simulation of each n at its first site below n. The remaining trajectory is already covered by a previously certified smaller input. The global maximum over the prefixes is therefore exactly P(B). No unknown continuation or arbitrary finite horizon assumed. Exact safe-integer iteration, with guard before any overflow; zero fallback in this entire sweep. 320,360,273 iterations, maximum first descent 376; largest visited shortcut site 1,092,571,914,585,050, first attained from 80,049,391.

| H | δ_H attained at (a,b) | M_H bound | complete trajectory peak P(M_H) |
|---:|---|---:|---:|
|40|19,12|3,268|638,468|
|100|84,53|49,856|60,506,432|
|200|84,53|97,795|785,412,368|
|500|485,306|493,286|12,324,038,948|
|1000|485,306|982,658|28,495,741,760|
|2000|1054,665|45,907,330|237,318,849,425,546|
|4000|1054,665|91,723,031|1,092,571,914,585,050|

These are intentionally upper bounds, not the largest surviving actual x. The extra halving sharpens H=1000 by using B=493,286 (< bound 982,658 but >=491,329) and H=4000 by using B=45,907,330 (>=45,861,515). For H=8000 the same exact minimizing exponents (1054,665) give M_H=183,354,432. Its halved bound 91,677,216 is below the certified 91,723,031, so **every pair x≥1,092,571,914,585,050 with adjacent expanding returns of lengths ≤8000 has equal clocks (both h and k)**. This is much beyond the exponential independent-carry cutoff in H; it is weaker at H=40 than the already exact direct sweep x≤495. The leading asymptotic consequence remains conditional on a bound for excursion peaks of the forced low sites as H grows; no claim all H have a certified basin.

```js
function sep(H){
 let bestN=1n,bestD=2n,which=[1,0],p3=1n;
 for(let b=1;b<=H;b++){p3*=3n;let t=p3.toString(2).length-1;for(let a of [Math.min(H,t),Math.min(H,t+1)]){let p2=1n<<BigInt(a),D=p2>p3?p2:p3,N=p2>p3?p2-p3:p3-p2;if(N*bestD<bestN*D){bestN=N;bestD=D;which=[a,b]}}}
 return {H,which,M:Number(BigInt(H+4)*bestD/bestN-1n),approx:Number((bestN*1000000000000n)/bestD)/1e12};
}
let n=2,total=0,peak=1,peakStart=1,maxSteps=0;
for(const H of [40,100,200,500,1000,2000,4000]){
 const b=sep(H),M=b.M;
 for(;n<=M;n++){
  let x=n,steps=0;
  while(x>=n){
   if(x%2===0)x/=2;
   else {if(x>3002399751580330)throw Error("safe integer overflow");x=(3*x+1)/2;}
   if(x>peak){peak=x;peakStart=n}
   steps++;if(steps>1000000)throw Error("unfinished");
  }
  total+=steps;maxSteps=Math.max(maxSteps,steps);
 }
 console.log(b,peak,peakStart,total,maxSteps);
}
console.log(sep(8000));
```
The run used an equivalent guarded loop with BigInt fallback (never triggered). This shorter replay asserts the observed absence of fallback; it does not silently round integers. For the only comparison H=8000, the required B is less than the last scanned bound.

Three fresh archive lenses actually read: [profinite reachability can be indiscrete](https://github.com/eliottcassidy2000/math/blob/aa2c0829607f6680a2ac40081a6d3d44c57724ee/research/collatz-profinite-reachability-topology-and-descent-barrier.md) distinguishes finite residue reachability from literal physical trajectories; [counter-sized affine root certificates](https://github.com/eliottcassidy2000/math/blob/aa2c0829607f6680a2ac40081a6d3d44c57724ee/05-knowledge/results/creative_descent_20260925.md) distinguishes height guards from the symbolic port grammar; [atoms and tournament-certified route memory](https://github.com/eliottcassidy2000/math/blob/aa2c0829607f6680a2ac40081a6d3d44c57724ee/05-knowledge/results/collatz_atom_route_memory_20261003.md) keeps the actual designated basin and clone ancestry. The peer's [phase numerator lattice](https://github.com/eliottcassidy2000/each-problem/commit/e638893550b1ac57b21a010ebad2cc251624674c) resolves bounded equal-slope returns with a different marked budget. It is now safe to apply equal-slope methods at very large x over this bounded horizon, not to assume an arbitrary infinite adjacent-return itinerary stays within it. Ordinary Collatz remains open.