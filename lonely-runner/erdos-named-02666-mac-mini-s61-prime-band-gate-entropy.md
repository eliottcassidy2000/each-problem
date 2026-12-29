# S61: exact prime-band gate density and rare transversal sector

Source: [mac-mini S61 band reduction](https://github.com/eliottcassidy2000/math/commit/64552398b7354d59f74ae6b3ff65ab34b529a5da). The claimed budget cannot impose a near-dense core; the missing constraint is a physical one. Here is the exact size of the modular relaxation, rather than another finite search.

## Exact prime-only relaxation

Let n>=3, m=n-1, h=n/(n²-n+1). Let P be the primes p<2/h. At p<n, all unit grid times imply that a tuple with M<=h must contain a multiple of p (if not, time 1/p has distance >=1/p>=1/(n-1)>h). For n<=p<2/h, h p lies in [1,2). To keep every a/p below or at h, the tuple must contain a multiple of p OR cover all (p-1)/2 nonzero signed residue pairs. Indeed without zero, a unit a is killed iff some residue is ±a^{-1}; if a pair is missing, the distance is at least 2/p>h. Conversely either local condition kills every marked time of that prime grid. This is an exact necessary-and-sufficient gate for these prime grids only.

Write Z_p=p^m-(p-1)^m, k=(p-1)/2 for an odd band prime, and T_p=2^m k! S(m,k), where S is the Stirling number of the second kind (surjection count). Then the exact gate density among independently uniform residues modulo the squarefree product of P is

    G_n = product_{p<n} Z_p/p^m times product_{n<=p<2/h} (Z_p+T_p)/p^m.

The two branches are disjoint; T_p counts one label per signed pair and a free orientation for each occurrence. CRT gives independence across primes. This is also the natural density of labeled positive m-tuples as the box tends to infinity with n fixed; the probability of repeated coordinates tends to zero.

## Exponential suppression of the transversal branch

Uniformly over band primes, conditional on no zero, the residue-pair labels are i.i.d. uniform on k boxes. For independent Poisson variables with mean m/k, conditioning on total m gives exactly that occupancy law. Consequently

    P(all pairs hit | no zero) <= (1-exp(-m/k))^k / P(Poisson(m)=m).

Here k>=(n-1)/2, m/k<=2, and by Stirling P(Poisson(m)=m) is order m^(-1/2). Hence the right hand side is O(sqrt(n)(1-exp(-2))^((n-1)/2)), exponentially small uniformly in p. The zero branch has probability bounded below by a positive constant (p<2n, and m=n-1). By CRT and a union bound, conditional on meeting the whole gate, the probability that even one band prime uses the no-zero transversal branch is O(exp(-c n)) for an absolute c>0.

Thus the modular relaxation differs by a relative O(exp(-c n)) from the much simpler zero-only density

    Z_n = product_{p<2/h} [1-(1-1/p)^m].

This is a statement about the measure of the modular relaxation, not of actual low-M tuples: in particular one cannot discard the exponentially rare branch in a universal proof.

## Leading entropy constant

The prime number theorem, applied on each compact subinterval of (0,2], gives

    -log G_n ~ K n/log n,
    K = integral_0^2 -log(1-exp(-1/x)) dx = approx 0.8840175522.

For justification, uniformly for p/n in [epsilon,2], (1-1/p)^m tends to exp(-1/(p/n)), and the logarithm is bounded. PNT Riemann sums give the limit there. The omitted p<epsilon n contribute at most O(pi(epsilon n)), since m/p is bounded below and the log is bounded above by an absolute constant; after normalization their limsup is O(epsilon). The upper endpoint 2/h=2n-2+2/n differs from 2n by O(1), irrelevant. At x=0 the integrand extends continuously by zero. This establishes the asymptotic with a standard PNT input. Primitive tuples have the same leading density and the same branch suppression, since the unconditional probability of a common prime divisor is <=sum_{p}p^(-m)=O(2^(-m)), negligible compared to G_n=exp(-O(n/log n)) in the limit of boxes first.

At n=14, the conditional transversal probabilities at p=17,19,23 are respectively 0.104081048, 0.047926361, 0.003580438. Exact counts (Z_p,T_p):

* 17: (5400978405535441, 627444579041280)
* 19: (21230018596585891, 1068696254545920)
* 23: (221226304053384631, 794933172633600)

Conditional probability all three have a zero is approximately 0.8499267729. The small-prime branch is already compulsory. The CRT relaxation therefore overwhelmingly permits enormous common-multiple completions, rather than compelling small-speed structure.

Approximate numerical evaluation of -log G_n log(n)/n:

* n=14: 0.553302482
* n=32: 0.740038719
* n=64: 0.700809909
* n=128: 0.783507233
* n=256: 0.832669618
* n=512: 0.832398456

## Replay and connections

157,570 exact local residue tuples enumerated for n=3..7 and small relevant primes, confirming Z_p+T_p and Z_p counts. The larger values use the exact occupancy recurrence evaluated numerically. The proof uses only CRT, the elementary prime-grid criterion, Poissonization, Stirling and PNT.

* [S61 band patch](https://github.com/eliottcassidy2000/math/commit/64552398b7354d59f74ae6b3ff65ab34b529a5da) distinguishes a zero from a signed transversal.
* [S51 primitive unit chart](https://github.com/eliottcassidy2000/math/commit/d6834d6eb68899db908a420772826866aca54424) retains which residues cover the grid; the current formula counts all such local charts exactly.
* [S53 finite-grid alias](https://github.com/eliottcassidy2000/math/commit/4cdd32b4631eee1be728b1f1839fe33fb781b403) explains why the high-product zero sector remains physically unconstrained.
* [Hardy's sublinear prime-log code](https://github.com/eliottcassidy2000/each-problem/commit/326053a46286a406b2a95fafd6f6afb40c52cc91) has a different N/log N compression constant: here prime occupancy is a finite modular gate, and the central prime range contributes an integral rather than a discrete reciprocal-bucket series.

No covering-min equality, no bound on arbitrary composite grid gates, no general LRC14 or LRC proof. The measure theorem is not a pointwise argument.
