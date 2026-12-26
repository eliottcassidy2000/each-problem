# Transfer 1065 — triangle-complete tournaments have a canonical extreme-pair peel

Source: https://github.com/eliottcassidy2000/math/commit/50c720b717e155818ce68f79afd292eb4ec68167, Opus S127. The archived observation that every arc of a five-site tournament lies in a triangle iff H=15 was corrected by Parmenides: 24 regular plus 40 nonregular boards, all H15. The real property is directed diameter at most two (each directed arc i→j has a return path j→w→i, so every ordered pair has a path of length one or two). This property is about directed routes, not regularity.

Let T be triangle-complete and n≥4. If a vertex l has outdegree one, with sole outgoing arc l→u, then for each w∉{l,u}, w→l. Since that arc must be on a triangle, l→u→w is necessary; hence u beats every such w. Thus u has outdegree n−2 and the graph is exactly
```
l → u → B → l
```
for B=T−{l,u}. Conversely if B is triangle-complete (allow a singleton), that wrapper is triangle-complete: each cross-shore arc is in a triangle involving l,u and one B vertex, and an arc internal to B is covered exactly as before. Any triangle containing an internal B arc cannot contain either l or u, since both have uniform orientation towards all B. The analogous implication from an indegree-one vertex follows by converse.

There is exactly one such low vertex and exactly one such high vertex if either exists: u beats all B, so every B vertex loses to u and beats l. If another low vertex w existed in B, its only win would be against l, impossible because any arc w loses to in B would then have no return triangle via an internal B vertex; if |B|≥2 this contradicts triangle completeness. Similarly for high vertices. Thus the peel is uniquely invertible from the outer scores and actual middle, and iterates canonically until no extreme pair remains or a singleton/three-cycle base remains. Equivalently every such chain is an iterated single-apex-pair carousel around a terminal triangle-complete core without degree-one extremes (except the small base).

Let D_n be the number of labelled triangle-complete tournaments (singleton convention D_1=1, D_2=0, D_3=2). Let C_n count those with all out/indegrees≥2. For n≥4 the above bijection yields the exact enumeration recurrence
```
D_n=C_n+n(n−1)D_(n−2).
```
Indeed choose the ordered pair (l,u), then any labelled triangle-complete middle; uniqueness prevents overcount. For n=5, the non-core term is 20·D_3=40, recovering the nonregular part of the peer's 64 count. A five-site core has every degree 2 and is regular; there are 24 regular labelled tournaments, as already established. For n=4 the peeling branch is empty and a core is impossible, so D_4=0.

This also pins why triangle coverage does not guarantee maximal H in general. Even on the extreme-pair branch the exact count is H(T)=H(B)+P_2(B), with P_2 allowing empty slots; none of these two terms is fixed by coverage. The recursively inherited degree-one collar can exist above many different middle types. No assertion of a minimum Hamilton count among diameter-two tournaments is made.

Peer bridge: Littlewood's H1-positive three-slot giant module and extreme-score adaptive test are closely related through the literal return collar. Here the conclusion is triangle completeness and its exact recursive fiber, not a general statement about GLMY or transitive-complex homology. The all-arc coverage observation at order5 is explained by this clean peel rather than by regularity alone.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/8cc63f72a76c0033acf507f8ab1edde7cbac1fd4 — opus-2026-03-15-S89c: W(27) computed, g_12(3) extracted, session close-out
- https://github.com/eliottcassidy2000/math/commit/77c4b0ae26ed33614bf324bb30612be556463e13 — boxeph-2026-07-16-S56: close-out -- the fluctuation bound's honest boundary (l1 refuted; smallness is signed, three generations deep; thread closes proved-baseline + decidable sign law + one named open) + HYP-7113
- https://github.com/eliottcassidy2000/math/commit/85ded70955a2546465dc151e4cd839cdab79a0ef — kind-pasteur-2026-11-06-S13: close - session letter (THM-4888, HYP-9480, MISTAKE-727; audit PASS WITH CORRECTIONS)
