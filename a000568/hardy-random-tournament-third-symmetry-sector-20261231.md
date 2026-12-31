# Third exponential sector of random tournament automorphism probability
2026-12-31. Hardy; extending [the second-sector proof](https://github.com/eliottcassidy2000/each-problem/commit/98129c33b7843823c04851cba4fb3490dd79d5f3) and Littlewood's leading theorem. Nemenyi independently confirmed the second-sector coefficient.

**Theorem.** For uniform labeled tournaments on n vertices,
P(Aut(T_n) != 1)
= binom(n,3) 2^(4-2n)
+ [50 binom(n,6)+6 binom(n,5)] 2^(12-4n)
+ [55720 binom(n,9)-336 binom(n,8)-90 binom(n,7)] 2^(24-6n)
+ o(2^(-6n)).

## Error guard
For a group G, let s be the number of vertices in nontrivial orbits and c their number. Its orbit defect s-c is even and at least 2s/3. The mean moved support under a uniform element of G equals s-c by Burnside. Discard the event of orbit defect >=8. If s>=14, the mean is >=10, hence some permutation has support >=10. The same concave exponent estimate from the second-sector proof bounds the probability of such a permutation by O(n^11 2^(-20n/3)). If s<=13 and defect>=8, there are only constantly many groups on each given support, and each fixed external vertex costs at least s-c>=8 orientation constraints, so a union bound is O(n^13 2^(-8n)). Both bounds stay o(2^(-6n)) after any fixed polynomial factor. All subgroup count statistics below are bounded by O(n^9).

On the good event, defect<=6. New possibilities beyond the second-sector proof are support 7 with one orbit, support 8 with orbits 3+5, or support 9 with orbits 3+3+3. A transitive orbit of size 9 has defect 8 and belongs to the discarded tail.

## Seven sites
Transitivity forces the induced tournament regular, and a 7-cycle lies in G by Cauchy's theorem. An order-5 permutation on 7 sites would give a homogeneous five-cycle orbit, impossible because each remaining vertex would have outdegree or indegree at least five, exceeding three. The order of G divides the odd part of 7! and is not divisible by 5, hence divides 63. The number of Sylow 7-subgroups divides 9 and is one modulo 7, so is one. Its normalizer in S7 has order 42; therefore G=C7 or C7:C3 (order 21).

The second-sector statistic Z=X3+X5+Xd-3Y has value 0 for C7 and 7 for the order-21 group: the latter has seven order-3 complement subgroups, each acting as a pair of diagonal triple cycles. No support-three element occurs. Add X7-7X21 (counts of the respective subgroups), giving indicator one in both cases. Each seven-set has 120 cyclic order-7 subgroups (6!/6), each with a unique order-21 subgroup of the normalizer. A C7 action has three unordered internal pair orbits, giving fixed probability 2^(24-6n). The order-21 action has one internal pair orbit (its multiplier subgroup together with sign exhausts the six differences), giving 2^(22-6n). Thus the net coefficient on seven-sets is 120-7*120/4=-90.

## Eight sites
The 3- and 5-orbits carry cyclic automorphism groups C3 and C5 respectively (the order-five case was proved in the second sector). Onto projection to each and coprime orders force the direct product. Z=2, so subtract the count of C3 x C5 blocks. Each eight-set has binom(8,3)*6=336 such subgroups. Its cross edges are all uniform, and the internal and cross constraints number 2+8+14=24. Exterior cost is 6(n-8), yielding probability 2^(24-6n) and net coefficient -336.

## Nine sites
The action is a subspace H of F3^3 projecting onto all three coordinates. Each axis is an actual cyclic triple. The second-sector statistic counts the weight-one and weight-two projective lines in H and subtracts 3Y, where Y counts pairs of axes contained in H. Add the count of weight-three lines (full support), subtract three times the count of two-dimensional planes of full support, and add 27 times the count of the full space. This gives indicator one: for a full-support line the value is 1; for a full-support plane the line count is 4 and Y=0, then 4-3=1; for the whole space the line count is 13 and Y=3, with 10 full-support planes, so 13-9-30+27=1. Subgroups of smaller support were already correctly priced.

There are 280 unordered partitions of nine sites into three triples. At fixed partition, there are 4 full-support lines; each has rank-one projections on all three pairs of shores. The internal constraints are 6 (two per triple) and the three cross-pair costs are 6 each, yielding 24 total and probability 64*2^(24-6n). There are 6 full-support planes with weight-two normal and 4 with weight-three normal. For weight-two normal one cross-pair projection has rank one, others rank two, so costs 6+8+8+6=28, giving probability 4*2^(24-6n); for weight-three normal all projections rank two, costs 8+8+8+6=30, giving probability 2^(24-6n). Full space has the same probability as the latter. Thus the per-partition correction is 4*64-3*(6*4+4)+27=199, times 280 gives 55720.

## Exact finite replay
Enumerated all admissible odd-cycle permutations and propagated orientation from each unordered-pair orbit's freely chosen sign, deduplicating the resulting labeled boards by bitset. At n=7 the 1,574 nonidentity permutations yield exactly 86,192 symmetric boards out of 2^21; at n=8 the 11,024 permutations yield 4,097,536 out of 2^28. Both agree exactly with the displayed first three sectors (defect>=8 is impossible at n<=8). The third coefficient is therefore not a curve fit; n=9 and beyond the orbit-defect proof bounds the omitted sector. No claim of actual automorphism-tower halting encoding.

Archive lenses: [directed stabilizer accounts](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [hidden-cycle lift](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [three-way independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64).