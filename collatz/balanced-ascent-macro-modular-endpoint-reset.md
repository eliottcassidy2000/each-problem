# Long ascent without 111: exact modular reset bank from two balanced macros

Let shortcut T have steps 0:x→x/2 and 1:x→(3x+1)/2. Put B=110, A=10, so B(x)=(9x+5)/8, A(x)=(3x+1)/4. Use the two macros
W0=B³AB, W1=B⁴A.
Both have length 14, nine odds, five evens, and no occurrence of 111, even at concatenation boundaries. Both are rising at every completed block relative to the beginning of the macro: the smallest relevant multiplier after A in W0 is (9/8)^3 (3/4)=2187/2048>1, while inside B or A the odd steps increase. All intercepts are nonnegative. Thus any finite concatenation, when physically realized by a positive integer seed, has no earlier descent and no 111.

The affine map of either macro has slope a=3^9/2^14, and the two intercepts differ by 3/16: swapping the final A,B order gives B∘A=(27x+29)/32 versus A∘B=(27x+23)/32. Write W_i(x)=a x+b+i delta with delta=±3/16. Modulus m coprime to 6 makes a and delta units.

Fix an initial residue x mod m. For any list of L macro choices, the associated 14L-step parity word pins a unique residue mod 2^(14L); CRT realizes it with the fixed initial residue mod m on an infinite positive progression. The endpoint modulo m is
a^L x+b sum_{j=0}^{L-1} a^j+delta sum_{j=0}^{L-1} epsilon_j a^j,
where the epsilon_j are independent fair 0/1 choices under a uniform bank of physical seed cylinders. This is an exact finite-cylinder count, not independence along one deterministic integer orbit.

For arbitrary m, after L=m-1 all residues are attainable, starting at every prescribed residue x mod m. Indeed a subset sum bank S enlarged by S+c for a unit c has |S union(S+c)|>=|S|+1 unless S is all of Z/m. Every slot weight is a unit, so iterate from {0}. The bank has same literal clock and odd count, and all corresponding seeds stay above their own start with no 111. No deterministic fixed-modulus test can exclude all those long ascents merely by forbidding endpoints.

Stronger exact reset: suppose m=p^e for p>=5 and a generates the unit group mod m. Take L=phi(m); here a^L=1 and a-1 is a unit (generator modulo p, p>3), so sum a^j=0. For any nonzero additive character k, the Fourier factor is
prod_{j=0}^{L-1} (1+exp(2pi i k delta a^j/m))/2
=2^-L Φ_{p^f}(-1)^(phi(m)/phi(p^f))=2^-L,
where p^f=m/gcd(m,k)>1; phi denotes Euler's totient and Φ the cyclotomic polynomial. For odd p, Φ_{p^f}(-1)=1, verified by the finite geometric sum. Thus the endpoint distribution is exactly
(1-2^-L) Uniform(Z/m) + 2^-L δ_x.
Repeat q independent blocks of L slots and replace 2^-L by 2^(-qL). This is the full finite-bank law, not just a bound. At p=5 and7 the multiplier generates the unit group mod p (a=2 mod5; a=5 mod7). No claim of infinitely many such primes is needed.

The construction keeps the physical rising guard that the earlier all-odd-run examples require, while exhibiting independent endpoint design inside that guard. It complements the [three-read quartic recovery](https://github.com/eliottcassidy2000/each-problem/commit/5fa3c6c8366726af70024922ce222a73dfddd513): even retaining arbitrary fixed odd-modulus endpoint labels, every residue occurs at arbitrarily large prescribed rising clocks across seed cylinders. It does not imply an infinite positive ascent or solve ordinary Collatz.