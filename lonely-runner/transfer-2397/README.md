# Transfer 2397 — exact complementary-kernel marginal hierarchy, AP saturation at order four, and physical order-six obstruction

Actual [mac-mini June21 S15](https://github.com/eliottcassidy2000/math/commit/0f9d8ceeb4445daa2c9569b5c01224bd2c4e96df) and [actual scipy-HiGHS summary script](https://github.com/eliottcassidy2000/math/blob/0f9d8ceeb4445daa2c9569b5c01224bd2c4e96df/04-computation/lrc14_threadD_SUMMARY_level_needed_opus_0621.py) read. The source's marginal-matching LP is a valid relaxation and genuinely distinct from a positive-type Delsarte pair law. Its reported saturation is about consecutive candidates in finite windows, and its printed pin test counts strictly greater LP values (not ties) using numerical tolerance. We give an exact kernel formulation valid for every marginal order, a *sharp all-height* level-four saturation theorem for the seven-sector consecutive family, and an actual primitive chart requiring the full six levels. These distinguish saturation of one candidate's bound from maximization among shapes, and require no claim that relation-lattice linearity makes the occupancy law a linear code.

## 1. Complementary polynomial kernel

Let X be a missed-mask law μ on {0,1}^m, where m=6 in the seven-sector application. For each l let U_l(μ) be the maximum possible atom at zero among probability laws with all labeled intersection marginals P(A⊆X) fixed for |A|≤l (including normalization). A signed perturbation δ of μ preserves exactly these marginals iff it is orthogonal to every polynomial of degree ≤l, since multilinear bit monomials span those polynomials. Equivalently δ has Walsh support in degrees ≥l+1. Multiplying pointwise by total cube parity maps Walsh degree j to m−j. Thus the exact possible perturbations are

    δ(x) = (−1)^|x| F(x),      deg F ≤ m−l−1.

For l=m this means δ=0. For l<m it gives the exact reduced LP

    U_l−μ(0)=max F(0),
    F(x)≥−μ(x) for even x,   F(x)≤μ(x) for odd x,
    F multilinear of degree ≤m−l−1.

This is a complementary rather than original-variable parameterization; dimension is Σ_{j=0}^{m−l−1}binom(m,j). It is particularly small for high hierarchy levels. At level m−1, F is constant, giving the sharp explicit formula

    U_(m−1) = μ(0)+min_{|x| odd} μ(x).

If μ has full support then every proper level has strictly positive gap, by a small positive constant F. In general a level is exact iff no such F with F(0)>0 obeys the parity signs at the ZERO atoms only. Necessity follows from feasible perturbations; sufficiency for strict increase follows by scaling F by a sufficiently small positive number to respect all strictly positive atoms. In particular at level m−2 the strictness test involves only affine polynomial signs. A geometric dual certificate for exactness is: a convex combination u of odd zero masks lies on the segment from 0 to a convex combination v of even zero masks, u=λv, 0<λ<1. Indeed any affine F with F(0)>0 and F(v)≥0 has F(u)>0, contradicting all odd-zero tests. Conversely, when no F exists, finite-dimensional Farkas duality gives −(1,0) as a nonnegative combination of (1,x_even) and −(1,x_odd), which is precisely this segment certificate (the total positive even coefficients cannot vanish, since odd points are nonzero). Thus this is an iff characterization of saturation, not just a sufficient test.

## 2. The exact AP7-sector support and all-height minimal saturation level

Let E={0,...,k−1}, k≥8. Label inner sectors 1,...,6 by bit positions 0,...,5. The 32 masks with zero physical probability are exactly

    5,6,11,12,13,14,17,18,19,22,23,24,26,28,29,30,
    35,38,39,41,43,44,45,46,47,49,52,54,55,57,58,61.

Every other mask has strictly positive mass.

Proof of stability: the [oriented Farey-hole theorem](https://github.com/eliottcassidy2000/each-problem/commit/3dde024de76654aec03f332ea5a82b1785ebfe11) applies to every k≥63. In each hole near reduced b/d, d<7, on the positive side the initially empty sectors are j∈{1,...,6} with 0<dj mod7≤7−d. Their gaps to the preceding grid point are distinct multiples of 1/(7d). The local proof gives thresholds g_j/K_j, and the comparison n>(7−d)(d−1), n=k−1, ensures their strict ordering by increasing g_j (all largest labels in [n−d+1,n]). Thus the nonempty missed masks are exactly the prefixes of the list sorted by decreasing residue gap. On the negative side, first omit j=6 from this list, then map remaining j to 6−j, because the anchor always stays in sector0. Every such nested mask is attained on a positive-width interval; outside all holes the empty mask occurs. The seven-denominator bank therefore produces exactly 32 positive masks, independent of b or k at large heights. Literal exact wall replay at every k=8,...,63 (56 charts, 177,170 cells) gives precisely the same support, completing the all-height proof.

**Theorem: U_4=p0 and U_3>p0 for every k≥8**, so the minimum exact labeled marginal level is always 4 on this family, even above the source's bounded k≤11 regime.

Level-four equality: the zero even masks 43,30,23 and zero odd masks 11,11,22,52 have equal sums of their coordinate vectors, namely (2,3,2,2,2,1). For an affine F their odd sum of values minus their even sum is F(0) because the odd list has one more entry. But the zero-atom inequalities make that difference ≤0. Thus no feasible perturbation can increase the origin. This is the explicit segment certificate from §1 (the odd average is 3/4 of the even average).

Level-three strictness: write x_i for bit i labeling sector i=1,...,6. The quadratic

    F=2−2x_2−2x_4+x_2 x_4−x_5−x_6+(x_2+x_4)(x_5+x_6)

has F(0)=2 and exactly meets the required sign conditions on all 32 zero masks, by finite binary substitution (replay below). The other 32 atoms are positive, so some sufficiently small εF gives a feasible positive-origin parity perturbation. Degree two is allowed at l=3. Hence strictness holds at level3 and all smaller levels. No numerical tolerance or strict-argmax inference is involved.

In the broader anchored width14 bank of 9,893 shapes of k8..13, *every* shape has some odd zero mask, so every shape saturates by level5. A simple four-level positive-origin move supported on a five-dimensional lower face (set F=1−x_i) succeeds for 348 of those shapes (330 at k8,18 at k9), proving strict U4>p0 on them. This is not a complete level4 classification of that broader bank.

## 3. A physical hierarchy that genuinely requires level six

For E={0,1,7,7²,...,7^(k−2)}, k≥7, the nonzero phases' sector labels are independent uniform base-seven digits under Lebesgue measure. This is the actual integer chart in [transfer 2392](https://github.com/eliottcassidy2000/each-problem/commit/852de133f71e1256037f18c66340d0573aa1ae7c). Let n=k−1. Every fixed mask with t inner sectors missing has exact per-mask probability a_(6−t)(n)/7^n, where

    a_r(n)=Σ_{i=0}^r (−1)^i binom(r,i)(r+1−i)^n

counts digit words using every one of the r available nonzero symbols and optionally zero. All 64 atoms are positive for n≥6; the hierarchy is strict relative to p0 at every level <6. Permutation symmetry makes the individual LP equal to the radial moment LP in this case (average any feasible law over all six-coordinate permutations; normalization, each level marginal and zero atom are preserved).

In fact the two final nonzero gaps are exactly

    U_5−p0=(2^n−1)/7^n,     U_4−p0=(6·2^n−1)/7^n     (n≥6).

For the first, the odd mask sizes are 1,3,5, requiring r=5,3,1 present nonzero symbols. The minimum per-mask probability is a_1(n)/7^n=(2^n−1)/7^n. At n=6 the values a_0,...,a_6 are (1,63,602,2100,3360,2520,720) by inclusion-exclusion. For r≥2, a_r(n+1)≥(r+1)a_r(n) (extend any successful word), so a_r(n)/2^n is nondecreasing. This proves the minimum assertion throughout n≥6. For the second, use the six feasible quartic root-pair vertices from [the exact adaptive LP](https://github.com/eliottcassidy2000/each-problem/commit/d58dd50771e979809be819e77aa96d63de6ec5ca) and the [peer's direct quartic proof](https://github.com/eliottcassidy2000/each-problem/commit/eb06a0ccd58d1bc0c3255e7fb31ca9fc37c53146). Roots1,2,3,4 give gap p5+5p6=(6a_1+5)/7^n; each of the other five costs a fixed positive multiple of p1, p3 or p4 (at least one of a_5,a_3,a_2), each lower bound from n=6 already exceeds 6·2^6 and grows at least as quickly as 2^n. Hence the displayed choice is strictly optimal. For example k=8 the exact gaps U4−p0=767/823543 and U5−p0=127/823543. This is an exact all-height counterexample to extrapolating order-four saturation from the AP to every chart.

The actual pair co-missing statistics are not ordinary support-two relation-code words or additive energy; their joint probability data must be computed from physical phases. The source's finite optimizer claims do not by themselves establish a global extremal order.

## 4. Replay

[Standalone replay](https://github.com/eliottcassidy2000/each-problem/blob/6d9ddd448a9e2a5638e4d76735d7766483f55c91/lonely-runner/transfer-2397/replay.js) includes the exact support census of all 9,893 anchored width14 banks, the AP zero masks at k8..63 and the explicit affine/quadratic witnesses, and exact rational root-vertex evaluations for all six hierarchy levels on the digit charts k8..13. The sign witnesses were independently tested on the 64-point cube; the eventual AP support was derived from actual marked rational gaps as in §2, not extrapolated from the finite replay. This settles minimal saturation of the consecutive object's labeled LP and gives a physical noncollapse example at every proper global level. It does not pin global consecutive extremality or solve LRC(14).
