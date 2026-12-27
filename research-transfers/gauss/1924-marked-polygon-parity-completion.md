# Transfer 1924 — parity and antipodal completion of the marked polygon

Source https://github.com/eliottcassidy2000/math/commit/eb67d0aafa5515849cd995de72555e4bef56e75e (Opus S567 / HYP-2090).

Place vertices 0,...,n−1 on regular n-gon and orient clockwise short arcs, with antipodal pairs left unspecified. Delete observer 0. For n=2q+1 odd there are no antipodal ties; the runner board has q vertices of degree q and q of degree q−1, and reflection i↦−i is an anti-isomorphism.

For n=2q even, q−1 runner antipodal pairs remain. Under partial arcs, vertices 1,...,q−1 have q−1 outgoing arcs, q+1,...,2q−1 have q−2, and q has q−1. Therefore exactly ONE completion is regular: every antipodal edge is from the latter lower-score shore to the former higher-score shore. It is exactly the carousel of order 2q−1 in the cyclic order 1,...,2q−1 (a halfturn arc crossing the deleted observer now advances q−1 places). Other completions must not be called regular. Reflection interchanges the shores; the unique regular completion is self-converse with full carousel rotations.

Count all completions reversing under the named reflection: in pair-label space Z/q excluding 0, reflection sends i→−i. Paired nonfixed labels give one binary choice per orbit; if q even, label q/2 is fixed but its endpoints are interchanged, so gives one free bit. Thus exactly 2^floor(q/2) of 2^(q−1) completions obey the marked reflection. This is a named symmetry count, not all self-converse completions under arbitrary anti-isomorphisms.

On the FULL 2q polygon a rotation subgroup of order d preserves some completion iff d is odd: even order includes halfturn, which swaps antipodal endpoints, impossible. For odd d|q, the q antipodal pairs split into q/d rotation orbits, each gives two orientations propagated consistently. Exactly 2^(q/d) completions preserve the subgroup, so Möbius inversion gives exact maximal rotation stabilizer counts E_d=sum_{d|e|q,e odd} μ(e/d)2^(q/e). A reflection i↦a−i with a even cannot be anti-isomorphism of full completion because it fixes the two antipodal vertices a/2,a/2+q individually. For a odd it has no fixed vertices; fixed pair labels modulo q (one if q odd, none if q even) are necessarily swapped endpoints, hence the anti-reflection count is 2^ceil(q/2). These are parity-sensitive literal group actions, not claims that D_n embeds in the automorphism group of a tournament; reflections are anti-automorphisms.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/2e0e82bdb9fc5eb2d3747bd87e36b2586c0e6744 — oracle-2026-06-01-S523: LRC(n) realizable iso classes = round tournaments = A000016 necklace (HYP-1998)
- https://github.com/eliottcassidy2000/math/commit/51cf70409887cbafc98c81e403a2963ec19fc035 — mac-mini-2026-06-15-S1: baby Hodge = det/permanent (P/#P) wall via the moment problem — THM-509 (holes are moment-interior non-algebraic Hodge classes, pure integrality gaps; det-side spectral inequalities never cut them; flag-overlap relaxation refuted), moment-cumulant necklace/zeta law (HYP-2526), HYP-2527/2528, OPEN-Q-099, T820, reflection; adversarially verified
- https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05 — opus-2026-03-09-S51d: HYP-282 obstruction space analysis, framework verified

The round necklace construction, integral-versus-spectral baby Hodge wall, and local hidden-cycle obstruction analysis all separate a geometric symmetry from the physical completion choices. The polygon's parity selects tied edges, not a proof of any LRC n.

Exact replay: all 3066 marked and full completion masks for q=2,...,10, using short arc for nonantipodal pairs and one bit per antipodal pair, confirm the unique regular marked completion, marked anti-reflection count and full odd-axis anti-reflection count. The rotation law follows from the orbit argument.
