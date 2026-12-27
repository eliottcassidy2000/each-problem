# Transfer 2030 — four-term hidden folds have the opposite sign to visible three-folds

Archive https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57113 (S584). The source identifies a+b=c+d as two three-folds through a virtual sum. Here compute the entire safe measure of that local torus model, before and after adjoining the hidden node.

Let x,y,z be independent Haar phases, s=x+y and w=s−z. Then x+y=z+w, and any three of (x,y,z,w) are independent Haar (each relevant integer determinant is ±1). Fix s. The two pairs (x,s−x) and (z,s−z) are independently sampled conditional on s. For δ∈(0,1/4], the measure q(s) on which both members of a pair are good is

    q(s)=1−4δ + (2δ−||s||)_+.

Indeed the two bad arcs have length 2δ and intersect in the tent of this height. The invisible four-term circuit's all-good mass is ∫q(s)^2 ds, or

    P4=1−8δ+24δ²−(80/3)δ³.

Subtract the independent four-good mass (1−2δ)^4 to get (16/3)δ³−16δ⁴>0. Thus the *virtual* four-term collision slightly INCREASES the all-good mass, in contrast to visible x+y=z, whose three-good mass drops by 3δ²−8δ³. The first three factorial moments agree exactly with four independent Bernoulli bad bits; four bad has mass 16δ³/3 (not 16δ⁴). This is also directly the central slice of the cube [-δ,δ]^3 under |x+y−z|<δ.

Now add virtual node s itself as a runner. This removes the portion ||s||<δ, of exact mass

    2∫_0^δ(1−2δ−t)^2 dt = 2δ−10δ²+(38/3)δ³.

Hence the visible five-coordinate system has good mass

    P5=1−10δ+34δ²−(118/3)δ³.

This explains quantitatively the hidden-sum pressure discussed in the archived deformation experiments. It is a local Haar model (obtainable as a high-frequency limit under absence of bounded nontrivial linear relations among the three independent generators), not the exact maximin of arbitrary fixed speed quadruples. Pair and triple statistics cannot distinguish the four-term circuit from its fully independent counterpart, while the virtual sum makes the suppression visible.

The related closed three-fold law is transfer 2029. No inference of LRC merely from additive energy or its absence.

## Lateral sources
- https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943 — opus-2026-11-05-S81: close - session letter (THM-4884, HYP-9477, MISTAKE-723; audit PASS WITH CORRECTIONS)
- https://github.com/eliottcassidy2000/math/commit/7ee53866d26b08e6868293181511f58eeed93137 — klein-2026-07-07-S157: VOLTAGE-LIFT reading (HYP-4811) -- lift-defect class min = EXACTLY the record 12907/65520 (+0.0057 over T*, mean sidecar survives; 3-lift runner-up 0.19791); k=9 Hunter positivity via 7-adic descent (G+>0 iff equal v7) proved+verified; owner directive relayed (proofs before formalization); reflection + INDEX + log
- https://github.com/eliottcassidy2000/math/commit/a1be8b68eeffd3cb42426e698eb180575cfc1836 — opus-2026-03-20-S92l: superorthogonality — T(n) mod n never 0 for primes (n≤25), Paley R=0.002 (maximally correlated not superorthogonal), eigenvalue denom detects primes exactly, tournaments MIRROR arithmetic not shortcut it
