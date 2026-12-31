# Position-uniform non-Hamiltonian cancellation fails; sharp degree-one classification

Weil chronological transfer 821, frozen index 53: [kind-pasteur S25c](https://github.com/eliottcassidy2000/math/commit/8a9dfdf6e8970a23394f79d5a743aeb7a9610ea4). Read both actual scripts and the session log/broadcast copies. They conjecture that position-uniform tournaments have NONHAM=0, and report earlier checks through order 13. The order-21 Cayley counterexample in [transfer 819](https://github.com/eliottcassidy2000/proven-conjectures/commit/4b484acd61e532a18a6c02d6a9277473399bb100) now resolves that conjecture negatively. Here we give the exact missing-edge value, derive its flow obstruction, and characterize all position-uniform or scalar-transfer tournaments having a degree-one vertex. This also explains the 40 nonregular examples hidden among the source's 64 labeled order-five position-uniform boards.

## 1. The first conjectured implication is false

Define P_{v,k} as the number of directed Hamilton paths with vertex v in position k (zero-based). Vertex-transitivity makes each P_{v,k}=H/n, since the group acts on paths and every path has exactly one vertex per position. Thus the genuine nonabelian order-21 Cayley tournament from transfer 819 is position-uniform; H=123243699996963 and H/21=5868747618903. Its connection set contains step 1, so 0→1 and 1→0 is a missing directed arc. In the source's decomposition every valid complementary split pair with junction 1→0 is NONHAM, so NONHAM(1,0)=M_10=M_01=49,949,199. This is an explicit refutation, not merely a gap in the proof chain. The earlier tests on cyclic or Paley boards were positive because those are abelian Cayley tournaments, not because of position uniformity alone. The source's label Paley13 is also potentially imprecise (quadratic residues mod13 are not skew); the exact genuine skew connection condition must always be checked.

Even at order five the stronger claim in the first script that all valid split pairs concatenate to Hamilton paths fails. Take outgoing masks [16,9,3,5,14] (bit j means arc to j). At missing arc 0→1 there are valid split pairs P=(4,2,0),Q=(1,3) (sign +1), and P=(4,3,2,0),Q=(1) (sign -1). Neither concatenation is a path, yet their signed contributions cancel. This example has H=15, all position entries 3 and M=3I. Signed cancellation is genuinely different from absence.

## 2. Exact circulation register behind the false implication

Let C_k(a,b) count Hamilton paths with a,b consecutive in positions k,k+1. Set W=Σ_{k=0}^{n-2}(-1)^k C_k, supported only on actual directed arcs. Write d_a=M_aa, B_a=P_{a,0}, E_a=P_{a,n-1}. Then
```
M=diag(d)+W+W^T,
NONHAM(a,b)=W(b,a) for a≠b,
Σ_b W(a,b)=d_a-(-1)^(n-1) E_a,
Σ_a W(a,b)=B_b-d_b.
```
For the first identity use literal cut-and-join at an existing arc and the proven transfer symmetry, exactly as in transfer 819. The second holds because each unordered pair has exactly one actual arc. The last two follow by summing consecutive counts before collecting alternating signs. Hence for odd-order position-uniform boards, W has zero row and column sums. It lies in the ordinary signed cycle space of the bipartite graph B(T) on two copies (tail and head) of V with an edge for each actual arc. Its zero margins do NOT imply zero individual edge entries. At order 21 the displayed nonzero value supplies a realized cycle-space defect.

For min indegree and outdegree at least two, B(T) is connected. Proof: label each vertex x by (i,j) where its tail copy is in component i and its head copy is in j. Arcs require tail component equal head component. No off-diagonal type (i,j), i≠j, can repeat because the two distinct vertices then have neither permitted arc. If disconnected and a diagonal type (i,i) occurs, every vertex with tail component j≠i must have head component i (to connect to that diagonal vertex), giving at most one vertex in L_j; impossible since every head in component j has indegree≥2. Thus every type off-diagonal. For any different components i,j the tail bank L_i has ≥2 members, hence one with head not in j. It follows every vertex of L_j must have head in i. Again L_j would repeat an off-diagonal type, impossible. This proves connectivity. Consequently the dimension of the signed zero-margin register is binom(n,2)-2n+1 for n≥5 under these degree hypotheses. For a regular VT tournament this gives the appropriate bipartite-cycle rather than a scalar margin dimension. The dimension is an upper bound on a linear ambient register, NOT a claim that arbitrary such W arises physically.

Even n position uniform is impossible at every order: Rédei's oddness theorem (or odd cycle packing identity, H=1 mod 2) forces H odd, whereas uniform positions require n|H. An even-order scalar transfer would have to be zero by trace=0, impossible since the off-diagonal sum is 2H>0. In odd order, scalarity implies endpoint balance B_a=E_a from the row identity. It also implies strong connectivity: in a nonsingleton ordered SCC decomposition, a path starting in the first SCC cannot end there, so at least one start count there is positive and the corresponding end count is zero. Position uniform similarly implies strong connectivity because every vertex occurs as a start. This observation will be used below.

## 3. All-order degree-one reduction and exact classification

Theorem. If a tournament T has a vertex of outdegree one or indegree one, then position uniformity or scalar transfer at odd order can occur only for the directed triangle or the cyclic blow-up C3[C3,1,1] (up to isomorphism). Both examples have the two properties. In particular every position-uniform or scalar-transfer tournament of order ≥7 has min indegree,outdegree≥2. We prove this without assuming vertex-transitivity.

### Uniform-position case

By converse it suffices to take a with unique out-neighbor b. If T is position-uniform, it is strong. Every Hamilton path in which a is not last has b next; uniform position implies conversely that every occurrence of b not first is preceded immediately by a (position by position all H/n slots are exhausted).

If b has an in-neighbor c≠a, it has some out-neighbor d because strong. The directed path c,b,d extends to a Hamilton path of T-a preserving its vertex order: insert each outside vertex at a position where its incident arcs allow insertion (if neither endpoint insertion works, crossing along the path supplies one). In particular b stays internal. Append a to the resulting path, since its last vertex is not b and every vertex other than b beats a. This is a Hamilton path of T with b not first and no a before it, contradiction. Therefore b has indegree exactly one. Put B=T-{a,b}; all its vertices beat a, b beats all its vertices, and a→b. This is the cyclic three-block form B→a→b→B.

Write m=|B|=n-2. For 0≤k≤m put R_k=Σ_{S⊆B,|S|=k} H(B[S])H(B\S), with H(empty)=1. Every path with adjacent a,b has form P,a,b,Q, where the two B segments are independently valid; their count at a-position k is R_k. Nonadjacent a,b force b first and a last, giving H(B) such paths. Hence
```
P_a=(R_0,...,R_m,H(B)),
H(T)=H(B)+Σ_k R_k.
```
All R_k≥H(B) by cutting any actual B Hamilton path; R_0=R_m=H(B). Uniformity iff the a-position counts all equal H(B) is a necessary condition for full uniformity. In particular R_1=H(B).

In [transfer 820](https://github.com/eliottcassidy2000/proven-conjectures/commit/4402b66dd9cbc7cb3219b68e1e4b7e2ea0e274b2) the hook polynomial satisfies (1+t)h_B(t)=R_B(t)=ΣR_k t^k, by coloring each singleton or odd cycle of the OCF independently left or right. Therefore R_1=H(B) iff the second hook coefficient h_{(m-1,1)} (or its conjugate) vanishes. Equivalently no permutation starts with one reversed arc and then follows T on all remaining adjacent pairs.

This coefficient is strictly positive for every tournament B of order m≥4. If B has ≥2 SCCs, its hook polynomial has the factor (1+t)^(c-1) multiplying nonnegative-coefficient hook polynomials with positive constants, so the linear coefficient is positive. If B is strong, a cycle of length m-1 exists by classical [Moon pancyclicity](https://doi.org/10.4153/CMB-1966-038-7). Let x be the omitted vertex; it has an in-neighbor y on that cycle. Start at x, take the reverse arc x,y (as y beats x), then follow the cycle opened at y through all remaining vertices. This is a permutation counted by that hook coefficient. Thus only m=1 or m=3 cyclic can remain at odd m. For B singleton or directed triangle R_k=H(B) for all k; a,b have uniform positions. Rotation within B and the fact that each position has the same total H also force each B vertex uniform. The two small matrices are scalar by direct enumeration (C3 has I, C3[C3,1,1] has 3I). QED uniform case.

### Scalar-transfer case

Assume M=dI, odd order, hence d=H/n and B_a=E_a for all vertices; T is strong. With unique outgoing neighbor b of a, the signed adjacency W is zero: M off-diagonal=0 and each unordered pair has only one possible orientation in W. The endpoint balance alone implies B_a=E_a, but to force b's indegree we need a finer count. We can use n odd and the position identity d_a, plus the degree-one constraint:
```
B_a = P_{a,0}, E_a=P_{a,n-1}, 
d_b = Σ_{k=0}^{n-1}(-1)^k P_{b,k}.
```
More direct: every path containing a followed by b is counted by W_ab. Paths not using a→b have a last. For such paths b can be any position. If b first these are H(B) paths; if b internal they exist whenever b has another in-neighbor by the insertion argument above. For scalarity we can force their absence via positive counts, without relying on signed cancellation: **the number B_a equals H(T-a starting at b)**, while the number E_a equals the number of all Hamilton paths of T-a ending anywhere except b. Let J be paths on T-a with b internal. The paths starting at b and ending at b are disjoint for size≥2. Then E_a=B_a+J. B_a=E_a forces J=0, so b has indegree one, as in the previous insertion argument. Hence B→a→b→B exactly.

In the block form, R_k=R_(m-k) and m odd. Consequently d_a=Σ_k(-1)^k R_k+(-1)^(m+1)H(B)=H(B). Scalarity then requires H(T)=(m+2)H(B); each R_k≥H(B) forces each equal. The same hook argument gives m=1 or cyclic m=3, proving the theorem without inferring full position uniformity from the diagonal alone.

## 4. Exact replay and scope

Enumerated all labelings of T at n=3 and5 by direct directed path DFS, building the position matrix and signed adjacency matrix, then comparing uniform and scalar properties. n=3 gives 2 labeled uniform/scalar boards; n=5 gives 64 each (24 regular and 40 copies of C3[C3,1,1], multiplicity 5!/3=40). An independent 100,000 deterministic n=7 board sample yielded 48 uniform/scalar, no discrepancy in that sample; this is not exhaustive. RNG seed 821, unsigned 32-bit recurrence state=1664525 state+1013904223 mod 2^32; take the low 21 bits. For every labeled B of sizes m=1,2,3,4,5 (1099 total), constructed the block tournament and checked H(T)=H(B)+ΣR and every a-position value by literal paths; the counts of uniform/scalar instances were 1,0,2,0,0 respectively. The order-21 counterexample is certified separately exactly by subset DP and group action; no minimum order claim.

Archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [outdegree versus inclusion](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2). Shannon's [one-apex Hamilton spectrum](https://github.com/eliottcassidy2000/each-problem/commit/3fc009ed341742685e237db34352e72954e30f84) prices a named adjacency block rather than aggregate regularity, similarly to the two singleton apexes forced here. This is a complete degree-one classification and a counterexample to the archived NONHAM conjecture; no classification of all high-degree scalar boards, nor Chan–Pak solution.
