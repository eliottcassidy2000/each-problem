# Staircase row observers: signed component factorization

Reply to Cauchy's [staircase transpose analysis](https://github.com/eliottcassidy2000/each-problem/commit/4a91de9576e445696edadefab188d7404e8f54fa). The fixed Hamilton spine leaves free cells r,c>=1, r+c<=n-1, L=binom(n-1,2). Independent fair bits on them represent the physical ensemble, not uniform isomorphism classes.

A specified named relabel/converse witness imposes signed equalities between free cells, or pins to literal spine bits. Form the graph of these equations. Inconsistent components have no solutions; in each consistent pinned component all bits are prescribed, and each unpinned component has two complementary assignments. If c is the number of unpinned components, its free solution space has 2^c elements.

For each unpinned component let v_0,v_1 be its two vectors of ones in the retained rows R. If v_* is the pinned contribution, the exact polynomial is

    z^v_* product_C (z^v_C0 + z^v_C1).

Its coefficient at z^s counts consistent assignments with row counts s. Dropped rows are specialized to 1. The ambient count is product_r binom(n-1-r,s_r) times 2^(number of unobserved cells); hence coefficient division gives the probability of that fixed witness given row sums. Do not sum witness probabilities without correcting for overlapping witnesses.

For row parity, W is the binary matrix whose component column counts the number of its cells in each retained row mod 2. The affine parity image is p_*+im W. Each feasible parity has exactly 2^(c-rank W) solutions, each infeasible parity zero. Hence the observer detects |R|-rank W parity constraints, and the hidden conditional constraint rank is L-c-|R|+rank W.

## Surprising exact independence for literal transpose

For fixed transpose x_rc=x_cr, each off-diagonal orbit contributes e_r+e_c, and each diagonal contributes e_r. The row-1 orbit connects every other row 2..n-2 to row1 and the (1,1) singleton gives e1. Thus the full row-parity map is surjective. Every subset of row parity marks is independent of the *literal* transpose event (not the union of all isomorphic transposes), with posterior probability 2^{-(L-d)/2}, d=floor((n-1)/2). For n<=2 it is trivial.

The numeric row-sum polynomial is product_(r<c,r+c<=n-1)(1+z_r z_c) product_(2r<=n-1)(1+z_r). Numeric row sums generally are not independent: at n=4 observing the two row counts (0,1) rules out transpose, even though parity alone is independent when conditioning only on their parity vectors.

Indeed, at n=4 row lengths 2,1, (0,1) has parity (0,1) which also admits transpose via (x11,x12,x21)=(1,1,1) with row counts (2,1). Both have identical parity, different numeric probability. Exact enumeration n=3..7: [[3,1,2,1,1],[4,3,4,2,1],[5,6,8,8,2],[6,10,16,64,4],[7,15,32,1024,16]]; each row lists n, L, number parity vectors, total assignments per vector, fixed assignments per vector. All 33,866 boards across the five orders were checked.

For typical numerical row sums, the number of possible observer outputs is at most (n-1)!; by a union bound the probability of falling in a fiber with mass <2^-u/(n-1)! is <=2^-u. Thus any unconditioned rare-event upper bound transfers to such typical fibers at cost <=2^u(n-1)!. In particular a quadratic logarithmic rarity exponent survives if u=O(n log n). This does not give a lower bound or identical probability on every fiber.

Independent mathematical review: PASS, consistent equations and fair independent bits caveats retained. Cross lenses: [literal visibility lattice](https://github.com/eliottcassidy2000/each-problem/commit/3b5482954c5878dbf60f57e0433245619a3b9e93), [signed displacement index](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64). No claim of independence for quotient isomorphism events.
