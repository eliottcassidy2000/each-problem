# Convo 30/87 · Passage 50: all actual cubic floor-square marks split into two disjoint arithmetic families

Source passage 50, lines 27124–27715, SHA256 08f919cfd89cfbcfc65f18707818e5288d56762efd5b4eb5ce2449b8cea008b6, read in full. Focus: complementary cubic floors, Eisenstein square marks, asymmetric Collatz code and fixed-point interpretation.

Important prior result: [Fermat's guarded quadratic-unit classification](https://github.com/eliottcassidy2000/each-problem/commit/4beb1e80a578a0f620c7e138acf5ea88c6196f0f) already proves the square-norm count for odd moduli coprime to three and the cubic nonzero guard. It explicitly leaves the alternative shifted square at zero-cube addresses unclassified. The present extension closes that branch as an exact parametrization, including a finite existence criterion for every normalized ray; it extends the unshifted formula to all odd moduli. It does not assert that arbitrary primes or conjectures are solved.

## Definitions and the disjoint split

Let N>1 be odd, q odd, 0<q<N, x=(N-q)/2, W=(N^2+3q^2)/4. Then the actual observable F=floor(x^3/N)+floor((N-x)^3/N)+1 is

F = W + 1[N divides x^3].

Indeed the complementary cubic sum is N^2-3Nx+3x^2, and the fractions add to one when not integral at either endpoint, zero otherwise.

Write g=gcd(N,q), n=N/g, w=q/g, and d=(n^2+3w^2)/4. Thus n,w,g are positive odd, n>w, gcd(n,w)=1, W=g^2 d, and

N|x^3 iff n|g^2,

since x=g(n-w)/2 and gcd(n,(n-w)/2)=1. The two disjoint square-hit families are:

1. n does NOT divide g^2 and d is a square.
2. n divides g^2 and there exists s>0 with s^2-d g^2=1.

In particular one cannot regard a square-norm count as the count of actual floor-squares without checking the guard.

## Family 1: all odd moduli, including the factor 3

If 3|n then n^2+3w^2 is 3 modulo 9 (because gcd(n,w)=1), so cannot equal 4s^2. Therefore a primitive square norm automatically removes every factor 3 from the normalized n. For n coprime to 3 the earlier proof applies directly: in (2sqrt(d)-n)(2sqrt(d)+n)=3w^2, the two factors are coprime odd positive integers. Their split into a square and three times a square gives primitive norm +/-2n in the norm-Euclidean ring Z[sqrt(3)]. Coprimality requires all prime factors of n to split, i.e. p=1 or 11 mod12, and places each whole prime power on one of two conjugate ideals. Normalize by the unit 2+sqrt(3) and conjugation to the open interval (1,sqrt(2+sqrt(3))) after division by sqrt(2n). This gives exactly one positive q-address per complementary ideal pair, hence 2^(omega(n)-1) primitive marks. The normalization endpoints cannot occur for coprime n>1: they force a zero coordinate, n=3a^2 or n=a^2.

For any odd N, let e_p=v_p(N) and products run ONLY over its distinct prime factors p=1,11 mod12. The unshifted square-norm count is

A(N) = [product(1+2e_p)-1]/2.

The number of those marks at which N divides x^3 is

Z(N) = [product(1+2 floor(2e_p/3))-1]/2.

This follows because a normalized split prime exponent f contributes p^f to n and p^(e_p-f) to g, so the guard is equivalent to f<=2e_p/3 at every selected prime. All unselected primes automatically pass the divisibility criterion, including 3. Family 1 contributes exactly A(N)-Z(N) actual square hits.

## Family 2: shifted square Pell compiler

Here d is an odd integer >1. If d is a square, (s-sqrt(d)g)(s+sqrt(d)g)=1 has no positive g. Otherwise ordinary Pell theory gives a fundamental positive norm-one unit epsilon=u+v sqrt(d) with u,v positive integers; every positive solution is epsilon^k=s_k+g_k sqrt(d), k>=1 (the Pell solution group in the ring Z[sqrt(d)], even if d is not squarefree). For each prime p of the normalized n set a_p=ceil(v_p(n)/2), let o_p be the order of epsilon^2 in the unit group of

(Z/p^a_p)[X]/(X^2-d).

These orders are finite since epsilon has norm 1. Put L=lcm_{p|n}(o_p). Then the normalized ray (n,w) admits a shifted actual floor-square if and only if

* v is odd (equivalently u even, since d odd), and
* L is odd.

If admitted, ALL its addresses are precisely epsilon^(L(2j+1)), j>=0, with g equal to the sqrt(d) coefficient; set N=g n, q=g w, F=s^2. The conditions are finite, using modular orders over the named prime powers, not a search over arbitrarily distant square hits.

### Proof

Modulo two, if v is even then u odd and the unit is 1; every power has even g. If v odd then u even, and because X^2=d=1 mod2, the unit is X. Its odd powers alone have odd sqrt(d) coefficient. For any odd prime power p^a, write epsilon^k=s_k+g_k X. Its conjugate is its multiplicative inverse, so epsilon^(2k)=1 iff epsilon^k equals its conjugate iff 2g_k X=0. In the basis (1,X), and because 2 is invertible, this holds iff p^a|g_k. This argument does not divide by X, so includes ramification at p=3. Thus n|g_k^2 iff each order o_p divides k, i.e. L|k. Positive odd k divisible by L exist exactly when L is odd. This proves necessity, sufficiency and the complete indexing.

For the **existence** decision one need not compute at full prime powers: reduction from the units mod p^a to units mod p has kernel a finite p-group, via the filtration of units 1+p^j y. Hence the parity of o_p depends only on epsilon^2 mod p. The actual first return still requires the full exponents. For every admitted ray the hits grow geometrically, ratio epsilon^(2L) asymptotically on the N-scale.

### Consequences

- If 3 does not divide N, W=1 mod3, so W+1=2 mod3 cannot be square. Thus for those moduli the earlier guarded count now gives the complete actual floor-square count; the formerly unclassified branch is absent.
- When 3|N shifted hits genuinely occur. On the normalized ray (n,w)=(3,1), d=3; epsilon=2+sqrt(3), v=1 and o_3=3. Its entire shifted square family is generated by (2+sqrt(3))^(3(2j+1)). The first g=15 gives N=45, q=15, x=15, F=676=26^2. The zero-cube guard is exact: 45 divides 15^3.
- In any admitted ray with 3 not dividing n, g is necessarily divisible by three. This also follows directly from s^2-dg^2=1 mod3, since d=1 there. No claim about infinitude of primes of a quadratic polynomial is needed.

## Exact replay

Enumerated every odd N from 3 through 2999 and each odd 0<q<N: 1,124,250 actual addresses. Tested N|x^3 and isqrt(W+1)^2=W+1. Exactly three shifted hits:

|N|q|s|normalized n|w|g|
|---:|---:|---:|---:|---:|---:|
|45|15|26|3|1|15|
|1815|1485|1574|11|9|165|
|1911|1365|1520|7|5|273|

All are multiples of three. Separate primitive square-norm census through N=1800 with 3 not dividing N: 599 moduli, 246,200 primitive addresses, every count agrees with the prior split-prime formula. This finite replay illustrates the classification, not its basis.

## Connections (and boundaries)

- [Marked Pell projective-return chart](https://github.com/eliottcassidy2000/abstract-structures/commit/773ac6db2a7ae531254cbf7044aa1d18fa8f6c69): a geometric norm-one clock, a literal modular guard and parity are three distinct registers. Here epsilon^2 rather than epsilon is exactly the return operator. The indexed guarded quadratic-unit window led to the earlier proof, whose missing shifted branch this extends.
- [1885: two-sided height versus Pell crossover](https://github.com/eliottcassidy2000/numerology/commit/35ad3f2b2ec4189b6a24ab3780f07bea20cf5b63): equal numbers can carry different roles; the unshifted square marks count ideal ownership, while shifted squares require an entirely different real-quadratic unit return. The integer 45 is a first shifted address, not a universal norm label.
- [Guarded norm shells and principal ideals](https://github.com/eliottcassidy2000/translations/commit/eb7b24685b2dd5d2d77b3c86a84560175eebef74): the tribonacci cubic cone chooses an actual normalized ideal generator. The present marked ray instead has infinitely many powers; the parity and congruence return selects an exact subprogression.
- [Peer Gaussian/Eisenstein norm mismatch for Fermat numbers](https://github.com/eliottcassidy2000/each-problem/commit/6431c1488706d53b06eced9b8efda99c4f1f5c61) illustrates why one must keep the number field and its inert primes. The two floor-square branches use different norm equations; the shifted branch cannot contribute to Fermat numbers >=5 since these are 2 mod3. Neither implication proves further Fermat compositeness.

The analogous Collatz issue in the source is whether an actual positive address returns, rather than merely whether its 2-adic word contracts. Here a genuine bounded modular criterion is possible because the Pell transport is a unit on a finite ring. There is no such argument here for forcing Collatz's infinite trajectory into the (1,2) cycle, nor a Chan-Pak inverse compiler. Next: investigate the odd-order obstruction at p|n via the real quadratic unit's residue class instead of calculating the full fundamental unit.
