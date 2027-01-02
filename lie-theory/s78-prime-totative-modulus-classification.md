# S78 complementary sieve: exact moduli with only prime nontrivial totatives

Source [S78](https://github.com/eliottcassidy2000/math/commit/59170d06a1dab63fcb0f8d024ca4b520f6956f4b), complementary_sieve.py personally read to EOF. The archive observes E8 exponents of order 30 consist of 1 and seven primes. The exact arithmetic scope is:

**Theorem.** All integers a with 1<a<h and gcd(a,h)=1 are prime iff h∈{1,2,3,4,6,8,12,18,24,30}. In particular 30 is the largest such modulus.

Proof. Let p be the smallest prime not dividing h. The smallest composite coprime to h is p²: every prime divisor of any coprime integer is ≥p, and p² itself is coprime. Thus the property holds iff h<p² (equality impossible). For p=2, h odd and h<4 gives 1,3. For p=3, h even, 3∤h, h<9 gives 2,4,8. For p=5, 6|h, 5∤h, h<25 gives 6,12,18,24. For p=7, 30|h and h<49 gives 30. For p>=11, the preceding primorial P divides h and exceeds p²: base 210>121; induction P' =P p>p³>4p²>p_next² by Bertrand's postulate. No later case.

Among finite irreducible crystallographic root systems, all Coxeter exponents greater than one are prime exactly for A1,A2,A3; B/C ranks 2,3,4 (standard nonredundant ranges); D4; and G2,F4,E8. This follows from the classical exponent lists (A includes 4 from rank4, B/C includes 9 from rank5, D5 includes 4 and D_n>=6 includes 9). E6 includes4,8 and E7 includes9. Restrict further to primitive irreducible characteristic polynomial Φ_h: the intersection is A1,A2,B2/C2,B4/C4,G2,F4,E8, by the S77 classification.

The primorial30 is special because the next prime7 has square49 above30, whereas primorial210 exceeds the next prime square121. This is an arithmetic sieve, not a theorem that tournament invariants use only multiples of 2,3,5. The source's Chebyshev comparison also needs scaling: 3^(n+1)−2^(n+1)=6^(n/2) U_n(5/(2sqrt6)), by normalizing the two recurrence roots to reciprocal roots. Unscaled U_n(5/2) has −1 rather than −6 as its recurrence coefficient. No least-Sierpiński or Hamilton extremal implication follows.
