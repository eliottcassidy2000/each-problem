# Transfer 2272: sharp pair-noise obstruction and exact residue sign stabilization

Source [codex June19 S15, HYP-2618/2619](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54336-L54344), two actual companion scripts [OCF noise](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/ocf_noise_condorcet_lrc_sequence_bridge_codex_s15.py) and [alternating cusp](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_alternating_cusp_sequences_codex_s15.py). We sharpen both distinct numerical observers: the missing odd-cycle packing noise read, and the finite residue signs that precede physical reciprocal weighting.

## 1. Exact full packing-polynomial collision for two-copy noise

Let T be a tournament on n≤8 vertices. Its odd cycles (directed cyclic lists modulo rotation) are vertices of the conflict graph Ω, with adjacency for intersecting cycle supports. Let D be the complementary compatibility graph; adjacency means disjoint support. Let m=#cycles, d=#edges of D and W=Σ_{v∈D} binom(deg_D(v),2). Every independent packet of Ω has size at most two, since three disjoint odd cycles require at least nine tournament vertices. Thus the full independence polynomial is 1+m x+d x², and H(T)=1+2m+4d at activity two.

For equal-marginal Bernoulli(p) correlated states, with noise correlation ρ∈[0,1], let P_ab be the single-coordinate two-copy probabilities. The biased stability of the independence event is the sum over ordered independent packets I,J of P11^|I∩J| P10^|I\J| P01^|J\I| P00^(m−|I∪J|).

For packet sizes≤2 every overlap bin is determined by (m,d) except ordered distinct two-packet pairs sharing one element; their count is exactly 2W. The disjoint ordered two-packet count is d(d−1)−2W. The equal pair count d and singleton/edge overlap counts are fixed already. Hence if two such tournaments match full polynomial, the precise difference is

ΔStab(ρ)=2ΔW P10 P01 P00^(m−4) (P11 P00−P10 P01)
=2ΔW ρ p³(1−p)³(1−ρ)² ((1−p)²+ρp(1−p))^(m−4).

Indeed P11P00−P10P01=P11−p²=ρp(1−p). The formula applies to a W-distinct pair, necessarily m≥4. Consequently W is the exact remaining invariant of the entire nontrivial noise-stability polynomial within this size regime once m,d are fixed. The two-copy difference has fixed sign on 0<ρ<1 and vanishes at both endpoints. Its first derivative at ρ=1 is zero and its second derivative there is 4ΔW p³(1−p)^(m−1), so the first derivative alone also misses W.

For n≤6 the graph D is a matching: two disjoint odd cycles must be complementary 3-cycles, and a fixed triple has at most one directed cycle. Thus W=0 and no pair with equal full packing polynomial can be separated by this noise observer at these orders. The FIRST possible order is seven.

In lexicographic bit convention (bit position for i<j in lex order, bit1 means i→j), order-seven masks 163 and 281 give m=10,d=2,H=29. Their compatibility graphs have W=1 and W=0 respectively: in the former a two-edge path, in the latter two disjoint edges, besides isolated cycle labels. Both source and independent direct replay find these as the first increasing-mask collision (scan through mask281).

**Stronger collision:** masks 305 and 562 are both strong order-seven tournaments; both have the same score multiset (1,2,3,3,3,4,5), typed cycle counts (9,15,4) of lengths 3,5,7, and four disjoint triangle pairs. Thus both have exactly the same entire typed odd-cycle packing polynomial, since no other two-cycle type fits order seven. Both H=73 by exact Hamilton-path DP. But W=2 and W=3. Their nine triangle compatibilities have degree sequences respectively (0,1,1,1,1,0,0,2,2) and (0,0,0,2,0,2,2,1,1) in lex vertex-set order. This keeps the full typed independence polynomial (not just H), scores and strong connectivity, yet separates noise at every 0<ρ<1 for any 0<p<1. At p=2/3 the difference (562 minus 305) is
16ρ(1−ρ)²((1+2ρ)/9)^24/729.
A literal enumeration of 1,294 possible oriented cycles (root=min of support; permute the remainder) computes these counts. The stronger match is the first increasing-mask collision enforcing the full length counts and disjoint-pair count, after 563 masks. Independent direct start-vertex DP confirms H for both and all typed counts.

The same distinction propagates at all larger orders by an ordinal sum with a fixed additional tournament: odd-cycle packets split over SCC-separated blocks, their independence polynomials multiply, and the independent-copy noise law factors, so the nonzero difference gets a strictly positive factor. This does NOT assert the padded boards remain strong.

## 2. Exact net of all conjugation-paired residue signs

Continue [transfer 2270](https://github.com/eliottcassidy2000/each-problem/commit/894d47a551f60ed3d8439a9749221859b7591f2d) and [2271](https://github.com/eliottcassidy2000/each-problem/commit/f28d01d5cfee1140ab8e3a75453c9e9018528a21). In the source q=7, support s=6, h=d−6. The total over all r∈{1,...,6}^6 is the all-zero speed-residue coimage, so the exact value (not a numerically zero sum) is

Σ_r C_(h+6,6)(r) = 7^6/(2π)^6 · 7^(−h) Δ^5 x^h |_(x=1),

where Δ is the unit forward finite difference. Proof: in the all-zero linear character projector only T containing sector 6 contributes, with multiplicity binom(5,|T|−1), and the sign in (2πi)^−6 supplies minus. This is exactly zero for h=0,...,4 and strictly positive for h≥5 (the fifth difference counts words visiting each of five named labels, with one additional allowed label). It proves the archive's small net cancellation, not any angular hyperplane tail.

Conjugation pairs r,−r, so their real signed sum has the sign of Re C. For the leading singleton term at large h, let L=Σ_i r_i. Up to a positive common factor its sign is
sign[−cos(πL/7)·(6 if L=0 mod7, else −1)].
This follows from ∏(1−ζ^r)=−2^6 exp(−πi L/7)∏sin(πr_i/7) and the sum over the six singleton labels. The leading term does not vanish: the minimum of |cos(πL/7)| is sin(π/14)=(2−x²)/2>1/5 with x=2cos(2π/7)<5/4. All higher-cardinality T terms after dividing by (6/7)^h and the nonzero step-product magnitude are bounded by
Σ_(t=2)^6 binom(6,t) min(t,7−t)^6 ((7−t)/6)^h.
This is strictly less than 1/5 at h=47, as witnessed by the exact comparison
3412049066364046785080256292771857590 < 3742042951225759540014535187298779136,
obtained after multiplying the numerator by five. Each ratio decreases thereafter.

For the finite h=0..46, enumerate 462 sorted multisets of residues, with multinomial multiplicities; evaluate the real part in Z[x] using the isolating interval from transfer 2270 and exact sign comparisons. None of the conjugate-paired coefficients is zero in ANY dimension. All leading signs are already attained at h=21: precisely 315 paired signs still differ at h20, while none differs for h21..46. An independent cyclic-convolution replay confirms all 48 finite sign inventories, the last mismatch and the exact asymptotic cyclotomic ratio. Coupled with the tail bound this gives the final sign inventory for ALL h≥21: 10,405 positive conjugate pairs and 12,923 negative.

Initial exact sign counts (ratio shown in decimal only):
| h | positive pairs | negative pairs | zero pairs | abs/net |
|---:|---:|---:|---:|---:|
| 0 | 12088 | 11240 | 0 | ∞ |
| 1 | 12088 | 11240 | 0 | ∞ |
| 2 | 12088 | 11240 | 0 | ∞ |
| 3 | 11458 | 11870 | 0 | ∞ |
| 4 | 11683 | 11645 | 0 | ∞ |
| 5 | 10493 | 12835 | 0 | 727.04171839 |
| 6 | 10103 | 13225 | 0 | 174.77455304 |
| 7 | 10085 | 13243 | 0 | 71.48184751 |
| 8 | 10565 | 12763 | 0 | 38.02709608 |
| 9 | 10565 | 12763 | 0 | 24.05297683 |
| 10 | 10805 | 12523 | 0 | 16.86508762 |
| 11 | 10825 | 12503 | 0 | 12.91160314 |

The limiting absolute-paired/net ratio is *not* zero or infinity:
lim = (310590+487256x+201404x²)/235298 ≈5.23320674814.
Indeed use the leading singleton product above, expand the six step factors in Z[ζ], take twice real part, multiply by the exact leading sign and multinomial weight, then sum the 462 multisets. The resulting absolute polynomial has coefficients (310590,487256,201404), while the signed polynomial is constant 235298=2·7^6. The actual C terms all share the geometrical factor (6/7)^h asymptotically, yielding the quotient. This is the limiting finite residue-sign ratio before imposing the actual integer hyperplane and reciprocal weights. It does not imply an alternating bound for those physical shells; the exact sign reversals in transfer 2269 are a concrete warning.

Archive lenses: [signed-support exact compiler](https://github.com/eliottcassidy2000/each-problem/commit/ac30014edcfb536c81f4f2619f736f591ecd9889), [finite coimage projector](https://github.com/eliottcassidy2000/each-problem/commit/f28d01d5cfee1140ab8e3a75453c9e9018528a21), [all-dimension residue norm](https://github.com/eliottcassidy2000/each-problem/commit/894d47a551f60ed3d8439a9749221859b7591f2d). Two different diagnostics: the actual packet overlap W and the actual residue sign, neither recoverable from the scalar count alone. No general Hamilton-count existence, signed reciprocal-tail or LRC theorem follows.
