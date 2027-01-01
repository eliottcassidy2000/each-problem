# S71c — 2 and 3 cease to decode at the first cubic rung, even at prime H and equal short cycle counts

Actual [S71c](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) proves extraction of α1,α2 from I(2)=H and I(3) when at most 2 disjoint odd cycles fit. It flags the n=9 extension. Here the first possible failure is realized, including a stronger marked-statistic collision.

Use I_T(z)=sum α_k z^k over vertex-disjoint families of simple odd directed cycles (length≥3), α0=1. At n=9 it has degree at most 3. For two boards with equal I(2), I(3), their difference must be
ΔI(z)=d z(z−2)(z−3),   (Δα1,Δα2,Δα3)=d(6,−5,1).
So a third evaluation at 4 gives ΔI(4)=8d. Three reads recover the whole cubic: write y_j=(I(j)−1)/j for j=2,3,4; then α3=(y4−2y3+y2)/2, α2=y3−y2−5α3, α1=y2−2α2−4α3. The two-read formulas from the source cannot extend to n=9 without additional information. The degree bound proves the earliest possible failure is n=9.

## Exact nine-vertex witnesses

Arcs use bits in lexicographic order over i<j (bit 1 means i→j). The following two row-mask arrays (bit j is out-neighbor j) give actual examples. Both have sorted outdegrees (2,3,3,4,4,4,5,5,6), and the same directed-triangle and directed-5-cycle counts.

    A mask 60065140033, rows 130,308,145,23,481,461,271,330,13
    B mask  9702569668, rows 392,473,275,292,9,87,157,60,240
    statistic          A      B
    directed c3       24     24
    directed c5      118    118
    directed c7      265    258
    directed c9      103    104
    disjoint 3+3      65     64
    disjoint 3+5     116    122
    disjoint 3+3+3     7      6
    α1               510    504
    α2               181    186
    α3                 7      6
    H=I(2)          1801   1801
    I(3)            3349   3349
    I(4)            5385   5377

In particular A−B has exactly the primitive lattice difference (6,−5,1). H=1801 is prime (test primes≤42). This is an equal-score-multiset, equal-short-cycles collision, not a same-labelled-score claim. The independent Hamilton permutation enumeration gives 1801 in both.

A separate simpler witness has masks 62929406284 and 67903974796, α vectors (330,114,2) and (336,109,3), H=1133, I(3)=2071, I(4)=3273 and 3281. Row masks respectively (152,37,41,370,294,129,439,286,39) and (280,437,65,438,100,453,395,277,20).

Replay: for each cycle start s, enumerate paths beginning s with all subsequent labels >s and no repeat, returning a cycle whenever the length is odd≥3 and last→s. Thus each simple directed cycle is counted exactly once. Enumerate pairs/triples of these lists retaining disjoint vertex masks; independently enumerate ordinary Hamilton paths by DFS. The search used integer subset dynamic programming with the least vertex's cycle-or-uncovered recurrence, and the table was independently checked by literal cycle and pack enumeration.

## Infinite lift preserving exact observations

For the ordered join T⊕U all cross arcs point the same way; a simple directed cycle cannot cross between blocks. Hence I multiplies, as does H. Appending any number of transitive singleton blocks preserves the polynomial itself, so the first-rung counterexample survives at **every n≥9**, with the same two evaluation values, score multiset equality, and short-cycle count ties. It is not necessary to assume any spectrum.

Taking r ordered copies of A and B yields I_A(z)^r and I_B(z)^r. The two agreed reads become 1801^r and 3349^r, yet the third read gap grows exactly as 5385^r−5377^r. Their first different coefficient is already the linear coefficient, difference 6r; the short cycle counts remain equal (24r,118r). The two fixed reads therefore hide an unbounded discrepancy even within matched low-order scalar registers. This is a failure of the specified observation, not a failure of the odd-cycle Hamilton identity or a proof of Chan–Pak.

Three archive lenses: [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [mixed-sign quartic mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The recent geometric covariance work shows how two labeled observers can preserve a second-moment invariant while missing an entire chirality register; here the missed register is a cubic packing coefficient, with an exact primitive lattice witness.
