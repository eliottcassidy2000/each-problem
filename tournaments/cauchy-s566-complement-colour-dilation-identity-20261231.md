# S566 transfer: exact complement-colour dilation for directed and undirected structures

Actual source [S566 simple-graph complement engine](https://github.com/eliottcassidy2000/math/commit/430e71f3f371a411573769a9d1914189cf04195c). Its handoff explicitly asks about arc-complement digraphs. The pair-orbit count has a clean all-q generalization and a two-family identity at q=2.

Let D_m(A,V) count isomorphism classes of complete loopless *ordered-pair colour arrays* on m labels with A possible colours per ordered pair and V possible vertex colours, all independent. Equivalently a coloured digraph where every directed arc slot is assigned a symbol. For arbitrary partition lambda of m into r parts d_i, let G=sum_(i<j)gcd(d_i,d_j) and z the centralizer order. Then
    D_m(A,V)=sum A^(m-r+2G) V^r/z.
Within each cycle d_i the d_i-1 nonzero directed distances are ordered-pair orbits; between cycles the two directions give twice the gcd. Vertex colours are constant on cycles.

## Directed global cyclic complement
Let QDir_q(n) count isomorphism classes of q-colour ordered-pair arrays invariant under applying the global q-cycle to every colour simultaneously (q>=2, no loops; q=2 is ordinary digraph arc complement). A commuting colour shift on the isomorphism-class quotient is counted by the twisted Burnside sum over permutations composed with the shift: each invariant class contributes exactly n! fixed graph/permutation incidences. For every orbit of ordered pairs under the permutation the length must be divisible by q, else the global colour shift has no fixed colour. Thus every vertex cycle of length >1 is a multiple of q (its directed distance orbits have length exactly the cycle size), and at most one fixed vertex can occur. Conversely these types work, because all between-cycle orbit lengths are least common multiples. Consequently QDir_q(n)=0 unless n=qm+epsilon, epsilon in {0,1} (the empty and single-vertex cases have count1). At admissible orders the permutation types are q d_i plus epsilon singleton. Their pair orbit count is qm-r+2qG+2epsilon*r and the centralizer factor is q^r z. Cancellation gives the exact identity
    QDir_q(qm+epsilon) = D_m(q^q, q^(q-2+2epsilon)).

## Undirected global cyclic complement, even q
Let QUnd_q(n) be the analogous invariant isomorphism-class count for q-colour unordered pairs. For q even, every nontrivial cycle has length divisible by q from its ordinary distance orbit (or directly from the antipodal orbit for length2); it must therefore be even. Its antipodal orbit additionally requires half the cycle length divisible by q. Hence only types 2q d_i plus epsilon singleton occur, with epsilon in {0,1}; these are sufficient. The unordered-pair orbit count is qm+2qG+epsilon*r, and denominator (2q)^r z. Thus
    QUnd_q(2qm+epsilon) = D_m(q^q, q^(q-1+epsilon)/2).
The vertex colour count is always integral since q is positive even. Outside the two admissible residues the count is zero. For odd q there are additional odd cycle types, so this second formula is explicitly not claimed.

## Binary complement bridge
Take q=2. Then
    QUnd_2(4m) = QDir_2(2m) = D_m(4,1),
    QUnd_2(4m+1) = D_m(4,2),
    QDir_2(2m+1) = D_m(4,4).
This is a precise scaling between undirected self-complementary graphs and globally arc-complementary digraphs, not between undirected complement and directed *converse*. In particular the direct source's corrected A000171(13)=5600 is D_3(4,2), and A000171(12)=720 is D_3(4,1)=QDir_2(6). The latter equality between orders 4m and 2m holds for all m, not just the finite source table.

Sixty exact partition checks for q=2,3,4,5,6 and n<=14 compared the original orbit-divisibility sum to the reduced D formula (undirected only for even q). For q=2 the undirected admissible orders 0,1,4,5,8,9,12,13 give 1,1,1,2,10,36,720,5600. This is enumerative equality from twisted Burnside; unlike the tournament anti-involution gauge, no unmarked canonical pairing is asserted for general graph automorphism groups.

Archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [Lucas/Mersenne separated returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [divisor symmetry chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa). Contrast the [S565 direction monodromy](https://github.com/eliottcassidy2000/each-problem/commit/11b22f6d0265c70b38f313f8bcd3049db7374a3c): the global cyclic colour shift now measures full orbit length rather than only the endpoint-swap parity.
