# A sharper BSD coset compiler for finite genus-one covers

This refines the [reviewed full numerical BSD conditional witness algorithm](https://github.com/eliottcassidy2000/proven-conjectures/commit/fe37190320e96d16f8b2e7d6bb386c17cd413e74) in two independent ways: orthogonal covering radii replace triangle-inequality coset bounds, and the analytic rank bound can be logarithmic in the integral discriminant. The source arithmetic assumption remains full numerical BSD for the target elliptic curve over Q.

## 1. Lattice lemma with a marked avoidance budget

Let L be a rank-r Euclidean lattice, e_i independent vectors in L spanning its real vector space (not required to be a lattice basis), with ||e_i||≤M. Let q≥1. Given any coset x+qL and positive integers m_1,…,m_r, it contains at least product m_i distinct vectors in the closed ball of squared radius

    (q²/4) Σ m_i² ||e_i*||² ≤ (q² M²/4) Σ m_i²,

where e_i* are the Gram–Schmidt orthogonalized vectors.

Proof: use nearest-plane reduction starting with the last basis direction. In the e_r* coordinate choose any of the m_r closest integer multiples of q e_r. The resulting residual orthogonal coordinate has absolute size ≤q m_r ||e_r*||/2, since the m closest integers to a real number lie at distance at most m/2 (with arbitrary tie-breaking). Continue with e_(r−1)* and the remaining basis vectors in descending order. Corrections in earlier directions do not change any already-reduced orthogonal coordinate. The product of choices is injective: consider the last coordinate whose integer correction differs, whose orthogonal component differs by a nonzero multiple of q||e_i*||. Every resulting vector is in x+qL. Sum squared orthogonal lengths, not ordinary lengths. This is an existence bound even if none of the spanning vectors has been computed.

In particular, to avoid at most b geometric points, m_1=b+1 and all other m_i=1 give b+1 distinct image values with squared norm at most

    q² M² ((b+1)²+r−1)/4.

More generally choose the m_i to minimize Σm_i² subject to product m_i≥b+1; enumeration with 1≤m_i≤b+1 is primitive recursive. For r≥ceil(log₂(b+1)) one may choose only this many m_i=2, others 1, obtaining squared norm ≤q² M²(r+3 ceil(log₂(b+1)))/4. Thus the avoidance penalty grows only logarithmically in b in that higher-rank regime. Even the uniform unknown-rank one-direction choice replaces the older O(q²(R+b)²M²) bound by O(q²(R+(b+1)²)M²).

## 2. Application to the finite-cover rational witness compiler

Input: a smooth projective geometrically integral genus-one curve X over Q, a **supplied** finite nonconstant morphism π:X→E to an elliptic curve over Q (including equations of its graph, or an explicit algebraic formula with computable graph closure), and a finite deletion subset Z of at most b geometric points. Let d=deg π. If X(Q) is nonempty, choosing a rational origin for the proof identifies X with its Jacobian J and π with a translated isogeny φ:J→E. Its geometric kernel is finite of order d. If q annihilates that kernel, [q]_J factors through φ to a morphism ψ:E→J defined over Q; then φψ=[q]_E by surjectivity of φ. Therefore π(X(Q)) contains with each image value its entire coset modulo qE(Q). One may safely take q=d using the dual isogeny; if an annihilator q of the kernel is given and certified, the smaller q is sufficient. For a canonical n-cover q=n, not n². This proof uses the base point only existentially, not computationally.

Let R be a PR numerical rank cap and M a PR uniform cap for r independent short free Mordell–Weil vectors as in the reviewed proof. In positive rank apply Section 1 to a coset inside the image and use R≥r. The full x-height bound

    B_x = ceil(q² M² ((b+1)²+R−1)/2) + C

suffices, with C the duplication comparison constant in that proof. The resulting b+1 distinct points of E have disjoint fibers, each with a rational point of X. At most b of those fibers can meet the deleted set. Thus enumeration of bounded rational x and exact fiber solving produces a point outside Z. In rank zero every image point is torsion and bounded height already.

For the explicit native genus-one models of degree n=2,3,4 (binary quartic, plane cubic, two quadrics in P³), Fisher–Sills [§3.1–3.4, Theorem 3.8](https://arxiv.org/pdf/1103.4944#page=20) give explicit homogeneous forms F_n,G_n of degree 2n defining x∘π; these have no common zero on a nonsingular model. It is therefore enough to enumerate bounded x in P¹(Q) and solve the actual projective equations X together with the single pencil section G_n−xF_n=0 for finite standard Weierstrass x=G_n/F_n (and F_n=0 for x=∞; compare the documented map with ordered forms F_n,G_n). This avoids constructing the full graph of the covering in these models. Fibers have finite degree 2n²; check all rational roots using elimination, and evaluate the given deletion equations on each candidate. Since the x value may coincide for distinct ± image points, the enumeration may reuse a fiber, but the set of actual candidates still contains the b+1 distinct X-points ensured above. In general supplied graph charts yield the same finite inverse search.

If Z is the intersection of X with a degree m hypersurface not containing X, take b=n m by Bézout in degree-n projective models; more generally a supplied valid finite bound b suffices. If the hypersurface contains X, return no points on the complement, an ordinary exact polynomial-ideal test. This yields a conditional PR witness algorithm for all nonsingular native degree 2/3/4 genus-one models, including arbitrary specified finite avoidance, and for supplied finite isogeny-cover graphs. It still does not produce an appropriate finite cover for arbitrary cubic varieties or general higher-genus curves.

## 3. Replace the very large rank and duplication constants

For the integral short Weierstrass equation y²=x³+Ax+B, put D=|Δ|≥1, X0=2+|A|+|B|. Let L=bitlength(D), so D<2^L. In the reviewed proof the Jensen radius gives

    r ≤3(log(24576 D^7)+16 log 2) <3(31+7L).

Therefore use **R=94+21L**, a PR integer linear in bit length, instead of 3(24576D^7+16)+1. The same Mellin derivative bound is U_L=1792D³(2D)^(R+1); nothing requires computing the analytic rank. In particular the resulting leading-coefficient upper bound is quasi-polynomial in D: exp(O((log(D+2))²)).

There is also an explicit logarithmic duplication constant. For F,G the binary quartic duplication forms from the reviewed proof, put K=8X0². Each coefficient is bounded by K; the 8×8 Sylvester matrix taking pairs of binary cubics to their combination with F,G is invertible. Each adjugate entry is bounded by 7!K^7. Thus there are integer degree-three identities expressing det(Sylvester) U^7 and det(Sylvester) V^7 as combinations of F,G with eight total cofactor terms of size at most 7!K^7.

For a coprime integer pair (u,v) of maximum absolute coordinate H≥1, the raw output is at most 5K H⁴. The two adjugate identities bound it below by |det(Sylvester)| H⁴/(8!K^7). The common divisor of the output divides |det(Sylvester)|, because u and v are coprime and the identities hold for both U^7,V^7. Consequently the **reduced** output maximum is at least H⁴/(8!K^7); the raw resultant cancels, rather than being paid twice. These inequalities hold including x=∞. Choose the integer

    C = 1 + bitlength(8! K^7),

which bounds the absolute logarithmic duplication error. Telescoping gives |2 hhat(P)−h(x(P))|≤C as before.

Use the reviewed proof's Q=(2H0+1)(H0+1)+1, H0=2^(2(C+1)) for the elementary shortest-vector lower bound, its torsion and period upper bound for Reg, and its M=2R^R max(1,U)(2Q)^R. Since C=O(log X0), Q is polynomial in X0; D≤496X0³, R=O(log X0), and U is quasi-polynomial in X0. Therefore

    M = exp(O((log X0)^2)),
    B_x ≤ q²[(b+1)²+R] exp(O((log X0)^2))+C.

These are bounds on the logarithmic target coordinate height, not a polynomial-time algorithm or a claim about an unbounded witness search. All displayed constants are explicit integer arithmetic.

## 4. Source and structural lenses

- [Minkowski stopping staircase and direction budget](https://github.com/eliottcassidy2000/math/commit/4a34c17dce52c454db97a134cbc6df661332816c) retains orthogonal/directional reserves; here that avoids summing independently paid lattice directions.
- [Balanced repeated Pascal covering radius](https://github.com/eliottcassidy2000/math/commit/0446195325e1c4ffb19b74d50440d2237b30daf3) separates physical same-syndrome representatives from folded weight; here every nearest-plane branch is an actual representative of a fixed Mordell–Weil coset.
- [Semiring quotient coset decoder](https://github.com/eliottcassidy2000/math/commit/237942e9455e67d2d17a9817c8845550fbde464a) uses recursive independent choices with retained names; this proof similarly counts distinct representatives by their last differing basis coordinate.

These analogies are not proof dependencies. Full numerical BSD remains the stated premise, and no IΣ₁ formalization, PR construction of arbitrary finite-cover maps or higher-dimensional cubic decision is claimed.

## Addendum: polynomial logarithmic height via torus covering, with volume-based avoidance

The independently derived [flat-torus short-ball bound](https://github.com/eliottcassidy2000/each-problem/commit/b72e12d398edf136e3d515ad2ed4bdcc0575ba59) improves the arithmetic part above. Cauchy on the unit disk around s=1 gives the leading derivative bound independent of rank, and the Blaschke factor at −1/2 provides a logarithmic rank cap. Bounding the number of vectors in a short ball simultaneously yields a PR radius cap Z on the full Mordell–Weil lattice with Z² polynomial in the numerical coefficient height. Thus the arithmetic quasi-polynomial bound above is not the best one: use Z instead. A further geometry-of-numbers improvement removes a factor linear in the excluded cardinality when the rank is larger.

**Coset multiplicity theorem.** Let a full Euclidean lattice Λ of rank r≥1 have covering radius μ and covolume V. Every coset of qΛ has at least b+1 points in the closed ball of radius

    q μ + q ((b+1)V/v_r)^(1/r),

where v_r is the unit-ball volume in R^r. Proof: take the Voronoi tessellation of the coset. Every point of the ball of radius R has its nearest coset point at distance at most qμ, and hence a center within R+qμ of the origin. The union of cells from these centers covers that inner ball. Each Voronoi cell has volume q^r V. Therefore the number of centers is at least v_r R^r/(q^r V). Choose R=q((b+1)V/v_r)^(1/r). Cell boundaries have measure zero, so the argument also applies at equality. The points are genuine distinct free-lattice vectors and hence distinct rational target values for the marked coset; torsion causes no difficulty.

Since v_r≥(2/√r)^r, V≤√U and μ≤Z from the peer's polynomial bounds, one obtains the effective target radius

    q [Z + (√r/2) ((b+1)√U)^(1/r)].

For r≥2 the contribution due to the number of forbidden points is O(b^(1/r)), rather than O(b); this rate in b for a fixed lattice is optimal by lattice-point growth. A PR bound independent of unknown r takes the maximum of the corresponding integer-ceiling bound over 1≤r≤R, computing each root by integer bounded search (or using the uniform conservative linear b bound). If a lower rank bound is supplied, restrict that maximum. For the primitive-recursive algorithm, no radius or Voronoi tessellation must actually be computed; U and Z in the cited proof suffice.

Combining this volume count with q=exponent of the isogeny kernel and the native 2/3/4 covering formulas yields polynomial logarithmic height in the numerical target coefficient bound, for fixed degree and prescribed finite deletions. As before, it does not prove fixed-format source-equation existence of a map to an elliptic curve in arbitrary dimension.

## Addendum II: optimized ball-projection radius and sharper exponent

The previous flat-torus proof uses a projected cube. Replacing it with a Euclidean ball and keeping the one-third factor in the duplication telescoping estimate improves the rank exponent and the numerical coefficient exponent simultaneously.

Use the notation K=8X0² and C0=8!K^7 from Section 3. The raw duplication bound is |h(x(2P))−4h(x(P))|≤log C0. Telescoping the actual geometric sequence gives the sharper

    |2 hhat(P)−h(x(P))| ≤ (log C0)/3.

There is no need to round this up to log C0 in the arithmetic count. For an integral Weierstrass equation, the reduced positive denominator of x is a square: whenever v_p(x)<0, the term x³ has strictly smallest valuation in x³+Ax+B, so 2v_p(y)=3v_p(x).

Let Λ be the free Mordell–Weil lattice in rank r≥1 with norm squared hhat, covolume V. Project a closed ball of radius t=√(r/24) onto its torus. Any fiber differences in that ball have norm ≤2t. Thus the multiplicity is bounded by the number of free lattice vectors with hhat≤4t²=r/6. Their x-coordinate heights satisfy log H_x≤r/3+(log C0)/3, i.e. H_x≤L=C0^(1/3) exp(r/3). Counting integer numerators of absolute value≤L and square denominators≤L, with at most two rational points per x, plus zero, gives

    B ≤ 1+2(2L+1)√L ≤ 7 sqrt(C0) exp(r/2).

Let W=v_r t^r be the volume of the projected ball before taking the quotient. Stirling's standard upper bound Γ(z+1)≤sqrt(2πz)(z/e)^z exp(1/(12z)), with z=r/2, gives

    W = π^(r/2)(r/24)^(r/2)/Γ(r/2+1)
      ≥ (π e/12)^(r/2)/(3√r).

Indeed sqrt(πr)exp(1/(6r))≤3√r for r≥1. So

    B/W ≤21√r sqrt(C0)(12/π)^(r/2) <21√r sqrt(C0)2^r.

The projected ball has torus volume at least W/B. Along a minimizing geodesic to a farthest point, choose centers 2t+1 apart; translated projected balls are disjoint. Exactly as in the short-ball proof,

    V ≥ (W/B) > 1/(21√r sqrt(C0)2^r),
    μ ≤ (2t+1)(B/W)V ≤42 r sqrt(C0)2^r V.

This keeps the *entire* short-vector multiplicity, avoids raising a gap penalty to the rank, and improves the rank growth over cubes. The radius t is chosen by balancing the exponential short-vector count exp(12t²) against t^r, so t²=r/24 is the exact stationary choice of this upper-bound model.

For completeness the analytic inputs can also be sharpened, using the existing split Mellin formula directly rather than bounding it termwise in u and k separately. On |s−2|≤2,

    |Λ_E(s)| ≤ 2 Σ_(k≥1) k² ∫_0^∞ u³ exp(−2πku/√N) du
             = N²/(8π²) < N².

Here the extension from 1 to 0 is of the positive comparison integrand, not of the modular integral itself. The Euler lower bound retains N: Λ_E(2)≥N/(4π²e⁴)>N 2^−16. The disk Blaschke factor gives r≤16+log₂ N; thus R=16+bitlength(D) suffices. Cauchy's estimate on the unit circle about 1 gives |L*(E,1)|≤7N^(3/2). With the same period and torsion bounds as the reviewed proof, set

    U=28 D ceil(sqrt(D)) (X0+1)² T0².

These Jensen/Cauchy refinements use the standard numerical BSD premise, not effective rank detection. Then

    μ² ≤1764 R² C0 4^R U,

since V²≤U. The factor 4^R is polynomial in D (2^R≤2^17 D). All constants are explicit integer arithmetic. The elementary torsion bound T0 is sufficient; alternatively Mazur's classical classification gives the universal T0≤16 for an elliptic curve over Q. Combine with the Voronoi coset multiplicity theorem of Addendum I to obtain the target witness bound, with an O(b^(1/r)) avoidance-radius charge and genuine separate fibers. No improvement in the unknown geometric cover-construction step is asserted.

The constant can be sharpened without any extra arithmetic assumption: pack centers at distance 2t+ε and let ε decrease to zero. In the Stirling calculation keep the exact prefactor sqrt(πr)exp(1/(6r)) rather than 3√r. The resulting coefficient 14 sqrt(π/24) exp(1/6) is <7, so the final explicit bound improves to

    μ ≤ 7 r sqrt(C0) (12/π)^(r/2) V,
    μ² ≤ 49 R² C0 4^R U.

The one-third telescoping is essential to the single power C0 (rather than C0³) in the squared radius. This uses the same square-denominator arithmetic, optimized ball and analytic disk as the other bounds; no result about arithmetic witness existence is hidden in a volume asymptotic.
