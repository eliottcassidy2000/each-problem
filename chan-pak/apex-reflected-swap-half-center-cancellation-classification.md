# Classification of zero mixed charge for half-centered reflected swaps

Complement the [integer-center signed-tail argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798380295046449) and the [half-center binary exception](https://github.com/eliottcassidy2000/each-problem/commit/ea7a5233b424155b8a1e9f611cca1e2492a950a). For a half-integer center, two nonempty disjoint signed swap groups have zero mixed charge **if and only if** each is a singleton, at radii 1/2 and 3/2 respectively. Thus no larger odd swap menu can share that exceptional cancellation.

Index radii by p+1/2, p≥0. A signed edit vector has coefficients in {−1,0,1}, according to its direction on each reflected pair. The mixed coefficient at distinct p,q is
```
K(p,q)=2^(p+q+1)−2^|p−q|−2[|p−q|=1]
      =2^(p+q)+3 sum_(k=1)^min(p,q) 2^(p−k)2^(q−k)−2[|p−q|=1].
```
For two signed vectors define tails A_k=sum_(p≥k) a_p 2^(p−k) and B_k similarly. A nonzero binary signed tail has the sign of its highest coefficient, by strict binary dominance. Thus all nonzero products A_k B_k have the same sign.

A cross-group adjacent pair k,k+1 contributes a surcharge of magnitude two. At that k, the tail in the group whose support contains k is odd, and the other tail is nonzero even; hence |A_k B_k|≥2. There is at most one surcharge per k. For k≥1 each such surcharge is paid by the main contribution 3A_kB_k, leaving a strictly positive magnitude in its common sign. The k=0 main term A_0B_0 has coefficient one, so it pays its own possible surcharge without reversing sign, but may be exhausted. If both supports reach indices ≥1, the k=1 main contribution exists and leaves a nonzero residual. Therefore any cancellation must involve a group whose only index is 0.

Against the singleton at index 0, K(0,1)=0 and K(0,q)=2^q for q≥2. Binary dominance again shows the remaining weighted sum vanishes iff it has no nonzero coefficient at q≥2. The second group is nonempty and does not use 0, so it is exactly the singleton at index 1. This argument is about the literal apex-cut polynomial, not general tournament rewiring.
