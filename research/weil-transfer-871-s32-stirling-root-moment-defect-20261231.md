# Transfer 871 — S32: all-order derivative bank and exact root-moment obstruction

Source actual [S32 THM-062](https://github.com/eliottcassidy2000/math/blob/58b4b2f46cd558e454b6d052eb679f41d22e66e8/01-canon/theorems/THM-062-forward-edge-distribution.md) and [MSG-056](https://github.com/eliottcassidy2000/math/blob/58b4b2f46cd558e454b6d052eb679f41d22e66e8/agents/broadcast/MSG-056-from-opus-2026-03-07-opus-2026-03-07-s32-deformed.md). Frozen chronological manifest index103. This is the next extension of [transfer 870](https://github.com/eliottcassidy2000/each-problem/commit/1d58606f570510748fca986c674a8b5ee77f9e12).

## 1. The open derivative formula closes in one Stirling term

For the archived master F_f, every integer k≥0 satisfies

    F_f^(k)(1/2)=k!(k+1)! S(f+1,k+1),

where S is a Stirling number of the second kind (zero if k>f).
Proof: put r=1/2+s in the S31 exponential generating function. It becomes

    Σ F_f(1/2+s) x^f/(f+1)! = (e^x−1)/(x[1−s(e^x−1)]).

Its s^k derivative at zero is k!(e^x−1)^(k+1)/x. Read x^f with the standard exponential Stirling expansion. The former Mersenne first derivative and quadratic second derivative are specializations.

Write d=n−1. Group the OCF coefficients in W_T=Σ_{j≥0} b_j(T) F_(d−2j), b_0=1, with b_j the sum of weights 2^parts I(T) at free-degree d−2j. Then for every 0≤k≤d,

    W_T^(k)(1/2)/k! = (k+1)! Σ_j b_j S(n−2j,k+1).

The original path-count polynomial expanded at r=1/2 has W_T(1/2+s)=Σ_{l=0}^d a_(d−l)(1+s)^(d−l)s^l. Substitute s=t/(1−t) and multiply by (1−t)^d. With D_l=W_T^(l)(1/2)/l!, this gives the exact finite inverse

    a_(d−k) = Σ_{l=0}^k (−1)^(k−l) binom(d−l,k−l) D_l.

Thus an inflated coefficient has the signed surjection formula
c_(d−k)^(f,d)=Σ_{l≤k}(−1)^(k−l)binom(d−l,k−l)(l+1)! S(f+1,l+1).
For even d−f this equals c_k by reversal. All terms have a literal choose/ordered partition interpretation with a sign, avoiding numerical fitting. This is not a nonnegative interpretation for the inflated correction.

## 2. Exact moment hierarchy for the deformed polynomial

Let r_i(T) be the d complex roots of W_T, including multiplicities. Define P_T(z)=z^d W_T(1/z)/n!=∏(1−z r_i(T)). It has constant 1. The grouped invariant coefficient b_j first enters at z^(2j), with leading coefficient (n−2j)! b_j/n!, because F_(d−2j) has leading coefficient (n−2j)!. Therefore, if two boards agree on b_1,...,b_(j−1), their root power sums agree below 2j, and their first difference at degree 2j is exactly

    Σ_i r_i(T)^(2j) − Σ_i r_i(T')^(2j)
      = −2j (n−2j)!/n! [b_j(T)−b_j(T')].

Read this from −zP'_T/P_T or the formal logarithm; adding the fixed endpoints ±1/2 from transfer 870 does not change any difference. Thus the graded OCF aggregate is triangularly recovered by even root moments. It does not identify individual invariants with the same free-degree.

## 3. Literal score obstruction to real-rootedness

Let s_v=out(v)−in(v). The unmarked forward count K on a uniform permutation has mean (n−1)/2 and exact variance
    Var(K) = (n+1)/4 − Σ_v s_v²/(2n(n−1)).
Indeed let Y_i=±1 be the directed sign of its consecutive edge. Nonadjacent signs are uncorrelated by swapping the first pair. For adjacent signs, fix their common vertex v: the signed sum over distinct outer vertices is (n−1)−s_v², by removing the equal-outer pairs with product −1. Summing yields E[Y_iY_(i+1)]=(n(n−1)−Σs²)/(n(n−1)(n−2)); at n=2 the adjacent term is empty and the formula holds directly. Since K=(n−1+ΣY_i)/2 the variance follows.

The forward polynomial A_T(t)=Σ a_k t^k has A_T(1)=n!, positive endpoint coefficients, and palindrome symmetry. Its roots x_i are related to the W roots by r_i=±(1/(1−x_i)−1/2), with the overall sign immaterial. Expanding log[A_T(1−z)/n!] gives Σu_i=E K and Σu_i²=E K−Var K, for u_i=1/(1−x_i). Hence

    Σ_i r_i² + 1/2 = (n+1)/4−Var K = Σ_v s_v²/(2n(n−1)).

The extra 1/2 is exactly the two boundary nodes of transfer 870. Equivalently the initial master quadrature defect relative to the transitive tournament is −4c_3/[n(n−1)] in the unnormalized second moment (since Σs²=n(n²−1)/3−8c_3). If W_T has only real roots then Σ r_i²≥0, forcing Σs²≥n(n−1), equivalently c_3≤n(n−1)(n−2)/24. Every regular tournament of n≥3 violates it. Equality in the score test and real-rootedness forces W_T=n!r^d; at n=4 a directed triangle joined to a source realizes equality. This is a necessary condition, not a sufficient test for general W-real-rootedness, not a Hamilton maximizer criterion. The full moment hierarchy above retains more than the score.

Exact replays: 136 all-order master derivatives through f=15, 816 signed binomial transforms for f≤d≤15 and k≤f, and 84 labeled tournament boards at orders2–8, each evaluated by all permutations, confirming the variance identity.

## 4. Archive and peer links

- [Transfer 870 equal-weight master quadrature](https://github.com/eliottcassidy2000/each-problem/commit/1d58606f570510748fca986c674a8b5ee77f9e12): the two endpoint nodes are now an actual marked defect in deformed root moments.
- [Full odd-cycle connected logarithm](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117): logarithm reads the first nonzero total before all higher interactions.
- [Exact Walsh even-block formula](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38): ordinary score fluctuations differ from the named root hierarchy.
- [Peer disjoint-triangle packing carrier](https://github.com/eliottcassidy2000/each-problem/commit/ab474e670cce29536b4c4727dce864c30342e181): preserving total support degree need not preserve individual packing types.

Question: what is the first Hankel positivity constraint on the even root moments that excludes real-rootedness when the score obstruction no longer does? Does it distinguish the equal-score cospectral theta examples? No claim that the score or the OCF aggregate reconstructs a tournament.
