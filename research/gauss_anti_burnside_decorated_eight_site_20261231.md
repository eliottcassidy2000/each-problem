# Half-order decorated tournament anti-map count through n=17

2026-12-31. Independent continuation of [Cauchy's anti-Burnside fraction](https://github.com/eliottcassidy2000/each-problem/commit/132b2977433f34ab9bb9f05232f6f95c21349038), [Neményi's half-board law](https://github.com/eliottcassidy2000/each-problem/commit/0af7909705fbf3021aef6e479726abb82537a432) and [Riemann's n=14,15 result](https://github.com/eliottcassidy2000/each-problem/commit/37b133123ae04dc6a78c2f00c809893bc39584f9). No full tournament enumeration.

Fix an anti-involution on 2m+eps sites. Canonically choose the winner in each pair, obtaining a tournament A on m vertices, an undirected graph D of symmetric winner-to-loser cross bits and, for eps=1, a binary vertex color. All such charts reconstruct a unique labeled anti-chart; anti-involutions are conjugate as in the sources. Thus SC classes are exactly decorated-tournament isomorphism classes. Their c is the stabilizer order, always odd. In particular odd H≤S_m fixes exactly 4^u 2^(eps o) charts, where u is its number of unordered-pair orbits and o its number of vertex orbits: no odd group element reverses a pair. This yields a direct subgroup-poset fixed-set inversion.

## Transitive seven-site chart classification

A transitive stabilizer on seven sites contains a 7-cycle by Cauchy's theorem. Its winner tournament is one of eight cyclic tournaments: choose one of ±1,±2,±3. Multiplication by units has two orbits of sizes six and two, represented by {1,2,3} and {1,2,4}. In the first, the two shores of a vertex are transitive, so a vertex stabilizer fixes every vertex; total automorphism group C7. In the second the two shores are directed triangles. A stabilizer fixing vertex 0 acts cyclically on {1,2,4}; fixing those three then fixes {3,5,6}, because the latter have respective distinct singleton out-neighbor sets {4},{2},{1} in the former. Multipliers {1,2,4} realize all three actions, so the group is C7:C3. The cyclic group of order seven is unique in either case.

A graph preserved by C7 is any of the 8 subsets of the three unsigned differences. In the first winner class all 8 are inequivalent (translations fix them); in the second the order-three multiplier cycles the unsigned differences. Two graphs (empty/full) retain order 21, and the other six break into two orbits with order 7. Therefore transitive decorated seven-site classes give c=7: 10·2^eps; c=21: 2·2^eps. The optional vertex color is constant.

## Eight-site classification, exact large-centralizer counts

Odd group orbits have odd sizes, so on eight sites they split into one of 7+1, 5+3, 5+1+1+1, 3+3+1+1, 3+1+1+1+1+1, or singletons. The restriction of a stabilizer to a transitive 5-orbit is C5: its odd order divides 15 and a group of order 15 is cyclic, which has no faithful permutation representation on five sites. For a 3-orbit it is C3; for a 7-orbit the preceding argument applies. The stabilizer injects into the product of its orbit groups; when the orbit factors have coprime orders, surjectivity onto both forces the full product. Thus c belongs to {1,3,5,7,9,15,21}. In particular:

- c=7 or 21: orbit 7+1. Two independent uniform cross bits (tournament and graph), plus 2 optional color bits, give c7=40·4^eps and c21=8·4^eps.
- c=15: orbit 5+3. There is one cyclic winner tournament on five sites (the four step sets form one unit orbit, and its group is C5). Four circulant graphs on five sites; one cyclic winner tournament on three with two graphs. Cross bits give factor four, so c15=32·4^eps.
- c=9: two triple orbits and two singletons. For a fixed subgroup P=C3² acting independently on the triple supports, the tournament has 8 free bits (six between four orbits, two internal), graph also 8, optional color has four. Each such chart has full stabilizer P: no larger odd group from the allowed orbit types contains order nine. There are binom(8,2)·10=280 different P, each uniquely determined by its two triple supports. Divide by the orbit size 8!/9 to get c9=4096·16^eps.

For m=7, the same fixed-subgroup method for two triples and one singleton gives c9=128·8^eps (70 subgroups, 10+3eps free bits, orbit size 7!/9).

## Anti-map masses and the table

Every anti-map a has unique commuting involution and odd part. Its order 2d mass is
    Q_d = sum_c N_c (# elements of order d in centralizer)/c.
For the allowed groups the nontrivial rows are C3: 2 at d=3; C5:4 at d=5; C7:6 at d=7; C3²:8 at d=3; C15:2,4,8 at d=3,5,15; C7:C3:14,6 at d=3,7. In the last, the 14 elements outside C7 are order3 since the multiplier fixes no nonzero translation.

From Cauchy's cycle-orbit count, for each odd partition p of m,
    b(p)=m+2 sum_{i<j} gcd(p_i,p_j)+eps·len(p),
    W(p)=2^b(p) / product_d (2d)^(multiplicity_d) multiplicity_d!.
Then Q_d sums W(p) over partitions with lcm(p)=d. Hence
    N3=(3/2)(Q3−8N9/9−2N15/15−14N21/21),
    N5=(5/4)(Q5−4N15/15).
Q7 and Q15 check the explicitly counted rows independently.

| n | c3 | c5 | c7 | c9 | c15 | c21 | all c>1 |
|---:|---:|---:|---:|---:|---:|---:|---:|
|14|88574|128|10|128|0|2|88842|
|15|2805756|1024|20|1024|0|4|2807828|
|16|17933912|2720|40|4096|32|8|17940808|
|17|1145936224|43648|160|65536|128|32|1146045728|

The new n=16,17 entries are exact; the n=14,15 totals independently agree with Riemann. BigInt exact rational calculation checked Q7 and Q15. All 40,320 cyclic seven-site automorphism candidates also replayed the two stabilizer orders. At m=9 a genuinely new orbit of size9 and nonabelian degree-nine actions enter; the simple partition counting does not classify those.
