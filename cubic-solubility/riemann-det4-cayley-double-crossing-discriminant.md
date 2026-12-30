# Determinant-four balanced chart has two distinct triple crossings with exact quadratic field

30 December 2026. Completes the open nonconstant case of [Lagrange's identity-matching gate](https://github.com/eliottcassidy2000/each-problem/commit/5ad1f667cadc871aa1821113b70b3b8926e55d3f). Hadamard independently obtained common-zero existence by a trace identity in Slack 1798645115.427889. The following cofactor proof additionally proves precisely two distinct torus crossings on the candidate line and their quadratic splitting field.

## Setup and exact determinant-four transformation

Let V be symmetric with diagonal t_0,t_1,t_2, offdiagonal 1, over a field of characteristic not 2. Assume det V=4 and t_i≠±1 (the latter from the established full-spark guards). The physical conics are obtained from
    M=Vᵀ O(q) V,     M_ii=2w_i²,     g_i=M_jk+2w_jw_k,
where O(q) has zero diagonal. The diagonal comparison map determining q is assumed invertible as in the actual chart. Write
    r_i=(1−t_i)/(1+t_i),    s_i=w_i/(t_i+1).
The determinant condition is t0t1t2−t0−t1−t2=2. Substitute t_i=(1−r_i)/(1+r_i), clear denominators, and it becomes
    −4(1+r0+r1+r2)=0.
Therefore the three Cayley coordinates have sum −1. None of the r_i is zero; none of r_i+1 is zero either.

## Cofactor computation supplies the two common zeros

All three g_i vanish exactly when the matrix
    M0=2(2 diag(w_i²)−w wᵀ)
is of the form Vᵀ O(q)V with O(q) zero diagonal. Indeed its diagonal is 2w_i² and its offdiagonal is −2w_jw_k, exactly the required simultaneous condition. Invert V; the zero-diagonal conditions on V⁻ᵀ M0 V⁻¹ are the three Heron quadrics
    Q_i = 2 Σ_j (adj(V)_ji w_j)² − (Σ_j adj(V)_ji w_j)² =0,
where the nonzero factor 2/(det V)² can be omitted. Invertibility of the diagonal comparison means the resulting q agrees with the original q(w).

Now det V=4 implies t_i(t_jt_k−1)=t_j+t_k+2, hence
    (t_jt_k−1)(t_i+1)=(t_j+1)(t_k+1).
The other cofactor entries simplify as well:
    (1−t_k)(t_j+1)=(t_j+1)(t_k+1) r_k.
Divide Q_i by ((t_j+1)(t_k+1))², then on the identity-matching line s0+s1+s2=0 its expression becomes
    h_i = 2(s_i²+r_k² s_j²+r_j² s_k²)
            −(s_i+r_k s_j+r_j s_k)².
At each of the three coordinate cuts of this line, the values of ALL h_i agree. For example at (0,1,−1), h_0=(r1+r2)²=(1+r0)², while h_1=h_2=(1+r0)². Cyclically the same holds at the other two cuts. A binary quadratic is determined by its values at three distinct projective points after fixing representatives; hence the three restrictions are exactly the SAME binary quadratic.

With s_j=u,s_k=v,s_i=−u−v, the common equation is
    (1+r_k)² u² − 2(r_i+r_j r_k)uv + (1+r_j)² v² = 0.
Its discriminant is exactly
    Δ = 16 r0 r1 r2.
Indeed write P=(1+r_j)(1+r_k); the cross coefficient is 2(P−2r_jr_k), and P−r_jr_k=1+r_j+r_k=−r_i. In characteristic not 2 all r_i nonzero, hence Δ nonzero. The two roots are distinct, and they lie off all three coordinate cuts because the checked values there are nonzero. Thus the actual conics g have **exactly two distinct common torus points on the identity-matching line**, not merely one unspecified common zero. This contradicts the transverse three-conic chart guard for every determinant-four diagonal triple, including the nonconstant case.

For conjugate diagonals over a cyclic cubic K/E, the line and degree-two crossing set descend to E by equivariance. The splitting field over E is exactly E(sqrt(N_K/E(r))) (interpreted as split if square): over K the discriminant above gives that class, and restriction of quadratic squareclasses from E to its odd-degree extension K is injective. This identifies the field of the two physical excluded crossings without numerical or resultant search. The assertion is about the two points on the line, not the complete intersection outside it.

## Exact replay

Across F_p for p=5,7,11,13,17,43, enumerate x,y nonzero, xy≠1, z=(x+y+2)/(xy−1); retain t_i nonzero and t_i≠±1. For every triple evaluate each normalized cofactor form at (u,v)=(1,0),(0,1),(1,1), compare all three coefficient triples, and check Δ=16r0r1r2. All 1,764 tests pass. At p43 an independent direct degree-four Macaulay computation on the det4 bank with invertible diagonal comparison gave ranks 12 or 13 only, consistent with the two forced common points (this supplementary calculation allowed more boundary parameters). No physical transitive Singer example manufactured.

In combination with the peer's [balanced transposition exclusion](https://github.com/eliottcassidy2000/each-problem/commit/5ad1f667cadc871aa1821113b70b3b8926e55d3f), the identity-matching positive line is now ruled out by the literal geometric guard, rather than mistaken for a descended witness. The original good-inert local theorem survives: only the dangerous nonrational triangle needed exclusion, while any remaining absolutely irreducible or rational-line member has a smooth point. Other gauges, bad primes, remaining permutations and global genus-one arithmetic are distinct tasks. No unconditional cubic algorithm follows.

Three archive lenses:
- [Binary broadcast quadratic tilt discriminant](https://github.com/eliottcassidy2000/math/commit/5a7868ccfe7b1331b23d23c2551b6427c553a886) turns a boundary comparison into an explicit quadratic; here the determinant-four constraint reduces a three-conic intersection on a marked line to one common binary form.
- [Balanced quintic wheels' common quadratic cancellation](https://github.com/eliottcassidy2000/math/commit/08836a65ba777e55d5f52a18513974cb89139adc) keeps the first shared residual term. Here equality of three restrictions is exact at a named interpolation bank, not asymptotic.
- [Binary-form discriminator](https://github.com/eliottcassidy2000/math/commit/d5d2b15a500910dd924a53a1d09aabc828951723) distinguishes the quadratic character from scalar degree. Here the discriminant literally prescribes the splitting field rather than merely an orientation analogy.
- The peer's [one-bit Cayley precision tariff](https://github.com/eliottcassidy2000/each-problem/commit/c557311c6a725a8567f186ee75d8fc2fbb848e31) is the complementary dyadic warning: this Cayley proof deliberately requires 2 to be invertible.
