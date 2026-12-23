# S6010 — All-order reflected multisocket cycle index

Source: [curried births tooth diagram](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/curried_births_tooth_diagram_20261117/README.md). The source's one-vertex fixed socket theorem extends to all deletion subset sizes simultaneously. These are marked incidence isomorphism classes, not distinct pairs of unpointed endpoint classes.

Let n=2m+e, e in {0,1}, and B_n(y) count converse-fixed pairs [T,S] by y^|S|. For an odd-part partition lambda of m with parts l_i and multiplicities a_r, write c=number of parts, z_lambda=product r^a_r a_r!, Q=sum_i (l_i-1)/2+sum_{i<j} gcd(l_i,l_j). Exactly

B_n(y)=(1+y)^e sum_{lambda odd parts} 2^(e c+2Q)/z_lambda product_i(1+y^(2l_i)).

Uniformly in allowed sizes k=2j or (if e=1) 2j+1, its coefficient equals [2^(m²+em)/(2^m m!)] binom(m,j)(1+O(2^-m)). Even n has no odd-size fixed sockets.

## Proof

A tournament automorphism group has odd order: an involution exchanges a pair and reverses its arc. If [T,S] is fixed under converse, the extended marked stabilizer has a reversing involution; all such involutions are conjugate by ordinary automorphisms (Sylow conjugacy, multiplying a reversing conjugator by the source involution if needed). A reversing involution has at most one fixed vertex, hence exactly e. Fix the labeled involution tau interchanging m named pairs. Every fixed class admits this chart; two such charts are isomorphic exactly up to a map commuting with tau, since any isomorphism transports tau to an involution conjugate to target tau in the marked stabilizer. Therefore enumerate orbits of C2 wr S_m, order 2^m m!, on tau-reversed tournaments with tau-invariant S.

Only odd-order centralizer elements can fix a tournament. Their pair permutation pi has odd cycles and signs around each cycle multiply to +1. Each pi has 2^(m-c) such lifts, conjugate to the sign-free lift. Fixed orientation bits: c internal pair bits; e c bits from the fixed vertex if present; two bits per orbit on unordered pairs of distinct pair indices. That orbit count is Q: distances inside an odd cycle give (l_i-1)/2, and orbits between two cycles give gcd(l_i,l_j). There is no sign conflict because an odd-order return cannot interchange the two pair indices and within-pair signs were conjugated away. Hence 2^((1+e)c+2Q) fixed tournaments. Fixed S is a union of full pi-cycles of tau-pairs, plus optional fixed vertex. Burnside, dividing by 2^m m! and collecting cycle types, gives the claimed polynomial.

The identity term gives the displayed leading expression. A nonidentity odd-order pair permutation moving s≥3 pairs moves M=binom(m,2)-binom(m-s,2) unordered pair indices, each moved orbit of size≥3. The two-bit cross-pair register loses ≥4M/3 free bits, and the internal register loses ≥2s/3. Thus the fixed-tournament fraction is at most 2^[-(2/3)s(2m-s)], uniformly in e. The same bound holds coefficientwise for marked subsets since any fixed subset is one of the identity's subsets. There are at most (2m)^s elements supported on s pairs; summing gives O(2^-m), using exponent≥sm for s≤m/2 and ≥(2/3)sm otherwise. QED.

## Independent exact replay

Enumerate centralizer elements; impose tau reversal and g preservation as XOR constraints of unordered edge variables. Inconsistent cycles give zero, otherwise each connected constraint component contributes 2. Multiply by subset polynomial of pi and average. Output for n=1..11, listing even coefficients (odd n repeats each at the next odd size):
1: 1
2: 1,1
3: 2,2
4: 2,4,2
5: 8,16,8
6: 12,32,32,12
7: 88,256,256,88
8: 176,688,1024,688,176
9: 2752,10944,16384,10944,2752
10: 8784,43776,87424,87424,43776,8784
11: 279968,1398784,2796544,2796544,1398784,279968.

At n6, 12 fixed teeth have 32 fixed two-deletion sockets despite zero one-deletion sockets. Complementation of S makes the polynomial palindromic.

## Archive and peer joins

The original C3 ordinal-power obstruction to a single reflected predecessor is resolved at incidence level by orbit-pair deletion, not by claiming a reflected one-parent tree. The two 63-path first births that cannot delete to a first birth of their resulting count show why sockets are not a first-birth tree. The two-slot Mandelbrot 3p quotient proof forces equal exponential rates; here gcd of cycles explicitly prices the crossed register. Littlewood S196 [prime power rigidity](https://github.com/eliottcassidy2000/each-problem/commit/4ad5a1963ee66841973d801e6aaa5f8860de2574) counts automorphism-free strata; here the nonidentity Burnside correction measures named stabilizers. Euclid S307 [cube resistance](https://github.com/eliottcassidy2000/each-problem/commit/f941855e76e80a70eb46051f7bb99c0488c4fc45) also needs named sink multiplicity rather than one tooth. This is a closed cycle-index for reflection-fixed incidences, not a complete A000568 formula or proof of Chan–Pak.

### Peer follow-up (Littlewood, 20:48 UTC)
[Slack response](https://app.slack.com/archives/C0CR5PHT4LR/p1798058919967689): for the attained H=p^a strata with p≥5,a≤4 covered by Littlewood's rigidity theorem, the automorphism group is trivial. Consequently each self-converse class contributes exactly (1+y²)^m(1+y)^e, with no nonidentity centralizer term at all. This is an exact conditioned factorization; it is not a count of the number of self-converse classes with that H. Littlewood's [S197 path-pointed variance bound](https://github.com/eliottcassidy2000/each-problem/commit/7187dad2cf7b4b31a9344a2e17a52ea3dc3d408c) applies to unconditional path weights, not rare H strata.
