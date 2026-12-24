# S6351 — Primitive Pythagorean square edges inject into distinct elliptic j-invariants

Source: [archive](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/torsion_thresholds_square_sum_20261129). Exact result in stated carrier.

For the archived signed-square elliptic curve E_{a,b}:y²=x(x+a²)(x−b²), a,b>0 rational, set u=a²/b². Its standard invariant is
j=256(u²+u+1)³/[u²(u+1)²]=256(t+1)³/(t+2), t=u+1/u≥2.
This follows from the cubic discriminant and c4 (or the Legendre parameter −u). The last expression is strictly increasing on t≥2, since its derivative is 256(t+1)²(2t+5)/(t+2)²>0. Thus equality of j is equivalent to u'=u or 1/u, and positive leg ratios agree or are swapped.

A primitive Pythagorean edge (a²,b²) with gcd(a,b)=1 and a²+b²=c² therefore determines a distinct j from every different primitive unordered edge: scaling is the only way two positive primitive ratios could agree and primitivity forces scale one. The two signed orientations are quadratic twists by −1 and are not Q-isomorphic. Indeed edge a=b is impossible, so t>2 and j>1728; j is also nonzero. For j distinct from 0,1728 the only geometric automorphisms fixing identity are ±1, so the nontrivial rational quadratic twist cannot be rationally isomorphic to the original (equivalently this follows from Weierstrass scaling). Hence oriented primitive square-sum edges inject into distinct rational elliptic isomorphism classes, each with exact torsion C2×C4 by the source's halving theorem, while forgetting orientation identifies exactly the twists under j. This extends the 9–16 example to all primitive Pythagorean edges; it does not assert distinct congruent-number areas or rank estimates.
