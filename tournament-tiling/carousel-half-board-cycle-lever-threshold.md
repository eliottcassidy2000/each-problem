# The first cheap odd cycle in a carousel lies above half the board

For a named odd directed cycle C in the carousel on n=2m+1≥5, the [cycle lever](archive-mar13-kind-pasteur-s60-marked-cycle-marginals.md) is 2H on the induced complement of its support. The minimum possible lever is 2, and it occurs at odd length r exactly when r>m. This is about removing one cycle activity from a polynomial, not removing an arc.

## The single-gap certificate

Order any support circularly. If some gap exceeds m, the support is transitive: it fits inside a forward interval of length m. Otherwise its circular order is a directed Hamilton cycle. The long gap, when it exists, is unique, so for retained size t from 2 through m+1 there are n·binom(m,t−1) transitive cards: choose the first vertex after the gap and choose the rest among its next m successors. For t=1 this still gives n, and there is one empty card.

A complement is too large to be transitive when r<m. When r=m it could only be the full contiguous interval of size m+1, but the removed support would then be transitive too and could not carry C. When r=m+1, every transitive complement of size m works except the n contiguous ones, by the same gap criterion. For r≥m+2 every support of size r is strong, so all the transitive complements counted above work. Below the threshold every actual cycle leaves a strong complement, and the lever is at least 2·5^((n−r−1)/3) by [Busch's lower bound for strong tournaments](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3).

## Actual cycle multiplicity on the first eligible odd length

Normalize the first retained label after its long gap to 0. The removed support includes the whole transitive run m+1,…,2m.

* For even m, the first eligible length is m+1. There is one other removed vertex a∈[1,m]. Deleting a from a putative spanning cycle leaves the unique increasing path on the run; its endpoints close through a exactly when a<m. Thus there are n(m−1) actual cycles, one per such support.
* For odd m≥3 the first eligible length is m+2, with two removed vertices a<b in [1,m] beyond the run. Root a cycle at a. Split the run into increasing lists X between a and b and Y between b and a. Empty X is always allowed. For nonempty X, partition the run into consecutive pieces of lengths L=a, M=b−a, R=m−b. X must meet L and R, and Y must meet L∪M and M∪R. These tests enforce exactly the four marked joins, since a beats the first a run vertices and b beats the first b. If R=0 only empty X works. Otherwise the number of cycles on that support is
  `1+(2^L−1)(2^R−1)2^M−(2^L−1)−(2^R−1)+1`.
  The bad nonempty choices contain all of L∪M or all of M∪R; their intersection contains the entire run. Sum this over the positive three-part compositions of m, and add m−1 cases from R=0. For clarity, the sum of `2^(L+M)+2^(M+R)` is `2∑_(j=2)^(m−1)(j−1)2^j`, and the sum of `2^L+2^M+2^R` is `3∑_(j=1)^(m−2)(m−j−1)2^j`. Combining these with the two constant terms per composition gives, across every normalized start,
  `(m−3)(m−4)·2^(m−1)+(m+1)(2m−5)`.
  Multiplication by n gives the full number of individual cycles.

I replayed the first eligible layer on every normalized transitive card through order 19, counting rooted cycles literally. In particular order 11 gives 110 supports but 682 cycles, whereas order 13 gives 65 supports and 65 cycles.

| n | First eligible odd length | Supports | Individual cycles |
|---:|---:|---:|---:|
| 5 | 3 | 5 | 5 |
| 7 | 5 | 21 | 28 |
| 9 | 5 | 27 | 27 |
| 11 | 7 | 110 | 682 |
| 13 | 7 | 65 | 65 |
| 15 | 9 | 315 | 12600 |
| 17 | 9 | 119 | 119 |
| 19 | 11 | 684 | 148390 |

## Large and small cost at the same length

For n=4k+1, k≥2, all even-labelled vertices form a directed cycle of length 2k+1 in circular order. The odd-labelled complement is strong: its ordinary gaps are 2 and its one wrap gap is 3. It gives lever at least 2·5^((2k−1)/3) at exactly the length where the minimum is 2. Thus exponential variation remains even after fixing the length and the circulant family. Keeping one actual circular gap certifies the cheap support, and the named joins count its multiplicity.