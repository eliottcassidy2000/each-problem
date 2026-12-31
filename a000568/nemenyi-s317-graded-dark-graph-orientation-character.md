# S317 transfer: the actual Royle parity, graded dark graphs, and top-edge rigidity

Archive source https://github.com/eliottcassidy2000/math/commit/952775cec631a700acc238defe413d7187b5de56 found 7 graphs of even vertex degree at order 5 rather than 12 tournaments and treated this as a contradiction to Royle. The actual paper [Royle–Praeger–Glasby–Freedman–Devillers](https://doi.org/10.1007/s10801-022-01197-0), [arXiv:2204.01947](https://arxiv.org/abs/2204.01947), defines an even graph using the parity of edge-sense reversals by every automorphism, NOT even degree. At n=5 there are 12 such graphs and 22 odd graphs. The term dark can refer to the odd orientation-parity orbit, but not to graphs with all vertex degrees odd. The identity automorphism also precludes any class having no odd-order automorphism.

## 1. Exact graded signed Burnside polynomial
Choose reference directions for all unordered vertex pairs. For a permutation sigma and a graph G fixed by sigma, let chi_G(sigma) be the product of its edge direction reversal signs. This is independent of reference directions and is a character on Aut(G). A graph is even iff this character is trivial. For each pair orbit O of sigma mark its length ell(O) and sign eps(O) obtained by multiplying the directions through the full orbit. Then the entire edge-count distribution of even graphs is
```
E_n(z) = (1/n!) sum_sigma product_O (1 + eps(O) z^{ell(O)}).
```
Proof: fixed graph subsets are exactly unions of pair orbits; their signed weight is the product of selected orbit signs. Sum over permutations and graphs in either order. For each graph class the average of the character over its stabilizer is 1 when trivial and 0 otherwise; orbit-stabilizer supplies the n! normalization. The polynomial with all signs + is the ordinary graph polynomial; subtracting gives the full odd/dark edge-count distribution.

The signed orbit lengths are determined completely by vertex-cycle type:
- For a vertex cycle of length a, each distance 1<=d<a/2 gives one positive pair orbit of length a. If a is even, there is exactly ONE extra negative antipodal pair orbit of length a/2.
- Across vertex cycles of lengths a,b there are gcd(a,b) positive pair orbits of length lcm(a,b).
Thus total pair-orbit count is sum floor(a/2)+sum gcd(a,b), not sum floor((a−1)/2) as in the archived code. The number of negative orbits is the number of even vertex cycles, not the total of their half-lengths. At z=1 all permutations with an even vertex cycle contribute zero; all-odd cycle types contribute 2^(pair count), precisely the tournament Burnside sum. This recovers the known ungraded theorem and preserves extra weight information.

For example E_5(z)=1+z²+z³+4z⁴+z⁵+3z⁶+z⁸, summing to 12, while E_6(z)=1+z²+z³+5z⁴+5z⁵+10z⁶+8z⁷+12z⁸+6z⁹+4z^10+2z^11+z^12, summing to 56. Exact integer partition products through n=7 give totals 2,4,12,56,456 and complementary odd counts 2,7,22,100,588 for n=3,...,7.

## 2. Top-edge theorem (new refinement)
At n>=2 the highest nonzero degree of E_n is exactly M−floor(n/2), M=binom(n,2), and its coefficient equals 1. The unique top-edge even graph is K_n with a maximum matching deleted.

Proof: if two vertices are isolated in the complement, they are universal in G; their transposition fixes G, flips the edge between them, and pairs all other incident edges with positive total direction sign. Thus G is odd. An even G therefore has at most one isolated vertex in its complement, requiring at least ceil((n−1)/2)=floor(n/2) complement edges.

At this minimum complement count, if n is odd, all edges must be disjoint to cover n−1 vertices. If n is even, they are either a perfect matching, or have precisely one shared vertex (a P3 component), with all other edges disjoint and one isolate. In the latter case swapping the two leaves of that P3 fixes the complement and has orientation character +1 in it (orient both edges out from its center), but is an odd vertex permutation. For ANY graph and automorphism, chi_G * chi_Gc=chi_Kn=sgn(sigma), by the reference ordering of the complete graph. Hence the P3 case is odd in G. Finally for a complement maximum matching plus at most one isolate, swapping within a matched pair contributes −1 to both chi_Gc and the vertex sign; permuting whole pairs contributes +1 to both, orienting each pair consistently under the chosen permutation of pairs. These generate its automorphism group, so chi_Gc=sgn throughout and chi_G trivial. This proves existence and uniqueness.

## 3. The different all-even-DEGREE graph count
For comparison let boundary parity be the F2 incidence map. For a given permutation with c cycles, o of them odd, the rank on invariant edge subsets is c−1 if o>0, otherwise c. Each even vertex cycle's antipodal pair orbit supplies its own unit boundary; cross odd cycles supply e_i+e_j, and all other pair orbits have no further rank. Thus the fixed-boundary-degree enumerator at variable w is
```
2^(pair_count-rank) product_even_cycles(1+w^a)
 * (product_odd_cycles(1+w^a)+product_odd_cycles(1−w^a))/2.
```
An empty odd cycle bank gives factor 1. The coefficient at w^k counts graph subsets fixed by the permutation with exactly k odd-degree vertices; average over sigma by Burnside. This is a DIFFERENT polynomial from E_n(z). A one-edge toggle always changes two boundary parities, so the even-degree subspace has no one-edge moves; triangle toggles generate its cycle space instead. With a marked root the difference between any prescribed even-cardinality boundary and zero boundary is repaired exactly by root-star edges to its other marked vertices, an S_(n−1)-equivariant affine chart. The root is essential to that construction.

Archive lenses: [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [marked parity eigenspaces](https://github.com/eliottcassidy2000/math/blob/19cc0b0fe0d6d50f6c9052b61f969e1fb740b4c1/01-canon/theorems/THM-1445-parity-eigenspaces-unify-jc-and-switching.md), [orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6). This keeps the orientation character distinct from degree parity, and the top-degree rigidity stems from a missing-edge matching poset. It does not produce the open natural bijection between tournaments and even graphs.
