# S185 transfer: two scalar ports compose the entire tournament pencil, but do not reconstruct orientation

## Sources and scope
Boxeph's [THM-1760](https://github.com/eliottcassidy2000/math/blob/3c877506ef58c141631693763197f34de1f9477f/01-canon/theorems/THM-1760-the-tournament-pencil-three-faces-functional-equation.md) proves the score/spectrum/forest pencil, complement equation, ordinal sum, and order-seven joint census. Its [S183 referee correction](https://github.com/eliottcassidy2000/math/commit/511a6b35817b8d295fdf612b6bc1accaeeff17f2) distinguishes vanishing leading term from full odd germ and endpoint-truncated exponential scale; preserve this distinction here too. The [rooted size-change atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) motivates retaining a literal module port. The [degree-six cospectral pair](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) shows why named endpoints can read more than a spectrum. The [Petersen marking tower](https://github.com/eliottcassidy2000/each-problem/commit/2c37f5489bd2522d43f41b1c6fea73913aeb895d) similarly separates two rational unordered/outer-marked covers from a genuinely obstructed inner ordering; analogy only.

## Exact substitution theorem
Use row-outgoing adjacency A, indegree diagonal D, M=det B where B=tI+uD-vA, S=1^T adj(B)1. Let F(t,u,v,z)=det(B+zJ)=M+zS.

Replace each vertex i of any base tournament Q by an internal tournament T_i of size n_i, cross arcs uniform according to Q. Let h_i=sum_{j: j→i} n_j, and evaluate M_i,S_i on T_i at (t+uh_i,u,v). Then

    F_{Q[T_i]}(t,u,v,z)
      = det_{i,j}( delta_ij M_i + (z-v A_Q(i,j)) S_j ).

In particular (M,S) is an exact compositional register under arbitrary nonuniform tournament substitution, not merely ordinal sums. Proof: write B+zJ = D_block + U(zJ_Q-vA_Q)U^T, where U has the all-ones indicator of each fiber as column. D_block has diagonal blocks B_i evaluated at the shifted t; U^T D_block^{-1} U = diag(S_i/M_i). Sylvester determinant identity followed by multiplying the columns by M_i yields the asserted polynomial identity over Q(t,u,v,z); hence it remains true at every singular specialization and modulo every prime. No assumption of invertibility at the evaluation point is needed.

For T⊕V the result is M=M_T M_V' and S=S_T M_V'+M_T S_V'+v S_T S_V', with prime meaning t↦t+u|T|. Thus P=M+vS has the same shifted multiplicative law as M. Set w=t+u(n−1)+v. Under converse, M_op(t,u,v)=P_T(w,−u,−v) and P_op(t,u,v)=M_T(w,−u,−v): the complement equation is literally a swap of two scalar multiplicative lines. This also follows directly from F_op(t,u,v,z)=F_T(w,−u,−v,z−v) and coefficient comparison.

Exact test: 300 signed integer parameter evaluations, arbitrary base sizes 1..5 and fiber sizes 1..4, determinant via integer Bareiss, no mismatches (including singular specializations). Replay pseudocode: build random Q and T_i, compute det of B_i and det(B_i+J)-det(B_i) for S_i; construct inflated adjacency by uniform off-diagonal blocks and direct shifted pencil plus zJ; compare its determinant with the small displayed matrix.

## A permanent limit of this register
Every regular tournament T of odd order n=2m+1 has D=mI and B1=(t+(u−v)m)1; therefore S=n M/(t+(u−v)m). T and T^op have the same M by transpose and hence the same S. They also have the same sorted rooted arborescence vector: the Eulerian Laplacian has vanishing row and column sums, strong connectivity makes its adjugate a constant multiple of J, and the common coefficient of t in the Laplacian pencil determines that constant. H(T)=H(T^op) by reversal of paths. Thus no such fingerprint can separate a regular tournament from its nonisomorphic converse.

Here is an explicit order-11 witness, rows listing out-neighbors (0-based):
0: 1,3,4,5,7
1: 2,3,4,5,6
2: 0,3,4,5,6
3: 4,5,7,8,10
4: 5,6,7,8,9
5: 6,7,8,9,10
6: 0,3,7,8,9
7: 1,2,8,9,10
8: 0,1,2,9,10
9: 0,1,2,3,10
10: 0,1,2,4,6

Each row/column sum is 5. The multiset of pairs of sorted induced out-neighborhood and in-neighborhood score sequences for T is

    01234/12223 (twice), 11134/02233, 11224/11233,
    11233/01333, 11233/11233, 11233/12223 (twice),
    12223/01234 (twice), 22222/11233.

For its converse this multiset is instead
    01234/12223 (twice), 11134/11233, 11224/01333,
    11233/02233, 11233/11233, 11233/22222,
    12223/01234 (twice), 12223/11233 (twice).
In particular T has a regular out-neighborhood on five vertices and the converse has none. Direct score sequence test verifies nonisomorphism, without a canonicalization assertion. No minimal-order claim. Regular tournaments are strong: if a nonempty proper SCC prefix sends every cross arc outward, its mean outdegree exceeds m.

This extends to every order 11b for positive odd b: substitute the same cyclic interval regular b-vertex tournament in each vertex. The intervals are self-converse, so the two lifts are converses; their regularity and fingerprint equality follow as before. In an out-neighborhood of any vertex, the internal part (b−1)/2 vertices dominates all five external fibers; its local scores are at least 5b. The external scores are exactly b*d+(b−1)/2 with d the founder out-neighborhood scores; they are strictly below 5b. Therefore the founder's out-neighborhood score sequence is recovered from its lifted neighborhood score multiset (divide each of the five multiplicities by b). The witness distinction survives. The same argument works for b=1 with empty internal part.

This refutes all-order ordinary isomorphism completeness of (M,S, sorted rooted arborescences,H); it does NOT refute completeness after quotienting by global converse. The next target is two regular cospectral nonconverse boards with equal Hamilton counts and then a named port repair. It does not claim a Chan–Pak extremal result. Separately the source's leaf log-concavity census remains a conjecture.
