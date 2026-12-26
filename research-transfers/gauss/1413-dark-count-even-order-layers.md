# Transfer 1413 — the dark count's next permutation layers
Source [Opus S318](https://github.com/eliottcassidy2000/math/commit/31bbfb87db091bbe70e260fedb2541503bbcf43f). The archived transposition asymptotic omitted the cross-pair orbits. The graph total in the source was also complement-merged in places, while the tournament count was ordinary. Work consistently with ordinary graph count G and ordinary tournament count V. The dark count D=G−V is the number of orientation-odd graph orbits by Transfer 1412. In Burnside it counts contributions of even-ORDER permutations, not necessarily odd-sign permutations; individual graph weights there need not be integers.

Let M=C(n,2), and for permutation λ with cycle lengths l_i, let q=∑ floor(l_i/2)+∑_{i<j} gcd(l_i,l_j) be its graph pair orbit count. Normalized dark sum D n!/2^M is sum over even-order cycle types of number of permutations times 2^{q−M}. For a transposition the n−2 pairs to fixed sites each form a two-cycle, losing one degree of freedom, while the swapped pair itself stays in one orbit. Hence q=M−(n−2), NOT C(n−2,2)+1. The first three deficit layers are exact:
D n!/2^M =
 C(n,2) 2^{−n+2}
 +3 C(n,4) 2^{−2n+6}
 +15 C(n,6) 2^{−3n+12}
 +(6 C(n,4)+20 C(n,5)) 2^{−3n+8}
 +O(n^8 2^{−4n}).
Proof: write moved support size s, number of nontrivial cycles c and r=s−c. Deficit = r(n−s) + C(s,2) − internal unordered-pair orbits. Even-order types with r≤3 are exactly [2],[2,2],[2,2,2],[4],[2,3]. Their permutation multiplicities are the five displayed coefficients; compute internal pair orbits from the gcd formula. For the remaining types with support≤19, r≥4; r=4 forces s≤8, giving O(n^8 2^{−4n}), and all higher r contribute polynomial×2^{−5n}, negligible. For s≥20, number of moved unordered pairs is at least s(n−s/2−1), since at most s/2 inside pairs can be fixed, and every moved orbit loses at least half its pairs. Thus deficit≥s(n/4−1/2). Bound permutations of support s by n^s, sum a geometric tail from20 to n to get o(n^8 2^{−4n}). This is an all-order asymptotic with explicit layers, not an exponent fit.

Since V n!/2^M=1+O(n³2^{−2n}) by odd-cycle Burnside, D/V∼C(n,2)2^{2−n}; this is exponentially larger than the erroneous 2^{3−2n} prediction. Normalized D is dominated by transposition, then double transposition, with three-transposition and 4/3+2 rails both at exponent3n. The ratio D/V is not the weighted odd-permutation share on each particular graph.

Exact cycle-partition replay n6..15 (D counts and fraction of the normalized sum covered by the five displayed types):
[{"n":6,"D":"100","fraction":0.9466666666666667},{"n":7,"D":"588","fraction":0.9541950113378684},{"n":8,"D":"5466","fraction":0.9361792088466073},{"n":9,"D":"83132","fraction":0.9527298333726665},{"n":10,"D":"2272112","fraction":0.971893605513075},{"n":11,"D":"115244616","fraction":0.988141109139044},{"n":12,"D":"10982861424","fraction":0.9960292660539611},{"n":13,"D":"1959916681040","fraction":0.9989158204570665},{"n":14,"D":"652731938113184","fraction":0.9997404536617878},{"n":15,"D":"405483809449141920","fraction":0.9999430640082732}].
For n7, D=588 (1044−456), not the mixed-convention 214 in the archived table. These normalized coefficients connect the actual pair-orbit geometry to the first residual scales.

Archive:
- https://github.com/eliottcassidy2000/math/commit/9ba189fcca7cde461c18ce5d0bed965cb37d6da9 — opus-2026-11-04-S78: close-out - MISTAKE-716 ledger entry (SEAM.md adjoint typed new, THM-4873 (ii) misdescribed, (C) no-go aimed at a false target), INDEX lines for THM-4875/HYP-9468, session letter
- https://github.com/eliottcassidy2000/math/commit/7de46d8a7882492336f3c3fefa2ca1685defff8b — kind-pasteur-2026-03-21-S19k: Four levels of modularity — CRT channels = tournament primes, redundancy ~2x, self-referential structure
- https://github.com/eliottcassidy2000/math/commit/5e49d9162dbe31cdde77f89e7192572a094316d7 — opus-2026-03-22-S208: session close — Steiner triple systems, STS-H_max fails at n=9
The typed seam audit and modular levels caution against changing the acted-on set; the Steiner extremum failure separates a leading symmetric term from general combinatorial structure.
