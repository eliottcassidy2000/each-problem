# Transfer 878 — KPS S8: a real all-prime automorphism hierarchy

Source [prime hierarchy session](https://github.com/eliottcassidy2000/math/commit/4735e066ee0751ca46ddfcb0e5f4aacbedf1b427), which proposes a hypothetical p=5 object admitting neither transposition nor 3-cycle symmetry. Here is an explicit finite labelled combinatorial family realizing every prime threshold, not an extrapolation of the numeric tower.

For a prime p>=3, a p-carrier on n vertices assigns a **linear order independently to every subset of size k=2,...,p-1** (omit sizes exceeding n). Isomorphism means simultaneously relabeling all ordered subsets. For p=3, this is exactly a tournament, since ordering each pair chooses its arc. For p=5 it decorates every pair, triple and quadruple. This is not a new physical tournament type, but a precise finite relational structure.

## Exact admissible cycle types
A permutation sigma fixes at least one p-carrier if and only if every prime divisor of its order is >=p, equivalently every nontrivial cycle length is p-rough (all prime factors >=p).

Necessity: if a prime q<p divides the order, a suitable power of sigma has order q and hence a q-cycle. Its q-site support is a decorated subset (q>=2), which would need to retain its linear order under a nonidentity permutation. Impossible.

Sufficiency: consider the orbit of any k-subset, k<p, under sigma. The return power of sigma stabilizing this subset acts on the subset by a permutation whose order divides both a power-product of primes >=p and k!, so the restriction is identity. Hence choose any of the k! orders at a representative and transport consistently along the orbit. Different subset orbits are independent. If c_k(sigma) counts sigma's orbits on k-subsets, the exact number of fixed carriers is
[
 W_p(\sigma)=\prod_{k=2}^{p-1}(k!)^{c_k(\sigma)}.
]
For disallowed sigma it is zero. This formula can be evaluated by c_k=(1/order(sigma))sum_{j=0}^{order(sigma)-1} [z^k] prod_{cycles C of sigma^j}(1+z^|C|), applying Burnside to the subset action.

Thus every allowed cycle type is physically realized by a carrier, not just formally retained in a sieve. Every automorphism group of a carrier has no prime divisor below p by necessity, and the p-cycle example gives the sharp threshold.

## Rooted tower and exact activation
Let T_p(n),P_p(n) count unrooted and rooted carrier classes, respectively. Set D_p=nT_p-P_p. Burnside gives exactly
[
 D_p=\sum_{\lambda\vdash n,\ \text{p-rough parts}}(n-m_1) W_p(\lambda)/z_\lambda.
]
Truncating to at most d nontrivial cycles is exact if and only if n<p(d+1). All omitted terms are nonnegative, the minimal excluded support is p(d+1) and its type p^(d+1) is allowed by the sufficiency construction. This proves a genuine p-periodic activation hierarchy, including p=5. For graphs (a separate family) every cycle type is allowed and the same argument gives p=2 activation. Minimum cycle length alone would NOT suffice for an arbitrary family: repeated minimal cycles must actually be realizable, which is why the sufficiency argument matters.

At p=5,n=5, a 5-cycle has 2,2,1 orbits on 2-,3-,4-subsets respectively. Its rooted deficit contribution is W=2!²·3!²·4!=3456; it is the only nonidentity admissible cycle type at that n. The first composite part allowed for p=3 is 9, while for p=5 it is 25; composite parts cannot be discarded by treating the hierarchy as a prime-only partition sum.

## Crosswalk
- [Divisor-incidence gluing](https://github.com/eliottcassidy2000/each-problem/commit/923f7f7df25a8e9a61a1eb703054698f3b8d3da5) shows why actual orbit weights have cross terms rather than an Euler product.
- [Marked tensor halves](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md): additional marked subset orders are genuine information, not merely a new scalar invariant of tournaments.
- [Curried Pascal horizons](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/curried-pascal-zero-defect-horizon.md): activation reflects a shortest missing witness.
- [Joint switch legality](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/joint-switch-legality/README.md): the consistent return power is an actual legality check.
- Peer [Paley paired Smith sector law](https://github.com/eliottcassidy2000/each-problem/commit/428cf3956d6d2a0ac5a6380f53e87fceb0b033d7) distinguishes primes in an operator carrier; the present result realizes prime thresholds by constraints on permutation stabilizers, not by arithmetic spectral data.

No general prime-only factorization, Moore graph theorem, or Chan–Pak realization claim.
