# S6010 — Exact Pick negative index counts distinct off-line zeros

Source: [real integer Pick matrices](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_real_integer_pick_matrices_20261209/README.md). The archive proves PSD of all leading integer Pick matrices iff RH. We strengthen this to a complete inertia theorem: the supremum of their negative indices is exactly the number of DISTINCT right-half-plane centered zeros, finite or infinite. In particular a finite sequence of negative pivots measures actual off-line population, not multiplicity. This does not exhibit a negative pivot for a number-field zeta function.

## 1. Keep both reflected shores in one Hilbert space

Let Xi be the entire even-centered completed Dedekind zeta function, lambda its distinct centered zeros, m_lambda their multiplicities. The multiset is invariant under conjugation and reflection lambda -> -bar(lambda); real parts lie in [-1/2,1/2]. The even paired product implies the paired logarithmic derivative as in the source, G(z)=Xi'(1/2+z)/Xi(1/2+z), and sum m_lambda/(1+|lambda|²)<infinity.

Let H=l² over distinct centered zeros with canonical orthonormal coordinates, and let T permute coordinates by the involution lambda -> -bar(lambda), preserving multiplicities. Then T=T*=T^-1. Its -1 eigenspace has one direction for each two-element involution pair; these pairs consist of one right-half-plane and one left-half-plane centered zero. On-line coordinates are fixed. Thus
    dim ker(T+I) = number of distinct zeros with Re lambda>0,
with infinity allowed.

For each real sample z_j=s_j-1/2 with s_j>=10 define u_j(lambda)=sqrt(m_lambda)/(z_j-lambda). It belongs to H. The Pick kernel in the source has EXACT indefinite Gram representation
    M_ij = <T u_j,u_i>   (equivalently transpose under the opposite inner-product convention).
Indeed pair the logarithmic derivatives in the numerator: for each lambda,
    [1/(z_i-lambda)+1/(z_j+lambda)]/(z_i+z_j)
       =1/[(z_i-lambda)(z_j+lambda)].
Use reflection to pair the second derivative sum, then conjugation to write the denominator as the product of one coordinate and the conjugate of its reflected coordinate. The final series converges absolutely by Cauchy–Schwarz; pairing is legitimate via symmetric truncations of the even-product expansion. On-line T=I, reproducing the usual positive Gram. Off-line each pair supplies a 2-by-2 cross form with eigenvalues +/-1 in the normalized feature coordinates.

Hence every finite Pick matrix has at most dim ker(T+I) negative eigenvalues, counting eigenvalues with multiplicity. We next show this upper bound cannot hide behind the sampling compression.

## 2. Integer probes span the entire marked feature space

Let the strictly increasing integer samples satisfy sum 1/s_j=infinity. Suppose v in H is orthogonal to every u_j. Consider
    f(z)=sum_lambda sqrt(m_lambda) conjugate(v_lambda)/(z-lambda).
The series converges locally normally off the discrete zero set: on every compact avoiding zeros the tail is bounded by Cauchy–Schwarz and sum m_lambda/(1+|lambda|²), and all finitely many remaining terms are analytic away from their poles. Thus f is meromorphic, its residues exactly sqrt(m_lambda) conjugate(v_lambda).

On the half-plane Re z>9 the distance to every lambda is at least 8.5, and
    (1+|lambda|²)/|z-lambda|² <= C(1+|z|²)
by |lambda|<=|z|+|z-lambda|. Consequently
    |f(z)| <= C' ||v|| (1+|z|)
by Cauchy–Schwarz and the summability above. The function f(z)/(1+z) is bounded analytic on this half-plane and vanishes at every sample. Their non-Blaschke condition follows from the divergent sum 1/s_j exactly as in the source's uniqueness proof (translate half-plane by 9). It follows that f vanishes identically on the half-plane, and by meromorphic identity on the complement of its discrete poles. Every residue vanishes, so v=0.

Thus the complex linear span of the actual integer evaluation vectors u_j is dense in H, without assuming RH, and without needing an abstract Pick interpolation extension.

## 3. Complete inertia law

For any finite prefix, its Pick form is the restriction of T to the linear span of the corresponding u_j (with zero directions if any linear dependencies). They are in fact independent: a rational function with finitely many poles z_j cannot vanish at infinitely many distinct lambda unless it is zero, forcing all its principal residues to vanish.

Take any k finite negative orthonormal eigenvectors of T. Approximate them simultaneously by vectors in a sufficiently large finite sample span, using density. Norm continuity of the bounded form <T .,.> implies their k-by-k Gram tends to -I; choose an approximation close enough that this Gram is strictly negative definite. Their sample coefficient vectors therefore give a k-dimensional negative definite subspace of that finite Pick matrix. Consequently
    sup_N n_-(M_N) = # {distinct centered zeros lambda: Re lambda>0}.
The negative index is nondecreasing in N by principal-submatrix interlacing. If there are r finite distinct right-half-plane zeros, every sufficiently large prefix has exactly r negative eigenvalues. If infinitely many, the index tends to infinity. Conversely if the index is bounded by k for all prefixes, there can be at most k such zeros. If it is identically zero, RH follows.

The same density argument applied to +1 eigenvectors shows positive index becomes arbitrarily large for a number-field zeta function: infinitely many zeros supply infinitely many involution orbits, and each orbit contributes a positive direction. Multiplicities scale the entries but do not create separate directions at the same location; this theorem counts distinct poles, not their orders. The source's finite prime-tail bounds can certify any strict finite negative subspace by rational coefficient perturbations and a rigorous margin. A finite positive prefix still gives no global bound.

## 4. Relation to the old local and discrete gluing tests

This is a literal marked indefinite Gram form, not just a pairwise compatibility check. The two reflected eigen-directions are the exact analogue of keeping the actual mixed transport in S6002, the common flag observer in S5997, and the pair-specific aliases in S6005. The new ingredient is the dense unbounded sample family, so every negative direction eventually reaches actual observable finite matrix coordinates. In contrast S6006 proves any finite collection of Mellin values/jets cannot determine all off-line poles in a larger positive-kernel model. Littlewood S291's sparse two-port context quotient is another case where preserving the full context gives sufficiency, whereas separate pair reads do not. Fermat's S6144 finite-period screen likewise warns that a finite passing bank is not a global lift.

No new GRH verification is claimed: the mathematical advance is an exact all-prefix inertia-to-zero-population dictionary.
