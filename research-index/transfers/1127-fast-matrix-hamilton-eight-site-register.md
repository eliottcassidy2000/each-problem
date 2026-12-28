# Transfer 1127 — a matrix-multiplication compiler for the complete Hamilton cycle-pack contribution through eight sites

Source [Kind-Pasteur S20g](https://github.com/eliottcassidy2000/math/commit/6932c1a23eabe34caf1ad6aa46e739d6beaab133), chronological index863/raw864. The archive asks for fast formulas for c3, c5, and disjoint triangles, but continues to collapse actual directed cycles onto vertex supports. [Transfer 1126](https://github.com/eliottcassidy2000/each-problem/commit/2759246be52cd6b75a2a67151d0e43518afe4c04) quantified that missing term for five-cycles. The [all-length overlap logarithm](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) explains the closed-walk subtraction. Here we compile every term supported on at most eight physical vertices, with only a constant number of matrix multiplications and entrywise operations.

## The exact register

Let A be the 0/1 tournament adjacency, A_{ij}=1 iff i→j; diagonal zero. Write P_j=A^j, c_j=#actual directed simple j-cycles up to cyclic rotation. Let D_{a,b} count unordered disjoint pairs of distinct cycles when a=b, and pairs of one a-cycle and one b-cycle when a≠b. Then
```
c3=tr(P3)/3, c4=tr(P4)/4, c5=tr(P5)/5.
t_i=(P3)_(ii), t_{ij}=A_ij(P2)_ji+A_ji(P2)_ij for i<j.
D33=C(c3,2)−Σ_i C(t_i,2)+Σ_{i<j} C(t_{ij},2).
```
These are actual triangle incidences. The trace counts for lengths 3,4,5 hold because a closed directed walk with repeated vertex is decomposable into at least two nonempty closed walks, each of length >=3 in a tournament. A distinct pair of triangles intersects in exactly 0,1,or2 vertices; the displayed inclusion-exclusion counts precisely disjoint pairs.

For l=4,5 define incidence counts
```
f_l(i)=(P_l)_ii,
f_l(i,j)=Σ_{a=1…l−1}(P_a)_ij (P_(l−a))_ji, i<j,
B=A ⊙ P2, E=A ⊙ P3  (entrywise product),
Q4=tr(A²B),
Q5=tr(A²E)+tr(AB²).
D_(3,l)=c3·c_l−Σ_i t_i f_l(i)+Σ_{i<j} t_ij f_l(i,j)−Q_l.
```
The new terms Q_l are exactly counts of (directed triangle, directed l-cycle) pairs where all three triangle vertices are on the cycle. To prove, fix a cyclic ordering i→j→k→i of the triangle. An l-cycle through those vertices meets them in the same cyclic order or the reverse. Reverse would need every one of three connecting paths length >=2, hence l>=6, impossible. In the same order it decomposes into positive path lengths a+b+c=l; concatenate three paths. The resulting small closed walk has no repetition, by the same length<6 argument. Summing over the 3 rooted triangle positions divides by3, and the trace expression is
```
Q_l=(1/3)Σ_{a+b+c=l; a,b,c≥1} tr[(A⊙P_a)(A⊙P_b)(A⊙P_c)].
```
For l4 the three cyclic placements of (1,1,2) give exactly tr(A²B); for l5 the six placements of (1,1,3) or (1,2,2) give the two stated traces. Each cycle passing through named i,j has a unique distance a from i to j along it, proving f_l(i,j). Finally inclusion-exclusion over the three triangle vertices proves D_(3,l). No enumeration of triangle pairs or five-subsets is required.

For length seven use the finite determinant identity from the overlap logarithm:
```
c7 = tr(P7)/7 − c3 c4 + D34.
```
Indeed det(I−sA) is the signed enumerator of mutually vertex-disjoint directed cycles, with each cycle weighted −s^length by expanding permutations. In −log det the coefficient through degree seven has single-cycle term plus connected two-cycle correction (no triple of cycles can fit in seven). At degree seven the only possible two lengths are 3+4; the coefficient from the logarithm is c3 c4−D34, which counts **pairs with an intersection once**, regardless of how many vertices they share. Meanwhile the formal trace logarithm gives tr(P7)/7. This proves the identity.

Consequently for every tournament define
```
H_≤8(T)=1+2(c3+c5+c7)+4(D33+D35).
```
It is exactly the sum of the Hamilton odd-cycle packing terms supported on at most eight sites, by the odd-cycle identity. For n≤8 this is the entire H; for arbitrary n it is a positive partial contribution, not a fast algorithm for the full Hamilton count. All the displayed quantities require a constant number of n×n matrix multiplications, traces, entrywise products and quadratic scalar summations, hence O(n^ω) arithmetic operations, or O(n³) using elementary multiplication. The powers have bounded length, so integer bit lengths are O(log n). Compute all once even if many of the terms vanish at small n.

## Independent exact replay
Generate all labeled masks through n5, plus 256 random orientations independently per n6,7,8. For each board separately enumerate every simple directed cycle of each requested length by anchoring at its smallest site (no repeat); count disjoint cycle pairs by testing their physical support masks. Count H independently by subset-last Hamilton DP. Every one of 1,864 boards agrees in all eight slots (c3,c4,c5,c7,D33,D34,D35,H). This includes cases having multiple cycles on a single support. The general proof does not rely on the random portion of the replay.

## Scope and archive transfer
- [Rédei telescoping versus redundant columns](https://github.com/eliottcassidy2000/math/commit/43e4ca54032283f98fd55a9fe700c9dea7312b9e): the signed identity must account for actual path/cycle multiplicity; merely identifying all closed walks with cycles fails at length >=6.
- [Finite Fredholm-log perspective](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) motivates keeping the trace-log overlap term explicitly rather than using an uncorrected spectrum.
- [No-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9): here simple no-repeat cycles coincide with certain short closed-walk products exactly, only because their lengths are below six.
- The [named sixth-trace correction](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61) and [all-order overlap theorem](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) provide the earlier framework; Q4,Q5 and the matrix register are the new computational specialization.

Next: at length nine, the first three-triangle connected-overlap correction enters and the small-walk simplicity trick fails. Determine whether a bounded matrix/Hadamard bank for all triple-pack contributions still exists in O(n^ω), or whether genuinely higher tensor contractions are needed. No inference about sparsity of exact attainable Hamilton heights or general Chan–Pak.
