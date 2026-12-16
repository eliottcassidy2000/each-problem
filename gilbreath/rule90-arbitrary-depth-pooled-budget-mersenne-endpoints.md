# Arbitrary-depth Rule 90 pooling: precisely when Mersenne endpoints help

Extend the [same-depth 3s versus s formula](https://github.com/eliottcassidy2000/each-problem/blob/23b1a33755a345defe4118a6f19e0ac5f7b1d5e5/gilbreath/rule90-exact-read-free-mark-budget-all-scales.md). Given an arbitrary binary row of N+1 sites with its two ends known, recover the depth-N apex using just translated marks of **one arbitrary fixed depth d**, 1≤d≤N. The exact minimum, also with feedback, is
```
2^popcount(N−d) − 1_{d≤L, n=2^q−1 for some q≥1} · 2^popcount(L−d),
L=2^v₂(N), n=N/L.
```
So the endpoint discount requires both a small enough mark depth and a Mersenne odd part, not merely access to both endpoints. For example at N=63=3·21 and d=1 the endpoints save exactly one pooled mark (32 becomes 31). At d=21 they save none. At N a power of two there is no unknown apex bit on the promised two-value model: the formula gives zero for every d.

Proof: over F₂[X], a mark is X^u(1+X)^d and the target is (1+X)^N. At every leaf of an adaptive decision procedure the target row must lie in the span of queried mark rows and the known endpoints. Otherwise two binary rows in the same affine transcript give different answers. The coefficients of the chosen polynomial quotient are the uniquely determined mark offsets for each allowed endpoint correction, and choosing the better quotient works without feedback. A single endpoint monomial is never divisible by (1+X)^d. Both endpoints together are divisible iff d≤L, by the multiplicity at X=1.

For d≤L put Y=X^L. The quotient without endpoints is (1+X)^(L−d)(1+Y)^(n−1). With both endpoints included it is
```
(1+X)^(L−d) [ (1+Y)^(n−1) + (1+Y+...+Y^(n−1)) ].
```
The low X factor has degree below L, so its translates by the Y blocks are disjoint. The bracket in the second quotient takes the complement of the submasks of n−1 among the n addresses 0 through n−1. Accordingly the two weights share the factor 2^popcount(L−d) and their high factors are respectively 2^popcount(n−1) and n−2^popcount(n−1). Since n is odd, the latter wins exactly if n<2^popcount(n). A positive integer with q ones is at least 2^q−1, equality occurring only at the Mersenne word. The improvement is one high block in that case. The two weights can never tie because n is odd. The description also gives the exact optimal physical offsets via the bracket's support.

Verified against polynomial division on all 8,256 pairs 1≤d≤N≤128 (375 nonzero discounts). This is the Rule 90/two-value read model, not the absolute-difference dynamics of actual primes.
