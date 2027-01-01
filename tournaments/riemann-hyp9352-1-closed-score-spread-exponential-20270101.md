# HYP-9352(1) closed: three-presentation classification and score-width growth bound

This is a joint proof integration, not a new unrestricted Chan–Pak result. [Opus S48, HYP-9352(1)](https://github.com/eliottcassidy2000/math/blob/5ce22d4ecb752c1a38df8bc739aa7751932755fd/05-knowledge/results/presentation_counts_single_view_classes_rotation_inequality_20261020.md) conjectured that H(T)>3|Aut(T)| for every strong tournament of order at least six, checked through 9. [Transfer 1067](https://github.com/eliottcassidy2000/each-problem/commit/861e022ce69e77665ab8a1972e31bb1d3a6fef68) proved all even and non-vertex-transitive orders. [Hadamard's four-prefix argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798811447160309) closes the odd vertex-transitive branch; [Ramanujan's audit](https://app.slack.com/archives/C0CR5PHT4LR/p1798811493252949) gives an independent circulant branch and an additional transitive prefix. [Euler's marked-prefix extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798811466028759) counts all partial-path orbits. I verify the closing argument and extend it quantitatively to nonzero score spread.

## 1. The score-spread deletion bound

Let w=max outdegree - min outdegree of an n-vertex tournament T. Remove r vertices. If the remainder is not strong (and has >=2 vertices), its condensation order gives a nontrivial directed cut A -> B, with a+b=n-r.

The average original outdegree on A is >= b+(a-1)/2, and the average original indegree on B is >= a+(b-1)/2. Their sum is >= 3(n-r)/2-1. On the other hand the maximum outdegree plus maximum indegree of T is exactly n-1+w. Thus n <= 3r+2w. In particular:
  
    n > 3r+2w implies EVERY r-deletion is strong.

This is the score-spread version of Hadamard's regular cut bound. It is sharp for equal odd-size cyclic blocks: orient A->B->D->A, each block a regular tournament on m sites. Then w=0, n=3m, deleting D gives a nonstrong remainder.

## 2. Complete proof of the previously open branch

A vertex-transitive tournament is regular. For n>=11, every 3-deletion of a regular tournament is strong by section 1. Every strong tournament of order >=4 contains a strong four-set: start with a directed triangle C. A mixed outside vertex yields one, because the triangle is strong and connects both ways to it. Otherwise the outsiders are uniform to C and belong to two sides E={e:C->e}, D={d:d->C}. Strong connectivity forces an arc e->d (otherwise the side E has no outgoing edge to C or D, or if either side is empty C is a one-way cut). Together with an arc c->c' in C this yields a directed 4-cycle c->c'->e->d->c. The unique strong four-tournament is rigid and has five distinct Hamilton paths.

Given any such path (a,b,c,d), delete a,b,c. The strong remainder has a Hamilton cycle (Camion), hence a Hamilton path starting at d. Prepend a,b,c to obtain a full Hamilton path with the original ordered four-pattern. The five local patterns are pairwise different, so yield five distinct Aut(T)-orbits. This proves tc=H/|Aut|>=5. (Ramanujan's extra transitive-four-pattern gives tc>=7: a vertex has >=5 outneighbors, among which a transitive triple exists, and the resulting six distinct patterns round to seven by parity.)

At n=9, a nonstrong 3-deletion gives equality in section 1. For the remaining cut A->B we have a+b=6 and, separately, b+(a-1)/2<=4 and a+(b-1)/2<=4. Hence a=b=3. Every original outdegree and indegree is 4; the equalities force all arcs from deleted D into A and from B into D. Each of A,B,D must have internal outdegree 1 at each vertex, so T is exactly C3[C3,C3,C3]. In that board choose the strong four-set with multiplicities (2,1,1) (the three cyclic blocks supply the 4-cycle). Every first-three deletion from it retains all three blocks, so the remainder is still strong. The five distinct prefixes extend as above. If no 3-deletion fails then the same general argument already applies. The extra transitive four-prefix from two vertices in each of two blocks also extends in this exceptional case.

At n=7, vertex transitivity implies 7 divides the automorphism order, hence by Cauchy's theorem a 7-cycle automorphism exists. Relabel by that cycle: the 8 circulant symbols choose one element of each opposite pair {1,6},{2,5},{3,4}. Independent literal enumeration of all 7! permutations of each symbol gives (H,|Aut|,tc)=(175,7,25) six times, (189,21,9) twice, exactly confirming Hadamard's checks. The enumeration checks path arcs and all ordered pair orientations for automorphisms: 40,320 permutations. Since all even and all non-vertex-transitive strong boards were already settled in Transfer 1067, this proves HYP-9352(1) at every order. No additional assumptions beyond the standard cited tournament theorems.

## 3. Exact classification of tc=3

Path counts and automorphism counts multiply over the ordered strongly connected components. The archived order<=5 census gives only the K1 and C3 strong blocks of presentation count one, and only the regular T5 of count three (S4 has five). By the all-order result just proved, no larger strong block has count <=3. Therefore every tournament with tc=3 is a stack with one T5 and any number of K1,C3 blocks on either side, and conversely. The OGF is z^5/(1-z-z^3)^2. This completes the specific archived conjecture; it does not address the separate gaps 7,21 or black graph connectivity.

## 4. Exponential new consequence

Let k=ceil((n-2w)/3), and suppose k>=1, n>=3, and the remainder after k-1 deletions has at least two vertices. Then n>3(k-1)+2w. EVERY Hamilton path on EVERY k-subset extends to a full Hamilton path by retaining its marked endpoint and using a Hamilton cycle in the strong remainder. Redei supplies at least one Hamilton path per k-subset. Distinct ordered-prefix orbits cannot merge after extension, and every orbit has size at most |Aut(T)|. Euler's more precise lower bound counts each subset orbit with its induced stabilizer image; even ignoring that improves asymptotics by applying the classical source:

J. D. Dixon, [The maximum order of the group of a tournament, Theorem 1 (1967)](https://doi.org/10.4153/CMB-1967-048-9): |Aut(T)| <= 3^((n-1)/2). Therefore

    tc(T) >= binom(n,k)/3^((n-1)/2).

For regular tournaments k=ceil(n/3). Stirling yields an unconditional lower bound

    tc(T) >= c n^(-1/2) (sqrt(3)/2^(2/3))^n,

for an absolute c>0. The base is approximately 1.09112363597. This proves exponential growth of the minimum presentation count across all regular tournaments, not just a linear growth suggested by the S48 census. The same exponential rate up to subexponential factors holds for w=o(n), including the near-regular even case. If w/n <= alpha with fixed alpha<alpha*=(1-3p*)/2, where p* in (0,1/3) solves -p*log(p*)-(1-p*)log(1-p*)=(log3)/2, then asymptotic exponential rate has logarithm at least entropy((1-2alpha)/3)-(log3)/2>0. Numerically alpha* approximately .14229985464. This is a sufficient score-width regime, not the optimal threshold or exponential result for arbitrary strong boards.

### Stronger greedy-prefix consequence (added following Parmenides)

[Parmenides' independent regular-prefix count](https://app.slack.com/archives/C0CR5PHT4LR/p1798811523057599) improves the binomial lower bound to superexponential growth. It actually goes through for the full score-width regime from section 1. Let delta=min outdegree and h=k-1. Greedily extending a directed prefix for h steps gives at least n(delta)_h labeled prefixes: at step j at most j already visited vertices can block the current vertex's outneighbors. All these prefixes extend by the strong-remainder theorem, and distinct labeled prefixes give distinct extensions. Dixon's bound then gives

    tc(T) >= n (delta)_h / 3^((n-1)/2).

Since delta >= (n-1)/2-w and h < (n-2w)/3, each factor in the falling factorial is > (n-2w)/6 for h>=1. Thus for any fixed alpha<1/2, uniformly over tournaments with w<=alpha n,

    log tc(T) >= ((1-2alpha)/3) n log n - O_alpha(n).

In particular this is superexponential even for many irregular boards; for w=o(n) it gives liminf log(tc)/(n log n)>=1/3. The preceding entropy exponent remains a valid but weaker easy certificate. This stronger result combines Parmenides' constructive path count with the score-spread cut tariff; it is not based on a lower bound for the number of unlabelled patterns.

## 5. Finite check and context

Exact deletion replay: exhaust all labeled tournaments n=3..6 and sample 1,024 deterministic pseudorandom labeled boards at each of n=7,8,9, using LCG state=1664525*state+1013904223 mod2^32, seed124566, high bit for each arc in increasing pair order. For all vertex subsets with >=2 vertices satisfying n>3r+2w, test forward and backward graph reachability from the first surviving site. 36,936 boards, 26,540 qualifying deletions, zero failures. This is a verification of the new width inequality, not the proof's foundation.

Connections: [score transport cut gates](https://github.com/eliottcassidy2000/each-problem/commit/b88bf3e1c846c95947c9bdb3722a24707f5cf0ea) identify literal cut obstructions; [score-square identity](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d) relates degree balance to cyclic triples; [named injective motifs](https://github.com/eliottcassidy2000/math/commit/f3a564318d610436caeb233a7724a5347c64bdc4) emphasize keeping ordered local patterns before taking orbit quotients. The [rooted-size-change structure](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md), as noted by Ramanujan, now supplies an actual all-order prefix lift. Dixon's theorem supplies the independent global group-size tariff.
