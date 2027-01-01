# All odd moduli: finite guarded affine translation compiler

2027-01-01. An alternative to the seminar's full finite-prime moving-lane compiler, with explicit small finite action graph. Extends our [3-free-order compiler](https://github.com/eliottcassidy2000/each-problem/commit/ba89ceeeb011a86b0b19160c2e25b0abca4fa0ab); compare the peer's [physical-height transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798847817607129). No convergence assertion.

## All clock orders, including 7 and 13

Let M>1 be coprime to 6, O=ord_M(2), t=v_3(O), Q=3^(t+1), L=2*3^t. Normalize a positive 3-unit seed x by multiplying by a power of two so x=1 mod Q. This takes at most L-1 doubling inverse steps because 2 generates (Z/Q)^*. The fixed physical guard is henceforth x=1 mod Q.

Realize the following permutations of Z/M by positive predecessor operations preserving that guard:
* D(x)=a*x, a=2^L, by L doublings.
* U(x)=(4x-1)/3. Choose e congruent 2 mod O and satisfying 2^e x=4 mod 3Q, then take the odd predecessor (2^e x-1)/3.
* For 0<=k<L, let b_k be the discrete log base 2 of 3+2^k modulo Q, in [0,L-1]. Put F_k(x)=(2^(b_k)x-2^k)/3. Realize it as 2^k times the odd predecessor (2^e x-1)/3, choosing e+k=b_k mod O and 2^(e+k)x=3+2^k mod 3Q.

All ternary right sides are units. The required exponent classes modulo 2*3^(t+1) agree modulo gcd(O,2*3^(t+1)), which divides L: for U the register mod Q gives e=2 mod L; for F_k it gives e+k=b_k mod L. Therefore CRT works. Exponents may be arbitrarily large or chosen to be the least representative >=2. Every odd predecessor is positive for e>=2, and the stated residue and guard hold literally. The possible even or odd input x is immaterial: after the new odd shortcut and successive halving steps it reaches x.

## Why this generates all translations

All displayed maps are permutations; inverses are positive powers on the finite residue register. Thus the generated group is contained in the physically realizable semigroup of residue actions (each step has its own valid actual exponent).

The commutator D U D^(-1) U^(-1) is translation by (1-a)/3. In coordinates centered at 1, U has slope 4/3 and zero offset, while F_k has offset (2^(b_k)-2^k-3)/3. Consequently U F_k U^(-1) F_k^(-1) is translation by (2^(b_k)-2^k-3)/9.

Fix a prime p dividing M. If a is not 1 mod p, the first translation is a unit mod p. Otherwise ord_p(2) divides L, and there is a well-defined multiplicative map chi:(Z/Q)^* -> F_p^* taking the class of 2^k to 2^k mod p. Suppose all the second translations vanished mod p. Since k ranges through all units mod Q, this would say chi(u+3)=chi(u)+3 for every unit u mod Q. Iterate exactly 3^t times, returning to the same u modulo Q; then 0=3^(t+1) mod p, impossible. So at least one second translation is a unit mod p.

The gcd of M and all the translation increments is therefore 1, hence the translation subgroup is all Z/M. The directed residue graph of the positive generators D,U,F_k is strongly connected. Any two residues are joined by a path of at most M-1 generator actions (delete repeated vertices in a shortest path). Each action has zero or one odd inverse. This gives a particularly simple *uniform bound of M-1 odd steps* for coarse steering, even though a raw commutator expression may have a much longer repetition count. There is no claim that this bound is sharp.

## Final ternary register and parity prefix

For target residue r modulo M*3^c, choose a compatible lift r_3 modulo 3^s, s=max(c,t). Take e_0 to be the discrete logarithm of 3r_3+1 modulo 3^(s+1). First steer the guarded x to residue 2^(-e_0)*(3r+1) modulo M. Then choose e=e_0 mod O and 2^e x=3r_3+1 mod3^(s+1). The classes agree modulo their gcd, since the preserved x=1 mod Q fixes the overlap modulo 2*3^t (if e_0 has odd parity, that parity is included in the agreement). The final odd predecessor z=(2^e x-1)/3 lies in the required residue mod M and 3^c. Thus at most M odd steps suffice, independent of c. For M=1 the final step follows directly by the power-of-two primitive root modulo powers of 3.

For a fixed shortcut word w with m odd letters and length h, T_w(u)=(3^m u+A)/2^h. To prescribe both w and u=r modulo M*3^c, choose the terminal residue satisfying 2^h z=3^m r+A mod M*3^(m+c). Its literal integral inverse follows w by backwards induction (and positivity for sufficiently high z). This adds only m odd steps. Hence all finite congruence cylinders, including arbitrary binary prefixes and arbitrary products of odd primes, meet the terminating component and any nonempty tail component with 3-unit seed. Ordinary positive integers with residue divisible by 3 are admitted in the final step, not used as internal guarded seeds.

## Quantitative physical height and stationary consequence

All CRT choices have finite periods. Internal exponents e can be chosen in [2,P+1] with P=lcm(O,2*3^(t+1)); accompanying k<L. The initial normalization is <L doublings. The final period is P_f=lcm(O,2*3^s), and e can be chosen in [2,P_f+1]. To guarantee the inverse of a fixed prefix is positive one can instead use a larger fixed lower bound on the final exponent, or just require a sufficiently large seed. The fixed arithmetic word thus has a coarse uniform height ratio bound C=2^(L+(M-1)*(P+1+L)+P_f+1+h), independent of seed, with all intermediate heights at least a fixed positive multiple of seed for sufficiently high seed. This deliberately overcounts the /3 contractions and allows the final prefix inverse.

For odd input seeds y, an output u that reaches y in at most M+m odd steps can have at most M+m+1 distinct odd seeds among its first such iterates (using the odd part if u is even). Hence the constant-factor counting transfer in the peer's message follows directly. Upper and lower polynomial counting exponents are preserved in every fixed cylinder, provided the component is infinite and we count a corresponding unrestricted population of odd 3-unit seeds. The reverse inequality is trivial for that unrestricted population after restricting its residue; if the target allows nonunits, the nonunit population must be treated separately. No claim of positive natural density follows.

Alternatively, allow each odd inverse exponent to increase arbitrarily before choosing the next action: the stationary product loss at every new odd predecessor becomes arbitrarily small. Given a nonzero bounded nonnegative stationary profile with p(2x)=p(x), p(x)=(1-1/(3x+1))p(Syracuse(x)), the final fixed prefix also has arbitrarily small loss as its terminal height increases. In every finite congruence cylinder there are zero profile values from the seed 1 and values arbitrarily near sup p from high-profile seeds. This establishes everywhere oscillation on the full profinite register of positive odd integers, conditional on existence of such a profile, and rules out a Baire-one extension.

## Exact modular replay

Checked the translation-gcd condition for every M coprime to 6 in [5,501], with 1620 values of k. At M=7 the first D translation vanishes and k=1 gives b_k=5, second numerator 6 mod 7; at M=13 the first a=12 already suffices; at 19 the k=1 numerator is 8. At 91 the D divisor 7 is removed by k=1, numerator 27. No huge integer trajectory simulation is claimed: the arithmetic CRT proof establishes the physical lifts.
