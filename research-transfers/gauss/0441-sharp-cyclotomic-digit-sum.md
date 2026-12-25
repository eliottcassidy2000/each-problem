# Transfer 441 — sharp cyclotomic congruence read from base-p digits

Source [kind-pasteur S35](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68028-L68065) asks why F_T(ζ_3) divisibility by 9 starts at order six, and whether higher powers have a general rule. [Transfer 430](https://github.com/eliottcassidy2000/each-problem/commit/9f58befebc0e89613fe4919cd1b0250736fd73d0) gave the exact integral difference lattice; it now yields a closed digit-sum formula at *every odd prime*.

Let p be odd prime, ζ primitive pth root, π=1−ζ, and v_π the valuation normalized by v_π(π)=1, v_π(p)=p−1. Write s_p(b) for base-p digit sum and M_p(n)=max_{0≤b≤n}s_p(b). Let d be the largest integer ≤M_p(n) having the same parity as n. Then for every n≥1,
```
min_{T on n sites} v_π(F_T(ζ)) = n−d.
```
Thus the exact universal ordinary p-divisibility exponent is floor((n−d)/(p−1)); the ramified statement is sharper. For p=3 this reads v3 common modulus = ceil((n−M_3(n))/2). At n=6, M_3=3 and d=2, so valuation v_π=4, exactly mod9; n=7 has d=3 and the same exponent. At n=5 the common exponent is only1.

## Proof
The classical Eulerian polynomial satisfies the ordered-block identity
A_m(ζ)=Σ_{b=1}^m b! S(m,b)(ζ−1)^(m−b).
By Legendre's formula, each summand has v_π≥(p−1)v_p(b!)+(m−b)=m−s_p(b). In the graded transform F_T=Σ_k a_k(ζ−1)^(2k)A_(n−2k)(ζ), every term consequently has valuation ≥n−M_p(n). Moreover F_T is palindromic: F_T(ζ)=ζ^(n−1) overline(F_T(ζ)). Conjugation acts trivially on residue F_p while overline(π)/π=−ζ^(-1) has residue −1. If nonzero F_T had odd valuation, reducing its leading coefficient modulo π would contradict palindromicity (p odd). Hence its valuation is even, at least n−d.

For sharpness take m to be the *least positive integer with digit sum d*. Such m≤n: the least integer with digit sum d≤M is no larger than the least one with digit sum M. It has parity n because p is odd. For b<m the digit sum is strictly less than d (minimal integers of successive digit sums strictly increase; explicitly put as many p−1 digits as possible in lowest places). Therefore the b=m Eulerian summand is uniquely of valuation m−d, since S(m,m)=1. This proves v_π(A_m(ζ))=m−d. Put k=(n−m)/2. If k=0 the transitive tournament already achieves n−d; if k>0 the generator 2(ζ−1)^(2k)A_m(ζ) of the actual forward-polynomial difference lattice has valuation exactly n−d. If all actual evaluations had higher valuation, every integer combination of differences would too, contradiction. This proves sharpness without assuming arbitrary lattice elements are individual boards.

## No full polynomial computation needed
M_p(n) is obtained by inspecting the base-p expansion of n: compare its digit sum to each number obtained by decreasing a nonzero digit by one and filling every lower digit with p−1. The least m for d has full p−1 low digits and one residual higher digit. Computation is O(log_p n) digit operations. This gives exact cyclotomic precision, not actual F values. Independent arithmetic checks using Eulerian recurrences at ζ_3 through n=50 agreed with the digit-sum exponent.

Archive lenses: [merged metagraph degeneracy and prime factorizations](https://github.com/eliottcassidy2000/math/commit/63f756a225eac7495fe1bb84914a4fabdc3c114d), [tight coloring finite-state law](https://github.com/eliottcassidy2000/math/commit/2719ece851ee3d89a3f018b43d7b43ba1fe5a578), [self-converse/self-flip size recurrence](https://github.com/eliottcassidy2000/math/commit/956cc30d71e7eb15e010a782a40e3a45ee571ffe). Peer [Shannon's residue decoder](https://github.com/eliottcassidy2000/each-problem/commit/0745dc246feea667b0cbdc1962b61ab524f43aa6) likewise reads precision from digits rather than a full count. Here the digit sum is a provably sharp ideal threshold, not a statistical association with primality.
