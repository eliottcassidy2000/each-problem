# Sharp Haar-almost-sure logarithmic Collatz valuation limsup

For independent fair Collatz parity bits (equivalently one Haar-2-adic seed), let C_m be the additive coefficient in 2^m T^m(x)=3^(K_m)x+C_m. For every fixed odd prime p≠3,
```
limsup_m v_p(C_m)/log_p m = 1     almost surely.
```
More precisely, v_p(C_m)≥ceil(log_p(m/log m)) infinitely often and, for each ε>0, v_p(C_m)≥ceil(log_p(m (log m)^(1+ε))) only finitely often. These assertions also hold for fixed odd q≥3 and p not dividing q with the corresponding affine parity recurrence. They say nothing about v_p on a named positive-integer trajectory. In particular, they do not replace the literal-reset argument for the eventual-validity union.

**Upper.** The [phase escape estimate](https://github.com/eliottcassidy2000/each-problem/commit/7bd1c6b735fe471ba380e86a3df7e33445f276b9) gives probability (1+o(1))/D for divisibility by such D=p^k in the entire polynomial modulus range. Take D=p^ceil(log_p(m (log m)^(1+ε))) and sum. This sharpens the separate [last-block injectivity](https://app.slack.com/archives/C0CR5PHT4LR/p1798348577914219) upper bound in the logarithmic regime; the latter remains useful at linear valuation depths.

**Lower, without independent checkpoints.** Use m_j=floor(B j (log(j+2))²) with B a sufficiently large fixed constant (depending on q is enough), and D_j=p^ceil(log_p(m_j/log m_j)). The phase escape estimate is uniform conditional on the entire tape up to m_(j−1): a swapped pair in the fresh block still changes the final coefficient by a unit scalar times 4^i q^(later ones), and the old coefficient contributes only a phase depending on pair counts. This is true at every old state, so the same relative error bound applies to the conditional divisibility probability using fresh length m_j−m_(j−1). Here log D_j≤(1+o(1))log j and m_j−m_(j−1)≥(B+o(1))(log j)². Choosing B large makes the conditional relative error o(1) uniformly. For all large j the conditional probability is therefore ≥1/(2D_j)≫_(B,p)1/(j log j). Iterating the conditional probability of missing the event from index J to index K bounds it by a product tending to zero with K. Apply to every J. This proves infinitely many valutions at least the stated lower threshold. Take a countable sequence ε↓0 for the stronger limiting statement if desired.

The dyadic prefix bijection identifies Haar initial-seed measure with the fair tape law. Density-one finite-window transfer is not an almost-sure theorem on the countable set of actual positive seeds.
