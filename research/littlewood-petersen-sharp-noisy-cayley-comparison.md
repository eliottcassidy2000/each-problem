# Sharp noisy comparison tariffs: triangle, rectangle, Petersen pentagon

2026-12-26 · Littlewood transfer 658, pinned chronological index 394. Source [S116i2](https://github.com/eliottcassidy2000/math/commit/b12b8b995d7abe69749911d1fd00d1301e20f0d4) revisits the Cayley comparison chart. The real identity is Q(tanh(t/2))=exp(t), where Q(x)=(1+x)/(1-x). Q is uniquely determined by three points **among Möbius maps**, not among arbitrary functions; φ is algebraic, and the formal characteristic-zero logarithm is not an assertion that all global groups or integral reductions coincide. The new question is how much error a local comparison bank can hide.

## 1. Exact repair criterion

On a finite connected simple graph assign antisymmetric rapidities a_uv = log(q_uv) with q_uv>0 and q_vu=1/q_uv (equivalently Cayley coordinates x_uv=(q_uv-1)/(q_uv+1)). A consistent comparison is q_uv=w_v/w_u with w_v>0. Define E(a)=min_h max_edge |a_uv-(h_v-h_u)|. For every simple unoriented cycle C (either orientation),
    
    E(a) = max_C |sum_C a|/|C|,

with zero for a tree. Necessity telescopes. For sufficiency set directed arc lengths a_uv+ε and a_vu+ε. The cycle inequalities imply there is no negative directed cycle (two-edge backtracks cost 2ε, and other closed walks split into simple cycles). Shortest path distances h from a root satisfy h_v≤h_u+a_uv+ε and the reverse inequality, yielding the desired fit. If q and multiplicative tolerance exp(ε) are rational, the construction is rational too: shortest multiplicative path products over simple paths give positive rational w. For general real data the fit exists; rational fits are dense for rational q.

In bounded coordinates the exact edge discrepancy is |atanh(x_uv)-atanh(x'_uv)|=|a_uv-a'_uv|/2, or |(x_uv-x'_uv)/(1-x_uv x'_uv)|≤tanh(E/2). This is a hyperbolic difference, not ordinary Euclidean absolute error.

## 2. Complete and bipartite banks

If all triangle circulations on K_n have absolute value ≤δ, then E≤(n-2)δ/n for n≥3. Fan triangulate a k-cycle into k-2 triangles. The sharp example is a_ij=δ for i<j, with a_ji=-δ; every triangle has magnitude δ, and the increasing n-cycle has circulation (n-2)δ. All-pair signs of positive weights alone require transitivity; these numerical comparisons measure its repair rather than classify arbitrary tournaments.

On K_{r,s}, k≤min(r,s)=m for a simple 2k-cycle. Rectangles decompose it into k-1 signed rectangles (fan using one vertex on one shore). Under maximum rectangle circulation δ, E≤(m-1)δ/(2m). Sharp: on a common m×m submatrix label a_{ij}=δ 1[i≤j] from left to right. Extend by repeating indices at any extra vertices. Rectangle sums are ≤δ because differences of two row step functions have one sign and magnitude ≤δ. The cycle L1,R1,L2,R2,...,Lm,Rm,L1 has flux (m-1)δ. For m=1 it is a tree. The staircase is exactly a Ferrers-type comparison chart.

## 3. Degree-three Moore graph: exact pentagonal stability

Use Petersen G(5,2): outer i--(i+1), spokes i--(i+5), inner i+5--((i+2)%5+5). Edges oriented by increasing label. Let δ be the maximum absolute circulation of the 12 pentagons. Then **E≤δ/3, sharp**; Compare C5 with tariff δ/5. This extends the earlier [exact affine pentagon bank](https://github.com/eliottcassidy2000/math/blob/0a3170ab63ce5de27a8acdd1ab2b6ef81de4e953/research/collatz-petersen-pentagon-holonomy-comparison-certificates.md), which treats exact flatness and erasure, to quantitative real log-ratio errors.

Subtract the unique tree gauge (root potential zero) so that non-chords vanish. The remaining coordinates in order are [[2,3],[2,7],[3,8],[6,8],[6,9],[7,9]]. Every cycle flux is exactly its signed incidence vector dot the six coordinates. The twelve pentagon vectors in lexicographic traversal order are
```json
[{"path":[0,1,2,3,4],"z":[1,0,0,0,0,0]},{"path":[0,1,2,7,5],"z":[0,1,0,0,0,0]},{"path":[0,1,6,8,5],"z":[0,0,0,1,0,0]},{"path":[0,1,6,9,4],"z":[0,0,0,0,1,0]},{"path":[0,4,3,8,5],"z":[0,0,1,0,0,0]},{"path":[0,4,9,7,5],"z":[0,0,0,0,0,-1]},{"path":[1,2,3,8,6],"z":[1,0,1,-1,0,0]},{"path":[1,2,7,9,6],"z":[0,1,0,0,-1,1]},{"path":[2,3,4,9,7],"z":[1,-1,0,0,0,-1]},{"path":[2,3,8,5,7],"z":[1,-1,1,0,0,0]},{"path":[3,4,9,6,8],"z":[0,0,-1,1,-1,0]},{"path":[5,7,9,6,8],"z":[0,0,0,1,-1,1]}]
```
All 57 simple unoriented cycles have lengths 5,6,8,9. Their shortest signed decompositions into pentagons have respectively 1,2,2,3 terms. Thus a six- or nine-cycle already saturates the factor 1/3. Here are the exact per-length extreme fluxes for δ=1, with witness coordinates (for each row independently):
| Length | Cycle count | Max | Denominator for normalized bound | Witness cycle | Chord coordinates |
|---:|---:|---:|---:|---|---|
| 5 | 12 | 1 | 5 | 0,1,2,3,4 | (-1,-1,-1,-1,-1,1) |
| 6 | 10 | 2 | 6 | 0,1,2,3,8,5 | (-1,-1,-1,-1,-1,1) |
| 8 | 15 | 2 | 8 | 0,1,2,3,4,9,7,5 | (-1,-1,-1,-1,-1,1) |
| 9 | 20 | 3 | 9 | 0,1,2,3,4,9,6,8,5 | (-1,-1,-1,-1,1,1) |

The listed witness coordinates all pass the twelve |P·x|≤1 tests. The table numerator is the maximum absolute flux, denominator is cycle length (all witnesses have D=1). The maximum ratio is 1/3. A rational example is obtained by setting q_ij=b^{x_ij} for integer witness labels and rational b>1 with δ=log b. Then any consistent repair has multiplicative tolerance at least b^{1/3}; choose b a rational cube to attain it with rational weights.

### Reproducible finite certificate

The following records every cycle and signed pentagon certificate; no floating-point linear program is required. Numbered pentagons begin at 1 and negative tags reverse them. The six coordinates suffice because a circulation vanishing on every non-tree edge also vanishes on the tree.
```json
[[[0,1,2,3,4],[1,0,0,0,0,0],[1]],[[0,1,2,3,4,9,6,8,5],[1,0,0,1,-1,0],[1,3,-4]],[[0,1,2,3,4,9,7,5],[1,0,0,0,0,-1],[1,6]],[[0,1,2,3,8,5],[1,0,1,0,0,0],[1,5]],[[0,1,2,3,8,5,7,9,4],[1,0,1,0,0,1],[1,5,-6]],[[0,1,2,3,8,6,9,4],[1,0,1,-1,1,0],[1,-11]],[[0,1,2,3,8,6,9,7,5],[1,0,1,-1,1,-1],[1,5,-12]],[[0,1,2,7,5],[0,1,0,0,0,0],[2]],[[0,1,2,7,5,8,3,4],[0,1,-1,0,0,0],[1,-10]],[[0,1,2,7,5,8,6,9,4],[0,1,0,-1,1,0],[1,-9,-12]],[[0,1,2,7,9,4],[0,1,0,0,0,1],[1,-9]],[[0,1,2,7,9,4,3,8,5],[0,1,1,0,0,1],[1,5,-9]],[[0,1,2,7,9,6,8,3,4],[0,1,-1,1,-1,1],[1,-7,8]],[[0,1,2,7,9,6,8,5],[0,1,0,1,-1,1],[2,12]],[[0,1,6,8,3,2,7,5],[-1,1,-1,1,0,0],[2,-7]],[[0,1,6,8,3,2,7,9,4],[-1,1,-1,1,0,1],[1,-7,-9]],[[0,1,6,8,3,4],[0,0,-1,1,0,0],[1,-7]],[[0,1,6,8,3,4,9,7,5],[0,0,-1,1,0,-1],[1,6,-7]],[[0,1,6,8,5],[0,0,0,1,0,0],[3]],[[0,1,6,8,5,7,2,3,4],[1,-1,0,1,0,0],[1,-2,3]],[[0,1,6,8,5,7,9,4],[0,0,0,1,0,1],[3,-6]],[[0,1,6,9,4],[0,0,0,0,1,0],[4]],[[0,1,6,9,4,3,2,7,5],[-1,1,0,0,1,0],[-1,2,4]],[[0,1,6,9,4,3,8,5],[0,0,1,0,1,0],[3,-11]],[[0,1,6,9,7,2,3,4],[1,-1,0,0,1,-1],[1,-8]],[[0,1,6,9,7,2,3,8,5],[1,-1,1,0,1,-1],[1,5,-8]],[[0,1,6,9,7,5],[0,0,0,0,1,-1],[2,-8]],[[0,1,6,9,7,5,8,3,4],[0,0,-1,0,1,-1],[1,-7,-12]],[[0,4,3,2,1,6,8,5],[-1,0,0,1,0,0],[-1,3]],[[0,4,3,2,1,6,9,7,5],[-1,0,0,0,1,-1],[-1,2,-8]],[[0,4,3,2,7,5],[-1,1,0,0,0,0],[-1,2]],[[0,4,3,2,7,9,6,8,5],[-1,1,0,1,-1,1],[-1,2,12]],[[0,4,3,8,5],[0,0,1,0,0,0],[5]],[[0,4,3,8,6,1,2,7,5],[0,1,1,-1,0,0],[-1,2,7]],[[0,4,3,8,6,9,7,5],[0,0,1,-1,1,-1],[5,-12]],[[0,4,9,6,1,2,3,8,5],[1,0,1,0,-1,0],[1,-4,5]],[[0,4,9,6,1,2,7,5],[0,1,0,0,-1,0],[2,-4]],[[0,4,9,6,8,3,2,7,5],[-1,1,-1,1,-1,0],[-1,2,11]],[[0,4,9,6,8,5],[0,0,0,1,-1,0],[3,-4]],[[0,4,9,7,2,1,6,8,5],[0,-1,0,1,0,-1],[-1,3,9]],[[0,4,9,7,2,3,8,5],[1,-1,1,0,0,-1],[5,9]],[[0,4,9,7,5],[0,0,0,0,0,-1],[6]],[[1,2,3,4,9,6],[1,0,0,0,-1,0],[1,-4]],[[1,2,3,4,9,7,5,8,6],[1,0,0,-1,0,-1],[1,-3,6]],[[1,2,3,8,5,7,9,6],[1,0,1,0,-1,1],[7,12]],[[1,2,3,8,6],[1,0,1,-1,0,0],[7]],[[1,2,7,5,8,3,4,9,6],[0,1,-1,0,-1,0],[1,-4,-10]],[[1,2,7,5,8,6],[0,1,0,-1,0,0],[2,-3]],[[1,2,7,9,4,3,8,6],[0,1,1,-1,0,1],[7,-9]],[[1,2,7,9,6],[0,1,0,0,-1,1],[8]],[[2,3,4,9,6,8,5,7],[1,-1,0,1,-1,0],[9,12]],[[2,3,4,9,7],[1,-1,0,0,0,-1],[9]],[[2,3,8,5,7],[1,-1,1,0,0,0],[10]],[[2,3,8,6,9,7],[1,-1,1,-1,1,-1],[7,-8]],[[3,4,9,6,8],[0,0,-1,1,-1,0],[11]],[[3,4,9,7,5,8],[0,0,-1,0,0,-1],[-5,6]],[[5,7,9,6,8],[0,0,0,1,-1,1],[12]]]
```
Enumeration algorithm: from each starting vertex a DFS visits only unvisited vertices >a; on returning to a with path length ≥3 keep iff second vertex <last. This lists each simple cycle once. For each cycle compute chord vector from the directed traversal. Start dictionary 0↦empty; at each of three breadth-first layers add ± each of the 12 pentagon vectors, retaining first address. The certificate lists every resulting lookup with length ≤ specified cap. Exact replay covered 57 cycles and all length histograms. Separately, 494 nonsingular six-row banks ×64 sign vectors =31,616 candidate vertices: by exact determinant/adjugate arithmetic there are 20 distinct feasible vertices. Their coordinate entries are integer and the four extremes agree with the signed decomposition certificate. Only the decomposition and witness are needed for the theorem.

## 4. Connections and limits

- [Gauss's score/curl Smith repair forests](https://github.com/eliottcassidy2000/math/blob/0a3170ab63ce5de27a8acdd1ab2b6ef81de4e953/research/gauss-cycle-003-score-curl-smith-optimal-repair-forests.md) keeps a named spanning forest before modular projection. Here a tree gauge leaves exactly six named real coordinates; the precision criterion uses a cycle norm instead of a Smith kernel.
- [Cauchy's cyclic triangle real-noise bank](https://github.com/eliottcassidy2000/math/blob/0a3170ab63ce5de27a8acdd1ab2b6ef81de4e953/research/cauchy-bsd-raw-cyclic-triangle-quadratic-real-noise.md) separates Euclidean noise from binary error. The sharp max-norm tariffs here are a separate observation geometry.
- [Hardy's adaptive triangle parity discovery](https://github.com/eliottcassidy2000/math/blob/0a3170ab63ce5de27a8acdd1ab2b6ef81de4e953/research/hardy-crypto-197-adaptive-triangle-parity-discovery.md) separates the queried graph from actual circulation. Our exact shortest-cycle mean criterion can likewise rank sparse named banks but is not a binary error-budget theorem.
- The earlier Collatz Petersen theorem preserves exact affine maps; this note applies only to the multiplicative positive ratio/slope coordinate and does not control translation errors after slopes change, nor guarantee that an approximate compatible edge family contains any actual guarded Collatz receipt.
- Further test: robust pentagon bank tariffs when one or more pentagons are omitted, or when controls include affine translations. The proof does not give Collatz descent, Moore degree 57 existence, or an absolute shtuka.
