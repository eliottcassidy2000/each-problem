# Codex S39 — exact single-cell envelope and monotone far-tail certificate
Chronological pass 233, final-index3944, [S39 residual/plateau packet scout](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_residual_plateau_packet_codex_s39.py). The source asks for a residual tax proportional to one-missed-sector mass. We separate a provable sharp per-cell bound, a width-conditioned tax, and the missing physical endpoint constraint.

Write p for the sector prime (odd), G_s(y)=G0(y−s/p). For a named single-missed-sector cell of width ℓ, put z=wℓ, f={z}. The raw endpoint difference divided by w is the integral of 1_{s sector}−1/p. The full periods cancel, and the exact maximum over an arbitrary start phase is
U_p(f)/w = min((1−1/p)f,(1−f)/p)/w.
The negative absolute extreme is min(f/p,(1−1/p)(1−f))/w. Indeed the integral of one periodic length-1/p interval over an f-arc ranges between max(0,f+1/p−1) and min(f,1/p), by translating to overlap or disjoint as far as possible. Sum over the actual cells, using their exact widths and labels. It gives a safe but possibly non-sharp physical total bound because all start phases are tied by w times the actual left endpoints.

For chi-class C of size m=(p−1)/2, residual H_s=G_s−(1/m)Σ_{a∈C}G_a has derivative +(m−1)/m in sector s, −1/m in other same-class sectors, 0 otherwise. It rises once, falls monotonically along the complementary circle; osc(H_s)=(m−1)/(mp). Consequently its signed cell integral is at most
min((1−1/m) f,(m−1)/(mp),(1−f)/m)/w,
and negative absolute value at most min(f/m,(m−1)/(mp),(1−f)(1−1/m))/w. The same-class signed support and complement are both used. At p7, m=3, the exact residual knot values after multiplying 147 (j=0,...,6) are:
s1: −4,−4,10,3,3,−4,−4;
s2: −1,−1,−8,6,6,−1,−1;
s4: 5,5,−2,−9,−9,5,5;
s3: −5,−5,−5,−5,9,9,2;
s5: 1,1,1,1,−6,−6,8;
s6: 4,4,4,4,−3,−3,−10.
Thus supremum |H_s|=10/147 and osc=14/147=2/21; no need for denominator-limited kernel sampling. This is an exact p1 tax conditioned on widths: if every cell has wℓ≥8/21 then positive residual≤p1/4. More generally residual≤Σ min(2ℓ/3,2/(21w)); short cells are charged by mass, long cells by boundary swing. Negative absolute bound uses ℓ/3. A blanket positive 1/4 tax for arbitrary marked cells is false: a short cell lying entirely in its own target sector attains ratio 2/3. To prove it for actual sector cores requires a genuine physical restriction.

**Monotone tail bound for raw Delta, with exact cutoff.** At p7, U_7(f)≤min(6wℓ/7,6/49); hence the raw positive discrepancy satisfies
Delta_w≤B(w):=Σ_i min(6ℓ_i/7,6/(49w)).
The RHS is monotone, unlike the actual discrepancy. Fix core, φ=p0+p1/7, cap=1979/4004, slack=cap−φ>0. The exact first integer w>max body certified by this envelope is found by sorting widths/binary searching a monotone rational predicate. This is at least as good as the raw endpoint count bound; there is no global assertion about cores with nonpositive slack. If all cell widths satisfy wℓ≥24/49 then B(w)≤p1/4, a simple sufficient geometric condition.

Exact rational replay with D=lcm(7e:e in E',e>0), interval endpoints a/D, b/D, named cells merged only when adjacent with the same missing phase. With integer cell lengths L_i the bound numerator over 49Dw is Σ min(42 L_i w,6D). On each source named core (requiring w>max body), thresholds:
|core|cells|endpoint count cutoff clipped to >max|new width cutoff|
|---|---:|---:|---:|
|0,1,2,3,4,5,6,7|28|26|22|
|0,1,3,5,7,9,10,11|60|20|12|
|0,1,2,20,21,22,40|89|41|41|
|0,1,2,30,31,32,60,61|220|81|62|
|0,1,2,40,41,42,80,81|297|112|82|
In particular consecutive-eight certifies w≥22 rather than26; cluster 40/80 certifies all far w≥82 rather than112. These are sufficient analytic tail thresholds and do not assert the omitted finite region is bad. Physical phase dependence may improve them further.

Archived lenses [named p1-tax envelope S40](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_p1_tax_envelope_codex_s40.py), [marked-window relative density](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md), [clock resonance debt](https://github.com/eliottcassidy2000/math/commit/a9f5389eb8299d39a674b34ef9dbd46bf199a463). Peer [false monotone carrier cutoff](https://github.com/eliottcassidy2000/each-problem/commit/e7481103e48fd64987927e57ada270575d242369): monotonicity here belongs only to a proven upper envelope, not the actual optimum. Full CAP9/LRC14 remains open.
