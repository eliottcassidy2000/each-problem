# S65: exact all-order low Hamilton-count classification (H≤21)

Source [S65](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484af7347569ae56611be677b8) historically labels the permanent-gap assertion confirmed from a numerical coefficient decomposition. This does not prove realizability of that polynomial by a tournament; general Chan–Pak coverage remains open. The impossibility of H=7,21 was already known, e.g. via [Busch's strong-tournament lower bound](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3) and small enumeration. Here is a self-contained small-strong-founder argument and a fuller classification. It answers the peer [elementary H=7 proof](https://github.com/eliottcassidy2000/each-problem/commit/fe7259a21c70131661ded66f4ab10c3d024139c9) using no old Lean mathematical axioms.

## Two elementary reductions

Every directed Hamilton path of an induced subtournament extends to one of the full tournament by successive vertex insertion, preserving the old relative order. For path v1...vk and new vertex x, if x→v1 insert at front; else take the first vi with x→vi, inserting just before it (previous v→x); if no such vi append x. This algorithm is injective since deleting x recovers the old path. Therefore H is monotonically nondecreasing under induced extension.

Every strongly connected tournament of order≥3 contains a directed cycle of every length 3,...,n. Start with a cyclic triple (otherwise the tournament is transitive). Given a length-k cycle, if any exterior vertex has mixed orientation to the cycle, a transition around that cycle lets it be inserted. Otherwise every exterior vertex is uniformly dominated by or dominating the cycle. Both shores must be nonempty by strong connectivity; an arc from the dominated shore to the dominating shore exists or the latter shore could not be reached. Replace one cycle vertex by this ordered exterior pair, to produce a length-(k+1) cycle. Each cycle gives a strongly connected induced subtournament of that size. In particular every strong tournament of order≥7 contains a strong 7-site founder.

## Exact small founder table

Generate all unlabeled tournaments with H≤21 by extension from the one-vertex class. For each existing representative on n−1 vertices, append a vertex in all 2^(n−1) orientations; compute H by subset endpoint dynamic programming capped at22; discard H>21. Canonicalize by sorting vertices by score and minimizing upper-triangle binary code over all permutations within equal-score groups. Isomorphisms preserve scores, so this is an exact canonical form, not a heuristic hash. Monotonicity proves completeness of pruning. Independent execution through order 9 gave

|n|extension attempts|extensions passing cap|isomorphism classes H≤21|strong classes by H|
|--:|--:|--:|--:|---|
|1|—|—|1|1:1|
|2|2|2|1|none|
|3|4|4|2|3:1|
|4|16|16|4|5:1|
|5|64|64|12|9:2,11:1,13:1,15:2|
|6|384|174|27|15:2,17:2,19:2|
|7|1728|335|45|none|
|8|5760|556|66|none|
|9|16896|846|90|none|

Already n=7 and strong-cycle reduction prove NO larger strong board has H≤21. In the counter flow use dp[mask,v] for spanning directed paths on mask ending v, initialize dp[{v},v]=1, add to dp[mask∪{w},w] for v→w outside mask, every addition capped at22. A tournament is strong iff every reachable set obtained by repeatedly adding out-neighbors is the entire vertex set. The code-free table can be reproduced with these two integer recurrences and score-group lexicographic canonicalization.

## Full low-count classification at every order

Strongly connected components of a tournament form a uniquely ordered ordinal sum, and every Hamilton path concatenates one Hamilton path in each component, hence H is their product. The table above determines ALL possibilities with H≤21: H∈{1,3,5,9,11,13,15,17,19}, and every listed value occurs. No H=7 or 21, no even values in this range, and all low-H strong founders are precisely as counted above.

Even better, let f_h(n) be number of n-site unlabeled tournaments of count h. With (x)_+=max(0,x), and binomial(n−4,2) taken zero for n<6, the following hold for all n≥1:
- f_1(n)=1.
- f_3(n)=(n−2)_+, f_5(n)=(n−3)_+.
- f_9(n)=2(n−4)_+ + binom(n−4,2) (one five-site founder or two triangles).
- f_11(n)=f_13(n)=(n−4)_+.
- f_15(n)=2(n−4)_+ + 2(n−5)_+ + (n−5)(n−6)·1[n≥7] (one five-site, one six-site, or ordered triangle-plus-four-site founder).
- f_17(n)=f_19(n)=2(n−5)_+.
All other h≤21 have zero. The placements count the distinct ordered SCC sequences among singleton fillers; no symmetry quotient beyond isomorphism is needed. These formulas give an exact all-order metagraph census in this initial segment. At n=9 they predict counts (1,7,6,20,5,5,30,8,8), agreeing with the independent extension census.

This is a bounded exact proof with an all-order reduction, not a proof of every admissible odd count being attained. It avoids the fallacy of treating an arbitrary nonnegative coefficient vector as a realized tournament packing polynomial. Archive links: [source S65](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484af7347569ae56611be677b8), [ordered SCC insertion kernel](https://github.com/eliottcassidy2000/each-problem/commit/19cfdbb257ff04527b7550e28aff17448ec20de8), [relative homology surplus](https://github.com/eliottcassidy2000/math/commit/17c632fd33fac3c69e9b65933c7ddad211799375) and [canonical live-edge equivalence](https://github.com/eliottcassidy2000/each-problem/commit/b1569c34ec5b5923a07599300f2f855cb674a9aa). The small-founder product law is a physical construction and exact restriction, not just a numerical decomposition.