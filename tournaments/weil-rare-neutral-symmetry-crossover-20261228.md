# Rare neutral comparisons: exact transposition/three-cycle crossover

**Proved** probabilistic extension of [S98's palette/core pole classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session98_tournament_growth_20261029/limits/PALETTE_POLE_CLASSIFICATION.md). The earlier statement is for fixed finite palettes; here each unordered pair independently receives one neutral color with probability p_n and either orientation with probability (1-p_n)/2. The source is uniform in labels, not classes. We make no identification with a physical tournament process or Collatz conjecture.

Assume p_n=(c+o(1)) n 2^-n for a fixed c>=0. Let A be the color-preserving vertex automorphism group. Then

    E|A|−1 = (2c+16/3+o(1)) n³ 4^-n,
    P(|A|>1) = (2c+8/3+o(1)) n³ 4^-n.

Conditioned on nontrivial symmetry, the proportion with automorphism group exactly C2 tends to 3c/(3c+4), and with group exactly C3 tends to 4/(3c+4); all other groups have vanishing conditional proportion. In the C2 case the transposed pair is neutral and, with conditional probability tending to one, is the only neutral pair in the entire structure. In the C3 case there is no neutral pair with probability tending to one. Thus an exponentially rare neutral comparison changes the leading symmetry atom.

## 1. Fixed probability of the two atoms

For an unordered-pair orbit of length l with nonreversing endpoint return, the probability of satisfying its color equations is

    R_l=2[(1-p_n)/2]^l+p_n^l.

For a reversing return all l entries must be neutral, so the factor is p_n^l. Distinct pair orbits involve disjoint random slots. This is the actual probability analogue of the inherited fixed-color formula.

A transposition fixes its own neutral pair and requires the two contacts to each other vertex to agree with the correct orientation. Hence

    P(fix transposition)=p_n R_2^(n−2).

A three-cycle has one orbit of three internal pairs and one orbit of three pairs to each outside vertex, all nonreversing. Its fixed probability is R_3^(n−2). The two inverse permutations generate the same subgroup and have the same fixed event.

As n p_n→0, R_2^(n−2)=(1+o(1))2^(−n+2), R_3^(n−2)=(1+o(1))4^(−n+2), because R_2=1/2+O(p_n), R_3=1/4+O(p_n). There are binom(n,2) transpositions and binom(n,3) three-cycle subgroups. Their expected fixed-event counts are respectively (2c+o(1))n³4^-n and (8/3+o(1))n³4^-n. Counting elements rather than subgroups doubles the second atom.

## 2. All other support types are exponentially smaller

Eventually p_n<=1/3 and the largest color atom is <=1/2. Thus every pair orbit of length l contributes probability at most 2^(-(l-1)), and a reversing orbit additionally contributes a factor at most p_n relative to this bound (since p_n<=1/2). Write m for moved vertices and h for cycles on them (no fixed vertices among those m). The pair orbit loss on contacts to untouched vertices is (m-h)(n-m). Among internal moved pairs, at most m/2 are fixed unordered pairs (antipodes of two-cycles); all others have orbit size >=2. Therefore internal loss is >=m(m-2)/4. We may ignore internal loss when bounding small-support sectors.

For m=4 the only types are 2+2 and 4. The first has two reversing antipodal orbits and loss at least 2(n−4); the second has one reversing antipodal orbit and loss at least 3(n−4). Their total fixed mass is O(n^4[p_n²2^(-2(n−4))+p_n2^(-3(n−4))]), exponentially below n³4^-n. For m=5 there are at most two moved cycles, so the loss is >=3(n−5). For 6<=m<=n/4, loss >=3mn/8, and at most n^m permutations move m vertices, giving a geometric total dominated by (n 2^(-3n/8))^6. For m>n/4 the internal loss is Omega(n²), even after summing over at most n! permutations. Thus the total expected count of all other permutations is

    O(n^6 2^(-9n/4)+n^5 2^(-3n)+n^6 2^(-4n)) + 2^(-Omega(n²)),

which is exponentially smaller than the first two atoms even after multiplication by any fixed polynomial. This proves the expected group-size assertion.

## 3. Distinguish probability from expected nonidentity elements

For two different small symmetry *subgroups* (transposition or three-cycle subgroups), simultaneous occurrence forces either an automorphism moving >=4 vertices or the whole S3 on one triple. Here are the elementary permutation facts:

* Two distinct transpositions on disjoint supports give a double transposition; if they meet, they generate S3.
* A transposition and a three-cycle on disjoint supports produce support five; if they share one vertex their product is a four-cycle; if the transposition is inside the triple they generate S3.
* Distinct three-cycle subgroups on disjoint triples yield support six; if they share one vertex their product is a five-cycle. If they share two vertices, choose the inverse of one generator if necessary: a product is a double transposition. (For named triples {a,b,c} and {a,b,d}, (abc)(abd)=(ac)(bd) under right-to-left convention.)

An S3 acting on one triple forces all three internal pairs to be neutral, since each transposition reverses its pair, and every external triple of contacts agrees. Its probability is p_n³ R_3^(n−3). A union over all triples is negligible even relative to the already exponentially small other-support bound.

There are polynomially many pairs of small subgroups. Each intersection event is included in the union of large-support automorphisms and S3 events just bounded. Thus the sum of pair intersection probabilities is still o(n³4^-n). Bonferroni and the first-moment bounds give the asserted total probability, with almost all contributing events having a unique small subgroup and no other automorphisms. Taking ratios proves the conditional group probabilities.

## 4. Neutral count within the atom

Conditioned on a specific transposition, its swapped pair is necessarily neutral. Other unordered pairs entirely outside the support retain the original independent color law; expected number neutral there is <=n²p_n. The paired contacts to untouched vertices are neutral with conditional probability p_n²/R_2, with O(n) such pairs. Both expectations tend to zero. Conditioned on a specific three-cycle, the untouched pairs similarly contribute O(n²p_n); the forced triple orbits contribute O(n p_n³/R_3) expected neutral slots, also tending to zero. By Markov and the atom estimates, requiring exactly these neutral counts changes neither leading event mass. This includes c=0, where the C2 sector may itself be absent.

This proves the crossover for the specified vanishing neutral probability. It complements the fixed-palette analytic pole law (all neutral probabilities fixed and positive) without claiming an arbitrary interpolation or a typical unlabelled-class result. AI-assisted mathematical research.
