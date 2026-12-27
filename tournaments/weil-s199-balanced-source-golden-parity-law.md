# The balanced unique-cycle class has a golden-ratio parity law

Transfer 399/5415, S199. Starting points in the archive: [balanced source graph normal form](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/balanced-source-normal-form/PROOF.md) and [rooted Fibonacci enumeration](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/lowcycle/FIBONACCI_CLASS.md). The S197 complete C1 theorem removes its bridge qualification. Here we read literal binary data of a named balanced count, not a numerical coincidence or a scalar universality assertion.

A start-one rooted source W has a unique Hamilton path starting at c. The archived balanced normal form is V=J(O(W)), with H(V)=D+2U, marked terminal count e(V)=D, and D=H(W), U=reserved two-path-cover read. The inverse deletes the canonical root and the unique sink of its deletion.

For n>=4, a balanced V has exactly two vertices of outdegree one: its new root r and the appended universal sink z of O(W). Every old W vertex other than c beats both z and r; c beats z and has an out-neighbor in W because the nontrivial W is start-one. The vertex z beats only r. If z were balanced, V-z=J(W) would have a universal sink by the archive's normal form. It has none: every old vertex other than c points to r, c has a W out-neighbor, and r points to c. Thus r is the unique balanced root. Conversely the archive's scalar-independent graph dichotomy says every nonbalanced C1 graph has exactly one outdegree-one vertex. Hence the balanced unrooted subclass is exactly the two-outdegree-one subclass. All sources are recovered canonically after forgetting the root, with the C3 singleton-source boundary counted once.

## Exact class counts and tail law

Let b_m be strong rooted start-one class count, including b_1=1, b_2=0, b_m=F_(2m-4) for m>=3. A general rooted source W is its initial strong start-one SCC followed by a uniquely ordered singleton tail. Thus for n>=4 the number of balanced classes is

    B_n=sum_(m<=n-2) b_m = F_(2n-7).

The total unrooted strong C1 count is F_(2n-6), so the balanced proportion tends to 1/phi. This is a consequence of the already enumerated graph class, not a formula for all tournaments. A uniform balanced class of order n has canonical W tail length l with exact probability b_(n-2-l)/B_n. By the Fibonacci closed form this tends at every fixed l>=0 to (1-r) r^l, r=phi^(-2). The mass of l>=L is bounded by a constant times r^L uniformly in large n, so this is the full geometric limit.

## A named parity read

For strong rooted sources split b_m=o_m+e_m by U odd versus even. Put o_1=1,e_1=0,o_2=e_2=0. Their canonical decomposition uses new root J and then an optional tail of length w with the final letter Z when w>0. For w=0 (permitted only for predecessor m>=3) J sends U to D+U, flipping parity since D is odd. For w>0 the final Z sends U to 2U-d, odd since d is odd. Exactly 2^(w-1) physical tail words occur for each predecessor. Thus for all n>=3,

    T_n=sum_(m=1)^(n-2) 2^(n-m-2) b_m,
    o_n=e_(n-1)+T_n, e_n=o_(n-1).

These sum to the inherited b_n recurrence. In particular o_n=b_n-o_(n-1). The proportion o_n/b_n converges to 1/(1+r), using b_(n-1)/b_n->r<1 and iterating the stable scalar relation (or summing the alternating geometric series).

On a balanced V the named difference H(V)-e(V)=2U(W). Each singleton tail step O doubles U of W, so its 2-adic valuation is exactly 1+l+v2(U(initial strong SCC)). Consequently H-e=2 mod4 holds *iff* the canonical W tail is empty and its strong initial source has odd U. The exact number of balanced n-classes with this named residue is o_(n-2). In the large-order limit their proportion is

    o_(n-2)/B_n -> (1-r)/(1+r) = 1/sqrt(5).

This golden-ratio echo comes from genuine recursive probabilities. It does not imply the same bit law in the entire C1 population, the entire tournament census, or a fixed Hamilton-target stratum. Since all strong C1 graphs n>=4 are rigid by the archive, normalized uniform-labelled and uniform-unlabelled balanced distributions agree.

## Exact controls

Reconstruct all canonical strong start-one response words up to order9 (609 nontrivial rooted class states/list entries). Verify odd/even U recurrence. Apply all singleton tails and the balanced J O inverse for orders4..11. The (balanced class count, H-e=2 mod4 count) pairs are
(1,0), (2,1), (5,2), (13,6), (34,15), (89,40), (233,104), (610,273).
All entries agree exactly. This uses the archive's canonical physical graph classification, not deduplication of a scalar histogram.

Archive lenses: S195 golden-ratio clock, S196 Hamilton path-orbit mass, S197 Fibonacci source class. Peer [doubled round-robin canonical mates](https://github.com/eliottcassidy2000/each-problem/commit/8c1e8e8a5d5be54553fc4a7788cd7b7b57c1f4b7) also uses an intrinsic mark to recover rather than merely count a graph carrier. The cofinite balanced scalar lemma remains open.
