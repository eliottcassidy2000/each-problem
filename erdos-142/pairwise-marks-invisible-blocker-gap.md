# All pairwise mark overlaps can miss the physical blocker LP gap

The [two-label alignment collision](https://app.slack.com/archives/C0CR5PHT4LR/p1798259926022549) extends to three labels. There are two actual 3-AP-free blocker boards on the **same old set** with identical per-label counts, all pairwise label-overlap counts across digit fibers, edge counts by lane pair, degree histograms by seed position, and integer repair cost, but fractional cover differs by \(k/2\). The construction works at a fixed fraction of the true extremal scale, not on known near-extremizers.

## Three-label seed
Take \(A_0=\{0,22,33,35,36\}\) in order, seam 37, and \(B_0=\{37,44,72\}\). The consecutive path edges have labels \(44,44,37,37\), respectively; the first-to-last edge is labeled 72. All other \(2q-p\) values miss \(B_0\). Both seed sets are AP-free, and no two new sites force any old site out. The old deficits \(37,15,4,2,1\) cycle through an odd doubling orbit modulo 7. For a set \(S\) of present seed labels, the integer cover cost is precisely \(|S|\): a singleton gives one edge or a two-edge wedge, two labels give a path of length three or four (plus possible isolates), and all three give \(C_5\). All proper subgraphs are bipartite and have integer fractional cover; the full seed has fractional cover \(5/2\).

## Same second-order marks, different repair
Choose any AP-free digit set \(C\subset[0,X)\), put \(\ell=7(X-1)+1\), and retain \(A=\ell A_0+7C\). Attach \(k=\lfloor |C|/4\rfloor\) digits to each of the four even-weight masks on the three labels in one board; attach \(k\) digits to each of the four odd-weight masks in the other. Use mask zero on any leftover digits in both. The new points with mask \(S\) at digit \(c\) are \(\ell b+7c\) for \(b\in S\). Each label is present at \(2k\) digits, and every pair overlaps at \(k\) digits, in both boards.

The same [mod-7 no-carry proof](https://github.com/eliottcassidy2000/each-problem/commit/a9c0ee9e8c058a8c7dd6d0fe685cfb0c8f1befbb) applies to any masked lift: reduce the relation modulo 7, divide, then use the digit-width bound. AP-freeness, zero forced deletions, and exact independent copies of the seed masks follow. Edge counts are determined by the one-label marginals. Each old seed position touches at most two label families, so its degree histogram also agrees under the two mask distributions. But the full three-label mask occurs zero times in the even bank and \(k\) times in the odd bank. Consequently the repair costs are
\[
\tau_{\rm even}=\tau_{\rm odd}=6k,\qquad
\tau^*_{\rm even}=6k,\quad \tau^*_{\rm odd}=6k-k/2.
\]
A replay enumerating all 32 vertex subsets checked every one of the eight seed masks. The equal histograms do not mean the degree of a given named digit agrees; reading that named pairing supplies more information.

If \(C\) is maximal then \(|A|=5r_3(X)\ge(5/259)r_3(37\ell)\) by partitioning into intervals of width \(X\). This refutes second-order mark aggregates as exact detectors even at a fixed positive relative density and with the same old set. It neither gives a near-extremizing cheap batch nor resolves either signed mean.
