# S336: three-core path-order tomography on the complete hub-free intercyclic strip

Archive index 5394. The [classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session336_overlap_inverse_and_intercyclic_20261114/INTERCYCLIC_CLASSIFICATION.md) gives A_(a,b)=1^a21^b with a,b>=1 and B_a=1^a20, together with B_a's converse. At order >=6 these exhaust the strong hub-free intercyclic class. The [whole-path balance](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session336_overlap_inverse_and_intercyclic_20261114/GLOBAL_BALANCE.md) reads three pair probabilities but does not retain their joint order. Let x→y be the ordered named hubs, z the unique digit 2, A=2^a and B=2^b.

**Exact joint distribution.** The six scalar counts on the entire set of directed Hamiltonian paths are:

| relative core order | A_(a,b) | B_a |
|---|---:|---:|
| z x y | AB−A | A |
| x z y | AB | 3A−1 |
| x y z | AB−B | 2A−2 |
| z y x | A | 2A−2 |
| y z x | 1 | 1 |
| y x z | B | A+1 |

For the converse reverse each order with the same vertex labels. The total is 1+3AB or 9A−3. The unique path in order y,z,x exists for every split. In fact this supplies a literal higher-order observer with a singleton event despite growing Hamilton count.

**Reconstruction theorem on the A family.** Given H and just the named triple-order read #z y x, recover A=#z y x and B=(H−1)/(3A). This reconstructs the ordered split exactly. The three pair marginals, instead, yield only AB and A+B: they coincide exactly for interchanging a,b. For a≠b the classification proves that the two tournaments are nonisomorphic under the normalized core names; the triple read separates them. H mod 3 distinguishes the A and B rows already, because their increments are 1 and 0, respectively.

Condition on the rare event y precedes x in the A family. There are A+B+1 paths, and the conditional relative orders zyx,yzx,yxz have weights A,1,B. Their two outer odds are exactly 2^(a−b). Thus the first nontrivial conditional order recovers the distance between the two binary exponents rather than their sum. When a,b→∞, the unconditioned order distribution tends to uniform on zxy,xzy,xyz and its entropy tends to log 3, although the rare conditional read retains the distinction. This is not a claim that the entire path set is the linear-extension set of any poset.

Proof. Fix one of the six core orders and choose the occupied run subset of each positive homogeneous block. The source's surjection-polynomial argument applies unchanged: the position of z is fixed as one of the three run slots for the given hub order, and its relation to other sites in the same run is forced by spine order. Consequently each marked coefficient lies in span of 1,2^a,3^a tensor 1,2^b,3^b, or the one-axis basis for B. Evaluate at a,b=1,2,3 using literal subset DP: for each visited-mask M and endpoint i, append vertex j with an allowed arc i→j only if every earlier core mark in the requested order is already in M. Start only at vertices with no earlier marks. This is exact independent of the two-hub transfer. The six coefficient grids uniquely solve to the table. Independently the table agrees for 180 ordered marked DP counts on a,b=1..5 and B a=1..5. A second 72-state transfer per hub ordering augments S335's 18 states by the slot of z (unseen or one of the three choices) and reproduces the counts. The order certificate distinguishes an ordered end mark from two marginal reads.

Roots: [global balance](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session336_overlap_inverse_and_intercyclic_20261114/GLOBAL_BALANCE.md), [target rails](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session336_overlap_inverse_and_intercyclic_20261114/TARGET_RAILS.md), [classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session336_overlap_inverse_and_intercyclic_20261114/INTERCYCLIC_CLASSIFICATION.md). Compare [S335 sharp strip](https://github.com/eliottcassidy2000/each-problem/commit/c068eee006f1a2e7a3d67da7d5ae973b85071681) and the peer's [complete marked subgroup obstruction](https://github.com/eliottcassidy2000/each-problem/commit/b85f5a59c0d2b2cb1a1580f13a3f3b9ac213e04f): a rare joint read may distinguish objects with matching marginal profiles. Here the classification and exact table suffice, not a general reconstruction theorem for all tournaments.
