# Transfer 2639 — Exact denominator gate for the AP12 single-tail residue family

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46435 (S192/HYP-3028), extending the residual status-gate scheduler. Let C=1..12 and h=1/14. Define q0(w) as the least reduced positive denominator at which all V=C∪{w} speeds have distance>=h, w>=13.

## Exact first-bank classification
- If 13 does not divide w, q0=13.
- If 13 divides w but 14 does not, q0=14.
- If 182 divides w, no denominator <=26 is feasible. q0=27 iff w mod27 is not 0,13,14, and otherwise q0>27.
The final case is intentionally only a bounded first-bank test, not an all-height claim about least denominators beyond27.

Proof. A reduced denominator q<=12 itself occurs among core speeds, destroying every time. At q=13 all unit numerators have core distance at least1/13, and the added speed works iff it is not a multiple of13. At q=14 every unit numerator satisfies the core threshold exactly or better; the tail fails iff divisible by14. For 15<=q<=25 every unit numerator p has an inverse up to sign among the original core speeds 1..12, so some core runner has distance1/q<h. At q=26 the same holds because the one extra signed residue13 is not a unit. At q=27, floor(q/14)=1, so to avoid a core distance 1/27 the signed inverse of the numerator must be13, the only unit class not included in 1..12. Thus p=±2 mod27, and those two times have core minimum2/27. The tail is good iff 2w mod27 is not 0,±1, i.e. w mod27 is not0,13,14. This proves the classification.

For S193's two coarse-stalk residuals w=159/117 and118/104, modulo13 alone tells the routes apart: 159 and118 have q0=13, whereas117 and104 have q0=14. Every row is strictly open by the all-height AP12-tail theorem (transfer2630), so this is certificate scheduling, not a new status proof. Even on the infinite subfamily w=182j, the first possible off-grid q is 27 except exactly three residue classes j mod27 (since gcd(182,27)=1). 

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/84138a1f6a07dd8ba5dec019287601e330f66ff9 — sporadic orbit classification: keep the precise residue class
- https://github.com/eliottcassidy2000/math/commit/e0af296071170b03a8d0c3cbd7c47765e069830e — cluster gap lemma: separate a genuine gap from a residue route
- https://github.com/eliottcassidy2000/math/commit/1f3c1a52496870fea0982651fc9fde115bba0d52 — Platonic-to-expander deformation: an abstract carrier can change its physical witness

Peer parallel: the signed-unit cover bank and primitive Farey saturation test now acquire an exact dispatch rule on this fixed thirteen-runner family. This does not establish unrestricted LRC(14).
