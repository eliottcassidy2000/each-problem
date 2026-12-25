# Exact Bernoulli–OCF cumulant jet

Historical [S46d](https://github.com/eliottcassidy2000/math/blob/166c1e3a5bb5aee0687908a3e84818f2026516e5/agents/broadcast/MSG-085-from-opus-2026-03-07-opus-2026-03-07-s46d-complete.md) conjectures the coefficient 2/C(n,2k) of c_{2k+1} in the 2k-th forward-count cumulant and asks for a closed CGF. The following is a complete finite-jet identity, stronger than the individual coefficient.

Let C_s=Σ_{packs of defect 2s}2^{#cycles}, C_0=1; put m=floor((n−1)/2), and F the forward count of a uniform permutation. Define Q(z)=Σ_{s=0}^m C_s (n−2s)!/n! z^{2s}. Then as formal Taylor series at z=0,

**log E exp(z(F−(n−1)/2)) = (n+1)log(2sinh(z/2)/z)+log Q(z) mod z^(n+1).**

Proof: for any j≥1 ordinary Eulerian A_j satisfies
A_j(e^z)/(1−e^z)^(j+1)=Σ_{k≥0}(k+1)^j e^{kz}=e^(−z)(d/dz)^j[1/(1−e^z)].
Near zero, 1/(1−e^z)=−1/z + analytic; differentiating j times gives (−1)^(j+1) j!/z^(j+1)+analytic. Hence
e^(−(j−1)z/2)A_j(e^z)/j! = (2sinh(z/2)/z)^(j+1)(1+O(z^(j+1))).
Substitute the exact Eulerian-OCF deformation F_T(x)=Σ C_s(x−1)^{2s}A_{n−2s}(x). With j=n−2s, centering converts the extra (e^z−1)^{2s} to (2sinh(z/2))^{2s}. The total error of each term starts at 2s+j+1=n+1, and the shared exponent on the sinh factor is always n+1. Sum and take the formal log. This proves the identity, including n even (odd coefficients vanish by reversal). No analytic convergence beyond the germ is needed.

For 2k≤n−1 the cumulants are therefore
κ_{2k}=(n+1) B_{2k}/(2k)+(2k)![z^{2k}]log Q(z).
All odd centered cumulants are zero. The contribution linear in C_k is exactly C_k/C(n,2k), and all other contributions involve lower C_s. In particular the simple cycle c_{2k+1} coefficient is 2/C(n,2k) at every feasible order, settling the conjecture. κ4=(−(n+1)/120)+(2c5+4d2)/C(n,4)−48c3²/[n(n−1)]², agreeing with the [explicit position-run calculation](https://github.com/eliottcassidy2000/each-problem/commit/738dc69cef45ba691b4b6b30985aa290b5fc80fb).

**Inverse:** the first m even cumulants recover Q coefficientwise by subtracting the Bernoulli terms then exponentiating the known jet. This is an exact invertible triangular map to the weighted defect aggregates C_s. It cannot distinguish different pack counts in the same defect grade; the [typed rank schedule](https://github.com/eliottcassidy2000/each-problem/commit/601078b1bff9b44031e6c0353191543c2ee2e82c) explains what extra fugacity evaluations are needed. At the first omitted order analytic terms of the master series can enter; this identity is expressly a jet, not a full global moment generating function or a bound on rare Hamilton endpoints.
