# Transfer 1264 — a genuine source–sink apex is never a self-loop

Source [Opus S247 apex factorial claim](https://github.com/eliottcassidy2000/math/commit/8db9846f58a19dbe9734abe736fe211d9ed9d7f0). It asserts a positive factorial count of source–sink return self-loops. Literally interpreted with an actual source and sink, this is false at every n≥3: the return makes the entire tournament strong. For a mere physical first/last spine-coordinate arc the labeled self-return law is instead [transfer 1261](https://github.com/eliottcassidy2000/each-problem/commit/e86076fd531f008bf95c391715b3d138be8c003e). These two meanings of apex must not be collapsed.

**Exact source–sink wrapper.** Let U be any tournament on m≥1 vertices (H(empty)=1), and T be the ordinal sum x→U→y with x→y. Reverse x→y to y→x to obtain W. Then

H(W)=H(U)+Σ_{S⊆U}H(U[S])H(U\S) ≥ (m+2)H(U).

Equality holds precisely for m=1 or U the directed triangle. In particular W is never isomorphic or converse-isomorphic to T. The strict lower bound for all other U is structural, not an expansion in conjectural cycle moments.

Proof: W is strong since x reaches all U, all U reach y, and y returns to x. Any old directed Hamilton path survives: x must be first and y last if the return is not used, giving exactly H(U). Every new path uses the return consecutively as (P_S,y,x,P_{U\S}), where P_S and P_{U\S} are freely chosen Hamilton paths on complementary vertex subsets, including empty paths; cross-arcs to/from the anchors are all correct. Thus the sum is exact, agreeing with the [positive squarefree wrapper formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798550684591729?thread_ts=1797987000.299619&cid=C0CR5PHT4LR) of Ramanujan.

Each Hamilton path of U has m+1 ways to split into a prefix and complementary suffix. Distinct paths or cuts produce distinct ordered two-path covers, since concatenation restores the path and sizes restore the cut. Hence the sum is at least (m+1)H(U). Equality holds iff every ordered complementary two-path cover concatenates to a directed Hamilton path, i.e. all their nonempty joins are valid.

If U is not strong and m≥2, choose v in its last SCC and an ordinary Hamilton path on U−v beginning in its first SCC. The pair with singleton v first cannot concatenate across this backwards intercomponent join. If U is strong with m≥4, it has a directed cycle on m−1 vertices: start from a directed triangle, and extend a cycle C of length k<m. An outside vertex seeing C in both directions can be inserted between adjacent cycle vertices; otherwise outside vertices partition into dominators A and dominated B, both nonempty by strength, and some b→a with b∈B,a∈A exists by strength. Replace any cycle vertex by the consecutive pair b,a to extend by one. This proves a cycle of length m−1 and hence a vertex v whose deletion is strong. The v has an inneighbor a in U−v because U is strong. Rotate that deletion's Hamilton cycle to begin with a; the ordered cover with singleton v first has invalid join v→a. Thus strict inequality in every such case. For m=1 all covers trivially concatenate. For a directed triangle the two nonempty subsets have sizes one and two; each directed two-site path joins to/from the singleton because the triangle closes a directed cycle. Hence equality holds exactly in the stated two cases.

**Exact finite replay:** All labeled cores through m=5; compute H of every induced subset by endpoint dynamic programming, then the formula. Table (m,min ratio numerator/denominator, number attaining the min, number attaining the equality lower bound):
1, 3/1, 1, 1
2, 5/1, 2, 0
3, 15/3, 2, 2
4, 37/5, 24, 0
5, 123/15, 40, 0
The ratio bound is not claimed optimal as a function of m beyond the classified equality cases.

Three archive lenses: [large-multiple dodge](https://github.com/eliottcassidy2000/math/commit/2456d9dc099a8fc2c8296575f292cb3bcdfc12dc) separates a universal reduction from smaller residual witnesses; [projective-plane covering vs Eisenstein identity](https://github.com/eliottcassidy2000/math/commit/615e60b9417c216dd2adfe599c6bc4ffd6d3793a) distinguishes a trivial scalar inequality from the actual covering question; [S247 apex bridge itself](https://github.com/eliottcassidy2000/math/commit/8db9846f58a19dbe9734abe736fe211d9ed9d7f0) now has the literal physical meaning corrected. [Lagrange strong-input query wrapper](https://github.com/eliottcassidy2000/each-problem/commit/d6d0bd7f71f052119f24c6ae1188d0fc8e8f8b14) likewise prices specific exterior contacts rather than treating source/sink and arbitrary marked endpoints as interchangeable.

Scope: full source-sink return count and equality classification; no universal height descent or Chan–Pak claim.
