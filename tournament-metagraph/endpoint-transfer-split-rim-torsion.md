# Endpoint-transfer Smith torsion splits on singleton rims

Use the physical fixed-Hamilton-path transfers A_n and B_n of [Littlewood's singleton-padding theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/709e9693846d7996a68180f953dd1b306bda403f). A column of A_n is indexed by a child class and a row by the class seen on deleting the last vertex of its spine; B_n sums over the ordinary classes in each pair of converse classes, each class once. Write F(T)=H(T)/|Aut T| for the number of distinct path charts of T.

**Ordinary transfer.** Every row with terminal singleton SCC splits off Z/F(T) from the integral cokernel, simultaneously. The rest of the cokernel is exactly the cokernel of the matrix projected onto the other rows.

**Converse-merged transfer.** Every merged row with both first and last SCC singleton also splits off Z/F(T), simultaneously, with the analogous residual projected cokernel. This is a splitting of cyclic summands, not just a lower bound on the gcd of maximal minors. No saturation claim is made for the residual coordinates.

## Ordinary proof

All paths in T end at its unique sink s. For a fixed parent chart, extensions are specified by the set S of its vertices beating the appended last vertex; s in S is the only condition for retaining the spine. For a specified child class W, the number of such sets S is independent of the chart: identify each chart with a fixed representative of T, and use the corresponding bijection of subsets, preserving s and the child class. Thus the ordinary entry at (T,W) is a multiple of F(T). As in the singleton-padding proof, the child T joined to a sink has only the parent T and gives precisely F(T)e_T. Taking these columns simultaneously proves the splitting.

## Converse proof

Both orientations of a doubly rimmed row have a unique sink, so every integer in that merged row is divisible by F(T), including at self-converse rows. For a nontransitive marked row orient T so its trailing singleton count r is at least its leading count l, where l,r>=1. Select [T joined to a sink]. Its displayed orientation has each path ending at the added singleton; the converse orientation deletes the original first vertex of a path in T. That vertex is always the same first singleton v. In the merged row coordinates its column is exactly

    F(T) (e_[T] + e_[(T-v) joined to a sink]).

The two terms differ because the longer singleton rim strictly increases. The child is not self-converse. The correction either stays among doubly rimmed rows or falls outside, and stays in the same class of trimmed core up to converse, with the same F(T). To see the splitting, replace each marked ambient basis vector e_[T] by e_[T]+e_correction. Keep all unmarked basis vectors; a transitive row uses e_[T] alone. In order of increasing longer rim this is a unitriangular basis change. When solving for the new marked coordinates, only earlier marked coordinates with the same F(T) can be subtracted. Thus divisibility by F(T) persists in every new marked coordinate. The selected columns are now pure F(T) times their basis vectors. Eliminating them gives all the indicated cyclic summands and projects the remaining part to the unmarked rows. This proof includes ties in the original rim orientation, since every correction increases the longer rim strictly regardless of the choice.

## Unbounded exponents

Take a cyclic three-block tournament where the first block is a transitive k-chain (k>=2) and the other two blocks are singletons b,c, with chain to b to c to chain. Except for c followed by the whole chain and then b, every Hamilton path inserts adjacent b,c between two increasing pieces of the chain; the first piece is an arbitrary subset. Hence H=2^k+1. This board is rigid: each outdegree occurs at most twice (chain degrees 1,...,k, singleton degrees 1,k), so its automorphism group embeds in a product of groups of order <=2. The only such automorphism group of a tournament is trivial: an involution would reverse an arc on a transposed pair. The cases k=2,3 give F=5,9.

Join a copies of the four-site board and b copies of the five-site board in SCC order. Paths and automorphisms both multiply, so F=5^a 9^b. Adding boundary singletons leaves F unchanged. Consequently Z/(5^a 9^b) is a direct summand of the ordinary transfer cokernel at every parent order >=4a+5b+1, and of the merged cokernel at every parent order >=4a+5b+2, for nonnegative a,b not both zero. This is stronger than a finite odd-prime rank failure, but does not settle primitive-row saturation.

## Replay and archive

The ordinary sink-row divisibility and merged double-rim divisibility were replayed on every fixed-spine child through order eight (2,097,152 charts at order eight). At parent orders 3,4,5,6,7 the respective marked-row counts are (1,2,4,12,56) and (1,1,2,3,10). Independent modular replay first sees the ordinary ranks at parent order five drop from 12 to 11 at both 3 and 5, and the merged ranks drop from 10 to 8 and 9. These finite checks are not needed for the all-order summand construction.

The [SCC Hamilton kernel](https://github.com/eliottcassidy2000/each-problem/commit/c02c230222aefadceafa82a98f276705e9c68242) gives the component factorization used for large exponents; [HP-only versus star span](https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd) warns that controlling only a visible subspace may leave a residual quotient; the [directed deletion-contraction comparison](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e) is a precedent for isolating the named deletion rather than replacing it with an unmarked count. The key extra step beyond Littlewood's odd minor is the divisibility-preserving change of integral basis.