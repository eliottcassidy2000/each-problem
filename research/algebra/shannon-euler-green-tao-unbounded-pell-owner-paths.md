# Unbounded prime-owner Pell paths: Green–Tao embedding

Unconditional consequence of [Green–Tao, Annals of Mathematics 167 (2008)](https://annals.math.princeton.edu/2008/167-2/p03) and the [S116b both-prime forest](https://github.com/eliottcassidy2000/each-problem/commit/6c91e1e209bc591d8beb446289e75c394e627d6d). Although each fixed N has logarithmically bounded path components, their lengths are unbounded across N=3 mod8. This is not a counterexample to prime-square representation.

## Construction

For any r>=1 define c_0=0, c_1=4, c_{i+2}=-4c_{i+1}-c_i through c_r. These are all distinct: after c_1, signs alternate and magnitudes strictly grow, as follows immediately by induction. All c_i are multiples of 4. The exact invariant c_i²+4c_i c_{i+1}+c_{i+1}²=16 holds by substituting the recurrence.

Let C=max |c_i| and take a prime arithmetic progression b+jD, 0<=j<=101C, with D>0, from Green–Tao. Put A=b+100CD and q_i=A+D c_i for 0<=i<=r. These are distinct odd primes: their indices lie in [99C,101C], so even if 2 were the first term, none is 2. For i<r define
a_i=A-D(c_i+c_{i+1}).
Then a_i is positive odd, q_i and q_{i+1} have the same residue as A mod4, and
a_i²+2q_i q_{i+1}=3A²+D²(c_i²+4c_i c_{i+1}+c_{i+1}²)=3A²+16D²=:N.
In particular N=3 mod8.

The full physical height constraint holds: A>=100CD, q_i>=.99A, a_i>=.98A, and sqrt(N)/2<.9A (C>=4 and D/A<=1/(100C)). Therefore both primes exceed sqrt(N)/2, so every edge q_i--q_{i+1} is in the residual nonsquare semiprime graph. Their distinct prime vertices give a path of r edges, which by the forest theorem sits inside a path component of at least r edges. Arbitrarily large N for fixed r are obtained by using a longer progression and translating the chosen index farther from its start.

## Consequence

Every proposed universal constant bound on path length is false unconditionally. The logarithmic-in-N bound may still be improved asymptotically, since Green–Tao supplies no comparable upper bound on the height of the constructed N. In the construction the invariant (a+p+t)²-3N=-48D² is precisely the integral Pell norm (Euler's refinement); its large size explains why this embedding does not show logarithmic sharpness.

The prime projection uses a whole prime AP, not a conjectural fixed-gap prime tuple. It realizes arbitrarily long arithmetic owner chains but does not assert every residual candidate is composite.
