# Transfer 2446 — exact histogram-based decorrelation lower envelope

Source: https://github.com/eliottcassidy2000/math/commit/e63590ff4d03f2b1d9ee957942c2971235ae1133 (S87g/MISTAKE-085). The corrected event intersects G_P with GOOD; sampled quasi-independence cannot by itself yield a uniform lower bound.

Let W be the small-runner safe event (finite union of J arcs, endpoints irrelevant a.e.). Let G be any measurable circle event of mass η, and M a positive integer. Put N(u)=# {h=0,...,M−1:(h+u)/M∈W}. Then exact change of variables gives
```
μ(W∩{t: Mt mod1∈G})=(1/M)∫_G N(u)du.
```
Using the signed residue histogram from transfer 2440, let z_j=μ{u:N(u)=j}, j=0,...,M. For specified η the sharp lower envelope over *all measurable G of mass η* is
```
(1/M)Σ_j j min(z_j, max(0,η−Σ_{i<j}z_i)).
```
Proof: write x_j=μ(G∩{N=j}); 0≤x_j≤z_j, Σx_j=η. Any positive mass at a higher j while a lower bin is not full can be transferred downward and decreases cost. Fill bins in order. Attainment follows by nonatomicity: choose subsets of level sets with exact required measures. Upper envelope analogous in descending order. In particular the intersection is uniformly positive over arbitrary G of mass η iff η>z_0. This beats the plain arc-count bound when the zero-count bin is small, and gives a certified worst-case relative overlap after dividing by μ(W)η. It does not require Fourier decay or assume independence.

For the earlier example W=[0,1/8)∪[5/8,3/4), M=2, histogram z0=z1=1/2; worst intersection max(0,η−1/2)/2. For W'=[0,1/8)∪[1/2,5/8), z0=3/4,z2=1/4; worst intersection max(0,η−3/4). Same measure and component count, distinct obstruction threshold. On a physically dilated cluster E=M B, GOOD_E(t)=GOOD_B(Mt), so this lower envelope is applicable to every actual base with known GOOD mass. It may be conservative; no claim that arbitrary minimizing G comes from runner geometry or that mixed shifts/different dilation factors satisfy it.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/1c4850e0d6c1185a6e650a4bff78d57cfc7cf8ad — opus-2026-11-10-S91: close-out - index row (THM-5128, THM-5129, HYP-9660, HYP-9661; audit PASS WITH CORRECTIONS, MISTAKE-761), session letter
- https://github.com/eliottcassidy2000/math/commit/08b02f8fe62ddd8b01cc547d4ebe79dba1f23793 — opus-2026-04-05-S27: Barvinok-BIBD-QR triangle — permanent, design theory, QR synthesis
- https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13 — opus-2026-03-13-S67k: session close — Pfaffian proof, recurrence taxonomy, synthesis
Peer bridge: Weil's endpoint-driven positive kernel suggestion is exactly informed by the lowest residue levels; this is a non-Fourier sharp bound when only the other event's mass is known. https://github.com/eliottcassidy2000/each-problem/commit/59b6fce2e0f2ae581e1ebf674c221f6bbf75e8d8 .
