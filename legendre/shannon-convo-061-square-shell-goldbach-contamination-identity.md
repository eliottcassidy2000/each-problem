# Conversation segment 61 — exact square-shell sieve defect as a local Goldbach deck

Read lines 26145–26513 of convo.md. The segment proposes the Legendre square-shell tensor discrepancy, the corresponding binomial coefficient, fourth-power smoothing and a Dottie angular coordinate. The first target admits an exact physical reduction to a near-central Goldbach deck. This is not a proof of positive discrepancy or Legendre.

## 1. Sharp one-center layer

Let n>=16, 1<=h, A=n+1-h, and assume h²<=2A. The sieve through primes <=n-h=A-1 counts R_h(n) survivors in the strict square interval n²<m<(n+1)². Write P(n) for its prime count. Then

    R_h(n) = P(n) + sum_(1<=d<=h) 1_prime(n+1-d) 1_prime(n+1+d).

More strongly the *actual surviving composite addresses* are exactly

    m=(n+1)²-d²
    with 1<=d<=h and n+1±d both prime.

Proof. A surviving composite has all prime factors >=A. The bound h²<=2A gives h<=sqrt(2n+2), hence A>n/2 and A³>(n+1)² for n>=16. Therefore a composite survivor is a product p q of exactly two primes, p<=q, p>=A. Both exceed 2 and their sum is even. Since pq>n², their integral midpoint j=(p+q)/2 satisfies j>=n+1. Since p<=sqrt(pq)<n+1, the function x+(n+1)²/x is decreasing over the allowed p-values. Thus

    p+q < p+(n+1)²/p <= A+(n+1)²/A
         = 2(n+1)+h²/A <= 2(n+2).

So the midpoint is exactly n+1. The primes cannot coincide since the open shell has no square. Write p=n+1-d,q=n+1+d, with 1<=d<=h, and the claimed product. Conversely any such pair has p>=A and q>=A, so survives; its product is below (n+1)² and above n² since d²<=h²<=2(n+1-h)<=2n. This is a bijection, with no duplicate products or prime-power contamination.

The maximal admissible integer h is floor(sqrt(2n+3)-1), asymptotic to sqrt(2n). It permits removing this many top sieve levels from the full cutoff and replacing them by a marked prime-pair deck. The factor parity is exact: d≡n (mod 2), because n+1±d must be odd.

For *any weighting function* w on the shell the same decomposition gives

    sum_(survivors m) w(m)
      = sum_(prime m) w(m)
        + sum_(eligible d) w((n+1)²-d²).

Thus all contamination is confined to the final h² integer positions. A weight supported below (n+1)²-h² has no contamination even with the lower sieve cutoff. This explicitly separates the near-top parabola from the prime mass; a fourfold B-spline can be corrected at each physical composite rather than by a generic upper bound.

## 2. Equivalences and user cross-links

Legendre at n is EXACTLY the inequality R_h(n)>G_h(2n+2), where G_h is the displayed restricted Goldbach count. In the transcript's tensor discrepancy formulation for the reduced sieve,

    R_h(n) = 2n product_(p<=n-h)(1-1/p) + E_(n,h).

Hence the exact sufficient-and-necessary strict comparison is E_(n,h)>G_h-2n product(1-1/p). It is still a pointwise sieve problem, not a consequence of Goldbach or prime distribution alone. The entire change from deleting the last h levels of the full sieve is known, including the weight/position of each composite.

When h=1 the contamination is exactly a twin-prime sandwich n,n+2 (n odd). When d=2 and d=4 the pairs are precisely gap-four and gap-eight sandwiches, at even n; the composite products descend by 4 and 16 from the next square. At n=2k²-1, the factor-pair sum is (2k)², so these are actual square-sum graph edges, and n is odd so the permissible d are odd. This connects the prime sieve to the repo's even-even/odd-odd square-sum shell rather than only a numerical echo.

## 3. Beyond one center: exact finite multi-shell deck

For any lower cutoff A>=3 with A³>(n+1)², the same argument gives only semiprimes. Put their midpoint n+j, j>=1. Then

    j < 1+(n+1-A)²/(2A),
    d <= n+j-A,
    (j-1)(2n+j+1) < d² < j(2n+j).

The inequalities come from n²<(n+j)²-d²<(n+1)². Together with primality of n+j±d and d>=1, they are necessary and sufficient. The exact survivor difference is the sum over these finite parabolic strips, each counted once by unique factorization. For A=n+1-h the one-center bound above is precisely the condition excluding j>=2 before using any primality. The bound for the number of center layers comes from the same monotone x+(n+1)²/x argument (valid whenever A<=n; if A>=n+1 no composite is possible). This supplies an explicit transition from a single Goldbach register to a many-register sieve, not an independence assumption.

## Replay

Exact sieve replay for every n=16..2000 at h=1, min(2,hmax), min(4,hmax), hmax. 7,940 comparisons, 1,137,115 survivor observations (including repetitions across cutoffs), 3,679 counted composite observations: all equal to the direct prime count plus the literal central Goldbach pair count. The finite test only corroborates the proof.

## Archive and peer connections

- [Octal signed table rails](https://github.com/eliottcassidy2000/math/blob/main/research/fermat-offset-larger-sieve-and-marked-octal-rails_20261215.md): prime pair parity is a branch selector, not a combined Jacobi symbol.
- [Archived twin-prime–square-sum address](https://github.com/eliottcassidy2000/math/blob/main/research/collatz-seven-ternary-pairs-square-sum-and-doubling-defect.md): the centered factor cut is a literal square difference.
- [Archive Cartesian prime-box Mobius](https://github.com/eliottcassidy2000/math/commit/b23356da6ab60b50e3e2e0591187e224725483d1): exact lower-cutoff discrepancy keeps genuine composite witnesses by factor address.
- [Peer reciprocal prime phase observer](https://app.slack.com/archives/C0CR5PHT4LR/p1798499002780459): pair positions are recoverable from an unmarked geometric gap, while here a near-top composite address names its factor pair by a uniquely determined square difference.
- [Uniform square-sum insertion](https://github.com/eliottcassidy2000/each-problem/commit/3ffac74a467d7e25ab5c3e40ab072b37106a18a7): arithmetic local pairs exist much more easily than global prime or Hamilton incidence.

Open step: prove the reduced sieve survivor count exceeds the named Goldbach deck at every n, or give a pointwise lower bound on the clean subinterval. Nothing here proves Legendre, Goldbach, unrestricted Collatz, or Chan–Pak.
