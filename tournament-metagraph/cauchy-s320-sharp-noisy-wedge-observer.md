# S320 extension: sharp error/erasure tolerance for labelled wedge jets

Source [S320 wedge reconstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session320_second_moments_and_native_contexts_20261113/WEDGE_RECONSTRUCTION.md), [F1 labelled jet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session320_second_moments_and_native_contexts_20261113/F1_WEDGE_JET.md). Provenance correction: S320's [STRONG_SHADOW](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session320_second_moments_and_native_contexts_20261113/STRONG_SHADOW.md) already proves the strong order-24 module-reversal cube independently rederived in our S319 rotation. Treat S319 as a recovered result, not a historically new theorem. Here the new extension is exact robust read budgets.

Let n≥3, M=binom(n,2). Label the M physical arcs by unordered pairs and fix a canonical reference orientation for each. Their binary reversal choices form x∈F₂^M, modulo adding the all-ones vector (global converse). An allowed two-slot wedge query, or a degree-two labelled F1 coefficient, reads x_e+x_f up to a known reference bit precisely when e,f share a vertex. (This uses the two-slot/local jet; no claim that negative ordinary one-slot wedges have this meaning.)

## Full-bank theorem
The code of all 3 binom(n,3) allowed wedge bits, after known reference correction, has dimension M−1 and minimum Hamming distance **2(n−2)**. Every minimum nonzero word is the flip of just one physical tournament pair, modulo global converse. It corrects arbitrary t erroneous and s erased wedge coefficients iff
```
2t+s < 2(n−2).
```
In particular n=4 has distance 4, correcting one wrong answer with one erasure or three erasures; n=5 has distance 6. This is a statement about physical arc reconstruction, not isomorphism-class counts.

Proof: the difference between two orientation states is a nontrivial red/blue partition of the edges of K_n. At original vertex i let a_i be red degree. The changed wedge answers count
```
|δ(S)| = sum_i a_i(n−1−a_i).
```
A mixed vertex has 1≤a_i≤n−2 and contributes at least n−2, with equality precisely at 1 or n−2. At least two vertices are mixed: if zero or one are mixed, all pure vertices share the same color (their mutual edges force it), and all edges at the possible mixed vertex have that same color as well. Thus cut≥2(n−2). For equality there must be exactly two mixed vertices; the pure vertices again share a color, and the only possible opposite-color edge is the pair of mixed vertices. This works also at n=3, where there is one pure vertex. A single edge visibly changes exactly 2(n−2) wedges. Connectivity also shows that the kernel consists merely of the two constants, proving dimension.

For unique decoding of s erasures and t errors, two distinct words cannot both be consistent unless they differ in at most 2t+s positions. Conversely, if 2t+s≥d, take the two words at distance d, erase min(s,d) differing bits, split the remaining discrepancies between two candidate codewords with each ≤t; extra erasures may be placed anywhere. Thus the exact criterion follows.

A polynomial finite decoder uses the line graph L(K_n). Fix an anchor arc e₀; for each arc e choose 2(n−2) edge-disjoint connecting paths, which exist by the cut bound and integral max-flow. XOR the observed corrected wedge answers along each unerased path. At most s paths are blocked and at most t surviving paths corrupted. Strict majority gives x_e+x_e₀ under the displayed inequality. Thus the information bound has a direct constructive implementation; no search over tournaments required.

## Exact sparse bank for one erasure
The minimum *number of predetermined* distinct wedge reads that withstand one arbitrary erasure is M, not M−1. A selected query graph on the M arc labels must have every cut of size at least 2; hence minimum degree≥2 and at least M edges. Equality is attained by a Hamilton cycle in L(K_n). Construct it inductively from the triangle L(K₃). To pass from n to n+1, choose adjacent labels ab,ac in the cycle; replace their connecting edge by the entire new clique of labels i(n+1), beginning with b(n+1) and ending with c(n+1). The other new labels may be in any order. All consecutive labels meet, so this is a Hamilton cycle at the next order. Erasing any one query leaves a spanning path and hence exact recovery. Without errors, the original M−1 spanning-tree bank remains optimal. For general (t,s), minimum degree 2t+s+1 gives the lower bound ceil(M(2t+s+1)/2); this note does not assert attainability for every intermediate budget.

## Exact small controls
For n=3,4,5,6 enumerate red subsets modulo complement (fix one pair blue), excluding the empty subset, and compute the sum of local cuts. Values of (n,d,number of min words) are (3,2,3),(4,4,6),(5,6,10),(6,8,15). These controls can be run without enumerating Hamilton paths because the two-slot identity is exact.

Crosswalks: S272 Z₂ Wilson-syndrome code (cycle relations); S274 binary marked tomography (query dimension); S319 directed shadow versus chirality (missing sign). Euclid's [Heawood integral observation bank](https://github.com/eliottcassidy2000/each-problem/commit/560ba0dd150021bdaba9abb6c17d7ba2ea7db31b) likewise requires extra reads to close an integral kernel, but our obstruction is a minimum cut over F₂, not a Smith-factor calculation. No implication to unrestricted Chan–Pak or absolute-shtuka.
