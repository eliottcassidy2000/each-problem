# Exact coarse query cost of a two-front Gilbreath collision

Use [Gauss's two-mark formula](https://github.com/eliottcassidy2000/each-problem/commit/9b5e82069337c83214eba059bb8c552765d585c6) with k>=2 intervening half-gaps 1+x_i, x_i binary, and marks h_L,h_R>=k+1 so neither front folds before first collision. At that collision the output is |Delta-F(x)|, with Delta=h_L-h_R and F=S_L-S_R the difference of binary boundary sums. A coarse interval query gives x_i XOR x_j (equivalently a two-site parity comparison); one optional absolute anchor gives x_a. Then:

- Equal marks, k>=3: comparison queries alone cannot compute the collision, even if every pair is read. With one anchor at any interior site, the exact adaptive and fixed worst-case budget is k-1 reads including the anchor.
- Equal marks, k=2: one comparison suffices without an anchor.
- Unequal marks: no comparison-only decoder at any k>=2. With one absolute anchor the exact budget is k reads including it.
- Recovering the two boundary sums rather than the collision costs k reads with one anchor. Comparisons alone cannot recover them.

Proof. The first row of the boundary ledger contributes 1+x_1 and 1+x_k; after that the rows are binary, hence adjacent absolute difference is XOR. Let L_j,R_j be the left and right binomial XOR forms at depth j of the x array, j=0,...,k-1. Then F=sum_{j=0}^{k-2}(L_j-R_j), since the final pair coincides. At those depths the left form uses the left endpoint and not the right; conversely for the right. Flipping both endpoints flips every form in this sum, so negates F. For equal marks the quotient is therefore recovered by comparing the two endpoints and reading the k-2 interior bits using one anchor and a spanning tree of pair comparisons there.

The maximum F=k-1 occurs uniquely at x=e_1: each R_j must vanish, and their triangular system with leading coefficient one on x_{k-j} forces the last k-1 bits to zero; then L_0=1 forces x_1=1. Likewise the minimum occurs only at e_k. Any path of an adaptive deterministic query tree is an affine system over F2, with solution-set dimension at least k minus the number of queries. For equal marks a transcript reaching the maximum absolute collision must fit into a two-point set, so at least k-1 reads. At unequal marks the maximum collision occurs at just one endpoint vector, so at least k reads. An anchor and k-1 comparisons can recover all bits. For the pair of boundary sums the unique minimum S_L=1 is the all-zero input, because its k left linear forms are triangular; this gives the same k lower bound.

All comparisons are invariant under simultaneous complement. In F this complement flips j=0, leaving every j>=1 form (each has an even number of terms). At e_1 the two F values are k-1 and k-3; at e_k the same values negated. Equality of the two absolute collision values in both comparisons would require Delta=k-2 and Delta=-(k-2), hence only Delta=0,k=2 is possible. For the separate sums just compare the all-zero and all-one tapes: the first cells differ and later cells coincide.

This is an exact query/completion model, not a result about which binary interiors occur among actual consecutive prime gaps. Folding and unequal anchor locations outside the stated regime are separate questions.


## If the observations are literal interval sums on the half-gap tape

This is a different query bank from pair comparisons of the half-gap bits used above. Allow the parity of x_a+...+x_b, including singleton intervals. Then there is no separately supplied anchor: equal marks cost exactly k-1 such reads, and unequal marks or recovery of both sums cost k. For equal marks read the k-2 interior singleton bits and the parity of the full interval, which gives the XOR of the two endpoints. For the other tasks read all k singleton intervals. The same affine transcript lower bounds apply because each interval sum is a linear form. Thus the comparison-only impossibility does *not* apply if singleton or full interval sums are available.
