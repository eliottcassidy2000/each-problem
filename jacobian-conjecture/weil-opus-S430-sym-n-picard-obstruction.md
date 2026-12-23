# S430: explicit affine chart and the first higher-dimensional Picard obstruction

Source [opus S430](https://github.com/eliottcassidy2000/math/commit/f22320b160509895f01af5e84ff8f6a52b6faa68). The geometric degree-three mechanism is established in the literature; credit [Tao's primary exposition](https://terrytao.wordpress.com/2026/07/21/a-digestion-of-the-jacobian-conjecture-counterexample/) and [subsequent generalizations](https://arxiv.org/abs/2608.00222). This verification fills the nontrivial chart assumption in the historical note and shows why the same single hyperplane construction does not automatically extend to higher degrees.

Over C put L=aX+bY, Q=cX²+dXY+eY². Take target hyperplane H missing the coefficient of XY², tangent but not osculating at [X³]. The complement of ramification and H-preimage is equivalently the affine complete intersection
    ae+bd=1,   cb²−abd+a²e=1.
Indeed H'(L,Q) and R(L,Q)=Q(b,−a) have bidegrees (1,1),(2,1), and nonzero values allow independent scaling of L and Q to these two unique normalizations. Define
    k=2ad−bc,   l=−ke−d,   h=2k(d−l)−c.
Equations imply a=1+bk, e=1+bl, 3k+2l=bh. Conversely arbitrary b,k,h reconstruct
    a=1+bk, l=(bh−3k)/2, e=1+bl,
    d=−ke−l, c=2k(d−l)−h.
Substitute to check the two constraints and recover the three coordinates; 2197 dyadic-rational controls from b,k,h∈[-6,6]. Thus X≅A³ by an explicit polynomial inverse, not merely assuming a locally trivial A¹-bundle.

The map to target chart is (ac,ad+bc,be) (the fixed third coefficient XY² is 1). Its generic degree is three because each simple marked root is a distinct source; at cubic with a double root only the other simple root remains. Differential is étale precisely away from marked-factor intersection. This recovers the historical map but is not a novel disproof.

**Higher-degree obstruction.** Consider degree n≥3, source P¹×P^{n−1}, target Sym^n(P¹)=P^n. Again remove R (marked root repeated, class (n−1,1)) and H' (class (1,1)). Let H have exact order n−1 contact at one point of the degree-n Veronese curve (not full osculation). For each p, H'(p,−) is a nonzero linear functional on Q; R(p,−) is also nonzero. They coincide up to scalar exactly at the contact point: H annihilates p² Sym^{n−2}, the (n−2)-osculating plane. This follows by writing Veronese derivatives of p^n as p^{n−j}q^j. Away from that one point, fibre complement of two distinct hyperplanes in P^{n−1} is A^{n−2}×G_m; at it the fibre is A^{n−1}. Local linear trivializations (choose independent coefficient rows) give class in Grothendieck ring:
    [X]= L * L^{n−2}(L−1)+L^{n−1}=L^n.
But Pic(X)=Z² / ⟨(n−1,1),(1,1)⟩ ≅ Z/(n−2). Both excluded divisors are irreducible projective bundles over P¹: R by evaluation, H' since the linear functional never vanishes identically. Smooth localization of divisor class groups proves the quotient. Hence for n≥4, X is NOT affine n-space despite equal motivic class and Euler characteristic. The joint normalization has a μ_{n−2} ambiguity: weights determinant n−2. The n=3 miracle is exactly the unimodular boundary case. For a generic transverse H, all p have two distinct walls, [X]=L^n−L^{n−2}; at full osculation one fiber is empty and the rest have two distinct walls, [X]=L^n−L^{n−1}. (These alternatives follow if H has no contact of order n−1, or has one order-n contact respectively.) No obstruction to other higher-dimensional Jacobian counterexamples.

Roots S406 two-sheet sign cover, S418 discriminant resolver, S415 integral normal form. Peer S5920's split Eisenstein chart exchange and S85 relative sign sheets both distinguish genuine global coordinates from aggregate classes. 
