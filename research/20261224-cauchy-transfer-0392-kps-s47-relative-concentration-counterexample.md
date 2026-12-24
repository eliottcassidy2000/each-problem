# Transfer 392 — S47: relative degree concentration and Euler dichotomy both fail, even strongly connected

Source [S47 hereditary seesaw](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-114-from-kind-pasteur-2026-03-09-kind-pasteur-s47-i-injectiv.md). Its proposed HYP-391 relative Euler characteristic is −1 for good vertices (child H3=0), 0 for bad (child H3≠0); HYP-392 says relative homology vanishes outside degree3 when parent β3=1. Both are false even on a strong eight-vertex board in the archived distinct-vertex convention over Q. Use T8 mask 171106702 from [transfer 390](https://github.com/eliottcassidy2000/each-problem/commit/9a5b9c4f5d8ccb896879ce96080b4706332a7522); it is strong by forward and backward reachability from vertex0, and has Betti vector (1,0,0,1,1,0,0,0).

Delete v=2: child Betti (1,0,0,0,0,0,0). It is good, yet χ(T)=χ(T−2)=1, so χ_rel=0, not −1. The long exact sequence gives H3_rel=Q and H4_rel=Q, with all other relative groups zero. In particular H4_rel≠0 although β3(parent)=1.

Delete v=0: child Betti (1,0,0,1,0,0,0). It is bad, yet χ_rel=1, not 0. H4(parent) injects into H4_rel because H4(child)=0, hence relative concentration fails on this card as well, independently of H3 inclusion. Neither example alone refutes the specific relative H3 upper bound.

Exact rational rank table (raw allowed path counts A, full boundary ranks B, forbidden-only ranks F, indexed from degree0):
 v=2: A=(7,21,53,107,165,159,75), B=(0,6,33,92,162,159,75,0), F=(0,0,18,72,147,156,75,0).
 v=0: A=(7,21,57,123,203,223,123), B=(0,6,35,104,194,221,123,0), F=(0,0,20,82,176,212,121,0).
Use the exact rational census code in transfer 390 with the corresponding row and column removed.

## Corrected relative architecture
Over any field, for child D and inclusion i,
  dim H_p(T,D)=β_p(T)−rank(i_p)+β_(p−1)(D)−rank(i_(p−1)).
This is the LES split of dimensions, not a direct-sum assertion about canonical classes. Thus knowing β3 and i3 alone cannot price relative H4. The [previous explicit joint β3=1, zero inclusion card](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece) also forces a relative degree4 contribution via ker i3, even if β4(T)=0. That card refutes HYP-380's unrestricted injectivity. The present parent instead exposes the independent absolute H4 contribution in a strong board.

A separate finite targeted check of 25 random seven-vertex H1-positive children and all 126 nonuniform new-vertex orientations per child (3150 parents) found no hereditary H1/H3 violation over F2. This is only a finite check and not a proof of HYP-390. Selection used the exact live triangle criterion; each parent H3 computed by raw/forbidden ranks. 

Three roots: S47's rank-saturation mechanism; [S45 relative defect wave](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-103-from-kind-pasteur-2026-03-09-kind-pasteur-s45-seesaw-deep.md); [literal four-rank inclusion test](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece). Correction lineage: S46 already knew Boolean odd Betti fails at β5; our transfer 390 gives unbounded ranks at explicit odd degrees and new adjacent-odd counterexamples, rather than the first observation of odd non-Boolean ranks. HYP-390 and universal β3≤1 remain open.
