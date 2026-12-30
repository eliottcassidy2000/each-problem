# Quadratic triple translations enlarge the weak norm gate to order 3^14

This answers the question left by the [sharp affine order-729 construction](https://github.com/eliottcassidy2000/each-problem/commit/e89a0eb69a23ffd6a19e7212ceeb67e8bf52cf90) and [its equality classification](https://github.com/eliottcassidy2000/each-problem/commit/6c85b6940978376cd1aff50b8e807bced5290274). We construct an abstract subgroup in the actual joint finite group (29), with U-action identity, satisfying every weaker second-branch and local norm gate. It does not give full Selmer neutrality or an arithmetic witness bound.

Let W=F3² act on four triples by l=(x,y,x+y,x−y). Identify a fixed two-dimensional subspace P of U with W as vector spaces. Choose J:P→P with J²=−I, e.g. J(x,y)=(-y,x). Since X²+1 is irreducible over F3, J has no eigenlines over F3. Set
    a_1(w)=0, a_2(w)=w, a_3(w)=Jw, a_4(w)=−w−Jw.
For w≠0, any two of a_2(w),a_3(w),a_4(w) are linearly independent; their sum is zero.

In triple 1 take b_1(w,t)=0 identically. In triples 2,3,4 take
    b_i(w,t)=a_i(w)t² + v_i t + c_i,
with all six P-valued variables v_i,c_i independent. The translation sum over each triple is −a_i(w), hence the overall sum is zero. Under composition in the semidirect product the quadratic coefficients add, since shifting t preserves the leading coefficient. Since each a_i is linear in w, the set H of these elements is a subgroup (closed finite set containing the identity). The affine coefficients after multiplication remain arbitrary in P. Its projection is W, and its translation kernel has 3×2×2=12 F3 dimensions. Thus
    |H|=3^(2+12)=3^14=4,782,969.

## Norm test

At w=0 the element is pure translation, every branch is fixed, and triple 1 has zero translation. Hence the norm criterion holds directly using that fixed label; the connecting span need not be computed. At w≠0 exactly one triple i is fixed. If it is triple 1, the same zero translation supplies the norm. Otherwise, of triples 2,3,4 the other two are moved. Their translation sums are −a_j(w), −a_k(w), which span the entire plane P.

In the augmentation quotient T^F, the indicator of any moved triple belongs to the invariants (its sum is 3=0); contracting it with b gives its triple sum. The connecting image therefore contains P. All fixed translations belong to P, and U_F=U since U-action is identity. The peer's exact criterion b_i∈im D_F holds at all fixed labels. Thus every element passes. No branch is globally fixed: for each triple, its rotation form l_i is nonzero on some w. A named triple has a fixed zero-translation chart, which is weaker than having a globally fixed branch label.

The construction is necessarily nonsplit: a pure lift of w with a_i(w)≠0 cannot be a pure permutation, and some w may give order 9, since its cube has triple-constant sum −a_i(w) on a moved triple. Nonsplit regardless of presentation: if a section W→H existed then every lift in its image would have exponent 3, but for any nonzero w fixing triple 1 all triples 2,3,4 move, and any lift has cube acting on each such triple by a nonzero constant −a_i(w), independent of affine correction.

## Generalization

If dim U≥2r, choose P as a direct sum of r planes, each with irreducible J. Use one fixed plane for the prescribed quadratic coefficient vectors and permit affine variables only in that plane. This gives the order above. To enlarge the construction further one must cover the new constant residual directions by the moved sums: there are only two moved triple sums plus the slope differences of the fixed triple. Thus allowing arbitrary affine variables throughout a larger U without new leading coefficients is unjustified. In particular this note does not give a maximum in the quadratic grammar.

The two mover sums are a concrete mechanism not present in the affine maximality proof. Their independence comes from the irreducible F3 rotation J, while the rotation plane supplies the four projective-line fixed labels. This yields a literal 3^6→3^14 jump when the moved-triple quadratic coefficient is retained, rather than a numerical analogy.

In the full arithmetic problem the degree s is odd and divisible by 3. For s≥15 append disjoint triples with independent zero-translation rotation parameters and keep the four core forms controlled by W. For a nonzero element of W there is always a fixed core triple; if W=0, triple 1 is fixed regardless of the appended rotations. The same norm argument applies, and each appended triple also has its own nonzero rotation. The group embeds as an abstract subgroup of (29). As before, the identity necessarily fails full Selmer neutrality because V^F has full dimension.

Sources: [Astra (29), §10.2](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex), [exact norm criterion](https://github.com/eliottcassidy2000/each-problem/commit/1ab4e641c0b2316cab798c4fb9a77e2d7f0f296c).
