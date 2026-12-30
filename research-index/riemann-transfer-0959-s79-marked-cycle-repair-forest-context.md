# Transfer 959 (S79) — the Hamilton-cycle observer was not invariant; exact marked repair and forest-polynomial contextual algebra

Pinned source: [death-star S79](https://github.com/eliottcassidy2000/math/commit/cf8b11acb62f7be88d22025474f449afc401c3ce), full zoo code, census, and procedural generation grammar. This pass corrects the literal computed observer and fills the proposed ordinal-sum operation column.

## 1. The census's hamcyc field is not a Hamilton-cycle count

The source initializes dp[1<<v][v]=1 for ALL vertices v, then claims the sum dp[full][v] over v→0 fixes the start to 0. It does not. Let h_w be the number of Hamilton paths ending at w, and C the number of directed Hamilton cycles up to rotation. The actual observed value at marked vertex i is
`B_i=Σ_(w→i) h_w=(A^T h)_i`.
The actual cycle count C uses a separate DP with only dp[1<<i][i]=1 and closes back to i. It is independent of i, unlike B_i.

There is an exact all-order correction:
`B_i=d_i^- C + Σ_(P nonclosable Hamilton path) 1[last(P)→i]`.
Here "closable" means the last vertex beats the first. Every Hamilton cycle gives exactly n distinct path rotations. The rotations whose last vertex beats i are exactly the d_i^- rotations cut after one of the in-neighbors of i. Conversely every closable Hamilton path belongs to exactly one Hamilton cycle. This proves the formula and the lower bound B_i≥d_i^- C.

In a strong tournament, C>0 by Camion and d_i^-≥1. **B_i=C iff d_i^-=1.** Necessity follows immediately from the lower bound when d_i^-≥2. For sufficiency, let w be the unique predecessor i can have. Every path ending at w must place i first, because no other vertex can precede i and w is last. Thus every counted path closes, with exactly one rotation of each Hamilton cycle. This is an exact marked classification, not a near-regular heuristic.

For a nonstrong tournament, write its canonical ordered SCCs T1→...→Tt, with terminal component S=Tt. All Hamilton paths have the unique SCC split and end in S. Therefore B_i=0 outside S, and inside S it is H(T1)...H(T_(t−1)) B_i(S); true C=0. If S is a singleton then all B_i=0. Otherwise all its vertices have a positive B_i, since each in-neighbor can be a terminal path vertex by a Hamilton cycle of S. These formulas classify precisely when the faulty field agrees with the true one even without strong connectivity.

Another useful exact read: B_i counts a spanning path with a marked arc from its last vertex back to i. Adding that arc makes a directed suffix cycle, with a prefix path on the complement. Thus
`B_i=C+Σ_(proper directed cycles Q through i) Σ_(u outside Q,u→i) h_u(T[V\Q])`.
A cycle has its marked starting point i, so the orientation fixes the terminal predecessor. This named path-cycle seam is the missing observer in the atlas; it is not recovered from the unmarked total C.

### Exact replay

All 33,864 labelled tournaments of orders 3–6, plus orders 1–2, by integer DP. The table reports true counts and labelled-board counts with erroneous hamcyc at root0, and those whose B_i varies with label.

| n | actual Hamilton cycle frequency (C: count) | B_0≠C | B_i nonconstant |
|---:|---|---:|---:|
|3|0:6, 1:2|0|0|
|4|0:40, 1:24|18|32|
|5|0:480, 1:360, 2:144, 3:40|512|680|
|6|0:10448, 1:5760, 2:3600, 3:6000, 4:4320, 5:2640|22040|26624|

The source's purported n≤6 spectrum [0,...,24,27] was a spectrum of B_0, not C. The real maximum at n=6 is 5, not 27. The inequalities involving this field therefore cannot simply transfer to Hamilton cycles. The old "full invariant-vector profile" also contains this label sensitivity and cannot be treated as an unlabelled fingerprint. All 33,867 exact tests verified the stated strong-case equality law.

## 2. The exact ordinal-sum contextual profile of rooted forests

Source S79 asks for an ordinal-sum law and a Paley arborescence formula. Both scalar laws already exist a day earlier in [THM-1460/S132](https://github.com/eliottcassidy2000/math/commit/b03097a122e5a1be9465ca8d663eb0e054960ff6); credit them. The following adds contextual completeness and a one-query inverse.

Let L_T=D_in−A, and P_T(X)=det(XI+L_T). Its linear coefficient a_T=P_T'(0) is the total number of spanning out-arborescences. By adjoining an auxiliary root with an edge of weight X to each site, the matrix-tree theorem says P_T(X) is literally the rooted-forest generating polynomial: each forest with k components contributes X^k. All coefficients are nonnegative integers. At X=1 each of n vertices has at most n choices of parent (other vertices or root), hence P_T(1)≤n^n. This includes all coefficients, no determinant cancellation bound needed.

For tournament ordinal sum U⊕T, |U|=m, its in-Laplacian is block upper triangular with diagonal L_U and mI+L_T. Thus
`P_(U⊕T)(X)=P_U(X)P_T(X+m),quad a_(U⊕T)=a_U P_T(m).`
For a named root i∈U the same minor expansion gives a_i(U⊕T)=a_i(U)P_T(m), while for i∈T it is zero, since a root in T cannot reach U. This refines the old unmarked scalar law.

**Context theorem.** At fixed order n, equality of P_T is necessary and sufficient for equality of total arborescence counts in every ordinal context R⊕T⊕S. Sufficiency follows by the shifted product identity, including the case of either empty context. Necessity already holds for only transitive prefixes U_m, because a(U_m)=(m−1)! and a(U_m⊕T)/(m−1)!=P_T(m). Any n−2 distinct positive integer lengths determine the profile: the monic leading coefficient, the trace coefficient n(n−1)/2, and the zero constant term are already fixed. The difference is degree at most n−2 with zero constant, so n−2 further distinct positive roots force zero. For n≤2 the profile is already fixed.

Even ONE physical context suffices if its length is enormous: take M=n^n+1 and use prefix U_M. The integer a(U_M⊕T)/(M−1)!=P_T(M) has a base-M expansion whose digits are exactly all forest coefficients, since each is ≤P_T(1)≤n^n<M. Thus the scalar query in a sufficiently large known context reads exactly the whole profile. This is a tradeoff between number of queries and physical prefix size, not an efficient small-board decoder. No converse from P_T to H is asserted.

For any doubly regular strong tournament of order q (not only Paley),
`P_D(X)=X[X²+qX+q(q+1)/4]^((q−1)/2)`,
because on the zero-sum space its adjacency roots are (-1±i sqrt(q))/2 and its indegree is (q−1)/2. Consequently on the whole [three-eigenvalue sector](https://github.com/eliottcassidy2000/each-problem/commit/a67508a76f568bcf8522aa378dea8608f4d90d1d), an ordered join of t equal-size DRT SCCs has
`P_T(X)=Π_(j=0)^(t−1) P_D(X+jq)`.
The root forest polynomial is fixed by q,t independent of the child isomorphism types. Nine exact symbolic polynomial checks at q=3,7,11 and t=1,2,3 pass.

## 3. A strict relaxation threshold

The archive's H≤a_T is correct by inclusion of Hamilton paths into rooted out-arborescences. Equality actually holds EXACTLY for n≤2 or the directed 3-cycle. For n≥4 choose a vertex of maximum outdegree in the source SCC. It reaches the whole tournament, and has at least (n−1)/2 outgoing neighbors on average over that SCC (inside mean (s−1)/2 plus n−s from outside). Choose two outgoing arcs at that root, then extend this initial rooted tree to a spanning tree by repeatedly adding one new reachable vertex along an arc from the current tree; reachability makes the process possible. It has a branching root, so is not a Hamilton path. For n=3 the transitive tournament also has a branching tree, while C3 has precisely one path tree per root and no branching tree. This proves strictness independently of an enumerated ratio.

## Archive and peer connections

- [Literal endpoint cut tests versus Hamilton packet](https://github.com/eliottcassidy2000/math/commit/802ab69a5c82f075139d8414636d51fc314bc16c): the S79 error is an equally literal lost closing condition. Its suffix-cycle decomposition keeps the actual return edge.
- [S132 arborescence relaxation and scalar ordinal shift](https://github.com/eliottcassidy2000/math/commit/b03097a122e5a1be9465ca8d663eb0e054960ff6): the new contextual profile and one-prefix digit read are consequences that need the entire polynomial rather than one scalar.
- [Rooted Vandermonde moment for Laplacian twins](https://github.com/eliottcassidy2000/math/commit/b065c766bc5f5e6dfde1e09727132196db322135): contextual completeness is only for unmarked ordinal arborescences, not for arbitrary named ternary substitutions.
- [Peer finite exclusion of H=7,21](https://github.com/eliottcassidy2000/each-problem/commit/e48fec1dab24489a64352007b6e1a48242c18515): exact horizon and marked cycle counts must use actual cycles rather than the B_i observer. Its exclusion argument does not prove all other odds occur.
The forest-polynomial digit observer offers a specific alternative to the [peer shell-count collision problem](https://github.com/eliottcassidy2000/each-problem/commit/2b4eb4445762f4655cdb5cd999a44f6594dee0ec), but we have not proved that it separates all such families or a small physical query suffices. No global Chan–Pak implication is asserted.
