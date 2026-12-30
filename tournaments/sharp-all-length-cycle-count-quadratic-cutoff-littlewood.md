# Sharp simultaneous cycle-count cutoff for every strong tournament

Archive [S617, HYP-2193](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69004-L69009) sought the missing implication strong n≥9 ⇒ at least11 directed odd cycles, after a correction noting that directed cyclic orders on the same support must not be deduplicated. The [previous S616 proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/ff5cc136eccce8793ea94b3517a8d82a83b134e3) gave a linear bound and the exact ≤6 packing profiles. The full quadratic bound is elementary and simultaneously sharp.

**Theorem.** Every strong tournament of order n≥3 has at least n−k+1 distinct directed simple cycles of each length k=3,...,n. There is one explicit tournament family attaining all these lower bounds simultaneously. Hence the minimum total number of nontrivial directed odd cycles in a strong order-n tournament is exactly
[
\left\lfloor (n-1)^2/4\right\rfloor.
]
The first values for n=3,...,9 are 1,2,4,6,9,12,16. In particular a fixed odd-cycle budget s forces every nontrivial SCC to have order n≤1+floor(sqrt(4s+3)); this follows from (n−1)^2<4(s+1), retaining the strict integer inequality. At s=10 the bound is n≤7. Thus the archived n9..12 candidate population is empty even at the level of odd cycles. This stronger cutoff does not need the Busch Hamilton-count lower bound.

## Self-contained proof

First every vertex v of a strong tournament belongs to a directed triangle. Its outneighbors O and inneighbors I are both nonempty, and there must be an arc O→I (otherwise no path from O to v can exist). This gives v→o→i→v.

Next a directed cycle C through v can be enlarged by exactly one vertex in length while preserving v (not necessarily every earlier site). If some outside vertex has mixed incidence to C, there is a consecutive edge a→b on C with a→x→b: insert x. Otherwise all outside sites have uniform incidence to C, divided into D (dominated by C), U (dominate C). Strong connectivity forces both types and some arc D→U. Choose a cycle vertex w≠v and replace its occurrence between predecessor p and successor q by the two sites d∈D,u∈U, making p→d→u→q. This yields a directed cycle longer by one and retaining v. Induction from the triangle shows every vertex occurs in a cycle of each length3..n.

Separately, every strong tournament has a strong induced deletion of one vertex, as established in S616: choose maximum proper strong set S, if it has size≤n−2 then every outside vertex uniform (mixed would extend); a D→U pair gives a strong enlargement, hence there are exactly two outside sites, and retaining those with all but one site of S is strong. Thus induct on n at fixed k≥3. The strong order-(n−1) induced subtournament has at least n−k cycles of length k by induction (zero if n=k); the omitted vertex lies in a k-cycle of the whole tournament, a new one. This proves n−k+1.

For sharpness, take chain vertices1,...,n, orient consecutive edges i→i+1 upwards, and all nonconsecutive pairs downwards. It is strong via 1→2→...→n→1. Any directed simple cycle starting at its least vertex a must next visit a+1 (the only outneighbor larger than a); then a+2, etc. At each step any backward arc to a previous vertex would repeat, except closing at a. Thus the entire cycle is precisely a contiguous interval [a,a+k−1], uniquely oriented, and there are exactly n−k+1 such intervals. This works simultaneously for every k. Sum the odd lengths k=3,5,...,n to get floor((n−1)^2/4). These arguments count oriented cyclic lists modulo rotation, never just supports in an arbitrary tournament.

## Hamilton and ternary interval bonus

In this extremal cycle-count family, directed odd-cycle packing is literally disjoint marked odd intervals of a line, giving via [Grinberg–Stanley’s odd-cycle Hamilton identity](https://arxiv.org/abs/2307.05569) the exact recurrence
[
H_n=H_{n-1}+2\sum_{3≤k≤n,\ k\ \mathrm{odd}}H_{n-k},\quad H_0=1.
]
At the first site, it is unused or begins an odd interval of length k, with weight2. The generating series is (1−z²)/(1−z−z²−z³); thus H_0=H_1=H_2=1 and H_n=H_{n−1}+H_{n−2}+H_{n−3} for n≥3, giving 3,5,9,17,31,57,... . This is a literal Tribonacci/Ferrers interval structure, not a numerical analogy. It minimizes the number of each directed-cycle length but not necessarily the Hamilton count: compare existing strong one-apex and Busch extremizers.

The stronger cutoff settles the archived finite-order question: H21 implies α1≤10 by the odd-cycle packing formula; a strong component with H21 would therefore have n≤7, while the archived exhaustive n≤8 bank already excludes it. The global exclusion of H21 was also previously available via classical Busch, as noted in S616; no first-priority claim here. The new self-contained proof identifies a sharp quadratic coefficient cutoff and a concrete interval extremizer, usable for all fixed-budget packing-profile classifications and Chan–Pak subproblems. It does not prove the full Chan–Pak conjecture.

Archive cross-links: [six-cycle packing profile](https://github.com/eliottcassidy2000/proven-conjectures/commit/ff5cc136eccce8793ea94b3517a8d82a83b134e3); [one-apex Ferrers square](https://github.com/eliottcassidy2000/proven-conjectures/commit/71cd536aec5882c20a6a6989a97b26973f80ef61); [physical ternary first-crossing renewal](https://github.com/eliottcassidy2000/proven-conjectures/commit/9c0d310cbd88ac071cf41b7b4ba4fc527e7ab050) has a different weighted grammar, but shares the marked interval/word counting choice; no identification of its dynamics with tournament extremality.