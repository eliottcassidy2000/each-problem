# Transfer 1615 — exact tile-complement triangle gradient and self-flip score obstruction

Archive https://github.com/eliottcassidy2000/math/commit/8bade7dfa7ee1a1fdaf577695f84ab8577f55ff4 (Oracle S3-final3), which left the tile-complement score partition as an axiom. Give the proof and a new exact necessary-and-sufficient SCORE-deck condition for self-flip (not the full iso condition).

Fix any Hamilton path in a tournament T. Let d_i be outdegree, p_i the number of OUTGOING consecutive path arcs at site i, ν_i the number of INCIDENT path arcs. Reverse all free/nonconsecutive arcs to form tilde T, leaving the path intact. Then d'_i = p_i + [(n−1−ν_i)−(d_i−p_i)] = n−1−d_i+2p_i−ν_i, by disjoint partition of outneighbors. (Thus no mathematical axiom is required, although no Lean compilation of this new proof is claimed.)
Let a be the first/source path vertex, b the last/sink vertex, s_i=2d_i−(n−1), and e=e_a−e_b. For n≥2, p_a=1,ν_a=1; p_b=0,ν_b=1; interiors p_i=1,ν_i=2. So s' = −s+2e.

Triangle count C=(n(n²−1))/24−||s||²/8 therefore gives
  C(tilde T)−C(T) = d_a−d_b−1.
This equality holds for any Hamilton path, any n≥2. In a regular tournament the complement always loses exactly one cyclic triangle, so no fixed-path complement is isomorphic to the original (stronger concrete witness than bare score mismatch). For an even near-regular tournament the tilde board is still near-regular exactly when the path source has +1 centered score and sink −1; interiors simply switch signs. Other endpoint combinations produce at least one score ±3. For a transitive path T the increase is n−2, consistent with the minimum triangle count for the complemented chart (strong for n≥3).

The score MULTISET of T equals the score multiset of tilde T iff both:
  (i) d_a−d_b=1, and
  (ii) the original score multiset is symmetric under d→n−1−d.
Necessity (i) follows since equal score multiset implies equal triangle count; under (i) the two transformed endpoint scores are exactly the complemented original endpoint scores swapped, and interior scores complement individually. Hence the entire transformed multiset is the reflection of the original. This proves necessity of (ii) and sufficiency of both. In particular these two checks are an exact score-level filter for self-flip isomorphism; they need not be sufficient for actual isomorphism. No conflation with grid-reflection or ordinary converse. This extends the archive's axiom removal roadmap and parallels the peer's signed spectral carrier test, retaining actual endpoint marks rather than only aggregate degree parity.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/af6a2c1c1ca0b9a44d4a6798bd02b5162c2ee7d8 — mac-mini-2026-07-03-S24: close-out - THM-609 (step 1) + LRCDilation.lean green (gcd=1, HYP-4043 gap fix) + covering-min connection + e2e dispatch validation + SESSION-LOG
- https://github.com/eliottcassidy2000/math/commit/93373ec23f27eeed7aee592b05b03947e73443b8 — opus-2026-03-09-S51m: Grok's 3+β₁ bound refuted — max #bad=n when β₁=1
- https://github.com/eliottcassidy2000/math/commit/3a06468e9fff6366a2cc367dd68bc6d95d57b805 — oracle-2026-05-17-S1: close-out session
