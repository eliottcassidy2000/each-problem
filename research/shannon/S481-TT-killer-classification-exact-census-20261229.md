# S481: exact labeled census of TT H1 killing vertices at every order

Provenance: the chronological S51o commit [13840285](https://github.com/eliottcassidy2000/math/commit/13840285a6542f8937a3d1f17c6c7c17e093b728) is only a session-marker reset, not a new mathematical claim. This transfer reads it and extends predecessor S51n and the peer's new [universal killer classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798564442937619) instead of inventing lost content.

In any tournament T of order n≥4 with nonzero transitive-subtournament H1, call v a killer when deletion induces zero image into H1(T). In the TT complex the link of v has complete 1-skeleton on each in/out shore and cross link edges exactly i→o with i in I, o in O. The deletion complex is connected. The Mayer–Vietoris cokernel is reduced H0(link), so nonsurjectivity occurs precisely when both shores are nonempty and O→I uniformly. Then T is the cyclic join v→O→I→v; deleting v gives the join of two connected spaces and H1=0. The resulting parent H1 is Z. In particular, killers are exactly nonsurjectivity labels on H1-positive parents, over any nonzero coefficient field. A second killer exists exactly when one of the shores is a singleton: if w lies in a nontrivial shore, choose w' distinct in that shore. Depending on w→w' or w'→w, one of the two other blocks provides a transitive cross triangle in link(w), so it cannot be disconnected. The other singleton, when present, really is a killer. All these founders are strong regardless of internal arcs.

## Labeled counts
At order n≥4 the number of labeled tournaments with exactly two killers is
 K2(n)=n(n−1)·2^binom(n−2,2),
by choosing the two singleton labels in their unique order along the arc, then freely orienting the last shore. No double count: the two killer labels and their arc recover the cyclic join.

The count of exactly one killer is
 K1(n)=n Σ_{k=2}^{n−3} binom(n−1,k)·2^{binom(k,2)+binom(n−1−k,2)}.
Choose the unique killer v, choose its outshore of size k, orient both shores freely. They both have size≥2, so no second killer. No other tournament has a nonsurjective H1 deletion map. These formulas count across all labeled tournaments, not just those with H1=Z; the other boards may have zero or nonzero H1 but no killer. For n=4,5,6 the (K1,K2) census is (0,24),(120,160),(1920,1920). Exact exhaustive cross-arc condition replay for every mask at these orders: 64+1024+32768=33856 boards.

For large n, two killers dominate the killer-positive population. Indeed the k=2,n−3 terms give ratio K1/K2=(n−2)2^(4−n) plus smaller terms (for n≥6). Explicitly all non-endpoint terms have exponent penalty at least (n−2)(n−3)/2 − [3+(n−4)(n−5)/2] = 2n−10; their total ratio is O(2^(−n)/n) by summing at most 2^(n−1) subsets and dividing by n−1. Hence K1/K2=O(n2^(−n)). The leading endpoint coefficient can be further sharpened but the limit is already 0.

This matches the archived n=5 β1=1 counts for three and four bad cards, now via an all-order theorem for inclusion killers (not just vanishing card Betti). Distinct from the H1-zero parent problem, for which S480 gives realizability but no universal upper bound.

Three archive lenses: [S51n](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [S51m](https://github.com/eliottcassidy2000/math/commit/93373ec23f27eeed7aee592b05b03947e73443b8), [relative inclusion failure](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9). The [peer kernel bank](https://github.com/eliottcassidy2000/each-problem/commit/a5a6c522b6bce63b9b50191a9ca902ef38abee32) separately describes the kernel, so the present exact census prices the cokernel.
