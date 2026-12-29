# Transfer 311: the two Fano output registers form a Heawood seam

Source [mac-mini S14](https://github.com/eliottcassidy2000/math/commit/7b2543e2d4a97411228e1c482c0150498fb489d5), index 2593. Source observes the 7,14,21,28 dimension tower and maps the cyclic Fano line system to octonion signs. The [later exact Paley–Fano audit](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/collatz_mod6_20260922_paley_fano_octonion_design.md) already establishes that all 14 cyclic triples split into two disjoint Fano systems; the new object here is their JOINT third-point map on the 21 marked arcs.

## 1. Two third-point registers give an actual Heawood graph

Use Z/7 with Paley arcs of steps 1,2,4. The two Fano systems P=dev{0,1,3}, Q=dev{0,1,5} are disjoint. For an unordered pair {i,j} let p(i,j),q(i,j) be the third points on its unique lines in P,Q respectively. Put an edge between p in a plus shore and q in a minus shore. Each pair occurs once; direct computation for first shore point 0 shows its three minus neighbors are 1,2,4. Translation gives all plus points a with neighbors a+{1,2,4}. Distinct points' neighbor lists meet exactly once since {1,2,4} is a (7,3,1) difference set. This is the Fano incidence (Heawood) graph, with 14 vertices and 21 edges, and we have an edge bijection from K7 to it (NOT a vertex bijection).

With edge coefficients in Z, let P_*,Q_* send each basis edge to the named third-point unit vector in each respective system, ignoring multiplication signs by choosing its Paley-directed basis. The combined matrix is an unsigned bipartite incidence matrix; negate the second shore to get an oriented incidence matrix of the connected Heawood graph. It has rank13, all 13 Smith factors units, and kernel a saturated rank-eight lattice. The image consists exactly of pairs (a,b) with sum(a)=sum(b), by solving a spanning-tree flow. Each individual output map has rank seven and kernel rank fourteen, and a complementary group-diagonal lattice maps to 3Z^7: the sum of the individual rank-fourteen kernel and those seven diagonal vectors has index 3^7. This is why the individual diagonal splitting works in characteristic two but homology is not inferred from dimension alone. This signed-basis comparison is not a claim that the kernel is an integral form of a Lie algebra G2.

## 2. Over F2, the two outputs recover the seven physical vertex degree parities

Identify each Fano plane with the nonzero vectors in F2^3 separately (there is no common label identification between the two planes). Write x_i for the P labels, y_i for Q. Then x_p=x_i+x_j and y_q=y_i+y_j. For any edge vector e on K7, let d_i be its degree parity. Thus
```
sum_j x_j (P_*e)_j = sum_i x_i d_i,
sum_j y_j (Q_*e)_j = sum_i y_i d_i.
```
The two simplex codes in F2^7 formed by linear functional evaluations on x_i and y_i each have dimension3; their seven nonzero words are the complements of their respective Fano lines. Since the line systems are disjoint, the codes intersect trivially, and their sum is the six-dimensional even-weight subspace. The physical d has even sum (handshaking), so its six pairings against that subspace determine it uniquely: the perpendicular complement is the all-ones line, which intersects the even-weight subspace trivially because 7 is odd. Hence the TWO output registers determine d, including on arbitrary signed flip supports interpreted modulo2, but neither alone does.

In particular the common kernel is automatically contained in the K7 cycle space. On that cycle space the two output vectors belong to their respective binary [7,4,3] Hamming codes (orthogonal complements of the simplex codes), with equal weight parity. The full image is exactly this seven-dimensional space: the joint map on the 15-dimensional K7 cycle space has the same eight-dimensional kernel, and the target has dimension7. So the two code shores give an exact quotient, not just two separate independent counts. The joint kernel is the binary [21,8,6] Heawood cycle code, girth6. Exhaustion of all 2^21 marked masks yields 256 words, weight polynomial
```
1+28 z^6+21 z^8+84 z^10+98 z^12+24 z^14.
```
Every one has zero physical vertex boundary on K7 (checked independently by XOR of the original endpoints). The code enumerator is a finite exact diagnostic; the rank and incidence proof are independent.

## 3. Repair the archived even-order cut/cycle split at 8 and all powers of two

Let V=F2^k, N=2^k>=4, with marked root 0. Projection of the K_N cycle space Z to edges among nonzero vertices is a linear bijection: fill root spokes with the internal degree parities. Define the output read P(e)_w=sum_{i+j=w, i,j nonzero, i<j} e_{ij}. Each of its N-1 independent output groups contains m=N/2-1 edges (a matching on the N-2 nonzero vertices other than w). Thus rank(P)=N-1 and kernel dimension (N-1)(N-4)/2. Let cut vector delta f come from f(0)=0. At even N its vertex boundary is the constant sum f; hence cut intersects Z in dimension N-2, not zero. For a cut in Z, the output at w equals sum of f values on the matched vertices, namely f(w) (because total f=0). It gives the even-sum output space bijectively. Let K be the complete graph on the N-1 nonzero vertices, no root contacts. K is a cycle; its output is m*1=1 since m is odd. Thus we have the explicit GL(k,2)-equivariant decomposition
```
Z = ker(P)  ⊕  (cut ∩ Z)  ⊕  <K>,
dimensions (N-1)(N-4)/2, N-2, 1.
```
For N=8 this is 21=14+6+1; the 7-dimensional complement is not the entire cut space. Over F2, the original cut and cycle spaces on K8 have intersection dimension6 and do not span the full arc space (their sum has dimension22, not28). Over R the usual orthogonal decomposition works; one cannot transfer it to binary coordinates based on dimension alone. The rooted construction retains the 7 missing/marked vertex coordinates, and the result is finite graph algebra, not an LRC(14) or absolute shtuka proof.

## 4. Cross-source bridge

* [Paley–Fano octonion design](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/collatz_mod6_20260922_paley_fano_octonion_design.md) gives the actual two disjoint systems and explicit sign table.
* [Fano sign-gauge Hamming coset](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/arithmetic_braids2_20260917_fano_code.md) supplies the one-plane marked code; disjoint complements double the available degree-parity information here.
* [Early tournaments and even graphs](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) gives the dimension chart that needs the field correction.
* [Projective-plane integral fixed-locus obstruction](https://github.com/eliottcassidy2000/each-problem/commit/9ec6f85369e9ae45504d356897850c7ae7cb2024) retains the point-line lattice index; our joint map instead becomes the graph boundary with unimodular pivots, even though its individual diagonal complements have index 3^7. This is a literal incidence relationship, not a comparison based solely on 14 or 28.

Next test: can signed integer vertex scores also be recovered from the two signed third-point registers, or does the common rank-eight lattice contain nonzero score changes over Z? The binary result alone does not imply that stronger arithmetic statement.
