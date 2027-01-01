# A prime square at one end: exact loop-component asymptotics in Euler's residual graph

For N≡3 mod 8, put a candidate edge between primes p,t>√N/2 when N=a²+2pt with a>0. Include loops p=t. Count components summed over 0<N≤X, not distinct N. This adds a different-dimensional stratum to the [fixed length path theorem](https://github.com/eliottcassidy2000/each-problem/commit/100026f67d7f2d27d30a4395dddd54fbe880dea8).

**Theorem.** Fix h≥0. Components consisting of a loop and exactly h ordinary edges have count asymptotic to

    C_h X/(log X)^(h+1).

If each of their h+1 root labels a must be prime, the count is asymptotic to

    C'_h X/(log X)^(2h+2).

Both constants are strictly positive. For h=0 they are respectively π/(8√2) and π/(2√2). A prime label does not mean a prime residual: all the residuals here are composite.

## No root multiplicity or orientation factor

For a prime p in the graph every incident root is odd and lies strictly between 0 and 2p. Mod p there are at most two roots of a²≡N; among the odd integers in this range each residue has at most one representative. Two different roots must sum to 2p. (The prime 2 is excluded by N≡3 mod 8.) Thus a loop consumes one of at most two labels. The [ordinary forest](https://github.com/eliottcassidy2000/each-problem/commit/6c91e1e209bc591d8beb446289e75c394e627d6d) has only paths. To follow one starting at a loop set (a₀,p₀,p₁)=(a,p,p) and apply

    S(a,p,t)=(2t−a,t,p+2a−2t).

It preserves the target and the sum. For R(a,p,t)=(a,t,p), RSR=S⁻¹. A second loop after j steps would make S^(2j) fix the start, since both loop states are fixed by R. On the plane of zero sum S has eigenvalues −2±√3, so this requires a=p, a fixed state with no ordinary continuation. Thus the loop orients its own component. In particular no endpoint reversal factor is needed.

## Constants from an interval and a line count

Require the h+1 different site forms p₁,…,p_{h+1}, optionally also a₀,…,a_h. Denote this list by F and its length by m. They are homogeneous linear forms in (a,p), all 1 at (1,1); so proportional forms would be identical. At (−2,1) the values of p_i are u₀=u₁=1, u₂=−5, u₃=19,… satisfying u_{i+2}=−4u_{i+1}−u_i. After the initial equality these are odd, alternating, and strictly increasing in absolute value. The roots are −u_i−u_{i+1}, even and distinct: first −2 then 4,−14,… with increasing magnitude by the recurrence. This separates all forms, including at h=0 with the single repeated site listed just once. Incidental extra equalities on proper lines can be discarded for O_h(√X) tuples.

Take the area A of the positive domain N=a²+2p²≤1, with a_i>0 and p_j>√N/2 for all indicated indices. It is bounded and contains a neighborhood of a small positive diagonal point. To compute it in one variable set a=s(1−2z), p=s(1+z), s>0. The Jacobian is 3s, and N=3s²(1+2z²). Let I_h be the intersection of

    1−(u_i+u_{i+1})z>0                   (0≤i≤h),
    1+u_j z>√(3+6z²)/2                  (1≤j≤h+1).

Each condition is an interval by concavity of the difference in the second line. Thus A is the integral of 1/[2(1+2z²)] over this one interval. For h=0 this is half the positive quadrant of the ellipse after scaling p by √2.

For each odd prime ℓ let d_ℓ be the number of distinct kernel lines of the forms mod ℓ. Then the relevant constant is

    2^m · A · (2^m/4) · ∏_{ℓ odd} [(ℓ−1)(ℓ+1−d_ℓ) / (ℓ² (1−1/ℓ)^m)].

Indeed each kernel contains ℓ−1 nonzero points, the diagonal is admissible and d_ℓ=m outside finitely many primes, so the product converges positively. The initial coordinates must both be odd, which suffices for N≡3 mod 8 and makes all later forms odd. This costs 1/4 with local prime multiplier 2^m. At h=0 the odd factors are all one in both versions.

## Justification of the asymptotic

Apply the finite-complexity [Green–Tao theorem](https://arxiv.org/abs/math/0606088) with the [orthogonality](https://arxiv.org/abs/0807.1736) and [inverse](https://arxiv.org/abs/1009.3998) inputs, on the odd translate of 2ℤ². The real sector is convex (disk in scaled coordinates intersected with linear and norm inequalities); the substitution is invertible at odd primes. The nonproportional parts ensure finite complexity for fixed h. Higher prime powers in one form contribute O_h(X^(3/4) log^(m+1) X) even with weights by fixing that value. Tuples on which some required form is below √X/log^(2m+4) X cost O_h(X/log^(2m+4) X) before weights, since each value imposes a line. On the remainder each log is asymptotic to (log X)/2 uniformly, explaining the first 2^m.

This counts initial segments. Extension beyond the required end needs one additional prime site p_{h+2}; impose positivity but no primality condition on the new label. The same argument gives an extra inverse log, so exact components have the same main term. If a=p, count the isolated loop when appropriate; these exceptional points cost only O(√X).

## Disjoint ownership and moving windows

On one such component let M_j count matchings on j ordinary edges with weight x per chosen edge: M₀=1, M₁=1+x and M_j=M_{j−1}+xM_{j−2}. With loop weight y the full polynomial is M_h+y M_{h−1} for h≥1, or 1+y at zero. This is selection without reusing a prime, counting a loop as occupying its one site. Multiply over components to retain joint disjointness. The unmarked edge total alone does not determine this polynomial.

Finally λ=2+√3 gives |u_{h+1}| ≫ λ^h by the recurrence. The last site p_{h+1}=s+u_{h+1}(p−a)/3 is bounded by √N and s=(a+2p)/3 is O(√N). For h≥1 we have 0<|p−a| ≪ √N λ^(−h). Thus at most O(X λ^(−h)) such initial segments occur, uniformly even with h growing, by counting p and nonzero integral differences. In particular h≤(log N)/(2 log λ)+O(1). This last estimate drops all prime savings and does not give a prime witness for each target.
