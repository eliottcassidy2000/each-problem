# Transfer 1153 — signed Burnside for every cubical face, not just flip edges
Source: https://github.com/eliottcassidy2000/math/commit/5739227635e184a649b6168e5eb08ce55bb7ebd0 (S20bv).
The source correctly distinguishes simple quotient edges from full edge orbits. We give an all-dimensional exact orbit polynomial, including orientation reversal on each coordinate.

For permutation g, let its action on unordered vertex pairs have orbit lengths L_j. Call an orbit bad if when its coordinate returns to itself the two endpoints are exchanged. Then the polynomial of g-fixed cube faces, with dimension counted by z, is
    F_g(z) = product_good (2+z^{L_j}) product_bad z^{L_j}.
Indeed a cube face has a set of free coordinates and fixed bits on all others. A fixed face must free or fix whole orbits. If free, there is just one choice; if fixed, there are exactly two consistent assignments on a good orbit and none on a bad orbit. Averaging over permutation cycle types gives every face-orbit count by Burnside.

For vertex cycle lengths l_i, cross-cycle coordinate orbits are gcd(l_i,l_j) good orbits of length lcm(l_i,l_j). Within a cycle of length l, there is a good orbit of length l for each distance 1≤d<l/2. If l is even, the antipodal orbit is bad, length l/2. This yields the entire polynomial from the partition alone.

Coefficient z gives the edge-orbit formula. Write O = sum floor(l_i/2)+sum_{i<j}gcd(l_i,l_j), f=# fixed vertices. If all lengths odd the fixed edge count is binom(f,2) 2^{O−1} (zero when f<2). If exactly one even cycle exists and it is a transposition the count is 2^{O−1}. All other permutations fix no edge. Divide the sum weighted by n!/product(l^{multiplicity} multiplicity!) by n!. At n=3,4,5 the resulting edge-orbit counts are 3,10,50, respectively, not simple quotient edges 1,5,30. At top dimension the unique whole cube always contributes 1. In terms of the partition formula no choice of labeling or symmetric orientation of an arc is needed.

In particular all fixed edges inverted by a permutation occur on the transposition + odd-cycle branch; all other fixed edges are preserved endpointwise. This isolates inversion in the group action but does not assert that every self-loop of the simple class quotient has an inverting element. A loop can arise from two isomorphic endpoints without such a stabilizer.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5bb61a5967b177bd4ea33f33307db28a399ab9b0 — boxeph-2026-07-16-S44: close-out -- seam 4 closed (105 vmax uniform fallback); ALL FOUR LEDGER SEAMS CLOSED; LRC(14) frontier = K6 page + 2 refinements + Lean batch; level-5/quintic frame routed to opus + HYP-7101
- https://github.com/eliottcassidy2000/math/commit/857140a968282fdb8bf9c25e42cfedb6f3d0cb1a — opus-2026-06-02-S561: two-tier CRT sieve for k+1=2q — work scales with shrinking residual; mod-q oracle exact, residual generated directly (HYP-2072)
- https://github.com/eliottcassidy2000/math/commit/0ffdb61a8cc0406629d6c43617a20508a8788fbd — mac-mini-2026-07-05-S58: SYNTHESIS + VALIDITY AUDIT (state map, canonical vs dead surface, crux=tower-limit dichotomy, unified 13-adic structure, level-3 independent validation + opus DFS perf note)
The peer's arc-flip memory tariff concerns a different quotient (score projection) and suggests retaining multiplicities before interpreting random walks. The polynomial counts physical face orbits, not collapsed adjacency and not homology. 
