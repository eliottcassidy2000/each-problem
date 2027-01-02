# A two-sevenths dyadic-order certificate for the five Sierpiński candidates

2027-01-02. Owner's renewed request: find genuinely different methods toward minimality of 78,557. The [PrimeGrid problem docket](https://primegrid.com/forum_thread.php?id=7767) lists five unresolved multipliers 21181,22699,24737,55459,67607. No prime witness for any of these is asserted here. The classical partial N-1 tests of [Brillhart–Lehmer–Selfridge (1975)](https://scispace.com/pdf/new-primality-criteria-and-factorizations-of-2-1-2qx5k7wzb4.pdf) use factor congruences and a final quadratic discriminant. The following elementary specialization gives a different sufficient arithmetic property tuned to the binary shape; it is not a claim of novelty relative to all primality-proving literature or a faster generic test.

## Structural 2/7 factor obstruction

Let k be positive odd and not a cube. Let N=k*2^n+1, F=2^L, n>=3L, K=k*2^(n-3L), so N=1+F^3 K. If F>4K^2+K, then:

**N is prime iff every prime divisor of N is 1 mod F.**

The forward direction is immediate. Suppose the divisor condition holds but N is composite. Split it into any two proper factors, hence (1+Fx)(1+Fy) for positive integers x,y. Expanding gives xy+(x+y)/F=FK, with c=(x+y)/F a positive integer. Since xy>=x+y-1=Fc-1, (F+1)c<=FK+1, so c<=K. Put u=min(x,y). Since u<=Fc/2, xy=u(Fc-u)>=uFc/2; hence uc<=2K. The same equality also gives

F(uc-K)=u^2-c.

The right side has absolute value <=4K^2+K<F. Being an integer multiple of F it must vanish. Thus uc=K and c=u^2, so K=u^3. But its odd part k is not a cube. Contradiction.

This replaces the conventional square-root divisor threshold by a special structural threshold about N^(2/7): since 4K^2+K<=5K^2, it suffices that 7L>2n+2log_2 k+log_2 5 (and n>=3L). All five k are noncubes; indeed they factor as 59*359, 22699, 29*853, 31*1789, 67607 (the singleton factors are prime by trial division). Since k<2^17, a uniform explicit choice for n>=133 is L=floor((2n+37)/7)+1.

Unlike a finite covering-system exclusion, this gives a sufficient property of the **actual factors of one designated candidate**. A proof that some term has no prime divisor outside the 1 mod F class would certify that term prime immediately.

## Short-order prime witness form

For any odd d, if some integer base a satisfies

a^(d*2^(L-1)) = -1 mod N,

then for every prime q dividing N, the multiplicative order of a has exact 2-adic valuation L, since its order divides d*2^L but not d*2^(L-1). Hence q=1 mod F and N is prime under the structural theorem. One can take d=k. For example at n=10^6, only L=285720 binary squarings after exponentiation by k are required to *verify* such a certificate, rather than roughly n in a conventional Proth witness.

**Important search limitation:** for prime N and d=k, exactly a proportion 2^(L-1-n) of nonzero bases are such witnesses (cyclic group of order k*2^n). Thus randomly searching for this special base is exponentially worse than the standard Proth test. Generating it by powering an arbitrary base consumes the saved squarings. The genuine next task is to find a structured base or identity confining all divisors to the high-order class, not to substitute this verification saving for a prime-search speed claim. The ordinary Proth method remains the practical default.

## Perfect-power barrier and an analytic witness route

For any fixed odd k, if k*2^n+1 is a proper power v^a, a>=2, then 2^n<=4(k+1).
* If a is even, write N=w^2. In (w-1)(w+1)=k*2^n one even factor has 2-adic valuation 1 and hence is at most 2k. The two factors differ by 2, so w<=2k+1 and 2^n<=4(k+1).
* If a is odd, a>=3 and (v^a-1)/(v-1) is odd, divides k, and exceeds v^(a-1). Consequently v^a<k^(3/2), implying the displayed weaker bound.

For the five remaining k, the finite ranges n<=16,16,16,17,18 respectively contain no proper powers (checked by exact integer bisection over all possible powers). Therefore every nonzero von Mangoldt value Lambda(k*2^n+1) is literally a prime witness, with no prime-power contamination. This gives a narrow analytic alternative: prove even one strictly positive finite sum of Lambda over exponents in each column.

Equivalently, let psi(x;q,1) be the von Mangoldt sum in the progression 1 mod q. The exact summand is
psi(k*2^n+1;2^n,1)-psi((k-1)*2^n+1;2^n,1).
The usual prime-progression main-term difference would be 2, so a signed tower-average error above -2 per exponent would suffice. The moduli here are proportional to the interval scale, however; ordinary pointwise Dirichlet/GRH error bounds are far too large. This identifies the needed lacunary signed-discrepancy theorem, not an implication of GRH or proof of a positive sum.

## Status and next probes

No new prime has been obtained; minimality is still unresolved. Two distinct proof targets now have explicit finite certificates:
1. produce one actual sufficiently high binary-order witness for each multiplier (or ordinary Proth witness);
2. prove positive lacunary von Mangoldt mass in each of the five fixed columns, which now needs no subtraction for prime powers.

This is different from extending finite cover periods, which cannot by itself supply a prime. The structural divisor theorem can be combined with a Lucas-sequence or other order certificate only after verifying the exact order class of every prime factor. We do not assume that any known prime-distribution theorem presently supplies it.
