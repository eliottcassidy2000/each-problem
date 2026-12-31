# Ballot formula for every finite atom of sparse robust interval repair

The [robust interval repair limit](https://github.com/eliottcassidy2000/each-problem/commit/6e006b7f9442805a3d52d42125f0ee8222d31796) gives failure when either independent endpoint Poisson process has fewer than k points, and finite cost C=3k−M where M is maximum overlap matching after retaining the k largest outgoing targets and k smallest incoming starts. Here is a closed formula for each atom of the limiting cost.

Conditional on full endpoint counts a,b≥k, and for 1≤m≤k,
```
P(C≤3k−m | a,b) = 1 − binom(a+b,m−1)/binom(a+b,a).
```
This holds even for unequal constant rates, since the positions conditional on the two counts are independent uniform points. For equal rates c, put T_j=P(Poisson(c)≥j) and h=2k−m. Then
```
P(C≤3k−m) = T_k² − exp(−c) c^(m−1)/(m−1)! [c T_h − h T_(h+1)].
```
At m=0 the CDF is T_k²; difference consecutive CDFs for all finite atoms. For k=1,m=1 this gives 1−(1+c)exp(−c), the old two-edit atom.

Proof: retaining the k extremes does not change the existence of any matching of size m≤k, since its outgoing sites can be replaced by larger ones and incoming sites by smaller ones. Order all points. Encode an outgoing point by +1 and an incoming point by −1. The work-conserving scan pairs each outgoing point to a waiting incoming point whenever possible. Its unmatched outgoing count is the maximum prefix height H, including the empty prefix, so M_full=a−H. Crossing height a−m+1 is failure. Reflection of the initial segment through the first hitting of this height leaves exactly m−1 up-steps, and is bijective since the reflected walk must hit the opposite height (b≥m). The favorable fraction follows. Summing its complementary term against the independent Poisson masses leaves exp(−2c) sum over n≥2k of (n−2k+1)c^n binom(n,m−1)/n!. Reindexing j=n−m+1 and summing j−h over j≥h+1 gives the formula. The conditional ballot identity was checked against the greedy matching for all 32,738 mixed words of lengths 2–14. This concerns independent interval banks, not physical SCC statistics.