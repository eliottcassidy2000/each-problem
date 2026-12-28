# Convo 32/87 · Passage 45: floor-defect factor layers and a quantitative Fermat circle-shell read

Source passage 45, lines 23639–24440, SHA256 406a9355bba0e8fb01fc3f270e55c658ab1d4ab61cd081a16df746590db60ec1, read in full. Focus: normalized (r+1,r,3r-1) triple, cubic/product floor functions, odd-even function dimensions, Fermat constructibility, Moore 15->17 transition, and the triangular geometric-mean identity. The original source's primality criterion is correct but alone gives no quantitative measure of factor complexity. We develop two such measures, including a connection to the literal Gaussian circle jump. No need to assume a conjectural prime distribution.

## Exact local formula for the combined floor defect

For n>=2 let

A=sum_(1<=x<n) floor(x^3/n),
C=sum_(1<=x,y<n) floor(xy/n),
B=sum_(1<=y<=(n-1)(n-2)) floor(cuberoot(ny)),
D=4C-A-B.

Write n=product p^e, Omega=sum e, tau=product(e+1), G=product(1+e(1-1/p)), Q=product p^ceil(e/3). Then

D/n = 2G-4-1/Q+3/n.   (1)

Proof: the count of all zero-product pairs, including zero endpoints, is sum_(x mod n) gcd(x,n)=n G by prime-power factorization of the gcd sum. Excluding either zero endpoint gives Ztimes=nG-2n+1. The solutions of x^3=0 are the multiples of Q, so the nonzero count is Z3=n/Q-1.

Pair x and n-x in A (the fixed central row when n is even is harmless because one uses the full ordered sum and divides by two). The two cubic fractional parts sum to 1 except when both vanish; hence A=A_n+Z3/2. Likewise pairing the product rows gives C=C_n+Ztimes/2. For B, put Y=(n-1)(n-2); no value floor(cuberoot(ny)) exceeds n-1, and the threshold for k=n-1 is ceil((n-1)^3/n)=Y+1. Count the integer layers of B by summing Y+1-ceil(k^3/n) over k=1,...,n-1; this equals (n-1)Y-A+Z3. Therefore B=B_n+Z3/2 and the baseline identities cancel, giving D=2Ztimes-Z3, hence (1).

The exact floor-normalized quantities depend on the actual valuation exponents, not just the prime support.

## Sharp normalized floor-defect extrema at fixed total prime-factor count

For odd composite n with Omega>=2,

(4 Omega/3)-2-3^(-ceil(Omega/3))+3^(1-Omega) <= D/n < 2^(Omega+1)-4.   (2)

The lower equality is attained ONLY at n=3^Omega; the upper bound is a sharp supremum approached on products of Omega distinct primes tending to infinity.

Proof: each p>=3 gives its G factor at least 1+2e/3, hence G>=1+2Omega/3. Also Q>=3^ceil(Omega/3). At n=3^Omega these are equalities. If n is a pure power of a prime p>=5, G exceeds the lower G bound by at least 2Omega/15, twice which exceeds 3/3^Omega for Omega>=2. If n has two or more distinct primes, expanding the product gives gap at least 4/9 from a positive pair term, whose double likewise exceeds 3/3^Omega. These strict gaps more than compensate for replacing the final +3/n by +3/3^Omega. This proves the minimum and uniqueness.

For the upper bound use G<=tau<=2^Omega and tau-G>=1/p for any prime p|n: retaining only the p factor's deficit gives at least e tau/[(e+1)p]>=1/p. Since 1/Q>=1/n, (1) is at most 2tau-4-2/p+2/n, strictly below 2tau-4 for composite n. On products of distinct primes tending to infinity G->2^Omega, and both final terms tend to zero. QED.

Some finite thresholds now have a complete all-height classification:

- D/n<2 on odd composites iff n=p^2 or n=27.
- D/n<4 on odd composites iff n is a product of two primes counting multiplicity, a prime cube, or n=81.

Proof of the two threshold statements: (2) excludes Omega>=4 from the first and Omega>=5 from the second. For distinct-prime semiprimes D/n=4(1-1/p)(1-1/q)>=32/15 and <4. Pure squares give (p-1)(2p-3)/p^2<2; pure cubes give 4-7/p+3/p^3, <2 only at p=3 and always <4. When Omega>=3 and at least two primes occur, G>=21/5: for exponent pattern (2,1) this is the minimal product (7/3)(9/5), attained using 3^2*5, and moving the larger exponent to the larger prime only increases the product. Three distinct primes give at least (5/3)^3>21/5. All extra exponents increase G. Thus (1) gives D/n>=42/5-4-1/3>4. Finally for pure fourth powers D/n=6-8/p-1/p^2+3/p^4, <4 only at p=3. These exceptions and thresholds are assertions about the normalized three-floor statistic, not a fast factoring algorithm.

## A quantitative shell read at every Fermat radius

For j>=2 let n=F_j=2^(2^j)+1. Every prime factor p has ord_p(2)=2^(j+1). Thus p=1 mod 2^(j+1), in particular p=1 mod8. The quadratic character of 2 modulo p is +1, whence its order divides (p-1)/2, forcing p=1 mod 2^(j+2). Put P=2^(j+2)+1.

All prime factors are 1 mod4, so the classical sum-of-two-squares formula gives the literal jump in the disk lattice count at radius sqrt(n):

r2(n)=4 tau(n).

Define the floor-only shell estimate L=2+D/(2n). The identity (1) yields

L=G - 1/(2Q)+3/(2n),
0 <= tau-L <= tau * log_2(n)/(2P log_2 P) + 1/(2P).   (3)

For the lower bound on tau-L, tau-G>=1/p>=1/n and 1/(2Q)>=1/(2n); hence tau-L>=0 (including equality at a prime). For the upper bound write G=tau product(1-e/[(e+1)p]); use 1-product(1-a_i)<=sum a_i and e/(e+1)<=e/2. Then tau-G<=tau Omega/(2P), and Omega<=log_2 n/log_2 P. Since Q>=P, this proves (3).

Consequently the actual Gaussian shell jump satisfies

0 <= [r2(n) - (8+2D/n)]/r2(n)
<= log_2(n)/(2P log_2 P)+1/(4P)
< (2^j+1)/(2^(j+3)(j+2)) + 1/(4P).

The final bound is O(1/j), uniform over every factorization of future Fermat numbers. This is a precise arithmetic approximation to the *individual shell* (not the unrelated global Gauss-circle error). No knowledge of prime factors is required to define the floor-side observable; its evaluation may be expensive.

Moreover if tau(F_j)<=4(j+2), the upper bound on tau-L in (3) is <1: insert log_2 n<2^j+1, log_2 P>j+2 and P=2^(j+2)+1 to get [2(2^j+1)+1/2]/P<1 for j>=2. Thus the exact shell count is recovered by the simple integer rounding

r2(F_j)=4 ceil(2+D/(2F_j)).

This applies uniformly on all such bounded-divisor-count rungs, not just on the known primes. For instance at F5=641*6700417 the fractional shell error is about 0.000780106, and at F6=274177*67280421310721 it is 0.00000182364; both round to tau=4, giving sixteen lattice points.

Since a Fermat number cannot be a proper power (even power impossible between consecutive squares of the form M^2 and (M+1)^2; odd exponent would make the factor (a^e-1)/(a-1)>1 odd, contradicting F_j-1 being a power of two), the first threshold at these n excludes square/cube anomalies. In particular the floor observable differentiates primes (D=0), products of exactly two distinct primes (2<D/n<4), and every other composite (D/n>=4), at every j>=2. This reformulates the missing Fermat cutoff as a quantitative shell deficit, not an exclusion of zero deficit. Nor does the estimate imply the existence of a second prime clock.

## Replay and crosswalk

Exact ratio tests on 7,738 odd composites below 20,000 pass (2) and both threshold classifications. Independently computed all three literal floor sums for every n=2,...,100 using integer cube tests; (1) passes all 99 cases. Verified the stated factorization-dependent circle-shell errors for F2,...,F6 by exact factorization and rational arithmetic; no incomplete larger factorization was used.

Three fresh references:
- [Gcd route and zero-toll divisor blocks](https://github.com/eliottcassidy2000/abstract-structures/commit/af1aa3e22e6e2976aad1c5758a8167b4cec2e60a): named tolls recover a gcd ideal; the product-row floor defect is another exact gcd carrier, with its product aggregation computed here.
- [17 square-sum difference defect and Gaussian Collatz seam](https://github.com/eliottcassidy2000/numerology/commit/aa28911b02f1870dffcae3498c7e89a57d342863): an exact 17-site finite obstruction differs from the source's 17 prime floor triple; retaining actual marks prevents mistaking numerical agreement for a transport theorem.
- [Odd-square bracket tax to class-number weights](https://github.com/eliottcassidy2000/translations/commit/33005b8b995b32437df4f28a33d9ed339a3214cc): the zero/nonunit tags and prime classes matter for an arithmetic floor correction; here the same named-coordinate principle yields a different factor-count observable on the all-split Gaussian shore.

Peer [Zsigmondy prime-erasure reduction](https://github.com/eliottcassidy2000/proven-conjectures/commit/f23ca76bca4b5cde70ce036ea688156b1fa8186b) distinguishes the physical prime from repeated valuation depth. The current normalized D/n theorem detects both total factor multiplicity and the special prime-square/cube cases. For Fermat rungs, can the exact row/gcd geometry force D/n>0 or the lower bound for two distinct prime factors without factoring? The bound derived here is conditional on composite status and must not be read backwards. Collatz, Chan-Pak and the five-Fermat-primes conjecture remain open.
