# S553a: exact maximum clearance of every primitive additive-return triple

Source [S553a](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57898-L57906) confirms the quarter-threshold measure formula independently. The next invariant, maximum clearance itself, has a different and much simpler mod-3 classification.

Let a,b distinct coprime positive integers and c=a+b. Then their maximum simultaneous nearest-integer distance is
 Λ(a,b,a+b)=
 1/3                                      if b−a≡0 mod3;
 1/3−1/[3(2a+b)]                         if b−a≡1 mod3;
 1/3−1/[3(a+2b)]                         if b−a≡2 mod3.

Proof: the three fractional positions (x,y,{x+y}) cannot all lie strictly above clearance 1/3, because the allowed sum windows force x+y≤1−h or x+y≥1+h, while x,y∈[h,1−h]. For h≤1/3 the same two symmetric triangular regions used in the [Bernoulli measure theorem](https://github.com/eliottcassidy2000/each-problem/commit/3b068ea3ca7fa78caa2018700e49938e67e7ef0a) apply. The lower triangle x,y≥h, x+y≤1−h meets the actual line bx−ay∈Z iff the closed interval
 [(2a+b)h−a, b−(a+2b)h]
 contains an integer j. This follows by taking the linear functional at the triangle's extreme vertices and by Bézout, which realizes every point with integral determinant on the coprime torus line. Reflection handles the upper triangle.

At h=1/3 the interval collapses to j*=(b−a)/3. For each integer j its best feasible h is min((a+j)/(2a+b),(b−j)/(a+2b)). For j≤j* the first expression binds, and for j≥j* the second binds. Only floor and ceil of j* need be tested. If j* is integral they coincide. Otherwise its fractional part is 1/3 or 2/3; the nearer integer strictly wins because the two positive denominator factors 2a+b and a+2b are within a strict factor of two. This gives the displayed formula.

Each optimum has exactly two reduced-time witnesses per period: one point from the maximizing integer slice in the lower triangle (a vertex when its determinant bound is saturated, or the degenerate point when h=1/3), and its reflection. They are distinct because common positive clearance cannot occur at t=0 or t=1/2 for an additive triple. Bézout computes each time rationally.

Consequently the primitive tight max-clearance case is {1,2,3}; all other primitive additive-return triples have clearance >1/4. The {1,6,7} minimum measure example actually has maximum clearance 4/13, far from 1/4 in comparison with the tight AP. This explicitly separates maximum from measure even within the same named arithmetic family. Numerical event-max checks on 271 coprime a≤25<b≤30 (with b>a, not necessarily b>25) agreed; the proof is all-order and exact. This does not settle max-clearance rigidity for nonadditive triples.
