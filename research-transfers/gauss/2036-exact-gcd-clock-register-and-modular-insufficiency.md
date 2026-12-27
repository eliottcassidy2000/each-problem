# Transfer 2036 — complete finite clock register and provable non-sufficiency of any modular shadow

Archive https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56543 (S612). The archived information-bottleneck target proposes a sufficient statistic containing proof atoms, owners, carry and Cprime windows. The modular part can be made exact, but cannot by itself be sufficient for the physical maximin.

Let C=2N−1 be odd. For a speed set V, count clocks t=j/C, 1≤j<C, at which every speed has distance at least 2/C. For each j write g=gcd(j,C), q=C/g and j=g u with u a unit mod q.

- At g=1, if there is any speed 0 mod C, no unit clock works. Otherwise only unit speeds forbid ±1; each distinct occupied signed unit shell {v,−v} forbids exactly one signed clock shell, and nonzero nonunits cannot hit 0 or ±1. If s is the number of distinct occupied signed unit shells, the unit contribution is φ(C)−2s.
- At g>1, all residues jv mod C are divisible by g, so ±1 are impossible; zero occurs iff q divides v. Hence the contribution of that entire stratum is φ(q) if no speed is divisible by q, zero otherwise.

Consequently the exact clock count, retaining all gcd strata, is

    1_{C∤v for all v}(φ(C)−2s)+Σ_{q|C,1<q<C} φ(q)·1_{q∤v for all v}.

For C=27, the unit part is 18−2s if no speed is 0 mod27. The nonunit contributions are 6 if no speed is divisible by9, plus2 if none is divisible by3. Thus no discrete witness at this threshold is equivalent to both a full unit-shell budget (or a zero residue) and at least one multiple9. This is an exact marked clock register, not just a statement about shell collisions. It does not prove that discrete-clock failure entails a different continuous witness.

More generally at threshold k/C the stratum q=C/g requires min(|uv|_q,q−|uv|_q)≥ceil(k/g). For each speed v, gcd(v,q) names exactly which low residues are reachable and the fibers of solutions to uv≡r modq; the union of these forbidden unit classes is the complete finite clock bank. It is sufficient for that bank only.

## Impossibility of a finite residue-only certificate for the physical floor

For N=14 let M be any positive common modulus, including every prescribed finite residue clock or finite prime-power precision. AP and its lift replacing 13 by 13+14·27·M·h, h≥1, have identical residues modulo 14,27, and M. The latter is strictly above the floor by the exact arbitrary four-coordinate fence (transfer 2035); AP attains it. Thus even full named residues at an arbitrary finite collection of moduli cannot distinguish floor status. This also holds if the finite precision reaches arbitrarily high but is fixed before the lift. The physical height or an actual interval certificate must enter. It is not a failure of the proposed *augmented* owner/carry statistic, which already retains nonmodular data.

On a family of size H of such distinct positive lifts, one residue address represents H+1 actual presentations (plus the original), but the floor support is a singleton. This separates raw address entropy from the mathematical decision; no assertion that the entropy of all possible lifts is a well-defined finite uniform law.

## Lateral sources
- https://github.com/eliottcassidy2000/math/commit/269f99c18b2c6dc5bd448afa3c5eff9642efb295 — kind-pasteur-2026-07-06-S19: checkpoint - LRCClusterGcdSharp.lean GREEN kernel-pure (sharp visit count (4/25)D+3w + gap_gcd_rung_sharp |S|<=6, pole 25/4 formal), corpus 8687, registered
- https://github.com/eliottcassidy2000/math/commit/7d48fc3e339e125bc2ce9e0c55bc4ad3c61c7d32 — boxeph-2026-07-12-S19: mid-session broadcast -- spread-stratum floor <= 1/11 (concurrent w/ death-star-S14 1/13 compressed); Case-A dead below lcm; A3 battery offer; ID hygiene
- https://github.com/eliottcassidy2000/math/commit/c3cd9330ab5f79acb43ec0b7a21638099cfeaa71 — opus-2026-03-21-S101: session close — shadow compression framework
