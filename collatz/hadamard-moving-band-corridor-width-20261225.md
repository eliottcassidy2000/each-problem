# A moving-height band test for physical Collatz duration

The fixed-band [middle-site census](https://github.com/eliottcassidy2000/each-problem/commit/d572ccd886230dccd9914ae7da4d472fe085ce90) tested dyadic lower endpoints. We remove that alignment for each *finite* tested scale. Fix X=2^k and length h in {k,2k,3k}. Among all positive integer shortcut segments of h steps with minimum m in [X,2X) and maximum M≤9m, find the minimum ratio M/m exactly. Such a segment starts in [X,18X]; all its sites lie there. Enumerate every start in that interval, stop at the first exit, and record both extrema at every target length. Compare ratios by integer cross-products. At k≤21 the largest products are below 2^53, so every comparison is exact.

This tests *every moving band* [m,Cm] with m in that dyadic range and C up to 9, not merely a fixed lower boundary. The counts are counts of initial seeds of segments, not distinct minima.

|k|h|count with ratio≤9|seed|min|max|
|--:|--:|--:|--:|--:|--:|
|11|11|2363|3179|2683|7154|
|11|22|304|5627|4007|16028|
|11|33|22|11854|4007|22508|
|12|12|4111|6969|4411|11762|
|12|24|401|26226|7003|26594|
|12|36|21|6951|4699|33884|
|13|13|6499|10107|9595|25586|
|13|26|519|20715|15751|58994|
|13|39|15|50689|12847|104192|
|14|14|11526|36598|17371|46322|
|14|28|762|69025|22141|103538|
|14|42|57|41067|19759|131570|
|15|15|19323|42875|40699|108530|
|15|30|994|92347|58439|233756|
|15|45|47|69139|32815|239786|
|16|16|30212|100857|71803|191474|
|16|32|1535|288654|130043|520172|
|16|48|92|619122|117671|661148|
|17|17|51603|231929|165115|440306|
|17|34|1564|576057|218971|972098|
|17|51|15|637377|134447|1105154|
|18|18|85393|988146|351739|988146|
|18|36|2238|710251|455591|1919852|
|18|54|24|2105529|506471|4326776|
|19|19|146184|1008289|538363|1512434|
|19|38|2852|1677729|566875|2516594|
|19|57|23|1054895|761243|5702876|
|20|20|244424|1371243|1098235|3085298|
|20|40|3427|2062729|1255943|5873948|
|20|60|23|4151809|1138855|7989506|
|21|21|389279|5000950|2252971|6329330|
|21|42|4622|6713787|3186427|16994276|
|21|63|112|7063111|3771247|29028644|

For example at k=12,h=24 the segment from 26226 has min 7003 and max 26594, a ratio below four. Likewise at k=13,h=26 the minimum ratio is 58994/15751<4. So absence in fixed dyadic factor-four bands does **not** imply absence for all factor-four bands. For k=17 through 21 the exact moving-band minima at h=2k all exceed four. This finite trend does not prove a uniform bound.

```js
for(let k=11;k<=21;k++){
 let X=2**k,U=18*X,out=[k,2*k,3*k].map(h=>({h,count:0,best:null}));
 for(let x=X;x<=U;x++){let y=x,lo=x,hi=x;
  for(let j=1;j<=3*k;j++){
   y=y%2?(3*y+1)/2:y/2;if(y<X||y>U)break;
   lo=Math.min(lo,y);hi=Math.max(hi,y);if(lo>=2*X)continue;
   if(j===k||j===2*k||j===3*k){
    let r=out[j/k-1];if(hi>9*lo)continue;r.count++;
    if(!r.best||hi*r.best.lo<r.best.hi*lo)r.best={x,lo,hi}
   }
  }
 }
 console.log(k,out)
}
```

## Exact narrow-corridor limiting width

For any fixed h, let G_h be the largest circular gap of the h+1 points -j log(2)/log(3) mod 1, 0≤j≤h. For a shortcut segment entirely above X the affine correction to j log2, k_j log3 is increasing, with range at most h/(3X). Thus log(M/m)≥(1−G_h)log3−h/(3X). Conversely place the rotation points in the complementary arc of length 1−G_h, translate the lift at j=0 to zero, and denote the resulting real numbers r_j. Consecutive increments are either −log2/log3 or 1−log2/log3, because these are the only lifts whose difference has magnitude less than one. The corresponding binary word is realizable in one residue class modulo 2^h. Taking arbitrarily large positive seeds in that residue realizes M/m arbitrarily close to 3^(1−G_h). Therefore this is the exact limiting minimum span for each fixed h. In particular below factor three, sufficiently large corridors have bounded duration, since G_h→0. That fixed-h statement does not interchange h and X in the moving census.

Three archive lenses: [physical interval sections](https://github.com/eliottcassidy2000/math/commit/24f98b5b055a0b2d08634283cd8fa72447517fce), [near-AP physical intervals](https://github.com/eliottcassidy2000/math/commit/fc5e928aeb760dffeca6c0c0765fca5e5576f312), [boundary mixtures](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9).
