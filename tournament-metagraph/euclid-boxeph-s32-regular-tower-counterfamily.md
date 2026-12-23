# Refuting the all-order Kendall–Wei tower: regular cospectral families with identical path-cover counts
Pass 102, record 3813, [Boxeph S32](https://github.com/eliottcassidy2000/math/blob/5cfc913a8d76f843e2384bc1e43960138fb892fa/agents/broadcast/MSG-2318-from-boxeph-2026-07-16-boxeph-2026-07-16-s32-the-sep.md). Its n=7 conjectural extrapolation was that the full vertex-wise tower A1,...,A^(n−1)1 together with characteristic polynomial separates every order. [Pass 101](https://github.com/eliottcassidy2000/each-problem/commit/4ce5a7ed1fe0069afb2e9dbd97436d799fdcde82) established the sharp small cutoff. Here is an explicit all-order counterfamily showing that even infinite iteration plus spectrum plus every unmarked path-cover count fails.

## Explicit order-eleven seed
Adjacency rows (labels 0..10):
```
01111100000
00111000011
00011111000
00001111100
00000111110
01000011110
11000001101
11000000111
11100000011
10110010001
10111100000
```
It is a regular tournament T (each row sum=5, every opposite entry complementary), hence strong. It is NOT self-converse: let the vertex statistic be (cyclic triangles induced by its outneighbors, cyclic triangles induced by its inneighbors). The sorted pair list for T is
(0,2),(0,2),(0,3),(1,4),(2,0),(2,0),(2,1),(3,0),(3,2),(3,3),(4,3).
Its reflected list after swapping coordinates does not equal it (e.g. (1,4) becomes (4,1), absent in T). Thus T and T^T are nonisomorphic. Their adjacency characteristic polynomials coincide by transpose, and A^j1=5^j1 in both at EVERY j. Every ordered directed path-cover count agrees too, by reversing each path including empty paths if permitted. This already disproves the n−1 conjecture for plain isomorphism at n=11; no minimal-order claim.

## Exponential family even modulo converse
At depth h use the complete ternary C3 substitution tree with 3^h leaf blocks, each independently T or T^T. Every block at any given level is regular of its common size, so the whole tournament is regular of order N_h=11·3^h and degree (N_h−1)/2; hence the complete row-walk tower is identical and the graph strong. For a nontrivial ordinal SCC source in a tournament its average score exceeds the global regular score, proving regular implies strong.

Adjacency polynomials are all identical: for a tournament block its coronal numerator satisfies q(x)=(-1)^m p(−x−1)−p(x), as in [pass100](https://github.com/eliottcassidy2000/each-problem/commit/6d24e7d149113a471f39e4809d5ca78b7c074fc8). A block substitution adjacency matrix differs from its block-diagonal part by a rank-one channel per ordered block pair. The determinant lemma expresses the full polynomial by the skeleton and the p,q of each block; replacing any leaf by its converse leaves them invariant, hence the full polynomial is common.

Even all ordered directed path-cover counts coincide. For a prescribed ordered family of paths in a block substitution, compress every maximal contiguous run in one block to that block's label. The resulting ordered words of block labels have adjacent distinct labels following skeleton arrows. For each block, the number of runs r is read off these words. Actual runs must cover every vertex of that block disjointly, and assigning its ordered r-path covers to the named runs is a bijection. Therefore each skeleton-word pattern contributes the product of its component's r-cover counts; those are unchanged by replacing T with T^T. Summing proves equality of every unmarked ordered path-cover count, including H. This argument works for any outer skeleton, not just C3.

For distinctness, in a C3 substitution with three nonempty blocks, the three blocks are exactly the maximal proper modules. A set containing vertices of two blocks and missing a vertex of the third cannot be a module (that missing vertex sees the two in opposite directions); once it contains the entire third block, any excluded vertex of either original block sees opposite directions to the other two. Thus any module meeting multiple blocks must be the whole graph. Isomorphism consequently preserves the three blocks up to cyclic rotation, and recursively all child block types. Let a_h be the number of isomorphism types: a_0=2 and
a_(h+1)=(a_h³+2a_h)/3
by Burnside on ordered triples under C3. In particular 2,4,24,4624,..., and a_h≥2^(3^h)/3^((3^h−1)/2) by dividing assignments by the number of tree rotations. Converse orbits contain at most two classes, so there are at least a_h/2 mutually nonisomorphic even up to converse. At order 33, the types C3[T,T,T] and C3[T,T,T^T] are neither isomorphic nor converse (rotation preserves the number of T leaves, global converse complements it). Thus the conjecture fails even after quotienting by converse.

## Controls and source dictionary
Seed obtained by two directed triangle reversals on the cyclic order-11 tournament; direct traversal verifies all row sums, antisymmetry, and exact triangle-pair census. The explicit pair statistic certifies nonisomorphism, stronger than relying on a backtracking output. All statements above apply to the displayed seed regardless of generation method. The ordered-path-run decomposition and module rigidity give exact all-depth proof rather than enumeration.
- [S316 integral staircase Jordan](https://github.com/eliottcassidy2000/each-problem/commit/ddbcdcd648d2292ec8c4e015b04d4d3becd074ed): a cyclic subspace may be much smaller than a whole state.
- [S30 strong cospectral H-fibers](https://github.com/eliottcassidy2000/each-problem/commit/6d24e7d149113a471f39e4809d5ca78b7c074fc8): ordinal wrapper recovers order, now cyclic regular wrapper erases ALL score powers.
- [S319 theta-block reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/d4db49414569fd290c4cef07f9b04b247df2d1a8): block symmetries preserve scalar spectra but different marks separate.
- Peer S277's all-ones skew spectral measure sees only one cyclic subspace; here even the full vertex-level walk tower is one-dimensional because regular. Peer S146 checked pass100's two order8 wrapped seeds separate at first newborn bit (603 vs519), encouraging the correct distinction between unmarked and marked path-cover statistics. No claim that the new regular family is indistinguishable under such marked births.

No resolution of the unrelated archived residue-6 kernel, nor Chan–Pak or A000568 asymptotics beyond the explicit family.