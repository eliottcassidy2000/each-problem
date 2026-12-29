# Random tournaments: exact regular degree-three correction

Write R_dist and R_reg for the forbidden-face ranks in degree three, and B_v for the bipartite graph of directed contacts O_v→I_v. Count isolated vertices as components. For every tournament on n≥2 vertices, over any field,
```
R_reg − R_dist = Σ_v (n−1−components(B_v)).
```
Indeed distinct columns produce only distinct faces. The repeated allowed paths are exactly (v,o,i,v). Their endpoint deletions are allowed and their two forbidden faces are repeated rows rooted at v, with opposite signs. Their forbidden block is the integral oriented incidence matrix of B_v, and blocks at different roots share no rows. This also proves the repeated block has only unit nonzero Smith factors.

For the uniform random tournament all B_v are connected except with exponentially small probability. The two shore sizes for a fixed v have a binomial distribution; both are at least (n−1)/3 outside an exponentially small event. Conditional on that partition, the cross edges are independent fair bits. Two fixed vertices on the same shore fail to have a common neighbor with probability (3/4)^(opposite shore size), and any fixed vertex has no neighbor with probability 2^(−opposite shore size). A union bound over same-shore pairs, individual vertices, and all roots gives the claim. Connecting all pairs on one shore by two-edge paths and attaching every opposite vertex is sufficient.

Combining with the [distinct degree-three formula](https://github.com/eliottcassidy2000/each-problem/commit/efde1fef2468d845bf821d3f3af875c40a40a7ef), the exact regular rank is therefore 4[binom(n,3)−c3(T)]+n(n−2) w.h.p. with exponential error. By the [regularization quotient description](https://github.com/eliottcassidy2000/each-problem/commit/08f9f7a8e6bfaa5378050a2c4b2cd52e5d90a400), the integral rank of Q3 on this event is 3c3(T)−n(n−2), since each cyclic triple provides one contact in each of its three rooted graphs. The random formula concerns chain ranks, not whether these cycles bound in Q.
