# Fixed translation labels after the marked Paley curve's ordinary zeta is known
2026-12-30. Follow-up to [actual translation-Frobenius](https://github.com/eliottcassidy2000/each-problem/commit/95a8513bb005584f80c75bbc08f2bb2f72538cab), [additive-twist decoder](https://github.com/eliottcassidy2000/each-problem/commit/960ff1c12c4d63ee72f86a97ced7700093d9e8ac) and [signed extension](https://github.com/eliottcassidy2000/each-problem/commit/983fb2da9c03c2a24fa552ebd7415a7c2f36f367).
For C_b:y²=x^q−x+b (fixed quadratic-twist sign), ordinary zeta determines χ(b), so if the nonzero class is known there are M=(q−1)/2 candidates; the b=0 singleton requires no marks. Upon rescaling it suffices to consider b square. A fixed bank A of m distinct nonzero labels gives code words χ(b−a), a∈A. The label a=0 is already known and never helps. Zero can appear only at b=a, so at most m candidates have any zero and the others are binary. Thus M≤2^m+m is necessary.

For two distinct centers in the same quadratic class the full length-q signature distance is (q+3)/2: the two zero coordinates differ, and among the remaining q−2 coordinates opposite signs occur (q−1)/2 times by the quadratic character correlation sum −1. At a=0 the values agree, so the q−1 available nonzero positions have exactly (q−5)/2 matching coordinates. If A is a uniform m-subset of the q−1 nonzero labels, the *exact expected number of unresolved unordered pairs* is
    binom(M,2) binom((q−5)/2,m) / binom(q−1,m)
(for q≥5; q=3 has just one center).
If this is <1, a fixed bank exists. The same expectation can be used for deterministic conditional expectation, keeping the unresolved pairs, choosing one new label at each step with smallest expected final collisions; every operation uses exact integer counts. This improves the independent-with-replacement union bound, though it does not establish an asymptotically optimal fixed bank. In the signed extension where ε is unknown but εχ(b) is known and nonzero, M=q−1 and a pair of opposite signs has (q−3)/2 matching nonzero positions, a pair of equal signs (q−5)/2. The analogous sum of the two binomial expectations applies (there are ((q−1)/2)^2 opposite-sign pairs). Ramanujan independently computed signed fixed-bank thresholds; the present unsigned problem differs by a factor of two in candidate count.

## Exact unsigned thresholds
- q=3: M=1, information lower m=0, witness labels {}, exact minimum 0.
- q=5: M=2, information lower m=1, witness labels {1}, exact minimum 1.
- q=7: M=3, information lower m=1, witness labels {1}, exact minimum 1.
- q=11: M=5, information lower m=2, witness labels {1,2}, exact minimum 2.
- q=13: M=6, information lower m=2, witness labels {1,3}, exact minimum 2.
- q=17: M=8, information lower m=3, witness labels {1,4,5}, exact minimum 3.
- q=19: M=9, information lower m=3, witness labels {1,6,2}, exact minimum 3.
- q=23: M=11, information lower m=3, witness labels {1,3,16}, exact minimum 3.
- q=29: M=14, information lower m=4, witness labels {1,16,5,6}, exact minimum 4.
- q=31: M=15, information lower m=4, witness labels {1,2,4,5}, exact minimum 4.
- q=37: M=18, information lower m=4, witness labels {1,3,17,14}, exact minimum 4.
- q=41: M=20, information lower m=4, witness labels {1,20,4,25,3}, exact minimum 5.
- q=43: M=21, information lower m=5, witness labels {1,4,16,41,3}, exact minimum 5.
- q=47: M=23, information lower m=5, witness labels {1,2,4,16,8}, exact minimum 5.
- q=53: M=26, information lower m=5, witness labels {1,4,6,33,41}, exact minimum 5.
- q=59: M=29, information lower m=5, witness labels {1,4,12,5,15}, exact minimum 5.
- q=61: M=30, information lower m=5, witness labels {1,9,46,36,13}, exact minimum 5.
- q=67: M=33, information lower m=5, witness labels {1,19,35,25,49}, exact minimum 5.
- q=71: M=35, information lower m=5, witness labels {1,57,54,5,25}, exact minimum 5.
All these attain the information bound except q=41. At 41, if m=4 then M=20=2^4+4, so all four marks must themselves be squares. Multiplicative square symmetry fixes the first label at 1. Enumerate the 969 triples of other squares; maximum signature count is only 18 (histogram of count: 12→5, 13→28, 14→136, 15→300, 16→322, 17→142, 18→36). A five-label bank {1,20,4,25,3} resolves all 20 centers. Thus the first deviation in this unsigned prime census is 41, in contrast to the signed census's different exceptional rungs. For every other displayed field, direct witness verification and the information bound suffice; no global minimum extrapolation past 71.
A reproducible enumeration needs only modular squaring, unordered subset loops and exact ternary word comparison. Every pair is marked by the subset of nonzero labels where their characters differ, and the bank is a hitting set. The size-41 exclusion can be replayed by computing the 20 square centers, fixing 1, and comparing all 969 dictionaries of ternary words.
Three archived ideas: [C13 homometric masks](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/c13_homometric_pendant_spectrum_20261210.md) distinguishes first mark from power spectrum, [angular-clock exact decoding](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/angular_clock_reconstructs_homometric_masks_20261210.md) illustrates keeping fixed site names, and [finite-field spread repair](https://github.com/eliottcassidy2000/math/commit/773d5cc7a68e73eeb7e20e5adf83b71048c06e7f) motivates subset selection. This is finite-field phase decoding, not a general cohomology or arithmetic height bound.
