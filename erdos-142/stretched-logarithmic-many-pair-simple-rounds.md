# Stretched-logarithmically many pair-simple rounds on good shells

Let A⊂[0,N) be near extremal for three-term AP avoidance, N in a dyadic shell indexed by j=floor(log₂ N). Fix any 1/2<γ<9/16 and 0<ε<1. Outside a set of dyadic-shell indices of density zero, put q=J=floor(exp(j^γ)). Then uniformly for all such near-extremizers there are at least floor(exp((1−ε)j^γ)) matching rounds covering (1−o(1))|A| each. No physical pair appears in two rounds. Each selected triple has nonzero gap defect ≤2(q−1) and shorter gap ≥q(J−1)+1.

The key is that the coarse-scale density need not be 1+o(1) times the target density. A moderately growing loss is more than paid by the small AP-free density *inside* each fiber. In particular this does not assume polynomial-scale stability.

## Sharp pair tariff, and its proper scale

Write U=ceil(N/q), Q₀=J r₃(ceil(N/(qJ))), b₀=r₃(q)Q₀. Use the [long-gap quotient hypergraph](https://github.com/eliottcassidy2000/each-problem/commit/17f187516f3186007f4cfd058d8bb3228f5f5acf). After t previous matching rounds the forbidden-pair degree of each physical site is at most 2t. In a maximal next round, three leftover quotient fibers each of size at least 2t+1 on a qualifying quotient AP would have an allowed transversal: truncate all three to L=2t+1, then allowed degree is at least L+1 across the other two parts. Orient the allowed edges cyclically; choose a vertex of minimum outdegree s and one outneighbor. Their respectively incoming and outgoing neighborhoods in the third part have sizes ≥L+1−s and ≥s, so intersect. (The min outdegree is positive since a whole third part has size only L.) This is Ramanujan's sharp heavy-fiber argument, rather than the earlier global [forbidden-partner estimate](https://github.com/eliottcassidy2000/each-problem/commit/8a1d4774ecb6640e627b7ac5e3a40592b9c0aa8a). Consequently heavy quotient indices form no qualifying AP and are at most Q₀, by splitting mod J. All light fibers have size at most 2t, yielding leftover ≤b₀+2tU.

## Pay the coarse loss with the fiber bound

Put d_j=r₃(2^j)/2^j and F_j=−log d_j, increasing by interval subadditivity. [Behrend–Elkin](https://arxiv.org/abs/0801.4310) gives F_j=O(sqrt j). Use h=ceil(4j^γ); since qJ≈exp(2j^γ), L_N=ceil(N/(qJ)) lies above 2^(j−h) for all large j. Partition into blocks of length 2^(j−h) to get r₃(L_N)/L_N≤2d_(j−h). Also r₃(N)/N≥d_(j+1)/2 by partitioning the next shell endpoint into at most two length-N intervals. Thus
```
b₀/r₃(N) ≤ O( (r₃(q)/q) · exp(F_(j+1)−F_(j−h)) ).
```
Over j∈[K,2K), each monotone increment of F contributes O(K^γ) times. Hence the average log loss is O(K^(γ−1/2)). The [Bloom–Sisask bound](https://arxiv.org/abs/2309.02353) gives r₃(q)/q≤exp(−c'j^(γ/9)). By Markov the fraction of shells where the log loss exceeds (c'/2)j^(γ/9) is O(K^((8/9)γ−1/2))=o(1). On the others b₀/s=o(1). Finally 2tU/s≤O((t/q) exp(C sqrt j)), which tends to zero uniformly up to t=floor(exp((1−ε)j^γ)), because γ>1/2. Greedy maximal choices give all the stated rounds.

This is a packing conclusion on density-one dyadic shells, not density one over integer N. A single named defect or seam is still not singled out. Neither signed mean nor the fixed-length equivalent is proved.
