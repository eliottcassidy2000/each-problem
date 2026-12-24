# Math transfer 32–34: shortest ordinary log-concavity failure among all triple inflations

- [32 / Opus S12](https://github.com/eliottcassidy2000/math/commit/9c9ee487fc05216bb6914348788a08a27cb45077) gathers Knuth-style Hamilton enumeration links. The useful carry-over is to count permutations of named runs rather than treating their lengths as independent.
- [33 / Opus S13](https://github.com/eliottcassidy2000/math/commit/8d692e1ecebea8fc0e87d40cc35e0c9f36f2e278) records the transitive-plus-one-flip and cone formulas. Here we retain transitivity *within* a block but vary every block size separately.
- [34 / initial System S1](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63046) records the source extraction and the original complement-weight verification bug. The recurrence below uses exact disjoint component counts, not a reuse of that implementation.

[Cauchy's balanced log-concavity counterexample](https://github.com/eliottcassidy2000/each-problem/commit/cb7c3121ada7b6510b6e8bc41f0987748efafb9c) at C3[TT8,TT8,TT8] is the earliest in the whole (possibly unbalanced) transitive triple-inflation family. Exact census of all 514 positive unordered profiles of total order 3–26, comprising 886 local ordinary log-concavity comparisons: the only violation is the penultimate test at (8,8,8). In particular neither (8,8,9) nor either order-26 profile obtained by adding two vertices to the balanced witness violates ordinary log-concavity. Ordinal singleton padding outside the inflation is different and preserves the original violation.

## Formula used for unequal sizes

Use X,Y,Z as exponential marks of the three sizes and λ as packing weight; set s=X+Y+Z and Q=(e^X−1)(e^Y−1)(e^Z−1). Then the complete multivariate exponential generating series is

    exp(s) [(1+exp(−s)Q)/(1−Q)]^(λ/2).

Proof: on a fixed labeled (i,j,k)-set a cycle has r nonempty runs in each shore. Partition and order those runs (the vertices within each run must follow the transitive order) and divide by r from the named starting shore. This gives (r!)³ S(i,r) S(j,r) S(k,r)/r cycles. Summing over r yields −log(1−Q). Project to odd total degree via X,Y,Z → −X,−Y,−Z and use Q(−X,−Y,−Z)=−exp(−s)Q. Exponentiate for disjoint components, with exp(s) accounting for uncovered vertices. All identities are formal and do not assume real-rootedness.

Independent integer evaluation: choose a canonical vertex in the smallest nonempty shore, and either leave it uncovered or multiply the cycle count above by binom(a−1,i−1)binom(b,j)binom(c,k), remove that cycle, and recurse with one extra λ. The recurrence gives 1+676λ+270λ²+36λ³ at (3,3,3), agreeing with [Lagrange's nonreal-root control](https://github.com/eliottcassidy2000/each-problem/commit/cfeb8c32ff2bc1b56c4560528970352b2675bc22). The top three coefficients at (8,8,8) are 4,287,383,654,400; 81,285,120,000; 1,625,702,400, in ascending order, with the middle square too small.

The finite minimum is only for C3[TT_a,TT_b,TT_c], though within this family it excludes *all* earlier orders. It does not rule out smaller ordinary log-concavity counterexamples in other tournaments.
