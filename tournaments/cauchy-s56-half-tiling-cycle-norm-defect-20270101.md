# The half-tiling's characteristic-two cycle-space norm defect

Transfer codex:2026-06-20:S56 (next 2294/5407). Actual [source session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53240) and [half-tiling script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/half_tiling_recursion_codex_s56.py) read. The archived half-count H_n=floor((n-1)^2/4) counts each reflection orbit of free chord cells once, retaining the fixed line. It is not itself a cycle-space dimension; the difference has an exact named boundary correction.

## Theorem (marked Hamilton spine, parity-preserving chord flips)
Fix a path through the labeled vertices 1,...,n. Free chords E are unordered {i,j} with j-i>=2. Let R reflect i to n+1-i, on vertices and chords. Over F2 let K=ker(partial:F2^E→F2^V), where partial(ij)=e_i+e_j. Thus K is the space of chord flips preserving every vertex's score parity while retaining the spine. R acts on K. Put m=floor(n/2). For n>=4,
```
dim K^R = floor((n-1)^2/4)-m.
dim K^R/(1+R)K = { m       if n=2m+1 (n>=5),
                  { m-2     if n=2m   (n>=4).
```
Even n: the quotient is canonically the even-weight binary space on the m-1 free fixed-line chords. Odd n>=5: the quotient is canonically the full binary space on the m free fixed-line chords. The coordinate map in both cases is literal restriction to fixed-line chords (not an arbitrary abstract splitting). At n=2,3 both K and the quotient vanish.

## Proof
Reflection-invariant chord vectors are arbitrary orbit coefficients. Identify symmetric vertex vectors of total coordinate sum zero with F2^m, using the m reflected vertex pairs. In odd order the central coordinate is necessarily zero. A fixed-line chord contributes its own unit vector. An orbit of two chords connecting distinct vertex pairs contributes e_i+e_j. In odd order a two-chord orbit through the central vertex contributes e_i.

Every pair of distinct reflected vertex pair labels is connected by a two-chord orbit: choose a chord from the smaller-index left vertex to the other pair's right vertex, and its reflection. The cross distance is at least two (including the innermost and next pair). Hence two-chord orbits span the even-weight subspace W of F2^m; in even order they cannot leave it. In odd order n>=5 an outer pair has legal chords to the central vertex, supplying a unit vector, so their image is all F2^m. For even n>=4 at least one of the m-1 free fixed-line chords supplies a unit vector outside W. Therefore the invariant absolute incidence rank is m in both parities. Subtract this from the archived orbit-cell count H_n.

Now restrict a vector z in K^R to fixed-line chords. Any norm (1+R)y, y in K, vanishes there. Conversely if z has no fixed-line component, choose one representative from each selected two-chord orbit to make y0 with (1+R)y0=z. Then partial y0 is symmetric because partial z=0. Its total coordinate sum is zero, so it lies in the invariant boundary image just proved. Take an invariant u with partial u=partial y0. Then y=y0+u lies in K and (1+R)y=z. Thus the kernel of the fixed-line coordinate map is exactly the norm image.

To realize fixed-line labels, their boundary must be canceled by the two-chord orbits. In odd order their image is all F2^m, so every fixed-line vector works; in even order their image is W, so precisely the even-weight choices work. This proves the canonical quotient. The small n=2,3 cases are immediate from the empty or single-edge chord graph.

For an additional check, the free chord graph is connected for n>=4, so dim K=binom(n-1,2)-n+1. The rank-nullity identity dim K^R/(1+R)K=2dim K^R-dim K agrees with the explicit marked quotient. The cycles here preserve scores mod 2, NOT each exact integer score, and this is not a Hamilton-path count recurrence.

## Exact independent replay
Constructed literal chord incidence columns as binary bitsets. Grouped by reflected endpoints and computed F2 ranks by XOR elimination for all n=2,...,40. Results (n, H, invariant incidence rank, paired-only incidence rank, invariant cycle dimension, fixed-line quotient dimension):
```
2,0,0,0,0,0
3,1,1,0,0,0
4,2,2,1,0,0
5,4,2,2,2,2
6,6,3,2,3,1
7,9,3,3,6,3
8,12,4,3,8,2
9,16,4,4,12,4
10,20,5,4,15,3
11,25,5,5,20,5
12,30,6,5,24,4
```
All 39 orders agree. The fixed-line deficit is characteristic two; a free permutation action on the input columns is not enough to justify splitting a constrained fixed/coinvariant cycle module.

Archive cross-links: [S56 parity recurrence](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/half_tiling_recursion_codex_s56.py), [even-order cut/cycle failure](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [rooted path constraints and free actions](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb). The latter is a complementary root-moving-boundary warning, not an identification of the two chain complexes.
