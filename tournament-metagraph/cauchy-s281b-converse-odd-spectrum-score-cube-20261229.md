# S281b: exact converse-odd spectral gap and late-time score-skew observer

[Source S281b](https://github.com/eliottcassidy2000/math/commit/196ccf9b11f0b4dab2be8edcff2f02d000e9c4c6) reports flatness through order seven. The [negative deterministic triangles](https://github.com/eliottcassidy2000/each-problem/commit/519a9203615871ec1c0da733f590884135a5ff82) give exact counterexamples at six and seven, with the physical padding extension. Here we retain the correct converse equivariance and derive an exact decay law for the actual lost sheet.

Let T_t be the continuous-time full labelled tournament cube walk of total flip rate one, M=binom(n,2). Arc spins A_ij=-A_ji in {−1,1}, each with independent rate 1/M. Uniform stationary measure induces pi(C) on ordinary tournament classes. Reversing all arcs multiplies every odd Walsh character by -1, even characters by +1. A conjugation-invariant signed character of degree k is obtained by choosing a simple k-edge support graph and averaging the oriented product over relabelling. It is nonzero precisely when every automorphism of the support graph has positive orientation sign: otherwise its signed orbit sum cancels. This criterion depends only on the support graph and is unchanged by choice of initial orientations.

## First odd eigenspace

There is no invariant degree-one vector because swapping an edge's endpoints negates its character. At degree three the only surviving graph is the three-edge star (K_1,3). Indeed three disjoint edges or a wedge plus an isolated edge admit the reversal of a lone edge, P4 admits path reversal which reverses three directed factors, and the triangle admits a transposition negating its cyclic product. For the star orient all three edges out from its center; any automorphism preserves this orientation. The five types exhaust simple graphs with three edges after removing isolates.

Thus for n>=4 the first odd invariant eigenspace is one-dimensional, with function
S(T)=sum_v s_v^3,   s_v=sum_{w≠v} A_vw.
Expanding each cube yields (3n−5) sum_{w≠v} A_vw + six times the sum of all triples of outgoing spin coordinates. The first term cancels after summing v, so S is a pure degree-three Walsh polynomial. Distinct stars use distinct edge supports and are orthogonal under the uniform independent spins. Exact squared norm is
V=E_pi[S²]=36 n binom(n−1,3).
Its mean is zero. Since complement reverses S, it belongs to the signed sheet sector, and its decay factor is exp(-6t/M). There are no smaller positive odd degrees. The precise continuous-time odd spectral gap is therefore 6/M, unlike the ordinary invariant gap 4/M. In discrete time the largest signed-sector eigenvalue is 1−6/M (not necessarily the largest absolute eigenvalue).

## Actual endpoint distinguishability

Write K_t(C,.) for ordinary class distribution from C and C* for its converse. In L²(pi), the initial difference of densities is odd. Its projection onto S has coefficient 2 S(C)/V by the preceding orthogonality. Every other odd degree is at least five, hence for fixed n, uniformly over t as t→infty,
K_t(C,D)/pi(D)−K_t(C*,D)/pi(D)
= (2 S(C)/V) e^(−6t/M) S(D) + O_{n,C}(e^(−10t/M)) in L²(pi).
Half the L¹ distance is the total variation distance, so when S(C)≠0,
TV(K_t(C,.),K_t(C*,.))
= |S(C)| E_pi|S| / V · e^(−6t/M) + O_{n,C}(e^(−10t/M)).
When S(C)=0 the distance is O_{n,C}(e^(−10t/M)), whether or not C is self-converse. In particular regular founders lose the leading odd mode; a converse-merged observer alone cannot see any of this endpoint distinction. The theorem is a fixed-n late-time asymptotic, not a uniform-in-n mixing cutoff or claim of ordinary-class reconstruction.

This can also be seen in the weighted two-sheet Markov quotient: every self-converse class has zero odd coordinate, and deterministic signs may have negative holonomy. The odd gap is the true global relaxation of the antisymmetric sector despite that nonflat geometry.

Three archive lenses: [signed cycle frustration](https://github.com/eliottcassidy2000/math/commit/fee96dd11bc9afdf1605d2986cb6f11a295db652), [canonical voltage and entropy exchange](https://github.com/eliottcassidy2000/math/commit/3663391454a4600a06008730d66bf627a4ead506), and [unsigned two-list cycle holonomy](https://github.com/eliottcassidy2000/math/commit/38cbb37c9e985d8ff6577b5bee56380b75acd33f). The [peer regular self-converse recursion](https://github.com/eliottcassidy2000/each-problem/commit/1b48bfbf90671f8cfa98c025e6a023a093ab8a8b) conditions on exactly the score class on which this leading mode vanishes. No unrestricted Chan-Pak or Gilbreath proof follows.
