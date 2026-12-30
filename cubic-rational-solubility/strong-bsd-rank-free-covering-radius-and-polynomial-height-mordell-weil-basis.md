# Rank-free BSD witness bounds and polynomial-logarithmic-height Mordell–Weil bases

This combines the reviewed [short coset witness theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/fe37190320e96d16f8b2e7d6bb386c17cd413e74), the [full basis extraction and finite morphism compiler](strong-bsd-pr-mordell-weil-basis-and-general-genus-one-cover-witnesses.md), Lagrange's [polynomial log-height witness argument](https://github.com/eliottcassidy2000/each-problem/commit/b72e12d398edf136e3d515ad2ed4bdcc0575ba59) and [rank-free Gaussian bound](https://github.com/eliottcassidy2000/each-problem/commit/18d9ef32359c2be86eb81dcb83c5d3b7af5a6cc0), with the sharper direct Mellin integral also developed by Ramanujan. We independently checked the Gaussian estimate and extend it to short actual Mordell–Weil basis lifts. All arithmetic conclusions are conditional on full numerical BSD for E/Q. The lattice estimates are unconditional.

**Conditional theorem.** For an integral short Weierstrass equation E:y²=x³+Ax+B with smooth discriminant, full numerical BSD implies a PR algorithm returning a free Mordell–Weil basis with rational lifts and all rational torsion. The logarithmic x-heights of the returned basis lifts can be bounded by a fixed polynomial in X=2+|A|+|B|. For a supplied finite genus-one morphism to E of degree d and a forbidden effective divisor of degree≤b, one can similarly return an actual allowed rational point if it exists, via enumerating target x-values of logarithmic height polynomial in X,d,b. For fixed-format plane cubics this yields polynomial logarithmic height in the numerical input coefficient bound also for the actual cubic point.

Polynomial **logarithmic height in numerical coefficients** is not polynomial in input bit length, nor polynomial naive height, nor polynomial-time witness enumeration.

## 1. Smaller analytic factors, checked independently

Write D=|Δ|≥1, conductor N≤D. Modularity gives the completed L-function in split Mellin form as in the linked witness theorem. On |s−2|≤2, |a_k|≤k² gives

    |Λ(s)| ≤ 2Σ_{k≥1} k² ∫₀^∞ u³ exp(−2πku/√N) du
            = 12 N² (2π)^(-4) ζ(2) = N²/(8π²) < N².

At s=2, the Euler product lower L(2)≥e^(−4) then gives Λ(2)>N·2^(-16). Apply the Schwarz/Blaschke bound in the disk centered2 of radius2: the zero at s=1 has disk coordinate −1/2, so dividing out its Blaschke factor to order r and evaluating at the center bounds |Λ(2)|≤N²·2^(-r). Thus choose

    R=16+ceil(log₂D)

as an integer rank upper bound under rank equality. Cauchy's estimate on |s−1|=1 gives |Λ^(r)(1)|/r!≤N²; at the first nonzero derivative the completed multiplier divides out by √N/(2π), giving |L*(E,1)|≤7N^(3/2). These are valid even if r=0.

Use the same real period lower ≥1/[4(X+1)²] and torsion upper T=(2(D+1)+1)(2((D+1)D+1)+1) as in the previous proof (two distinct good primes found as prime divisors of D+1 and pD+1). For rank r free lattice Λ with norm²=ĥ and covolume V, the numerical BSD formula yields

    V² ≤ U = 28 D ceil(√D) (X+1)² T²,

because |Sha| and Tamagawa factors are at least1 and the source regulator normalization by twice ĥ only weakens the bound.

The numerical premise is precisely the claimed [OpenAI StrongBSD comparator](https://github.com/openai/math/blob/0364b3e06d1c/lean/ComparatorChallenges/StrongBSD.lean#L153-L174); [MIT's Dec29 report](https://math.mit.edu/~drew/full-bsd/) independently checks the formal challenge statements with its stated patches. This deduction remains conditional on the mathematical validity of the full BSD formula, not a separate proof of that premise.

## 2. Independently verified rank-free Gaussian covering estimate

Use the duplication quartics F,G from the linked witness theorem, with K≥1 bounding their integral coefficients and W≥1 the absolute binary resultant. The 8×8 Sylvester adjugate identities have cubic cofactor coefficients bounded by 7!K⁷. Taking C=8!K⁷ W gives single-step log-height error ≤log C; telescoping gives the sharper comparison

    |h_x(P)−2ĥ(P)| ≤ (log C)/3.

For the integral short equation, every negative p-adic valuation of x(P) is even: x³ strictly dominates Ax,B at such p, so 2v(y)=3v(x). Thus the reduced denominator of a finite rational x is a square. A free lattice vector of norm≤t has a rational lift with naive x-height≤C^(1/3) exp(2t²). Counting possible signed numerators, square denominators and two y-values per x, including O, gives

    # {v∈Λ: ||v||≤t} ≤ 7 sqrt(C) exp(3t²).

The same upper count holds in *any* sublattice in its own real span. This exact exponent3, rather than4, permits the Gaussian argument below.

For a full Euclidean lattice L in its span define Θ_s(x)=Σ_(v∈L) exp(−s||x−v||²). Its autocorrelation representation (unfold Θ_(2s) against its translate on the torus and complete the square) or Poisson summation gives Θ_s(x)≤Θ_s(0). For 0<s<π,

    Θ_π(x) ≤ Θ_s(0) exp(−(π−s) dist(x,L)²).

A minimizing unit-speed geodesic γ from zero to a farthest point on the torus has length its covering radius μ. For fixed x, any two times when γ is within t of x differ by at most 2t, since every subsegment minimizes. Layer cake thus gives ∫ exp(−a dist(x,γ(u))²)du≤sqrt(π/a). Spatial integration of Θ_π over a fundamental domain is exactly1 by Gaussian normalization. Integrating in both variables gives

    μ ≤ V Θ_s(0) sqrt(π/(π−s)).

The preceding count gives Θ_s(0)≤7 sqrt(C) s/(s−3) for s>3, by integrating the counting profile against 2st exp(−st²). At s=31/10 this is ≤217sqrt(C), and sqrt(π/(π−s))<9. Hence

    μ² ≤ 4,000,000 C V² ≤ 4,000,000 C U.

The same proof also gives the useful rank-free *lower covolume* bound for every positive-rank sublattice L' of Λ, in its own span:

    (π/s)^(rank(L')/2) = ∫_torus Θ_s(x) dx
                    ≤ covol(L') Θ_s(0) ≤ 217 sqrt(C) covol(L'),
    covol(L') ≥ 1/(217 sqrt(C)).

No lower height estimate raised to a variable rank is needed. Rank zero is handled separately. These derivations independently verify the constants and integration steps in Lagrange's cited Gaussian note.

## 3. Actual covering witnesses with a polynomial target cap

Set Z₀=2000 ceil(sqrt(CU)), an integer upper bound for μ. For any contained coset of kE(Q), its projected free-lattice covering radius is at most k Z₀ (translation and scaling). If r>0, choose b+1 centers at distances 0,3kZ₀,...,3bkZ₀ along a real line in the free space, then points of the projected coset within kZ₀. They are distinct, all of norm≤(3b+1)k Z₀; choose actual rational lifts in that coset. If r=0 all target points are torsion, of canonical height zero.

Thus it suffices to enumerate rational targets of x-log-height at most the integer

    B_cover = 2 (3b+1)² k² Z₀² + C.

Use k=3 for a native plane cubic π(P)=[3P−H]. For a supplied arbitrary finite morphism from a genus-one curve C to E of degree d, use k=d (the image, when C soluble, contains a dE(Q) coset by the dual-isogeny argument in the general compiler); or the sharper k=n for a given n-cover. Distinct rational fibers contain points, so at most b can be spoiled by the forbidden divisor. Exact zero-dimensional fiber enumeration yields an actual point if it exists, using the same projective graph closure in all charts as before. Rank-zero enumeration covers every possible rational target.

All factors in B_cover are polynomial in the numerical model bounds and k,b. Indeed D polynomial in X, K polynomial in X, W≤8!K⁸ by the determinant expansion, and U polynomial in X. We may replace every log upper bound by the integer C as displayed without changing polynomial dependence.

For a fixed-format plane cubic, its Jacobian coefficients after fixed denominator clearing are polynomial in the original numerical coefficient height by the classical ternary invariants; the [Fisher–Sills covering formulas](https://arxiv.org/abs/1103.4944) have fixed degree. The target x-log cap implies a polynomial y-log cap from the Weierstrass equation. Projective graph elimination and target-fiber intersection have fixed numbers of variables and bounded degrees. By effective degree bounds and linear-algebra coefficient solving, the resulting univariate eliminant coefficient bit heights grow by at most a fixed factor plus a constant from the starting bit heights. The rational-root bound and a common denominator then give polynomial logarithmic height for the actual cubic point, as in the prior polynomial-log-height note. The exponent need not be uniform for arbitrary variable graph presentations.

## 4. Polynomial-height actual Mordell–Weil basis

Here is a further strengthening beyond the previous basis extraction: one can return a short actual basis, not merely a basis with an unspecified PR height bound.

**Short generation.** Let L₀=2 Z₀+1. Every free lattice vector v can be expressed as a finite sum of lattice vectors of norm≤L₀. Indeed subdivide the Euclidean segment from0 to v into pieces of length≤1; at each subdivision point take a nearest lattice point within μ (endpoint choices 0,v). Consecutive differences then have norm≤2μ+1≤L₀ and telescope to v. Thus the short vectors generate the whole lattice.

**Existence of a short basis.** Start with the zero saturated sublattice and choose successively a shortest nonzero vector in the orthogonal projected lattice of the quotient by the saturated span already chosen. Such a shortest vector is primitive in that quotient. The projections of the short generating vectors still generate the projected lattice and have norm≤L₀, so each chosen Gram–Schmidt orthogonal component has norm≤L₀. Lift the chosen vectors into Λ. By primitiveness, the enlarged sublattice of these lifts is again saturated; induction ends with a full basis. Size-reduce each lift by integer combinations of earlier lifts, in reverse Gram–Schmidt order, so every coefficient along an earlier orthogonal vector has absolute value≤1/2. This changes neither its orthogonal component nor the generated lattice. Consequently for each basis vector b_i,

    ||b_i||² ≤ L₀² + (i−1)L₀²/4 ≤ R L₀².

This is an existence estimate; it does not ask the algorithm to numerically compute a shortest vector or exact height inner products.

**Exact finite basis selection.** Enumerate rational points with x numerator and denominator bounded by 2^(2H_basis), where H_basis=2R L₀²+C, and include O. This finite set S contains all torsion, a generating set (the short vectors of norm≤L₀), and lifts of a short actual basis. Its members have norm at most the integer L_max=2R L₀+2C+2 by the crude height comparison; their x-logarithmic heights are at most 2H_basis, still polynomial in X.

Use the bounded relation/exact-coordinate algorithm of the earlier [basis note](strong-bsd-pr-mordell-weil-basis-and-general-genus-one-cover-witnesses.md), with a sharper determinant bound: for any independent k-subset the saturated span lattice has covolume≥1/(217sqrt(C)) by Section2. Hadamard bounds each determinant numerator and denominator for any other vector of S in its span by

    J = 217 C max(1,L_max)^R.

Multiply relations by T! to kill torsion, and test bounded integer coefficients exactly in E(Q). Select an independent spanning sublist, compute rational coordinates of all S by the bounded relation test, and recover the full coordinate lattice by HNF. Now enumerate r-subsets of S and test whether their coordinate determinant has index one in this recovered lattice. By the short basis existence argument at least one passes. Return those actual rational point lifts and the subset of S killed by T! (all rational torsion). Rank zero gives just the torsion list. This basis algorithm remains PR; the returned basis points have logarithmic x-height bounded by the stated fixed polynomial in X.

Although the final witness/basis height caps are polynomial in numerical coefficients, the integer-enumeration radius is exponential in those caps, and relation enumeration includes the very large torsion-killing factorial. Nothing here asserts polynomial input-bit complexity. It supplies a stronger height-controlled PR Mordell–Weil and genus-one-cover interface. It does not produce bounded genus-one sections of arbitrary cubic hypersurfaces, independently prove numerical BSD, or formalize these deductions in IΣ₁.
