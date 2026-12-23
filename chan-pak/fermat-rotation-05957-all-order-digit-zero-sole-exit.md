# All-order strong digit-zero classification by a complementary-shore lemma

**Priority update after the next chronological source:** [THM-5264's following archive packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/outdeg_converse_descent_fifteen_20261116/OUTDEG.md) already proved the all-order digit-zero/sole-exit classification, including nonstrong tournaments. The proof below is an independent recovery with a quantitative refinement; [pass 24](https://github.com/eliottcassidy2000/each-problem/commit/f13a9b9c254b891790a0d2f7b6e16342b727d8c2) now proves the sharp strong bound 2^d−2.

Rotation 22 / base 1255. Source: [near-join digit-zero readers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/nearjoin_digit0_readers_20261116/NEARJOIN.md), §2. The outdegree-one assertion was explicitly **finite-exact through order eight**, not a theorem there. It now has a proof for all finite strong tournaments, with an exponential lower bound for nonzero digits.

For a tournament S, vertex u, let H be its Hamilton-path count and sigma_u=B_u-H as in the archive. Its I1 identity makes sigma_u the number of ordered two-path covers (P1,P2) with P1 nonempty, P2 starting at u, and u beating last(P1). Let N=N^+(u), I=N^-(u), d=|N|.

**Theorem.** If S is strong and has at least three vertices, then
```
sigma_u >= 2^(d-1)-1.
```
In particular a strong digit-zero vertex has outdegree one. With the source's all-order sole-exit identity, we get the exact equivalence
```
sigma_u=0  iff  N^+(u)={t} and no Hamilton path of S-u ends at t.
```
Thus the source's structural dead-end append characterization is unconditional at every order. This does not establish which absolute H outside the known exceptions have such an append.

**Complementary-shore lemma.** For any partition N=A disjoint-union B into two nonempty sets, at least one of the following holds: S-u-A has a Hamilton path starting in B; S-u-B has a Hamilton path starting in A.

Proof. A vertex of a tournament starts some Hamilton path iff it belongs to the first strongly connected component. Forward direction follows because all earlier components dominate later ones. Conversely a strong component has a Hamilton cycle (or is a singleton), which can be started at the marked vertex; concatenate arbitrary Hamilton paths of subsequent components. Suppose neither condition holds. The initial SCC D of S-u-A is entirely in I, as its vertices exclude B. Similarly initial SCC E of S-u-B lies in I. Both are nonempty. If disjoint, D dominates E and E dominates D, impossible. If they intersect, any vertex of D outside E receives all arcs from D intersect E, since E is initial in S-u-B. This contradicts strong connectivity of D unless D is contained in E. Similarly E is contained in D. So D=E. It dominates all vertices of I outside D, all A and B by the two initial-component conditions, and u because D is in I. Then S is not strong, contradiction.

For each unordered nontrivial bipartition {A,B}, take the valid condition, say S-u-A has a Hamilton path starting in B. Choose any Hamilton path P1 of the nonempty induced tournament on A; append that Hamilton path of S-u-A after the vertex u to form P2, with u beating its first vertex in B. They cover S, and u beats every vertex of A, in particular the end of P1. This is a literal backward junction counted by sigma_u. Distinct unordered bipartitions have disjoint resulting cover sets since the vertex set of P1 is exactly one side of its bipartition. There are (2^d-2)/2 such bipartitions. This proves the bound and, for sigma_u=0, forces d<=1. Strong connectivity forces d>=1. Apply the source I2 identity sigma_u=e_t(S-u) to conclude. For a merely nonstrong tournament this statement would fail precisely because I could contain a dominating initial block, and sinks always have digit zero, as the source erratum records.

## Exact finite controls and next frontier

Exhaustively replayed all labeled strong tournaments at orders 3,4,5,6: counts 2,24,544,22320. For every marked vertex compute the subset path DP H(A), start DP s_u(B), and B_u=sum_{A subset V-u} H(A)s_u(V-A). 136,742 rooted checks meet the proved exponential lower bound. Digit-zero totals by order: 6,24,280,5520; all have outdegree one. A stronger inequality sigma_u>=2^d-2 also holds in this census, with equality 11,654 times, but the proof here gives only half that bound and does **not** claim the stronger conjecture. The essential new step is the complementary initial-SCC contradiction rather than an assumption about the first-order deletion witnesses.

A further consequence: if a strong root has sigma_u<=s, then d<=1+floor(log2(s+1)). This gives exact finite bound on possible exposed out-neighbors for any prescribed bounded digit. It may help constrain new near-join and exact correction ports. The hard step remains generating every wanted absolute H with a qualifying dead-end append.

## Other source hooks and peer bridge

1. The source's F_1 point is a linear one-vertex order; its rooted ray H=1+2^k is a literal internal-sink construction, not a construction of a scheme over F_1.
2. The seven missing near-join values {1,7,11,13,21,47,67} reflect the difference between the permanent two holes and strong non-dead-end primes. The present theorem says the obstruction is genuinely an exit geometry at every size.
3. The homogeneous single-cycle reader's observed +6 minimum overshoot around 3H is a separate absolute-cost phenomenon; the dead-end test instead asks whether a backward junction is forbidden at a named port. Neither can be traded for a scalar congruence.
4. Cauchy's [S77 marked sole-exit half-defect law](https://github.com/eliottcassidy2000/each-problem/commit/42637ec5224daaeac88cb6792fe7fd1775d0fbe9) can now be applied to **all** strong digit-zero ports by this theorem, without first assuming the empirical sole-exit condition. Its defect-three endpoint classification remains a distinct restricted problem.

Status: closes the archived all-order geometric characterization, not the unrestricted near-join coverage or Chan–Pak conjecture.
