# Transfer 1486: exact rooted preclass count and second-order merging correction

Source [Opus Apr 4 S12 recursive metagraph generator](https://github.com/eliottcassidy2000/math/commit/da16a3473456f5b9050d9eeffa507aeb29c52f25). The recursive extension algorithm counts rooted tournaments before forgetting the root, not a fiber bundle on unrooted classes.

Let A_n be the number of tournament isomorphism classes and R_n the number with a distinguished vertex up to rooted isomorphism. For each old unrooted class C on n−1 vertices, extension signatures x∈{0,1}^(n−1) form orbits under Aut(C), each orbit yielding exactly one rooted new class. Root deletion recovers C. Thus
R_n=Σ_C |{0,1}^(n−1)/Aut(C)| = Σ_T #vertex-orbits(Aut(T)),
where the second sum is over unrooted classes on n. This is not in general equal to Σ_C 2^(n−1)/|Aut(C)| (the signature action can have fixed points). The forget-root map from rooted classes to unrooted classes has fibers the vertex-orbits of the new tournament; distinct orbits can delete to the same old class. For example the unique strong order4 tournament has trivial automorphisms, but two cyclic and two transitive cards, so its four distinct rooted classes give only two distinct old unrooted parents. The actual unrooted relation is not a function; no assertion of graph-bundle local triviality follows.

## Burnside exact formulas

For σ∈S_n with all odd cycle lengths a_i, write o(σ)=Σ_i (a_i−1)/2+Σ_{i<j}gcd(a_i,a_j), the number of unordered-pair orbits. An odd-order cyclic action cannot swap the endpoints within an unordered-pair orbit, so each pair orbit has two choices of consistent orientation. If σ has an even cycle, a power swaps an antipodal pair and no tournament is fixed. Therefore
A_n=(1/n!)Σ_{σ odd-cycle-type} 2^o(σ),
R_n=(1/n!)Σ_{σ odd-cycle-type} m1(σ) 2^o(σ).
The latter is Burnside on pairs (tournament,root); m1 is #fixed vertices. In particular the exact number of duplicate preclasses under unrooted merging is R_n−A_n, and the deficit from n preclasses per unrooted class is n A_n−R_n.

Evaluate using partition weights 1/(∏ a_i · ∏_a m_a!). Counts:
```
n,A_n,R_n,n A_n−R_n
1,1,1,0
2,1,2,0
3,2,4,2
4,4,12,4
5,12,48,12
6,56,296,40
7,456,3040,152
8,6880,54256,784
9,191536,1716608,7216
10,9733056,97213472,117088
11,903753248,9937755904,3529824
12,154108311168,1849103423168,196310848
13,48542114686912,631027551238656,19939691200
14,28401423719122304,397616229914793600,3702152918656
15,31021002160355166848,465313769910614218240,1262494713284480
```
The S12 small counts 48,296,3040 agree, but at order8 the proposed 7800 estimate is far too low: the true preclass count 54,256 is almost eight times 6,880.

## Second-order merging ratio

Write N=binom(n,2), z=2^(−2n+4), and (n)_j=n(n−1)…(n−j+1). Then as n→∞,
n−R_n/A_n =
(n)_3 z + [16(n)_5 + (64/3)(n)_6 − (n)_3²/3] z² + O(n^9 z³).

Proof: normalize both sums by 2^N/n!. Let δ=N−o, s=n−m1. Set E=Σ_{nonidentity}2^(−δ), D=Σ_{nonidentity}s2^(−δ). Then n−R/A=D/(1+E).
A single 3-cycle has δ=2n−4, count (n)_3/3. A single 5-cycle has δ=4n−12, count (n)_5/5. Two disjoint 3-cycles have δ=4n−14, count (n)_6/18 (the two cross-cycle three-orbits replace nine pairs). Hence
E=(n)_3 z/3 + O(n^6 z²),
D=(n)_3 z + 16(n)_5 z² +(64/3)(n)_6 z² + O(n^9 z³).
To verify the last error uniformly, every other nonidentity odd-type has support s≥7. Let r be the number of nontrivial cycles. Cross contacts with fixed vertices lose (s−r)(n−s) pair orbits; inside moved support every pair orbit has odd length≥3 (a pair cannot be fixed), losing at least s(s−1)/3. Thus δ≥s(2n−s−1)/3. For s=7 or8, the allowed types (7 and 3+5) have s−r=6, giving δ≥6n−O(1). For s=9 the general estimate already gives δ≥6n−30. Each support-s contribution is at most s n^s 2^(−δ), so these three rungs are O(n^9 z³). At s=10 the estimate 20n/3−110/3 makes it smaller. For 11≤s≤n/4, δ≥(7n/12−1/3)s, and the geometric sum of s(n·2^(−7n/12+1/3))^s is O(n^9 z³). For s>n/4 the total number of permutations is ≤n! and δ≥c n² for an absolute c>0, so their weighted sum is negligible. This gives the expansions; multiply D by 1−E+O(E²) to obtain the formula. In particular the mean rooted preclass multiplicity approaches n from below with the exact leading deficit (n)_3·2^(−2n+4). The actual number of distinct deletion parents could be smaller because distinct root orbits may have isomorphic cards.

Three archive lenses: [finite-time Burnside stabilizer](https://github.com/eliottcassidy2000/math/commit/36d013ca99f95ece21ea5656e160c9f84889f522), [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [partition versus contact map](https://github.com/eliottcassidy2000/math/commit/281009c2da4eeb85b42b6af028d4c0c4df0a9973). Peer [two-defect signed Burnside](https://github.com/eliottcassidy2000/each-problem/commit/572f60d8b5abf6fc858daf39bbda60faf183c9fb) also needs physical orbit weights. This solves the asymptotic preclass merging ratio but not whether the simple metagraph's edges admit a comparably cheap recursive algorithm.
