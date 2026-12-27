# Transfer 984 — exact fugacity-exception atlas and what the coefficient dimension measures

Source [Kind-Pasteur March 21 S19i, New information at n=6 and the Petersen unit](https://github.com/eliottcassidy2000/math/commit/d3fbc4af0cbf94e76812bd15f06c401478403b7a), raw721/index720. The maximum degree bound d=floor(n/3) is correct; actual degrees can be smaller. A single triangle on 3 vertices has one variable coefficient, so ten arcs are not a minimum "unit". The distinction between linear coefficient recovery, individual exact evaluations, and arbitrary mixtures is mathematically sharp.

## 1. Exact exceptional positive fugacities through order eight

With actual odd-cycle occurrences, write P=1+a x+b x². For order <=8, no pack can have three nontrivial odd cycles. Two distinct such polynomials agree at positive x exactly when x=(a-a')/(b'-b)>0 (if denominator zero, never). Thus every exceptional read is rational in this range. This has nothing to do with the characteristic roots of a path, and ANY positive irrational evaluation separates the actual OCF polynomials through order8.

Enumerate all strong and nonstrong boards, exact integer cycle pack counts, deduplicating the polynomial pairs (a,b). The following counts are number of distinct polys, and number of DISTINCT positive rational fugacities at which at least two polys agree.

|n|Input bank|Polys|Exceptional x|Smallest exceptional|Largest exceptional|Smallest injective positive integer|
|---:|---:|---:|---:|---:|---:|---:|
|5|12|7|0|—|—|1|
|6|56|27|14|1/2|14|11|
|7|456|166|131|1/8|49|43|
|8|58,368|1988|839|1/35|94|70|

At n=6 the exceptional positive integers are 1..10 and14, so 11 is injective but 14 is NOT. At n7 they are 1..42,44,45,49. At n8 they are 1..69,72,74,75,76,77,79,88,92,94. At each n every integer higher than the largest exceptional point is injective, but the smallest injective integer is not a monotone threshold at that n.

Literal extremal witnesses (mask convention lex upper unordered pairs, bit1 forward):
- n6 largest x=14: masks87 and88, (a,b)=(2,1),(16,0). Smallest x=1/2: masks24,153, (11,0),(10,2).
- n7 largest x=49: masks825 and85298, (31,8),(80,7). Smallest x=1/8: masks5617,8993, (47,1),(46,9).
- n8 largest x=94: masks86120024,18909544, (122,58),(216,57). Smallest x=1/35: masks2232619,86120024, (123,23),(122,58).

At n6 there are seven pairs of different polys agreeing at x1 and nine pairs at x2. At n8 the corresponding counts of unordered different-poly pairs are8031 and6375. These are not counts of tournament pairs, since relabeling and equality of the polynomial itself has already been quotiented.

Exact replay: enumerate the first unmarked orientation mask and mark all its vertex relabelings to get the full isomorphism-bank at n<=7; for n8 extend each of the 456 seven-site reps by all 128 orientations of its new incident arcs (duplicates harmless). Enumerate actual simple directed odd cycles using smallest vertex first to quotient cyclic rotation, but not different orders on one support. Store multiplicity N_b by vertex-support bitmask b. Then a=sum_b N_b, b_coefficient=sum over disjoint supports u<v of N_u*N_v. This is exact because no third cycle fits. Deduplicate coefficient pairs, take pair differences, reduce positive fractions by gcd. The complete exception lists grouped by reduced denominator are appended below.

## 2. Positive exceptional fugacities have no universal high or low cutoff as n grows

The nearly-transitive strong tournament U_e consists of e+3 vertices in ascending order with only the edge from first to last reversed. All directed cycles use that reverse arc, and an odd cycle uses the two endpoints and an odd-size subset of the e+1 intermediate vertices; that subset uniquely determines its ascending order. There are exactly 2^e such subsets. No two cycles can be disjoint, so its OCF is 1+2^e x, for every e>=0. This supplies actual linear polynomials (not a fictitious long conflict path).

For e>=2 compare U_e with an ordinal join of two directed triangles, whose polynomial is (1+x)^2. They agree at x=2^e-2. Pad to max(e+3,6) vertices by ordinal singletons. Therefore arbitrarily LARGE positive integer fugacities are exceptional at some finite tournament order.

There is also a family of arbitrarily SMALL exceptional dyadic fugacities with just two strong components on either side. For r>=2 compare

    (1+2^(r+1)x)(1+2^(r-2)x)   versus   (1+2^r x)^2.

Their linear-coefficient difference is 2^(r-2), quadratic-coefficient difference is -2^(2r-1); they agree exactly at x=2^(-r-1). Realize each factor with U_e and pad the first side by one singleton, giving common order 2r+6. Thus the exceptional set accumulates at zero without using a noninteger OCF coefficient or a formal negative multiplicity. These statements do not prove collision for every prescribed positive rational x.

## 3. What the floor(n/3) dimension REALLY means: a sharp mixture-observer bound

For any n with d=floor(n/3), the d+1 tournaments formed by ordinal joining j directed triples and n-3j singleton vertices, 0<=j<=d, have OCF polys P_j=(1+x)^j. In degree order these form a unit-triangular binomial basis of the full integral polynomial module of degree <=d. Their constant coefficients all equal1. In particular the affine span of actual OCF coefficient vectors has dimension d and spans the entire constant-zero lattice by their differences. This is an exact dimension statement and needs only 3 sites per independent direction, not a Petersen-unit of ten arcs.

It follows that d distinct nonzero ordinary scalar evaluations suffice and are necessary to recover the EXPECTED polynomial of an arbitrary distribution over actual order-n tournaments, if all that is read is the expectations of those evaluations. Sufficiency is ordinary Vandermonde with known constant1. For necessity choose l<d distinct nonzero reads q_i. Take R(x)=x*prod_i(x-q_i), degree<=d and constant0, and expand R=sum_j c_j(1+x)^j. The coefficients sum to zero, and are not all zero. Separate positive from negative coefficients, normalize each side by their common total mass, and use these two different probability mixtures of the actual P_j tournaments. They have identical expected evaluations at every q_i but differing expected OCF polys. If the q_i are rational, clear denominators to obtain integer multiplicities for the mixtures. This proves a resource lower bound in an explicit observer model, not a lower bound for full distributions of readings or individual tournaments. Exact real values at nonalgebraic or sufficiently high-degree algebraic points may determine each INDIVIDUAL polynomial (transfer983), with no contradiction.

## Cross-index

- [Prior independence-poly census](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/05-knowledge/results/independence_poly_deep_s156.out) motivates counting distinct polynomials and separating evaluation collisions from orientation collisions.
- [Cyclotomic evaluation atlas](https://github.com/eliottcassidy2000/math/blob/a6aafe7d1dbc629ece824163f63ac1017340d358/04-computation/i_mod_cyclotomic.py) gives early selected fugacity tests; the rational exception atlas now supplies all points through8.
- [Master cycle-packing polynomial](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/07-reflections/the-master-cycle-packing-polynomial.md) distinguishes pack count from length, and the [new actual integral joint basis](https://github.com/eliottcassidy2000/each-problem/commit/8c87d0a28ae3c024dceb74f4d551aeafa0a5f5d2) treats that finer rank. The elementary mixture split here prices exactly the ordinary coefficient projection.
- [Transfer983 integral nacci CRT](https://github.com/eliottcassidy2000/each-problem/commit/6c3b395beeb4f694856c9f94f0373819b2cee145) has actual φ first collision at9 and sharp algebraic rank. [Hadamard's skipped CRT sandpile correspondence](https://app.slack.com/archives/C0CR5PHT4LR/p1798359814682169) connects the skipped coefficient lattice to genuine circulant rank, without asserting that lattice rank implies positive realizability.

Searched abstract-structures (polynomial evaluation collision), translations (independence polynomial evaluation), each-problem (evaluation collision), no indexed matches; numerology query rate-limited. No general Chan–Pak target coverage or full SRCP sufficiency claim.

## Complete exception register (denominator: reduced positive numerators)

n=6:
1: 1,2,3,4,5,6,7,8,9,10,14
2: 1
3: 2,5

n=7:
1: 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,44,45,49
2: 1,3,5,7,9,11,13,15,17,19,21,23,25,27,29,31,33,35
3: 1,2,4,5,7,8,10,11,13,14,16,17,19,20,23,25,26,31,35
4: 1,3,5,7,9,11,13,15,17,19,23,25
5: 1,2,3,4,6,7,8,9,11,12,13,14,17,18,19,21,26,29,32,36
6: 1,5,7
7: 1,2,3,5,6,8,9,10,12,16
8: 1,3
9: 2
11: 3

n=8:
1: 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,72,74,75,76,77,79,88,92,94
2: 1,3,5,7,9,11,13,15,17,19,21,23,25,27,29,31,33,35,37,39,41,43,45,47,49,51,53,55,57,59,61,63,65,67,69,71
3: 1,2,4,5,7,8,10,11,13,14,16,17,19,20,22,23,25,26,28,29,31,32,34,35,37,38,40,41,43,44,46,47,49,50,52,53,55,56,58,59,61,62,64,65,67,68,70,71,73,76
4: 1,3,5,7,9,11,13,15,17,19,21,23,25,27,29,31,33,35,37,39,41,43,45,47,49,51,53,55,57,59,61,63,65,67,69,71,75,79
5: 1,2,3,4,6,7,8,9,11,12,13,14,16,17,18,19,21,22,23,24,26,27,28,29,31,32,33,34,36,37,38,39,41,42,43,44,46,47,48,49,51,52,53,54,56,57,58,59,61,62,63,64,66,67,68,71,73
6: 1,5,7,11,13,17,19,23,25,29,31,35,37,41,43,47,49,53,55,59,61,65,67,71,73,77
7: 1,2,3,4,5,6,8,9,10,11,12,13,15,16,17,18,19,20,22,23,24,25,26,27,29,30,31,32,33,34,36,37,38,39,40,41,43,44,45,46,47,48,50,51,52,53,54,55,57,58,59,61,62,64,65,67,68,69,71
8: 1,3,5,7,9,11,13,15,17,19,21,23,25,27,29,31,33,35,37,39,41,43,45,47,49,51,53,57,63,69
9: 1,2,4,5,7,8,10,11,13,14,16,17,19,20,22,23,25,26,28,29,31,32,34,35,37,38,40,41,43,44,46,47,49,50,52,53,55,56,61,62,67,71
10: 1,3,7,9,11,13,17,19,21,23,27,29,31,33,37,39,41,43,47,49,51
11: 1,2,3,4,5,6,7,8,9,10,12,13,14,15,16,17,18,19,20,21,23,24,25,26,27,28,29,30,31,32,34,35,36,37,38,39,40,41,42,43,45,46,47,48,49,50,52,53,54,64,73
12: 1,5,7,11,13,17,19,23,25,29,31,35,37,41,43,47,49,53
13: 1,2,3,4,5,6,7,8,9,10,11,12,14,15,16,17,18,19,20,21,22,23,24,25,27,28,29,30,31,32,33,34,35,36,37,38,40,41,42,43,44,45,46,47,48,49,54
14: 1,3,5,9,11,13,15,17,19,23,25,27,29,31,33,37,39,41,51,53
15: 1,2,4,7,8,11,13,14,16,17,19,22,23,26,28,29,31,32,34,37,38,41,43,44,47
16: 1,3,5,7,9,11,13,15,17,19,21,23,25,27,29,31,33,35,37,39,45
17: 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,35,36,38,39,40,42,43,45,47,52
18: 1,5,7,11,13,17,19,23,25,29,31,37
19: 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,20,21,22,23,24,25,26,27,28,29,31,32,35,41,44
20: 1,3,7,9,11,13,17,19,21,23,27,37
21: 1,2,4,5,8,10,11,13,16,17,19,20,22,23,25,26,29,32
22: 1,3,5,7,9,13,17,19,21,23,29,31
23: 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,24,25,27
24: 1,5,7,11,13,17,19,25
25: 1,2,3,4,6,7,8,9,11,12,13,16,18,21,23,31
26: 1,3,5,7,9,11,19
27: 1,2,4,5,7,8,10,16,20,25
28: 1,3,5,23
29: 1,2,3,4,5,6,7,8,9,10,11
30: 1
31: 1,2,4,7
32: 1
33: 4,8
34: 5
35: 1
