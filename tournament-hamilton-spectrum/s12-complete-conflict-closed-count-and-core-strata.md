# S12 transfer: closed enumeration of every complete-conflict tournament

Source [Opus S12](https://github.com/eliottcassidy2000/math/commit/142f030619ff8b5e7fd1b2bfea764928e168ecb6) gives the projection-defect census and observed linear single-core word counts. Here we combine the all-length [S8 signature compiler](https://github.com/eliottcassidy2000/each-problem/commit/1b46aac9d79a1953fcaf5caa1a322085510b5208) and [S11 empty-core classification](https://github.com/eliottcassidy2000/each-problem/commit/3bfc4ee7c53003d1f6f103912f577889e4b395e7) to enumerate the complete odd-cycle conflict class at **every** order, including the exact core-size strata. The finite five/six-site census from S11 is an explicit dependency, not rerun here.

Let C_n count isomorphism classes of tournaments with no two vertex-disjoint cyclic triangles. Include the transitive class (its conflict graph is empty). Every nontransitive such tournament has exactly one nontrivial SCC: if two strong components contained cycles, they would contain disjoint triangles. All other components are singletons. The nontrivial SCC is the strong core; if its order is k, the n−k spectators have exactly n−k+1 distinct placements (numbers on either side).

## Nonempty cycle-family core

Every cycle contains any vertex in the common intersection of the cyclic triangles. Removing such an apex gives a transitive tournament. In a strong core of k≥3 vertices the corresponding normalized word has length k−1, starts with 1, ends with 0, and is otherwise arbitrary, as proved in S8. There are 2^(k−3) words.

The cycle-family core beyond the apex consists exactly of the shore vertices contained in every inversion pair (i,j) with bit_i=1, bit_j=0. This is because each such pair yields a triangle with the apex. For k≥4, all inversion pairs share a shore vertex precisely for the two star words 10...0 and 11...10: if all pairs share a 1-vertex, no other 1 can precede the terminal zero, and the dual argument covers a shared 0-vertex. These two words give the **same** class, the cyclic sum of two singleton connectors and TT_(k−2). Its cycle-family core has size 2 and it is self-converse. At k=3 there is just C3, core size 3. Every other normalized word has a unique apex, so the transitive shore order is canonical and distinct words produce nonisomorphic tournaments.

Thus for k≥4 the number of strong classes with nonempty cycle-family core is 2^(k−3)−1, split as one core-size-2 class and 2^(k−3)−2 core-size-1 classes. In particular no core-size-1 case occurs at k=4.

## Empty cycle-family core and isomorphism uniqueness

The S11 families have the following exact strong counts.

- Family A0: cyclic sum of TT_t, singleton, C3, either orientation, order k=t+4. For t=1 the two directions are isomorphic (swap the two singleton blocks and reverse C3). For t≥2 the three blocks are intrinsically distinct, so the two directions are not isomorphic. To see the blocks are intrinsic, any module intersecting two distinct blocks of a cyclic three-block quotient must contain the entire third block, whose vertices see those two blocks oppositely; then it contains all three. Thus the three displayed blocks are the maximal proper modules.
- Family A1: base outgoing masks (18,8,3,5,14), blow up vertices 1 and 4 to transitive sizes s,t≥1. This base is prime (all 25 nontrivial proper candidate subsets checked by the module condition) and has trivial automorphism group (the direct 120-permutation census in S11 gives 120 labeled copies). A module of the blowup that intersects at least two fibers projects to a module of the base: any untouched fiber must see all occupied ones uniformly. If it projects to the entire base, then a vertex left outside in a partially occupied fiber sees both directions among other fibers (the base is strong), a contradiction. Hence proper modules lie inside one fiber, and the displayed fibers are exactly the maximal proper modules. An isomorphism induces an automorphism on this base; since it is trivial, every ordered pair (s,t) gives a distinct class, and there are k−4 at order k=s+t+3.
- Family A2: regular C5 carousel, order five only (also prime). Distinct from A1 by its score sequence at order five, and from A0 by primeness. It has no expansions by S11.

At k=5 these give 1+1+1=3. At k≥6 they give 2+(k−4)=k−2, the same formula. The cyclic-sum family is distinguishable from A1 by its quotient of three proper modules, rather than five. Consequently there are exactly k−2 empty-core strong classes for every k≥5, zero earlier.

## All-order total and strata

The strong count at k is one for k=3, one for k=4, and 2^(k−3)+k−3 for k≥5. Including the singleton spectators, sum the geometric and polynomial terms to obtain for n≥3:
```
C_n = 2^(n−1) + binom(n−1,3) − 3n + 7.
```
Indeed sum_{k=3}^n (n−k+1)2^(k−3)=2^(n−1)−n; sum_{k=3}^n (n−k+1)(k−3)=binom(n−1,3). Subtract 2(n−3) for the exceptional size-four core count and add the transitive class.

For n≥5 the individual core-size counts, with the empty conflict transitive case recorded in core 0 following S12's census convention, are
```
core 0: 1 + binom(n−3,3) + 3 binom(n−3,2)
core 1: 2^(n−1) − n² + 3n − 4
core 2: binom(n−2,2)
core 3: n−2.
```
At n=8 these give (41,84,15,6), summing to the historical 146 complete-conflict classes. At orders 3,...,8 the total formula gives 2,4,12,31,70,146, respectively. No recurrence extrapolation is needed.

## Exact target word laws

For r>0, let c_l(r) be the number of normalized single-apex words of length l giving r. The S8 endpoint-pair bound forces l≤3+floor(log₂r). Any untrimmed word of length m is uniquely one of these with leading zeros and trailing ones, giving exactly
```
#words length m at target r = Σ_{l≤m} (m−l+1)c_l(r).
```
In particular for fixed r the count is *exactly linear* for every m beyond the largest l in its finite bank, not merely empirically linear to m=40. Direct exhaustive evaluation of the exact S8 recurrence at the permitted lengths gives:
```
r=31: 1001100,1100110
r=42: 10000110,10011110
r=63: 10010100,10110010,11010110.
```
No star words occur for these r (the star count is a power of two). Also none of these three r occurs in the S11 empty-core families (r=9·2^(t−1)−2, 6·2^(s+t−2), or 7). Therefore at every n in range, the numbers of complete-conflict classes with H=63,85,127 are exactly 2(n−7),2(n−8),3(n−8), respectively; they are zero below the indicated first sizes n=8,9,9. These are actual isomorphism class counts, since the apex is unique and the strong word canonical.

The I(Ω,z) here is always 1+rz (except the transitive constant 1), so this is a complete enumeration of the zero-disjointness class, not a claim of root-real classification beyond that class.

## Archive and atlas bridge

[S12 projection defect](https://github.com/eliottcassidy2000/math/commit/142f030619ff8b5e7fd1b2bfea764928e168ecb6) asked to retain core size after deleting the apex. Now each stratum has a closed count. The peer's [all-order circulant H1 classification](https://github.com/eliottcassidy2000/each-problem/commit/446d44dedb201c2e442b31f318dfb13268c84ce2) likewise gets an exact total only after identifying literal maximal fibers. [Rooted-size-change atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) supplies the distinction between named witness and unrooted isomorphism class. [S10 anti-orbit law](https://github.com/eliottcassidy2000/each-problem/commit/60e84e8938a1a93026fc000b90e084eb618df6b8) suggests the next refinement: enumerate the self-converse classes inside each of these four core strata exactly.
