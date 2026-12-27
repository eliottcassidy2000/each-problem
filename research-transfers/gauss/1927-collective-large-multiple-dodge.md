# Transfer 1927 — collective large-multiple dodge with exact interval discrepancy

Source https://github.com/eliottcassidy2000/math/commit/2456d9dc099a8fc2c8296575f292cb3bcdfc12dc (Opus S571 / HYP-2102).

Let n−1 positive integer speeds be split into a nonempty core of n−1−r entries (max W) and r≥1 extras v_i, all positive. Assume LRC(n−r) for the core so there exists t0 at clearance ≥1/(n−r). On the open interval I of radius δ=r/[n(n−r)W] around t0 all core speeds are strictly safe at threshold 1/n, by the Lipschitz bound. We seek an extra-safe subinterval.

For a single speed v, the indicator of its bad arc of width fraction β=2/n has period 1/v, mean β, and centered primitive with range β(1−β)/v (on a period integrated slope is 1−β on bad and −β on good). Therefore its bad measure on any interval J is ≤β |J|+β(1−β)/v. Summing over the r extras, if r<n/2 a sufficient strict clearance condition is
 (r/((n−r)W))(1−2r/n) > (1−2/n) sum_i(1/v_i).
Indeed the total extra bad measure is then <2δ, so some open core subinterval contains points off all bad and boundary arcs. In particular when every extra speed ≥V it suffices that V>(n−r)(n−2)W/(n−2r). At r=1 this exactly recovers the archived (n−1)W fence rather than multiplying single-runner conditions.

A shared-period alternative can improve it: let g=gcd(v_1,...,v_r). In one period 1/g the total bad measure is ≤2r/(ng), and the largest connected bad component cannot exceed that mass. For r<n/2, if 2δ>2r/(ng), equivalently g>(n−r)W, then I cannot lie entirely in the extra bad set. This handles several fast runners sharing a large divisor even when their phases are highly dependent. No independence premise was used. More generally when r+1<n and LRC(r+1) holds, the scaled extra bank itself has a strict good arc per period; hence 2δ≥1/g suffices for arbitrary r (including r≥n/2), or g≥n(n−r)W/(2r). Equality of interval length with a full period is enough since the strict safe measure in a period is positive.

At n=14, removing r=2 gives simple bounds V> (12*12/10)W=14.4W or common g>12W; removing r=3 gives V>16.5W or common g>11W. For both outer groups the lower-runner theorem is explicit hypothesis, so no unrestricted LRC14 claim. The common-divisor version retains a literal period rather than taking a product of independent per-runner masses.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5dfac0a1babd7dc2e68c273d889992d228acf577 — kind-pasteur-2026-11-09-S18: close - session letter (THM-5070 port chains: ternary values to 10^6 except 10, 31, bases 4-8 gaps exact to alpha-sum 30,000; THM-5071 Grinberg-Stanley weighted digraph formula, one reciprocal pair never 1, 4, 7; HYP-9640; MISTAKE-748; audit PASS WITH CORRECTIONS)
- https://github.com/eliottcassidy2000/math/commit/fe6bba0ce285bda449a882088d854264c12cca28 — opus-2026-03-12-S62b: session close — 12 cross-field connections, 5 new hypotheses
- https://github.com/eliottcassidy2000/math/commit/6e8af721c29845863ec5408338d359654fd11b6a — opus-2026-07-11-S248: CORRECTED empty window (1/14, 3/41) [verified empty over 56039 families] + tight locus {AP, V*} (composite-14 doubling 12->24). Restores S246's window-empty=>rigidity=>LRC(14) structure with composite-corrected params. Closing target: M<3/41 => {AP,V*} (k=13 analog of HYP-4151). Reflection + HYP-6190 + script/out

The port-chain counts distinguish shared from independent ports; the H-max cross-field archive reminds that an aggregate score is not a literal occupied interval; the corrected empty window emphasizes the remaining moderate-height core. The new fence addresses arbitrarily many large extras only under its stated size or common-period assumptions.
