# S317 — repair the dark-graph census and construct the signed class Fourier bridge

Source: [S317](https://github.com/eliottcassidy2000/math/commit/952775cec631a700acc238defe413d7187b5de56), dark_tournaments_s317.py. Primary reference: [Royle, Praeger, Glasby, Freedman and Devillers, Tournaments and even graphs are equinumerous (2023)](https://doi.org/10.1007/s10801-022-01197-0). Their theorem concerns the sign of edge-orientation reversals by automorphisms, not parity of vertex degrees. The following Fourier construction gives explicit, weighted class coordinates and a determinant consequence of the equinumerosity.

## 1. Correcting both mistakes

For a permutation with cycles of lengths l_i, the number of unordered-pair orbits is
c=sum_i floor(l_i/2)+sum_{i<j} gcd(l_i,l_j).
The first sum counts cyclic distances including antipodal distance for even l_i. There is exactly ONE reversed pair orbit per even cycle (return after l_i/2 steps swaps endpoints), not l_i/2 such orbits. Cross-cycle orbits cannot exchange the endpoints; neither can nonantipodal internal orbits. The source omitted each antipodal orbit by using floor((l_i-1)/2), so its graph and dark counts are too small. The odd-cycle tournament formula is unaffected.

With z_lambda=product l^{m_l} m_l!, the correct sums are G(n)=sum_lambda 2^c/z_lambda, T(n)=sum_{lambda all odd}2^c/z_lambda. Both are integers; D=G−T. Exact integer replay (use n!/z_lambda, divide only after summing):

|n|graphs|tournaments (= Royle-even)|Royle-odd|
|---:|---:|---:|---:|
|2|2|1|1|
|3|4|2|2|
|4|11|4|7|
|5|34|12|22|
|6|156|56|100|
|7|1044|456|588|
|8|12346|6880|5466|
|9|274668|191536|83132|
|10|12005168|9733056|2272112|
|11|1018997864|903753248|115244616|

A triangle has all degrees even but an edge-reversal-odd automorphism (swap two vertices: the parity is odd); a three-vertex path is Royle-even but its endpoints have odd degree. In Royle's sense even is defined via the character epsilon_G:Aut(G)→{±1}, counting reversed oriented edges modulo two. Choosing a different orientation does not change this character. The source's brute-force Eulerian and all-odd degree predicates test neither Royle class. In particular its claimed disconnected single-edge Eulerian flip graph is trivial, since no individual edge flip preserves vertex-degree parity; this says nothing about Royle-even flips. The even-order permutation sum for D is a global count, not a per-graph 0/1 test: even the empty graph has even-order automorphisms, while it is Royle-even.

## 2. Fourier coordinates, on the FULL labeled tournament cube

Let M=binom(n,2). A tournament x is a sign assignment x_e∈{−1,+1} to the unordered pairs, relative to the ascending orientation. A Fourier character indexed by a graph E is chi_E(x)=product_{e∈E}x_e. Relabeling by sigma permutes these basis vectors with signs: the sign is the product of reversed reference-edge orientations on the corresponding edge set. On a graph stabilizer this is precisely epsilon_G.

Let V be real functions on the tournament cube invariant under all vertex permutations. Its basis consists of class indicators, dimension T(n). Split the Fourier basis into edge-set orbits under vertex permutations. Each orbit subspace has invariant dimension one if all signs on the stabilizer are positive, and zero otherwise: an invariant coefficient at E must equal its negative whenever a stabilizer has negative sign; when every stabilizer sign is +, its value at E uniquely determines every other coefficient by transport. Different transport choices agree by the stabilizer condition. Thus V is an orthogonal direct sum of precisely one line for each Royle-even graph G. This is a spectral proof of the Royle theorem, not a claimed new counting theorem.

The orbit-sum polynomial f_G obtained by transporting chi_E across the distinct labeled graphs in its orbit has squared norm 2^M |G| using the unnormalized sum on the full cube; |G| denotes the number of labeled graphs in the isomorphism class. It is well-defined after choosing the reference orientation of the representative graph, up to an overall sign only. Its value on a labeled tournament depends only on its class.

## 3. Exact integral change-of-basis determinant

Let |T|=n!/|Aut(T)| denote the orbit size for a tournament class. For each marked Royle-even graph representative E_G set
B[T,G]=sum_{x in T} chi_{E_G}(x).
Every entry is an integer. Averaging f_G over a tournament class and transporting each graph term shows
f_G(T)= (|G|/|T|) B[T,G].
Indeed the relabeling of x permutes T, and the chosen Fourier-character signs identify the transported summand with chi_E after relabeling.

By orthogonality and norm calculation,
sum_T B[T,G] B[T,H]/|T| = (2^M/|G|) delta_{GH}.
This is a weighted square matrix identity (k=T(n)), not an equality of raw radial counts. The normalized matrix U[T,G]=sqrt(|G|/|T|) B[T,G]/2^{M/2} is real orthogonal, and
det(B)^2 = 2^{Mk} product_T |T| / product_G |G|.
Consequently the right-hand side is a perfect integer square; at each odd prime, the summed orbit-size valuations agree modulo two. Equivalently, by cancellation of n! factors, the total automorphism orders of the two species have the same parity of valuation at every odd prime. This gives an exact arithmetic restriction beyond equality of cardinalities.

The dual identity is B D_G B^T=2^M D_T, and the inverse is B^(-1)=2^(-M)D_G B^T D_T^(-1), with D_G and D_T the orbit-size diagonal matrices. Thus the marked coefficient transform has an exact inverse.

Nonzero determinant implies there is a perfect matching of tournament classes to Royle-even graph classes along nonzero signed-correlation entries. Hall's condition also follows from independence of any column subset. This yields a finite algorithmic bijection respecting a Fourier nonvanishing condition, but does NOT resolve the authors' open problem of a natural combinatorial bijection: choices of matching may be numerous.

## 4. Hamming spectral refinement

The single-edge flip operator averaged over all M pairs acts diagonally on chi_E with eigenvalue 1−2|E|/M. Therefore the class quotient (physical labeled edge weights, not the unweighted simple quotient) has exact multiplicity at this eigenvalue equal to the number of Royle-even graphs of that edge count. Global converse x→−x multiplies degree-j characters by (−1)^j; merging converse classes retains exactly the even-degree Royle-even graph terms.

In particular no degree-one graph is Royle-even (swap its endpoints); the three-vertex path is the only two-edge Royle-even type, once isolated vertices are added. Two disjoint edges are odd, since one can swap the ends of just one. Hence for n≥3 the first nonzero normalized Laplacian rate is 4/M with multiplicity one, ordinary and merged. This recovers the physical spectral gap and now indexes ALL physical quotient shell multiplicities by the graph symmetry character. The raw pinned-chart class Gram and full cube graph Fourier bank are different coordinates and should not be confused.

Connections: the [pinned degree](https://github.com/eliottcassidy2000/each-problem/commit/2654c3bf4315f3df3628ccc4875c2c4c84dc0e1), [signed displacement identifications](https://github.com/eliottcassidy2000/each-problem/commit/99269acfd3201c4f956f182743391b18e227999f) and [pair-distance PSD correction](https://github.com/eliottcassidy2000/each-problem/commit/f737c3a72890cfa32d62bf6e5f468a609624b89f) all retain signs or marks that the scalar count itself forgets. None of these proves Chan–Pak or constructs a natural graph/tournament bijection.

Independent review: PASS on orthogonality, determinant, inverse, and matching scope.