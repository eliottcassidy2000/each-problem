# Complete integral symmetric/antisymmetric balance chart

Source: [Opus S90bq](https://github.com/eliottcassidy2000/math/commit/259ac07dd7262f879e79c00fbe88bab878849fde), the Fibonacci/hyperbolic S/A addition. This is an exact inverse theorem, not a universal solver for arbitrary equations.

**Theorem.** Every nonnegative pair (x,y) satisfying x²−5y²=±4 is (L_n,F_n) for a unique n≥0. The sign is (−1)^n. Hence positive rational balance addresses r=y/x that admit an integral representative on either of these two norm shells are precisely the Fibonacci/Lucas addresses (the representative need not be primitive).

Proof: x,y must have the same parity mod 4. For y≥2, y<x<3y and x<5y, so the integral transformation
 D(x,y)=((5y−x)/2,(x−y)/2)
 has nonnegative coordinates, strictly decreases y, and negates the norm x²−5y². For y=1 the only possible x are 1 and 3, with D(3,1)=(1,1), D(1,1)=(2,0). At y=0 necessarily x=2. The unique inverse is ((x+5y)/2,(x+y)/2), exactly multiplication by phi=(1+sqrt5)/2 in the quadratic integer ring using (x+y sqrt5)/2. Induction yields the named Lucas and Fibonacci sequence. Distinct pairs follow from strict increase after the first small rungs. On even n the ratio sqrt(5)y/x=tanh(n log phi), on odd n it is coth(n log phi); this norm-sign distinction must not be discarded. The projective doubling (x,y) -> (x²+5y²,2xy) up to scalar 2 is the literal S/A double-angle. The integer chart shows why merely a positive real Cayley address is not a certificate of an integral solution.

Replay: enumerated y=0..1000 and both signs; all 17 pairs matched the recurrence. Exact proof is unbounded. This has the same named-lift versus projected-value distinction as the prior odd-table and Fermat spinor registers. It does not settle a Collatz descent or a Pell equation with arbitrary discriminant.