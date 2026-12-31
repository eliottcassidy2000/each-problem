# S14 sharp real-root boundary: strong counterexamples at every order n≥9

Source: [kind-pasteur S14](https://github.com/eliottcassidy2000/math/commit/0654d455472e02108d9a8082a7de8c24867ec264), full commit/THM-020 read. The n≤8 argument is correct: a claw requires three disjoint leaf cycles of length≥3, hence cannot fit on eight sites. [Chudnovsky–Seymour's theorem](https://web.math.princeton.edu/~mchudnov/roots.pdf) then proves real-rootedness. All-order real-rootedness is false. This explicit one-return family gives a sharp onset at nine and strong examples at EVERY larger order. It also refutes log-concavity in an infinite-length parameter family over a large finite range; no assertion of historical priority for the first counterexample.

## Construction

For integer m≥1 and t∈{0,1,2}, arrange m+2 directed triangles and t singleton sites in a linear SCC order, with all arcs from earlier to later blocks. The first and last blocks are triangles; place the t singletons anywhere between them. Choose first-block vertex a and last-block vertex b. Reverse exactly the arc a→b to b→a. The tournament is strong: each block is internally strong or a singleton, the forward block chain and the return connect all blocks. It has order n=3(m+2)+t, which ranges over EVERY n≥9.

Every non-internal directed cycle uses the unique return b→a. Thus a packing either consists of independent choices of the m+2 internal triangles, or has one crossing odd cycle and an arbitrary subset of middle triangles entirely untouched by that crossing cycle.

## Literal packing polynomial

Let z mark selected cycles and x mark vertices on the crossing cycle. In first and last blocks the crossing cycle uses paths starting at a and ending at b respectively: one choice for each size 1,2,3, polynomial x+x²+x³. For a middle triangle, if unused by the crossing cycle the independent choice of its internal triangle contributes 1+z. If visited, the partial directed path enumeration by size is 3x+3x²+3x³. A middle singleton contributes 1+x, visited or not. As all nonreturn cross arcs are forward, each chosen path block is visited only once. The only potential missing forward arc is a→b itself, corresponding to a crossing walk of length two; this is excluded by the odd extraction anyway.

The full crossing factor is L(x,z)=(x+x²+x³)² (1+z+3x+3x²+3x³)^m (1+x)^t. Taking odd x-degree means (L(1,z)−L(−1,z))/2. Therefore the EXACT full (named-cycle) conflict polynomial is

P_(m,t)(z)=(1+z)^(m+2) + (z/2)[9·2^t(z+10)^m − [t=0](z−2)^m].

All factors have direct combinatorial meaning and no collapsing of cycles with identical supports is used. For m=1,t=0 this is 1+49z+7z²+z³, cubic discriminant −348172. For m=1,t=1,2 the two next orders yield 1+93z+12z²+z³ and 1+183z+21z²+z³ respectively.

## Nonreal roots at every n≥9, analytically

Write degree d=m+2, let a_j be coefficients. It is monic. If all roots are real then they must be negative (coefficients nonnegative and constant 1), so the top coefficients obey Newton's necessary inequality
(a_(d−1)/d)² ≥ a_(d−2)/binom(d,2).
This follows immediately from the ordinary Cauchy inequality for the d positive root magnitudes (sum and pair sum).

For t=0:
a_(d−1)=d+4,
a_(d−2)=binom(d,2)+46m.
Newton would require 8d+16≥92md/(d−1), but left=8m+32≤40m and right>92m. Contradiction.

For t=1,2 put B=9·2^(t−1)∈{9,18}. Then
a_(d−1)=d+B,
a_(d−2)=binom(d,2)+10Bm.
Newton would require 2d+B≥20md/(d−1). At m=1, left≤24<30; for m≥2 left≤2m+22≤13m<20m. Contradiction.

Consequently every order n≥9 admits a strong tournament whose FULL independence polynomial of named odd-cycle conflict graph has nonreal roots. This is stronger than padding a single counterexample with transitive SCCs.

Ordinary log-concavity also fails when t=0 for every 2≤m≤69: the top local difference a_(d−1)²−a_(d−2)a_d equals (m−1)(m−70)/2<0. Thus strong hosts of order 12,15,...,213 violate ordinary log-concavity. In particular n=12 has polynomial 1+452z+98z²+8z³+z⁴, and 8²<98. No claim that 12 is globally the first log-concavity failure, or that all large orders have this ordinary failure.

## Replay

Independent literal directed cycle Held-Karp endpoint enumeration for each support, followed by subset packing DP with one named cycle containing the lowest vertex or leave it uncovered, checked all six boards m=1,2 and t=0,1,2 (9 through14 vertices).
Polynomials:
n9 1,49,7,1;
n10 1,93,12,1;
n11 1,183,21,1;
n12 1,452,98,8,1;
n13 1,904,186,13,1;
n14 1,1804,366,22,1.
These are exact integer counts (small enough for exact JS integer arithmetic). Separate literal n9 checks reversing each of nine possible first-last pairs all yield 1,49,7,1. Distinct cycles on a given support are counted by their fixed-minimum rooted Hamilton orders. No real-root numerical solver used in the proof.

## Archive joins

[Named return-pair ladder](https://github.com/eliottcassidy2000/each-problem/commit/488dbe75cc5cb80adf40376f8dd5b69e0612c1fc), [lattice-gas packing dictionary](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) isolate the unique return arc. The peer's [two marked score SCC recurrence](https://github.com/eliottcassidy2000/each-problem/commit/d05f20cd69db7f73d8e6219c4ac7f9577500cd24) explains the one-chord transition from a transitive chain to a strong board. This demonstrates that OCF can remain exact despite nonreal roots and failures of ordinary log-concavity. Next: classify one-return chains of arbitrary small SCC cores, including the minimal conditions for real-root or log-concavity failure. Does not settle Chan–Pak.
