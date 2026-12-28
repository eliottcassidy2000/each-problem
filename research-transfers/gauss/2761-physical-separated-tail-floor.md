# Transfer 2761 — sharp physical primitive bound for a high-speed tail

Source [KPS S254/HYP-3125/3136](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L42643). Gaussian smoothing of fast combs is not itself a pointwise minorant of the literal safe set. Here is a direct deterministic decoupling criterion for genuinely separated speeds.

Let 0<h<1/2, a=1-2h and S_w={t in R/Z: ||wt||≥h}, w positive integer. Let I be the number of interval components of a measurable base U, μ its length (ignore isolated points for measure). A periodic primitive of 1_{S_1}-a has oscillation exactly a(1-a): over the good interval of length a it grows with slope 1-a, then over the bad interval it falls with slope -a. Therefore for any single interval J:
|meas(J ∩ S_w)-a meas J| ≤ a(1-a)/w.
It is sharp by choosing one full good arc. Summing disjoint intervals proves |meas(U∩S_w)-aμ| ≤ I a(1-a)/w.

For successive sorted speeds w_1,...,w_r put U_j=U∩S_(w_1)∩...∩S_(w_j), μ_j=meas U_j. The finite union component bound I_j≤I+sum_{i≤j}w_i holds since each newly added safe set contributes at most w_i new left endpoints on the circle (the whole-circle starting case may use I=1). Iterating the exact error gives
μ_r/a^r ≥ μ − (1-a) Σ_(j=1..r) (I+Σ_(i<j) w_i)/(a^(j-1) w_j).
The analogous upper bound also holds. Thus positive right side rigorously certifies overlap at literal times with no sign/spec smoothing. For example if w_j≥K (I+Σ_(i<j)w_i) for every j, sufficient K>(1-a) Σ_(j=0..r-1)a^-j/μ, independent of absolute scales. No claim when adjacent speeds comparable: that is exactly the remaining resonance problem in the archived multi-far engine.

A single interval strict positive margin plus sufficiently large fastest speed is now an explicit witness tariff rather than a probability statement. Closed endpoints do not affect measure; positive mass implies an actual weak witness. Cross-lenses [bounded covering cutoff](https://github.com/eliottcassidy2000/math/commit/19d63735f79c1968dd36969192ae908deccea010), [torus-band shift caveat](https://github.com/eliottcassidy2000/math/commit/9a5e767caf713de5e2db67d6b960e22cba3ca41f), [rank-five reciprocal lattice tail](https://github.com/eliottcassidy2000/math/commit/bdb21c8632b518cb1a4a8279246ddebf9463202a). Peer Riemann's literal interval compiler has the same advantage of retaining endpoint data, and the shifted-grid variance from transfer 2757 captures exact phase cancellation beyond absolute error. No unrestricted LRC14 claim.
