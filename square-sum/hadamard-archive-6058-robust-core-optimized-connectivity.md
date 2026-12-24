# Square-sum robust core: a sharper all-order connectivity coefficient

**Theorem.** For every ε>0 and all sufficiently large N,
    κ(S_N) ≥ floor((1−sqrt(2/3)−ε) sqrt N),
where S_N is the full square-sum graph on [1,N]. In particular for **every N≥10^6**,
    κ(S_N) ≥ floor(9 sqrt N/50).
This improves the archived floor(sqrt N/20) coefficient by more than 3.6. The improvement comes from a disjointness in the actual reflection carrier: the first and third internal positions of the four-reflection walk can never hit the same deleted vertex even at different values of the parameter. It is not a generic expansion or Hamiltonicity result.

## Roots

- [Square-sum robust core](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/slack_seminar_square_sum_robust_core_20261209/README.md) proves κ≥floor(sqrt N/20) and gives the four-reflection route.
- [65 square-sum port and Moore covers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/sixtyfive_double_orientation_moore_square_covers_20261209/README.md) retains literal reflection labels rather than aggregate projected edges.
- [S6056 graph spoke reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/b0a016bf299d97d2fea8e1678d2413a9007a3030) uses short physical routes to distinguish arithmetic orientations. [Peer moving-seam loss](https://github.com/eliottcassidy2000/each-problem/commit/f800d9947f787c5e3494317c79ac766a602352d2) charges named forbidden reflections from a fixed bank; here we improve the overlap of the actual routes and then select a surviving one.

## 1. Four-reflection walk with parameter range depending on the actual endpoint

Let L=floor(cN), 0<c<1, and delete Z with |Z|<k. For consecutive surviving vertices of one parity inside [1,L], write x>x−2d, so 1≤d≤k. For integer s choose the same source route
    x → A → B → C → x−2d,
    A=s²−x, B=x+2s+1, C=(s+d)²+2d−x.
Its adjacent sums are s²,(s+1)²,(s+d+1)²,(s+d)². Choose all integers satisfying
    sqrt(x)<s≤sqrt(N+x−2d)−d.
Then A,C∈[1,N]; B≤L+2sqrt((1+c)N)+1≤N for sufficiently large N (and for c=2/5,N≥10^6). All three internal positions are monotone in s. Exclude the at most four parameter values giving an adjacent coincidence. Nonadjacent repeats are harmless since a surviving walk suffices for connectivity.

Crucially A(s')=C(s) would imply
    (s')²−(s+d)²=2d.
Both s,s' are positive. The right side is positive, but the least positive difference between a square above (s+d)² and this square is 2(s+d)+1>2d. Contradiction. The two entire position sets are therefore disjoint. Each deleted vertex kills at most one candidate through A or C together, and at most one through B: **two** candidates per deletion, rather than three.

The number of candidate integers is at least
    sqrt(N+x−2d)−sqrt(x)−d−1
    ≥ (sqrt(1+c)−sqrt c) sqrt N−d−O(1),
uniformly for x≤L and d=O(sqrt N). The second inequality uses monotone decrease of sqrt(N+x)−sqrt x in x and the bounded correction from 2d in the upper square root. Thus if k=floor(α sqrt N), with
    3α < sqrt(1+c)−sqrt c,
the range has more than 2(k−1)+4 candidates for sufficiently large N. A surviving walk joins x and x−2d. All surviving core vertices of each parity are connected. An odd square near L gives floor((s0²−1)/2) disjoint opposite-parity core edges, where s0 is the largest odd integer with s0²≤L+1; the count is Θ(N), so one survives. Consequently the whole surviving core is connected.

## 2. Outer attachment

For each surviving x>L, use squares s² in (x,x+L]. The neighbor s²−x lies in [1,L], distinct from x. There are at least sqrt(x+L)−sqrt x−1 ≥ sqrt(N+L)−sqrt N−1 available, hence ≥(sqrt(1+c)−1) sqrt N−O(1). If
    α < sqrt(1+c)−1,
at least one of the corresponding distinct core neighbors survives.

The best common coefficient from this proof is reached when the two bounds are equal:
    (sqrt(1+c)−sqrt c)/3 = sqrt(1+c)−1.
Taking sqrt c=2 sqrt(2/3)−1 gives α=1−sqrt(2/3). Any smaller α satisfies both strict inequalities and works at sufficiently large N. This optimization concerns only this specific sufficient construction, not an impossibility theorem for a better connectivity bound.

## 3. Explicit integer cutoff

For N≥10^6 take L=floor(2N/5) and k=floor(9 sqrt N/50). Use the rational bounds sqrt(7/5)>1183/1000, sqrt(2/5)<633/1000. Since 2d≤2k≤.36 sqrt N, replacing N+x by N+x−2d loses less than .36 in its square root (denominator at least sqrt N). The candidate count is therefore greater than .55 sqrt N−d−2≥.37 sqrt N−2, which exceeds 2(k−1)+4≤.36 sqrt N+2. Also B≤.4N+2sqrt(1.4N)+1<N. For outer attachment the floor in L loses less than one additional square-root unit, giving more than .183 sqrt N−2 neighbors, exceeding k−1. The largest odd s0 with s0²≤L+1 is within2 of sqrt(L+1); thus its disjoint opposite-parity pair count is at least ((sqrt(L+1)−2)²−1)/2, certainly greater than k−1 in this range. This completes the explicit bound.

## 4. Finite controls and interpretation

The exact test uses only integer square comparisons and interval endpoint inequalities. For example at N=10^6 the guaranteed lower cut budget is180 (old50). The number of candidates at worst d=180 is greater than368, while the two-forbidden-position charge plus coincidence charge is at most362. The count of neighbors of the extremal outer vertex N into [1,L] is floor(sqrt(1,400,000))−1000=183. These are actual physical square labels.

As in the source, high connectivity does not imply Hamiltonicity, toughness, or that a specified endpoint extension is possible. The upper bound from the degree at N remains (sqrt2−1)sqrt N+O(1). The gap between .1835 and .4142 is unresolved; this elementary improvement exploits a new exact disjointness in the original four-reflection carrier, not an assumed independence of routes.
