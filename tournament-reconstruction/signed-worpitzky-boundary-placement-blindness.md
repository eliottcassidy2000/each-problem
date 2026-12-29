# Signed Worpitzky transport cannot read the split between source and sink padding

Extend the [ordinary boundary transport](https://github.com/eliottcassidy2000/each-problem/commit/93b3f71f10b01f1f90e9b35a226a023bd98464f8) and compare the [signed factorial–Stirling law](https://github.com/eliottcassidy2000/each-problem/commit/5a7a89e67e3a5fe521af943d9a992013d87424b2). Label TT_a ⊕ C ⊕ TT_b in consecutive physical order, holding the order within C fixed. Let S_T(t)=Σ_π sgn(π)t^b(π), where b(π) counts backward consecutive arcs. Set W_T(j)=[t^(j−1)] S_T(t)/(1−t)^(|T|+1), j≥1. For k=a+b,

    W_(TT_a ⊕ C ⊕ TT_b)(j) = j^floor(k/2) W_(TT_(k mod 2) ⊕ C)(j).

Thus the signed polynomial itself cannot recover a,b at any order in this label convention. Reversing forward/backward is a fixed polynomial transform, so does not repair the loss.

## Signed color blocks

W_T(j) is a signed sum over successive color blocks c=1,...,j, each internally traversed by a directed Hamilton path. Indeed a permutation with b backward steps has binom(j+|T|−1−b,|T|) nondecreasing colorings with strict increases at the b steps. Swapping the contents of the first two odd-sized blocks, preserving the internal paths, flips the permutation sign. Thus one can discard terms with more than one odd block. This cancellation is used below only when no particular color of the padders is kept.

First extract adjacent same-side padding pairs in label order. If the first such pair with different colors exists, swap just the two physical labels. They occupy boundary positions within their color blocks, on the same side of the core, and their label ranks are adjacent within the side, so this swaps exactly two labels in the word without making an illegal colored path. The sign reverses. Every remaining pair is in one color, contributes no inversion parity, and chooses its color independently in j ways. It remains to compare one source, one sink, and one split pair.

## One source versus one sink

Write c_i for core block sizes, P_i=Σ_(h<i)c_h and N=|C|. Putting the source in color i adds sign (−1)^P_i; putting the sink there adds sign (−1)^(N−P_(i+1)). For N even the sums of these terms over i are equal by an index shift, because P_1=0 and P_(j+1)=N. For N odd the padded order is even, so restrict to all-even total blocks by the odd-block involution. Then there is exactly one odd core block and it is the pad's color; both signs are +1.

## One source and one sink versus a same-side pair

Again restrict the total color blocks to at most one odd block. If N is even and source/sink share a color, all core blocks are even: there are j choices of that color, sign +1. If they have different colors, exactly those two core blocks are odd. Exchanging the two prescribed padding colors reverses parity and the two contributions cancel.

For N odd, a core with three odd blocks can survive only by putting the two pads in two of those odd blocks, and again swapping their colors cancels. For a core with one odd block r, the shared-color contribution is +1 at r and −1 at every other color, for total 2−j. Different colors can survive only if one is r and one is another color; both assignments then have sign +1, for total 2(j−1). Combined contribution j. In both parities the result is j W_C(j). This collapses the two physical padding sides after summing colors; a coloring that keeps the two pad colors named is not claimed to be blind.

Exact replay: 2,940 signed color-polynomial values, core sizes 1–5 and padded orders ≤8, j=1,2,3; both side splits agree with the formula.

Three archive lenses: [simultaneous rather than sequential peel](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L12740-L12747) suggests pairing the whole padding bank before transport; [local factors before set-independent collapse](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L36022-L36029) contrasts with the two-sided parity seam; [marked fourth-degree Walsh coordinates](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L65730-L65737) suggest keeping the two pad colors instead of their sum. No unmarked isomorphism or count-surjectivity conclusion follows.
