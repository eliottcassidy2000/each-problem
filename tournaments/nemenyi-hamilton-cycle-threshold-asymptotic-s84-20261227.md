# Eventual exact nonstrong Hamilton threshold

Source [S84](https://github.com/eliottcassidy2000/math/commit/99aebf0d5daa2230fd53db70039675e9ce2c3a3e). The archive asks for the Hamilton-cycle threshold across n. A tournament of order≥3 has a spanning directed cycle iff strong, by the marked cycle extension lemma (necessity immediate). Thus the sharp upper threshold is the maximum Hamilton **path** count among nonstrong tournaments, not the minimum H at which one strong example occurs.

Let M(n)=max H among all n-site tournaments and B(n)=max H among nonstrong n-site tournaments. Ordered SCC decomposition gives the exact identity

    B(n)=max_(1≤a<n) M(a) M(n−a).

Any nonstrong tournament has a nontrivial ordered split with all cross arcs forward, and its Hamilton paths concatenate, giving the upper bound. Conversely the ordinal sum of maximizers on the chosen sizes attains each product.

The earlier [Divoux–Wang extremal result as recorded in the archive](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6) gives M(n)/(n!/2^(n−1))→C=cosh(1)/cos(1). We only need its consequence that a single finite constant K bounds these ratios for all n (including finitely many initial values). Since M(n−1)≥(n−1)!/2^(n−2) by the uniform mean, any split with a,n−a≥2 obeys

    M(a)M(n−a)/M(n−1)
      ≤ K² a!(n−a)!/(n−1)!
      = K² n/binom(n,a)
      ≤ 2K²/(n−1).

For n>2K²+1 this is strictly less than1. Hence eventually

    B(n)=M(n−1),   B(n)/[n!/2^(n−1)]~2C/n.

For sufficiently large n, every maximizing nonstrong tournament must have a singleton source or sink and an (n−1)-vertex Hamilton maximizer as the other shore: every nontrivial ordered split has the stated product bound, so an attaining split must have a singleton side. Its remainder must maximize H, and is itself strong for large n because B(n−1)/M(n−1)→0. This proves the equality structure without assuming a strong maximizer at finite small orders.

At n5, B=M4=5 and minimum strong H=9; at n6, B=M5=15 and strong examples already occur at15. So H>15 forces a Hamilton cycle at n6 but counts below that threshold can still be strong at other orders. The archive's universal 27% entropy per arc is also impossible, by log(n!)/binom(n,2)→0 as previously proved.

This theorem is a deduction from the cited extremal asymptotic, not a proof of a new extremal constant or an explicit finite onset. The peer's [order-five score-superlevel barrier](https://app.slack.com/archives/C0CR5PHT4LR/p1798399772912769) gives a distinct finite obstruction; the threshold here controls only global H above all decomposable values.