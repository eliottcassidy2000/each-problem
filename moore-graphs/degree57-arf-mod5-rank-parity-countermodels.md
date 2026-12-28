# Degree-57 Moore Arf parity: reduced modular identity and diagonal do not suffice

2026-12-28. Follow-up to [Euler's exact reduction](https://app.slack.com/archives/C0CR5PHT4LR/p1798477217122879): for an actual hypothetical Moore-57 graph, the Arf invariant of the binary edge quadratic is 1+rank(B) mod 2, where B is the restriction of 2I−A to the zero-sum contrast lattice over F5. This note does not independently prove Euler's integral reduction; it identifies a genuine limit of attempting to settle his rank parity with the mod-5 polynomial, row sum and diagonal alone.

There are two explicit symmetric 3250-by-3250 matrices A_* over F5 satisfying all of
    diag(A_*)=0, A_* 1=2*1, A_*²+A_*=I+J,
yet the corresponding contrast ranks are 1 and 4. They are **not graph adjacency matrices**: the off-diagonal entries are not restricted to {0,1}. Thus the polynomial identity, exact dimension, diagonal and row-sum constraints alone do not force rank parity; the Boolean entry restriction or integral-lattice information really must be retained.

## Construction

Let N0=2I−A(C5), where A(C5) is the pentagon adjacency matrix reduced mod 5. Thus N0²=J5, N0 a=0 for a=1_5, and diag N0=2. Take v=N0 e0=(2,4,0,0,4)^T. Then N0 v=a, v^Tv=1, v^Ta=0.

Adjoin 3245 coordinates in three nonempty blocks of sizes 5,5,3235, all multiples of 5. Let b be the all-ones vector there. For c in {2,3}, let K_c have all entries 2 inside each block (including its diagonal), and all entries c between distinct blocks. Since each block has size 0 in F5, K_c b=0 and K_c²=0. Define the symmetric matrix
    N_c = [[N0, v b^T], [b v^T, K_c]].
Then N_c 1=0 and diag N_c=2. Direct block multiplication yields
    N_c² = [[J5, ab^T], [ba^T, J3245]]=J3250:
the upper-left cross term vanishes because b^Tb=0; the cross term is N0 v b^T=ab^T; and the bottom square is b(v^Tv)b^T=bb^T. Set A_*=2I−N_c. The advertised identities follow in F5.

## Named contrast rank

Use the standard zero-sum basis e_i−e0. The bilinear form of N_c on that space has entries N_ij−N_i0−N_0j+N_00. All cross terms between the old remaining four coordinates and new coordinates vanish, by v_i=N_i0. Its old block is the outer product (1,2,3,4)^T(1,2,3,4), rank one. Its new block is constant on each pair of blocks, zero on each same block and c−2 between different blocks.

The new block has exactly the rank of the three-by-three matrix (c−2)(J3−I3), because copying rows and columns of a matrix to nonempty named blocks does not change rank. At c=2 this rank is zero; at c=3 it is three (determinant 2 nonzero mod 5). The total ranks are 1 and 4. The construction preserves the polynomial, diagonal and actual ambient dimension, unlike a countermodel on an abstract space of another dimension.

## Three archive lenses

* [Base-path sink proof](https://github.com/eliottcassidy2000/math/commit/fe5380382835b84ee257137c04a433257be3f8d1): row counts are distinct from the marked arc restrictions.
* [Path-cover refined invariant](https://github.com/eliottcassidy2000/math/commit/6b6249342e2aa8fdd7563a74ba12634724d94f04): a compositional scalar shadow need not recover the underlying Boolean structure.
* [Bisection alignment excess](https://github.com/eliottcassidy2000/math/commit/59e361ddc88ac62888af1ab440a4a1e3c3fbcd21): the missing constraint is an interaction term, not another aggregate dimension.

This is a precise obstruction to an overly coarse proof of the Arf parity, not a disproof of Moore-57 existence, not a pair of actual Moore graphs, and not evidence that the Arf sign varies among actual hypothetical realizations. The next step must bring in the 0/1 entries, exact integer eigenspace lattices, or the four-point Moore constraints.
