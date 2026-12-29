# S292: exponential bound for the ordinary simple-metagraph residual

Source [S292](https://github.com/eliottcassidy2000/math/commit/8f1dd304f7c8920f0d10551d9f9af4d0db988c3f). The archive's partition-computable T−twin and vanishing residual predict edge-count asymptotics. We prove exponential convergence for the unmerged ordinary simple metagraph. This is separate from the [twisted self-converse sea law](https://github.com/eliottcassidy2000/each-problem/commit/71c0eb76201582f43b6f7a2dbfe8cd0cf96f0f8d).

Write N=binom(n,2), T=sum over ordinary classes of number of Aut-orbits of marked unordered arcs, B=sum of the orbits consisting of twin arcs (two endpoints identical to all other vertices), E=number of ordinary simple nonloop one-flip metagraph edges. The difference R=T−B−2E≥0 is the non-twin loop count plus duplicate adjacency surplus. Exact Burnside: for a permutation with odd cycle lengths, total number of cycles k, fixed points f, and pair-orbit count p, the fixed marked arcs are precisely binom(f,2). For a marked fixed twin pair, each of the k−2 other cycles forces its two independent arcs from the endpoints to agree, so it leaves 2^{p−k+2} orientations. Thus per partition with centralizer z_λ,
T−B = Σ_λ binom(f,2) 2^{p−k+2}(2^{k−2}−1)/z_λ.
Terms with f<2 are zero; when k=2 the factor is zero. The Mersenne factor is literal, not restricted to odd k. Identity gives binom(n,2)2^N/n! × (1−2^{2−n}).

## Geometric obstruction and random bound

For a labeled tournament A, write Hamming distance δ(A,πA) on unordered pair sites. If reversing a marked arc produces an isomorphic tournament, an isomorphism π has δ=1. If two distinct arc orbits have isomorphic flipped targets, conjugating the edited arc back gives δ=0 or 2. The zero case is an actual automorphism and merges only arcs in the same orbit. A transposition has δ=1+2h, where h counts third vertices that distinguish its two endpoints. Thus δ=1 for a transposition means exactly a twin arc; δ=2 is impossible. Therefore all residual at a vertex arises only if there is a permutation π other than identity or one transposition with δ(A,πA)≤2.

For each permutation moving s vertices, the pair action has at most s/2 fixed *swapped* pairs inside the moved set; all other unordered pairs meeting the moved set are in orbits of length ≥2. Thus the number of forced binary choices (loss from N) is at least [s(n−s)+binom(s,2)−s/2]/2 = s(2n−s−2)/4. To allow δ≤2, choose up to two mismatched pair sites (≤1+N+binom(N,2)=O(n⁴) choices). Once the mismatch pattern is fixed, the orientation equations around every pair orbit have at most two solutions; fixed pairs with swapped endpoints merely impose deterministic consistency. So probability is at most O(n⁴) times the corresponding bit-loss factor.

For s=3, the permutation is one 3-cycle, and cross pairs with fixed sites alone cost 2(n−3) binary choices. For s=4 every moved cycle partition is 4 or 2+2 and the cross cost is at least 2(n−4). For s=5 the possibilities are 5 or 3+2 and cost at least 3(n−5). For s≥6, large n, use the general bound: at s≤n/2, loss≥s(3n/2−2)/4, so all s≥6 contribute O(n^{10}2^{-9n/4}) after the ≤n^s choices of permutations (the finite geometric sum is dominated by s=6); at s>n/2 the loss≥n(n−2)/8 and n! permutations are negligible. Summing gives P_bad=O(n⁸2^{-2n}). This is a probability on uniform labeled tournaments.

To lift to ordinary classes, use weak Burnside weighting: number of bad ordinary classes = (2^N/n!) E[|Aut(A)|1_bad] ≤(2^N/n!)(P_bad+E[|Aut(A)|−1]). From [S291's exact ordinary decomposition](https://github.com/eliottcassidy2000/each-problem/commit/1899685898f55e4dad5888b184c065e099d579a9), the nonidentity expectation is O(n³2^{-2n}) (single 3-cycle dominates; alternatively the same bound above without mismatch factor, noting only odd cycles). Thus the relative proportion of bad classes is O(n⁸2^{-2n}). Each bad class contributes at most N arc-orbit surplus, every other contributes zero. We conclude

0≤(T−B)−2E≤O((2^N/n!) N n⁸2^{-2n}),
and therefore
0≤1−2E/(T−B)=O(n⁸2^{-2n}).

Since T−B itself is asymptotic to N 2^N/n!, E~N 2^N/(2n!). This proves the archived simple-graph approximation exponentially for every large order; the exact leading constant of the residual is not claimed.

Archive lenses: [isomorphism audit](https://github.com/eliottcassidy2000/math/commit/09acbb1493bfe4c65fd90096ca44bdbe851536af), [signed Burnside audit](https://github.com/eliottcassidy2000/math/commit/48b961402b09dd960f443e88e2e15739d3aabc90), [zero-loss flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95). Peer [same-chart order-loss](https://github.com/eliottcassidy2000/each-problem/commit/a5a93e842f3f83552f72a774b986e06422863504) shows why named permutation information is stronger than a scalar count. No unrestricted merged-edge residual or Hamilton coverage assertion.
