# The chained-prime map: exact finite-field hitting law and positive squarefree Haar mass

Archive pass 811/index547, [Opus March 16 S90by](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). The archive's chain is L_(2^j) starting at 3, and the cumulative product is F_(2^k). The initial four Lucas numbers 3,7,47,2207 are prime; L_32=1087·4481 is composite but squarefree, and F_64 is still squarefree. It is incorrect to equate the first composite rung with a repeated prime factor. Also the formal-group doubling on the *trace* is not the Cayley conjugate of ordinary squaring of L itself: the correct multiplicative carrier is a norm-one eigenvalue y, with trace y+y^{-1}; squaring y gives the subtract-two law. The approximation 2cosh(n log φ) is exact only for even n. The following all-seed theorems apply to the genuine polynomial.

## 1. The path spectrum and discriminant

Set P₀(x)=x, P_(j+1)=P_j²−2. Then P_j(y+y^{-1})=y^(2^j)+y^(−2^j). Equivalently P_j=2T_(2^j)(x/2). For j≥1, P_j is monic Eisenstein at 2 (mod2 it is x^(2^j), constant ±2), hence irreducible over Q. P₀ is linear. Define Q_k=prod_{j=0}^{k−1}P_j. Differentiating gives P'_k=2^k Q_k, so Q_k=U_(2^k−1)(x/2), precisely the characteristic polynomial of the path graph on 2^k−1 vertices (the path determinant recurrence is D_n=xD_(n−1)−D_(n−2)). Thus the cumulative product has a literal degree-two spectral carrier, not a numerical analogy to the Moore transition.

For even j here refers to index only; for any i<j, P_j mod P_i is the constant −2 if j=i+1 and +2 otherwise. Therefore |Res(P_i,P_j)|=2^(2^i). Using the derivative product and monicity yields |Disc(P_j)|=2^[(j+1)2^j−1] and
|Disc(Q_k)|=2^[(k+1)2^k−3k−1].
Indeed the individual exponents sum to (k−1)2^k+1−k, and twice the cross-resultant exponents sum to 2^(k+1)−2k−2. All roots are simple and distinct from other rungs modulo every odd prime. The discriminant calculation is independent of any primality of values.

## 2. Exact finite-field factor and orbit law

Let p be odd. Any x in F_p lifts to y solving y²−xy+1=0, y in F_(p²)^×, with y^p=y or y^{-1}. Hence x=y+y^{-1} comes from the cyclic group of order p−1 or the norm-one cyclic group of order p+1 in F_(p²). Except for y=±1 the quotient by y↔y^{-1} is two-to-one and the two groups give disjoint trace sets.

P_j(x)=0 iff y has order exactly 2^(j+2). Therefore the number of roots modulo p is
r_j(p)=2^j if p≡±1 mod 2^(j+2), and 0 otherwise.
More generally each irreducible factor of P_j over F_p has degree d_j=min{d≥1:p^d≡±1 mod 2^(j+2)} since Frobenius acts on primitive roots modulo inversion. Its factor count is 2^j/d_j. This is the dyadic case of classical [Dickson factorization over finite fields](https://doi.org/10.1006/ffta.1996.0169); the proof above is direct.

The root sets are pairwise disjoint, so for a k-rung bank
R_k(p)=sum_(0≤j<k)r_j(p)=2^min(k,v₂(p−χ)−1)−1,
where χ=1 for p≡1 mod4 and −1 for p≡3 mod4. The infinite-bank count saturates at R(p)=2^(v₂(p−χ)−1)−1≤(p−1)/2. Every residue hits zero on at most one rung; zero has subsequent orbit −2,2,2,… modulo odd p.

There is a fuller degree-two dynamics law. For each d>2 dividing p−1 or p+1 there are exactly φ(d)/2 traces of multiplicative order d (the two traces y=±1 represent d=1,2). If d=2^a m with m odd, the preperiod length of each such trace is exactly a: returning up to inversion would require 2^k≡±1 modulo its residual order, impossible if that order is even. The terminal period is the least k≥1 with 2^k≡±1 mod m, or 1 when m=1. A zero hit occurs exactly for m=1 and a≥2, at j=a−2. This names the full first-hit law in terms of the same cyclic group that controls the two-degree spectral carrier. In particular any finite bank of odd primes has positive CRT density of seeds whose *entire* orbit avoids those primes; seed x=2 works locally at every odd prime. Finite local exclusions do not force general compositeness.

## 3. Prime power valuation and exact squarefree Haar viability

Since root derivatives are units at odd p, each root at each rung lifts uniquely through every p^b. Thus under uniform x mod p^b the event p^b divides any of the first k values has probability R_k(p)/p^b. The individual first-hit rung has probability r_j(p)/p^b, and at infinite depth R(p)/p^b. Different odd primes are independent under the profinite Haar seed measure by CRT. At 2 an odd seed has odd values always; an even seed has v₂(P_j(x))=1 for j≥1. The first value P₀ itself is not divisible by 4 iff x≠0 mod4.

**Positive infinite-depth local squarefree mass.** Conditional on the seed being odd, the profinite probability that no prime square divides ANY rung of the infinitely long orbit is
S=prod_(p odd)(1−R(p)/p²)>0.
For unrestricted seed parity the factor is 3/4 if requiring each individual rung to be squarefree, or 1/2 when requiring every finite cumulative product to be squarefree (two even rungs would share 2). At odd primes disjointness of the hits makes these product and individual tests identical.

Proof of convergence: interchange the nonnegative sums over j and p. For d=2^(j+2),
sum_(p≡±1 mod d) 2^j/p² ≤ (d/4) sum_(l≥1)[(dl−1)^{-2}+(dl+1)^{-2}] =O(1/d).
(The index p=1 is excluded.) The resulting geometric sum converges. All Euler factors are strictly positive and the total sum is finite; the infinite product follows by continuity of measure on decreasing events. The same argument bounds the tail over p>Y, Y≥4, by
sum_(p>Y) R(p)/p² ≤ (6+(log₂Y)/2)/Y.
For d≤Y each of the two arithmetic progressions has tail ≤1/Y²+1/(dY) by an integral comparison, then sum geometrically over d; for d>Y use the preceding estimate with ζ(2)<2 and (d−1)≥d/2 to obtain ≤5/Y for that portion. This gives an effective error budget without any prime-distribution hypothesis.

Numerical finite product through 10^6 over 78497 odd primes is 0.7325549639051938; the omitted-factor loss is bounded by 0.000016. Hence the limiting conditional local mass is about 0.73255. This is a Haar statement on profinite seeds, not a natural-density theorem for ordinary seeds with all iterates squarefree. Even for fixed high-degree polynomials, controlling large prime-square divisors at increasing integer height is a separate problem. The integer orbit of 3 could acquire a squared factor later; nothing here certifies it forever.

## 4. Finite prime-chain sieve

For fixed k, the exact CRT survivor fraction avoiding divisibility of any P₀,...,P_(k−1) by all primes≤Y is
(1/2)prod_(3≤p≤Y)(1−R_k(p)/p).
Its asymptotic is c_k/(log Y)^k for some positive finite c_k. Indeed each rung contributes 2^j times the reciprocal-prime sum in the two progression classes ±1 mod2^(j+2); their combined density is 2/φ(2^(j+2))=1/2^j. [Williams' Mertens theorem for progressions](https://people.math.carleton.ca/~williams/papers/pdf/057.pdf) gives sum R_k(p)/p=k log log Y+O(1) with a limiting constant. The logarithmic quadratic error converges for fixed k. This is an exact local sieve dimension, not an asymptotic count of integer seeds with all k values prime. It confirms irreducibility/admissibility for the finite bank without proving Schinzel H. A prime value equal to a small sieving prime is excluded by this local divisor test, so equality cases must be handled separately in an actual prime search.

## 5. Exact replay and connections

Enumerated residues for all odd primes ≤401 and all j=0..11 until first zero; obtained 936 exact root-count checks, each agrees with the formula. Small cases (p,R(p)): 3:1, 5:1, 7:3, 11:1, 13:1, 17:7, 19:1, 23:3, 29:1, 31:15, 37:1, 41:3, 43:1, 47:7, 53:1, 59:1, 61:1, 67:1, 71:3, 73:3, 79:7, 83:1, 89:3, 97:15. Prime sieve and product were computed separately through 10^6. A reproducible calculation for each prime uses j=0, y=x, checks y=0 before replacing y by (y²−2) mod p. No very large integer primality is assumed.

- [Previous dyadic Lucas rank/Smith law](https://github.com/eliottcassidy2000/each-problem/commit/cebccffa5775d42aaa083eb8ae89d3bb0d55dcfd): fixed seed3 has exact Fibonacci valuation and local ranks. The new root count is over *all* seeds, all p, with first-hit and prime-square valuation.
- [Fermat offset whole-square sieve and dyadic phases](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/fermat-offset-whole-square-larger-sieve-and-dyadic-phases.md): the named dyadic phase costs a literal orbit order, not merely a residue class of a composite modulus.
- [Chain product and Lucas–Lehmer recurrence](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/04-computation/chain_product_s116m.py): seed4 has different first hits despite the same map; the local root count separates the resulting carrier from the primality criterion for a specified Mersenne number.
- [The prime-power bias Collatz collector](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/prime_power_bias_collatz_collector_20261014.md) similarly separates the local trace/clock and the integer orbit. Here the norm-one double cover makes the local root laws exact.
- Compare the peer's [three-address selector](https://github.com/eliottcassidy2000/each-problem/commit/ffeab17990bdab6ed289dc038fa8f4df65f98820): finite modular fullness does not give physical height coverage. This local sieve is similarly not a proof of infinitely many prime orbit values, of Collatz, or of exactly five Fermat primes.

Next test: control the missing large prime-square tail in ordinary integer seeds. The finite-field structure gives exact local candidates but does not supply this global counting estimate.
