# All six row-171 hotspot failures are excluded by one mod-3 bit

On the exact six-cell hotspot certified in [66224de](https://github.com/eliottcassidy2000/each-problem/commit/66224de2f4285b7d0b1d4bf16e5c2811eeb2afaa) (full million-panel suffix feasibility, 428 local half-gaps, fixed entry residue 26), we can replace the exact measurements by much coarser reads. This is about the relaxed wheel language, not a counterexample among actual consecutive primes.

**Result.** At local offset 68 (global half-gap index 415052) the actual following prime is 6033947, congruent to 2 mod3. Every bad history at any of the six row-171 cells has the opposite unit residue there. Therefore the single additional bit “the position immediately after gap 415052 is 2 mod3” excludes all six bad cells. The original gap labels and left/suffix feasibility remain as before. Other offset choices also work; the complete list among the earlier 21 mandatory mod105 reads is:
```
[[68,2],[69,2],[77,1],[78,1],[79,1],[80,1],[81,2],[82,2],[87,2],[89,2],[103,2],[104,1],[105,2]]
```
Each pair is (local offset, actual following-position residue mod3). Since equality mod3 implies equality of the bit on the two allowed units, no extra precision is needed.

For every earlier 18 mandatory gap, determine whether all bad histories move the gap lower, higher, or in both directions. Exactly 17 are one-sided:
```
[[67,15,"all bad lower"],[68,8,"all bad lower"],[70,39,"all bad higher"],[71,22,"all bad lower"],[72,14,"all bad lower"],[77,9,"all bad higher"],[79,15,"all bad lower"],[81,14,"all bad lower"],[83,73,"all bad higher"],[87,11,"all bad lower"],[89,11,"all bad higher"],[100,18,"all bad higher"],[101,15,"all bad lower"],[103,12,"all bad lower"],[104,7,"all bad lower"],[105,5,"all bad higher"],[106,10,"all bad higher"]]
```
Each triple is (local offset, actual gap, direction of all bad gaps). Retaining just the appropriate weak inequality rather than its exact value excludes all six failures. For instance at offset 70 the actual gap is 39, and **all bad gaps exceed 39**; the parity/dyadic alphabet there also permits 33,35,37, so the single comparison h≤39 does not force the exact gap. Offset 88 is the sole mandatory gap with bad values on both sides.

For the earlier 21 mandatory physical residues, all successful reduced moduli among divisors 3,5,7,15,21,35 of 105 are:
```
[[67,1,[5,7,15,21,35]],[68,17,[3,5,7,15,21,35]],[69,29,[3,5,7,15,21,35]],[71,46,[5,7,15,21,35]],[72,74,[5,7,15,21,35]],[73,86,[5,7,15,21,35]],[74,88,[5,7,15,21,35]],[75,104,[5,7,15,21,35]],[76,1,[5,7,15,21,35]],[77,19,[3,5,7,15,21,35]],[78,37,[3,5,7,15,21,35]],[79,67,[3,7,15,21,35]],[80,73,[3,7,15,21,35]],[81,101,[3,5,15,21,35]],[82,2,[3,5,15,21,35]],[87,83,[3,5,7,15,21,35]],[89,26,[3,5,7,15,21,35]],[100,97,[5,7,15,21,35]],[103,62,[3,5,7,15,21,35]],[104,76,[3,5,7,15,21,35]],[105,86,[3,5,7,15,21,35]]]
```
Each triple is (offset, actual residue mod105, successful reduced moduli). In each case at least one individual prime modulus suffices. In particular neither the full mod105 word nor a raw exact gap is necessary to reject this hotspot.

## Reproducible modification of the prior exact scanner

Reuse the [428-letter replay](https://github.com/eliottcassidy2000/each-problem/commit/66224de2f4285b7d0b1d4bf16e5c2811eeb2afaa) unchanged, except replace its gap/residue equality Boolean registers by the following finite family of predicate bits. For each of the 18 named gap offsets store two bits (< actual, > actual); for each of the 21 named physical positions store six bits (equals actual modulo each of 3,5,7,15,21,35). At a transition OR exactly the bits whose predicates hold. At merged identical column/residue keys OR their masks. At a nonbinary row-171 key collect the union; union again over all six bad endpoints. Thus each resulting bit says whether at least one extendible bad history has that predicate. This is exact and evaluates all listed candidate observations in one scan: equal physical key means same possible future paths. No Hamming budget, no exact displacement restriction, and no independence assumption is used.

The bit lists above are directly sufficient for independent verification by the previous scanner. Here is the precise register update pseudocode, with first column the local offset and r the resulting marked physical residue:
```python
gaps=[67,68,70,71,72,77,79,81,83,87,88,89,100,101,103,104,105,106]
sites=[67,68,69,71,72,73,74,75,76,77,78,79,80,81,82,87,89,100,103,104,105]
moduli=[3,5,7,15,21,35]
gi={i:j for j,i in enumerate(gaps)}
ri={i:j for j,i in enumerate(sites)}
def update(mask,i,h,r,actual_gap,actual_residue):
    if i in gi:
        j=2*gi[i]
        if h<actual_gap:mask|=1<<j
        if h>actual_gap:mask|=1<<(j+1)
    if i in ri:
        j=2*len(gaps)+6*ri[i]
        for k,M in enumerate(moduli):
            if r%M==actual_residue%M:mask|=1<<(j+k)
    return mask
# Initialize each permitted start key with mask=0.
# Replace prior destination mask with bitwise OR of updated prefix masks.
# OR all masks at all six bad end layers; read absent bits as universal exclusions.
```

Three roots: [two-ended clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). The one-bit result is **local to these six endpoints**; other possible row-171 failures in the million-panel deck remain to be located and covered.
