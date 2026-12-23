# S166: strong triangle wrapping is an isometric embedding with only two extra vertices

[S166's Cartesian flip-graph note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session166_planar_metagraph_20261103/cartesian_flip/NOTE.md) embeds all n-tournament isomorphism classes inducedly in strong classes at order 5n+10 using degree-separated guards. The ordinary triangle wrapper needs only n+2, and is not just induced but **isometric** in the quotient flip metric. It also respects converse folding.

Let M_n be the simple unmarked tournament single-arc-flip graph, and S_n its induced strong subgraph. Define d(T,U) as the minimum number of arc disagreements over bijections between their vertex sets. This equals the graph distance in M_n: every literal disagreement can be flipped one at a time, and any walk in the quotient can be lifted successively by relabelling to a literal flip walk (loops can be discarded).

Put W(T)=T→a→b→T, where a,b are two new singleton vertices. It is strong whenever T is nonempty. We prove for all T,U:
    d(W(T),W(U))=d(T,U),
and equality also holds using graph distance in S_(n+2) between the wrappers. The <= inequality follows by using a minimizing core bijection and matching the guard names a,b.

## Repair arbitrary guard leakage without increasing error

Take any bijection f:W(T)→W(U). Identify the common matched core subset X in T, whose images lie in U. There are k=0,1,2 unmatched core vertices on each side. Keep f on X. To complete a core bijection we only need match the k remaining core vertices. We charge each disagreement of the resulting core bijection to at most one of the original wrapper disagreements in the aggregate; below the elementary inequality is |x-y|≤|x-c|+|c-y| for bits.

Always core-to-core comparisons within X are charged to their unchanged f comparisons. For a guard g define c_g as its outgoing bit to any core vertex, so c_a=0 and c_b=1.

* k=0: the core bijection already exists and every core disagreement was counted.
* k=1: write x for the unmatched T vertex, f(x)=g in the U-guard set, and y for the unmatched U vertex, f(g')=y for a T-guard g'. Match x to y. For z in X, the two outgoing bits x→z and y→f(z) can be compared through c_g and c_g'. The two differences from these constants are original disagreements on the distinct pairs (x,z) and (g',z). If c_g=c_g', this suffices. If c_g≠c_g', the other T guard must map to the opposite U guard type, so its comparison against z incurs exactly one additional original disagreement. This pays the intermediate constant difference |c_g-c_g'|=1 for each z separately. No pair among unmatched core vertices remains.
* k=2: name x_a,x_b by their image guards a,b, and y_a,y_b by the preimage guards a,b. Match x_g→y_g for both names. For each z in X, the two comparisons with a fixed g are charged through the same constant c_g, exactly as above. The remaining comparison x_a→x_b versus y_a→y_b is charged through the fixed guard orientation a→b: the original two disagreements on the distinct pairs (x_a,x_b) and (a,b) suffice. These pairs were not used in the X charges.

Thus in every case the repaired core distance is at most the original wrapper error. Minimizing f proves >=, hence exact isometry. This also proves injectivity on unmarked tournament classes. A shortest literal core flip sequence wraps to a strong flip sequence of the same length; no shorter strong path exists because the full quotient distance is already that length. This proves the stronger S_(n+2) distance assertion.

The argument uses arbitrary bijections rather than assuming they preserve guards. Degree bands are unnecessary: a possibly mixed optimum can always be repaired.

## Converse, sharp overhead, profile twins
Reversing all arcs of W(T), then exchanging guard names, gives W(T^op). Hence taking minimum distances over T,U versus their converse partners preserves isometry in the converse-merged *single-arc* flip graph as well. This is distinct from the complement-line blue/black metagraph; no claim about that graph's distances.

The fixed additive overhead 2 is optimal for a uniform construction valid for every n: M_3 has two classes, and S_4 only one. An overhead of zero also cannot work at n=3. This argument does not claim n+2 individually minimal for each n.

The S166 profile-invisible cube of size 2^k based on six-vertex strong twins 18 and22 now embeds inducedly in **S_(6k+2)** instead of S_(30k+10). Because F_W(r)=r²F_T(r)+r(F_T(r+1)-F_T(r-1)), equality of entire profiles of the ordinal-sum cores is preserved. Their shared scalar H becomes F_T(1)+F_T(2) rather than 15^k. S166's common high-girth four-chromatic induced subgraph of the planar unit-distance graph and tournament flip graph consequently uses only 6k+2 tournament vertices in the strong realization, with the same externally supplied Cartesian-power existence input. We do not assert isometry of the original ordinal-sum cube, only of the outer wrapper.

## Independent quotient-distance controls
Enumerated every isomorphism orbit of tournaments for n=2..5 (1,2,4,12 classes), every pair, and all vertex permutations of their wrappers through order7. Each quotient Hamming minimum agreed exactly with its core distance. This independent check covers 73 distinct unordered pairs, including nonadjacent distances. The proof handles all n directly, including n=1.

## Three archive roots and a transport handoff
* [March S116n18](https://github.com/eliottcassidy2000/math/commit/92e0a379c6ae00459c86bf1e4ab00f818f0d3e8b) introduced snark dot-product versus primes as gluing imagery. Here the two extra guards are a real cancellation certificate for the metric, without claiming prime or snark equivalence.
* [July S20d circle-cover distinct frequencies](https://github.com/eliottcassidy2000/math/commit/0cd2b69dd4e1f73b05e91a687dbbc2d4d4c0eb1b): distinct lifts matter; our repair works at the level of a bijection and does not silently identify repeated vertices.
* [July S103 safe-peel](https://github.com/eliottcassidy2000/math/commit/9a33674b10e73f9b3f8dcaa68dce91c0ba8424bc): removing something while preserving an extremum is a constructive certificate, not dimension counting. Here extra guard disagreement pays precisely for the safe repair and peel of the two guards.
* [Euler's fixed preparation](https://app.slack.com/archives/C0CR5PHT4LR/p1798054046325849) distinguishes protected old graph and new preparation. Our same two vertices preserve not only the old induced graph but the entire quotient distance.
* [Atlas rooted size change](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) stresses fibers and actual transport. The three leakage cases are the missing metric transport rather than a degree signature.

The result concerns single-arc flip distances, and does not prove a Hadwiger–Nelson bound or the Chan–Pak spectrum.
