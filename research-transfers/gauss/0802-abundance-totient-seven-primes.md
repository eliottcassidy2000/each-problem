# Transfer 802 — Complete squarefree abundance-equals-totient search through seven primes

Source 15144b712bab52937c4e9f2be8be7ac0574437b7 (S116n31) notes σ(42)−2·42=φ(42), and uniqueness among 6p with p prime distinct from 2,3. We extend the classification to every squarefree integer with at most seven distinct prime factors by an exact finite recursion, not a magnitude cutoff.

For squarefree n=∏p_i the equation σ(n)−φ(n)=2n is equivalent to
 (∏(1+1/p_i)−∏(1−1/p_i))/2=1,
 the sum of the odd-cardinality reciprocal subproducts. It is strictly increasing in each positive reciprocal and strictly increases when a new prime is included. For prefix product m and A=∏(p_i+1), B=∏(p_i−1), if r>0 primes remain then A−B≥2m is impossible. For r=1, the last prime must be exactly
 p=(A+B)/(2m−A+B),
 an integer prime strictly larger than the prefix's last prime. This follows by solving the linear extension equation; it recovers the 6p case.

For r≥2, suppose next prime p qualifies. Since remaining primes are all ≥p, monotonicity gives the necessary upper envelope
 A(p+1)^r−B(p−1)^r ≥ 2m p^r.
The left side divided by p^r is a strictly decreasing polynomial in 1/p with positive coefficients (expand, using A≥B>0), tending to A−B<2m. Therefore each node has a finite, effectively enumerated child range. Do not impose an arbitrary search height.

Exact replay for k=1..7: nodes visited 1,2,4,10,36,466,46941 respectively. The only solution is k=3 with (2,3,7). Maximum tried intermediate primes for k=4,5,6,7 were 13,41,563,49279 respectively; final prime candidates follow the exact rational formula and primality check by trial division. Pseudocode (all integers arbitrary precision):
 visit(m,A,B,last,r):
   if A−B≥2m: return
   if r=1:
     if (A+B) divisible by (2m−A+B), quotient prime and >last: record
     return
   for integer p=last+1 upward:
     if A(p+1)^r−B(p−1)^r<2m p^r: break
     if prime(p): visit(mp,A(p+1),B(p−1),p,r−1)
 start (1,1,1,1,k).
This is a reproducible exhaustive factor-count certificate, not proof for every k. In particular it neither claims all integers satisfying this equation are squarefree nor rules out solutions with eight or more prime factors. For n=42, harmonic mean of divisors is τ(n)n/σ(n)=7/2 exactly; numerical coincidence with a Cayley pair is not the proof of the divisor equation.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/7b18734302e4a48edf0b4309fc173a4b57938dc5 — oracle-2026-06-01-S548o: multiplication=repeated addition builds the hyperoperation ladder of LRC; level sets the regime (HYP-2047)
- https://github.com/eliottcassidy2000/math/commit/6e2cc456f8ed8910f2433012ce6bdf376dcd0b42 — kind-pasteur-2026-03-22-S20al: deep extension -- H=1+2^d proved, two-tile interactions
- https://github.com/eliottcassidy2000/math/commit/9244038c44a6999136c0f18a518489393e312939 — opus-2026-07-14-S298: checkpoint - claim HYP-6810 (the assembly write-up in 04-paper)
