# Directed missing-site spectral gap: uniform 1/(q log q), and a 1/q upper witness

The [mod-five tape classification](https://github.com/eliottcassidy2000/each-problem/commit/6ff2ae844e815fe686c8991c1b409f42399fd5da) and the peer's all-prime missing-site path bound show that opposite steps maximize the allowed two-gap entropy. The symmetric Perron proof loses the directed phases. The sibling [critical-point compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798756786411099) retains them. This note uses only the numerical cyclotomic product and proves a stronger uniform strict gap. It is an admissible-residue-language result, not a prime-gap distribution result.

**Theorem.** For odd prime q≥5, distinct nonzero residues a,b with a+b≠0 mod q, let M be adjacency (with two step choices) on Z/q minus 0. If ρ is its Perron radius and H_h=Σ_{j=1}^h 1/j, then
2−ρ ≥ [2(q−1)+(q/2) H_((q−1)/2)]^(-1).
In particular the gap below the antipodal value 2cos(π/q) is Ω(1/(q log q)), uniformly, improving the q^(-2) symmetric-path estimates in the large q regime.

Proof: row sums are ≤2, and since every site can reach 0 using the repeated step a in at most q−1 moves, the missing-site matrix has spectral radius strictly below 2 (each row of M^(q−1) has at most 2^(q−1)−1 walks). If ρ<3/2 the claimed lower bound is immediate. Otherwise use the full circulant C's eigenvalues z_k=ζ^(ka)+ζ^(kb), k=0,…,q−1, ζ=e^(2πi/q). Translation makes all principal cofactors of zI−C equal, hence det(zI−M)=f'(z)/q where f(z)=∏(z−z_k). For k≠0, the expression
z_k=2cos(π k(a−b)/q)exp(π i k(a+b)/q)
has nonzero imaginary part: q odd excludes zero cosine, and a+b is a unit modulo q. Thus ρ is not a root of f; the logarithmic derivative gives
1/(2−ρ)=Σ_(k=1)^(q−1) Re(1/(ρ−z_k)).
For |cos(π k(a−b)/q)|≤1/2 use |z_k|≤1 and ρ≥3/2, bounding the summand by 2. In the other case |Im z_k|≥|sin(π k(a+b)/q)|, and for real x and y≠0, x/(x²+y²)≤1/(2|y|). Sum both bounds over the entire bank (an overcount):
1/(2−ρ) ≤ 2(q−1)+(1/2)Σ_(k=1)^(q−1)1/|sin(π k(a+b)/q)|.
Multiplication by a+b permutes nonzero residues, and sin(π j/q)≥2 min(j,q−j)/q. The sum is ≤ q H_((q−1)/2). This proves the stated bound even when some real reciprocal terms are negative. All steps retain the directed phase.

**Matching order up to one logarithm.** For a=1,b=2, the killed graph is strongly connected: all sites lead to q−1 by +1, then the +2 edge reaches 1. Every return from 1 to 1 without an intermediate 1 is a composition of q−2 using 1 and 2 followed by this +2 edge. The weighted composition coefficient u_n(λ)=Σ_compositions λ^(-number of parts) satisfies u_0=1, u_1=1/λ, u_n=(u_(n−1)+u_(n−2))/λ. The renewal equation for the Perron root is u_(q−2)(λ)/λ=1; equivalently solve a positive right-eigenvector backwards along the strictly increasing path segment and close the single return edge. At λ=2, u_n=2/3+(1/3)(−1/2)^n. Each loop has at least q/2 steps, so λ=2exp(−3/q) has weighted return sum at least exp(3/2) u_(q−2)(2)/2>1 for q≥5. Monotonicity gives λ>2exp(−3/q), i.e. 2−ρ≤6/q.

More precisely roots α>0>β solve λα²=α+1, and u_n=(α^(n+1)−β^(n+1))/(α−β). The preceding bounds imply δ=2−ρ=O(1/q). Uniformly for that small δ, α=1+δ/3+O(δ²), β=−1/2+O(δ). Then u_(q−2)(ρ)/ρ=(1/3+O(1/q)) exp(qδ/3+O(1/q)) plus exponentially small error. The renewal equation yields
2−ρ(1,2)=3 log(3)/q+O(q^(-2)).
Thus the optimum nonantipodal gap has scale between 1/(q log q) and 1/q. This does not identify its minimizing ratio. The next mathematical test is whether the angular-radius correlation in the reciprocal sum removes the harmonic log.

Archive parallels: [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) (logarithmic derivative), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) (one literal return edge), [directed deletion-contraction](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e) (principal minor retains phases).