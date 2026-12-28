# Transfer 337 — tight even-palette exterior is impossible for every even q≥6

Source: [Opus 2026-10-16 S38, THM-4661](https://github.com/eliottcassidy2000/math/commit/6b7eecb78afab6e2056e6cf424616234a97e8a58), chronological index 4982.

**Proved, in the source odd-degree carrier setting.** For every even q≥6 any old q-colouring extends over at most 1+q²/2 exterior vertices. The source's simple bound is q²/2; its q=6 refinement is the first case of this uniform strengthening. No universal plane colouring conclusion.

Let H be a minimal failed exterior, so each vertex has degree ≥ its list size ≥ q−1, the triangle-free low graph is a Gallai forest of edge/odd-cycle blocks and has ≤5(l−1)/4 edges if l>0. There is a high vertex of degree ≥q. The source counting lemma n≥1+d+d(q−2)/2 implies n≥1+q²/2. Suppose equality. All degrees are q−1 or q; every degree-q vertex has q neighbors of degree q−1 and every one of the remaining W=q(q−2)/2 vertices has exactly two neighbors among those q. All high vertices are degree q and pairwise nonadjacent, and all their neighbors are low. Write h for high count, l=n−h. Unless l=0 (excluded by adjacency), summing low degrees gives (q−1)l≤(5/2)(l−1)+qh. Thus h≥((2q−7)n+5)/(4q−7).

Fix one high vertex z. Inside its W second-neighbors, each degree-q vertex has q−2 internal neighbors, all degree q−1; each degree-(q−1) vertex has q−3 internal neighbors. If k is number of degree-q vertices in W, (q−2)k≤(q−3)(W−k), so h≤1+k≤1+(q−3)W/(2q−5).

For q≥8 the lower minus upper bounds have numerator 3q³−32q²+82q−50 over positive denominator 2(4q−7)(2q−5). At q=8+u numerator is 94+146u+40u²+3u³>0. For q=6 the bounds force h=6 and k=5, but 2e(W_5)=36−7k=1, impossible. Hence equality cannot hold and every failure has ≥2+q²/2 vertices. Uses the source triangle-free/codegree-two and low block results only.

Connections: the named shore/root counting in carousel repair; physical support in Gallai blocks rather than average energy; the 3→5 Moore transition from degree to second-neighbor budget. The new bound is not a construction.
