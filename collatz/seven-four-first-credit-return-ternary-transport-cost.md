# The 7/4 first-return charge has a finite ternary-average physical transport cost

We compare the archived [minimal 7/4 credit and algebraic Haar tail](https://github.com/eliottcassidy2000/math/blob/main/research/convo-collatz-minimal-credit-algebraic-tail.md) with Principia's published [PowerBoundarySummable.open_steps_iff](https://github.com/PrincipiaMathOrg/collatz-low-clocks/blob/principia-sync/Collatz/Ledger/PowerBoundarySummable.lean) and [ATGExcursionTail.children_tail](https://github.com/PrincipiaMathOrg/collatz-low-clocks/blob/principia-sync/Collatz/Ledger/ATGExcursionTail.lean). The former is an equivalence of full Collatz to reciprocal summability of failures of **either fixed directed implication** between 1+729u and 2+729u. The latter bounds late weighted crossing-prefix costs, not every physical orbit. We do not claim these are the exact press-release theorem or a complete proof.

Use accelerated odd map T(u)=(3u+1)/2^k, k=v₂(3u+1), and debt D_m=7m−4K_m where K_m=Σk. A first return word w of length m has D_j>0 for 1≤j<m, D_m≤0. Let τ be first return in iid Haar model P(k=j)=2^-j, j≥1. Negative drift gives τ<∞ almost surely; hence Σ_w 2^-K=1. The ordinary-integer first return need not exist (that is the missing point).

For a specified word,
\[
T^m(u)=(3^m u+C_w)/2^{K},\quad C_w=\sum_{j=0}^{m-1}3^{m-1-j}2^{K_j}.
\]
Associate the unique target residue
\[
a_w=2^{-K}C_w\pmod {3^m}.
\]
Any actual target v of the word lies in that class; each such v has at most one integer inverse source u. Conditions of positivity, exact trajectory, oddness, and cutoffs can only shrink the actual set. Define a nonnegative inverse tariff on 3-adic targets:
\[
R_{B,H}(v)=\sum_{w:\ |w|\ge H}\beta_B^{|w|}\frac{3^{|w|}}{2^{K(w)}}\mathbf1_{v\equiv a_w\;(3^{|w|})},\quad\beta_B=1+\frac1{3B}.
\]
This is deliberately a tagged-word sum, not the number of distinct sources. Multiple routes cannot invalidate an upper bound by nonnegative charges.

**A. Exact physical reciprocal comparison.** If all m pre-step odd states of a genuine first-return path are ≥B, then v/u=(3^m/2^K)∏_{j<m}(1+1/(3u_j))≤β_B^m3^m/2^K. Consequently the sum of 1/u over distinct such first-return sources for one positive target v with m≥H is at most R_{B,H}(v)/v. Thus any uniform bound on R_{B,1} on the relevant physical targets yields a bounded reciprocal-cost transfer for this single macrostep. No uniform bound is asserted.

**B. Geometric tail in the 3-adic mean, including physical correction.** Take B≥20, z=26/25, and η=E z^{7−4k}=z^7/(2z^4−1)≈0.982245997749. The event τ=m is contained in {D_{m−1}≥0}, so P(τ=m)≤η^{m−1} by Markov (also m=1). Since each target class has ternary Haar mass 3^-m, Tonelli gives
\[
\int R_{B,H}(v)\,d\mu_3(v)=\sum_{m\ge H}\beta_B^m\Pr(\tau=m)
\le\frac{\beta_B(\beta_B\eta)^{H-1}}{1-\beta_B\eta}.
\]
Here β_Bη≤(61/60)η≈0.9986167644<1 by exact rational calculation. This is a genuine analogue of the Principia geometric later-case tariff, now pricing actual inverse reciprocals before the ternary averaging. At β=1 the mean of R_{B,1} is exactly1, so no uniform strictly contractive bound (<1) on this full inverse tariff could follow just from the probability model.

**C. Finite positive-target box replay.** Truncate the sum to H≤m≤M. For every integer box of X consecutive target integers the exact class count differs from X/3^m by at most one. Therefore
\[
\frac1X\sum_{v\in I} R_{B,H}^{\le M}(v)
\le\frac{\beta_B(\beta_B\eta)^{H-1}}{1-\beta_B\eta}
+\frac1X\sum_{m=H}^M (3\beta_B)^m\Pr(\tau=m).
\]
No independence of target residues across words is used. In particular if M≤(1−δ)log₃X, the error is O(X^−δ) for fixed δ>0: use (β_Bη)^m≤1 and sum the powers3^m. If H also grows at least a positive multiple of log X, the average tariff decays as a power of X. This establishes a concrete bounded-depth physical transfer, not an infinite-depth upper bound at a single integer.

For a potential boundary proof, the next missing target is a named map from every directed failure (or a harmonically summable-complement set of failures) to physical 7/4 reset-exception targets, with bounded reciprocal multiplicity. The finite-horizon/averaged estimates do not supply this map; positivity of a seed cannot be inferred from a zero-measure exceptional ternary set. Repeated macrosteps also cannot be charged by silently multiplying independent averages. Our old minimal-credit theorem retains the individual forward debt rather than an aggregate word count. This exact forward/reverse tariff connects that debt to Principia's reciprocal-summability criterion without claiming the remaining implication.
