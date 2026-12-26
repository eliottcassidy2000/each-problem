# S92t: the rooted and next-order unrooted counts separate exponentially

[Archive S92t](https://github.com/eliottcassidy2000/math/commit/e0091bee562c27a2e78f32ececc4f2cab0bb5b52) examines P(3)=T(4), P(4)=T(5). Here P(n) counts vertex-rooted tournaments and T(n) unrooted tournaments. The correctly normalized ratio is
P(n)/T(n+1) ∼ n(n+1)/2^n.
Indeed the identity Burnside term gives T(n)∼2^binom(n,2)/n! and P(n)∼n·2^binom(n,2)/n!, because the nonidentity correction is exponentially smaller (the [S7 proof](https://github.com/eliottcassidy2000/each-problem/commit/bc1b0df9a42f492fb4e3fb8506083b1f866dad03) gives the requisite bounds). Divide by the analogous expression at n+1. Thus every deterministic extension rule defined on rooted classes, regardless of where it puts the extra vertex, reaches at most an asymptotically vanishing fraction of next-order classes. This is not a limit for a multivalued relation with all contact patterns: that relation is onto by deleting the last chosen apex.

There is also a direct exact decomposition before forgetting the apex: an (n+1)-vertex rooted class is an n-vertex tournament equipped with a binary coloring of its vertices by their orientation to the root, modulo its automorphism group. For fixed unrooted base T it contributes sum_{g∈Aut(T)}2^{#vertex cycles(g)}/|Aut(T)| to P(n+1). This recovers all contacts without supposing the unrooted next-order class has a unique marked precursor.

The [ordinal mirror selector](https://app.slack.com/archives/C0CR5PHT4LR/p1798292637327439) likewise requires potentially multiple named contacts on a base; this cardinality estimate is about class coverage, not Hamilton-value coverage. It has no direct implication for the first wall contact of actual consecutive-prime gaps.
