# All-order closure of S66 alpha_1=10 forcing: exact SCC budget and two evaluation collisions

Verified transfer 1002, frozen source https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2 (kind-pasteur 2026-03-14 S66). The actual scripts investigate alpha_1=10 at orders6–8. They count simple directed odd cycles individually, not merely their supports. An archived frozenset proper-subset comparison on complementary disjoint triples is not a valid ordering; use unordered pair indices instead. Regular order5 has five directed triangles, not two. Here is a finite exact compiler for every order.

## All-order cutoff

Write I_T(z)=sum alpha_j z^j, where alpha_j counts sets of j vertex-disjoint simple directed odd cycles. The directed odd-cycle packing identity gives H(T)=I_T(2) (Rédei–Berge). Every cycle lies in one strong component, and the ordered SCC decomposition gives I_T=product I_C. In a strong tournament of order n, at least n−l+1 cycles of length l exist for every 3<=l<=n (Moon). For completeness, each specified vertex v is in cycles of every length: start with a triangle through v (strongness gives an edge from an out-neighbor to an in-neighbor). For a length l cycle through v, a mixed outside vertex inserts at a consecutive transition. Otherwise the outside splits into dominating and dominated vertices; strongness forces an edge from a dominated vertex to a dominating vertex. Use two such outside vertices and l−1 consecutive original vertices including v to form a cycle of length l+1. Pancyclicity gives a strong induced (n−1)-card; induction on n plus one l-cycle through the deleted vertex proves the cycle-count bound. Therefore
alpha_1(C) >= sum_(l odd,3<=l<=n)(n-l+1)=floor((n−1)^2/4).
For alpha_1(T)=A every nontrivial SCC has order at most floor(1+sqrt(4A+3)), and the total number of vertices in nontrivial SCCs is at most 3A because each such order n has >=n−2>=n/3 triangles. This is an all-order finite compiler for packing polynomials at fixed A, not a bound on H-realization at arbitrary A.

## Exact strong component bank for A<=10

All labeled boards on orders3,...,7 enumerated, strong reachability in both directions, then all actual odd cycle supports by DFS with least vertex fixed as start; the sum of support multiplicities is alpha_1, the sum of products over complementary/disjoint supports is alpha_2. No component of size>=8 can contribute to A<=10 by the bound. Each nontrivial component has no alpha_j for j>=3. Mask convention: increasing i<j, 1 means j->i.

| order | alpha1 | alpha2 | counts lengths 3,5,7 | labeled multiplicity | first mask |
|---:|---:|---:|---|---:|---:|
|3|1|0|1,0,0|2|2|
|4|2|0|2,0,0|24|4|
|5|4|0|3,1,0|240|8|
|5|5|0|4,1,0|120|12|
|5|7|0|4,3,0|40|40|
|5|6|0|4,2,0|120|41|
|5|7|0|5,2,0|24|76|
|6|8|0|4,4,0|720|16|
|6|7|0|4,3,0|1440|18|
|6|9|0|5,4,0|1440|20|
|6|9|1|5,4,0|1440|81|
|6|6|1|4,2,0|720|83|
|6|10|2|6,4,0|720|153|
|7|10|2|5,4,1|10080|163|
|7|9|3|5,3,1|5040|299|

This includes all 2,097,152 labeled order7 boards, not a sample. In particular there are exactly 720 strong order6 boards and 10080 strong order7 boards at alpha1=10, every one has alpha2=2. The archive finite observation extends to arbitrary order only in the form of a minimum/equality classification.

## All products with alpha1=10

Enumerate multisets of bank rows whose alpha1 sum is 10, and multiply their polynomials 1+a z+b z^2. Arbitrary singleton padding is free. Exactly 33 distinct polynomials, and 31 distinct H values:
29, 57, 69, 85, 93, 117, 121, 153, 225, 297, 325, 405, 425, 585, 729, 765, 825, 1053, 1125, 1377, 1485, 2025, 2673, 3125, 3645, 5625, 6561, 10125, 18225, 32805, 59049.

The possible alpha2 values and their minimum tournament orders (a2:n) are
2:6, 9:9, 10:9, 12:10, 16:10, 17:12, 23:12, 24:10, 25:10, 28:13, 29:13, 30:16, 31:18, 32:14, 33:16, 34:18, 35:20, 36:17, 37:19, 38:21, 39:23, 40:20, 41:22, 42:24, 43:26, 44:28, 45:30.
Thus alpha2>=2 sharply, with equality iff there is exactly one nontrivial SCC, strong order6 or7 as above. With >1 nontrivial SCC the next possible alpha2 is 9, realized by strong6 with a1=9,a2=0 plus a directed triangle. In particular 21 is impossible at fixed alpha1=10; this fixed-budget lemma does not alone exclude H=21 via other budgets. H=29 is the smallest H in this stratum. There are exactly two evaluation collisions:
- H=153: (1,10,17,8) and (1,10,25,4).
- H=405: (1,10,24,22,7) and (1,10,32,32).
All polynomials, sorted by degree and coefficient text, with minimum order and explicit component masks:
- 1,10,16; n=10; (4,4), (6,16)
- 1,10,2; n=6; (6,153)
- 1,10,24; n=10; (5,8), (5,41)
- 1,10,25; n=10; (5,12), (5,12)
- 1,10,9; n=9; (3,2), (6,20)
- 1,10,10,1; n=9; (3,2), (6,81)
- 1,10,12,3; n=10; (3,2), (7,299)
- 1,10,17,8; n=12; (3,2), (3,2), (6,16)
- 1,10,23,14; n=12; (3,2), (4,4), (5,40)
- 1,10,25,4; n=11; (5,8), (6,83)
- 1,10,28,24; n=13; (4,4), (4,4), (5,41)
- 1,10,29,20; n=13; (3,2), (5,8), (5,12)
- 1,10,32,32; n=14; (4,4), (5,8), (5,8)
- 1,10,24,22,7; n=14; (3,2), (3,2), (3,2), (5,40)
- 1,10,29,28,4; n=14; (4,4), (4,4), (6,83)
- 1,10,29,32,12; n=15; (3,2), (3,2), (4,4), (5,41)
- 1,10,33,40,16; n=16; (3,2), (3,2), (5,8), (5,8)
- 1,10,33,44,20; n=16; (3,2), (4,4), (4,4), (5,12)
- 1,10,36,56,32; n=17; (4,4), (4,4), (4,4), (5,8)
- 1,10,30,36,17,2; n=16; (3,2), (3,2), (4,4), (6,83)
- 1,10,30,40,25,6; n=17; (3,2), (3,2), (3,2), (3,2), (5,41)
- 1,10,34,52,37,10; n=18; (3,2), (3,2), (3,2), (4,4), (5,12)
- 1,10,37,64,52,16; n=19; (3,2), (3,2), (4,4), (4,4), (5,8)
- 1,10,40,80,80,32; n=20; (4,4), (4,4), (4,4), (4,4), (4,4)
- 1,10,31,44,31,10,1; n=18; (3,2), (3,2), (3,2), (3,2), (6,83)
- 1,10,35,60,55,26,5; n=20; (3,2), (3,2), (3,2), (3,2), (3,2), (5,12)
- 1,10,38,72,73,38,8; n=21; (3,2), (3,2), (3,2), (3,2), (4,4), (5,8)
- 1,10,41,88,104,64,16; n=22; (3,2), (3,2), (4,4), (4,4), (4,4), (4,4)
- 1,10,39,80,95,66,25,4; n=23; (3,2), (3,2), (3,2), (3,2), (3,2), (3,2), (5,8)
- 1,10,42,96,129,102,44,8; n=24; (3,2), (3,2), (3,2), (3,2), (4,4), (4,4), (4,4)
- 1,10,43,104,155,146,85,28,4; n=26; (3,2), (3,2), (3,2), (3,2), (3,2), (3,2), (4,4), (4,4)
- 1,10,44,112,182,196,140,64,17,2; n=28; (3,2), (3,2), (3,2), (3,2), (3,2), (3,2), (3,2), (3,2), (4,4)
- 1,10,45,120,210,252,210,120,45,10,1; n=30; (3,2), (3,2), (3,2), (3,2), (3,2), (3,2), (3,2), (3,2), (3,2), (3,2)

## Reproduction pseudocode

For each n in 3..7, loop b from 0 to 2^binom(n,2)−1. Decode the mask convention above. Skip unless every vertex reaches 0 and 0 reaches every vertex. For each odd cardinality subset S of size >=3, root at min(S), recursively extend a directed simple path visiting exactly S; count one if the terminal vertex points back to root. Accumulate alpha1; stop if >10. For every unordered pair S,T disjoint, add count(S)*count(T) to alpha2. For products, recurse over nondecreasing bank row indices with residual a starting at 10, multiplying 1+a z+b z² and subtracting a. On residual zero record the polynomial and minimum total n. This is exact integer enumeration; no floating-point optimization.

Peer links: Littlewood's one-reversal shadow https://github.com/eliottcassidy2000/each-problem/commit/4170ca1633e239bf95ff53ec218bf80e6a3213f1 forgets component span, while the SCC polynomial compiler retains it. Hadamard's many-backward-arcs fan shows even strong H fibers can be exponentially large. Archive lenses: https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05 (hidden cycles); https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64 (independence basis); https://github.com/eliottcassidy2000/math/commit/5e4f7438a1ddfe6d4e9414deccae9aa399ee2ad6 (divisor shells). Here the exact SCC-factor bank is decisive, not the unlabelled shadow nor a formal polynomial with arbitrary coefficients. Chan–Pak remains open.
