# Transfer 1228 — twisted Burnside and the first non-involutory correction

Source: [Kind-Pasteur 2026-03-23 S20df](https://github.com/eliottcassidy2000/math/commit/1fcc42881071f4b40b9c1b49142d7931e6956de1). Distinguish physical complement lines, arc flips, and converse-merged classes exactly as in the archived terminology. This proves an all-order counting extension rather than relying on the finite n=3..7 observation.

## All-order classification and exact series

Write n=2m+ε, ε=0 or 1. A self-converse tournament admits an anti-involution: its automorphism group has odd order (an automorphism of order two cannot interchange the endpoints of an arc). In the group of automorphisms and anti-automorphisms, an element of order two exists and lies outside the automorphisms. Such an involution has at most one fixed vertex. Choose one element of each paired orbit pointing toward the fixed vertex, when present; otherwise choose the winner of each paired arc. Order these chosen vertices by a directed Hamilton path (Rédei's insertion argument), append the fixed vertex if present, then append the mates in reverse order. All edges are forward on this path, including the central edge when n is even. Thus the involution becomes the literal reversal in a Hamilton-spine tiling. Conversely every blue line has an anti-involution. Therefore pure-black merged classes are exactly the non-self-converse pairs at every order, with count (T_n-S_n)/2, where T_n is the ordinary number of tournament isomorphism classes and S_n the self-converse count.

Twisted Burnside gives S_n = (1/n!) Σ_g # tournaments fixed by converse followed by g: the trace on functions invariant under the relabeling group is precisely the number of converse-fixed orbits. On each unordered edge orbit, orientations propagate with a sign twist. A fixed point is possible iff returning after the orbit length swaps endpoints precisely when that length is odd. Consequently all cycles of g have lengths 2 mod 4, except at most one fixed point. An odd cycle longer than one has an odd nonswapping edge orbit; an even cycle of length divisible by four has an even swapping antipodal orbit. These are impossible. Conversely all cycles of lengths 2r_i, with r_i odd, pass the condition, including between distinct cycles, and a single fixed point causes no further obstruction.

For every partition r_1+...+r_k=m into positive odd parts, let a_r denote the multiplicity of r. The unordered edge orbit count is
Q=m+2Σ_{i<j} gcd(r_i,r_j)+εk.
The within-cycle contribution is r_i, the inter-cycle contribution gcd(2r_i,2r_j), and each fixed-point-to-cycle bank contributes one orbit. Hence the exact formula is
S_(2m+ε) = Σ_{odd partitions of m} 2^Q / Π_r [(2r)^{a_r} a_r!].
This is a finite partition formula; it does not require enumerating all tournaments.

Exact integer evaluation (multiply each summand by n! before adding): 
3 2
4 2
5 8
6 12
7 88
8 176
9 2752
10 8784
11 279968
12 1492288
13 95458560
14 872687552
15 111698291584
16 1787154671104
17 457509297625088
18 13013584213369088
19 6662951988432581120
20 341143107490935724032
21 349330527429800077778944
22 32519496073514216703585280
The merged pure-black counts 0,1,2,22,184 at orders 3..7 follow from ordinary tournament counts 2,4,12,56,456.

## First correction to the anti-involution approximation

For m→∞ uniformly in ε,
S_(2m+ε) = 2^(m²+εm)/(2^m m!) · [1+(4/3)m(m−1)(m−2)·2^(−4m+6−2ε)+O(m^6 2^(−8m))].
The leading partition consists entirely of ones. The unique next partition has one part 3 and m−3 ones. Its orbit deficit is 4m−6+2ε and the centralizer ratio is (4/3)(m)_3.

For completeness the remaining error is exponentially controlled, not merely a formal expansion. Let d=m−k be the defect, necessarily even. Let s be the total mass in parts >1. Then s≤3d/2. The centralizer ratio is at most (2m)^s, by dropping the nontrivial part factors in the denominator and bounding m!/(m−s)! ≤ m^s. There are at most 2^d partitions for each defect (partition d/2 into the values (r−1)/2). The deficit from the interactions of singleton parts with nontrivial parts alone is at least 2d(m−s), since each singleton/nontrivial pair loses 2(r−1). For d=4,6,8 this yields bounds O(m^(3d/2) 2^(−2dm)), with constants depending only on those three fixed d. The d=4 term supplies the stated error; the others are smaller. For all d≥10, use gcd(r_i,r_j)≤(r_i+r_j)/2 to get Q≤km+εk, hence deficit ≥d(m+ε). Summing the ratios over all d≥10 is bounded by the geometric tail in 2(2m)^(3/2)2^(−m), which is o(m^6 2^(−8m)). No asymptotic interchange of an uncontrolled partition sum is needed.

## Three distinct blue fractions

The physical fixed-spine tilings have M_free=(n−1)(n−2)/2 free bits. Reversal-fixed tilings have g=m(m−1) bits for even order and m² for odd order. Consequently their blue-line fractions are 2^(−(m−1)^2) and 2^(−m(m−1)), respectively, since complement pairs preserve the color. This corrects the archived blanket 2^(−(n−2)) extrapolation. In contrast the class-level fraction of converse-merged nodes that are *not* pure black is 2S_n/(T_n+S_n).

Ordinary Burnside gives T_n ∼ 2^binom(n,2)/n!: a nonidentity permutation admitting a fixed tournament has only odd cycles. If it moves s sites, every unordered edge incident to them has orbit length ≥3. This loses at least s(2n−s−1)/3 ≥ s(n−1)/3 orientation bits. There are at most n^s such permutations. Summing over s≥3 makes their normalized contribution tend to zero. Thus the merged nonblack fraction is asymptotic to
2 n!/(2^m m!) · 2^(−m(m−1)) for ε=0,
2 n!/(2^m m!) · 2^(−m²) for ε=1.
The factorial reflects named relabeling, not an extra physical grid symmetry. The anti-involution approximation misses the first six-cycle term, which is forced by the exact twist parity.

Scope: counting and asymptotic classification, not Hamilton extremality, Fermat completeness, or a universal automorphism-tower result. Compare the [adjacent blue flux law](https://github.com/eliottcassidy2000/each-problem/commit/353a390ac34566ac1e9cbc322f0e4f945a099bf9) and [pure class classification](https://github.com/eliottcassidy2000/each-problem/commit/47c43396d5b6fd33f24e49cc637ea3311e71b751).
