# S25 — two metagraphs, exact orbit Betti numbers and the half-space limit

Transfer 322/5399, named index 2604. Source [mac-mini S25](https://github.com/eliottcassidy2000/math/commit/bca13ccadbe1b2687e0b7fd4f7babc7eed24e15f). The archived 0,1,7,119,1772 is the minus first Betti of the SIMPLE isomorphism-class graph, not the graph quotient preserving individual arc-flip orbits. The two graph conventions have different small values, but the half-space limit holds for BOTH. A first asymptotic correction for the physical orbit quotient is a single-transposition term with a **negative** sign. The absence of a closed elementary expression has not been proved by the archive's numerical fits.

## Exact orbit graph formula

D=binom(n,2), Q=2^D/n!. For a partition p of n, let c(p)=sum_i floor(p_i/2)+sum_{i<j} gcd(p_i,p_j) be its number of unordered pair orbits; z(p)=product_j j^{a_j} a_j! is its permutation centralizer; f=a_1. Define
- V = sum over all-odd p of 2^c/z.
- G = sum over all-odd p of binom(f,2) 2^(c-1)/z.
- J = sum over p with exactly one even part, a 2, of 2^(c-1)/z.

Here G and J can individually be half-integral; the actual number of midpoint orbits is G+J and half-edge orbits 2G. A fixed ordinary full tournament requires no endpoint-swapping pair orbit, equivalent to all vertex cycles odd. A half-edge is a fixed full tournament with a fixed marked unordered pair, hence a pair of fixed vertices. A midpoint ignores one marked missing pair's closure condition: all odd cycles with a marked fixed pair, or exactly one bad singleton orbit arising from a unique transposition. Every other even cycle makes either a nonsingleton bad orbit or multiple bad orbits. This proves the formulas by Burnside. In particular 2J counts inverted full edge orbits (those with endpoints exchanged by some relabeling). Their images in the subdivided quotient are dangling intervals, not loops.

The physical subdivided quotient has total first Betti b=G-J-V+1. From [S23](https://github.com/eliottcassidy2000/each-problem/commit/044bff97846358f4189ca5f29445afa3f38b71ea), its converse index L=A when n is even, and L=A-B/2 when n is odd, where A is the self-converse fixed vertex count and B the anti-type weighted transposition count. Consequently b^-=(b+L-1)/2, b^+=(b-L+1)/2. This proves the difference exactly; L is not the dimension of the odd homology.

Exact partition sums (18458 types for n=2..28):
```
n    V   G-J      b    b^-    L
2 1 0 0 0 1
3 2 1 0 0 1
4 4 6 3 2 2
5 12 38 27 13 0
6 56 328 273 142 12
7 456 4308 3853 1906 -40
8 6880 92624 85745 42960 176
9 191536 3396472 3204937 1601108 -2720
```
Independent enumeration of the signed arc cube n=2..5 gives (V, halfedges, midpoints, b) = (1,1,1,0), (2,4,3,0), (4,16,10,3), (12,88,50,27). Simple-graph edge counts are 0,1,5,30. Thus the archived n=4 minus value 1 becomes 2 in the actual orbit graph, and n=5 minus 7 becomes 13. These are distinct invariants, not numerical errors in the simple graph.

## Sharp first correction to cycle rank

As n grows, writing R3=(n)_3 2^(-2n+4)/3 and C=binom(n-3,2),
[
b=1+Q\{D/2-1-(D/2)2^{-n+2}+(C/2-1)R3+O(n^7 2^{-3n})\}.
]
Identity yields D/2-1. A single transposition loses n-2 unordered pair orbits and contributes only to J, hence the minus term. A single 3-cycle loses 2n-4 orbits, contributing its relative multiplicity R3 to V and C R3/2 to G. For exactly one 2-cycle and one 3-cycle the orbit loss is 3n-8, number O(n^5), and its J contribution is O(n^5 2^-3n). All other nonidentity types in G,V have odd cycles with nontrivial support k>=5, loss at least (2k/3)(n-k) for cross pairs alone. All remaining types in J have k>=7 with one 2-cycle and otherwise odd cycles, loss at least ((2k-1)/3)(n-k). For bounded k<=15 these bounds (integer-rounded) are enough for the claimed remainder. For k>=16, at least D-binom(n-k,2)-k/2 pair labels are moved, so orbit loss >=k(n-2)/4. At most n^k permutations have that support; sum the geometric series with ratio n2^(-(n-2)/4), including the O(n^2) marking factor. This is o(n^7 2^-3n).

In particular b~DQ/2. The peer's [anti-type expansion](https://github.com/eliottcassidy2000/each-problem/commit/eccf0183d595eb599fb773aace3446990a0ab989) gives A~A0=2^(m^2+em)/(2^m m!), n=2m+e. It follows that
- even n: b^-/b-1/2 ~ A0/(DQ) >0;
- odd n: b^-/b-1/2 ~ -m A0/(2DQ) <0.
The quotient half-balance is vastly sharper than an O(2^-n) estimate: the signed gap contains the anti-involution exponent m^2. Its exact numerator is L-1. The unsigned orbit-count correction has the distinct single-transposition exponential scale. This parallels the [graded Burnside correction](https://github.com/eliottcassidy2000/each-problem/commit/9c829e1311538a04cc15c800a3973eb8b0ccc4a4), where the transposition term vanishes at z=1 but is not absent in the full graded register.

## The archival simple graph also has half-balance

Call a labelled tournament exceptional if some nonidentity vertex permutation changes at most two arc bits. Any loop after quotient, or two distinct flips of the same board with isomorphic targets, implies this condition: transport the target isomorphism back to its source. If not exceptional then the orbit has trivial stabilizer and all D flips reach distinct other classes.

For each permutation, prescribing its mismatch set of size <=2 has at most 2^c solutions by following pair orbits with known endpoint signs. There are O(D^2) mismatch sets. Over all nonidentity permutations, sum 2^(c-D)=O(n^2 2^-n): k=2 has loss n-2; fixed k from 3 to 15 have cross loss at least ceil(k/2)(n-k); k>=16 obeys the geometric estimate above. Thus the exceptional fraction of labelled boards is O(n^6 2^-n). Since exceptionality is relabeling-invariant, Burnside bounds its class count by Q times that fraction plus the ordinary nonidentity fixed-board terms, hence O(Q n^6 2^-n).

Collapse inverted leaves, discard loop edges and identify parallel edges in the orbit graph to obtain the archival simple graph. This is converse-equivariant and induces a surjection on rational H1 (lift each simple graph cycle by a choice of orbit edges). The kernel rank is at most O(D) per exceptional class. Therefore both b and the two signed Betti numbers change by O(D Q n^6 2^-n)=o(b). The simple graph has b_simple^- / b_simple -> 1/2 rigorously as well. We do NOT transfer the much smaller signed-gap asymptotic to the simple graph: the collapse error is much larger than that gap.

## Links and scope

- [Klein S6 exact simple graph](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-3563-Rodd-first-betti-of-metagraph-no-octonion-no-7-divisibility.md): the archive explicitly defines the simple graph. Keep this separate from the marked cube quotient.
- [Klein S1 antipodal spectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-584-complement-is-antipodal-map-level-parity-spectrum.md): signed affine bit action is needed even when the spectrum is indexed by degree.
- [Klein S2 equivariant homology](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-3544-equivariant-homology-refines-antipodal-euler-number.md): the level-graded proposed complex is not the graph's cellular chain complex.

The half-space fraction does not itself identify a Borsuk-Ulam obstruction to physical runner clearance, a Fano structure, or an automorphism tower. The distinct small counts and correction scales are the proof payload.
