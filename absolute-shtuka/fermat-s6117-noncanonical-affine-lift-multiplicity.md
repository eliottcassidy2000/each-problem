# S6117 — A quantitative nonuniqueness theorem for finite-field/absolute lifts

Source: [affine point-count lift of backward-key strip](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_rh_absolute_geometry_20261124/STRIP-F1.md). For one positive gap of g spacers the source has 1+q^g with H=1+2^g. It explicitly permits splitting any affine cell A^j into two copies of A^(j−1) preserving the binary point set by coordinate labeling. The new result measures how much ambiguity survives *any fixed finite bank* of further point-count observations. PROVED for these affine-stratified lifts of one physical strip, not a reconstruction of absolute shtukas or a claim about canonical schemes.

## Exact space of refinements

The distinguished empty-cell point remains pinned. The possible count polynomials from splitting the original g-dimensional cell are exactly
F(q)=1+Σ_{j=0}^g c_j q^j, c_j≥0 integral, Σ c_j 2^j=2^g.
Necessity follows from invariance at 2. Conversely process descending dimensions: start with one cell of dimension g. Keep c_g, split the rest; at each lower level available cells are 2 times the previous split count. The prescribed weighted total guarantees c_j never exceeds the availability, since the remaining lower-dimensional weighted count is nonnegative. At dimension zero equality gives precisely the remaining cells. Hence every binary partition of 2^g is physically implemented by this refinement procedure, with the same original binary point set under an explicit bijection.

Different coefficient vectors have different absolute zetas ∏(s−j)^(-c_j) times the distinguished s^(-1), even when their total number of cells matches.

## Finite bank obstruction, with explicit pair

Let Q be any fixed finite set of field sizes, containing 2. Form P(x)=∏_{q∈Q}(x−q) and split its integer coefficients into positive and negative parts P_+,P_- (so P=P_+−P_-). Because 2∈Q,
M=P_+(2)=P_-(2)>0.
Take any g with 2^g≥M and add the same 2^g−M point cells to both models, in addition to the pinned distinguished point. The refinements
F_±(x)=1+(2^g−M)+P_±(x)
agree at **every** field size in the bank (including the original binary height), but F_+(1)−F_-(1)=P(1)≠0. Thus no fixed finite bank determines even the absolute Euler count uniformly in g. If F(1) is also a prescribed observation, multiply P by (x−1): the same construction now has equal absolute cell counts but different absolute zeta factors.

Example Q={2,3,5,7}:
P=x^4−17x³+101x²−247x+210.
M=630, g=10 suffices; add 394 filler points to each. The two count polynomials have F(2)=1025; they agree at 3,5,7 and have respective absolute counts 707 and 659. Both are actual split lifts of one fixed tournament strip with 10 spacers. This is not an isomorphism of the resulting Z-schemes, nor a compatible comparison between their nonbinary point sets; it is equality of observed cardinalities.

## Quantitative ambiguity after all named finite observations

Let B_g count binary partitions of 2^g. Then
log₂ B_g = g²/2 + O(g log(2g)).
Upper bound: at each j≥1 c_j≤2^(g−j), so B_g ≤∏_{j=1}^g(1+2^(g−j)); c0 is determined. For lower bound choose every c_j independently between zero and floor(2^(g−j)/(g+1)), j=1,...,g. Their weighted sum is ≤g2^g/(g+1), leaving a nonnegative integral c0. Multiplying the choice counts and retaining j≤g−ceil(log₂(g+1)) gives log₂ ≥g²/2−O(g log(2g)). Both are direct integer counts.

For each fixed integer q≥2, the split operation never increases F(q), so 1≤F(q)≤1+q^g. Also 1≤F(1)≤1+2^g. Therefore a fixed observation bank Q, even augmented by F(1), has only 2^O_Q(g) distinct output vectors. Pigeonhole gives a **single fiber** containing at least 2^(g²/2−O_Q(g log(2g))) distinct refined count polynomials and hence distinct absolute zetas, all for the same binary point set of this one tournament. No independence or random-point argument is involved.

Contrast: if all finite-field extensions of even one fixed field q0≥2 agree, then polynomial difference has infinitely many roots q0^r, so the polynomial is equal. Also a single sufficiently large field size q>2^g+1 recovers coefficients by ordinary radix q, since each coefficient is ≤2^g+1. The impossibility is uniform in g for a fixed bank, not for a height-adaptive probe or a full prescribed Frobenius structure.

## Controls and connections
Binary partition DP (powers-of-two unbounded knapsack) gave B_g for g=1..12: 2,4,10,36,202,1828,27338,692004,30251722,2320518948,316359580362,77477180493604. The explicit four-observation pair was checked by polynomial arithmetic. The asymptotic and general construction are proofs.

- The source's absolute Fibonacci port and Soulé factorization require the chosen polynomial, not only F(1) or H. The present ambiguity is among full polynomials after multiple field observations.
- S6115's Golay scalar ambiguity was just one exceptional width pair; here ambiguity is structurally abundant because the lifting operation itself is underspecified.
- Riesz smoothing is exactly invertible on its stated finite-prime distribution, but a finite restriction is weaker than a full transform. No RH or Frobenius spectral bound is established by matching finitely many point counts.
- Klein's [proper-divisor hidden CRT tensor](https://github.com/eliottcassidy2000/each-problem/commit/625cc74bdff7e1d6cdb3f5a821d54fb5fccf025b) gives a different joint observation kernel. Here the polynomial vanishing ideal constructs explicit kernel vectors on the count-polynomial register, with positivity and binary refinability retained.

**Absolute-shtuka goal:** require explicit compatibility across all places and an actual functorial field-extension/Frobenius law. A list of correct numerical local fits, even including an absolute count, cannot supply those by itself. This is a negative test for candidate definitions that only use a fixed finite observation bank.
