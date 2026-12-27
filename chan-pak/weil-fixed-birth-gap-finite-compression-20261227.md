# Every fixed positive Hamilton birth increment has a universal finite witness bound

Direct extension of S258 +2 and our +4 classification 22dec7ff776bfadd33a5ddc0e5b651e30d7ccfb7. We prove the finite-pattern question at arbitrary half-gap r, without a bound on the original graph order.

**Theorem.** If U=T+v is a genuine one-vertex tournament extension and H(U)−H(T)=2r>0, then T has at most r directed triangles and U at most2r. Removing the singleton strongly connected components of U preserves BOTH H(U) and H(T). The remaining extension has at most6r vertices; in particular every possible source count h for such an increment satisfies h<=(6r−1)! (also h<=(3r)! using the parent triangle bound). Thus the possible exact parent/child count pairs for any fixed r can be completely classified by a finite enumeration, no assumption about arbitrary long padding.

## Triangle charge: C(T)<=r

Use the inherited positive cut formula r=sum_{a∈X,b∉X} W_ab, with X=N^+(v), Y=V(T)−X. Let E be the original forward arcs a→b crossing X to Y, which is nonempty since r>0; every positive capacity has an actual path crossing. For each such arc e=a→b put
t_e=|N^-_X(a)|+|N^+_Y(b)|.
Every directed triangle crossing the cut contains exactly one e∈E, and its third vertex must be among those t_e choices. Thus C_cross<=sum_e t_e.

Within the directed-cut capacity there are the following distinct positive contributions:
1. Every direct crossing edge contributes H(T−{a,b})>=1.
2. Each unordered pair among the t_e eligible neighbors gives a distinct directed four-vertex crossing path using exactly e across the cut. Two predecessors in X are ordered by their original arc; two successors in Y likewise; one on each side gives predecessor→a→b→successor. There are binom(t_e,2) paths, each contributes >=1. Families for different e are disjoint because each path crosses once.
3. Fix one edge e*=a*→b*. Let C0 count triangles of T avoiding both a*,b*. The direct term for e* is at least1+2C0 by the inherited odd-cycle packing identity.
4. Let C_int count internal-shore triangles containing a* or b*. Each yields another four-vertex crossing path through e*: a*→x→y→a* supplies x→y→a*→b*, with x not an in-neighbor of a*. The dual Y argument is identical. These paths are distinct, and not among the predecessor/successor pairs in item2 because one vertex is in the wrong neighbor class.

Summing gives
r >= |E| + sum_e binom(t_e,2) + 2C0 + C_int.
For every nonnegative integer t, t<=1+binom(t,2). Hence r>=C_cross+2C0+C_int. All triangles of T are covered by C_cross, C0, C_int (the first two may overlap, which only strengthens the needed inequality). Therefore C(T)<=r. A triangle of U using v corresponds precisely to an original forward crossing edge, so C(U)=C(T)+|E|<=2r.

## Compression preserving the named birth
Every vertex of a nonsingleton strongly connected tournament belongs to a directed triangle: if an old vertex has no triangle, its incoming and outgoing shores have all edges from incoming to outgoing, so its outgoing shore cannot reach the incoming shore or the vertex. If one shore is empty the tournament is not strong either. Thus the union of all directed triangles of U contains every nontrivial SCC vertex, at most3C(U)<=6r. As r>0 v lies in a triangle and is never removed. Delete all singleton SCC vertices of U: their order factors were H=1, so odd-cycle factorization over the ordinal SCC chain preserves H(U). The same vertices are still singleton SCCs after deleting v (deletion cannot create cycles), so their removal preserves H(T) as well. The resulting pair is still a literal one-vertex extension. The parent triangle argument separately gives at most3r nontrivial SCC vertices of T and all other SCC factors equal1. This proves the stronger parent factorial bound, with no estimate on the original order. Hence for fixed r one may enumerate all tournaments up to order6r and their named deletions, not a conjectural order cutoff.

## Controls
Independent exact endpoint-subset path DP and W computation on every labelled tournament of orders2..6 and all nontrivial cuts checked C(T)<=q on 2,044,814 positive cuts; equality in 31,188 of them. The unbounded proof is the disjoint charge, not the finite check.

Cross-index: S258 endpoints/PROOF.md (positive cut), S251 geometry/PADDING_CUT_NORMAL_FORM.md (inversion cost), S257 chambers/PROOF.md (literal adjacency vs a quotient), and peer 11701024ae484718e316f245aa5ce6abbabe4e9d (named cycles retained under module reversal). Rigid paths and actual SCC compression are the missing coordinates in a scalar gap estimate. This finite theorem does not imply that the corresponding increment is feasible at every parent, nor a universal count-descent / Chan–Pak proof.
