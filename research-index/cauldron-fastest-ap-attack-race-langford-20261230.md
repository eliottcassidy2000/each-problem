# S619: exact attack-only cauldron races and fastest deaths on every arithmetic progression

This closes the attack-only variant of [S619](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56437-L56444), not the shared-pool minimax or maximal last-boil problem. Distinct summands are required throughout. A color dies on its first relation, and cannot be used afterwards. The attacker freely chooses which live enemy cauldron receives the next member of its own strictly increasing stream. Its objective is to kill all enemy cauldrons in the fewest stream assignments.

## All positive arithmetic progressions, all distinct arity rules

Let x_j=u+d(j−1), u,d positive integers, j≥1. The allowed summand counts form any nonempty set of integers ≥2. A count s is compatible with this stream exactly when d divides (s−1)u, because a sum of s terms is congruent to su modulo d. If there is no compatible arity, no cauldron can die. Otherwise let r be the least compatible arity and q=(r−1)u/d, a positive integer. Let F(k) be the fastest time to kill k cauldrons.

**Theorem.** Put
```
T0 = ((r²+1) k)/2 + q − (r−1)/2 .
```
For r≥3, F(k)=ceil(T0). For r=2, q=u/d is an integer, and
```
if k >= 2q−1:
    F(k)=3k + epsilon,
    epsilon=[3k(2q+3k−1)/2 is odd];
else:
    F(k)=ceil(T0).
```
The r=2 proof uses the classical perfect/hooked Langford existence theorem; all other cases below have explicit elementary schedules. The result applies to multiple/finite allowed arities because only compatible arities can actually boil and all compatible arities are at least r.

### Lower bound on all schedules

Select r distinct smaller summands from a witness at each of the k deaths. All rk selected ingredients and k death targets are pairwise distinct, since a number is assigned only once and no cauldron is used after it dies. Even if a witness uses more than r summands, its target is at least the sum of the selected r. If the last death occurs by index T, the sum of first rk terms is a lower bound for the selected ingredient mass, and the sum of the last k terms through T an upper bound on target mass. Therefore
```
rk u + d rk(rk−1)/2 ≤ k u + d k(2T−k−1)/2
```
which is exactly T≥T0. Also T≥(r+1)k by disjointness. For r≥3, ceil(T0) already exceeds (r+1)k: q≥1. For r=2 at T=3k all numbers must partition into exactly three per cauldron, and all relations are binary, so the normalized sum of the first 3k terms must be even. This is precisely the parity condition defining epsilon.

### Explicit schedules attaining the mass bound

Let T=ceil(T0). In all cases below (r≥3, or r=2 with k<2q−1), construct k groups of r witness indices. Their target indices equal the last k indices T−k+1,...,T in some order, since a target index for summand indices j_1,...,j_r is
```
w = Σ j_b + q − (r−1).
```

* Odd r: group i=1,...,k takes one index in each of r blocks of size k. Pair the first r−1 blocks, using local indices i and k+1−i, and take local i in the last block. The sum of witness indices is ((r²−1)/2)k+(r−1)/2+i. Thus w=T−k+i. All of [1,rk] is used exactly once.
* Even r: pair the first r−2 blocks as before. In the last two blocks use local i and j. For k=2m+1 set j=1+((i−1+m) mod k). Then i+j runs through m+2,...,3m+2 exactly once. For k=2m use j=m+i+1 for i≤m, and j=i−m for i>m. Then i+j runs through m+2,...,3m+1 exactly once. The even-k construction uses final-block indices 1,...,m,m+2,...,2m+1, leaving its local m+1 as the sole hole and adding index rk+1. Substituting these two consecutive-sum ranges into w gives exactly the last k indices at T=ceil(T0).

All witness indices lie strictly before the target interval. In the even-k construction the only hole below the maximum witness index is (r−1)k+m+1. Assign this filler to a color whose final-block local index is at most m, so it is larger than all of that color's named witness ingredients. Every other filler precedes the first target but exceeds every witness ingredient, and may be assigned anywhere. In the odd-r and odd-k constructions all fillers exceed every witness ingredient. For r=2 with k<2q−1, the mass bound exceeds 3k, ensuring room even for the shifted final block. For r≥3 the inequality is stronger.

Any color initially has exactly r named witness ingredients; all its other pre-target terms are larger than all r of those ingredients. So any selection of at least r distinct compatible summands has sum at least the named target, with equality only for the original r-tuple. No premature boil is possible. The final target arrives and kills the color. This proves the schedule.

### Dense binary regime

For r=2 and k≥2q−1 invoke [J. E. Simpson, “Langford sequences: perfect and hooked”, Discrete Mathematics 44 (1983), 97–104](https://doi.org/10.1016/0012-365X(83)90008-0), with the precise criterion also given as [Theorem 2.1 in the 2011 EJC difference-set construction](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v18i1p82/pdf/#page=4).

A perfect Langford sequence of order k and defect q pairs the positions 1,...,2k with differences q,q+1,...,q+k−1 exactly once. For k≥2q−1 it exists precisely when k≡0,1 mod4 for odd q or k≡0,3 mod4 for even q. These are exactly epsilon=0. If epsilon=1, the complementary hooked conditions hold (k(k−2q+1)+2≥0 and opposite congruences); pair the positions 1,...,2k+1 excluding 2k. For each i=1,...,k with matching positions p_i<s_i of difference q+i−1, put stream indices i,k+p_i,k+s_i in one cauldron, target k+s_i. This is an additive triple in the actual stream.

The perfect case consumes precisely [1,3k]. The hooked case consumes [1,3k+1] except 3k. Every cauldron except that with target 3k+1 is already dead by 3k, and the latter has its two named ingredients (whose sum is the next number). Assign 3k to it; it cannot boil until 3k+1. Even if larger arities are permitted, no larger arity can precede that final target. The lower bound and parity argument give equality. For q=1 this is the usual (hooked) Skolem sequence proof.

## Exact S619 game, both players arbitrary numbers of cauldrons

In the archived rule A puts odd numbers into B's cauldrons; B puts even numbers into A's, starting with A's move at 1. Write a,b for their respective numbers of cauldrons. Each player independently controls every assignment in its own attack stream. A player cannot make the enemy stream finish sooner or later by manipulating the other cauldrons; optimally it attains its own fastest kill. This is a race, not minimax over a common state. There are no simultaneous terminal moves.

* Weak two-term only: A cannot kill any enemy cauldron (odd+odd is even). B wins after 2(3a+epsilon(a)) global assignments, with epsilon(a)=1 for a≡2,3 mod4, 0 otherwise.
* Weak 2-or-3 terms or any finite number of distinct summands: the even stream still kills a in 3a+epsilon(a) of its own assignments, while the odd stream needs exactly 5b assignments. Therefore A wins iff 10b−1 < 6a+2epsilon(a), equivalently **5b≤3a+epsilon(a)**. The exact terminal natural number is min(10b−1,6a+2epsilon(a)). For example A=2,B=1 dies on B's side at n=9, before A can die at n=14. This resolves the archived finite scouts for all a,b and both variants.

## Equality register in the odd-stream case

For odd stream r=3, at T=5k mass equality forces the selected 3k summand indices to be precisely 1,...,3k and the k death targets to be 4k+1,...,5k. Every witnessing triple consumes exactly three (extra selected terms would make the mass inequality strict). Thus every optimal schedule is a partition of the first 3k into triples with the prescribed last-k target sums, plus a choice of labels and arbitrary placement of the middle k indices. Conversely every such triple partition works, because all middle ingredients exceed all witnesses and arrive before the targets. If P_k counts unordered partitions into these triples (targets are fixed by their sums), the number of labelled optimal schedules is exactly P_k·k!·k^k. This retains actual witness names rather than just the terminal time.

## Checks and connections

An explicit replay verified the block constructions in 4,812 combinations r=2,...,15, k=1,...,30, q=1,...,12 (excluding dense r=2 where the cited Langford theorem is used), checking disjoint ingredients, exact target interval, pre-target filler placement and strict ingredient comparison. The all-order argument is independent of checks.

Three archive lenses: [S619 attack-only parity](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56437-L56444), [the graceful Collatz pairing ladder](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-4470-collatz-pairing-ladder-am-fair-and-defect-blind.md), where a named difference matters more than a mere sum, and [S621's shared-pool block minimax](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/cauldron-block-turn-minimax-s621.md), where the independent race reduction fails. The [preceding last-boil divisor-cover theorem](https://github.com/eliottcassidy2000/each-problem/commit/b8262e245ac042eb5fca5426c285fc1fa10dce6a) concerns the *maximum*, not this minimum. The AP compatibility gate and exact mass payment are arithmetic statements about these cauldron games, not a Collatz or graceful-tree proof.
