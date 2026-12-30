# A nonsplit order-27 subgroup passes the four-triple norm gate

This answers the nonsplit question left by [1ab4e64](https://github.com/eliottcassidy2000/each-problem/commit/1ab4e641c0b2316cab798c4fb9a77e2d7f0f296c). It is an abstract subgroup of the actual finite group (29) with the indicated weak local norm gate. It does NOT give a rational seeded family or preserve all Selmer conditions.

Let U be any nonzero F3-vector space (in the source it has even dimension >=4), choose a nonzero u∈U, and let W=F3² act on four named triples by the linear forms

    l_1=x, l_2=y, l_3=x+y, l_4=x-y.

Label positions on each triple by t∈F3. The translation bank is Btr={b∈U^12:Σ b_i=0}. The W action on it is (w·b)_i(t)=b_i(t−l_i(w)); its action on U is trivial.

## 1. Explicit construction

Choose signs e_i∈F3^× not all equal, e.g. (1,1,1,−1). For each i choose a linear form m_i independent of l_i with

    l_i(w)m_i(w')−l_i(w')m_i(w) = e_i det(w,w').

Write v_i(w)=(a_i(w,t))_{t∈F3}, with

    a_i(w,t)= [ m_i(w)t − (1/2)m_i(w)l_i(w) ] u.

All these tuples have sum zero on each triple because 3=0 and Σ_t t=0. Define c∈Btr by c_i(t)=e_i u, constant on each triple. It is W-invariant. The subgroup is

    H = { (v(w)+z c,w) : w∈W, z∈F3 }.

In the semidirect product the multiplication is (b,w)(b',w')=(b+w·b',w+w'). Direct subtraction of v(w+w') gives on triple i

    v_i(w)+w·v_i(w')−v_i(w+w')
       = (1/2)[m_i(w)l_i(w')−m_i(w')l_i(w)]u
       = −(1/2)e_i det(w,w')u.

Thus H is a subgroup, its law in (w,z) coordinates is (w+w',z+z'−det(w,w')/2), and the commutator is −det(w,w') c. It has order 27 and exponent 3, and its translation subgroup is precisely the line <c>. It is a nonsplit central extension of W by that line: any section would need commuting lifts of independent w,w', which is impossible by the commutator formula. This is the Heisenberg/extraspecial group of order 27 (not the split semidirect subgroup excluded in the peer's note).

## 2. EVERY element passes the two weak gates

Use the peer's exact norm criterion at a fixed branch i: b_i(t) must belong to im D_F in U_F. Here the U-action is identity, so U_F=U.

For nonzero w exactly one triple is fixed, i(w), because the four lines ker l_i partition the nonzero vectors. On that triple m_i(w)≠0. The three fixed-label translations a_i(w,t)+z e_i u run through the entire affine line F3 u. Their differences span F3 u. Differences of two fixed labels are invariant augmentation classes, so im D_F contains F3 u, and in fact equals it because every translation is a multiple of u. Thus all fixed-label residuals vanish.

For w=0 the element is pure translation zc. All branch labels are fixed, and the coefficients e_i are not all equal. If z≠0, differences between labels in triples with different e_i span F3u, so again im D_F=F3u. The residual vanishes at every fixed label. For z=0 the element is identity and both residual and D_F are zero. Therefore H passes the rational branch and marked norm existence gates on every element.

The signs must NOT all agree. If they did, c would be a forbidden nonzero diagonal translation at w=0. In this construction, the unequal commutator coefficients are what make the pure translation gate pass; this is not captured by permutation data alone.

## 3. Direct implication for the residual-field picture

H embeds in the full semidirect group (29) by identity first-branch and symplectic projections, and the indicated W permutation action on the second branch set. It therefore has an abstract fixed field of its own in the joint Galois field. This is a finite-group realization of the weaker point/norm conditions at all good Frobenius classes in H, even with a nonzero translation kernel. Every conjugate of an element retains the same gate conditions by their geometric definitions.

It does not pass the full neutral Selmer gate: at identity the first V^F has full dimension, so a ramified twist changes the first local Kummer subspace. Nor does it prove an arithmetic construction with all extra prime divisors in H; the earlier general rational-grammar obstruction persists. This answers the particular nonsplit classification question constructively rather than inferring that all lifts are forced to be pure permutations.

The group order 27 is also the first nontrivial central extension of the elementary abelian four-triple chart by a one-dimensional translation kernel. It connects the 3² noncoordinate hyperplane cover directly to a 3³ Heisenberg layer. The precise mechanism is a signed alternating form, not numerological coincidence.

Sources: [Astra (29), §10.2](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex), [exact norm-coset gate](https://github.com/eliottcassidy2000/each-problem/commit/1ab4e641c0b2316cab798c4fb9a77e2d7f0f296c).
