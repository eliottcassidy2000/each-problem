# Rooted tournament perspectives: degree-resolved Burnside and polarization
Transfer 1985 actual1721, [opus S582](https://github.com/eliottcassidy2000/math/commit/8d7e425689ea32750a64d6c2aa4737169bc9db28). The archived source recursion is correct. This supplies the entire root degree slice and quantifies exactly how the perspective quotient differs from the labeled picture. No claim that source-less tournaments are all regular or that a counting identity proves LRC.

Let T_n be the number of unlabeled n-vertex tournaments, and R_n(z)=Σ_{rooted iso classes} z^{outdeg(root)}. Put m=n−1. For a permutation σ with odd cycles lengths l_i define e(σ)=Σ(l_i−1)/2+Σ_{i<j}gcd(l_i,l_j). Then
    R_n(z)=1/m! Σ_{σ∈S_m, all cycles odd} 2^{e(σ)} ∏_i(1+z^{l_i}).
Proof: an even cycle cannot fix a tournament, because a half turn reverses an antipodal edge. Odd-order permutations have no edge reversals; each orbit of unordered edges has two orientation choices. Within a length-l cycle there are (l−1)/2 edge-orbits, and gcd(l_i,l_j) between cycles. A fixed root must orient toward either all or none of each cycle, giving the product. Weighted Burnside yields the formula.

Constant and top coefficients are T_m, the unique sink or source extension; coefficient1 and m−1 are R_m(1), by the unique named neighbor in the core. Coefficient2 for m>=2 counts marked unordered vertex pairs in a core tournament, equivalently marked directed arcs (orientation distinguishes the two endpoints of the chosen pair). Reversal gives palindromic coefficients. Some exact rows (n; root degree counts):
5: 4,12,16,12,4
6: 12,48,88,88,48,12
7: 56,296,704,928,704,296,56
8: 456,3040,8912,14720,14720,8912,3040,456
9: 6880,54256,188288,374896,467968,374896,188288,54256,6880
10: 191536,1716608,6847200,15948736,23902656,23902656,15948736,6847200,1716608,191536.
These agree with archived perspective totals for n<=6 and the T_n count via independent cycle-type sums. The source slice is not an identification of all non-source root perspectives with regularity: for instance even order has no regular tournament, but many non-source perspectives.

## Exact convex-order polarization
Under uniform rooted isomorphism classes (not labeled fair orientations), the root outdegree distribution is a positive mixture of Σ_i l_i B_i where B_i are independent fair bits conditioned on an odd cycle type; mixture weights proportional to 2^{e(σ)+number of cycles}. For every convex function φ, replacing l independent fair bits by one shared fair bit times l increases Eφ, by the chord bound on [0,l]; summing independent groups preserves convex order. Hence the rooted uniform outdegree convex-dominates Bin(m,1/2) at every order, and strictly increases variance if m>=3. Exact variance is (1/4) EΣ_i l_i² under the mixture. This is a general structural effect of the named root quotient, not a statement about a typical labeled tournament.

## Rooting deficit and exact first two correction shells
Write P_n=R_n(1). Burnside with a chosen fixed mark gives
    n T_n−P_n=1/n! Σ_{σ all odd} (n−fix σ) 2^{e(σ)}.
It is not the same deficit as T_{n+1}−P_n. Let E=C(n,2). Single 3-cycle loss is 2n−4, number 2 C(n,3); single 5-cycle loss 4n−12, number 24 C(n,5); two 3-cycles loss 4n−14, number 40 C(n,6). Therefore
    n T_n−P_n =
    2^E/n! [6 C(n,3)2^(−2n+4)
      +120 C(n,5)2^(−4n+12)+240 C(n,6)2^(−4n+14)
      + O(n^8 2^{−(14n−56)/3})].
Proof of remainder: if s denotes moved support, every edge meeting that support is in an orbit of length at least 3 (odd order, cannot be fixed when either endpoint moved). Hence loss >= (2/3)[s(n−s)+C(s,2)] = s(2n−s−1)/3. For s>=7 up to n/2 this rises by >=(n−2)/3 per unit; count of permutations <=n^s, additional moved weight <=n, so geometric sum bounded by first weight. For s>n/2 loss quadratic; n! possible permutations are negligible relative to stated error. This also proves T_n~2^E/n!, P_n~nT_n, so P_n/T_{n+1}~ n(n+1)2^-n, exponentially small. Also source-perspective proportion T_m/P_n~2^-m.

## Uniform first degree-profile correction
Set E_m=C(m,2), η=2 C(m,3)2^(−2m+4). At every d=0,...,m,
    [z^d]R_n(z) = (2^E_m/m!) C(m,d) [1+η r_d+O(m^5 2^{−(10m−30)/3})],
where r_d=[(d)_3+(m−d)_3]/(m)_3=1−3d(m−d)/(m(m−1)).
The proof is identity plus single3 cycle; each other term's coefficient is at most C(m,d), since allowed subsets are unions of cycles. The same support loss bound with first s=5 gives uniform relative error. Total sum has correction η/4 (single3 has two fewer independent bits). Upon normalizing probabilities, first relative excess above Bin(m,1/2) is η(r_d−1/4):
    r_d−1/4 = 3[(d−m/2)²−m/4]/[m(m−1)].
Thus the leading quotient bias is toward tails outside one binomial standard deviation. The exact convex-order result is independent of the asymptotic. This also yields Var(root degree)=m/4+η/4+o(η) by mixture (a single 3-cycle increases variance by 1; bound remainder variance by m²/4).

Three archive lenses: [S581 augmentation](https://github.com/eliottcassidy2000/math/commit/af92d8da76af6b1787f8d8f6ec50f43d8ebbb4e3), [S580 perspective translation carrier](https://github.com/eliottcassidy2000/math/commit/3171a2f1e1b6621576e07b032f5067fa39ea2f50), [S582 source slice](https://github.com/eliottcassidy2000/math/commit/8d7e425689ea32750a64d6c2aa4737169bc9db28). The marked receiver and named root matter; LRC realizability is still a separate geometric condition. Independent review of the Burnside, coefficient and asymptotic terms by arithmetic_bridges.
