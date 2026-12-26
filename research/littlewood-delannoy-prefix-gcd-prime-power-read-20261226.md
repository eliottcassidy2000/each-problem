# Delannoy prefix gcd reads exactly the bounded prime-power bank (archive pass 689)

Source [Kind-Pasteur S114](https://github.com/eliottcassidy2000/math/commit/5e91f5afadc19fa7654c5ac0fe219328d2e924a2) reports that the Delannoy weights are universal and cannot detect primes. Universality excludes a primality inference from a fixed small smooth window; it does not exclude an exact arithmetic invariant of a growing coefficient bank. We prove such an invariant, including the precise prime alphabet lost by the Cayley weight. It supplies a literal least-factor decoder, not a superior factoring algorithm.

## 1. All-weight exact gcd theorem

For positive integers n,a, let Q_a(x)=(1+(a-1)x)/(1-x) and g_k^(a)(n)=[x^k] Q_a(x)^n / a for k>=1. These are integers. a=2 is the archived Cayley–Delannoy weight; a=1 gives the ordinary binomial row.

Write n=I V where I is the full prime-power part of n supported on primes dividing a, and gcd(V,a)=1. Let L_K=lcm(1,...,K), K>=1. Then

 gcd(g_1^(a)(n),...,g_K^(a)(n)) = I * V/gcd(V,L_K).

Equivalently, at each prime p with e=v_p(n), the prefix gcd has valuation:
 e                         if p|a,
 max(e-floor(log_p K),0)    if p does not divide a.

This is an exact divisor sieve on the coefficient prefix. It does not assert that the individual magnitude of a Delannoy coefficient is a primality statistic.

Proof. Q_a=1+ax/(1-x), so
 g_k^(a)=sum_{j=1}^k binom(k-1,j-1) a^(j-1) binom(n,j)
(with binom(n,j)=0 if j>n).
The K-by-K binomial matrix is lower triangular with diagonal ones, hence unimodular over Z, and the gcd of the entire prefix is exactly the gcd of b_j=a^(j-1)binom(n,j), j=1,...,K. In particular b_1=g_1=n so only primes of n matter.

For 1<=j<=n, binom(n,j)=(n/j)binom(n-1,j-1), giving v_p(b_j)>=e-v_p(j)+(j-1)v_p(a). If p|a, j-1>=v_p(j), so all terms are divisible by p^e, and j=1 attains equality. If p does not divide a, each term has valuation at least max(e-floor(log_p K),0). Set f=min(e,floor(log_p K)) and j=p^f. Since p^f<=n, the identity
 binom(n-1,p^f-1)= product_{r=1}^{p^f-1} (n-r)/r
is a p-adic unit: each r lies strictly below p^e and v_p(n-r)=v_p(r). Thus b_(p^f) has valuation exactly e-f (empty product if f=0). This proves both lower and upper valuations, and hence the gcd formula.

## 2. A named least-factor and prime-power jump decoder

For a=2, the whole 2-power in n is invisible to this relative divisibility test. The first prefix gcd drop occurs precisely at the least odd prime factor p of n (if any); the gcd drop factor is p. More generally its changes occur exactly at powers p^j<=K of a visible prime p dividing n, up to the exponent in n, with drop p on each rung. The Cayley weights do not erase every prime locally: they erase exactly the primes dividing the selected weight.

There is also a single-coefficient leading-digit law. For p not dividing a and 1<=f<=e, take k=p^f. All j<k terms have v_p>=e-f+1. The last term gives
 g_(p^f)^(a)(n) = n/p^f mod p^(e-f+1).
Indeed binom(n-1,p^f-1)=(-1)^(p^f-1) mod p=1 mod p, because the sign is positive for odd p and irrelevant for p=2; a^(p^f-1)=1 mod p by Fermat. This is the exact marked diagonal lift, not just the minimum of a bank.

Thus for odd n>1, n is prime iff the g-prefix gcd is n through floor(sqrt(n)). A composite has an odd prime <=sqrt(n) and must drop; a prime cannot. For an even n, first remove the invisible 2-adic part (or use a=1). This is only a reformulation of a bounded divisor scan, not a faster primality algorithm. Moreover a fixed K is not sufficient for all n: primes p>K and p² both have no visible drop in their first K coefficients. The literal values still contain n in g_1; we are making a statement only about the divisibility/gcd observable, not arbitrary computation on the entire input.

Two complementary marked weights repair the exact invisible-prime distinction. If gcd(a,b)=1, then
 gcd(g_1^(a),...,g_K^(a),g_1^(b),...,g_K^(b))=n/gcd(n,L_K).
For any prime at least one alphabet sees it. Thus weights 2 and 3 jointly recover all bounded prime powers; a single weight 1 also does, because there is no invisible prime. This mirrors the two-mark conductor repair of [pass 687](https://github.com/eliottcassidy2000/each-problem/commit/3e4a93f43f17857869b28fc3c8c8349399254973), but is a distinct arithmetic map.

Example n=60: with a=2, gcd stays 60 until K=3 (drops to20), then at K=5 to4; it stays4 forever. With a=3 the invisible part is3, the drops at 2,4,5 leave 3. Jointly both banks resolve 2²·3·5 through K=5. At n=p^3 the visible p-rungs occur p,p²,p³; their exact timing differs from the p²qr ladder without any need to identify a factor by the real size of a coefficient. This is an elementary, checkable relative invariant related to the old exponent-board work.

## 3. Spectral audit of the alleged prime-address constant

The session note does not specify the matrix behind the reported ratio 1/3. For the standard archived cubic M(x) with char poly lambda³-lambda²-x lambda-x, taking x=(n-1)/(n+1) tends to x=1 along every integer sequence n→infty, primes or not. The roots at x=1 are simple; the positive real root tau is tribonacci and the two complex roots have modulus tau^(-1/2) from determinant1. The subdominant ratio therefore tends to tau^(-3/2)=0.4008905646..., NOT 1/3, for that explicitly identified matrix. No prime/composite distinction is present in this real continuity limit. Other matrices would need their definition (the bare archived assertion does not establish their ratio).

## 4. Independent exact replay

Evaluated all n=1..80, a=1..8, K=1..90, using incremental gcd of exact integer binomial sums and a separate lcm update, for 57,600 checks. The predicted formula held in every case. Portable code (small values; big integers exact):

```python
from math import gcd,lcm,comb
for n in range(1,81):
    for a in range(1,9):
        V=n
        while gcd(V,a)>1: V//=gcd(V,a)
        I=n//V
        G=0; L=1
        for k in range(1,91):
            g=sum(comb(k-1,j-1)*a**(j-1)*comb(n,j)
                  for j in range(1,min(k,n)+1))
            G=gcd(G,g); L=lcm(L,k)
            assert G==I*(V//gcd(V,L))
```

The proof uses integer operations, not primality judgments on a random sequence of values. It also gives an exact negative result for fixed-depth divisibility readouts.

## Archive and peer lenses

- [Cayley p-adic formal group](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/04-computation/padic_cayley_s116n.py) keeps the multiplication-to-power map. Our result is a finite-coefficient arithmetic refinement, with exactly the primes of a erased.
- [Prime split Pascal escape](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/05-knowledge/results/grh_split_prime_pascal_escape_20261209.md) distinguishes a prime-dependent object from a universal Pascal observer. Here the binomial transform is unimodular but the diagonal weighting is not at p|a.
- [Four diagonal bits of A000568 prime addresses](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/research/weil-a000568-four-diagonal-bits-read-primes-mod32.md) shows why arithmetic marks and raw enumeration are different reads. The present coefficient bank gives exact bounded factor information for any n, not just primes, but does not derive A000568's terms.
- The peer's [top-ratio weighted lattice fence](https://github.com/eliottcassidy2000/each-problem/commit/97879148bdd9ab1afceffc827c441c1dfdee1159) keeps independent valuation axes 3,5,13. Our exact gcd is a different axis bank with the same need to retain prime powers before aggregation.

Next: can a small non-prefix selection of coefficient indices certify all bounded prime powers at once while keeping the actual p-adic carries? The unimodular prefix theorem does not justify discarding all intermediate rows. No claim of new primes, unrestricted factoring, or a global open-problem solution.
