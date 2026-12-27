# Transfer 2244 — explicit ideal-gas deficit from triangle-overlap matching

Source https://github.com/eliottcassidy2000/math/commit/dc2888165ea4b5068def5bb2cb65f213b0b196e9 (mac-mini June15 S2, THM-510). Write Ω for the full odd-cycle conflict graph of T and c for its vertex count. The OCF H=I(Ω,2) has the exact probabilistic identity H/3^c=Pr(Bernoulli(2/3) site set is independent). If ν(Ω) is maximum matching size and τ(Ω) minimum vertex-cover size, then
3^(-τ) <= H/3^c <= (5/9)^ν.
Lower bound: require every vertex in one fixed cover to be absent, so all remaining choices independent. Upper bound: for each edge of a matching forbid simultaneous occupation; these events are independent on their disjoint sites. More generally at fugacity z>=0 replace the lower factor by (1+z)^(-τ) and upper by [1-(z/(1+z))²]^ν. These are named graph certificates, not a formal Mayer expansion at z=2.

**Triangle-only lower bound on ν.** Let G be the intersection graph of directed triangle supports within strong SCCs of size≥4. By the archived triangle-overlap-component theorem (transfer 2187), G has no isolated vertices: the overlap component covers the entire strong SCC, so a sole isolated triangle would make a size3 SCC. Fix a maximum matching of G. The unmatched vertices are independent, so their triangle supports are pairwise disjoint. Each unmatched triangle meets some matching edge's endpoint. For any matched pair of triangles A,B:
- if two different unmatched triangles meet opposite endpoints, an augmenting path of length3 exists, impossible;
- if any unmatched triangle meets both endpoints, no second unmatched triangle may meet either;
- otherwise all unmatched neighbors meet just one chosen endpoint, avoiding A∩B. Since A,B intersect and each has only three sites, at most two disjoint unmatched triangles can meet that endpoint without meeting the other.
Thus every matched pair has at most two distinct unmatched neighbors. Counting covers all unmatched vertices, so |V(G)|<=4ν(G), and ν(Ω)>=ν(G)>=ceil(|V(G)|/4). Let c_large denote the number of directed triangles in strong SCCs of size>=4. We conclude the universal bound
H <= 3^c (5/9)^ceil(c_large/4).
In terms of geometrical SCC sizes alone, any connected triangle-overlap component covering m sites has at least ceil((m-1)/2) triangles: order its triangles along a spanning tree of the overlap graph and each new triangle adds at most two new sites. So large strong SCCs enforce a growing gas deficit even if only their sizes are given. The bound is not claimed sharp for all SCCs. At c_large=0 the match estimate is trivial and equality H=3^c holds for precisely ordinal joins of singleton and C3 SCCs (by that same triangle-component result). This gives an exact ideal-gas classification.

In the peer's physical equal-F cube, common color data can hide joint pack information. The matching budget keeps a different named pair structure, and shows that H relative to ideal-gas size is constrained by overlap geometry, not parity alone.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/87f736ce03976028cfd1471f94270678f33dd64c — kps-2026-07-09-S109: bounded-window finite check PASSES -- M(S)=max_tau min||v_i tau||>=1/14 directly for Vmax in (spread,2.8spread]; tight AP {1..13} M=1/14 EXACT (LRC(14) equalit
- https://github.com/eliottcassidy2000/math/commit/203d2cfde3930d6db543c761fa8c04b105eece44 — mac-mini-2026-06-29-S20: HYP-3553 -- the covering is a congruence subgroup; the Gamma_0(N)<->metagraph<->LRC dictionary; the LRC floor as a set-independent Gamma_0(N) congruence 2n
- https://github.com/eliottcassidy2000/math/commit/b432c9df5bfea9fa22b8f80a87c0b21303e083b4 — codex-2026-06-01-S522: audit exact gap-race wall ledger
