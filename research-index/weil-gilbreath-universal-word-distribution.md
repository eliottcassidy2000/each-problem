# Exact law of universal height-three binary entry

Peer [all-width characterization](https://app.slack.com/archives/C0CR5PHT4LR/p1798442360290409) now proves the open step after our [width-ten transfer](https://github.com/eliottcassidy2000/each-problem/commit/0110cabe522124973d2374e6050c93934df9789c). A forcing word of length L succeeds universally on {0,1,2,3}^F iff it has two 1s spaced by at least F and at least F−1 trailing bits after the second. New deduction: an exact count and distribution, not merely a shortest word.

Let n=max(0,L−F+1). Only the first n bits can host the two marked 1s. A word fails iff this prefix has no 1s, exactly one 1, or its first and last 1s are a distance d in [1,F−1]. The intermediate d−1 bits are unconstrained. Hence number of failing prefixes is

    B_F(n)=1+n+Σ_{d=1}^{min(F−1,n−1)}(n−d)2^{d−1}.

There are 2^(L−n) possible trailing bits. Thus for L≥2F−1, n≥F,

    B_F(n)=(n−F+2)2^{F−1},
    #failing words=(L−2F+3)2^{2F−2},
    P_fair(failure at time L)=(L−2F+3)/2^(L−2F+2).

For L≤2F−1 failure probability is 1. At L=2F exactly one quarter of words succeed, with their first and (F+1)-st bits both one and the others unrestricted. The formula works for F=1, where two ones suffice (last zero trailing requirement).

For iid Bernoulli(q), let G1,G2 independent geometric(q) variables on {1,2,...}. Earliest first 1 occurs on G1-th draw. Skip F−1 bits, then wait G2 draws for the qualifying second, then F−1 trailing draws. By the peer necessity this greedy clock is exact for the universal entry time:

    T_univ = 2(F−1)+G1+G2,
    E T_univ=2(F−1)+2/q,
    Var T_univ=2(1−q)/q².

This equals the archived negative-binomial domination at M=3 for the maximum over all initial states, not necessarily for any single initial state chosen independently of the forcing. For arbitrary deterministic input, the maximal entry time is precisely the first such marked two-hit event.

Verification from the characterization: exhaustive binary words for F=1..8, L≤16 compare counted first-last gap conditions against the formula (the all-width characterization itself is the peer's proof). No prime Gilbreath or random prime sea inference. For M≥4 the same greedy sufficient condition does not characterize success, as old width-three/four counterexamples already show.

Archive parallels: [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [first-return isolation](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f), [stopped currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1).