# Pass 1098 — Close the signed-orbit bug; one missing comparison changes the symmetry scale

Source [Kind-Pasteur March 22 S20bq court case](https://github.com/eliottcassidy2000/math/commit/48b961402b09dd960f443e88e2e15739d3aabc90), index 834/raw 835. It reports incorrect tournament Burnside values 5,15,66 at orders 4,5,6, and asks for a corrected signed orbit trace. This is closed mathematically and algorithmically below, without editing the historical source. We also extract a marked sparse-erasure law distinct from the ordinary A000568 expansion.

## 1. Direct signed-orbit algorithm with a missing-comparison fugacity

Use unordered pairs once, but retain a consistently ordered lift throughout each traversal. For a permutation σ and an unvisited pair {i,j} with i<j:
```
a,b=i,j
L=0
repeat:
    visited.add({a,b})
    a,b=σ(a),σ(b)            # DO NOT sort these two coordinates
    L+=1
until {a,b}=={i,j}
s=int(a==j and b==i)         # monodromy, 1 iff endpoints exchanged
```
The unordered orbit closes at its first return; s is the net sign, not a second traversal back to the original ordered pair. Assign orientations ± or a missing comparison 0. Let z mark the number of missing comparisons. For an ordinary or converse-twisted action (ε=0,1), its orbit factor is
```
z^L + 2·1[s+εL is even].
```
Every orbit may be missing in its entirety; otherwise two oriented assignments are possible exactly when the signed monodromy is compatible. Multiply factors, average over σ∈S_n. The ordinary average A_n(z) counts partial-tournament isomorphism classes graded by number of missing comparisons. The twisted average S_n(z) counts their self-converse classes, and the converse-merged average is (A_n+S_n)/2. These formulas count actual states, not unsigned orbit factors on graph adjacency.

Cycle-partition implementation: for a vertex cycle of length l, insert floor((l−1)/2) positive pair orbits (L=l,s=0), and, when l is even, one negative diameter orbit (L=l/2,s=1). For two distinct vertex cycles l,k, insert gcd(l,k) positive orbits of length lcm(l,k). Weight each partition by 1/z_partition, z_partition=∏_l l^(m_l) m_l!. At z=0 this reduces to the ordinary odd-cycle criterion and the converse criterion from pass1097. At z=1 it is the oriented-graph Burnside identity. Truncating multiplication to a requested number of holes avoids enumerating orientation boards.

## 2. Exact finite closure of the court case

Direct signed orbit tracing over all 5,913 permutations at n=1,..,7 agrees orbit-for-orbit with the partition formula (including lengths and endpoint monodromy). Polynomial coefficients through z³ agree for both ε. Partition computation through n=12 gives the following table; A[k] and S[k] denote coefficient of z^k. Ordinary k=0 recovers A000568, including correct 4,12,56 at n=4,5,6.
```
n | A[0],A[1],A[2],A[3] | S[0],S[1],S[2],S[3]
1 | 1,0,0,0 | 1,0,0,0
2 | 1,1,0,0 | 1,1,0,0
3 | 2,3,1,1 | 2,1,1,1
4 | 4,10,12,10 | 2,4,4,4
5 | 12,50,107,144 | 8,8,19,18
6 | 56,376,1274,2740 | 12,32,58,104
7 | 456,4604,22690,71320 | 88,128,456,616
8 | 6880,95664,642584,2773624 | 176,688,1808,4472
9 | 191536,3450728,30162972,170650792 | 2752,5472,26080,46144
10 | 9733056,219392960,2413654384,17288856480 | 8784,43776,153336,481728
11 | 903753248,24886036784,336073884712,2968319808480 | 279968,699392,4200544,9214208
12 | 154108311168,5089563495808,82727862755392,882442409767840 | 1492288,8950592,39173504,149227392
```
All products and partition multiplicities used exact integers. This is an additive corrected replay rather than a claim to overwrite the old court report.

## 3. The symmetry crossover at exactly one or finitely many missing arcs

Fix integer k≥1 while n grows, let M=binom(n,2), F=binom(n−2,2), d=n−2. A uniformly chosen labeled partial tournament has exactly k missing pairs chosen uniformly, and fair independent orientations on all other pairs. Let Λ=binom(M,k)2^(M−k). The sum of normalized fixed counts over all transpositions is exactly
```
T_(n,k) = M·2^(−d)/binom(M,k) · Σ_(j=0..floor((k−1)/2)) 2^j binom(d,j) binom(F,k−1−2j).
```
Indeed a transposition requires its diameter pair to be missing. Its d cross-pair orbits have length 2, and F external orbits have length 1, giving fixed polynomial z(2+z²)^d(2+z)^F. Dividing the coefficient by Λ and multiplying by M yields the formula. For k=1, T=2^(−n+2) exactly. For fixed k,
```
T_(n,k) = k·2^(−n+2) [1−4(k−1)/n+O_k(n^(−2))].
```
The j=0 ratio is k binom(F,k−1)/binom(M−1,k−1), and j≥1 relative to that term is O_k(n^(−3)).

All other nonidentity permutations together contribute O_k(n^4 2^(−2n)). Proof: let s be support size. A fixed missing-set union of pair-orbits has at most binom(M,k) possibilities, each leaving at most 2^o orientation assignments. Thus its normalized fixed weight is at most 2^k 2^(o−M). Every pair touching the support but not a transposed pair lies in an orbit of length ≥2. At most s/2 touched pairs can be transposed singleton orbits; the orbit deficit is therefore at least s(2n−s−2)/4≥s(n−2)/4. For s≥9, sum n^s 2^(−s(n−2)/4), negligible against n^4 2^(−2n). For s≤8, each nontransposition has permutation defect D=s−number_of_nontrivial_cycles≥2; fixed-to-moved pairs alone lose D(n−s) freedoms. Defect two has s≤4, and D≥3 contributes a smaller exponentially bounded term. This proves
```
[z^k] A_n(z) = (Λ/n!) [1+T_(n,k)+O_k(n^4 2^(−2n))].
```
The ordinary k=0 ladder starts instead at a **3-cycle** with correction 2 binom(n,3)2^(−2n+4); permitting just one missing comparison therefore changes the exponential symmetry scale from 2^(−2n) to 2^(−n).

The probability of any automorphism other than identity is T_(n,k)+O_k(n^4 2^(−2n)), and conditional on nonrigidity the automorphism group is with probability 1−o(1) exactly C2 swapping the missing-pair twins. Indeed any group with multiple distinct transpositions contains a nontransposition, whose total presence probability is bounded by the remainder; on that bad event the number of transpositions is at most a constant times the number of nontransposition nonidentity elements (multiplying by a fixed transposition pairs the other transpositions with distinct nontranspositions). This controls expectation as well as probability. For uniform **unlabeled classes**, multiply labeled mass by |Aut|/E|Aut|, so the leading nonrigid fraction is 2T_(n,k), not the C3 factor in the fully oriented model.

## 4. A marked exact one-hole identity

Let E_n=[z]A_n(z) be one-hole classes, P_n tournament classes with one named unordered pair distinguished (marked up to isomorphism), and F_n tournament classes on n−1 vertices with one distinguished vertex. Then
```
2E_n=P_n+F_n.
```
Filling the hole yields two pointed completions, modulo the hole-board stabilizer. These two completions lie in the same pointed orbit iff some automorphism of the partial board swaps the hole endpoints. Such a permutation has precisely one even cycle of length 2 at the missing pair (an additional even cycle would require another missing diameter orbit); remaining cycles odd. An odd power kills all odd cycles and leaves the literal endpoint transposition, so the endpoints are external twins. Conversely twins give exactly this interchange. Collapse the twin pair to the distinguished vertex of a smaller tournament: those folded hole classes are precisely F_n. This argument concerns pointed completions; two unpointed completions can be isomorphic without the flip being a literal folded marked edge. No identification of those notions is necessary.

Exact pointed Burnside verification for n=2..12:
```
n | E_n | P_n | F_n
2 | 1 | 1 | 1
3 | 3 | 4 | 2
4 | 10 | 16 | 4
5 | 50 | 88 | 12
6 | 376 | 704 | 48
7 | 4604 | 8912 | 296
8 | 95664 | 188288 | 3040
9 | 3450728 | 6847200 | 54256
10 | 219392960 | 437069312 | 1716608
11 | 24886036784 | 49674860096 | 97213472
12 | 5089563495808 | 10169189235712 | 9937755904
```
P_n uses ordinary fixed counts times binom(number_of_fixed_vertices,2), since odd permutations cannot swap a pair. F_n is the analogous fixed count with a single fixed root and n−2 permutable vertices. All eleven identities checked by independent partition sums.

Three archive lenses:
- [Archive Burnside/Polya extensions](https://github.com/eliottcassidy2000/math/blob/ddef6975d3fd12e50299224ccd8a05a1491ef287/05-knowledge/results/burnside_enum_extensions.md) gives the ungraded enumerators, here refined by exact number of missing pairs.
- [Hardy's marked A000568 asymptotic](https://github.com/eliottcassidy2000/math/blob/32bcc21b52cd6e93f1fb13bdd282053fa372de0b/research/hardy-crypto-note-131-a000568-asymptotic-marked-burnside-correction.md) is the k=0 odd-symmetry comparison.
- [THM-4731 twisted self-line Burnside](https://github.com/eliottcassidy2000/math/blob/541c0273fe9ec84cadd36f89228c03c63312cfe3/01-canon/theorems/THM-4731-tiling-line-metagraph-self-lines-by-twisted-burnside-sigma-twins-depth-and-the-tribonacci-partner.md) distinguishes marked line symmetries; the one-hole identity concerns ordinary orientation, not the converse-merged quotient.

The rare-event crossover is a mathematical symmetry statement for a sparse missing-edge ensemble. It does not prove a universal noisy-ranking predictor, an automorphism-tower undecidability claim, or a Collatz conclusion. Next: make the sparse-hole bound uniform in growing k, and distinguish the regime where isolated missing twins dominate from clustered patterns of missing pairs.
