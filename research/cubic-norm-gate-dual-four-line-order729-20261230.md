# Double projective-line gate: order 729 and the optimal affine-in-triple kernel

This extends the [order-243 nonsplit lift](https://github.com/eliottcassidy2000/each-problem/commit/8a10cf3f49c5fe2f685d9256c249b11ae7bcfd17) and [norm coset criterion](https://github.com/eliottcassidy2000/each-problem/commit/1ab4e641c0b2316cab798c4fb9a77e2d7f0f296c). It is a finite-group construction and sharp bound in the affine-within-triple grammar, not a global seeded scalar or a full-neutrality proof.

Let W=F3² rotate four triples by l=(x,y,x+y,x−y), and let U contain a plane with nonzero basis u,v. Put
    u_1=u, u_2=v, u_3=u+v, u_4=u−v.
For each i choose a linear m_i independent of l_i. On triple i set
    b_i(w,t)=(m_i(w)t+q_i)u_i,  t in F3,
where q=(q_1,...,q_4) ranges independently over F3^4. Summing over t gives zero, so all b lie in the required sum-zero translation bank. In the semidirect product action (w·b)_i(t)=b_i(t−l_i(w)), multiplication has law
    (w,q)(w',q')=(w+w', q+q'−(l_i(w)m_i(w'))_i).
It is a group of order 3^6=729, central kernel dimension four, and nonsplit because the commutator of independent w,w' is nonzero (each determinant l_i∧m_i is nonzero). It has exponent 3 since the quadratic number of repeated pair contributions is 3=0. Abstractly it is Heisenberg_3 × C3^3: the commutator image is one-dimensional, and the other three central coordinates split after a choice of basis and quadratic normalization of the cocycle.

## Every norm gate passes

For nonzero w exactly one triple i is fixed. There m_i(w) is nonzero, so the fixed three values form an affine line F3 u_i and their differences span that line. The residual belongs to im D_F, regardless of every q_j.

For w=0 the elements are pure translations constant on each triple with values q_i u_i. Their connecting image is the span of pairwise differences. The norm condition holds iff 0 belongs to the affine span of these four points. If not, there exists a linear functional A on U with A(q_i u_i)=1 for every i (choose a linear functional vanishing on the difference span and taking value one on the common nonzero quotient). In particular all q_i and A(u_i) would be nonzero. But the four u_i cover every one-dimensional subspace of their plane: the restriction of A has a kernel line there (or is identically zero). Thus at least one of the four A(u_i) is zero, contradiction. Every pure translation passes. Unlike the prior construction, no sum relation on q is needed: the four-line geometry supplies the missing affine dependence.

## Sharp upper bound within the affine-in-triple grammar

Consider any subgroup H of Btr ⋊ W projecting onto W, with every translation tuple in every element affine in t, b_i(t)=a_i+t v_i, and U-action identity. Each triple then has sum zero, and im D_F at nonzero w is exactly the span of the slope on its unique fixed triple, because all moved triple sums vanish. Suppose all elements pass the norm gate.

Let T=H∩Btr. Write C_i for the i-th coordinate projection of its subspace of triple-constant tuples. On any fixed triple i choose w∈ker l_i\{0} and a lift (b,w). Adding a triple-constant element in T leaves its connecting image unchanged. Since both residuals must be in the one-dimensional slope span, C_i is contained in that span, so dim C_i<=1.

In fact T has no nonconstant slope. For τ∈T with slope v_i≠0, choose w' with l_i(w')≠0. The tuple (w'−1)τ lies in T by conjugation and is triple-constant everywhere, with i-th component −l_i(w')v_i. Hence v_i∈C_i, which is precisely a nonzero line. For a lift of the nonzero w fixing i, its slope must lie in C_i and be nonzero. By adding a multiple of τ cancel that slope; this gives another lift of w with zero connecting image, yet addition of any triple-constant element carrying the nonzero C_i would then force a wrong residual. Contradiction. Thus T consists only of triple constants and has dimension at most Σ dim C_i<=4. The explicit double projective-line construction attains this maximum, so 729 is the exact largest subgroup order in this grammar surjecting onto W and passing the weak norm gates.

The upper bound is restricted to affine-in-t tuples in the ENTIRE subgroup. Arbitrary tuples over a triple are quadratic polynomials in t and their quadratic coefficient is read by the moved-triple sum; that larger grammar is not addressed here.

The projective four-line cover appears twice: in the parameter space it guarantees a fixed triple, and in the translation plane it guarantees that no linear functional can separate all fixed residuals from zero. This is the exact finite geometry behind the 3²→3⁶ increase. Full neutrality still fails at identity because V^F is nonzero, and an abstract finite Galois subgroup is not an arithmetic seeded-value construction.
