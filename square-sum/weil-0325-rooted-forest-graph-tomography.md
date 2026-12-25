# S125 transfer 325/5415: exact rooted-forest graph tomography and missing-pair Smith bank

[Source S125 rooted forest Green response](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session125_rooted_forest_numeration_20261031/PROOFS.md). The graph is a finite labelled simple undirected graph; the proof does not reconstruct Hamiltonian tours from a single forest count.

## 1. Single-apex tomography

Let A=I+L(G), R=det A, J=adj A. For each vertex u query the rooted-forest count L_u after attaching a new leaf at u. For a pair u,v query P_uv after adjoining one new vertex adjacent exactly to u,v. The archived Schur formula gives
 d_u=J_uu=L_u-2R,
 R P_uv=3R^2+2R(d_u+d_v)+d_u d_v-2R J_uv-J_uv^2.
In particular
 (R+J_uv)^2=4R^2+2R(d_u+d_v)+d_u d_v-R P_uv.
This is an exact *integer square* condition on the responses; J_uv is its nonnegative square root minus R. To see the sign, A^{-1} is entrywise nonnegative (the minimum-coordinate maximum principle for Ax=e_v: a negative minimum forces the corresponding entry of Ax negative). Also A1=1, so J1=R1. These facts hold for disconnected graphs as well. Thus the full labelled graph is recovered from R and the single/pair queries by recovering J, then A=R J^{-1} and the adjacency offdiagonal.

## 2. Exactly which pair queries can be omitted by row constraints

Let M be the graph on the old labels with edges precisely the withheld pair queries. All other offdiagonal entries of J are known. Each root equation J1=R1 supplies the sum of the unknown J_uv on incident edges of M. The coefficient matrix is the unsigned vertex-edge incidence matrix of M.

It is injective on edge variables over Q iff each connected component is a tree (including isolated sites) or unicyclic with an odd cycle. Proof: a row vector in the left kernel has x_u+x_v=0 on every edge. On a connected bipartite component this gives a one-dimensional left kernel, on a nonbipartite component it gives zero. A connected graph with k sites has at least k-1 edges; comparing edge number with the rank k-1 or k yields exactly the stated classification. A more constructive proof peels leaf equations and then solves the cycle. An odd cycle's remaining unsigned incidence matrix has determinant plus/minus 2; for a tree the independent pivots are all units. Thus the nonunit *integral* Smith bank for a family of such missing graphs is exactly one factor 2 per odd-unicyclic component. A tree imposes one signed consistency equation; an odd cycle imposes one parity constraint before its unique integral solution. This is a statement about the incidence linear recovery, not a necessity theorem for all graph-specific nonlinear reconstruction: other conditions, e.g. A's integrality and its determinant, can constrain null directions.

For n>=3 choose M to be a triangle with every remaining vertex a leaf attached to the triangle's third vertex. Then |E(M)|=n; the missing entries are recovered by leaf sums followed by the three triangle equations. Exactly n single-apex leaf queries and binomial(n,2)-n pair queries suffice, a total of binomial(n,2) counted births besides the known R. For n=3 only the three leaf births are needed; n=1,2 are trivial directly from R. This is full exact graph recovery, not the assertion that n is a minimal universal black-box query budget.

## 3. Exact certificate

All 1,096 labeled graphs of orders 3,4,5 were checked using integer Bareiss determinants of the actual augmented graph. 10,648 retained single/pair reads (plus known R) and 5,400 withheld entries recovered by row equations. Each withheld entry agreed with its independently evaluated pair-apex response, and A J=R I was checked. The reconstruction does not rely on numerical quadratic-root choices.

Replay algorithm (BigInt or arbitrary precision):
1. For every labelled graph build integer A and use fraction-free elimination for R.
2. Evaluate det(I+L(G+leaf_u)) to get d_u, and det(I+L(G+apex adjacency {u,v})) for each retained pair to get J_uv by exact integer square root. Check perfect-square and nonnegative result.
3. Omit edges {0,1},{0,2},{1,2} and {2,k} for k>=3. From each k>=3 recover J_{2k} using R minus known row entries. Let q_i=R minus known row entries at i=0,1,2. Then J_01=(q_0+q_1-q_2)/2, J_02=q_0-J_01, J_12=q_1-J_01.
4. Independently evaluate each omitted pair-apex determinant and compare its root. Verify A J=R I exactly.

The marked missing-pair geometry determines whether row-completion alone recovers the Green matrix. It is a new finite readout extension of the archived Schur identity, not a claim about square-sum Hamiltonian extension, unrestricted Ramsey, or tournament path homology.
