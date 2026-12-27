# The second Collatz chart pays for the full triple-log term

For a fixed finite, nonzero rational polynomial bank, consider
```
R(x)=α log₂ x + Σ_i c_i v₂(P_i(x)) + bounded term.
```
There is a constant C depending on the bank such that, if the adaptive integer displacement obeys
```
|j(x)| ≤ log₂log₂ x + log₂log₂log₂ x − C,
```
then a fixed-sign drift across K(x)=floor(log₂x)+j(x), at all sufficiently large inputs where the reads are defined, forces α=0. This is the full coefficient one on the triple logarithm, with a bounded subtraction, not a fourfold-log loss. No assertion about unbounded singular readouts, or about a pure valuation candidate, follows.

## Group the later charts by their actual parity words

Use the positive climb in the [prior log-log proof](https://github.com/eliottcassidy2000/math/commit/25c865a55f0ad345ab047a675b2dc4ed22f58f1b): take t=1+2^m and x=2^s(2^t−1), with fixed s avoiding all starting poles. Its unshifted endpoint is y=2·3^(2^m)−1. Use even m=2^a u, where u ranges over the first 2^b odd positives, and let z_u=T^m(y)=1+8·3^(m/2)L_m with L_m=(3^(2^m)−1)/2^(m+2). As in the [unit-choice chart](https://app.slack.com/archives/C0CR5PHT4LR/p1798344743591269), the recurrence L_(m+1)−L_m=2^(m+1)L_m² makes the L_m error negligible, and the 2-adic lifting identity gives
```
v₂(z_u−z_v)=a+4+v₂(u−v).
```
Here b=O(log a), so the L_m error is much deeper than any separation in the displayed bank. All candidates thus agree modulo 2^(a+5). At time k they have at most 2^max(0,k−a−5) different parity-prefix groups. Within each such group the affine slope has odd numerator and denominator 2^k, so the above pairwise valuation drops by exactly k. It follows that each fixed root ρ in the algebraic closure of Q₂ can be closer than depth a+b+4−k to at most one candidate per group. Exclude those candidates, including any exact hit. The same argument for every fixed pre-chart displacement q gives the depth cap a+b+4+q at time m−q: the endpoint is the cycle point plus 2^(q+3)·3^(m/2−floor(q/2))L_m. A fixed Q merits checking this way; for earlier positive displacements factor at 1 or 2, since the valuation distance to the cycle is then uniformly deep enough. Negative shifts of the original horizon use the −1/rational charts in the cited proof, which remain valid out to m+O(log m).

Let d be the total degree of the bank, with the constant-only case immediate. For fixed Q choose 2^b between 4d(a+Q+8) and 8d(a+Q+8). Take a fixed integer D with 2^D≥8d. Up to k=a+5+b−D the number of excluded units is bounded by
```
d(a+6+Q) + d·2^(b−D+1)  <  2^b.
```
The first term is the unsplit prefix and finite pre-chart; the second sums the geometric count of actual later branches. A surviving unit has every readout O_bank(m), in fact O_bank(a+b) in the second chart. This counts pole exclusions *within* each realized branch, not once per possible full suffix at earlier times.

## Real drift and range

For any surviving u, log₂ m≤a+b+1, so k=a+5+b−D is at least log₂m−O_bank(1). The allowed positive horizon displacement is therefore m+log₂m−O_bank(1). At the physical source log₂log₂ x=m+o(1) and the third logarithm is log₂m+o(1); a fixed slack in C absorbs rounding. All shift readouts are defined, and the real logarithmic drift is t(log₂3−1)+O(m). The companion descent from the prior note still works with u_descent=4m+1 and the same t; its endpoint and all allowed shifts tend to infinity with bit length O(m), and its logarithmic drift is −t+O(m). The initial reads on both families are bounded by the same fixed choice of s. Since m=o(t), the two drift signs oppose unless α=0.

Exact residue replay: for 4≤a≤7, 2≤b≤5, compute L_m modulo 2^65 by modular exponentiation before division. Advance the residue representative and record its parity prefix. Across 31,988 within-branch pair checks through k=a+b+5, the distance dropped by exactly k. The proof instead uses the affine identity and the finite root count, independent of this range.

Three archive lenses: [moving Neményi braid fiber](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/nemenyi-isothermal-braid-pentagon-marked-tournament-tensor.md) motivates retaining actual branches even with a common initial chart; [two Hasse marks](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/confluent-ferrers-two-mark-integral-precision.md) prices the exact depth at which one root can distinguish nearby candidates; [full-wheel observer floors](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/gilbreath-full-wheel-width-six-realized-observer-floors.md) separates what the already-realized future branch reveals from what a fixed pre-branch chart can guarantee.
