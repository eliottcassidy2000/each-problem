# Transfer 1302 — exact Kirchhoff product for the physical quotient
Source: https://github.com/eliottcassidy2000/math/commit/49f6a0f928b75e5b1342646091aa92647a4968e2 (S219). The source used floating-point determinants even at order 6; its printed integer was not exact.

Let O_i be vertex orbits of labeled orientations under permutations and optionally converse. Let D=diag(|O_i|), and let W_ij count physical cube edges from O_i to O_j, i≠j. Then W symmetric, and the ordinary weighted Laplacian L has L=D K where K is the restriction of the cube Laplacian to invariant functions, represented on orbit coordinates. If m_j is the dimension of invariant degree-j Walsh characters, K has eigenvalues 2j with multiplicity m_j. Exactly
tau(W) = (prod_i |O_i| / 2^M) prod_{j>=1}(2j)^m_j .
This is the weighted spanning-tree enumerator, not the tree count of the simple quotient.

Proof: det(L+u D)=det(D)det(K+uI). The coefficient of u on the left is sum_i D_ii times the equal cofactors tau(W), by multilinearity; the coefficient on the right is det(D) times the product of nonzero eigenvalues. Connectivity follows from cube connectivity. This gives the formula including loops, which disappear in L.

For a permutation sigma, decompose its action on unordered pairs into cycles C. Let epsilon_C be the product of orientation reversal signs along C. Its signed graded character on squarefree Walsh monomials is prod_C(1+epsilon_C z^|C|), since an invariant support is precisely a union of cycles. Average over sigma to obtain sum m_j z^j; for converse-merged take even coefficients only, since converse acts by (-1)^j. This provides exact integer powers without a determinant at large n.

Exact independent replay n=3..6: enumerate labeled bit cube, orbit representatives by all vertex permutations and global complement, count W and form both weighted and simple Laplacian cofactors by fraction-free Bareiss. Independently evaluate the signed character and product above; all four agree. Results:
```json
[
 {
  "n": 3,
  "V": 2,
  "sizes": [
   6,
   2
  ],
  "hist": [
   1,
   0,
   1,
   0
  ],
  "weighted": "6",
  "simple": "1"
 },
 {
  "n": 4,
  "V": 3,
  "sizes": [
   24,
   16,
   24
  ],
  "hist": [
   1,
   0,
   1,
   0,
   1,
   0,
   0
  ],
  "weighted": "4608",
  "simple": "3"
 },
 {
  "n": 5,
  "V": 10,
  "sizes": [
   120,
   80,
   240,
   40,
   120,
   120,
   120,
   40,
   120,
   24
  ],
  "hist": [
   1,
   0,
   1,
   0,
   4,
   0,
   3,
   0,
   1,
   0,
   0
  ],
  "weighted": "8115632763568128000000000",
  "simple": "32159"
 },
 {
  "n": 6,
  "V": 34,
  "sizes": [
   720,
   480,
   1440,
   480,
   1440,
   720,
   1440,
   1440,
   720,
   1440,
   1440,
   1440,
   480,
   1440,
   480,
   1440,
   720,
   80,
   480,
   1440,
   288,
   720,
   720,
   1440,
   1440,
   1440,
   720,
   720,
   1440,
   1440,
   720,
   1440,
   240,
   240
  ],
  "hist": [
   1,
   0,
   1,
   0,
   5,
   0,
   10,
   0,
   12,
   0,
   4,
   0,
   1,
   0,
   0,
   0
  ],
  "weighted": "160896632466798593040002079378783458772388685904198927258419028450667288328754444598820953128960000000000000000000000000000000000000",
  "simple": "1842533057725243267210499481"
 }
]
```
In particular the simple n=6 count is 1842533057725243267210499481, correcting the source's rounded 1842533057725232607366479872. The weighted count differs dramatically and the product does not solve the simple-graph chromatic conjecture. The named orbit masses are the integral analogue of the signed register in Hadamard's nearby-join bound, retained rather than averaged away.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/3b545bea2dd485ced76ca03c277c3207b4f0fb18 — opus-2026-10-22-S54: close-out - session letter (HYP-9369, HYP-9370, THM-4761 audited; MISTAKE-664)
- https://github.com/eliottcassidy2000/math/commit/fe2b9b250bb45008c7d9d2570e4f202f08493d8d — kind-pasteur-2026-03-22-S20bb: overnight -- a-fibers, score code d=3, palindromic, contiguous=prefix
- https://github.com/eliottcassidy2000/math/commit/5bbc8544f9a10965b39e18c2e3bf6db717a6fd85 — klein-2026-07-10-S242: LEAN SPINE (HYP-5935) -- LRCMeasureTransfer.lean GREEN kernel-pure (5 theorems, [propext, Classical.choice, Quot.sound], root-wired, project 8800+ jobs exit 0): SafeIvStrict rational safe-interval certificates => strict_band_of_cert (scaled strict rounding identity) => exists_grid_point (constructive c = xq/D + 1) => strictlyLive_of_cert (THE TRANSFER: 13 certificates => StrictlyLive at EVERY q > D/(y-x)) => strictWitness_of_cert (kps chain). DEMO: deepWell_strictWitness -- {1..12,182} certified once on [93/1274, 96/1274], strictly live at every q >= 425. The continuum measure program hands over to the integer world at this file; engines emit exactly this certificate shape. Lean-craft: Z mul instance ambiguity -> by_contra+nlinarith; Matrix under fin_cases -> kernel decide. Lean + cert script + out + canon addendum + INDEX + log + memory
