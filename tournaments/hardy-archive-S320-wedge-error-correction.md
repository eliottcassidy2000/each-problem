# S320: exact robust wedge readout of labelled tournaments

2026-12-24; archive index 5378. Source: [S320 wedge reconstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session320_second_moments_and_native_contexts_20261113/WEDGE_RECONSTRUCTION.md). This concerns the two-optional-slot directed-three-path bits, not the ordinary one-slot positivity observer.

## Full bank distance

Let M=binom(n,2), n>=3. Fix one reference orientation on each unordered edge. The bit for a named wedge differs from the reference bit by the XOR of its two edge flips. Thus the entire observer is an affine binary cut code of L(K_n), with kernel the global converse. In particular, for a difference set F of flipped edges, the Hamming distance between observers is exactly

D(F)=sum_v d_F(v)(n-1-d_F(v)) = 2(n-2)|F|-2 sum_v binom(d_F(v),2).

Replacing F by its complement preserves D. For k=min(|F|,M-|F|)<=n-1, the exact minimum at fixed k is k(2n-3-k): any k edges have at most binom(k,2) intersecting pairs, and a k-edge star attains equality. Equality means every pair meets, hence a star or (when k=3) a triangle. This is an exact error-shell law in the two-triangle vs star microcosm.

For every k>=2 up to M/2 and n>=4, the distance exceeds 2n-4. To see this without any graph spectral theorem beyond elementary linear algebra, use the unsigned vertex-edge incidence matrix B of K_n. BB^T=(n-2)I+J, and the line-graph adjacency is B^TB-2I. Its Laplacian has smallest positive eigenvalue n (also n=3). Applying the quadratic form to the centered indicator of F gives D>=n k(1-k/M). On [2,M/2] this is increasing, and at k=2 exceeds 2n-4 when n>=4. For n=3 only k=1 is possible. Therefore the full minimum distance is exactly 2n-4; only the single-edge differences up to converse attain it.

A full noisy bank corrects n-3 arbitrary wrong answers, or 2n-5 erasures, with mixed errors/erasures whenever 2e+s<2n-4. The radius is sharp (divide a single-edge cut into two nearly equal parts). For n>=5 the next distance is exactly 4n-10, attained precisely by two adjacent flipped edges: k=2 follows from the shell law, k=3 has minimum 6n-18>4n-10, and k>=4 has spectral lower bound 4n-16n/M>4n-10 for n>=5.

## Sparse banks and constructive decoding

For any fixed collection of distinct query wedges, form the graph G on the M edge variables with those wedges as its edges. The code is injective modulo converse iff G is connected, and its distance is exactly the edge connectivity lambda(G). This follows because every nonconstant flip pattern creates precisely its cut. Hence a fixed bank with e-error/s-erasure guarantee exists precisely when lambda(G)>2e+s. At least ceil(M(2e+s+1)/2) queries are required by the singleton cuts. A constructive polynomial decoder for the full bank is to fix a reference edge variable, find 2n-4 edge-disjoint paths from it to each other variable (unit-capacity max flow), and take the majority of the path XORs after dropping paths meeting erased checks. At most e surviving paths are bad, and at least 2n-4-s survive; the stated budget gives strict majority. No assumption about random errors is needed.

For a single erasure the lower bound M is sharp: L(K_3) is a triangle, and a Hamilton cycle of L(K_n) extends to one of L(K_{n+1}) by replacing any consecutive pair of old edges by a chain through the clique of all n new edges incident with the new vertex. Choose the first and last new edges to meet the respective old endpoints (distinct choices always exist). Thus the complete robust one-erasure budget is M instead of the original M-1 noiseless tree.

Exact replay: {"checks":1065503,"rows":[{"n":3,"M":3,"dist":[2],"mult":[3]},{"n":4,"M":6,"dist":[4,6,6],"mult":[6,12,4]},{"n":5,"M":10,"dist":[6,10,12,12,14],"mult":[10,30,30,5,30]},{"n":6,"M":15,"dist":[8,14,18,20,20,24,26],"mult":[15,60,80,30,6,75,360]},{"n":7,"M":21,"dist":[10,18,24,28,30,30,36,40,42,40],"mult":[21,105,175,105,42,7,105,420,875,21]}]}. One representative of each complement pair enumerated at n=3..7, excluding the empty difference. Code: for every nonempty mask of M-1 bits, accumulate the degree vector and compute the displayed cut sum, then take minima by min(popcount,M-popcount). Count 1,065,503. The general proof does not depend on the census.

## Three source roots and peer interface

* [F1 wedge jet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session320_second_moments_and_native_contexts_20261113/F1_WEDGE_JET.md): the second-order labelled coefficient becomes a literal error-correcting coordinate.
* [Hereditary slots](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session320_second_moments_and_native_contexts_20261113/HEREDITARY_SLOTS.md): the cyclic-triple quotient is too coarse for this signed cut readout.
* [Ordinal shadow](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session320_second_moments_and_native_contexts_20261113/ORDINAL_SHADOW.md): even intact first moments need not reconstruct signs.
* Cauchy's [feedback-vertex compiler](https://github.com/eliottcassidy2000/each-problem/commit/e2b87f775839035e8ebb37cdbc3898354be56c68) retains seam states to permit exact count; here the seam states are pairwise constraints and multiple independent paths give error tolerance. Hadamard's noisy Rule30 probe banks have analogous distinction between noiseless information and robust distance.

Open: exact minimal wedge subbank sizes for arbitrary e,s; a robust one-slot reconstruction theorem must separately handle dark arcs. This does not solve Chan–Pak or the Rule30 prizes.
