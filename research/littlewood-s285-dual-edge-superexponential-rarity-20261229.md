# S285: superexponential rarity of dual complement/tile class edges

Archive [S285 rare dual resonances](https://github.com/eliottcassidy2000/math/commit/9c5565395dc0ca3ec95816c31afb9eedc183d6d7) compares a free-tile flip and free-bit complement. Use the fixed directed Hamilton spine P, the free chart cube of size 2^b with b=binom(n−1,2), and ordinary tournament classes merged with their converses. A *dual edge* is a distinct unordered merged-class pair appearing both from a single free-tile flip somewhere in the chart and from complementing all free bits somewhere in the chart. In particular this definition does not require the two operations to have the same marked starting word.

## Global rarity theorem

For a uniform chart word x, the probability that its bit-complement transition is a distinct dual edge is at most
`2^{−3n²/16+O(n log n)}`.
The fraction of distinct dual edges among all distinct tile-flip merged-class edges, and consequently among the union of the two edge banks, satisfies the same bound. This is exponentially small in n², with an explicit leading exponent in this upper bound (not claimed asymptotically sharp). It holds despite the flexibility to choose a different representative and named spine for the tile witness.

### Proof

Write T=T_x and E for its set of unordered coordinate pairs, M=binom(n,2). The chart-bit complement reverses the edges outside P, so up to true converse it is exactly T^P, reversal of just the n−1 spine edges. If the distinct merged target [T^P] is also tile-adjacent to [T], then in particular it is physically arc-adjacent up to relabeling and converse. Transfer that tile witness to source T by a vertex relabeling, taking converse on both boards if necessary. There exists an unordered pair e (not required to avoid P after the relabeling) for which T^e is isomorphic to T^P or its converse. Equivalently some vertex permutation π obeys
`πT=T^D, D=P△{f} or D=E\(P△{f})`
for one unordered pair f (the image of e under π). Thus the required sign-displacement set is one of two explicit families.

Let s be the number of moved vertices of π. In the first case, a pair of fixed vertices can never be in D. Hence among the fixed vertices of π at most one pair of consecutive spine neighbors occurs (the one possible removed edge f). If q vertices are fixed, the number of consecutive contacts is at least max(0,2q−n−1), by counting runs along the path. Thus q≤floor((n+2)/2), giving s≥ceil(n/2)−1. In the second case, all pairs within the set F of fixed vertices must belong to P△{f}. That graph has clique number at most three (on four vertices the path contributes at most three edges and adding one cannot give K₄). Hence q≤3 and s≥n−3.

Now assign orientations in the full labeled tournament cube. For a specified π and defect set D, its signed unordered-pair orbit equations have probability zero if inconsistent; otherwise the rank is M−o, where o is the number of unordered pair orbits (each orbit leaves one free initial edge sign). The s moved vertices have at most s/2 cycles, so moved/fixed edges contribute rank at least s(n−s)/2. Among unordered pairs contained entirely in the moved support, at most s/2 are one-point orbits (transposition endpoint pairs); the others have length ≥2. Hence rank ≥s(2n−s−2)/4. Over s≥ceil(n/2)−1 this is at least 3n²/16−O(n), and the second branch s≥n−3 has even stronger n²/4−O(n). Condition n−1 pinned path orientations to get the uniform chart law: the probability bound increases by at most 2^{n−1}. Union over 2M n! possibilities for branch, f, and π gives the first assertion.

Every distinct dual edge arises from at least one chart-bit complement word; thus the number of dual edges is at most 2^b times this probability. The merged tile class graph is connected (image of the chart cube, deleting loops), and every tournament class has some Hamilton ordering so it occurs. The number of merged classes is at least 2^M/(2n!), since each class has at most 2n! labeled boards. Consequently the distinct tile edge count is at least 2^M/(2n!)−1. Division preserves the leading upper-bound exponent (the extra factors 2^{b−M} and 2n! change at most O(n log n)). The union has at least as many edges. Neither argument asserts that most class pairs at a particular Hamilton height are adjacent, nor gives a bound on the number of local witnesses per dual edge.

## Exact finite replay: correct the sea-only claim

Canonicalize every chart word by least lex free-pair mask under all its Hamilton order relabelings; merge converse by taking min of the class and its reflected mask class. For each word and free bit, record its unordered distinct class pair in W. Also record the pair of it and the all-bit complement in B. Intersection W∩B is the dual bank. Classify a merged node as SC exactly when its ordinary class equals ordinary reflected-spine class; the other nodes are NS. Each dual edge has zero, one or two SC endpoints. A complete replay gives:
- n=3: W=1, B=1, dual=1; NS–NS/SC–NS/SC–SC=(0,0,1).
- n=4: W=3, B=2, dual=2; (0,1,1).
- n=5: W=21, B=18, dual=11; (0,4,7).
- n=6: W=143, B=173, dual=66; (51,11,4).
- n=7: W=2123, B=6032, dual=621; (449,128,44).

The dual counts and union frequencies agree with the archive (e.g. 621/(2123+6032−621)≈8.24% at n7), but the archive claim that all 621 dual edges are NS–NS is false under the ordinary converse definition: 172 have at least one SC endpoint. The n7 complement chart mass of distinct dual edges is exactly 3858/32768=0.11773681640625 (counting oriented words, so the two ends of each complement edge are both counted); this size-biased mass is not the 8.24% unweighted graph frequency.

Three archive lenses: [true converse vs bit complement](https://github.com/eliottcassidy2000/proven-conjectures/commit/8809d08dab6824d5ed055fe9e738bd5f93a3452b), [signed-pair-orbit neutral probability](https://github.com/eliottcassidy2000/proven-conjectures/commit/54e44d7dfbad9bd295b64bbbaee0ffe04ed808eb), and [Eulerian complement parity](https://github.com/eliottcassidy2000/proven-conjectures/commit/1c6d0ad551b4674a4ba37ca753b9221aded98e6c). Here fixing an entire path drastically constrains the relabeling support, even though the local and global witnesses need not be the same marked object. No relation between dual rarity and Chan–Pak spectrum coverage is asserted.
