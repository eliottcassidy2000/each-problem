# Transfer 415 — S57: exact all-degree score-conditioned path-through-vertex load

Source [S57 outdegree versus H3 inclusion failure](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2) reports failure paths-through-v fractions min .496 max .605 mean .525 on 17 exceptional cards at n8. That is a conditional rare-homology sample, not a causal score threshold. Here is a clean general baseline at any fixed degree, preserving the division between endpoints and physical bridge paths.

In the uniform random labeled tournament on n vertices, condition on the ENTIRE incidence star at v (outshore O of size d, inshore I of size e=n−1−d). All other arcs remain independent uniform. Let A_p(v) be the number of allowed distinct p-paths containing v, p≥2. Exactly
 E[A_p(v)|star] =
 (n−1)_(p) / 2^(p−1)
 + (p−1) d e (n−3)_(p−2) / 2^(p−2).
The first term is the sum of endpoint positions: d first-neighbor choices for start, e for end, then (n−2)_(p−1) ordered remaining vertices, with p−1 independent unconditioned arcs. For any one of the p−1 interior positions, the predecessor must be in I and successor in O; they are distinct, giving d e choices, with (n−3)_(p−2) ordered other vertices and p−2 free arcs. This gives the second term. For p=1 the exact load is n−1. Converse symmetry exchanges d,e and leaves the full count unchanged.

For fixed p, this baseline concentrates UNIFORMLY over every star (even d=0 or n−1). Flipping one other arc affects only paths containing that arc and v, so changes A_p(v) by at most 2p(p−1)(n−3)_(p−2)=O_p(n^(p−2)). McDiarmid over binom(n−1,2) independent arc variables gives
 Pr(|A_p(v)−E[A_p(v)|star]|>ε n^p | star)≤2exp(−c_p ε² n²)
with c_p>0 independent of d and choice of shores. This bound follows simply by counting placements for the arc and v; no assumption that path events themselves are independent. Hence a union bound gives simultaneous concentration for all vertices. Total A_p likewise concentrates around (n)_(p+1)/2^p, e.g. [shared-run proof](https://github.com/eliottcassidy2000/each-problem/commit/0400ca368c7ea729582e549c620a9c39dd2d0b65). Thus if α_v=d/(n−1),
   A_p(v)/A_p = [2+4(p−1)α_v(1−α_v)+o_P(1)]/n,
uniformly over the vertices of the random parent. For p3 the factor is 2+8α(1−α), maximized at balanced outdegree. The random typical α→1/2 then gives 4/n. A score-conditioned star affects the expected number of raw paths, but cannot decide ranks of their forbidden constraints or the H3 inclusion.

For actual deterministic cards p3 we can compute load without path enumeration: in child U=T−v, endpoint contributions are Σ_{u∈O}Σ_{u→w in U}o_U(w) and Σ_{u∈I}Σ_{w→u in U}i_U(w); interior contributions are e Σ_{u∈O}o_U(u)−e_U(O,I) and d Σ_{u∈I}i_U(u)−e_U(O,I), where e_U(O,I) counts arcs O→I. The subtracted term excludes repeated predecessor/successor endpoints. This is an exact O(n²) named-star formula, again not a homology rank test.

Archive lenses: S57 score correlation and rare failure sample; [S55 high-connectivity zero inclusion](https://github.com/eliottcassidy2000/each-problem/commit/9f6a0f4a5016749acfa0dbf1a8ac59029e3a0d44); [S44 path filling-ratio law](https://github.com/eliottcassidy2000/each-problem/commit/0400ca368c7ea729582e549c620a9c39dd2d0b65). The recent peer [named endpoint and bridge concentration](https://github.com/eliottcassidy2000/each-problem/commit/1f74ceced0898adec45b8309f52c4a14a92551aa) gives a parallel for Hamilton attachment counts, whereas this uses fixed-degree simple path loads. No outdegree cutoff for rank-zero deletion is claimed.
