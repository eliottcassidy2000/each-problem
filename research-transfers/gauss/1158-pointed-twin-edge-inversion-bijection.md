# Transfer 1158 — directed-transition overhead and the pointed-twin edge bijection
Source: https://github.com/eliottcassidy2000/math/commit/1c30146188ba6968ab7438022fb8cf2bd9fa2975 (S20bz).
The sequence T_n=4,16,88,704,8912 counts *directed transition orbits*, i.e. labeled pairs (T,e) modulo vertex relabeling, where e is any unordered pair to reverse. It is not twice the unoriented edge-orbit count because there can be edge inversions.

## Exact three-way relation
Let U_n be unoriented physical cube-edge orbits, I_n those inverted by some stabilizer. Then T_n=2U_n−I_n, because an orbit has one directed orbit if inverted and two otherwise. In fact I_n is exactly the number of pointed unlabeled tournaments on n−1 vertices.
Proof: if g stabilizes an edge and exchanges its endpoints T and T^e, g fixes e as a pair and reverses its orientation. The face Burnside analysis in transfer1153 forces its cycle type to be one transposition and otherwise odd cycles (the antipodal orbit of length one is the only bad orbit). Raise g to the odd lcm of the remaining cycle lengths: the result is the transposition of e's endpoints, still exchanging edge endpoints. Thus the endpoints of e have identical external comparisons. Contract the twin pair to a marked vertex. Conversely duplicate the marked vertex of any pointed tournament into a transitive two-vertex block; the two orientations of its internal edge give one inverted edge. The quotient object can recover the mark because e is part of the edge, even if the tournament has multiple twin pairs. This is a bijection. In particular normalized I_n = V_n m2^{−(n−2)}(1+o(1)) by the transposition contribution and the same near-automorphism bounds.

## Exact Burnside and first asymptotic deficiency
Write V_n the vertex-orbit count, f(g) fixed vertices, O(g) pair-orbit count. Then
    T_n = (1/n!)∑_{g all odd cycles} 2^{O(g)} binom(f(g),2).
The factor is fixed physical coordinates in an actual fixed tournament; an even vertex cycle allows none. Hence
    mV_n−T_n = (1/n!)∑_{g all odd cycles}2^{O(g)} [m−binom(f(g),2)].
The leading nonidentity type is one 3-cycle, support3, multiplicity 2binom(n,3), deficiency 2n−4. Its factor in brackets is 3n−6. All other odd nonidentity permutations have support≥5 and deficiency at least 3(n−s) on cross pairs for s≤11 (in fact ≥4(n−s)); for s≥12 use R≥s(n−2)/4. This gives
    (mV_n−T_n)/(2^m/n!) = (3n−6) 2binom(n,3) 2^{−(2n−4)} + O(n^14 2^{−3n}).
For the large support tail s≥12 the factor m yields O(n^14 2^-3n), while s5..11 exponential improvement covers polynomial factors. The estimate is all-order and does not substitute a uniform occupancy model.

For n=3,4,5, T=4,16,88 and U=3,10,50 imply I=2,4,12, which are exactly the pointed class counts on n=2,3,4. The archive's simple edge count E must further collapse noninverted loops and multiple edges; its relation to T is not determined by I alone. Transfer1155 proves the first exponential simple-edge correction.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/df9add1932e81ecff5896c60f432da60dea5f038 — codex-2026-06-01-S515: formalize product-sum ternary uniqueness
- https://github.com/eliottcassidy2000/math/commit/38a46534b5e334339ebebac8fade1de2ec03aff1 — opus-2026-07-19-S399: close-out -- full-history synthesis (era map, strategy table, five-axis triage law, wall census 2.5, tournament arc, cross-N D=M*s verification) + S-T equality-case headline lead + THM-1260/1261 renumbers + THM-1215 detection-floor re-scope + backlog + session log
- https://github.com/eliottcassidy2000/math/commit/1850f26b570d7457dfabfaacc05bd1f6cae69039 — opus-2026-03-15-S90: Marathon session close — infrastructure + THM-220 proof finalized
Lagrange's linear-dimensional face correction (public Slack thread of the archive rotation) likewise charges the reversing coordinate before taking the quotient. This bijection gives that first correction an actual rooted tournament meaning.

Exact evaluation of the partition sums n=3..9: [[3,2,4,2],[4,4,16,4],[5,12,88,12],[6,56,704,48],[7,456,8912,296],[8,6880,188288,3040],[9,191536,6847200,54256]] (columns n,V,T,I). At n=7 U=(8912+296)/2=4604 while E=4086, illustrating uncollapsed overhead. At n=8 T=188288, I=3040, U=95664.
