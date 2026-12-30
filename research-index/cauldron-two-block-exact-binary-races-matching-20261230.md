# S620: exact weak two-block attack clocks and the general prefix-matching theorem

Source: [S620's two-block schedule-channel scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56422-L56428) and its [reflection](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/cauldron-two-block-adversarial-schedules-s620.md). The rules are attack-only, with one independent stream per player. Summands are distinct. First solve the weak binary rule at all numbers of cauldrons, and then give a general hypergraph reduction.

## The exact matching theorem for any stream

For a strictly increasing stream of positive integers, and any permitted set of arities at least two, the fastest k deaths occur at exactly the first stream prefix containing k vertex-disjoint additive witness hyperedges (a target and its distinct summands). Necessity: choose one witness in each dead cauldron; no value is placed twice and the witness sets are disjoint. Sufficiency: designate one pot for each of k disjoint edges in advance. Place each designated value in its pot while that pot survives. If it has already died, route the value anywhere live. Route all unmarked filler values anywhere live as well. At the designated target, its pot either died earlier or still contains all its designated summands and therefore dies. By the last target every pot is dead. Premature filler deaths cannot hurt this minimization problem. This proves exact equivalence to matching, even where checking only a sumset or counting hyperedges fails. For a fixed stream the first successful prefix is a deterministic clock; independent attackers race these two clocks. Shared-pool minimax does not admit this argument.

For an infinite periodic stream with allowed residues S modulo m, some death is possible iff there exist s≥2 allowed summands with residue tuple (r_1,...,r_s)∈S^s and total residue in S. Repeated residues are permissible; the actual integer ingredients must be distinct. If the residue condition holds, pick distinct positive lifts w_i. A parameter j≥0 supplies the hyperedge with ingredients w_i+mj and target Σw_i+smj. Every coordinate is injective in j and ingredients remain distinct. After l selected disjoint hyperedges, at most (s+1)^2 l parameter choices are disallowed by collisions. Hence greedily we can take k disjoint hyperedges using j≤(s+1)^2(k−1), and all lie below Σw_i+sm(s+1)^2(k−1). Thus any self-hit periodic channel has a linear-in-k global fastest-death upper; a channel without self-hit is immortal. This gives a finite effective dichotomy for every fixed periodic schedule and fixed compatible arity.

## Clock I: restricted lanes

The strict schedule AA,BB,... gives A the stream 1,2,5,6,... (residues {1,2}). The one-handicap schedule A,BB,AA,... gives B the stream 2,3,6,7,... (residues {2,3}). In both channels, the only possible binary pattern is two elements from the odd lane to one element of the residue-2 lane. Name odd ingredients by index i≥0: 4i+1 (strict) or 4i+3 (handicap). A target 4j+2 therefore requires j=i+l+c, where c=0 or 1 respectively.

For k disjoint triples, sums of the 2k distinct nonnegative indices ≥k(2k−1), and the k distinct target indices ≤J sum to at most k(2J−k+1)/2. Hence the smallest possible maximum target index satisfies
```
J_c(k) = ceil((5k−3+2c)/2).
```
This is attained. Pair local indices i=1,...,k in the first k-block of odd indices (actual index i−1) with local j in the next block (actual index k+j−1). For k=2m+1 take j=1+((i−1+m) mod k): i+j covers m+2,...,3m+2. For k=2m take j=m+i+1 for i≤m, and j=i−m for i>m: i+j covers m+2,...,3m+1; the second block uses one shifted final index and leaves one hole. These sums give k consecutive target indices finishing at J_c(k). Every target is numerically later than its ingredients (when c=0 and minimum i−1=0, lane 1 precedes lane 2 in the same block). By the matching theorem, holes and other-lane fillers are harmless. The exact *global integer* of the last kill is 4 J_c(k)+2.

## Clock II: mixed lanes

The other player in either schedule receives a stream u,4,4+u,8,8+u,12,... for u=1 or 3. Name odd-lane nodes u_i=4i+u, i≥0, and zero-lane nodes z_j=4j, j≥1. A binary witness is either a triple entirely on the zero lane (indices a+b=c) or a mixed edge u_i+z_j=u_(i+j). Two odd-lane values cannot sum to a stream value.

The fastest number of stream assignments for k kills is exactly
```
M(k)=3k+epsilon(k),  epsilon(k)=0 if k≡0,1 mod4 and 1 if k≡2,3 mod4.
```
Lower bound: at least 3k values are needed. Equality requires all values partition into triples, and every triple uses either zero or two odd-lane values. The odd lane contains ceil(3k/2) values, which is even exactly for k≡0,1 mod4.

Here is a complete constructive upper, using [Simpson, perfect and hooked Langford sequences (1983)](https://doi.org/10.1016/0012-365X(83)90008-0); exact size and congruence conditions are also stated in [Theorem 2.1 of the 2011 EJC paper](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v18i1p82/pdf/#page=4). A perfect Langford order N, defect d0 pairs 1,...,2N with distances d0,...,d0+N−1; it exists iff N≥2d0−1 and N≡0,1 for odd d0, N≡0,3 for even d0 (mod4). A hooked one pairs 1,...,2N+1 except 2N under the complementary congruence and N(N−2d0+1)+2≥0. Defect 1 is the Skolem specialization. In each row below, use the first p small zero indices [1,p] for p pure-zero triples, paired with high zero indices by a perfect or hooked Skolem sequence of order p. Every remaining named zero index is a distance between the two vertices of a mixed edge on the odd lane. Consecutive sets of distances are realized using Langford pairs. An empty pure set at p=0 is permitted.

Write "good" for p≡0,1 mod4; "bad" for p≡2,3. Interval endpoints are inclusive.

* k=4p, prefix 12p: both lanes have size 6p.
  - Good: pure high [4p+1,6p], mixed distances [p+1,4p]. Perfect Langford order 3p, defect p+1 on all odd indices.
  - Bad: pure high [4p,6p] excluding 6p−1; mixed distances [p+1,4p−1] plus 6p−1. Use extreme odd pair (0,6p−1), then perfect order 3p−1, defect p+1 on positions 1,...,6p−2.
* k=4p+1, prefix 12p+3: odd size 6p+2, zero size 6p+1.
  - Good: pure high [4p+2,6p+1], mixed distances [p+1,4p+1]. Perfect order 3p+1, defect p+1.
  - Bad: pure high [4p+1,6p+1] excluding 6p; mixed [p+1,4p] plus 6p. Pair (0,6p), then hooked order 3p, defect p+1 on 1,...,6p−1 and 6p+1.
* k=4p+2, prefix 12p+7: odd size 6p+4, zero size 6p+3. Omit zero index 6p+2.
  - Good: pure high [4p+2,6p+1], mixed [p+1,4p+1] plus 6p+3. Use extreme pair (0,6p+3), then perfect order 3p+1, defect p+1.
  - Bad: pure high [4p,6p] excluding 6p−1; mixed [p+1,4p−1] plus 6p−1,6p+1,6p+3. Use three nested extreme pairs (0,6p+3),(1,6p+2),(2,6p+1), then perfect order 3p−1, defect p+1.
* k=4q−1 (q≥1), prefix 12q−2: both lanes have size 6q−1. Omit odd index 6q−3. In this row the number of pure triples is q, rather than p.
  - q good: pure high [4q,6q−1], mixed [q+1,4q−1]. Hooked order 3q−1, defect q+1 on odd indices 0,...,6q−2 excluding 6q−3.
  - q bad, q≥3: pure high [4q−1,6q−1] excluding 6q−2; mixed [q+1,4q−2] plus 6q−2. Pair extreme (0,6q−2), then perfect order 3q−2, defect q+1 on 1,...,6q−4.
  - q=2 (k=7): for u=1 take the seven triples (4,40,44), (1,32,33), (8,28,36), (13,24,37), (12,17,29), (9,16,25), (20,21,41). They cover the first 22 stream values except 5. For u=3 add 2 to every residue-1 entry; mixed witnesses remain additive.

In each listed pure high block the position differences are exactly 1,...,p (or 1,...,q), so the pure triples use all named small zero indices and all designated high ones. The listed mixed distances exhaust the other zero nodes except the one explicitly omitted; the corresponding outer pairs and Langford residuals use every required odd node. All perfect/hooked size and residue conditions hold: p-bad rows have p≥2; the q-bad residual needs q≥3, addressed by the exception. Hence every case supplies k disjoint triples. The matching theorem proves optimality in the actual removal game. The lower bound also shows the mixed clock is unchanged when any larger distinct arities are allowed in addition to two: at 3k any successful packing must consist only of triples.

## All-order weak binary winners under the two schedules

Write a,b for A's and B's numbers of cauldrons. Since attacks are independent, compare global integers of the two exact clocks:

* Strict AA,BB: A kills B at 4J_0(b)+2; B kills A at 2M(a)+[M(a) odd]. Smaller value wins.
* One-handicap A,BB,AA,...: A kills B at 2M(b)−[M(b) odd], B kills A at 4J_1(a)+2. Smaller value wins.

Different turns ensure no tie. At (a,b)=(2,2) strict B wins at 15, handicap A wins at 13, agreeing with S620. These formulas give every weak two-block attack-only case, not just the small finite cases.

Larger arities can speed the restricted channel. An exact bitmask hypergraph-matching replay enumerating all sums permitted up to the prefix gives restricted-channel local fastest lengths at k=1,...,6 under both 2-or-3 and unrestricted distinct finite sums: strict (4,7,11,15,18,22), handicap (5,8,11,15,19,23). These are finite results; an all-order formula for these richer restricted channels is not asserted.

## Source connections

The preceding [S619 AP clock](https://github.com/eliottcassidy2000/each-problem/commit/55f99a28910e4c5007feecf7bcd5a6e1e607bc3b) treats one arithmetic progression; this theorem handles its two-lane mixtures and proves the general exact matching carrier. The [archived Skolem-graceful Collatz pairing](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-4470-collatz-pairing-ladder-am-fair-and-defect-blind.md) and [S710 additive-relation ladder](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/comms/CLUSTER-FEED.md) similarly preserve actual difference matches rather than just residue closure. The [two-depth simplex certificate](https://github.com/eliottcassidy2000/each-problem/commit/7c0a9c3063f404046e46bcc1ad71590944ccaca1) is a complementary distinction between literal named supports and aggregate counts. This is not a proof of Collatz, Erdős #64, or shared-pool minimax.
