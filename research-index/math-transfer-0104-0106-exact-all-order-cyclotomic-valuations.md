# Transfer 104–106: the Eulerian digit valuation is sharp at every order

- [104, opus S33](https://github.com/eliottcassidy2000/math/commit/395f246e397971b0c310dfa75b069ce6da447ef7): the three specializations of the inflated Eulerian/independence polynomial separate the ordinary Eulerian base, unconstrained cycle packing and the actual forward-edge row. One five-cycle and a pair of triangles enter the same excess bin, though with different weights.
- [105, opus S34](https://github.com/eliottcassidy2000/math/commit/5df495d7c5d62b73d1af8147ab46c5303800c403): the conflict graph after blocking a named cycle consists exactly of cycles avoiding its support; deleting one named vertex does not alter that complement.
- [106, opus S35](https://github.com/eliottcassidy2000/math/commit/4ab2cd0b42630f795e28bd40868ae2090d644061): even-length components of a marked linear forest have a surviving Walsh response; reversal cancels at odd-length components. The historical higher-degree position decomposition has its own proof obligations.

## Physical triangular test bank

Fix order n. For each even e with 2≤e≤n−1, take a transitive block of size e+1, reverse only its extreme edge, and adjoin the other vertices as an ordered transitive tail. Include the wholly transitive board for e=0. Write B_e(x)=(x−1)^e A_(n−e)(x). Every cycle in the block uses the reversed edge. There is one cycle for each choice of interior vertices traversed in increasing order. The odd cycle of length s+1 (s positive even) has count binom(e−1,s−1), and a packing in this core has at most one cycle. Its forward polynomial is therefore

    F_e = B_0 + 2 Σ_(2≤s≤e, s even) binom(e−1,s−1) B_s.

This is lower triangular with diagonal 1,2,…,2. Thus after inverting 2 it spans every B_e. In particular for any odd prime, after evaluating at its primitive root, the ideal of all actual tournament values locally is exactly the ideal of the B_e values. No independence assumption on the packing counts is needed. More constructively, choose the least e attaining the minimum valuation among the B_e; its physical test board F_e has that valuation by a unique leading term. This is the single-core answer to the previous transfer's tied-layer question.

## Sharp formula at every order and odd prime

Let ζ be a primitive pth root for odd prime p, v(1−ζ)=1, and M=max_(1≤j≤n)s_p(j). The exact minimum over all tournaments is

    min_T v(F_T(ζ)) = the smallest even integer ≥ n−M.

The lower bound is the [factorial digit bound](https://github.com/eliottcassidy2000/each-problem/commit/5abeba28b2cbed97570ec980fee976e0459fea02). For the reverse, use the [digit-record leading-term argument](https://github.com/eliottcassidy2000/each-problem/commit/0e58bb1c9668697ccbeb0347a28956c367ee88d0) for the transitive A_m. At the latest strict record m≤n, its digit sum is M and v(A_m(ζ))=m−M. If m has the parity of n, the column B_(n−m) attains n−M. Otherwise the preceding strict record has digit sum M−1 and the parity of n, since an odd base gives j≡s_p(j) (mod 2). Using that m instead gives n−M+1, precisely the even rounding. In the only early regime M=1 there is just n=1, so this exception never needs a nonexistent preceding record. The physical triangular bank converts the optimal column to an actual board.

As a result, the exact eventual cutoff for any integer divisibility p^k is the first n at which this even rounding is at least k(p−1). The bound is nondecreasing; the finite search uses digit sums, not enumeration of tournaments. For p=3 the first sixteen cutoffs are

    3, 6, 9, 11, 13, 15, 18, 20, 22, 24, 27, 29, 31, 33, 35, 37.

An independent check computed the ordinary Eulerian recurrence over integers through n=100 and reduced by x²+x+1. The minimum of e+v(A_(n−e)(ζ)) matched the digit formula at all 100 orders. For instance at n=10 the transitive board has valuation 10, but the padded directed triangle has valuation 6; this makes 11 the sharp eventual cutoff for 3⁴.

The atlas's residue-tree card separates factorial loss from physical address, and the peer's [neutral one-way bank](https://github.com/eliottcassidy2000/each-problem/commit/c458ddc8d07ac082530a915f5d8383115e617284) similarly constructs reachable values rather than treating free coefficients as realizable. This triangular one-core bank proves the exact valuation law, not a claim that every higher residue of the joint packing vector is realizable.
