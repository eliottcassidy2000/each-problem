# A polynomial *logarithmic* height budget for plane cubic witnesses under numerical BSD

**Conditional theorem.** Assume full numerical BSD for the Jacobian of a smooth plane cubic over Q, with the usual height pairing. Let H≥2 bound the absolute values of the integral cubic coefficients. If the curve has a rational point outside a prescribed set of at most b geometric points, it has one there of projective logarithmic height ≤ (b+1)² H^O(1), with effective absolute constants. In particular this covers an affine chart with b=3. The bound is polynomial in the numerical coefficient height, **not** polynomial in input bit length or in naive point height.

The key change to [the short-coset witness proof](https://github.com/eliottcassidy2000/each-problem/commit/35e1835e996ddf23197e0d591f7e839e0789e1df) and the [covering-radius comparison](https://github.com/eliottcassidy2000/each-problem/commit/dfeeace866e79477bcd21890b3a62b5e5e1540be) is to charge **all short vectors once**, not to raise a poor shortest-vector estimate to the rank. No basis, Selmer group or analytic rank has to be computed.

## 1. The elementary flat-torus bound

For a full lattice Λ in Euclidean r-space let V be its covolume, μ its covering radius, and B an upper bound on the number of vectors of norm ≤√r (including zero). Then

    V ≥ 1/B,          μ ≤ (√r+1) B V.

Project an axis-aligned unit cube to the torus. Any fiber in the cube has at most B points: subtract one of them and use the diameter. Thus the image has volume ≥1/B in unnormalized Haar measure. Along a minimizing segment of length μ take centers at distances 0, √r+1, 2(√r+1), ... . Subsegments are minimizing. Translates of the projected centered cube around these centers are disjoint, since each lies within √r/2 of its center. Count them to obtain the bound. Rank zero is immediate. Rectangles of fixed volume with one thin side illustrate why the multiplicity B must not be omitted.

## 2. Polynomial arithmetic inputs

Use an integral short model y²=x³+Ax+B₀, D=|Δ|, X=2+|A|+|B₀|, conductor N≤D. Take the free lattice with squared norm ĥ, the canonical height normalized by twice ĥ being the limiting x-height. Write J=24576D⁷. The Mellin bound and Euler lower bound from §1 of the linked proof give, for the completed Λ_E,

    max_{|s−2|≤2}|Λ_E(s)| ≤ J,          |Λ_E(2)| ≥ 2^(−16).

The two improvements are immediate. The order r of the zero at 1 costs 2^(−r) at the center by Schwarz applied after scaling to the unit disk (divide by the r-th power of the Blaschke factor at −1/2). Thus take R=16+ceil(log₂ J), an integer bit-length test. Cauchy on |s−1|=1 gives |Λ_E^(r)(1)|/r!≤J regardless of r. Hence |L*(E,1)|≤7J by the leading completed factor √N/(2π). We use BSD rank equality.

The period bound Ω≥1/[4(X+1)²] follows by integration on [X,X+1] in this short model and comparison with the minimal differential. For a polynomial torsion bound choose good distinct primes dividing D+1 and pD+1 respectively, giving |tors|≤T=(2(D+1)+1)(2((D+1)D+1)+1) by prime-to-residue-characteristic reduction. The numerical formula gives

    V² · |Sha| · ∏ c_p ≤ U = 28 J (X+1)² T².

If the source regulator uses twice ĥ, the inequality only weakens. These arguments use [the stated StrongBSD premise](https://github.com/openai/math/blob/0364b3e06d1c/lean/ComparatorChallenges/StrongBSD.lean#L153-L174), not rank equality alone. [MIT's verification report](https://math.mit.edu/~drew/full-bsd/) concerns the formal challenges. This note is a mathematical conditional deduction and does not claim a separate kernel or weak-arithmetic proof.

## 3. The whole short ball has polynomial cost

Use the usual integral homogeneous quartics F,G for x-duplication in §3 of the linked proof. Let K≥1 bound the coefficients, W their nonzero integral resultant in absolute value, and C=8! K⁷ W. For a primitive input vector of max norm H₀ the Sylvester adjugate gives W times each seventh power as a combination of F,G with cubic coefficients bounded by 7! K⁷. The output gcd divides W. Thus the primitive output has max norm ≥H₀⁴/(8! K⁷), and ≤5K H₀⁴. Telescoping the log comparison gives |h(x(P))−2ĥ(P)|≤log C, with O allowed.

Consequently every vector in the ball of radius √r has an x-coordinate of naive height ≤L=C·8^R (since exp(2)<8). Include O and count two signs per fraction:

    B = 1 + 2(2L+1)L,        μ ≤ (R+1) B √U =: Z.

Here **8^R is polynomial**, since 2^R ≤ 2^17 J. All quantities B,U,Z² are bounded by fixed polynomials in X. The same argument gives |Sha|∏ c_p ≤ B² U and even μ² |Sha|∏ c_p ≤ (R+1)² B² U. No individual lower height estimate is needed.

## 4. Actual witnesses, not just targets

For a positive integer k every coset of kE(Q) is within free norm kZ of the origin. In positive rank take b+1 test centers 3kZ apart on a real line starting at zero. Each has a point of this coset within distance kZ, giving distinct points of norm ≤(3b+1)kZ. Each projected coset point has an actual lift in the given coset, regardless of torsion. Thus enumerate rational targets of x-height

    h_x ≤ 2(3b+1)² k² (R+1)² B² U + log C.

In rank zero this includes every target. Use k=3 on the image of P↦[3P−H_line] for a plane cubic, as the rational image, if nonempty, is exactly a coset of 3E(Q). Solve every degree-nine fiber. At most b of the distinct fibers can be spoiled by the exclusions. More generally a supplied finite map of genus-one curves to E of degree d has image containing an entire dE(Q) coset whenever soluble, by the dual isogeny, so k=d works on the target side.

For the asserted source height in the plane-cubic case, use [Fisher–Sills' fixed-degree formulas](https://arxiv.org/abs/1103.4944) and the fixed-format graph procedure of the linked proof. Integral short-model coefficients are polynomially bounded in H by homogeneous invariants and fixed denominator clearing. The log heights of both target coordinates are bounded polynomially using the Weierstrass equation. Graph closure from the generic formulas, chart intersection and elimination for a zero-dimensional fiber involve boundedly many variables and bounded degrees. In fixed format the arithmetic operation count for elimination is bounded independently of coefficient sizes (use a fixed elimination order, or fixed degree bounds and rational linear algebra). Thus coefficient bit lengths grow by at most a fixed factor plus a constant from the starting log heights. Coordinate eliminants and the rational-root bound give the claimed source estimate, also after taking a common denominator. The exponent is not asserted uniform for arbitrary variable graph presentations.

This gives at most a double-exponential naive enumeration in the bit length of a fixed-format cubic for fixed b. It does not assert a polynomial-time algorithm, solve unrestricted many-variable cubics, or convert a formal proof to IΣ₁.
