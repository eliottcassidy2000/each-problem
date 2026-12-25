# Transfer 811 — exact spectrum of the weighted tournament flip chain

Source opus:2026-03-16:S90df, [archive](https://github.com/eliottcassidy2000/math/commit/19e340ec76dd35faba2fd1b85918712e1425ed04) computes the symmetric oriented flip-count matrix F and normalized transition T on isomorphism classes. F is symmetric BEFORE normalization (reversing the marked arc gives a bijection), while the normalized chain is reversible with stationary mass proportional to the labeled class size. Here is an all-order spectrum and exact spectral endpoints, rather than a fit to n<=5.

Put N=binom(n,2). On the labeled cube of arc signs x_{ij}=-x_{ji}∈{±1}, physical uniform single-arc reversal acts on the Walsh monomial χ_E=∏_(i<j,{i,j}∈E) x_{ij} with eigenvalue 1−2|E|/N. Relabeling acts on these monomials by signed permutations of edge-supports E. The Markov operator commutes with relabeling, and its restriction to invariant functions is the quotient transition matrix T (via class functions, with stationary class weight).

For each unlabeled simple graph E of k edges on the n sites (isolates included), its orbit of Walsh monomials contributes exactly one invariant dimension iff every automorphism of E has sign + on its oriented edge product; otherwise zero. Proof: the coefficient at one representative forces every other coefficient along its signed orbit. Consistency is exactly triviality of the stabilizer character; then one free coefficient exists. Thus the complete eigenvalue multiplicity of 1−2k/N is the number of these admissible support types. This is a representation-theoretic finite count, not a graph spectrum guessed from the degree sequence.

## Exact lowest and highest nontrivial grades

For n>=3, degree one is absent (swap the ends of its only edge). Degree two is present in exactly one support type, a wedge (center fixed, swapping leaves preserves its product with both arcs pointed out of the center); a disjoint pair of edges is inadmissible by endpoint swap. Hence the largest nonconstant algebraic eigenvalue is 1−4/N, simple.

Write E as complement of a simple graph B of missing edges. The sign of a permutation on the full oriented-edge product is its ordinary permutation sign (the Vandermonde sign). Thus the stabilizer condition of E is that ordinary vertex sign equals its edge-product sign on B. If B has two isolates, swapping them is odd but contributes no edge reversal to B, so E is inadmissible. Consequently B has at most one isolate and at least floor(n/2) edges. This bound is attained by B being a matching covering all but at most one vertex: its automorphisms permute the pair-blocks (each block transposition is even on vertices) and independently swap endpoints (odd both on vertices and on its edge product), with the lone isolate fixed. Hence E is admissible. The highest admitted grade is exactly N−floor(n/2), and smallest algebraic eigenvalue is
 -1+2 floor(n/2)/N.
In particular the quotient has no eigenvalue −1 despite the labeled cube's period two, so the nonlazy class chain is aperiodic. For n>=4 its absolute spectral gap is exactly 4/N; for n=3 it is 2/N. These exact endpoints do not determine all mixing metrics or a sharp total-variation cutoff.

## Independent exact spectrum census

Enumerate all simple edge support masks for n=3..6, mark their permutation orbits, and reject an orbit iff a stabilizing permutation reverses the canonical orientation of an odd number of its edges. The multiplicities indexed from degree 0 to N are:
n=3: [1,0,1,0]
n=4: [1,0,1,1,1,0,0]
n=5: [1,0,1,1,4,1,3,0,1,0,0]
n=6: [1,0,1,1,5,5,10,8,12,6,4,2,1,0,0,0].
The sums are exactly 2,4,12,56 (isomorphism-class counts). These are the eigenvalues of the row-normalized chain, not the raw symmetric F or the unweighted simple metagraph. The spectral chain argument independently checks the all-order endpoint claims.

Three historical lenses:
- [Walsh even-block correction](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) uses degree-two support for typical Hamilton fluctuations; here the entire class function space has the exact grade decomposition.
- [Mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) distinguishes signed stabilizers from raw support counts.
- [Flagged metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0) keeps the operation before quotienting.
The peer's [all-order H-drift law](https://github.com/eliottcassidy2000/each-problem/commit/827c7dc0fb4270dd789e3885bec2007b4ff9bcd3) uses the even grades of the Hamilton observer. This result is for every isomorphism-invariant observable, including odd grades that Hamilton count may not see. No Hamilton extremum or Chan–Pak conjecture follows.
