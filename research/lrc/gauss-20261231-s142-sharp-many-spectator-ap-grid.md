# Sharp asymptotic number of spectators needed to destroy a scaled-AP maximum
Gauss transfer 3359/5415, Klein 2026-07-05 S142.
Source https://github.com/eliottcassidy2000/math/commit/829b774c31a44780e1ec9c2102807bd4f4382b49 (free-rider on the AP optimum). Hadamard's many-spectator unit-grid bound and Ramanujan's composite two-spectator results were reported in Slack. This transfer determines the sharp asymptotic scale and leading constant for arbitrary many spectators. It concerns destroying a base maximum, not an unrestricted Lonely Runner inequality.

## Theorem
For q>=3 let d(q) be the smallest number of distinct added positive speeds x_i, none divisible by qm and none already in the scaled AP base {m,2m,...,(q-1)m}, for SOME positive integer m, such that the maximum of the augmented bank is STRICTLY less than 1/q. Then, uniformly over integers q tending to infinity (not just primes),
   d(q) = (e^(-gamma)/2 + o(1)) q/log log q,
where gamma is Euler's constant. Requiring the whole augmented bank to be primitive does not change this statement.

The q circle marks 0,mt,...,(q-1)mt must be equispaced for every clearance to be >=1/q, by counting their circular gaps. Thus the base maximum is 1/q, and its optimizing times exactly k/(qm) with gcd(k,q)=1. The augmented maximum is strictly smaller iff every such closed grid tick is killed by at least one strict bad inequality. Attainment by continuity is essential for strictness.

## Lower bound (even on the smaller unit grid)
Restrict to k coprime to qm. For any added speed x with Q=qm/gcd(x,qm)>1, the phases x k/(qm) modulo1 are the unit labels modulo Q, uniformly, by the surjective reduction of unit groups and invertible multiplier. If Q<=q no label is strictly bad. For q<Q<=q^2, the number of bad labels is at most 2Q/q, so bad fraction <= 2Q/(q phi(Q)).

We need a uniform totient estimate in this range. Mertens' prime product theorem gives prod_{p<=y}(1-1/p)^(-1)=(e^gamma+o(1)) log y. Split the prime divisors of Q at y=log Q. For p>y there are at most log Q/log y such primes, and log(1-1/p)^(-1)<=2/p. Their combined factor is <=exp(2/log y)=1+o(1). Thus for q<Q<=q^2,
   Q/phi(Q) <= (e^gamma+o(1)) log log Q <= (e^gamma+o(1)) log log q,
uniformly. This is the elementary maximal-order upper direction; no assumption about the actual factorization pattern of Q is imposed.

For Q>q^2 use Möbius inclusion-exclusion to count unit labels in the interval (0,Q/q). Each divisor contributes a floor error <=1; accounting for both ends the bad fraction is <=2/q+2*2^omega(Q)/phi(Q). The elementary factorization bound 2^omega(Q)*sqrt(Q)/phi(Q)<=sqrt(30) follows prime by prime: at prime powers p^e the factor is 2*p^(1-e/2)/(p-1); only p=2,3,5 can exceed one, and their product at e=1 is sqrt(30). Hence for Q>q^2 the bad fraction is O(1/q), negligible relative to log log q/q.

Therefore over ALL possible reduced orders each added speed kills at most (2e^gamma+o(1))*log log q/q of the full-unit grid. A union of fewer than the reciprocal cannot cover that grid. This gives
   d(q) >= (e^(-gamma)/2-o(1)) q/log log q.
All bad fractions use strict inequalities, so endpoint equality is a legitimate surviving witness.

## Upper bound (cover the ENTIRE base-optimal grid, including nonunits)
Let P be the product of primes <=(log q)/2, and put Q=P*(floor(q/P)+1). By the prime number theorem, P=q^(1/2+o(1)), so Q>q, Q=q+o(q), and Q is composite for large q. Set m=Q.

For every folded unit class +/-a mod Q choose one representative a in [1,Q-1] and add speed q*a. This contributes phi(Q)/2 distinct speeds. For every prime p|Q with p NOT dividing q, additionally add speed q Q/p. These contribute at most omega(Q) more distinct speeds. No speed equals a base speed: for unit a, Q does not divide q*a since Q>q; for the prime blockers Q|q Q/p iff p|q, which was excluded. None is divisible by qQ. The prime blockers' a=Q/p are not unit residues since Q is composite, and have distinct a's.

At any base-optimal tick k/(qQ), if gcd(k,Q)=1 choose a congruent to +/- inverse(k) mod Q. Its added phase has clearance 1/Q<1/q, killing the tick. Otherwise take a prime p|gcd(k,Q); it cannot divide q because gcd(k,q)=1. The corresponding prime blocker gives phase k/p integral, killing the tick. Thus every maximizing time is killed, including those with k nonunit modulo m. Strictly smaller maximum follows by compactness.

Our number of additions is
 phi(Q)/2+omega(Q) <= (Q/2)*prod_{p|P}(1-1/p)+omega(Q)
 = (e^(-gamma)/2+o(1)) q/log log q
by Mertens' theorem and Q=q+o(q). The trivial omega(Q)<=log_2 Q is negligible. The overall gcd of the augmented bank is gcd(q,Q) (in particular a=1 is among the folded representatives); divide throughout by that gcd to obtain a primitive example without altering margin or the number of extras. This proves the matching upper bound for all q.

## Relation to the source and scope
The source's fixed number of tops free-rides at the base's small AP denominator. The new asymptotic shows the exact obstruction budget when the common dilation and number of tops are allowed to grow: the maximizer grid tolerates Theta(q/log log q) arbitrary nondivisible spectators, with the sharp constant. A lower bound merely on unit ticks would not give the construction; the extra prime blockers specifically pay for nonunit ticks in the full base grid. It does not identify the maximum below 1/q or prove the archived 12-speed second-value gap.

Three archive lenses: [private-prime isolation](https://github.com/eliottcassidy2000/math/commit/0e58d9c1594c6c7bd70de9a1394a66cba6b8e5c9), [blind-erasure wheel budget](https://github.com/eliottcassidy2000/math/commit/337a419b1407e25f33f996ba584646dbd220185a), [CRT occupancy polynomial](https://github.com/eliottcassidy2000/math/commit/313eb200bb8a4c1a6c27c1812a45484aa031ebf5). The proof uses classical PNT and Mertens prime product, together with exact elementary residue counts. No Lean build claimed.
