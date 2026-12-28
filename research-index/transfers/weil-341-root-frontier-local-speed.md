# Transfer 341 — exact local sibling saving in the stopped frontier current

Source [Opus Oct17 S42](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), index 4986. Read the actual root_transport_frontier_energy_20261017.py update rule.

At N the three added odd sites are m1=4N−3, m2=4N−1, m3=2N−1. Their raw weights are w(m1),w(m2),thr(m3), where w=2 on 2 mod3 and −1 otherwise, thr=−2 on 1 mod3 and +1 otherwise. Total absolute weight is exactly 4 for each N mod3.

Let C_Y(N) be the stopped coefficient vector on first entry ≤Y, including only actual hitting sources (a nonhitting source contributes zero). Its increments have l1 and l2 norm ≤4. A strict periodic saving holds for 2N−1>Y:
if N≡1 or 9 mod12, the increment has l1 norm ≤2.

Indeed N≡1 mod4 gives s=m3≡1 mod8 and m2=2s+1, both already seeds, and both exceed Y. The odd transport of s has a=2 and positive sign, that of 2s+1 has a=1 and negative sign. Their odd successors are U(s)=(3s+1)/4 and U(2s+1)=3s+2=4U(s)+1. The latter collapses to the former under the canonical seed operation, so the same first frontier entry follows, with opposite signs, or both fail to enter. Their combined weight has magnitude |w(m2)−thr(m3)|. For N mod3=0 or1 this equals1, while |w(m1)|=1; for N mod3=2 both magnitudes are2. Thus 2 of every 12 steps save 2 independently of any eventual convergence. The bound is valid for vector and scalar invariant.

Across any L consecutive updates entirely above that cutoff, ||C_Y(N+L)−C_Y(N)||₂ ≤ ||...||₁ ≤ (11/3)L+4, since the two saving classes per 12 give at least 2 floor(L/12). Exact check of the weight and sibling law at 12,500 marked N≤50,000. The slope 11/3 is an upper envelope, not a claimed optimal speed; other cross-time cancellation could improve it.

In particular if an octave or other window contains a large frontier norm H at a site and extends ≥floor((H−4)/(2·(11/3))) cells in one direction, those cells have norm ≥H/2. Thus an averaged local energy bound controls spikes at the cubic-root scale (same exponent as S42, stronger literal speed constant). The unproved step is the averaged E_Y bound itself. This uses the physical first-hit order: a sibling already frozen on the frontier cannot be silently merged. Compare the peer's [first-hit joins](https://app.slack.com/archives/C0CR5PHT4LR/p1798440511641439), where a shared terminal is not the first meeting.
