# S283: Eulerian complement is an exact matching-marked operation, with asymptotic self-equivalence count

Source: [S283 three counting identities](https://github.com/eliottcassidy2000/math/commit/390dfe875c8fcee10344b3158b3f98601655e777). The fixed-spine chart has two different involutions: taking actual tournament converse and restoring the spine reflects its tile coordinates, whereas flipping every free-bit coordinate is chart-bit complement. Their distinction is proved in [S275](https://github.com/eliottcassidy2000/proven-conjectures/commit/8809d08dab6824d5ed055fe9e738bd5f93a3452b). Under the fundamental path-cycle bijection with Eulerian simple graphs, the latter has an exact geometric parity law.

## The complement parity law

Let P be the undirected path 0—1—…—n−1. The fundamental cycles, each formed by one nonpath edge and its P interval, form a basis of the binary cycle space. The sum of all of them has all nonpath edges present, and is the unique Eulerian graph with those chord bits. For odd n, the complete graph K_n is Eulerian and has that chord vector; for even n=2m, K_n minus the perfect matching M={(0,1),(2,3),…,(2m−2,2m−1)} is Eulerian and has the same vector. Therefore chart-bit complement is precisely
`G↦G⊕K_n (n odd); G↦G⊕(K_n−M) (n even).`
In particular for odd n≡3 mod4 no unmarked graph can be isomorphic to its chart-bit complement, since the complete graph has odd edge count. This is an Eulerian graph assertion, not a statement about tournament converse.

## Even-order matching-marked self-equivalence theorem

For uniform Eulerian graph G on n=2m vertices, mark the matching M above. Ask whether a vertex permutation preserving M carries G to G⊕(K_n−M). As m→∞ the probability is
`(m+1) 2^{−(m−1)^2} (1+O(m²2^{−m})).`
The mark is essential: no unmarked isomorphism count is claimed.

Put D=m(m−1). The leading (matching-pair-fixing) witnesses have an exact union of
`(m+1)2^D−m2^{D−m+1}−binom(m,2)2^{D−2m+3}`
Eulerian graphs (for m=1 interpret the last term as zero). All remaining matching-preserving permutations together contribute O(m²2^{D−m}) further graphs.

### Dominant witnesses, exact overlaps

Every outside unordered-edge orbit under a witnessing π must be even, because its edge bit toggles at every application. Suppose π fixes each of the m marked matching pairs setwise. It may swap the two endpoints in a pair. There cannot be two unswapped pairs (their outside edge would be fixed). The only possibilities are π0 swapping every pair and π_i swapping all except i, giving m+1 witnesses.

Between any two pairs the cross block is a 2×2 binary matrix. If both pairs swap, its entries at opposite corners are complementary, yielding two free bits. If only one pair swaps, each row or column has complementary bits, again two free bits. In either case the external degree parities of the two vertices in either marked pair agree. Choose each matching-edge bit to correct that shared parity, uniquely; it is invariant under these pair-fixing permutations. Hence every dominant witness is satisfied by exactly 2^{2 binom(m,2)}=2^D Eulerian graphs, independently choosing cross blocks.

π0∩π_i forces the cross block at each of the m−1 edges of pair i to be invariant under swapping only i in addition to its complement constraint; this reduces two free bits to one. Other blocks remain independent and untouched, hence count 2^{D−m+1}. For π_i∩π_j with i≠j, each of the 2(m−2) blocks from i or j to other pairs loses one bit and their common block ij also loses one bit: it must complement under either single endpoint-pair swap, creating a checkerboard. Thus count 2^{D−2m+3}. There are no triple intersections, because on block ij the two single-swap complements for π_i and π_j imply invariance under simultaneous swaps, whereas any π0 or π_k for k≠i,j requires complement under both swaps. These facts yield the exact union by inclusion-exclusion (for m=1 two witnesses coincide and the formula still yields 1).

### All other witnesses are lower order

Let σ induced on the m marked pairs move exactly s≥2 of them. No vertex in a moved pair is fixed by π², since then {v,πv} would be an outside unordered edge fixed by π, contradicting alternating bits. An outside edge between a moved and a fixed pair cannot have orbit of size two: π² would need to fix the moved endpoint. All such outside orbits have even length at least four. There are 4s(m−s) of these cross edges, so their orbit count loses at least s(m−s) relative to the ideal half-edge count. Among outside edges between moved pairs, an orbit of length two requires π² to exchange the two endpoints. Each of the 2s moved vertices can be in at most one such unordered pair, hence at most s outside edges can lie in two-orbits. All the other 2s(s−1)−O(s) outside edges among moved groups belong to orbits of length ≥4. Their orbit count therefore loses at least s(s−1)/2−s/4 relative to the ideal half. Edges entirely between fixed pairs lose a nonnegative amount. The full outside-edge orbit count is at most
`D − [s(m−s)+s(s−1)/2−s/4].`
For each orbit even length there is at most one free bit; after external bits are set, each matching-edge bit is determined by even degree at either endpoint (additional consistency conditions only reduce counts). Thus each such π witnesses at most 2 to the above orbit-count power Eulerian graphs. At most m^s2^m matching-preserving permutations move s pairs. Sum over s≥2:
`2^D Σ m^s 2^{m−s m+s²/2+3s/4}=O(m²2^{D−m}).`
Indeed the log₂ summand is convex in s; its secant from 2 to m has negative slope of order m (for large m), giving a geometric bound from s=2. This controls the union of every nondominant witness, irrespective of overlaps.

The full Eulerian chart has 2^b words where b=(2m−1)(m−1), so D−b=−(m−1)². Divide the exact dominant union plus error by 2^b to obtain the probability formula.

## Exact enumeration for small m

For each σ∈S_m and its 2^m choices of endpoint swaps, enumerate outside unordered-edge orbits. Discard an odd orbit; alternately assign 0,1 on every remaining orbit starting with either bit. Compute endpoint external degree parities; reject if endpoints of a matched pair disagree, or matching-edge bits determined from parity fail invariance under σ. Collect the resulting full graph bitmasks in a set. Exact counts (m, all Eulerian words, total witness-union size, dominant union size):
(1,1,1,1), (2,8,6,6), (3,1024,196,184), (4,2097152,20388,17664).
The dominant union formula agrees in all four finite cases.

## Consequences for the archive's three identities

The ordinary chart fiber H(T)/|Aut T| and full labeled fiber n!/|Aut T| give E_chart[n!/H(T)]=2^{n−1}, exactly (using combined multiplicities when classes merge with converse). This is an expectation under the chart distribution, not the unnormalized sum reported in the last displayed archive formula. The complement involution above acts on a distinct graph representation of those chart words; the matching mark and parity law show why it cannot be substituted for the actual tournament converse involution or the physical labeled fiber action.

Three cross-lenses are the [Eulerian entropy bridge](https://github.com/eliottcassidy2000/proven-conjectures/commit/c83ea3908b4ca11dc4f0feda09aff362fce57f57), [reflected-spine converse versus bit complement](https://github.com/eliottcassidy2000/proven-conjectures/commit/8809d08dab6824d5ed055fe9e738bd5f93a3452b), and [signed pair orbit method](https://github.com/eliottcassidy2000/proven-conjectures/commit/54e44d7dfbad9bd295b64bbbaee0ffe04ed808eb). The result combines cycle-space parity, the matching wreath action, and the fixed chart involution; no equality of the graph and tournament self-converse classes is implied.
