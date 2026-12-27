# Transfer 1925 — exact Boolean certificate for the minimal antipodal-transversal bank

Source https://github.com/eliottcassidy2000/math/commit/86ecee3a9f8905020478ad0f402c81c1e7e077c1 (Opus S568 / HYP-2093).

Separate arbitrary lifted residue representatives from the finite minimal representative bank. For Q=2n−1, choose exactly one element from {i,Q−i} for each i=1,...,n−1. The bank is a literal Boolean cube of size 2^(n−1), not a single tight family. In this bank every member has a lonely time for n=4,...,36, and for n≥7 through 36 the only non-strict members are {1,...,n−1} and {2,4,...,2n−2} (the latter has common factor two). The exceptions at n=5 and 6 are respectively {1,3,4,7} and {1,3,4,5,9}. This is a finite exact result, not a statement about arbitrary lifts or all n.

Proof/certificate method: collect all endpoints (jn±1)/(nv) mod1 for v=1,...,2n−2, plus 0 and 1. On each open cell all individual clearance comparisons to 1/n are constant. A rational midpoint determines for each pair slot whether only its first, only second, both, or neither representative passes STRICT clearance. If any slot has neither, discard. Otherwise the passing assignments form an explicit cube of fixed zero/one bits. At endpoints generate the analogous non-strict cubes. Remove cubes contained in others. Depth-first split assignment prefixes; if a strict cube contains the whole prefix subcube, charge its entire power-of-two cardinality and stop. If not, restrict the remaining cubes to those consistent with the next bit. At a fully specified leaf not strictly covered, a non-strict endpoint cube detects tightness; if none, it is a counterexample. Exhaustiveness follows from the endpoint decomposition and the Boolean recursion, not sampling.

Exact results:
n=4: endpoints 36, strict maximal cubes 4, non-strict endpoint cubes 4, strict assignments 6, tight 2, below floor 0
n=5: endpoints 60, strict maximal cubes 7, non-strict endpoint cubes 5, strict assignments 13, tight 3, below floor 0
n=6: endpoints 104, strict maximal cubes 11, non-strict endpoint cubes 8, strict assignments 29, tight 3, below floor 0
n=7: endpoints 132, strict maximal cubes 15, non-strict endpoint cubes 10, strict assignments 62, tight 2, below floor 0
n=8: endpoints 194, strict maximal cubes 22, non-strict endpoint cubes 16, strict assignments 126, tight 2, below floor 0
n=9: endpoints 246, strict maximal cubes 29, non-strict endpoint cubes 19, strict assignments 254, tight 2, below floor 0
n=10: endpoints 326, strict maximal cubes 34, non-strict endpoint cubes 27, strict assignments 510, tight 2, below floor 0
n=11: endpoints 380, strict maximal cubes 46, non-strict endpoint cubes 33, strict assignments 1022, tight 2, below floor 0
n=12: endpoints 484, strict maximal cubes 52, non-strict endpoint cubes 43, strict assignments 2046, tight 2, below floor 0
n=13: endpoints 548, strict maximal cubes 67, non-strict endpoint cubes 47, strict assignments 4094, tight 2, below floor 0
n=14: endpoints 676, strict maximal cubes 74, non-strict endpoint cubes 60, strict assignments 8190, tight 2, below floor 0
n=15: endpoints 778, strict maximal cubes 85, non-strict endpoint cubes 67, strict assignments 16382, tight 2, below floor 0
n=16: endpoints 890, strict maximal cubes 96, non-strict endpoint cubes 78, strict assignments 32766, tight 2, below floor 0
n=17: endpoints 988, strict maximal cubes 116, non-strict endpoint cubes 91, strict assignments 65534, tight 2, below floor 0
n=18: endpoints 1158, strict maximal cubes 131, non-strict endpoint cubes 114, strict assignments 131070, tight 2, below floor 0
n=19: endpoints 1252, strict maximal cubes 138, non-strict endpoint cubes 108, strict assignments 262142, tight 2, below floor 0
n=20: endpoints 1442, strict maximal cubes 161, non-strict endpoint cubes 139, strict assignments 524286, tight 2, below floor 0
n=21: endpoints 1584, strict maximal cubes 178, non-strict endpoint cubes 145, strict assignments 1048574, tight 2, below floor 0
n=22: endpoints 1756, strict maximal cubes 187, non-strict endpoint cubes 163, strict assignments 2097150, tight 2, below floor 0
n=23: endpoints 1884, strict maximal cubes 217, non-strict endpoint cubes 182, strict assignments 4194302, tight 2, below floor 0, tree nodes 641
n=24: endpoints 2120, strict maximal cubes 227, non-strict endpoint cubes 201, strict assignments 8388606, tight 2, below floor 0, tree nodes 835
n=25: endpoints 2264, strict maximal cubes 254, non-strict endpoint cubes 210, strict assignments 16777214, tight 2, below floor 0, tree nodes 1035
n=26: endpoints 2490, strict maximal cubes 271, non-strict endpoint cubes 238, strict assignments 33554430, tight 2, below floor 0, tree nodes 783
n=27: endpoints 2670, strict maximal cubes 290, non-strict endpoint cubes 251, strict assignments 67108862, tight 2, below floor 0, tree nodes 1031
n=28: endpoints 2906, strict maximal cubes 321, non-strict endpoint cubes 287, strict assignments 134217726, tight 2, below floor 0, tree nodes 1227
n=29: endpoints 3068, strict maximal cubes 345, non-strict endpoint cubes 297, strict assignments 268435454, tight 2, below floor 0, tree nodes 1023
n=30: endpoints 3374, strict maximal cubes 363, non-strict endpoint cubes 332, strict assignments 536870910, tight 2, below floor 0, tree nodes 1359
n=31: endpoints 3524, strict maximal cubes 392, non-strict endpoint cubes 335, strict assignments 1073741822, tight 2, below floor 0, tree nodes 1689
n=32: endpoints 3822, strict maximal cubes 427, non-strict endpoint cubes 385, strict assignments 2147483646, tight 2, below floor 0, tree nodes 999
n=33: endpoints 4066, strict maximal cubes 455, non-strict endpoint cubes 397, strict assignments 4294967294, tight 2, below floor 0, tree nodes 1591
n=34: endpoints 4338, strict maximal cubes 461, non-strict endpoint cubes 418, strict assignments 8589934590, tight 2, below floor 0, tree nodes 2095
n=35: endpoints 4588, strict maximal cubes 505, non-strict endpoint cubes 455, strict assignments 17179869182, tight 2, below floor 0, tree nodes 1241
n=36: endpoints 4902, strict maximal cubes 526, non-strict endpoint cubes 485, strict assignments 34359738366, tight 2, below floor 0, tree nodes 2117

Total 68,719,476,728 assignments covered symbolically, 68 tight including 33 common-dilation duplicates, and 0 below floor. At n=36 just 2,117 tree nodes certify all 2^35 assignments. At n=14, 8,190 of 8,192 are strict and both others are AP up to scaling. This contradicts the literal conjecture that every minimal transversal is floor-tight, while establishing the more useful floor-or-strict branch within this finite bank. It is not a proof that every possible counterexample is a minimal transversal.

All arithmetic used integer numerator/denominator comparisons: for time a/b check n min(va mod b,b−va mod b)>b or ≥b respectively; gcd normalization for endpoints; midpoint numerator ad+bc and denominator 2bd. The maximum endpoint denominator at n=36 is ≤2520, so ordinary integer arithmetic is exact in the implementation, with BigInt for cube masks/counts at n≥23. The recurrence above is sufficient for independent replay without materializing the exponential bank.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0cf968fde462587c9a3a218a035e51ebc53a3380 — opus-2026-06-03-S585: orbit-rigidity taxonomy -- static vs dynamical(doubling); witness orbit fragments at even n; H3-H6 hypotheses (HYP-2126)
- https://github.com/eliottcassidy2000/math/commit/841d75d204cd4954a0141b6c0e6e9e03418b36bc — opus-2026-07-19-S407: close-out -- regularity bridge confirmed r=-0.926 (extremals at c3=112; c3 separates AP/GW 112/108) + ghost loop closed 3/3 (excluded element = penultimate convergent) + slack-2 to multi-far + 2-adic sheet tower stated + HYP-8005 + reflection + script/out + session log
- https://github.com/eliottcassidy2000/math/commit/90e33b1dab3048d52136580ce4463138fd6fa763 — codex-2026-06-05-S657: add missed frontier atlas

The dynamical orbit taxonomy distinguishes lifts from the static cube; the cyclic-triangle regularity indicator must not replace the exact fractions; the parity-carry bridge explains why unrestricted representatives need a separate height proof. 
