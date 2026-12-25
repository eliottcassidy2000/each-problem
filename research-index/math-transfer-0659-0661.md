# Transfer 659–661: exact minimum in a chain of single-reversal triangle seams

The [exponential lower bound for all strong full-triangle partitions](https://github.com/eliottcassidy2000/each-problem/commit/b7194b25f8032a042a5578cd9293fa869aba438e) does not give the optimal base. Here is a strong family with an exact minimum **within the single-reversal chain model** and a resulting upper bound on the unrestricted-in-this-model extremal base.

Order d directed-triangle blocks. Point every cross arc forward except for **one** reversed arc in each consecutive pair of blocks. Every such tournament is strong: the triangles permit travel to the port of either adjacent block, and the quotient has a two-way chain. In an internal block denote by a the port receiving the backward arc from the next block and by b the port sending the backward arc to the previous block.

## Exact three-state count

In a directed mixed cycle spanning blocks i through j, every backward edge from j to i is used. Indeed every cut between consecutive blocks of the span must be crossed in the backward direction and the named edge is the only such arc. The path going down from j to i therefore traverses the prescribed ports in each interior block. Its residual forward path is nondecreasing in block order, since it cannot use any of the already used backward edges. Distinct mixed cycles either have disjoint spans, or touch in a single endpoint block where their endpoint paths must be vertex-disjoint.

Use the odd-cycle packing identity. Scan blocks in increasing order, recording state empty, active-even, or active-odd according to the parity of the number of already read physical vertices in the unique mixed cycle crossing the current boundary. A cycle closing with odd length incurs its weight 2. The three matrices (row incoming state, column outgoing state) are
```
same port a=b:       S = [[3,1,2],[4,2,2],[2,2,2]]
forward port a→b:    F = [[3,1,2],[4,1,3],[2,1,1]]
reverse port b→a:    R = [[3,1,2],[4,2,3],[2,1,2]]
```
Without an active cycle on either side, the block has weight 3 (omit or use its internal directed triangle). A mixed cycle starting or ending here uses an endpoint path of length one, two or three, one choice per length; the parity gives the common first row and first column. Continuations: same port uses one marked vertex on the descent, with optional forward subpaths through the other two vertices having generating polynomial (1+z)^2. A forward port uses two on the descent and may also use the spare vertex forward. A reverse port must use all three in the directed internal path a→other→b. Touching cycles are impossible at the same port. For a→b, the only disjoint endpoint lengths are (1,1); for b→a, they are (1,1),(1,2),(2,1), listing (ending,starting). These contributions give the remaining entries above. A two-vertex closed walk that would use the reversed arc in both directions is even and is never counted. First and last blocks use the common row or column, so their missing second port is immaterial.

Consequently H is the empty-to-empty entry of the ordered product of these matrices. Forty independently enumerated physical boards (all port-type strings up to five blocks) agree with the matrix identity.

## Sharp chain minimum

Use the cone of nonnegative column vectors x with x_even≥x_odd. Each of S,F,R preserves this cone: the differences of their even and odd outputs are respectively 2x_empty, 2x_empty+2x_odd, and 2x_empty+x_even+x_odd. On this cone Sx≥Fx componentwise (the second-coordinate difference is x_even−x_odd); R≥F entrywise. Apply the matrices from right to left to the empty terminal vector, using nonnegative entries for inductive comparison. Thus choosing forward ports everywhere minimizes H for every d, not just asymptotically.

The minimum is (F^d)_(empty,empty), starting 3,17,97,553,3153,17977. The characteristic polynomial of F is λ(λ²−5λ−4); Perron growth therefore gives
`lim (H_min(d)/3^d)^(1/d) = (5+sqrt(41))/6 = 1.900520706…`
**within single-reversal chains**. Hence the global minimum of H/3^d among strong full partitions has limsup base at most this number, while the earlier general exponential lower base exceeds exp(0.063). A chain computation does not prove the optimal base among arbitrary nonuniform seam graphs.

## Three archive lenses

- [659: cyclotomic norm near a packing obstruction](https://github.com/eliottcassidy2000/math/commit/dae9301dddd537b13fd25467470d0aaea9b95155). The values Φ₆(3)=7 and Φ₆(5)=21 are exactly correct as identities, not a sieve on Hamilton counts. The new chain count uses weights of actual named configurations.
- [660: finite deletion and modular tests](https://github.com/eliottcassidy2000/math/commit/ba941db855de723cda5c57b5369263c8cb72e0b1). The source claim about H not divisible by 7 is scoped to orders ≤6, not all matrices or all sizes; [the verified seven-vertex control](https://github.com/eliottcassidy2000/each-problem/commit/b7194b25f8032a042a5578cd9293fa869aba438e) has H=49. In the new chain the boundary parity states, not a small list of residues, determine the recursion.
- [661: Newton trace ladder](https://github.com/eliottcassidy2000/math/commit/8bff16bd0301502e62896bb642cf30043fd9c09c). For k-nacci characteristic polynomial x^k−x^(k−1)−…−1, Newton gives p_m=m+Σ_(i<m)p_i=2^m−1 up to m=k. Tribonacci p₃=7 and p₅=21 use different mechanisms; p₅=26 for k=4 and p₅=31 for k≥5. Likewise the matrix characteristic polynomial is useful only after deriving its correct physical observer.
