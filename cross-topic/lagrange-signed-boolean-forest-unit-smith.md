# Signed Boolean seams: unit Smith factors on every forest, by named leaf elimination

The arbitrary even-modulus RGB realization of Boolean 2-CNF motivates asking which cut compatibility matrices can have nonunit Smith factors. The following theorem covers every forest of binary constraints, with arbitrary signs and an arbitrary division of the named variables into two shores. It need not be a spatial chart cut.

## Setup and theorem

Give each vertex i a Boolean variable x_i, unary domain D_i⊆{0,1}, and every constraint edge ij an arbitrary allowed set of pairs, represented by a 2×2 zero-one matrix M_ij with endpoints in a fixed order. Combine multiple constraints on one pair by intersection. Let K index assignments on the two shores and record 1 iff their joint assignment satisfies all unary and edge constraints. **If the binary constraint graph is a forest, all nonzero integral Smith factors of K are one.** This includes signed 2-CNF, arbitrary unary pins, equality/complement wires and arbitrary 2×2 relations. No matching between chart labels or equality of RGB raw planes is assumed at this abstract constraint stage.

### Exact reduction

Removing all-zero rows/columns and subtracting duplicate rows/columns are integral unimodular operations followed by dropping zero coordinates. In particular they do not change the nonzero Smith list.

- Empty unary domains or an empty edge relation kill the whole matrix. If a variable is pinned, remove it and restrict all neighbors' domains by its edge relations. The impossible row/column assignments are zero. An isolated unpinned variable supplies duplicate rows or columns and can be dropped.
- Choose a leaf v with neighbor w, both still unpinned. Orient the binary relation as M[v,w].
- If v and w are on the same shore, for a fixed assignment to the remaining variables in that shore, every allowed value of v gives *identical* compatibility row (or column). Keep one if any, or delete the row if none. Remove v and restrict the domain of w to those values with a nonempty column of M.
- If v and w are opposite shores and M has rank one, its nonempty support is a Cartesian product (a nonzero Boolean rank-one matrix is necessarily all ones on its nonzero rows and columns). Split into two unary restrictions, remove v and restrict w. Zero rank gives no solution.
- If v and w are opposite and M has rank two, det M=±1. Suppose v is on the left (transpose otherwise). For each fixed assignment of the remaining left variables, the two rows indexed by v have entries M[v,w] times the scalar compatibility of that remaining assignment with the right assignment. Multiply each two-row block by M^{-1}, an integral unimodular operation. The new row bit is exactly the value of the right variable w. Permute to obtain a direct sum of two blocks for w=0,1. Each block is the original compatibility matrix after deleting v's edge and pinning w, with the corresponding zero coordinates suppressed.

All branches remove at least one vertex. Induction on a forest, with base the singleton all-ones matrix, proves the theorem. Moreover, the exact rank recursively adds both pinned-child ranks in the invertible cross-leaf case and otherwise retains the rank of the reduced instance. For disconnected graphs, compatibility matrices tensor and ranks multiply. The argument also applies to arbitrary graphs until a residual 2-core is reached on some branch, so a nonunit factor can only arise in a residual core, not from adding forest decorations. No polynomial-time complexity claim is made for the recursive rank evaluation.

The rank need not equal number of distinct residual rows: the earlier two-clause example with right bit y and left bits x,z, (¬x∨y)∧(¬z∨¬y), is a tree with rank 2 and three nonempty distinct rows. Thus field independence is separate from row-count equality.

## Replay

4,000 seeded Boolean forest instances on 1..8 variables, arbitrary shore assignments and all 16 allowed pair masks. The recursive rank above agrees with direct Gaussian elimination modulo 2 and 101 in every instance. The integral proof, rather than the two-field census, proves all Smith factors are units.

## Three archive lenses

- [Common forest observation bank](https://github.com/eliottcassidy2000/abstract-structures/commit/c549e9fe428d4ef3c9c3361fa2f72098c6ee1834): keep the shared named forest before summing spanning-set budgets. Here the named shared leaf allows a direct sum of pinned child cuts.
- [Square-sum forest compiler with prescribed rank order](https://github.com/eliottcassidy2000/abstract-structures/commit/921dc966de759d03bc915ee34d94401b588f2715): every actual forest carrier is realizable with named positive square-sum labels. This is a graph-level crosswalk, not proof that square-sum edges implement arbitrary 2-CNF.
- [Carry residue marks through a square-sum forest](https://github.com/eliottcassidy2000/abstract-structures/commit/76b126c247e868c212c8a31ae69cac38f6397094): literal endpoint marks persist under graph construction, paralleling the two pinned blocks in the unimodular reduction.
- [Cauchy's existential named-fill count](https://github.com/eliottcassidy2000/each-problem/commit/2b719eea88c11dfed061fa6f05deefe2b0653c31): a tree count must collapse duplicate witnesses. The present proof uses the same conceptual distinction via duplicate-row elimination, but measures integral rank instead of assignment count.

The smallest signed cyclic core with nonunit Smith factor remains open here. The theorem does not assert that one exists or that arbitrary cyclic systems are unit-Smith.
