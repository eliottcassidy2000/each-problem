# Aliquot reflection modulus: exact prime-power clock and semiprime spectrum

**Proved, arithmetic carrier only.** Conversation rotation pass36, chunk116 lines44171–44566 read in full. The supplied mathematical example s(7p)=p+8 and sigma(7p)=8(p+1) extends beyond the nine-address case. The two separate eight- and nine-phase geometries must not be identified. Here the clock is an integer congruence, not a claim about the geometry of time or Hamilton paths.

Let m be odd and A=sigma(m). For any prime x not dividing m, sigma(mx)=A(x+1), s(mx)=(A-m)x+A. Define the largest modulus M for which the two affine polynomials s(mx)+1 and sigma(mx)+1 sum to zero identically in x modulo M. Their sum is (2A-m)x+2(A+1). Therefore
  M(m)=gcd(2A-m,2(A+1))=gcd(m+2,A+1)
because 2A-m is odd. At this modulus the individual reads are exactly x and -x (A=-1,m=-2 modulo M). Every smaller universal odd modulus divides M. This definition uses the literal affine identity, rather than a finite specially chosen bank of prime x.

## 1. Complete prime-power clock
For odd prime p and exponent e>=1,
  M(p^e)=gcd(p+2, ((-2)^(e-1)-1)/3).
Proof: (p-1)(sigma(p^e)+1)=p^(e+1)+p-2. A common divisor of p^e+2 and sigma+1 hence divides p+2. Reduce the polynomial sigma+1 at p=-2 modulo any divisor d of p+2. Its value is -4*((-2)^(e-1)-1)/3, which is an integer; since d odd, this vanishes iff d divides the displayed quotient. Conversely such a divisor satisfies p^e+2= (-2)^e+2 modulo d, which vanishes by the same relation. No unjustified division by 3 modulo a multiple of 3 is needed.

For each d|p+2, d|M(p^e) iff e=1 mod ord_(3d)(-2). Thus the minimal period is exactly T=ord_(3(p+2))(-2), since the full modulus occurs precisely on e=1 mod T. Over a full period the fraction of rungs with M exactly d is sum_(d|h|p+2) mu(h/d)/ord_(3h)(-2), by divisor inversion. At p=7 the clock is M=9 if e=1 mod9, 3 if e=1 mod3 but not mod9, else 1. This follows by elementary LTE v3((-2)^k-1)=1+v3(k), or the binomial expansion. Thus the nine-address reflection survives neither square nor cube rung (49,343), despite their historical aliquot equality sigma(49)=s(343)=57. It first returns at 7^10. The order-nine clock is separate from the six-unit multiplication cycle mod9.

## 2. Semiprime exact modulus
For distinct odd primes p,q,
  M(pq)=gcd(pq+2,p+q)=gcd(p+q,p^2-2).
Every prime dividing M is 1 or 7 mod8, since p^2=2 modulo that prime. In particular no semiprime source admits the 3- or 9-phase reflection. Fix p and K=p^2-2. For q running through the units modulo K, each divisor d of K is a possible exact modulus: for each ell^a||K the number of unit q readings with v_ell(M)=b is (ell-2)ell^(a-1) if b=0, (ell-1)ell^(a-b-1) for 0<b<a, and 1 if b=a. Multiply the local counts by CRT. These are residue counts, not claims about finite prime counts. At p=3,5,7 the full target moduli are 7,23,47, attained by q=-p modulo the respective prime modulus. This reuses the odd-prime +2 neighbor character restriction in a different exact arithmetic setting. The peer's [factor-sensitive rotor](https://github.com/eliottcassidy2000/each-problem/commit/32b2e12a285f0b87bc3bd72e2e2c3ed2268db85f) likewise distinguishes CRT support from aggregate orbit size; our identity additionally keeps the prime power exponents.

## 3. A necessary cutoff for maximal reflection
M(m)=m+2 iff sigma(m)+1=k(m+2). For odd composite m, k>=2, since k=1 gives sigma=m+1, forcing prime. If m is nonsquare, sigma even (pair divisors, all odd); hence k odd and at least 3. But for at most seven distinct primes, sigma(m)/m<product_{p=3,5,7,11,13,17,19} p/(p-1)<3, contradiction to sigma>=3m+5. Thus any odd nonsquare composite with maximal reflection has at least eight distinct primes. If squarefree, the corresponding exact product bound over the first fifteen odd primes is 2.988635...<3, so at least sixteen distinct primes are needed. For an odd square, k is even, so at least three distinct primes are needed; with at most seven, k must be 2 (sigma(m)=2m+3). These are necessary conditions only; not a classification of all composite sources nor a primality test in general.

The Chan–Pak address N=(mx-5)/2 reduces to -x-5/2 at every permitted odd modulus for odd prime x not dividing m. In particular nonunit x are precisely the distinct prime factors of M not dividing m. Since M|m+2 and m odd, gcd(m,M)=1. At m=7, this is uniquely x=3, giving N=8 and H=21; the unit x=1 is the formal H=7 obstruction. No Hamilton-path realizability implication is asserted. A modular nonunit marker alone cannot prove Chan–Pak.

## Checks and archive lenses
Exact BigInt replay: 167 odd primes <1000, exponents 1..100 (16700 checks), and 13861 distinct odd prime pairs <1000 checked the gcd formula against sigma directly. Full nine-clock rungs 1..19 matched 9,1,1,3,1,1,3,1,1,9,1,1,3,1,1,3,1,1,9. The two product cutoffs were checked by exact integer comparison.

Three earlier roots:
- [Aliquot sources of 2,5,7,21](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-4805-aliquot-sources-of-2-5-7-21-twin-prime-collisions-the-powers-and-doublings-chain-structure-and-abc-hits-on-the-row-of-one.md): retain source multiplicities rather than the output coincidence.
- [Aliquot reflection six golden rails](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/aliquot_reflection_six_golden_rails_20261206/README.md): separates shifted reflection from actual Collatz dynamics.
- [Runner aliquot relay](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/runner_aliquot_relay_20261117/README.md): retain the exact clock rather than a long walk through residue states.

Next test: prime-squareful mixed sources p^a q^b and whether a maximal-reflection odd square can exist. This is an arithmetic theorem, not an open-problem solution.