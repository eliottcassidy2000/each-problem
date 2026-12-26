# Ordered lanes and full greedy matching shrink the random-seam residual

Under the fixed-q good-shell, thin-bin and random-seam assumptions of the [colored local limit](https://github.com/eliottcassidy2000/each-problem/commit/e421f55b93e56b4f182a4831a21f29d691f31b96), write c=(q−1)lim Kd>e. Let a,y be the monotone warning limits, a=exp(−cy), y=exp(−ca), a<y; put u=c(y−a). The [exact residual decomposition](https://app.slack.com/archives/C0CR5PHT4LR/p1798297977528529) has accepted noncore density B=a+ca²/2+a u, and core density k=y[1−exp(−u)(1+u)].

Here are two stronger bounds for the retained fraction. For q=3,c=3 the resulting interval is approximately [0.51112742, 0.56129351], versus the prior approximately [0.48403,0.60065]. The core optimum is not determined; this is not a comparison of the actual signed Erdős #142 means.

## Core tree laws with the colors retained

Use A, B, U for incoming positive, negative and unresolved warnings. At a root in the residual core there are no incoming As and at least two incoming Us. The Us are exactly its neighbors within the core. Independent Poisson thinning gives core degree Poisson(u) conditioned on ≥2. Across a mutual-U edge, a child in the destination cavity has no incoming As and at least one other U. Its excess core degree is thus Poisson(u) conditioned on ≥1. Successive cavity subtrees are independent on the tree, and colors of children are uniform among the q−1 other colors: the warning rule ignores colors. The two probability generating functions, for excess neighbors and for root degree, are

    G₁(x)=(exp(u x)−1)/(exp(u)−1),
    G₀(x)=(exp(u x)−1−u x)/(exp(u)−1−u).

## Lower: process the q lanes in order

Take every core vertex in the first lane. Then, at lane j, take all vertices with no neighbor already taken in an earlier lane. There is no within-lane conflict. Set s_j=(p₁+⋯+p_(j−1))/(q−1), with s₁=0, where p_j is the acceptance probability for a cavity vertex of color j when its parent has a later color. The parent's decision is irrelevant to this earlier vertex. Each cavity child blocks independently with marginal s_j, so

    p_j=G₁(1−s_j).
    liminf α/R ≥ B+(k/q) Σ_(j=1)^q G₀(1−s_j).

At q≥3 the second lane adds a strictly positive density beyond a single lane, since positive probability remains for a core vertex to have ≥2 neighbors entirely in the other available colors.

## Upper: do the entire greedy edge matching on the core

Assign independent uniform edge times in [0,1] and take an edge at its time if both endpoints are free. Let x(t) be the chance a particular descendant edge has not made an available proposal by time t. Conditional on its own arrival at s, its descendant is free with probability G₁(x(s)), excluding that edge. The first such available proposal is precisely the time a cavity root would be matched. Hence x(0)=1 and x'(t)=−G₁(x(t)), giving

    x(1)=−log(1−(1−exp(−u))·exp(−u/(exp(u)−1)))/u.

A core root is left unmatched with probability G₀(x(1)). Each matched edge consumes two matched vertices, and requires dropping at least one vertex in an independent set. The noncore witness matching supplies exactly density 1−B−k in disjoint edges. Consequently

    limsup α/R ≤ B + k[1+G₀(x(1))]/2.

This dominates the one-round mutual-minimum-priority matching upper bound, since every edge earlier than all its edge-neighbors is accepted by full greedy matching.

## Why the certificates transfer without identifying a global finite core

Fix a warning cutoff t and a finite radius r for the core matching. All provisional choices are local. Delete proposed independent-set vertices incident to a selected–selected edge, and discard proposed matching edges sharing any selected endpoint. The surviving candidates are valid on every finite graph, irrespective of finite-cutoff errors. On the limiting tree warning labels converge on every fixed neighborhood. The ordered-lane algorithm only looks down a chain of strictly decreasing colors, of length <q. Greedy edge decisions on the tree are also almost surely finitely determined: a dependency reaching distance r requires a descending-time path out to distance r, whose expected number is bounded by an exponential in r divided by r! (the core tree has finite excess mean and independent continuous edge clocks). Thus first let t increase for each fixed r, then let r increase. On the limiting tree the noncore ranked witnesses and the proposed core edges are disjoint; conflict cleanup does not change their limiting densities. This proves the bounds using the fixed-radius expected empirical law, not global core convergence. The existing Efron–Stein estimate for α gives the same bounds in probability.

As c grows the particular matching upper bound need not be close to the true nonbipartite optimum. Both changes are controlled improvements in the supercritical null model, not a solution to the actual extremizer asymptotic.
