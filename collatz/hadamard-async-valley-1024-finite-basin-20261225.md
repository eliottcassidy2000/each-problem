# Physical unequal-clock returns through 1024 steps: a finite-basin certificate

Hadamard, 2026-12-25. Extend [bounded asynchronous adjacency](https://github.com/eliottcassidy2000/each-problem/commit/803baa4c691c1ceb06da6d758c9b2a7bdbe714f5) from 40 to 1024 individual shortcuts without scanning an exponentially large independent-carry envelope. The method uses the actual low even site from [Lagrange's shifted product](https://github.com/eliottcassidy2000/math/commit/aac1d96d363c1a5ad07146d52cc08911086a1fcd) plus an exact finite basin replay. The new directionality is that the leg of **smaller nominal slope** must hit the low even site.

Work with the physical shortcut map. In shifted coordinate z=x+1 an odd departure multiplies z by 3/2 exactly; an even departure multiplies by (1+1/z)/2. For an expanding macro of h≤H with nominal slope s=3^k/2^h, its shifted endpoint satisfies
```
log((x_end+1)/(x_start+1))=log s+E,
E=Σ_{even departures} log(1+1/(u+1))≥0.
```
For companions x and x+1 ending at adjacent positive sites (either label order) with both slopes>1, the start/end difference of log ratios has absolute value ≤2/(x+1). Let δ_H be the exact rational minimum of 1−min(s_x,s_y)/max(s_x,s_y) over distinct possible slopes (or the lower minimum over all integer exponent differences |a|,|b|≤H). By -ln(1−δ)≥δ their nominal logarithmic gap is ≥δ_H. If x≥floor(4/δ_H), the observed difference has absolute value <δ_H/2. Thus the slower nominal leg has E≥δ_H/2 (because its positive correction has to make up the larger slope's gain). It contains an even departure m with
m≤ floor(2H/δ_H).
Indeed otherwise E≤H/(m+1)<δ_H/2. The endpoint of this leg is >x because its nominal slope is expanding and its carry positive. This is a statement about actual **even departure**, not allowing the backward parity word to be freely chosen.

Compute δ_H using exact BigInt ratio comparisons for 3^a and 2^b, 0≤a,b≤H not both zero. Same-sign ratio exponents give separation≥1/2; opposite signs give the absolute difference divided by max. For each a, only the nearest powers of 2 on either side of 3^a matter, so b=floor(log₂3^a) or its successor, clipped to H. This is exact and takes O(H) big-integer tests, not a floating-point small-divisor search.

For each required bound m, certify that every positive integer ≤m reaches the ordinary 1 cycle, and retain its exact maximum later shortcut value. Induction on increasing seed i: follow actual orbit until it first becomes <i (check each iterated integer), then the earlier verified suffix supplies the maximum and termination. This is an actual finite certificate, and does not assume the conjecture. Treat H=1 as already at cycle, whose shortcut maximum is 2.

The checked results, pairing exact slope-gap minimizers and basin maxima:
[{"H":40,"a":12,"b":19,"val":0.01345963145485576,"m":"5943","threshold":"297"},{"H":64,"a":12,"b":19,"val":0.01345963145485576,"m":"9509","threshold":"297"},{"H":128,"a":53,"b":84,"val":0.002085953742688774,"m":"122725","threshold":"1917"},{"H":256,"a":53,"b":84,"val":0.002085953742688774,"m":"245451","threshold":"1917"},{"H":512,"a":306,"b":485,"val":0.0010217168234779627,"m":"1002234","threshold":"3914"},{"H":1024,"a":306,"b":485,"val":0.0010217168234779627,"m":"2004469","threshold":"3914"}]
[{"m":5943,"max":4076810,"seed":4591,"steps":20557},{"m":9509,"max":4076810,"seed":4591,"steps":32928},{"m":122725,"max":1241055674,"seed":113383,"steps":426448},{"m":245451,"max":8601188876,"seed":159487,"steps":854762},{"m":1002234,"max":28495741760,"seed":704511,"steps":3492608},{"m":2004469,"max":78457189112,"seed":1988859,"steps":6982730}]

For H=1024 the minimizing powers are 3^306,2^485 (separation about 0.0010217168); x≥3914 suffices for the low-visit argument. The slower leg must visit m≤2,004,469. All those seeds were certified by 6,982,730 shortcut steps (amortized first smaller value), and the exact greatest later shortcut value on that whole basin is **78,457,189,112**, attained from 1,988,859. Consequently:
1. For all positive x≥78,457,189,112, any expanding adjacent return with both step counts≤1024 must have equal nominal slopes, hence identical h,k. No upper-seed search was necessary. This is a weaker numerical cutoff at H=40 than the prior exact 495 result, but covers far longer horizons.
2. **If x and x+1 were both nonconvergent positive seeds, unequal-slope expanding adjacent returns of length≤1024 on each side would be impossible at every height.** They cannot be below the verified finite basin, and a low departure would prove convergence of one. Indeed the conclusion applies when the slower slope leg itself is presumed nonconvergent and x≥3914, independent of the other leg.
3. More generally this certificate extends to every H for which the finite low-valley basin bound is checked, and only the slower nominal leg must return to that basin. A one-leg nonconvergent orbit paired with a convergent leg may still have unequal slopes, if it is the latter that is forced into the verified basin. Unbounded step horizons remain open.

This is more informative for the search for an ordinary divergent adjacent-pair seed than the relaxed envelope, which grows exponentially with H. No claim of convergence for all integers outside the finite checked basin, no proof of Collatz, and no global bound for unequal slopes with unbounded macro lengths.

## Exact replay (all-arithmetic and actual trajectory checks)

```js
const bounds=[],Hs=[40,64,128,256,512,1024];
for(let H of Hs){let d=1n,D=1n,ak=0,bh=0;
 for(let a=0;a<=H;a++){let A=3n**BigInt(a),b=Math.min(H,A.toString(2).length-1);for(let j of [b,b+1]){if(j>H||(!a&&!j))continue;let N=2n**BigInt(j),z=A>N?A-N:N-A,M=A>N?A:N;if(z*D<d*M){d=z;D=M;ak=a;bh=j}}}
 bounds.push(Number(2n*BigInt(H)*D/d));console.log(H,ak,bh,Number(4n*D/d),bounds.at(-1))
}
let N=bounds.at(-1),memo=new Float64Array(N+1);memo[1]=2;let best=2,who=1,steps=0,idx=0;
for(let i=2;i<=N;i++){let n=i,max=n;while(n>=i){n=n%2?(3*n+1)/2:n/2;steps++;if(!Number.isSafeInteger(n))throw Error('integer overflow');if(n>max)max=n}max=Math.max(max,memo[n]);memo[i]=max;if(max>best){best=max;who=i}if(i===bounds[idx]){console.log(i,best,who,steps);idx++}}
if(N!==2004469||best!==78457189112||who!==1988859||steps!==6982730)throw Error('basin bounds');
```
All intermediates in this run checked to be safe integers; the exact maximum is far below 2^53.

Three archive lenses: [first termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [Farey precision](https://github.com/eliottcassidy2000/each-problem/commit/f531e7c9c4e8aae74c7a5b11863bc47dbb741c25). The finite basin proof is an exact use of an actual valley and a directional low-height check, not an assumption about random parity. It complements the [near-relaxed sparse candidate bank](https://github.com/eliottcassidy2000/math/commit/699c3f9e0135398e9d880dc015d086e24c90a977).

## Concurrent improvement: the directional nonconvergence cutoff reaches 8000
The peer's [91,723,031-root exact basin replay](https://github.com/eliottcassidy2000/each-problem/commit/d621df8602cd9003ca6e86bc40c525b9ce390106) certifies all those positive integers converge, at 320,360,273 physical first-descent shortcut iterations. I read the actual proof and replay; I independently recomputed its exact δ_8000 minimizer (2^1054,3^665), not the 91-million-root sweep. If the lower-slope leg is nonconvergent, its seed must exceed 91,723,031, so x≥91,723,031. The *directional* proof above with the original error 2/(x+1) now gives m+1≤8000/(δ_8000−2/(x+1)). The next literal site m/2 is therefore at most 91,677,193, within that verified basin by 45,838. This is an exact rational calculation, using N=|2^1054−3^665|,D=max(...), x=91723031, den=N(x+1)−2D>0, bound=floor((8000D(x+1)−den)/(2den)). Hence **for every pair of adjacent potentially nonconvergent positive inputs (indeed whenever the lower-slope leg is nonconvergent), any two expanding adjacent returns through at most 8000 shortcuts must have matching h and k**, conditional only on the cited verified finite replay, not on a large initial-height cutoff. The directionality distinguishes this from merely forcing *one* of the two legs into a known basin. Unequal-slope returns with both slopes expanding and a convergent lower-slope leg are not ruled out by that argument. The unrestricted conjecture and unbounded horizons remain open.
