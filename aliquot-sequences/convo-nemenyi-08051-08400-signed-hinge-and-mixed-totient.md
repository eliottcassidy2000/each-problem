# Signed hinge lift obstruction and full mixed aliquot difference

User-supplied corpus lines 8051–8400 links the signed square arithmetic progression (-1,5,-7), mod9 ternary principal units, order20 affine action and the divisor mixed difference. Retain exact valuation and distinguish normalizing a clock from commuting with it.

## The signed geometric hinge stops precisely at modulus 9

A nonconstant real/integer signed hinge (x,x+d,x-d) has square readings in arithmetic progression iff d=-6x (the other solution d=0 is constant), giving (x,-5x,7x). To realize a *single* geometric multiplier on this hinge modulo m, require u x=-5x and u(-5x)=7x. For x a unit mod m, the first forces u=-5; the second forces 25=7 mod m. Thus m divides18, and u must be a unit (indeed gcd(5,18)=1). If in addition the third step returns to x, require u³=1, i.e. -125=1 mod m. This is automatic for divisors of18 because -126 is divisible by18. Exactly moduli dividing18 admit the literal order-dividing-three multiplicative return for a primitive hinge. The order is three at m=9 and18, one at m=2,3,6 (and mod1 trivial). In particular no primitive 27-adic extension exists: the discrepancy 25-7=18 has exact v3=2. Higher lift needs a different phase or a scaled nonprimitive hinge. For arbitrary integer x!=0 modulo 3^k with v3(x)=v<k, divide common 3^v; the effective modulus 3^(k-v) must have exponent <=2, so k<=v+2. If v>=k the entire triple is zero. The claimed clock is thus an exact finite return and the terminal valuation tells how far a scaling can hide the obstruction.

Equivalently the principal-unit multipliers -5 and -7/5 in Z_3 agree modulo9 and differ by -18/5, valuation2. Their ratio 25/7 differs from one by 18/7. The principal 3-adic logarithm converges and has the same v3 on 1+3Z_3, so the difference of the log clocks is exactly of depth two. Both unit multipliers have v3(u-1)=1, and ordinary binomial lifting gives order 3^(k-1) modulo 3^k; equal order is not equal phase transport. This is the ternary analog of retaining the marked golden norm strata rather than just a finite order.

## Affine normalizer is larger than centralizer

For a translation tau:x->x+1 on F5, its centralizer in S5 is precisely its five powers: a commuting permutation is determined by its value at 0 and must be translation. Its normalizer is AGL1(5), order20, because conjugation can send tau to any nonzero power tau^a and then the permutation is x->a x+b. Thus the 20-action on the marked fiber normalizes the cyclic clock, not commutes with each individual unit step. At any prime p the analogous sizes are p and p(p-1), with normalizer index (p-2)! in S_p. The binary dihedral preimage of the order-ten dihedral group in A5 under the spin double cover has central involution, unlike AGL1(5), so equal order20 does not identify them. The previous Petersen 80-quotient result likewise uses the choice of a Sylow-five axis, and the affine normalizer precisely measures its surviving symmetry.

## The full mixed aliquot difference is Euler's totient defect

Let n=product_{i=1}^r p_i^{e_i} with all e_i>=1. Denote Delta_i as the backward difference in exponent e_i (the e_i=0 slot removes that factor), and Delta=Delta_1...Delta_r. Since sigma is multiplicative and sigma(p^e)-sigma(p^(e-1))=p^e, the complete mixed difference of sigma equals n. For the identity n itself, the factor difference gives product_i (p_i^{e_i}-p_i^{e_i-1})=phi(n). Thus

Delta s(n)=n-phi(n),

exactly the nonunit census in a complete residue board. This recovers the corpus two-direction value 2^(a-1)(p+1) and extends to all prime exponents. For any nonempty subset J of the prime directions, the mixed difference is

Delta_J s(n) = (product_{i in J} p_i^{e_i}) sigma(n / product_{i in J} p_i^{e_i}) - n product_{i in J}(1-1/p_i).

In particular the full top interaction equals n-phi(n), not number of squarefree or proper divisors; on squarefree semiprimes this value is p+q-1. Together with n it reconstructs p,q exactly on that promised family, equivalent to the previous cubic Ferrers defect=4phi(n). For a prime power it gives p^(e-1). On n=p²qr the complete mixed difference is p²qr-p(p-1)(q-1)(r-1); on 60 it is 60-16=44, rather than the ten proper-divisor labels. No unrestricted Hamilton count or Collatz result follows by equating these distinct arithmetic observers.