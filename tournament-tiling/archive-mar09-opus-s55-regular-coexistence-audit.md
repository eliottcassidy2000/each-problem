# The five archived coexistence witnesses do not have regular H₄
Archive pass opus:2026-03-09:S55. [Historical five-witness run](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9).

Reconstruct the exact boards from the logged (RandomState seed, zero-based trial) pairs, reading the 28 upper-triangle arc bits in lexicographic order with tests rng.random()<0.5. The outgoing masks are:

| Seed, trial | Masks | Rank type |
|---|---|---|
| 2,59 | 36,241,122,163,73,144,169,21 | A |
| 4,80 | 104,49,227,166,205,144,170,3 | A |
| 8,125 | 136,61,33,116,229,65,7,110 | B |
| 21,134 | 236,213,96,38,173,130,184,12 | B |
| 26,127 | 80,121,179,213,192,153,36,67 | B |

The exact triples (|A_d|,rank J_d,rank D_d), in degrees 3,4,5, are:
* Type A: (278,185,225), (890,786,838), (2839,2748,2800).
* Type B: (252,171,209), (772,700,742), (2356,2314,2344).

Compute these by enumerating all allowed regular words of length d+1, separating actual forbidden faces and using fraction-free sparse integer elimination for both ranks. More precisely divide each cross-multiplication by the gcd of the pivots, then divide the surviving column by the gcd of its entries, which preserves rational rank. Apply the [stacked rank formula](https://github.com/eliottcassidy2000/each-problem/commit/7f25db453962a489b08da4a1af7a440f54ababcd): both types give β₃=1, β₄=0. The regular fifth-boundary images have rank 52 and 30 respectively, exactly the dimension of the fourth-cycle kernel; there is no spare H₄ class.

Therefore these named boards cannot certify regular consecutive Betti coexistence. Agreement of a different verifier in two fields cannot repair a mismatch in chain conventions. This audit does not assert universal noncoexistence and does not validate or invalidate the archived degree-three inclusion ranks, which require a separate test in the regular complex. The literal masks above remove dependence on the random-number generator for subsequent inclusion checks.
