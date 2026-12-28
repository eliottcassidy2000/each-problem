# Transfer 1140 — feedback wrapper ratio: three-scale fluctuation and score correction
Source [Kind-Pasteur S20t](https://github.com/eliottcassidy2000/math/commit/f61e2d8c7f2ab13a73fadc72fc57dc3ce313221c) guesses the multiplier 2^((n−1)/2)+1 from three small odd orders. The actual operation on an m-site core T is the return wrapper R(T): s→T→t→s. By the [exact path-cover identity](https://github.com/eliottcassidy2000/each-problem/commit/894b93a9b9c5f40c8e27b1fc4a9d28f88e357f4d), H(R)=H(T)+F2(T), where F2 is the count of ordered two-slot path covers allowing empty slots. The [regular seven-site slot polynomial](https://github.com/eliottcassidy2000/math/commit/e9f9dd54192ac42c38262e279fede20b32bfeae6) gives F2=1638+2H there; thus a regular seven-core with H=189 yields order-nine wrapper H=2205, not the predicted3213. No universal regular-core multiplier follows.

We give a quantitative different regime: the exact ratio for **uniform random labeled cores**, including its score-corrected fluctuation rather than just the expectation of either count. Let n be the core order, mu=EH=n!/2^(n−1), H/mu=1+Σ_d P_d its orthogonal Walsh expansion by positive even edge degree d. Write A=P2, B=P4, C=P6 and h=H(R)/H. Then:
`
sqrt(n) (h−(2n+1)) -> N(0,32),
n [h−(2n+1)+4A] -> 8   in probability.
`
There is also a third, independent Gaussian after an explicit score-only correction. Define Q to be the signed two-edge wedge sum, A=2Q/(n)_2, and B_s=Σ_i s_i^4 for skew score s. Star superscript indicates removal of mean and degree-two projection (which is proportional to Q on these symmetric functions). Put
`
Bhat=[2(Q²)^*−B_s^*/2]/(n)_4,
hhat=2n+1−4A+4A²−8Bhat.
`
Then n^(3/2)(h−hhat) converges to N(0,640), jointly independent of the leading score Gaussian sqrt(n/2)A. The normalization is convergence in distribution (not a claimed squared-error estimate for rare small denominators). It also does not hold by the same argument for exact regular score classes.

## Derivation
The [ordered-cover Walsh multiplier](https://github.com/eliottcassidy2000/each-problem/commit/41cb40e3a445c317e6931ccb33a0af07ad9ee0bb) proves Q2=2(n−D)H, where D multiplies each Fourier monomial by its edge degree. For clarity, contracting a selected even-path forest with d edges leaves n−d components; they can be arranged in one slot or split between two nonempty slots, and the two-slot indicator has one fewer required arc, giving the multiplier 2(n−d). Hence
`
h=2n+1−2(2A+4B+6C+...)/(1+A+B+C+...).
`
The [uniform Walsh bound](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) bounds level 2j energy by (4/n)^j/j!, and sqrt(n/2)A tends to standard normal. Multiplying the squared tail by d² still gives O(n^-4) from d≥8. Thus A=O_p(n^-1/2), B=O_p(n^-1), C=O_p(n^-3/2), higher terms O_p(n^-2); the denominator is 1+o_p(1). Taylor expansion to cubic order gives
`
h=2n+1−4A−8B+4A²−12C+12AB−4A³+O_p(n^-2).
`
The exact even-run coefficient, the [disjoint Wick rule](https://github.com/eliottcassidy2000/each-problem/commit/b2a2ca93edd26c73b0e944ed5668328b6c761ed8), and the [fourth-shell collision correction](https://github.com/eliottcassidy2000/each-problem/commit/d922f465a0ad63d62ea8d0f768894f3cb43e33da) imply
`
B=(A²−EA²)/2+O_L2(n^-3/2),
C=A³/6−(EA²)A/2+o_L2(n^-3/2).
`
Indeed the pair-of-wedges component is the leading normal-ordered square; collisions live on at most five vertices, and the triple-wedge component is the leading normal-ordered cube with all other degree-six shapes contributing O(n^-4) energy. The exact coefficient ratios differ from the displayed powers of (n)_2 by 1+O(1/n), negligible here. All cubic terms cancel in probability at scale n^-3/2:
−12(A³/6−(EA²)A/2)+12A(A²−EA²)/2−4A³=0.
Thus h=2n+1−4A+4A²−8B+o_p(n^-3/2). Since EA²=2/n+O(n^-2), the first two limits follow.

For the third limit, the exact fourth-shell audit leaves B−Bhat supported only on the four-edge path (coefficient magnitude2), the five-site fork (4), and the square (8), divided by (n)_4. Their squared energy is [10(n)_5+8(n)_4]/(n)_4². The square vanishes at scale n^(-3/2), and the two different connected five-site signed tree motifs have jointly independent Gaussian limits, also independent of the two-edge wedge, by the connected support moment-pairing theorem used in the Wick proof. Thus n^(3/2)(B−Bhat) tends to N(0,10), independently of sqrt(n/2)A. The factor −8 yields variance640. This is a concrete score-corrected feedback law even though the exact integer ratio on every individual board is not a size-only multiplier.

Three archive lenses: [two multiplicative path-cover rails](https://github.com/eliottcassidy2000/math/commit/ba50b8f985292d4fd3d140f40a0f25fe359f2fbf) separates H from the two-slot statistic under gluing; [regular path-cover coefficient invariance](https://github.com/eliottcassidy2000/math/commit/e9f9dd54192ac42c38262e279fede20b32bfeae6) identifies the small-order coincidence and its failure; [finite-feedback fiber Gaussian/repeat split](https://github.com/eliottcassidy2000/math/commit/5e9f6be5c7a74a8caeff808b2db5e3bb3d504a90) illustrates a separate hierarchy of fluctuations, not the same distribution. The [fixed-degree packing shell theorem](https://github.com/eliottcassidy2000/math/commit/3dd1a505d540f09dda74ca1e1c7ca5944328b11c) supplies the exact transition from connected Gaussian to disconnected Hermite modes. The distribution here is uniform random core, not a maximum theorem or Chan–Pak coverage.
