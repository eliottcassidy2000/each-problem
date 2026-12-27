# Transfer 2367 — Exact Eisenstein covariance of the order-one and order-two packet modes

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53445 (codex S52 cube-root order filter). Use the pointwise signed packets of transfer 2366, now in the independent three-appendage comparison model. Define A_i as the one-speed mixed difference and P_i as the mixed difference of the *other* two speeds, i=1,2,3. Set ω=e^(2πi/3), S=A_1+ω A_2+ω² A_3 and Q=P_1+ω P_2+ω² P_3. This opposite-index convention is essential.

If p_j is the base probability of exactly j missing sectors, the exact covariance matrix of the two centered complex variables is
```
E|S|² = 18p1/49
E|Q|² = (18p1+36p2)/343
E[S conjugate(Q)] = 18p1/343
```
Proof: conditional exchangeability makes each complex mean zero; all diagonal index covariances match, all distinct-index products match, and the ω weights give 3 times the diagonal-minus-off-diagonal difference. For one missing sector, let X_i indicate that appendage i hits it, independent Bernoulli 1/7. Then A_i=X_i, P_i=−X_jX_k. Their diagonal-minus-off-diagonal differences are p(1−p), p²(1−p), and p²(1−p), respectively for p=1/7. For two missing sectors, A_i=0 and P_i is the indicator that its two labels are the two missing labels in either order. Its diagonal moment is 2/49, distinct-index product moment 2/343 (shared label fixes the opposite labels), giving difference 12/343. For all other missing sizes both modes vanish. Multiplying and mixing proves the formulas.

So for p1>0 the least-square projection of Q onto S is exactly S/7. The residual energy is 108p1/2401+36p2/343; it cannot vanish unless p1=p2=0. Scalar aggregate order sums cannot read this extra mode. The symmetric third packet has zero covariance with both nontrivial cyclic modes by symmetry. This is a genuine decomposition of random pointwise packets in the independent comparison carrier, not the Fourier covariance of deterministic integrated values (whose cyclic imbalance is zero in the independent limit). Physical approximate independence inherits moment bounds by the joint-TV coupling since all coordinates are bounded. No generic deterministic phase alignment follows.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/73d5bdb96568809cea6694b03496957a5bc4c09a — opus-2026-03-21-S133: simplex dimensions — score=coboundary, 2/n dims carry 96%
- https://github.com/eliottcassidy2000/math/commit/45c906494153c34e440aae67b91118469fb9d949 — kind-pasteur-2026-03-25-S17: ORACLE CODEC — mixture loses to instant switching
- https://github.com/eliottcassidy2000/math/commit/1793ad1974adf754c0300c3df95755dc9260d495 — kind-pasteur-2026-10-18-S2: close-out letter (THM-4708, HYP-9330, HYP-9331; audit MAJOR 4 applied; MISTAKE-636, MISTAKE-638)
