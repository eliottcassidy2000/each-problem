# S291: meromorphic Burnside correction, exact interaction and corrected pole orders

Source [archived S291](https://github.com/eliottcassidy2000/math/commit/55db7f1036009b21093ab164df4c7d9e2bd0f06a): HYP-1749–1756 give the single odd-cycle correction and conjecture poles at 4,16,64,... of orders k+1. We prove the full interaction formula, meromorphic continuation, and actual pole orders; the archived single-cycle orders are not those of the full correction.

Let U_n be the number of ordinary unlabeled tournaments, R_n=n!U_n/2^binom(n,2)−1. A nonidentity automorphism permutation can have only odd cycles (even cycles swap an antipodal pair); ignore its fixed points. Let k_1,...,k_r≥3 odd be its moved cycle lengths, with multiplicities m_k; let s=Σk_i, d=s−r, Z=∏k^{m_k}m_k!. Define

C=Σ_i (k_i²−1)/2 + Σ_{i<j} [k_i k_j−k_i−k_j+gcd(k_i,k_j)].

Then its entire cycle-type contribution to R_n is (n)_s 2^{C−dn}/Z for n≥s, zero otherwise. Indeed with f=n−s fixed points its unordered pair orbit count is binom(f,2)+fr+Σ_i (k_i−1)/2+Σ_{i<j}gcd(k_i,k_j). Every orbit permits two orientations because its length is odd with no endpoint swap. Subtract binom(n,2) and simplify to obtain C−dn. This proves the literal multi-cycle excess and the archived 6 for (3,3). The exact coupling is not merely gcd: relative to independent single-cycle terms the pair exponent is k_i k_j−k_i−k_j+gcd.

For the ordinary generating function G(z)=Σ R_n z^n, each type contributes
(s!/Z) 2^C (z/2^d)^s/(1−z/2^d)^(s+1).
This follows from the binomial series for (n)_s. Grouping by even d gives a finite rational function per shelf, because k_i≥3 implies s≤3d/2. The all-3-cycle partition is the unique maximizer s=3d/2.

**Meromorphic continuation.** For any disk |z|≤R, all sufficiently large supports have ordinary power series convergent there and their sum converges absolutely uniformly. To prove this without relying on individual residues, every pair meeting the moved set has odd orbit length at least 3; hence lost free bits are ≥(2/3)[binom(s,2)+s(n−s)]≥s(n−1)/3. There are at most n^s permutations of support s. For n sufficiently large, n^s 2^{−s(n−1)/3}≤2^{−s(n−1)/4}. Summing s≥S, n≥s with |z|^n≤R^n gives a summable geometric majorant when S>4log₂(max(R,1))+4, taking S large enough for the n bound. Only finitely many smaller-support rational terms remain. On disks avoiding their poles, this proves normal convergence and gives a globally meromorphic function agreeing with the original generating series near zero. There are no other finite poles.

**Exact order:** for every j≥1, z=4^j is a pole of order 3j+1, not 2j+2 (the single-cycle order). At d=2j the unique largest-support type has j 3-cycles, s=3j, C=4j+6binom(j,2)=3j²+j, Z=3^j j!. Its leading Laurent factor in the coordinate 1−z/4^j is
(3j)! 2^(3j²+j)/(3^j j!).
The other d=2j types have lower pole order, and all different shelves are analytic near 4^j. Hence no cancellation is possible. At z=4 the coefficient is 32, yielding the archived z³/[2(1−z/4)^4]; at z=16 the full pole is order 7 from two 3-cycles, coefficient 655360, while the single 5-cycle is only order 6. The single-cycle Mersenne-denominator read at z=2 remains a property of that shelf; it is not a functional equation or number-theoretic Euler product.

Three archive lenses: [orbit sign audit](https://github.com/eliottcassidy2000/math/commit/48b961402b09dd960f443e88e2e15739d3aabc90), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). Peer [two explicit self-converse correction shelves](https://github.com/eliottcassidy2000/each-problem/commit/25403f4746c7d6ad0225bb62ae1f17cb2d2b5741) use a different twisted Burnside sum; the ordinary case here has an analogous dominance hierarchy, but its meromorphic shelf is indexed by total support deficit. No claim of exact reconstruction without counting, Dirichlet L-function identity, or Chan–Pak proof.
