# Accumulated cyclic transport: one circuit shift decides the kernel

Extend [the arbitrary-shift injectivity theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798574678985179) to a structured family where gcd(n,k)>1 is allowed. Let G be a torsion-free abelian displacement group, let K have characteristic not dividing k, and let R=K[G]. Give the cyclic edges shifts e_i∈G and let T act by (Tw)_i=X^{e_i}w_{i+1}. Use the transport operator A=I+T+⋯+T^{k−1}. Thus the shift in its jth term is the sum along j consecutive edges, including full turns when j≥n. Let g=gcd(n,k), E=Σ_i e_i and h=X^E.

If E≠0, A is injective on finite-support words for every n and k. In fact
     
    det A = (1−h^(k/g))^g/(1−h).
     
Indeed T^n=hI and det(I−T)=1−h. The step-k permutation underlying T^k has g cyclic orbits, each with total weight h^(k/g). Hence det(I−T^k)=(1−h^(k/g))^g, and use (I−T)A=I−T^k. All written determinants are group ring identities; the quotient is interpreted in its fraction field. The displacement subgroup needed for any alleged finite witness and the shifts is finitely generated and free abelian, so the ring is a domain and a nontrivial monomial cannot be a root of unity. In particular nonzero E removes all the zero-shift modes, not just some of them.

If E=0, rescale the ith coordinate by X^{a_i} with a_{i+1}=a_i−e_i. The consistency around the cycle is exactly E=0, and this conjugates T to the ordinary cyclic shift P. If (I+P+⋯+P^{k−1})w=0 then subtract successive rows to get w_{i+k}=w_i, i.e. period g. On a period-g vector the row sum is (k/g)Σ_{j<g} w_j. This coefficient is a unit under the characteristic assumption, so the kernel is precisely the period-g words whose g entries sum to zero. It is free of rank g−1 over R, with a basis supported on differences of two residue classes.

This is an iff for accumulated edge shifts, not for independent shifts assigned separately to every term. In the independent-shift case, augmentation still gives a nonzero (n−g+1)-minor whenever char K does not divide k, so the fraction-field nullity is at most g−1, and zero shifts attain that upper bound. The result is a finite-support transport theorem; it does not assert that actual polygon trisections, tournament ports, or the sign-dependent Gilbreath boundary all have the accumulated-shift form.
