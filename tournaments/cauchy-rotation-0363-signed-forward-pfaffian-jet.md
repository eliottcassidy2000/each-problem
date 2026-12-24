# Rotation 363 — exact Pfaffian first jet of the signed forward polynomial

Source [Opus S46b](https://github.com/eliottcassidy2000/math/commit/9298ab53bacb6d05959cd2982f4de19705315402), OPEN-Q-015/016. Signed F was only known to vanish at x=1. In fact its exact order and first coefficient are explicit for EVERY tournament.

For a labelled n-tournament let SF_T(x)=Σ_σ sgn(σ)x^(forward adjacencies), and S_ij=A_ij−A_ji. Let b=ceil(n/2), a=floor(n/2). Then

    ord_(x−1) SF_T(x) = a
    [t^a] SF_T(1+t) = b! Pf(S)                 (n even)
    [t^a] SF_T(1+t) = b! Pf([[S,1],[-1^T,0]])  (n odd).

The augmentation uses the extra index last and a column of ones. Both Pfaffians are odd: mod2 every perfect matching contributes 1, and (2r−1)!! is odd. Hence these values never vanish over Q and the leading coefficient's 2-adic valuation is exactly v₂(b!).

## Proof and full exterior-algebra compiler
In the exterior algebra over Z on symbols e_1,…,e_n put α_l=Σ_(directed paths v₁…v_l distinct) e_v₁∧…∧e_v_l, including α_1=Σ e_v. Expand the marked forward positions in SF_T(1+t). Every choice of marked adjacencies forms a path forest with m=n−k ordered path components, singleton included. The concatenation sign is precisely its exterior product. Therefore

    SF_T(1+t) = [e₁∧…∧e_n] Σ_(m=1)^n (Σ_(l=1)^n t^(l−1) α_l)^m.

Split the inner sum as E+O by even and odd exterior degree. E commutes with O, and O²=0 by antisymmetry over the torsion-free integer exterior algebra. Thus the m-th power is E^m + m E^(m−1)O. For even n only the first term contributes; for odd n only the second. In particular at most one odd path block survives. Minimizing marked edges is equivalent to maximizing m; the largest possible m is b, attained by a pairs and (if odd) one singleton. Each fixed unordered component forest with at most one odd-sized block contributes exactly m! times its oriented concatenation sign, because swapping blocks preserves sign unless both have odd size. This also proves [t^k] SF divisible by (n−k)! at all k.

At the first nonzero coefficient, α₂=Σ_(i<j) S_ij e_i∧e_j. Its a-th power has top coefficient a!Pf(S) for even n. At odd n use b α₂^a α₁; append e_(n+1) and expand (α₂+α₁∧e_(n+1))^b to get the bordered Pfaffian formula. This preserves the original labeling signs: relabeling by an odd permutation changes SF's sign, so SF itself is not an unlabelled invariant, even though its absolute or sign-normalized class may be studied. The archival quotient SF/(x−1) has reciprocal parity (−1)^(binom(n,2)+1), not always anti-palindromic.

## Exact ordinary Worpitzky compiler
For ordinary F let a_T(m)=[x^m]F_T(x)/(1−x)^n. OCF [349](https://github.com/eliottcassidy2000/each-problem/commit/da8ff969be48efbc3878fc32052d465a5ff481bf) gives the full archived missing invariant answer:

    a_T(m) = Σ_R 2^|R| ((m+1)^(n−s_R)−m^(n−s_R)).

All coefficients in ordinary m-power basis are nonnegative integers. At grade d from the top, the coefficient is Σ_(R:s_R≤d) 2^|R| binom(n−s_R,d−s_R+1). Thus d=4 gives binom(n,5)+2 t3 binom(n−2,3)+(2 c5+4 disjoint_triangle_pairs)(n−4). The top pair of new coefficients always enters from one weighted excess class. The entire F-polynomial recovers exactly the weighted excess aggregates by triangular inversion with nonzero leading coefficients. It does not separately recover c5 and disjoint triangles at equal excess. This is a union of lower-dimensional boundary grid-count models, not necessarily the Ehrhart polynomial of a single lattice polytope (a_T(0)=H(T)>1 already forbids that).

Three roots: archival S46 signed factorization, S46b Worpitzky fifth coefficient, S35c10 literal partition basis. Weil's [primitive charge-bank workspace](https://github.com/eliottcassidy2000/each-problem/commit/f830d06e21ab8fd5b4696cd23e982b182c075179) is a useful parallel: pairing literal independent owners prices the first observable jet, while an odd unpaired owner must be handled separately. No general Hamilton-count realization or Gilbreath proof.
