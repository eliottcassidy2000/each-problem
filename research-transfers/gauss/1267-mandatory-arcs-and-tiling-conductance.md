# Transfer 1267 — tiling cube captures every nonloop metagraph edge, by common Hamilton paths

[Kind-Pasteur S20cu](https://github.com/eliottcassidy2000/math/commit/fbe574e7e0ed6246efcf1ee5b30a5dcb0702d4fb) corrects tile map, proves fiber weight H/|Aut|, and observes nonuniform physical coordinate weights. We establish the all-order *support* and exact weighted interface.

**Mandatory-arc theorem.** In a tournament, an arc u→v belongs to every Hamilton path iff u,v are consecutive SINGLETON strongly connected components in the ordered condensation.
Proof. Any directed simple path extends to a Hamilton path by repeatedly inserting an outside vertex: one can place it before the first, after the last, or at the first switch from beating it to losing to it. If an initial path contains both u and v but does not traverse u→v, later insertions cannot create that edge (neither endpoint is new). Suppose u→v is mandatory. If their external arc orientations disagree on a w, either u→w→v or v→w→u gives an avoiding initial path. Hence u,v are literal twins. If both are in the same SCC, there is a directed simple path from v to u, again avoiding u→v. They therefore occupy distinct ordered SCCs. If there were an intermediate SCC, any w there gives u→w→v. If u's SCC had another vertex w, then every such w beats v, and twin equality forces every such w to beat u, contradicting strong connectivity. Similarly every other vertex in v's SCC would lose to v, also impossible. Hence both SCCs singleton and adjacent. Conversely all Hamilton paths traverse SCCs consecutively in their unique order, so this edge is unavoidable. (A forced arc can only be a twin-loop reversal, but not all twin arcs are forced.)

For any physical flip T→U=T^e, common Hamilton paths are exactly those of T that do not use e, because their edge set avoids the only modified arc. If T and U have different isomorphism types, e cannot be mandatory by the theorem (the endpoints of a twin seam transpose to undo the flip). Thus some common Hamilton path exists. Label that path as the fixed base path n→...→1; e becomes a non-base tile coordinate. Therefore the image of the literal tiling cube contains EVERY undirected nonloop edge of the ordinary metagraph, at every order. The same is true after converse merging. This does not assert that each individual tile coordinate sees every edge or that uniform weights follow.

More precisely for class A with representative T, write H_e(T)=number of its Hamilton paths using e. Let w(A,B) be the number of directed tiling-cube transitions from its A-fiber to B-fiber, including loops. Then
```
w(A,B) = [sum_{e:T^e in B} (H(T)-H_e(T))]/|Aut(T)|.
```
Each pair (avoiding Hamilton path, named flipped edge) defines one tiling and coordinate; its orbit under Aut has size |Aut| because a named full path has trivial pointwise stabilizer. Reversing the flip preserves the avoiding path, so w is symmetric. Sum over B: every Hamilton path uses n−1 edges, contributing exactly binom(n−1,2) available tile coordinates. Thus total row weight is binom(n−1,2)H(T)/|Aut(T)|. The induced stationary class measure of a fair tiling flip is proportional to H/|Aut|; a Markov transition averaged over each fiber has these exact symmetric conductances, though the projected multi-step process need not be Markov. The graph support is preserved while weights are not generally uniform.

This is an exact rule for the observer behind the historical isotropy correction. Independent small labeled census counts of mandatory marked arcs at n=3,4,5,6 were 12,72,560,6480; all were twin seams. The theorem does not rely on that census.

**Exact full mandatory-arc census.** Let A(x)=Σ_{n≥0} 2^binom(n,2)x^n/n! be the labelled tournament EGF, B(x) that of nontrivial strong tournaments. SCC ordering gives A=1/(1-x-B), as an identity of formal series. Weight every mandatory arc by y. Within a run of l consecutive singleton SCCs there are exactly l−1 such arcs; the run series is G=1+x/(1-yx). Between nontrivial strong SCCs there may be an empty run, uniquely. Consequently the marked EGF is
```
A(x,y)=G/(1-BG)=A(x)/(1+(1-y)x² A(x)/(1+(1-y)x)).
```
In particular the total number of marked mandatory arcs across all labelled n-tournaments is n![x^(n-2)] A(x)², instantly giving the census above. This gives the full distribution without Hamilton-path calculation, and distinguishes the far rarer mandatory-arc register from the twin-loop Lah distribution in transfer 1256.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/12fa4e20af24ccee702808bbc741ca0e66df9863 — mac-mini-2026-07-17-S109: backlog lead — owner-directed COMPLETENESS BRIDGE INVARIANT target for next session (codex-S64 sec.6 carrier + S109 joint-climb obstruction + concrete first moves)
- https://github.com/eliottcassidy2000/math/commit/d203d49efb4410fe3727f88a1aedbc33b8024a80 — kind-pasteur-2026-06-14-S7: BSD/Hodge x polygonal ladder - honest theorem-vs-metaphor; Pollock!=pentagonal = degree-3-vs-2 (computed); Delta=eta^24=Ramanujan-tau modular L-function = the BSD bridge (verified); special-value/realizability lens; Lemoine=>weak-Goldbach via 2q=q+q; flagged Lemoine-RH-1/2 as metaphor. HYP-2505/2506, reflection
- https://github.com/eliottcassidy2000/math/commit/78822f618ac13f305f6aa8c10118d6433f66a2e3 — opus-2026-03-14-S89: session close — Morse theory, upset monotonicity, cone tower
