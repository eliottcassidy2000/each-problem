# Physical Collatz compiler for all odd moduli with 3-free doubling order

2027-01-01. Extends the [23-adic joint-cylinder compiler](https://github.com/eliottcassidy2000/each-problem/commit/62f7e86993a0c94b504bbf6a5945a62d62d4fc4f) and [stationary oscillation](https://github.com/eliottcassidy2000/each-problem/commit/2471aec903d9cb0d5139ec3bab4f292fafcabe9e). The source-inspired question is how to transport actual inverse histories through product clocks, without assuming independent choices of incompatible exponents.

## Theorem

Let M>1 be coprime to 6 and suppose 3 does not divide ord_M(2). For any a>=0, any residue r modulo M*3^a, and any positive seed y coprime to 3, there is a positive predecessor v of y under shortcut Collatz with v=r mod M*3^a. The number of additional odd shortcuts can be bounded by 3 ceil(log_4 M) ord_M(3)+1, independent of a and of the magnitude of y. There are arbitrarily large choices, with every newly introduced odd predecessor arbitrarily large. The even-step count is not bounded independently of a or the requested predecessor height.

First multiply y by 2 if necessary to make y=1 mod3. This is an actual even predecessor. Define two actions on residues mod M:

D(x)=4x, and F(x)=(x-1)/3.

Both are realized by physical predecessors preserving the register x=1 mod3. D is simply two even inverse steps. To realize F from an integer x=1 mod3, choose e positive, even, divisible by ord_M(2), with 2^e x=4 mod9. Such e exists: the least common multiple of 2 and ord_M(2) is even and coprime to 3, so its multiples sweep the three even exponent classes mod6. Set z=(2^e x-1)/3. It is a positive odd integer for sufficiently large e, z=1 mod3, z=F(x) mod M, and its first odd shortcut followed by e-1 even shortcuts reaches x. The allowed e form an infinite progression, so z is arbitrarily large.

The order of D modulo M is ord_M(4). The order of F is ord_M(3), since F(x)+1/2=(x+1/2)/3. Both inverse permutations can therefore be simulated by positive repetitions. On the residue register their commutator is precisely

D F D^(-1) F^(-1)(x) = x-1.

Its physical realization uses ord_M(3) odd inverse steps, plus even steps, always keeping the 3-unit guard. In particular every subtraction of one on the residue register is achievable.

For an arbitrary starting residue x (not necessarily a unit modulo M), choose L=ceil(log_4 M). We can realize any target residue t with L Horner steps x -> 4x-b_i, b_i in {0,1,2,3}. Indeed take the base-four digits of the canonical integer B congruent to 4^L x-t modulo M, in [0,M-1] subset [0,4^L-1]. Each digit uses only D and at most three commutators. Hence the bound 3L ord_M(3).

For the final prescribed residue r mod M*3^a, first Horner-transport to x=3r+1 mod M, x=1 mod3. Choose e even and divisible by ord_M(2) such that 2^e x=3r+1 mod3^(a+1). Both sides are 1 mod3 units, so this is a congruence on even exponents modulo 2*3^a. Its compatibility with the doubling order follows from the 3-free order assumption. The final odd predecessor z=(2^e x-1)/3 satisfies both named registers exactly. This works even when r is divisible by 3 or a prime of M. The exponent may again be arbitrarily large. For M=1 the final step alone suffices.

## Arbitrary fixed initial parity and joint cylinders

Given a literal shortcut-parity word w of length L0, with m odd steps, write T_w(x)=(3^m x+C)/2^L0. For any requested initial residue x=s mod M*3^b, require the terminal input v to satisfy 2^L0 v = 3^m s+C mod M*3^(m+b). By the theorem we can realize this terminal residue from any seed, arbitrarily high. The integer x=(2^L0 v-C)/3^m then has the specified word and residue. For completeness, integral reverse induction gives the literal parity word: if the last step is even, its inverse is double; if odd, solve the last inverse (2v-1)/3 using the congruence implied by the affine numerator modulo 3. The remaining inverse numerator is divisible by the appropriate lower power of 3. Positivity holds for sufficiently large v. The finite prefix adds exactly m odd steps.

Consequently terminating integers meet every joint binary/odd cylinder in this class of odd moduli (take seed 1), not merely the 23-adic ones. This is a sparse representation theorem, not a claim of density one or ordinary Collatz convergence.

## Stationary consequence

For a bounded nonnegative profile p with p(2x)=p(x) and p(x)=(1-1/(3x+1))p(Syracuse(x)) for odd x, assume p(1)=0, or note that the stationarity equation at the fixed Syracuse point 1 forces it. Start from a seed arbitrarily near sup p, move forward once if necessary to a 3-unit (this cannot decrease p), and apply the compiler. The number of odd steps is finite and each new odd predecessor can be chosen arbitrarily large, so the product of correction factors is arbitrarily close to 1. Along the fixed initial prefix every intermediate value also tends to infinity with v. Thus every cylinder again has infimum zero and supremum sup p. No nonzero profile can have a lower/upper semicontinuous or Baire-one extension on the joint complete product of binary and these allowed odd-prime registers.

## Replay and limitation

Exact modular replay checked all 36 eligible M in [5,201], all 3544 residue commutator identities and all 108 physical mod-9 guard cases (x=1,4,7). The largest displayed odd-budget bound in this bank is 2353. These are modular checks; the constructive argument, not an enormous orbit simulation, proves the physical claim.

The result permits simultaneous powers of primes such as 5,11,17,23, but does not cover primes such as 7,13 whose doubling order is divisible by 3. At those primes, the exponent clock used to maintain the physical guard is entangled with the desired residue. The commutator alone does not solve that compatibility obstruction. No actual escaping orbit, descent proof, or stationary nonzero profile is constructed.
