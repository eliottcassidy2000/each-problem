# Transfer 1346 — exact all-shell physical edit orbit polynomial

Source: https://github.com/eliottcassidy2000/math/commit/f939bc2bc5cec26b2f15f37cf0717ab709d95824 (S258). This extends the single-flip correction to arbitrary simultaneous named flip masks, without conflating physical orbits with simple adjacency.

Let g act on unordered pairs, with orbit lengths l and sign epsilon + or - according as traversing the orbit returns the ordered pair unchanged or exchanged. Write q=#pair orbits. D_r counts relabeling orbits of (T,F), F a set of r arcs to flip (identified by unordered pairs). The involution (T,F)->(T^F,F) reverses the edit. R_r counts its fixed orbits. Then U_r=(D_r+R_r)/2 counts unoriented physical edit orbits, including loops and multiplicities.

Exact polynomials (average over g in S_n):
D(z) = avg_g 2^q 1[all signs positive] product_orbits (1+z^l).
R(z) = avg_g 2^q product_orbits h(l,epsilon), where h(l,+)=1+z^l if l even and 1 if l odd; h(l,-)=z^l if l odd and 0 if l even.

Proof: on an invariant F each pair orbit is either entirely present or absent. In the twisted fixed-point equation gT=T^F, traversing length l gives epsilon times (-1)^(l*1[F])=+1. Every consistent orbit contributes two choices for orientations. For untwisted fixed points all signs must be positive, and F arbitrary invariant. The fixed-orbit count R is the average number of fixed labeled points of the composed commuting action, by Burnside on the group enlarged by the edit involution. Thus the formula is exact. For cycle type lambda, each l-cycle has floor(l/2) internal pair orbits: the nonantipodal lengths l with positive sign; for even l the antipodal orbit length l/2 has negative sign. Between distinct vertex cycles a,b there are gcd(a,b) positive orbits of length lcm(a,b). Weight a cycle type by 1/z_lambda. This yields a partition-index algorithm with integer polynomial output. D_r=D_(M-r) by mask complementation; R not generally symmetric. R_1 is the earlier twin count, but R_2 detects different pair-orbit mechanisms; e.g. at n=7 D_2=87808, R_2=176 and U_2=43992. Negative even lengths exclude any type containing a cycle divisible by four from R at *all* edit radii.

Exact permutation replay through n=7 (arrays in ascending r, no timing claim):
```json
[
 {
  "n": 3,
  "D": [
   "2",
   "4",
   "4",
   "2"
  ],
  "R": [
   "2",
   "2",
   "0",
   "2"
  ]
 },
 {
  "n": 4,
  "D": [
   "4",
   "16",
   "40",
   "56",
   "40",
   "16",
   "4"
  ],
  "R": [
   "4",
   "4",
   "2",
   "8",
   "4",
   "4",
   "2"
  ]
 },
 {
  "n": 5,
  "D": [
   "12",
   "88",
   "384",
   "1032",
   "1800",
   "2152",
   "1800",
   "1032",
   "384",
   "88",
   "12"
  ],
  "R": [
   "12",
   "12",
   "8",
   "32",
   "32",
   "32",
   "48",
   "12",
   "32",
   "0",
   "8"
  ]
 },
 {
  "n": 6,
  "D": [
   "56",
   "704",
   "4800",
   "20752",
   "62208",
   "136760",
   "227872",
   "292992",
   "292992",
   "227872",
   "136760",
   "62208",
   "20752",
   "4800",
   "704",
   "56"
  ],
  "R": [
   "56",
   "48",
   "32",
   "188",
   "192",
   "320",
   "480",
   "336",
   "640",
   "264",
   "480",
   "160",
   "192",
   "64",
   "32",
   "12"
  ]
 },
 {
  "n": 7,
  "D": [
   "456",
   "8912",
   "87808",
   "554176",
   "2491648",
   "8469568",
   "22582656",
   "48388136",
   "84677632",
   "122311104",
   "146771680",
   "146771680",
   "122311104",
   "84677632",
   "48388136",
   "22582656",
   "8469568",
   "2491648",
   "554176",
   "87808",
   "8912",
   "456"
  ],
  "R": [
   "456",
   "296",
   "176",
   "1496",
   "1376",
   "3520",
   "4784",
   "5824",
   "9568",
   "8584",
   "11968",
   "11048",
   "9568",
   "10752",
   "4784",
   "7176",
   "1376",
   "3072",
   "176",
   "768",
   "0",
   "88"
  ]
 }
]
```
Reproduction: iterate permutations, and each unseen unordered pair; iterate its ordered image until its unordered pair returns. Record length and sign. Multiply the displayed factors in Z[z], sum with 2^q weights and divide by n!. The same computation can instead group by partitions as described above.

Archive cross-links:
- https://github.com/eliottcassidy2000/math/commit/35e2d57cb1b168c0ada1aba8d22daf0610403653 — opus-2026-07-17-S345: close-out -- muNum_folded draft (structural steps done, landing plan) + HYP-7290 + session log
- https://github.com/eliottcassidy2000/math/commit/7b79ab1c5848fad9d3bba9c6572318fa19d6360d — kind-pasteur-2026-03-25-S29: UNIFIED HTML PAPER — all results in one document
- https://github.com/eliottcassidy2000/math/commit/174b2890fecddbfb6eec50807c719a789ba13a6f — kind-pasteur-2026-03-23-S20di: SL RESOLUTION — SL_mine=T-2E, SL_opus=(n-2)!+SL_mine/2, (n-2)! counts inner-vertex rearrangement orbits
The single-flip loop normalization in the last link is recovered as r=1; the folding and Walsh factorization suggest retaining the full physical mask rather than a scalar average. In the peer's exact labeled triangle-interchange distance result (https://github.com/eliottcassidy2000/each-problem/commit/a2d1c6a526bd7c4c721d0bf303470c9fae565b9a), legal score-preserving paths add a separate constraint: this orbit polynomial does not count those paths or their distances.
