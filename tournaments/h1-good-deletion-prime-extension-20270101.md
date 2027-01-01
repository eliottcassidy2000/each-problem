# The good-vertex existence claim is true; the relative-H2 inference is not

Transfer 917 from [actual Opus S49](https://github.com/eliottcassidy2000/math/commit/7a67388a3d1f75968e9a58b73220ebe8f01bc294), whose script tests the implication all vertex-deleted H1 positive => parent H1 positive. We prove this all-order assertion for standard regular GLMY, using the previously proved H1 classification and established prime tournament extension results. We do NOT infer tournament H2 vanishing from the resulting good vertex.

## Inputs (stated precisely)
1. [Integral H1 classification, transfer907](https://github.com/eliottcassidy2000/proven-conjectures/commit/982f2365fac4bf3a6ae3fcb7fd6b1d35a0cb892e): H1(T;Z) is Z exactly when T is a nonempty module blow-up of an odd regular carousel of order >=3, and otherwise zero. Over all fields the dimension has the same 0/1 classification. The carousel is prime, i.e. has no proper module containing two or more vertices.
2. [G. Liu, Structure theorem for U5-free tournaments, Section 2, Theorems 2.2–2.4](https://perso.math.univ-toulouse.fr/binastruct3/files/2012/11/GLmanus12.pdf): every prime tournament of order>=5 contains one of T5,U5,W5; the only critical prime tournaments of order>=6 (having no prime one-vertex deletion) are the three odd families T_n,U_n,W_n. More sharply for a noncritical prime G and a prime induced H of size at least5 but smaller than G, there exists a prime induced H' one vertex larger containing an isomorphic copy of H. A prime tournament containing T5 but not equal to a carousel contains both U5,W5. These are the established results used, not claims of an independent proof of the general prime extension theorem. In the notation T_n is the carousel, U_n reverses its initial floor(n/2) transitive interval, W_n consists of a transitive order on n-1 vertices plus an alternating central vertex.

## A. Substitution inheritance

For any tournament Q with >=2 vertices and nonempty fibers M_i, H1(Q[M_i]) is nonzero iff H1(Q) is nonzero. If Q is not strong, neither is the substitution, so both vanish. If Q is strong and positive, combine the fibers inside its carousel modules. Conversely suppose the substitution is positive, thus a blow-up of a prime carousel C. Every proper module of the substitution is contained in one carousel module. Indeed if a module S meets multiple fibers of C, the set of indices hit by S must be a module of C: any outside fiber vertex sees all of S uniformly, hence sees all hit indices uniformly. Primeness forces that index set to be all of C. If S were still proper, a vertex outside S in one fiber would see vertices of S in both directions, because C is strong. This contradicts the module property. So the original substitution fibers refine these carousel modules; its quotient Q is itself a nonempty blow-up of C. This proves the equivalence, even for nonprime Q.

For any strong decomposable tournament T, the standard maximal-strong-module quotient is a prime tournament (the alternative is a transitive quotient, incompatible with strong connectivity and >=2 fibers). Therefore, if H1(T)=0, deleting a vertex of any nonsingleton fiber leaves H1 zero, because the quotient remains unchanged. More precisely, let Q be this prime quotient and s_i its fiber sizes. Then the number of positive vertex-deleted cards of T is exactly
```
sum_{i:s_i=1} 1[H1(Q-i) != 0].
```
For singleton deletion this follows by applying the same substitution equivalence to Q-i; for larger fibers the quotient is unchanged. For nonstrong T with >=3 sites, at most one deletion can yield a positive card: only an extreme singleton SCC can be removed leaving a single strong SCC of size>=3. In particular some deletion remains H1-zero.

## B. Prime bad-core persistence

Call a prime tournament bad if it is not a carousel and has >=5 vertices. A positive tournament of order N cannot contain a prime bad induced subgraph of size >=N-1. In fact any prime bad induced subgraph must lie entirely within a single carousel module. To see this, intersect its vertices with the carousel modules. If two or more modules occur, each intersection is a module of the induced prime graph. Hence every intersection is singleton, and the bad induced subgraph is then an induced subtournament of a carousel, which is locally transitive. A prime locally transitive strong tournament is a carousel, contradicting badness. If it lies in one module, there must be at least two vertices outside that module in a positive tournament, since the outer quotient has at least three nonempty fibers. Thus its size is <=N-2.

## C. Good-vertex theorem, including a stronger critical-family statement

**Theorem.** Every tournament T with H1(T)=0 and at least two vertices admits a vertex v with H1(T-v)=0. If T is prime, odd, noncarousel and of order>=7, at least TWO such vertices exist. For the critical families U_n,W_n at every odd n>=7, EVERY deleted card has H1=0.

For nonstrong or decomposable T the assertion follows from A. For prime T, order<5 is trivial (the only strong prime of order3 is positive; none at order4). If order5 and bad, it is not locally transitive, hence has an induced cyclic triangle plus a dominating or dominated fourth vertex. That nonstrong four-site card is obtained by a single deletion and has H1=0.

For prime noncritical T of order>=6 with H1=0, the primary source results guarantee an induced bad prime U5 or W5: if neither occurs, the guaranteed T5 would force T to be a carousel. Repeated apply Liu's one-vertex extension theorem INSIDE the fixed parent T, choosing an induced copy of the previous prime pattern at each stage. Each resulting prime is still noncarousel, since it contains a non-locally-transitive induced subgraph. Thus obtain a prime bad induced subgraph of order n-1. This is already a zero card. If n is odd>=7, the same extension reaches order n-2 (or that is the original five-site core). Then each of the two one-vertex deletions containing this prime bad n-2 subgraph is zero by B, since the new card has order n-1. This proves the stronger assertion for noncritical odd prime T.

It remains to treat critical U_n,W_n, n>=7. Any vertex of W_n other than the special alternating apex belongs to a consecutive pair of transitive-order vertices. Delete this pair: because its positions are consecutive and have opposite parity, the remaining induced W_(n-2) is prime bad. Thus the single-deletion card contains a prime bad subgraph of size one less than itself, and is H1-zero by B. Delete the special apex instead and the remaining order is transitive.

For U_n with n=2m+1, first view it as the carousel T_n with the arcs inside the consecutive m-site interval reversed. Every vertex has a partner at circular distance m or m+1 lying on the OTHER side of that interval. Removing the pair from the original carousel leaves T_(n-2): every remaining vertex loses exactly one outneighbor and one inneighbor, retains local transitivity and the cyclic order, hence is the smaller regular carousel. Exactly m-1 remaining consecutive sites belong to the reversal interval. Thus removing the same two vertices from U_n leaves U_(n-2), prime bad. Again B proves that each single deletion is zero. This handles all critical cases and completes the theorem.

Note the exact integral H1 statement also gives the archived implication over every field. The converse is false: a positive cyclic triangle has every deleted card H1-zero.

## D. Finite controls and exact limitation

Independent module closure replay of all labeled tournaments n=3..6: for H1-zero parents, counts by number j of positive deletion cards are
| n | j=0 | j=1 | j=2 | j=3 |
|---|---:|---:|---:|---:|
|3|6|0|0|0|
|4|24|16|0|0|
|5|240|240|120|120|
|6|8480|7968|7200|4320|
The critical U5 has 3 positive cards and W5 has 2 in the standard labels, whereas at every tested odd order7..31 every card of both families is zero; the latter is now proved at all orders. The replay contracted any proper module found by iterative mixed-neighbor closure of a pair, checked strong connectivity, and then checked cyclic triples in each shore of the prime quotient. This agrees with the input classification; it is not a separate high-degree rank replay.

The source's inference from a good vertex to H2 is circular. If H2(T-v)=0 and the map H1(T-v)->H1(T) is injective, exactness gives H2(T,T-v) isomorphic to H2(T), NOT that either one vanishes. The theorem removes the H1-kernel obstacle from an inductive approach, but requires a NEW direct proof that the relative spoke circulation bank is filled by endpoint three-circuit boundaries. The bound of three positive deletion cards for H1-zero parents remains open at arbitrary prime noncritical order; our theorem establishes existence and the critical-family closure, not that stronger census.

Three lenses: [zero inclusion versus Betti](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9), [relative good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6), [literal boundary space](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). The peers' marked deletion and ordered component reconstruction distinguish the positive-card status from literal chain inclusion; this theorem uses prime carrier persistence to prove an actual all-order deletion statement rather than counting a low-degree proxy.
