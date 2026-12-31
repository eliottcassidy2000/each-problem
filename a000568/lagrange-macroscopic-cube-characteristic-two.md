# Characteristic two: the same macroscopic cubical Betti law

This fills the field gap of the [macroscopic truncation proof](https://github.com/eliottcassidy2000/each-problem/commit/a7203292e64e0e7013f2bead9b247bdd7c1315c9). Keep its exact induced-cell convention, u=(m−r)/m, u²n/log n → ∞, 2≤r<m. The same asymptotic for the increment holds in characteristic two, for ordinary and converse-merged boards. It suffices to prove this over F₂. The two group operations require different arguments.

Put F_i=binom(m,i) 2^(m−i), S_i=F_i/n!, and call an error negligible at i if it is at most S_i times a superpolynomially small factor in n. In the estimates below we may work uniformly for 0≤i≤m−(m−r)/2+2 by §§1 and 3 of the linked proof. Consecutive S_i have ratios bounded in both directions by a polynomial. As in §2 it suffices to work with algebraic chain coinvariants and allow negligible errors at r.

## 1. The ordinary quotient by relabeling

Let C be the labelled cube chain complex, D its S_n-coinvariants. In degree zero of one coordinate use v₀ and d=v₁+v₀, with ∂edge=d. Filter by **at least** j active coordinates, counting edges and d's but not v₀'s. The group preserves this decreasing filtration: a reversed coordinate replaces v₀ by v₀+d and fixes d. Thus the associated graded simply permutes active sets J. Boundaries preserve J exactly.

There is a degreewise surjection of complexes

    (gr C)_{S_n} → gr D.

Indeed a filtered representative gives the target class, and group differences die there. This need not be an isomorphism. However in degree i the domain has dimension S_i plus negligible error: on free orbits of J one gets binom(|J|,i) dimensions per orbit, and the total exceptional weighted orbit count is negligible by the active-subset estimate of §3. The target has dimension **at least** S_i: the original face basis is permuted, even when signs reverse, and every orbit has size at most n!. Thus the surjection kernel is negligible.

Let R_i be the labelled i-boundary rank. On free J-orbits the graded domain boundary has rank R_i/n! up to negligible error, since each J-complex is the same exterior contraction in characteristic two, and discarding all exceptional J costs at most their chain dimensions. Passing to gr D loses at most the tiny target kernel in degree i−1. Finally the unfiltered boundary has rank at least its associated graded rank by block triangularity. Hence

    rank ∂_i(D) ≥ R_i/n! − negligible.

The adjacent lower bounds and ∂²=0 also give the matching upper bound and negligible homology of D in this range: R_i+R_(i+1)=F_i in positive degree, and F₀−1 at degree zero. The single endpoint term is negligible. This uses neither exactness of coinvariants nor division by a group order in F₂.

## 2. Residual converse

Let σ act by converse on D. For a σ-module W write N=1+σ, N²=0 and

    t(W) = dim ker N/im N = dim W − 2 rank N.

In a short exact sequence of σ-modules, any one t is at most the sum of the other two by the homology exact sequence of the repeated N-differential. On the permutation basis of D_i, t(D_i) counts exactly the self-converse face orbits. Their number is (1/n!) sum_{g in S_n} #Fix(gσ), by counting witnesses over each orbit. This is negligible by the fixed-bit mismatch estimate of §1 of the main note.

Write B_i,Z_i,H_i for boundaries, cycles and homology of D. From the two short exact sequences involving Z_i we obtain

    |t(B_i) − t(B_(i−1))| ≤ t(D_i) + dim H_i.

Thus t(B_(r−1)) is negligible at r. Here are the summation details, needed because S_i can be much larger in the middle:

* If r is at or before a mode of F_i, sum upwards from B_(−1)=0. Every visited S_i≤S_r.
* If r is past the mode, sum downwards from j=floor((m+r)/2). The intermediate S_i≤S_r. The trivial endpoint bound t(B_j)≤dim D_j is negligible at r because F_j/F_r is superpolynomially small: F_(i+1)/F_i=(m−i)/(2(i+1)) is at most one past the mode, and at most 1/2 for i≥m/2. Since r≥m/3−1, the last Ω(m−r) factors before j satisfy the latter bound.

On D/N D, the image of the r-boundary maps onto N B_(r−1) by applying N. Its rank is therefore at least

    (dim B_(r−1) − t(B_(r−1)))/2 = R_r/(2n!) + negligible.

The merged chain dimension is (dim D_i+t(D_i))/2. Adjacent ranks again give the matching upper bound. Thus the full coinvariant kernel has the same leading fraction as in odd characteristic. The clean-face comparison now proves in **every field**

    β_r(Y_r)−β_r(X) ~ (m−r)/(m+r) · F_r/|G|.

This is an asymptotic rank result, not a torsion-free assertion. An exact characteristic-two orbit basis split would be false in general: already on one flipped interval the unsigned edge is fixed and its two boundary vertices coincide in coinvariants. The filtration loss and the N-homology loss have to be bounded, not set equal to zero.
