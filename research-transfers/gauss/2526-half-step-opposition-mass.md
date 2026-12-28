# Transfer 2526 — exact opposite-parity collision mass of half-step runners

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48611 (S121). The archived two-half-step guardrail shows that gcd7 speeds can block opposite parities of the fourteen lifts. Here is a complete two-speed collision formula and explicit no-opposition range. It is a different pair read from Transfer 2503's ordinary seven-sector label collision.

Write two half-step speeds s=7a, t=7b, with a,b odd positive. At phase u and lift index j mod14, bad iff ||a(u+j)/2||<1/14. This is equivalent to a u being within 1/7 of an integer m and j≡m mod2. Thus the speed either blocks no parity or exactly the parity of its uniquely nearest integer. Divide a,b by their odd gcd g, obtaining coprime odd A,B and let x=gu. Both are bad on opposite parities iff |Ax−m|<1/7, |Bx−n|<1/7 and m−n odd. Define E=B m−A n. Because A,B odd, the parity of E equals m−n. For each odd E the integer solutions translate by (A,B), yielding one interval per unit period in x, with length
L(E)=max(0,min(2/(7A),2/(7B),((A+B)/7−|E|)/(AB))).
The lengths are disjoint across E off endpoints, by unique rounding. Consequently the unconditional measure is Σ_{E odd}L(E), independent of common gcd, an exact trapezoid progression. For *any* u there is no strict opposite-parity collision iff A+B≤7: since possible E odd have |E|≥1, overlap requires 1<(A+B)/7. Conversely if A+B>7 then E=1 admits positive overlap (Bézout). Since A+B even the boundary never equals7.

Thus even many half-step runners cannot block both parities if every pair has reduced sum≤7; their blocked parities must agree at each phase. With ≤6 ordinary outsiders (in fact ≤5 if a half-step is present in the old majority branch) and their one-per-parity charge, at least one label survives whenever this no-opposition condition holds. The source's witness a=1,b=23 has gcd1 and sum24, so lies outside this range. For a,b=3,5 there is already positive opposite-parity measure, whereas1,3 and1,5 never conflict. Endpoint equalities make a runner safe at threshold and do not invalidate the open formula. To lift strict safety, choose generic u in a base-strict interval.

This exact unconditional collision measure alone does not bound intersection with a particular scaled-core safe interval; that remains a separate correlation question. The sharp reduced-sum cutoff is a concrete sensor for a named half-step palette rather than a claim that all half-step palettes are harmless.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/71caa915f3ea116e98ddfdbc12d0def07d19c00c — tau heartbeat: one shared residue clock does not determine the absolute phase
- https://github.com/eliottcassidy2000/math/commit/dba7414451e33fb77a9aa922bd63b4148b547964 — Dedekind reciprocity: summing a literal integer cusp yields a useful finite read
- https://github.com/eliottcassidy2000/math/commit/b4eb3b6a1f7624dcb180a370ff184b624ecc52c8 — blue/black terminology correction: same label is not same transformation
