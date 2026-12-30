# Transfer 426 — the algebraic quarter quotient has an exact odd-girth and spectral law

Source [KPS 2026-07-01 S16](https://github.com/eliottcassidy2000/math/commit/0f9a4f5a065b02cf26b2031210fb983c6c1e21b4), named index 2708. The archive correctly distinguishes the geometric one-fold half-tiling from the algebraic Klein-four quotient, but does not specify its single-cell flip geometry. We do so here. The new graph is not the converse-merged complement-line metagraph, and its blue subset has a different connectivity question.

Let m=binom(n-1,2), f=floor((n-1)/2), p=(m-f)/2. Reflection s fixes f coordinates and exchanges p pairs; c flips every coordinate. Let G be the quotient of the ordinary m-cube by <s,c>, with an edge precisely when some one-bit flip joins the orbits (retain a loop if such a flip stays in an orbit). For weighted adjacency use the equitable quotient operator: the entry from orbit O to O' counts the number of single-bit choices at any representative of O landing in O'. The source's orbit count is (2^m+2^(f+p))/4 for n>=4.

## Exact geometry

G has diameter floor(m/2), since quotient distance is min of the Hamming distances to the four possible lifts. The upper bound is supplied by c, and equality occurs between the all-zero orbit and any word of weight floor(m/2), as s preserves weight.

If m is even, both s and c preserve parity and G is bipartite. If m is odd, f is also odd, and the odd girth is exactly f (with loops counted as length one). In fact, any closed quotient walk can be lifted successively to an ordinary cube path starting at x and ending at one of x,sx,cx,csx. Odd length requires cx or csx. The corresponding Hamming distances are m and f+2q, where q is the number of reflection pairs whose two bits in x are equal. Therefore at least f flips are required. Conversely choose unequal bits on every exchanged pair, so cs acts only by complementing the f fixed coordinates; flip those coordinates successively, and the resulting quotient path returns in f steps. For f>=3 no intermediate repeats: its paired coordinates did not change, and only identity or cs can preserve that paired word (p>0), with cs flipping all f. When f=1 this is a loop. Consequently the odd girth is 3 at n=7,8; 5 at n=11,12; 7 at n=15,16; and so on. This supplies an exact 3 to 5 transition in the algebraic quotient, not a Moore graph existence claim.

For odd f>=3 the number of shortest (unoriented) odd cycles is
\[
2^{p+f-3}(f-1)!.
\]
Equality in the lower bound forces every reflection pair to be unequal and every fixed coordinate to be flipped exactly once. Unequal pair words modulo global complement have 2^(p-1) possibilities. For any such fixed paired word, the induced subgraph using only fixed-coordinate flips is the folded f-cube (cs identifies complementary fixed words). It has 2^(f-1) vertices, each with f! oriented closed walks of length f obtained by permuting the directions; division by 2f counts unoriented cycles. All shortest odd cycles are in these components, so multiplying gives the formula. At n=7 this is exactly 128 triangles.

## Spectral law (weighted equitable adjacency, not the unweighted matrix)

The ordinary hypercube Walsh characters χ_A are eigenvectors with eigenvalue m−2|A|. Under c their sign is (-1)^|A|, so odd |A| disappear from the invariant subspace. Reflection permutes the indices A. A reflection-fixed k-subset is a choice of fixed coordinates and full exchanged pairs, counted by [z^k](1+z)^f(1+z²)^p. Thus the quotient eigenvalues and multiplicities are exactly
\[
\lambda_k=m-2k,\qquad
\mu_k=\tfrac12\left[\binom mk+[z^k](1+z)^f(1+z^2)^p\right]\quad(k\text{ even}).
\]
No eigenvalue appears for odd k. This is the orthogonal projection to invariant Walsh vectors (reflection-pair orbit sums plus fixed characters); the quotient operator is conjugate to the restriction to that invariant subspace, including multiplicities. For n>=4 the top nonconstant eigenvalue is m−4 and its multiplicity is (binom(m,2)+binom(f,2)+p)/2. When m odd the bottom is −m+2 with multiplicity (m+f)/2=f+p, so the walk has absolute nontrivial spectral gap 2/m (positive-side gap 4/m). When m even the bottom is −m and the walk has period two, consistent with the bipartite law. At n=4 the only nontrivial eigenvalue is −1, multiplicity 2. These are spectral statements for the actual labeled flip quotient, not ordinary undirected adjacency of the complement-line graph or the tournament isomorphism metagraph.

## Blue stratum versus the archived blue spine

The s-fixed orbits have pair words with both bits equal. A single-cell flip that stays in this stratum must flip a fixed coordinate. For p>=1, choose the common value in each exchanged pair, quotient that pair-word by simultaneous complement, and choose one representative. It leaves f fixed bits free: each component is an ordinary Q_f, and there are exactly 2^(p-1) components. Thus the induced single-flip blue stratum is disconnected already at n=5 (two 4-cycles), then eight 4-cycles at n=6, then thirty-two 3-cubes at n=7. The S16 blue-spine connectivity is about a different graph (complement pairing on SC tournament classes); our result does not contradict it or settle its unrestricted connectivity. To connect these single-flip strata one needs pair flips or excursions through black orbits.

## Replay

Literal enumeration of all 8+64+1024+32768=33,864 full words at n=4..7, taking orbit minima, then enumerating one-bit neighbors produces:
|n|m|f|p|orbit count|loops|triangles|blue-component count × size|
|---:|---:|---:|---:|---:|---:|---:|---|
|4|3|1|1|3|1|1|1 × 2|
|5|6|2|2|20|0|0|2 × 4|
|6|10|2|4|272|0|0|8 × 4|
|7|15|3|6|8320|0|128|32 × 8|

The n=7 weighted spectral multiplicities, descending eigenvalues 15,11,7,3,-1,-5,-9,-13, are 1,57,699,2535,3255,1527,237,9. Enumerating every reflection-fixed subset by cardinality independently gives these values. To replay the graph, compute s by reflecting each free cell (i,j) to (n-1-j,n-1-i), canon(x)=min(x,cx,sx,csx), and for every canonical x tabulate canon(x XOR 2^i) for all i<m. Count triangles by three increasing orbit ids and connected components of s-fixed orbit ids. Every count above is deterministic and integer-exact.

Archive connections (read sources): [Gauss disk prime-transport metagraph](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/gauss_disk_two_metagraphs_20261208/README.md) separates the shortest odd return from other choices of geometric adjacency; [Lagrange odd-folded-square-sum shapes](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/lagrange_square_sum_odd_folded_cube_shape_law_20261211.md) realizes the folded factor using a common Gaussian norm; [binary Cayley direction budget](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/lovasz_binary_cayley_exact_hamilton_direction_budget_20261211.md) retains actual generator directions. [Weil's exact random-board endpoint-sector mass](https://github.com/eliottcassidy2000/each-problem/commit/dc0d546d9bd4b4baa7c9a46257a0f868d56a682b) is an independent Walsh-side example where physical conditioning changes the visible sector. Here c-invariance kills odd Walsh degrees exactly while s merges equal-even-degree characters. No general Hamilton, Chan–Pak or Hardy proof follows.
