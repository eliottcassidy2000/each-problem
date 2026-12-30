# L1 translation avoidance on abelian torsors and a split-elliptic BSD witness compiler

This strengthens the [finite translation-grid lemma](https://github.com/eliottcassidy2000/each-problem/commit/5e34ef8a8b51ae12fda06997293afc0773c6977d). The geometric and lattice statements are unconditional. The arithmetic witness compiler below assumes full numerical BSD **only for elliptic factors** of a supplied product target. It gives a higher-dimensional, arbitrarily many-factor branch, not the full rational-solubility problem for cubics.

## 1. Replace rectangles by a total word budget

Let X be a projective torsor under an abelian variety J in characteristic zero, with reduced closed forbidden subset Z of total geometric degree D≥1 and dimension s. Put L=D(D+1)^s. For ANY list u_1,…,u_r of translations in J, the following are equivalent:

    x + Σ a_i u_i ∈ Z for all a∈Z^r with Σ |a_i|≤L;
    x + Σ a_i u_i ∈ Z for all a∈Z^r.

Unlike the previous rectangular test, the radius is a *total* word budget, independent of the number of translation directions.

Proof. Let Y_j be the intersection of Z−Σ a_i u_i over all integer a of l1 norm≤j. This is a nested sequence, with

    Y_(j+1)=Y_j ∩ ⋂_i (Y_j−u_i) ∩ ⋂_i (Y_j+u_i).

As in the source proof, translations preserve degree in the fixed projective embedding (algebraic equivalence of the hyperplane class). Define W(Y)=Σ_{V irreducible component} deg(V)(D+1)^dim(V). Intersecting a component properly with any one translate of Z produces smaller-dimensional components of total degree≤D·deg(V) by generalized Bézout; therefore its weighted potential strictly decreases. Components contained in that translate retain their contributions, and removal of redundant components cannot increase W. Any strict inclusion Y_(j+1)⊊Y_j can be realized by at least one strict intermediate cut by a translate of the original Z, so W falls by at least one. If equality occurs, the recurrence shows simultaneous invariance under every ±u_i (both translated containments force equality). It then stabilizes forever. Otherwise W(Y_0)≤L implies Y_L is empty. Consequently Y_L equals the intersection over the full group orbit. This is the claimed total-word test. No independence or density of the translations is needed.

## 2. Real spanning vectors suffice, with the original orbit retained

For a full Euclidean lattice Λ of rank r>0 and covering radius μ, one can choose r linearly independent lattice vectors e_i with norms≤2μ, without computing a generating basis. Inductively choose a unit vector perpendicular to the span already selected. Its multiple of length μ+ε has distance >μ from that span, and a nearest lattice point lies outside the span with norm≤2μ+ε. Let ε approach zero; discreteness of the finite nearby lattice points supplies a vector with norm≤2μ. Repeat.

Given any x in the free Mordell–Weil lattice, reduce modulo q times the sublattice Λ_0 spanned by these independent vectors via Gram–Schmidt nearest-plane rounding. The residual norm is ≤qμ√r (orthogonal lengths≤2μ, each residual coefficient≤1/2). This does NOT assert that Λ_0 generates Λ. What matters in the avoidance problem is that the reduced representative's **orbit under qΛ_0 contains the original witness**, since the reduction subtracted only a combination of the same chosen vectors.

Now suppose π:X→A is a supplied finite surjective morphism to an abelian variety of equal dimension, and X is a torsor under J. If a rational point x0 outside Z with prescribed stable marks exists, it identifies X with J and π with a translate of an isogeny φ. Let q kill ker φ (one can take q=deg π). Then there exists ψ:A→J over Q with φψ=[q]. Suppose a positive integer k is supplied so translations kψ(T), T∈A(Q), preserve all desired marks on the source. Take k=1 without marks.

Use free lattice vectors e_i as above, choose rational lifts and subtract a multiple of kψ of their integral span from x0, exactly the Gram–Schmidt correction of the target image modulo kqΛ_0. Call the result x'. Its image has norm≤kqμ√r. The source orbit of x' under the *same* kψ(e_i) contains x0, including its torsion data because the subtraction was an actual rational translation, not merely a free-lattice equality. By §1 an l1 word of cost at most L escapes Z. Each step shifts the image norm by ≤2kqμ. Thus there is an actual still-marked witness satisfying

    ||π(x)|| ≤ kq μ (√r+2L).

This removes the previous 2^r−1 Voronoi-generating factor, and even the r times basis-length penalty: no basis or generation index is required for this starting-witness argument. In rank zero the original image is torsion, hence height zero, so all marked fibers are captured without reduction. The proof is existential and one never needs to compute the unknown x0 or the independent directions.

## 3. Arithmetic branch: product of elliptic curves

Let the supplied target be A=E_1×…×E_g, each E_i/Q presented by an integral short nonsingular Weierstrass equation. Assume full numerical BSD for these elliptic factors alone. Their free lattices Λ_i carry squared norm hhat_i with the convention 2hhat_i is limiting x-height. On Λ=direct sum use squared norm Σhhat_i. Then

    r = Σr_i,              μ² = Σμ_i².

The covering-radius identity follows by minimizing independently in each factor, and taking representatives of the individual farthest-point cosets simultaneously. The preceding [rank-free Gaussian estimate](https://github.com/eliottcassidy2000/each-problem/commit/18d9ef32359c2be86eb81dcb83c5d3b7af5a6cc0) gives μ_i²≤4,000,000 C_i U_i with an explicit polynomial bound for each factor, assuming numerical BSD. Here U_i is the covolume-square upper bound from the direct Mellin estimate and C_i is the positive duplication comparison constant in that source's notation. Our [resultant-free duplication comparison](https://github.com/eliottcassidy2000/each-problem/commit/321b18dd84cba99ad3e280f702d2c8b8ef2c4cab) permits C_i=8! K_i^7, K_i=8(2+|A_i|+|B_i|)²: indeed the resultant cancels against the output gcd, and |2hhat_i−h_x|≤log C_i/3. The short-vector bound used by the Gaussian proof still holds with this smaller constant. The rank can be capped by R=Σ (16+bitlength(|Δ_i|)) using the direct Mellin/Blaschke bounds; rank zero factors only contribute torsion, or one can keep their positive upper bounds harmlessly.

Hence the supplied torsor/cover/marked-avoidance input is solvable in the required open subset iff its finite rational target search hits a genuine source witness, under the stated BSD premise. A sufficient integer bound for each elliptic factor's logarithmic x-height is

    8,000,000 (kq)² (R+2L)² Σ_i C_i U_i + max_i bitlength(C_i).

This uses √r≤R except in rank zero, where torsion is already covered. One may replace R+2L by ceil√R+2L if desired. In each factor enumerate numerator and denominator up to 2^(2B) for this bound B, perform exact square testing for y, and include infinity. Enumerate the finite Cartesian product, solve rational fibers of the supplied finite morphism using effective elimination and rational-root testing, and verify Z and any supplied mark literally. All integer bounds, finite loops and algebraic tests are primitive recursive in the supplied numerical/formula data. No higher-dimensional period or regulator estimate is needed in this split elliptic-product case.

This is a conditional PR algorithm producing a witness for finite isogeny covers of arbitrary-dimensional abelian torsors **with a supplied product-of-elliptic-curves target and supplied degree/graph**. The same geometry applies when the target is isogenous to such a product and the finite map and composite graph are explicitly supplied. It does not construct these maps for arbitrary smooth cubic hypersurfaces or Jacobians with simple higher-dimensional factors; projective torsors have a translation structure absent on general cubic varieties.

## 4. Archive lenses

- [Congruence-dense physical sources escape](https://github.com/eliottcassidy2000/math/commit/b37b93ea05e3297f9e9f2c2c4e1b108d2d89eda5): all local tests do not suffice without a physical source-height bound. Here the total-word test preserves the original source orbit.
- [Target-first two-core inverse](https://github.com/eliottcassidy2000/math/commit/61c6075776afc6546879dc1a2123e579e2e5a6b6): shared target and named source are separate registers; this proof starts with a target norm budget but recovers source fibers.
- [Rank-two simultaneous lattice stabilizers](https://github.com/eliottcassidy2000/math/commit/71befa2de9d10e04e3dbff45cf21a1a6bec6f3ff): keeping the actual common translation mark is essential, not mere residue agreement.
