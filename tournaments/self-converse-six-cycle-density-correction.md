# Archive transfer 1246: six-cycle correction to self-converse density

Source: [Opus March 23 S199](https://github.com/eliottcassidy2000/math/commit/869e09776e381f9b20e9105558a556dd0e158a46), Bott-periodic backbone hypothesis. It computes SC through order 20 and notices the growing GS/SC ratio despite disconnection. The fixed-point count has a precise first correction, but it does not determine adjacency. The literal fixed reversing-involution count is also twice the archived even-order GS proxy.

Write n=2m+δ, δ=0 or 1, S_n for the number of self-converse tournament classes. Then as m tends to infinity, uniformly in δ,

    S_n = 2^(m²+δm-m)/m! *
          [1+(4/3)(m)_3 2^(-4m+6-2δ) + O(m^6 2^(-8m))].

Here (m)_3=m(m-1)(m-2). The first correction comes exclusively from replacing three transpositions in the reversing permutation by a single 6-cycle. This is an elementary refinement of the twisted Burnside formula, not a new enumeration sequence.

## Proof

An unordered pair orbit under a reversing permutation must have even length if its endpoints return individually, odd length if swapped. Hence the only admissible permutation types have δ singleton vertices and even cycles of length 2a_i with a_i odd, sum a_i=m. Every such type is admissible. Its number of edge orbits, each with two choices, is

    E=m+δk+2 sum_(i<j) gcd(a_i,a_j),

where k is the number of even cycles. The number of fixed labelled orientations is 2^E. Twisted Burnside gives S_n as the sum of 2^E/z over these types, where z=product_i(2a_i) product_l multiplicity(l)!. Indeed every named representative of a self-converse class has |Aut(T)| reversing maps, giving total n! receipts per class.

All a_i=1 gives E0=m²+δm and z0=2^m m!. Replacing three ones by a 3 gives z0/z=(4/3)(m)_3 and the loss E0−E=4m−6+2δ. For a general partition let d=m−k, necessarily even, and let s be the sum of the non-single nontrivial parts a_i>=3, whose count is s−d. Then s<=3d/2. Since gcd(a_i,a_j)<=(a_i+a_j)/2, loss E0−E>=md. Also the cross-part loss against the unchanged m−s unit parts is 2d(m−s); the intrinsic nontrivial-part loss is nonnegative, so E0−E>=2d(m−s).

For d=4, the two types are a=5 and a=3,3, which have losses 8m−20+4δ and 8m−24+4δ, respectively. Their factorial ratios are O(m^6). For 6<=d<=m/6 use 2d(m−s)>=3md/2 and z0/z<=(2m)^s. There are at most 2^(floor(3d/2)+1) partitions of those nontrivial sizes altogether, so their total is O(m^9 2^(-9m)), by a geometric sum for large m. For d>m/6, the loss is >=m²/6 and the sum of all ratios is bounded by 2^m (2m)^m, giving a negligible contribution. This proves the error bound.

## Correct fixed-reversal ratio

A named involution with m transpositions and δ fixed vertices actually fixes G=2^(m²+δm) labelled tournaments. In the archive, the code uses floor((n−1)/2) antipodal edge slots, which misses one slot at even order. There are m fixed unordered antipodal edges, each reversible, and all other pair orbits have two elements. Thus at n=8 the fixed-involution count is 65536, not 32768 (if a differently defined GS chart is intended it needs an explicit restriction). In both parities the corrected fixed-involution ratio satisfies

    G/S_n = 2^m m! [1-(4/3)(m)_3 2^(-4m+6-2δ)+O(m^6 2^(-8m))].

The only parity dependence after normalization is the factor 1/4 on the leading correction at δ=1. This is compatible with growing concentration, but neither implies nor refutes period-eight component behavior. In fact even the [connected isometric score quotient](https://github.com/eliottcassidy2000/each-problem/commit/27969ddeac645f12cae3346cd63acce5a014ef4c) cannot read the full backbone connectivity.

## Exact replay

Enumerate odd partitions a of m=1..20 and δ=0,1. Compute sums as integer numerator n! * 2^E / z, independently check the first correction by cross-multiplication and the divisibility of the complete numerator by n!. 740 types over both parities. Reproduces S199 for n=3..20, e.g. S_8=176, S_10=8784, S_16=1787154671104, S_20=341143107490935724032.

## Archive links

- [Orientation-monodromy engine for three digraph palettes](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/hypotheses/HYP-2078-self-converse-oriented-digraph-burnside.md) distinguishes endpoint swapping from orbit length.
- [Converse-weighted score Burnside](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/cauchy-crypto040-self-converse-score-burnside-unique-root.md) gives the exact same admissible types, but preserves their score weights.
- [Runner orbit/fix lens](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/lrc-dual-burnside-orbit-round-fix-self-converse-s565.md) illustrates a proposed transfer of fixed counts to phase geometry; count estimates alone cannot establish the physical boundary classification.

Next: retain edge-flip incidence between actual reversing involutions rather than only the first moment of their fixed sizes.
