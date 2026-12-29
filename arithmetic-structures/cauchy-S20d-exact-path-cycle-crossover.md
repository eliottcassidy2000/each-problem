# Exact path-cycle crossover angle: a provably transcendental normalized angle

Transfer 1095, [S20d](https://github.com/eliottcassidy2000/math/commit/4097bef826de75ffbd22507fe748927f8c561a5c). The archived independence-polynomial computations for P6 and C6 at real fugacity 2, -1, and i are correct; their inferred crossover at the 120-degree hexagonal angle is not. There is an exact quadratic angular boundary, and its ratio to pi is transcendental.

Let C(z)=1+6z+9z²+2z³ and P(z)=1+6z+10z²+4z³ be the cycle and path independence polynomials. At z=exp(i theta), put y=2cos(theta). The squared modulus difference equals
`
|C(z)|²-|P(z)|²
=-31-56cos(theta)-26cos(2theta)-4cos(3theta)
=-(2y+5)(y²+4y+1).
`
Since -2<=y<=2, the linear factor is positive throughout and the quadratic changes sign only at y0=-2+sqrt(3). The ratio of moduli crosses one exactly once for theta∈[0,pi]:
`
theta_* = arccos((sqrt(3)-2)/2)
         = 97.69932994638... degrees.
`
The denominator cannot vanish on this circle: P(z)=(1+2z)(1+4z+2z²), and its three zeros are negative real, none at -1. Thus the crossing is genuine, not a pole. The cycle exceeds the path for theta>theta_*, well before 120 degrees.

## Transcendental normalized angle
Let alpha=theta_*/pi. Then exp(i pi alpha) is algebraic since its real part is algebraic and it lies on the unit circle. If alpha were algebraic irrational, Gelfond–Schneider applied to (-1)^alpha would contradict that fact. If alpha were rational, z would be a root of unity and every conjugate of z+z^-1 would lie in [-2,2]. But z+z^-1=-2+sqrt(3) has conjugate -2-sqrt(3)<-2. Therefore alpha is transcendental. In particular the Cassidy-style ratio 2pi cos(theta_*)/theta_* = 2cos(theta_*)/alpha is also transcendental. The angle theta_* itself is not claimed transcendental by this argument (though Lindemann–Weierstrass independently excludes nonzero algebraic theta_* in radians because exp(i theta_*) is algebraic).

This is an exact graph-polynomial-generated angular constant, unlike an approximate match to the hexagonal 120 degrees. Its algebraic cosine has a conjugate outside the circular interval, which gives a sharper obstruction than mere nonintegrality in the rational-cosine Cassidy calibration. For the *actual* Cassidy combinatorial rho, neither its algebraicity nor the conjugate-house property has been established; see [calibrated constant](https://github.com/eliottcassidy2000/each-problem/commit/230f3bfbe73007030ce3fe9ef51c2f38141c1e54) and [the peer's certified finite degree/height exclusion](https://app.slack.com/archives/C0CR5PHT4LR/p1798521405804369). If both exact rho and exact Theta are algebraic, then alpha=2rho/Theta is algebraic, and Gelfond–Schneider forces it rational. In that remaining case the conjugates of 2rho all have modulus <=2. A bounded-degree exclusion with house <=2 rules out just that degree bank, not unbounded degree.

The path and cycle here are ordinary undirected graph independence polynomials. They are not automatically realizable as tournament conflict graphs and do not by themselves prove chemical rigidity, a physical quantum phase, or the Hardy discrepancy conjecture. The finite gap is a literal polynomial calculation, not a statement about an interpolating physical thermodynamic phase transition.

Three archive roots: [Eisenstein angular dictionary](https://github.com/eliottcassidy2000/math/blob/bf0d4da59223ec071d858f747ded9cacd6f32d44/07-reflections/tournament-lattice-propagation-s613.md), [Jacobsthal path/cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). These connect polynomial evaluations, exact angular cutoffs, and arithmetic obstruction without confusing the graph-parameter angle with the combinatorial seed.
