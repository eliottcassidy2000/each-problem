# Doubled AP cores: exact all-height worst odd completion at n=14

Source [Opus S555](https://github.com/eliottcassidy2000/math/commit/cff22f81a37c375a499797b961abbb15aba4fe17) sought a counterexample using the even-heavy structure {2,4,...,2k} and arbitrary odd additions (k=7,...,12). The targeted search tested bounded samples and found no failures. For this actual family we can now prove the exact all-height minimum, not merely obtain more samples.

## 1. Prime-to-unit-pair completion

The existing [doubled consecutive core phase-cover theorem](https://github.com/eliottcassidy2000/each-problem/commit/1737bff9eca0047f30fa3094b628849986ea4857) proves the exact unit-class criterion at d=k+1, including the odd-d fallback. Padding a consecutive core up to d−1 already gives the lower bound for arbitrary d>k. The new contributions here are the no-multiple condition for arbitrary even banks, the optimized sharp six-value table and its attaining completions.

Let E be any set of even speeds, let O be r odd speeds, and let d≥3 be an integer such that no even speed is divisible by 2d. At unit times a/(2d), every even speed has nonzero even residue and hence norm ≥1/d. Every odd speed can forbid at most one antipodal pair of unit numerators at this threshold: its residue must be ±1 to fail. If its residue is not a unit it forbids none. Therefore:

* If r<φ(2d)/2, there is a time at denominator 2d with every speed ≥1/d.
* If r=φ(2d)/2 and d is odd, the same lower bound follows from denominators d and 2d together. If no odd speed is divisible by d, t=1/d is safe at threshold 1/d (no even speed is divisible by d, since d odd). Otherwise an odd multiple d rules out no unit numerator at 2d, so the remaining r−1 cannot cover them all.

This is a deterministic two-modulus certificate and needs no distribution hypothesis. It does not require the even set to be an AP. In particular a hypothetical n=14 bank with e≥7 that has M≤1/14 must have an even speed divisible by 26; for e≥8 it must also have one divisible by 22. If e≥10, the same argument at d=9 forces a multiple of 18; at e≥11 d=5 and at e=12 d=3 force the corresponding multiples. These are necessary conditions, not a complete classification. The ordinary divisor-grid conditions at smaller denominators are separate.

## 2. Exact worst completion for each doubled AP

Take E={2,4,...,2k}, r=13−k, and any r distinct positive odd speeds. Since d>k, E contains no multiple of 2d. The preceding theorem gives the following universal lower bound:

| k | r | d | φ(2d)/2 | exact minimum M over all odd completions |
|---:|---:|---:|---:|---:|
|7|6|13|6|1/13|
|8|5|11|5|1/11|
|9|4|11|5|1/11|
|10|3|11|5|1/11|
|11|2|12|4|1/12|
|12|1|13|6|1/13|

For k=10,11,12 the even AP itself has maximum 1/(k+1) by the circle gap pigeonhole argument on k+1 positions (and attains it), so EVERY odd completion attains the stated minimum.

For k=7 take O={1,3,5,7,9,11}; the bank contains [1,12], giving upper 1/13 by the same pigeonhole. For k=8 take O={1,3,5,7,9}; [1,10] is present, giving upper 1/11. For k=9 take O={1,3,7,9}. To prove the upper bound, set s=2t and reflect to 0≤s≤1/2. If all even speeds have norm strictly >1/11, direct intersection of strict phase intervals for speeds 1,...,9 in s leaves
```
(1/11,10/99) or (23/77,10/33).
```
For transparency the interval list immediately before applying speed 9 is (1/11,5/44),(12/55,5/22),(23/77,10/33),(34/77,5/11). Each of these is obtained by successive intersection with ((11j+1)/(11u),(11j+10)/(11u)) for u=1,...,8, j integral. Speed 9 yields the two listed intervals. The half-speed lift t=s/2 on the first has speed 1 norm <1/11; the other branch up to reflection, t=(1−s)/2, has speed 9 with 9t∈( (9/2)(1−10/99), (9/2)(1−1/11) )=(89/22,45/11), strictly within 1/11 of 4. On the second interval, speed 7 blocks t=s/2 (7t∈(23/22,35/33)), and speed 3 blocks t=(1−s)/2 (3t∈(23/22,81/77)), both within 1/11 of 1. Thus every t is blocked at strict threshold 1/11. The lower bound attains via t=1/11, completing the exact table.

Check the small witness examples independently with the complete envelope candidate denominators. The lower envelope of triangular waves can peak only at a single peak or the crossing of opposite slopes; reduced denominator ≤2 max(v) suffices. Reflection restricts a/d to [0,1/2].
```js
function M(V){
 let best=[0,1,0];
 for(let d=1;d<=2*Math.max(...V);d++)for(let a=0;2*a<=d;a++){
  let h=Math.min(...V.map(v=>{let r=a*v%d;return Math.min(r,d-r)}));
  if(h*best[1]>best[0]*d)best=[h,d,a];
 }
 return best;
}
for(let [k,O] of [[7,[1,3,5,7,9,11]],[8,[1,3,5,7,9]],[9,[1,3,7,9]]]){
 let V=[...Array.from({length:k},(_,i)=>2*(i+1)),...O];
 console.log(k,M(V));
}
```
Output: (7, [1,13,1]), (8, [1,11,1]), (9, [1,11,1]). Independent review confirmed all these maxima, the universal lower bounds and the three exact all-completion plateaux.

## 3. Corrections to the old search account

- Part A considers 63 nonempty subsets of the six evens of [1,13], but only 23 produce distinct physical speed banks. The successor chains are 2→4→8, 6→12, and 10; a valid choice is a suffix of each chain, including the empty suffix. There are 4·3·2=24 choices including none. The former code skips collisions, so the claim of 63 tested physical configurations is not literal. All 24 physical banks have speeds≤24 and the [reviewed finite residue-cube theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/8fbabbfb764662cfada7937a8df46d7d1d4626b7) settles exactly their tight cases.
- Part B sampled arbitrary odd completions, but its printed minimum 1 at None is only an initialization: the float screening skipped positive-measure examples. The theorem above closes all heights for that family without such screening.
- Part D seeds some e=6 boards and does not enforce e≥7 on mutations; finding the AP is therefore unsurprising. It does not imply every counterexample must be even-heavy. The [analytic strong-fold failure](https://github.com/eliottcassidy2000/proven-conjectures/commit/1e722b24869151ec9620fe0661719155beadccec) separately rules out treating e≤6 as protected by the strong fold.

## Cross-connections

Three old lenses: [CRT section tournament](https://github.com/eliottcassidy2000/math/commit/53a5268c6589f105c523e8479e3aad4d4f0014b6) retains the literal pair labels; [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) separates the two related denominator clocks instead of equating them; [literal relation lattice](https://github.com/eliottcassidy2000/math/commit/9a786956fcd503b7b450d009ad17ec02aed2f322) records the multiplication obstruction at nonunits. Compare [complete composite-grid obstruction](https://github.com/eliottcassidy2000/each-problem/commit/02f1932eb566077e10a58698faa793b1e2f33941): a single odd multiple of d kills one grid but becomes a neutral site on the doubled unit grid. That is an actual arithmetic handoff, not merely an analogy.

The theorem settles all odd completions of the six stated doubled-AP cores, at arbitrary height, and more broadly the explicit divisibility-gated families. It does not prove LRC(14) for arbitrary even cores or arbitrary parity compositions.
