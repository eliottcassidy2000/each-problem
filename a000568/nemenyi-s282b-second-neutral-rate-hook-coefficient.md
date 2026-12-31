# S282b: the second neutral-rate coefficient separates skips 3,4,5,6 and longer

[Actual S282b](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483) observes the skip=1 suppression and diagonal classes. [S276 transfer](https://github.com/eliottcassidy2000/each-problem/commit/c95ac246b9df0c77386d926cf67e5213068b5db9) proved the leading shortest-chord gap. Here we resolve the first non-twin *correction* for every longer chord and give explicit formulas for interior hooks.

Use the fixed ascending Hamilton path chart on 0,…,n−1. Let endpoints i<j have distance d=j−i≥3 (archive skip d−1). The exact twin probability is 2^(−(n−2)). For the next term define a four-site set S={i,j,u,v}, u<v off the endpoints, and call it valid iff no exterior vertex lies in a singleton gap between two members of S (no membership pattern 101). The antipodal non-twin witness on this module requires one of the two oriented return cycles i→u→j→v→i or its reverse. Let t count the edges of this cycle (before orientation) that are prescribed spine edges (distance one), and ε∈{0,1,2} count the two candidate orientations consistent with the prescribed directions. Put weight w_S=ε·2^(t−1). When t=0 both are feasible and w_S=1; when t=1 one feasible and w_S=1; when t≥2 weight is either 0 or 2^(t−1). Two diagonals may take either direction consistent with the chart. The conditional probability of this internal four-carrier is precisely w_S/8.

Define W=sum of w_S over valid pairs. Then uniformly for all d≥3,
Pr(neutral tile)=2^(−(n−2)) + (W/8)·2^(−3(n−4)) + O(poly(n)2^(−4n)).
This holds ordinary or merged, by S276's larger-support and signed error bounds. Each support-four carrier needs exactly three equality bits per exterior site (conditionally on the fixed spine); overlaps of distinct four-modules incur at least four equalities per exterior site outside their union. Thus summing the internal weights by Bonferroni is exact to the stated error. No same-site double counting with the twin event because a strong four-cycle's antipodal vertices are not twins.

## Exact small marked coefficient compiler
For interior endpoints i≥4, j≤n−5 the following closed forms hold:
- d=3: W=binom(n−6,2)−n+11.
- d=4: W=binom(n−5,2)−n+15.
- d≥5: W=binom(n−6,2)−n+18−1_(d=6).

Proof: translate i to 0 to discuss local index offsets. Let F={i,j,i−2,i+2,j−2,j+2}, G=all positions outside F, and call F\{i,j} the bad positions. Choosing an optional site at distance two from an endpoint forces its intervening site also to be chosen. Thus any pair with neither optional site bad is valid except those with difference two and midpoint outside the endpoints. Among n−2 total distance-two pairs, exactly 2|F|−e_F touch F, where e_F counts the distance-two pairs within F (all its sites lie at least two from ambient boundaries). The remaining pairs with midpoint i or j are allowed, two except at d=3 when both have a bad endpoint.

For d=3, |F|=6,e_F=4; d=4 gives |F|=5,e_F=4 (shared midpoint); all d≥5 give |F|=6,e_F=4+1_(d=6) because the two interior bad sites have distance two precisely when d=6. So the baseline valid pair count outside F is
binom(n−|F|,2)−[n−2−2|F|+e_F−allow], with allow=0 at d=3 and 2 otherwise.
Pairs containing a bad position are forced: each must contain its midpoint toward the queried endpoint. At d=3 the two inside bad positions force one another, giving one pair plus the two outward pairs, total3. At d=4 the shared midpoint needs two additional sites and is impossible, leaving two outward pairs. At d≥5 all four forced pairs work. Summing gives valid pair counts binom(n−6,2)−n+13; binom(n−5,2)−n+12; binom(n−6,2)−n+16−1_(d=6), respectively.

Only pairs with both optional sites adjacent to a queried endpoint can have t≥2, because d≥3 no outside site is adjacent to both endpoints. They are among the four positions i±1,j±1. Two fixed edges at one endpoint form a consistently oriented path, yielding weight2 (+1 correction); across the endpoints two disjoint fixed edges are consistent iff both go from endpoint-set to optional-set or both go the other way, yielding weight2, otherwise0 (−1). At d=3 only the two mixed-side pairs {i−1,j+1},{i+1,j−1} are valid, both incompatible, total correction −2. At d=4 the inside pair is invalid (singleton gap), all the other pairs give correction +3. At d≥5 all six pairs valid, two same-end +1, two consistent cross +1, two incompatible cross −1, total +2. This produces exactly the three displayed formulas. For boundary endpoints the general small pair compiler above still applies, including forced bad-position collisions.

The non-twin coefficient is **largest at distance four**, for interior endpoints and sufficiently large n; distance three is lower than generic distance ≥5 by seven units, while distance six loses exactly one. These are exact differences in the exponential correction, and the error term is exponentially smaller. Thus no universal monotone hook law follows even at the first distinguishing non-twin order. The leading rates for all d≥3 agree.

Independent exact replay evaluated all optional pairs and all prescribed orientation signs for 2,600 interior (n,i,j) cases n=12…35; all formulas agree. The general formula includes endpoint effects via literal validity and cycle constraints.

Three archive lenses: [tile-diagonal source](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483), [literal boundary rows](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [four-contact kernel](https://github.com/eliottcassidy2000/math/commit/9680a9eb9cb976916d486e50eabee3eaf66dcb77). Precisely the singleton-gap guard and fixed directed cycle arcs determine the first rare neutral correction.
