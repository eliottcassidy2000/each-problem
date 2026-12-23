# March 5 opus S2: varying the weight of every cycle in the arc-flip calculation

[Historical arc-flip count](https://github.com/eliottcassidy2000/math/commit/d38c2e025baefde64a68e738ccbeeb5dcca6a0cb) distinguishes the triangle contribution from longer odd cycles at activity two. The identity on the cycle side actually holds as a multivariate polynomial and makes the overlap restriction explicit without assuming equal weights.

Give every distinct possible directed odd cycle C on the labelled vertex set its own indeterminate t_C. Let Z(T) be the sum of products over vertex-disjoint packs in T. If i→j is flipped, then

    Z(T′)−Z(T)
      = Σ_(gained C) t_C Z(T−V(C))
        − Σ_(lost C) t_C Z(T−V(C)).

All changed cycles use both i and j; thus a pack can contain at most one of them. Its remaining cycles are fully in the same induced complement before and after the flip. The packs using no changed cycle cancel. This proves the formula integrally for independent activities, so any uniform activity or length-distinguished activity is obtained by specialization. At t_C=2 the known odd-cycle formula identifies this change with the change of H; elsewhere it is only a cycle-packing identity.

A consequence at positive activities is a sharp comparison of two hard-core packing laws before and after the flip. Let M be the common mass of packs avoiding all changed cycles, A the total lost mass and B the total gained mass. Embed both laws in the same labelled packing space. The supports off the common piece are disjoint and the probability densities on the common piece are constant rescalings of the same weights. Hence the total variation distance is exactly

    1 − M/max(M+A,M+B) = max(A,B)/(M+max(A,B)).

In particular a vanishing net count change A=B can still hide a nonzero distance. Conversely the lost and gained masses are recovered separately by the local cycle-complement formula even when the total path count does not move. This adds a measured distinction to the March S5 mixed-flip support and S13 occupation bookkeeping. It does not construct a coupling on the path side or assume distributional invariance in the tournament.
