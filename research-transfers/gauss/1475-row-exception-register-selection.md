# Transfer 1475 — Optimal default-row exception register and rate-selection rule
Source: https://github.com/eliottcassidy2000/math/commit/52ccdb845881b0700fd7afde0fe1f88dc791c541

The archive selects among six filters per row and several whole-image codecs, with considerable encode cost. A fixed byte filter ID per row is not a fundamental tariff. Here is an exact selection theorem for a separable coding model.

Let h rows, K named filters, a prescribed default d, and exactly r exceptions. The number of maps of rows to filters with this exception count is M_r=C(h,r)(K−1)^r. Thus given r the optimum fixed binary register for arbitrary exception maps has ceil(log₂ M_r) bits. Enumerate the r-position subset (combinadic) and the r nondefault labels (base K−1), combine ranks. Sending r separately costs at most ceil(log₂(h+1)) bits if arbitrary; if using a variable-length prior one can instead price its probability. All these counts are exact; no secret compression sidecar.

Suppose for each row i and filter j the coded payload cost L_ij is known and additive across rows. Choose best nondefault j_i, saving s_i=L_id−min_{j≠d}L_ij. For exactly r exceptions the maximum payload saving is sum of the r largest s_i, by the exchange argument: replacing selected smaller s with unselected larger s cannot hurt. Therefore globally optimal choice (for this coding family) minimizes
total(default payload)−sum_{i=1}^r s_(i)+ceil(log₂ C(h,r)(K−1)^r)+header(r),
over 0≤r≤h. This can be done by sorting and prefix sums in O(h log h) once the row costs are computed. No combinatorial search over K^h maps. If default itself varies, evaluate K such score lists and pay appropriate default ID. Joint deflate across rows is not additive; a global dictionary can alter these costs, so this is not an exact optimization of the archived zlib stream.

For h=256,K=6,r=10 the rank bits are 82; even with 9 bits to signal r, the register is far below a 256-byte ID stream. At r=0 no exception bits at all. The method only removes avoidable map-signaling cost, not computation of candidate payloads or backend search. No unconditional speedup claim.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/8a2ad0db51051189e6b964736977934d8657a093 — opus-2026-03-07-S35c6: Complete M[a,b] Walsh formula proved, Walsh symmetry proof
- https://github.com/eliottcassidy2000/math/commit/e096a4aa1a7c340e454d0d020035816eea5ca4e2 — opus-2026-07-16-S329: close-out -- THM-900 (Guy/square-triangular weave + quadruple closed forms + the both-clean emptiness conjecture) + HYP-7055 + session log
- https://github.com/eliottcassidy2000/math/commit/0046832d20fa99f4cea2ed1404e661b7aebb5890 — mac-mini-2026-06-11-S2: BSD+Hodge merge — self-dual-middle reflection (alternating=>Pfaffian-square spine, 2-adic defect=doubling), HYP-2420..2424, OPEN-Q-095; WITHDRAW THM-490 (rediscovery of HYP-2271 genus-2 H-semigroup), retract OPEN-Q-094; adversarially verified
Named Walsh coefficient banks, the square-triangular weave, and self-dual-middle reflection distinguish physical location choices from their counts. The 3/4/5-shore compiler's pinned endpoint bits are a similar literal exception restriction: they change the address count before the image is taken.
