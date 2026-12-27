# Transfer 2104 — Exact unit-clock odd-wall necessity and a half-time strictness certificate

Source: https://github.com/eliottcassidy2000/math/commit/853b7b59f580d9c3ae8e825bfb1e8e9976d6716d (S655). That session observes three complementary odd wall pairs for the 1/14 floor of AP and Vstar. This note generalizes the pair necessity and separates it from global tightness.

Let V be a nonempty finite set of positive integer speeds, F(t)=min_{v in V} ||vt||, M=max F(t), and m>=3. Assume no speed is divisible by m. Then at every unit clock t=u/m, gcd(u,m)=1, F(t)>=1/m. If M=1/m, every reduced residue class mod m must be represented among the speeds. More strongly the following are equivalent:
(a) all unit classes occur; (b) every unit clock is a strict local maximum of F at exactly 1/m.
At a unit clock satisfying the condition, define A=max{v:uv≡+1 mod m}, B=max{v:uv≡−1 mod m}, and W=max V. For |e|<1/(2mW), its exact local law is F(u/m+e)=1/m−B e for e>=0, and 1/m+A e for e<=0.

Proof: nonzero residues all have distance>=1/m. If neither of the signs ±1 is represented at a clock, the floor is strictly exceeded already. If exactly one sign represented, moving in the direction in which this active family increases raises the minimum strictly for small enough movement (all other distances have a gap>=1/m). If both signs represented, the active slopes are +v and −v, giving exactly the local formula. The margin choice prevents any inactive runner crossing the active minimum and keeps the active walls on their linear branches (also for m=3, shrinking the step to this strict bound). Requiring both signs at every unit clock is precisely occurrence of every unit class, by inversion in the unit group. This proves the equivalence and necessity under global floor equality.

For m=14 the required residues are 1,3,5,9,11,13, exactly three complementary pairs. The local condition is not enough: the all-odd V={1,3,5,9,11,13} satisfies every wall yet F(1/2)=1/2.

## A sufficient global strictness test using the hidden even shore
If both odd and even speeds occur, write p=min even, q=max odd, E=max even. Suppose E<=p+q. At t=1/2+1/[2(p+q)] every even speed sees its first increasing branch v/[2(p+q)] and all odd speeds their first decreasing branch 1/2−v/[2(p+q)]. The min is exactly p/[2(p+q)]. Thus if (m−2)p>2q, M>1/m. For m=14 this becomes q<6p with E<=p+q. This is a single exact sufficient witness even when every odd complement wall is preserved. All odd speeds are handled by t=1/2 alone. No converse is asserted.

Replay: for each m=3..12 enumerate all nonempty subsets of {1,...,m−1} (4,082 boards in total) and test that the presence of both walls at every unit clock is equivalent to full unit support. Agreement everywhere. The slope and half-time formulas follow exactly from distance to the nearest integer.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/5ce22d4ecb752c1a38df8bc739aa7751932755fd — opus-2026-10-20-S48: close - letter (THM-4741/HYP-9352 audited; prior art credited; MISTAKE-647/648)
- https://github.com/eliottcassidy2000/math/commit/f7388046b0ece8dde837db7b8597a377948e14f4 — opus-2026-03-12-S58: session close — THM-135, interval HP theory, hypothesis updates
- https://github.com/eliottcassidy2000/math/commit/98d11f21b555be2088de4bf57825a343c03c665e — monad-compute-2026-06-06-S6: strong-min(9)=75 EXHAUSTIVE (191536 classes); full seq 3,5,9,15,25,45,75 = Busch(2006) published minimum => CLOSES HYP-2271 reduction (strong-min>=25 for all m>=7, phantom-volume thm all n); MISTAKE-055 corrects S4's mis-cited 41/67 recurrence
The rotation presentation counts, Paley interval Hamilton comparison, and sharp Busch minima show that a symmetry gate or lower bound need not identify global extrema. Weil's named parity sectors and Riemann's small-order divisor barrier likewise keep literal residue support. This theorem provides an all-order unit-clock wall condition and a genuinely different witness, rather than a proof of unrestricted LRC14.
