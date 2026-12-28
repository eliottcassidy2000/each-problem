# Transfer 2672 — Actual CRT holes across the 5/6/7 geometry transition

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45349 S225: spherical (2,3,5), Euclidean (2,3,6), hyperbolic (2,3,7) are distinct geometric regimes, not a theorem about tournament order or LRC. Transfer 2669 showed the minimum uncovered density for hyperbolic triples of single residue classes is 1/8 at 2,4,8. Here is the exact named three-class law on the fixed 2,3,c axis and its general coprime extension.

Fix one class mod2 and one class mod3. Exactly two of the six residues mod6 survive, sharing their parity and having two different mod3 residues. Add an arbitrary class C mod c; g=gcd(c,6). Each surviving mod6 class compatible with C modulo g intersects the new class in density 1/lcm(6,c)=g/(6c), and these intersections are disjoint. Thus the minimum possible uncovered density, over residue choices, is
    g=1: 1/3−1/(3c)
    g=2: 1/3−2/(3c)
    g=3: 1/3−1/(2c)
    g=6: 1/3−1/c.
For a random uniform C, the number of compatible survivor residues is respectively always2; 2 or0 equally likely; 1 with probability2/3 or0; 1 with probability1/3 or0. Thus actual residue ownership and gcd determine the complete density distribution. At c=5,6,7 the worst uncovered densities are **4/15,1/6,2/7**, respectively. None is zero in the spherical/Euclidean cases, and the worst physical hole *increases* from 6 to7 even as the reciprocal curvature passes through zero. The geometric sign transition is not the CRT covering transition.

General statement: take coprime a,b>=2, eliminate residue classes A mod a, B mod b. Put g_a=gcd(a,c), g_b=gcd(b,c) (coprime). Condition within the new class C mod c is uniform over compatible residues modulo a and b, independently by CRT. If eps_a=1[C≡A mod g_a] and eps_b=1[C≡B mod g_b], the fraction of that new stripe that was previously safe is
    (1−eps_a g_a/a)(1−eps_b g_b/b).
So uncovered density after all three is
    (1−1/a)(1−1/b) − (1/c)(1−eps_a g_a/a)(1−eps_b g_b/b).
In the uniform C ensemble, eps_a and eps_b are independent Bernoulli with probabilities1/g_a,1/g_b. This recovers the above four cases and provides an exact finite sidecar for a triple of actual residue owners. In particular, even at equal curvature the hole can vary if gcd geometry differs. It also explains why the finite-offset CRT obstruction in the new transcript pass does not decide prime placement in a square shell.

No infinite LRC or Legendre conclusion follows; this is the precisely specified residue-class model. 
Fresh archive lenses:
- https://github.com/eliottcassidy2000/math/commit/3da711d23e2c45df51bdeee6e5fdce4b162a0e41 — Dilation-invariance of failed scalar floor: distinguish the actual congruence pattern from magnitude.
- https://github.com/eliottcassidy2000/math/commit/3a5bb6c40403285d9878dde689f8364e6e17e184 — R-tail zeta3: a complete-period mean is not a local support certificate.
- https://github.com/eliottcassidy2000/math/commit/d1543d0b6c759c7e2b97e210e8e5e7d5e89e3ee0 — Complement-even reframings: preserve phase alignment under reflection.
