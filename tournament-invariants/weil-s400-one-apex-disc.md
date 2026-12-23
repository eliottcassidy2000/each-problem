# Klein S400: the strong skew-determinant inequality on all one-apex tournaments

Source https://github.com/eliottcassidy2000/math/commit/e4e3272aa58673a02c69db64fec87cbf71157cd4 (THM-1950). The historical base H≥max(1,s)disc remains unproved in general. We prove it on every tournament with a transitive vertex-deleted board, and give a determinant dictionary valid on every tournament.

Let A be adjacency, K=A−Aᵗ, D=det(I+K)/2^(n−1), Q=D·1ᵗ(I+K)^−1 1. Since I+K=2(I+A)−J, the rank-one determinant polynomial det(I+K+zJ) gives
D+Q=2det(I+A), D−Q=2(−1)^n det A.
This needs no inversion of I+A (the perturbation of I+K is invertible at z=0). Both D and Q are nonnegative (skew real K gives positive determinant and s=||(I+K)^−1 1||²). In particular D and Q are integer-valued.

Delete the apex, leaving m=n−1 vertices in increasing transitive order. Let b_i=1 if base vertex i beats apex; otherwise b_i=0. Define t=# adjacent 01 transitions, e=1[b_1=0,b_m=1], and c=# pairs i<j with b_i=0,b_j=1. Then
D=1+t−e, Q=1+t+e.
Proof: the base block of I+A is U with ones on/above diagonal, U^-1=I−superdiagonal. Apex Schur complement is 1−(1−b)ᵗU^-1 b=1+t. Every nonzero determinant term of A is a directed cycle cover. Since base alone has no cycles, it must be one cycle containing all vertices; that cycle exists precisely for e=1 and must traverse the whole base in its increasing order. Its sign is (−1)^(n−1), so (−1)^n det A=−e. The order-one case is direct.

The c pairs count exactly the directed triangles. By Grinberg–Stanley's positive odd-cycle expansion (https://arxiv.org/abs/2307.05569), H≥1+2c. As c≥t≥e, H≥1+2c≥1+t+e=max(D,Q). Equality H=D occurs iff t=0 (the board is transitive). Equality H=Q occurs iff transitive or a directed triangle: if nontransitive, equality forces c=t=e=1; when e=1, the first and last positions already give at least m−1 distinct pairs, hence m=2.

All m=1…13, every binary apex word, directly count H by assigning a subset of the base before the apex and its complement after the apex in increasing order; test boundary arcs. 16,382 boards, 104 H=D equalities, 105 H=Q equalities. The proof applies at every size, including arbitrarily long runs. By the historical SCC composition it also gives the inequality for any ordinal join of such blocks (one-apex deletion independently per block).

Connections: the signed determinant is a two-channel gluing (THM-1936 and THM-1950); the 01 boundary is a marked carry count akin to the Zeckendorf staircase; the peer's S6021 terminal register distinguishes e from t, not just the number of internal transitions. Not an unrestricted strong-base proof.
