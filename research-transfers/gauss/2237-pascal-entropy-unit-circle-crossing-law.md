# Transfer 2237 — exact unit-circle crossings in the Pascal entropy ladder

Source https://github.com/eliottcassidy2000/math/commit/7698ac668497e47914794938c6a240f5e1917a74 (KPS June15 S2). The positive dominant root beta_d of x^d-x^(d-1)-1 is the growth constant of the {1,d} reduction tilings. The archive identifies entropy with log beta_d; it should not generally be identified with log Mahler measure of the full polynomial. Here is the exact crossing law.

For d>=2 consider p_t(z)=z^(d-1)(z-1)-t, parameter 0<t<=1. As t→0+ exactly one root is outside the closed unit disk, the positive real root >1; the other d−1 roots tend to zero by continuity (the simple root at1 moves out by derivative). If a root is on the unit circle and nonreal, write z=e^(i theta), 0<theta<pi, and use conjugation for the lower half. Then
z-1=2 sin(theta/2) exp(i(theta/2+pi/2)).
The conditions for t real positive are theta=(4j-1)pi/(2d-1), j>=1, and t=2 sin(theta/2). Since t<=1, theta<=pi/3, equivalently j<=(d+1)/6. The point z=-1 would require |t|=2, excluded; z=1 would give t=0. Every unit-circle crossing is simple, since p_t'(z)=z^(d-2)(d z-(d-1))≠0 there. Moreover implicit differentiation gives
d log|z|/d log t = Re[(z-1)/(d z-(d-1))]
= (2d-1)(1-cos theta)/|d z-(d-1)|² >0
on the circle. So all boundary crossings are outward and none reverse.

Therefore at t=1 the exact number of roots strictly outside the unit disk, with multiplicities, is 1+2 floor(d/6), and there is one conjugate pair of unit-modulus roots iff d≡5 mod6 (then the roots are primitive sixth roots of unity). The remaining roots lie strictly inside. The formula also holds at d=1 separately. For d<=5 the full polynomial's Mahler measure equals beta_d, while at d>=6 it is strictly greater. This is a rigorous arithmetic boundary in the entropy/regulator analogy, not merely numerical evidence for a Pisot cliff. The root count alone does not prove that every outside root is a Galois conjugate of beta_d if the polynomial is reducible. At d=5 the known cyclotomic factor x²-x+1 explains precisely the zero radial correction.

The physical gap-d tournament reduction from transfer 2234 makes the entropy literal. Euler's exact constant-conductance result for the sliding blocks (d>=4) also keeps this family as a concrete finite graph rather than turning the root into a decorative constant.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/ba73910579b7c9c25ba4c1019a5d10c0e05aa91b — kind-pasteur-2026-07-02-S6: HYP-3963 MODULE 6 CORE -- cert_ladder + ladder_walk sorry-free first build, std axioms (depth-d nested certificate; SepChain decidable; constant inflati
- https://github.com/eliottcassidy2000/math/commit/720c791918172478b9878f834448e09b306b474c — mac-mini-2026-07-06-S1: HYP-4232 CONFIRMED + session log
- https://github.com/eliottcassidy2000/math/commit/655ef72520c0b6b3e081490e5033169546af24fb — opus-2026-07-07-S141: the homomorphism ladder -- purely graph-theoretic LRC (witness = linear circular coloring; LRC(14) => GRAPH-14 => MOTZKIN-14; linearization gap named; GRAPH-L
