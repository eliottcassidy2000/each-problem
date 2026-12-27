# Transfer 1916 — exact mixed-parity CRT row ledger

Source: https://github.com/eliottcassidy2000/math/commit/eed7c7c8c28f37cbec1d4f5c4bd60e24ef76a62f (Opus S559, HYP-2063).

Let q be odd prime, m=q−1, coordinates i=1,...,2q−1, w_i=v_i mod q, f_i=0 if v_i+i even and −1 otherwise. CRT reduces the correction to s w_i+r i≠f_i over F_q with s,r nonzero. Set t=r/s and u_i(t)=w_i+ti. Define H_t={i:f_i=0,u_i(t)=0}, D_t={u_i(t):f_i=−1,u_i(t)≠0}. The number of correcting pairs is exactly

    sum_{t≠0} 1[H_t empty] (m−|D_t|).

Indeed even-parity constraints are either automatic or forbid the entire row. Odd-parity constraints each forbid exactly one s=−1/u, unless u=0 when they forbid none. Each pair of nonzero field values has a unique odd CRT lift. This yields an O(q²) modular-operation ledger rather than testing O(q³) individual entries; it also gives all correcting pairs, not just existence.

The apex is stuck precisely when v_q=q mod 2q. If omitted, each parity-matched coordinate blocks one slope or no slope. The ratio-cover characterization is exact in that restricted chart, but cannot classify arbitrary mixed parity. Explicit q=3 nonzero v=(0,1,0,0,0): no homogeneous blocker on either slope; D_1=D_2={1,2}, so there is no correction despite no apex obstruction and no homogeneous ratio cover.

Exact finite replay (all 6^5 inputs): enumerate base-6 vectors, scan t=1,2; collect H_t, D_t. 4,465 fail; 1,296 apex-stuck; 1,510 further have all slopes homogeneously blocked; 1,659 remaining fail by mixed constraints. The census includes the zero vector; the displayed witness is nonzero. These are correction-chart failures, not Lonely Runner counterexamples. The apex being safe at an original evaluation is not sufficient to certify the complete shifted evaluation.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f837f92de9acab8e1dc88e6ea756679218db7350 — kind-pasteur-2026-07-18-S128c77: THM-1149 maximiser proof sketch (balance => edges 7/24,7/12,7/8 = ratio 1:2:3; affine/Moebius forces d proportional; grid gives 0.333 vs exactly 0) + absorbs MISTAKE-171 + HYP-7595 + session log
- https://github.com/eliottcassidy2000/math/commit/41ebd7e90bb5a625f0fad52af7c686ea7779b783 — opus-2026-04-04-S8: session close — W(n) extended, THM-293, practical metagraph tools
- https://github.com/eliottcassidy2000/math/commit/5bf6e3ee847efff0c85519306b5fdf8a4fe94839 — opus-2026-03-22-S216: |E(G_8)| = 91161 via nauty — sequence 1,5,30,290,4086,91161

The first lens warns against conflating an exact normalization with a proxy, the second counts named succession states instead of aggregate totals, and the third distinguishes a class quotient from a labeled flip. Here t is the named quotient row; D_t retains the lost in-row information.
