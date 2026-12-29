# Geometric-root primitive multiplicity filter: exact adaptive degree and bounded coefficient budget

This extends [Shannon's fixed-degree Bonferroni obstruction](https://github.com/eliottcassidy2000/each-problem/commit/e7b48ccdfcc37b85d64f65153312aca706acaba8) for the Gaussian norm eighth-wedge counts w=r2(m)/8 and v=r2*(m)/8, at odd nonsquare m>1. The integer primitive count v, not the total orbit count w, has an exponentially sparse nonzero alphabet. This permits an exact adaptive filter of degree O(log X/log log X) with coefficient absolute sum <9, followed by an explicit short-shell prime-power correction. This is not a Legendre or Hardy proof.

## Exact geometric-root filter
By unique Gaussian factorization, a primitive representation of odd m is possible iff every rational prime factor is split (1 mod4): an inert prime factor must divide both coordinates, and each split factor must be placed entirely on one of the two conjugate Gaussian prime sides. Consequently if m has r distinct split rational primes and no inert factor, v=2^(r−1); otherwise v=0. The exclusions of squares and even m ensure there are exactly eight symmetry copies per open-wedge orbit. In particular v=1 on precisely the odd nonsquare powers p^e of one split prime p with odd e.

Let K be the largest number of distinct split primes whose product is ≤X, i.e. the greatest k with the product of the first k primes 1 mod4 ≤X. For X≥5 define
    F_K(t)=t product_(j=1)^(K−1) (2^j−t)/(2^j−1).
On every odd nonsquare 1<m≤X, F_K(v_m) is the indicator of a split-prime odd power. All the possible nonzero v levels actually occur by taking squarefree products of the first r split primes. The level v=0 also occurs for X≥5 (m=3); hence any real polynomial in v alone that gives the same exact indicator on this domain has degree ≥K: it must vanish at 0 and 2,4,...,2^(K−1), yet equal one at 1. Our degree K is minimal. Since the i-th split prime is at least i+1, (K+1)!≤X, giving K=O(log X/log log X) by the elementary factorial lower bound. No asymptotic for primes is required for this upper estimate.

The absolute coefficient sum is
    ||F_K||_1=product_(j=1)^(K−1) (2^j+1)/(2^j−1)<9.
Indeed coefficients alternate, so take absolute value at −1. The first three factors multiply to 45/7; the remaining log product is bounded by sum_(j≥4)2/(2^j−1)≤4/15, and (45/7)e^(4/15)<9. Thus if the *raw* primitive moments sum_{m in I}v_m^j for j≤K can all be estimated to absolute error ≤E, the weighted indicator sum incurs <9E total absolute error. This does not assert these moments are easy to approximate: their size and correlations can be enormous and cancellations are real. The bound is for absolute errors on raw moments.

## Remove prime powers without an exponential multiplicity tail
In a square shell I=(N²,(N+1)²), split-prime powers of odd exponent e≥3 contribute at most one integer e-th power for each exponent: if b^e>N², the next power is at least b^e+e b^(e−1)>b^e+2N+1 for N≥2, because e≥3 gives spacing ≥3N^(4/3)>2N+1. Since p≥5, only odd e≤floor(log_5((N+1)²)) are needed. Therefore subtracting at most the number of these exponents gives a valid lower bound for split prime count, with no negative tail from high multiplicities:
    π_1(I) ≥ sum_{m odd nonsquare in I} F_K(v_m) − #{odd e:3≤e≤log_5((N+1)²)}.
One can instead subtract exact candidate odd powers using integer root bounds and primality testing of the base; or remove all odd perfect powers as a safe over-subtraction. The even exponent case never occurs because our norms are nonsquare. At most logarithmically many correction terms, unlike the divergent fixed-degree Bonferroni loss.

The clue for the Gauss-circle route is now sharply localized: joint primitive moments up to growing but much smaller degree K, with actual short-shell absolute error control, would give a prime count certificate. No such moment estimate is proved here, and the inert-prime lane is independent. A fixed odd truncation of geometric roots still has a negative tail on v beyond the last root, so the degree must adapt or the tail must be filtered independently.
