# S613: exact residue-shell burden and infinitely many dimension reversals

The archived [S613 dimension-descent audit](https://github.com/eliottcassidy2000/math/commit/10a25f484b885cfaf010fb3b8352817baa7048a0) observed that the LRC(14) least-positive residue-shell quotient burden is not monotone in runner count. Here is an exact all-order count and the full CRT orbit formula for the raw unit-shell layer. These do not count later D/N survivors or establish carry-lift conservativity.

Let C=2n−1 be odd, K=(C−1)/2, and let a unit-shell row be a K-subset of {1,...,C−1} hitting every antipodal shell {a,C−a} with gcd(a,C)=1. There are u=φ(C)/2 unit shells and v=K−u nonunit shells. The generating functions of choices in one unit or nonunit shell are 2z+z² and (1+z)² respectively. Consequently the exact count is
  R(C)=[z^K](2z+z²)^u(1+z)^(2v)
      = Σ_{j=0}^{min(u,v)} binom(u,j) 2^(u−j) binom(2v,v−j).
For prime C this is exactly 2^K. At fixed K, every relaxation of a unit-shell requirement strictly increases the count whenever there is another shell to double: the set of valid rows grows, and a row omitting the newly nonunit shell and doubling another witnesses strictness.

For every odd composite C≥15, R(C)>2^(K+1). Indeed v≥2: if v≤1, the multiples of the least prime p give C/p−1≤2v≤2, forcing C=9. For v=2, u≥2 and the first two terms of R/2^K give (6+2u)/4>2. For v≥3, R/2^K≥binom(2v,v)/2^v≥20/8>2, the central-binomial ratio increasing with v. Thus whenever C+2 is prime, the *larger* runner-count prime reset has fewer raw unit rows than the smaller composite. There are infinitely many such reversals: infinitely many primes P≡2 mod3 by Euclid's argument 3(product of all such primes)−1, and C=P−2 is composite for P≥17. Along these, v≥(C/3−1)/2, and
   R(C)/R(C+2) ≥ 2^(v−1)/(2v+1)
because the central binomial coefficient is at least 4^v/(2v+1). The reversed complexity ratio is therefore exponentially unbounded in C along that family. The C=9→11 comparison is the small exceptional case 28<32.

**Signed CRT orbit law.** For each divisor d>1 of C, shells of gcd C/d identify with (Z/d)^×/{±1}, of size φ(d)/2. Multiplication by 2 acts on this group by translation, so every orbit has length ℓ(d)=min{k≥1:2^k≡±1 mod d}, and there are φ(d)/(2ℓ(d)) orbits. Write d=∏p_i^e_i, o_i=ord_{p_i^e_i}(2), o=lcm_i o_i. Then
   ℓ(d)=o/2 if every o_i is even and v₂(o_i) is the same positive integer;
   ℓ(d)=o otherwise.
For odd prime powers, the unique order-two unit is -1, which lies in the generated cyclic subgroup exactly when local order is even. A global -1 occurs precisely when the global exponent is the half-period of each even local clock modulo its order; equivalently o/o_i is odd for each i, giving the stated common 2-adic depth. Otherwise only +1 gives a global return. Equivalently take L=lcm_i ℓ(p_i^e_i); if their signs at L agree, ℓ(d)=L, otherwise ℓ(d)=2L. This proves the actual CRT sign obstruction, exemplified by d=21: signed local lengths1,3 give L=3 but signs -,+ disagree, so global length6. At d=33 both local signed returns at5 agree, producing two separate gcd-one orbits. Prime does not imply a single doubling orbit: C=17 has two, 31 has three, 43 has three.

Exact examples:
 n=11 C21 u6 v4 R23292; n=12 C23 R2048.
 n=13 C25 u10 v2 R38144; n=14 C27 u9 v4 R340928; n=15 C29 R16384.
 n=16 C31 R32768 (three unit orbits); n=17 C33 R15069984 (two unit orbits).
 n=23 C45 R28930301864; n=24 C47 R8388608.
These are exact coefficients, not an empirical extrapolation. The massive reset is a consequence of totient deficiency, and the signed orbit multiplicity is separately controlled by order and common octal phase. A quotient proof based only on runner count or only on prime/composite type can miss both. Later physical carry labels and D/N constraints still require their own argument.
