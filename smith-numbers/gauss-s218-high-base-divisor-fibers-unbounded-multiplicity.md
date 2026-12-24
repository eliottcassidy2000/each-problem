# S218 transfer: exact high-base Smith fibers and unbounded base multiplicity

**PROVED** elementary classification of the indicated high-base regimes; explicit prime-power construction. The twice-prime infinitude statement uses classical Dirichlet on primes in arithmetic progressions. No claim on fixed-base Smith frequency, repunit primality, Carmichael's totient conjecture or Chan–Pak.

## Inherited source

[S218 all-base existence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session218_smith_repunit_totient_20261107/smith/BASE_COMPLETENESS.md), [repunit carries](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session218_smith_repunit_totient_20261107/smith/SMITH_REPUNIT_BRIDGES.md), [prime index totient fibers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session218_smith_repunit_totient_20261107/totient/PROOF.md). For composite n let F=F(n)=sum_p v_p(n)p and D=n-F. A Smith base b requires s_b(n)=sum_p v_p(n)s_b(p). Modulo b-1 this forces b-1|D. The source proves existence of at least one b for all composite n except 6,8,9,12; we count a whole band of bases, rather than one.

## 1. High-base divisor dictionary

Assume F(n)<sqrt(n). This implies every prime factor is below sqrt(n), hence is a single digit in any base b>sqrt(n). Then all Smith bases in that region are EXACTLY

    b_d = D/d+1,    d|D, 1<=d<=F.

Proof: since b>sqrt(n), n has at most two digits. Smith equality is F=n-(b-1)floor(n/b). Therefore d=floor(n/b)=D/(b-1), and the second digit is n-db=F-d, which must be nonnegative; thus d<=F. Conversely choose any such divisor. Then b_d>=D/F+1=n/F>sqrt(n)>F, so d and F-d are both valid digits. The number n=d b_d+(F-d) has digit sum F; every prime factor also has digit sum equal to the prime itself. The bases are distinct for different divisor labels d. This exhausts the full high-base region, including its lower endpoint automatically since strict F<sqrt(n) is assumed.

In particular the largest Smith base is D+1 (also the inherited constructive base); the second-largest high-base solution is determined by the least divisor of D exceeding one, if that divisor is <=F. This is an exact divisor-poset label, with base order reversed by d. Small-base behavior, and F>=sqrt(n) outside Section2, is not classified by this formula.

## 2. Exact high-base dictionary for twice-prime inputs

Let n=2p where p>=5 is an odd prime. Then F=p+2 and D=p-2; here p exceeds sqrt(n), so the preceding one-digit-factor argument fails. Nevertheless EVERY modularly permitted base strictly above sqrt(2p) is Smith:

    b_d=(p-2)/d+1, d|p-2, b_d^2>2p.

Necessity is the inherited digit-sum congruence. Conversely set b=b_d. When d=1, p=b+1 and n=2b+2; the words 11 and 22 give the result. Otherwise d is odd and >=3. From p=d(b-1)+2 and b²>2p we obtain d<(b+1)/2. In particular 0<d-2<b and 0<2d-4<b. Hence

    floor(p/b)=d-1,
    floor(2p/b)=2d-1.

Both numbers have at most two digits, and 2 is a single digit. Their digit-sum difference is p-(b-1)d=2, exactly the contribution of prime 2. Therefore n is Smith. This proves an all-order band classification, not just the base p-1.

The count is the number of divisors d of p-2 with d<(p-2)/(sqrt(2p)-1), an exact arithmetic inverse. For p=467, n=934, all d=1,3,5,15 work, yielding bases 466,156,94,32; the last base just clears sqrt(934). Additional other divisors are possible. For p=22157, M=105 divides p-2 and all eight divisors of M give distinct high bases. For p=2678447, M=1155 similarly gives sixteen. These primes were verified by exact trial division.

For any fixed odd M, classical Dirichlet gives infinitely many primes p==2 mod M since gcd(2,M)=1. Restrict to p>2M²+2: for every d|M, b_d>sqrt(2p) (since b_d>=(p-2)/M+1 and (p-2)/M>sqrt(2p) for this strict bound except possibly close to it; more directly b_d >= (p-2)/M+1, and at p=2M²+2 its square is (2M+1)^2>4M²+4 for M>=1, with the difference increasing). All tau(M) divisor labels are then physical Smith bases. Taking M with arbitrarily many distinct odd prime factors proves unbounded high-base multiplicity even for n=2p, with infinitely many examples for each desired fixed multiplicity. This is not an infinitude assertion for double Mersenne/Wagstaff primes.

## 3. Elementary arbitrary multiplicity on prime powers, simultaneously

No prime progression theorem is necessary to obtain high-base multiplicity on pure prime powers. Fix any prime p and any integer M coprime to p. Let k run through

    k = 1 + t lcm(M, ord_M(p)), t>=1,

with M=1 trivial. Then p^k==p mod M and kp==p mod M, so M|p^k-kp. For sufficiently large k, F(p^k)=kp<sqrt(p^k) and F>=M. Thus every divisor d of M gives a distinct high Smith base via Section1 on n=p^k. The exact upper-band inverse proves multiplicity at least tau(M).

For a finite collection of primes p_i, choose M coprime to all and use k==1 modulo M and all their orders modulo M. One may simply use k=1+t M phi(M). For all sufficiently large common k the same divisor labels d|M work simultaneously across the entire prime-power bank (the bases differ as the values differ). This is an explicit synchronized arithmetic family, not a common fixed base.

Concrete binary controls: M=15, ord_M(2)=4, k=61 gives at least four high bases of 2^61; M=105, ord=12, k=421 gives eight; M=1155, ord=60, k=4621 gives sixteen. Each d gives two explicit digits (d,2k-d) and b=(2^k-2k)/d+1, so huge bases require no digit scan. Choosing M as a product of r distinct odd primes gives at least 2^r bases. Unlike the bounded single base case, the high-base multiplicity can increase without bound even with only a single distinct prime factor.

## 4. Translation and controls

- [S218's factor-exhaustion theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session218_smith_repunit_totient_20261107/totient/PROOF.md) identifies certain 2p inputs as nontotient, but Section2 only uses p-2 divisors, not 2p+1 primality. Thus the Smith multiplicity alone cannot detect that totient property.
- [S218 repunit block grouping](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session218_smith_repunit_totient_20261107/smith/SMITH_REPUNIT_BRIDGES.md) keeps the factor-weight and carry sidecars separate. Our strict two-digit boundary is exactly where the extra floor layers cease.
- [S215 prime valuation profile](https://github.com/eliottcassidy2000/each-problem/commit/bae109ab41089200ca24c2560f1c95a839fb29ff) also fixes a divisor/prime address before varying a physical object; here the address is d|D, not a polynomial factor exponent.
- Weil's [projective Mersenne first-hit graph](https://github.com/eliottcassidy2000/each-problem/commit/6bfadf2b00a1f44bbb91008dbe4f2aa14a096769) likewise distinguishes a multiplicative order trajectory from an arbitrary congruence test. Our CRT exponent construction uses only order divisibility, not a Mersenne primality conclusion.
- A deliberately unrelated numerical echo: 467 is also the N(7,2) entry of the [fixed-path succession-free permutation count](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-292-sum-H-formula.md); it counts permutations on seven labels with exactly two descents by one, not a Smith prime. Numerology record keeps the two mechanisms separate.

Exact test: for all composite n<=3000 satisfying Section1 (446 cases) or Section2 (237 cases), exhaust all bases floor(sqrt(n))+1..n+1, compute raw digit sums and compare to the divisor rule. All 1,079,319 comparisons pass. Concrete twice-prime examples computed by trial division. The all-order proofs are above, not inferred from this census.
