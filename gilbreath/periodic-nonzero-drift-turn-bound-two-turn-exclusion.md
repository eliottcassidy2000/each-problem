# Periodic nonzero-drift sign wheels: turn bound and independent two-turn exclusion

Consider a nonconstant cyclic period of signs sigma_i=±1 of length ell, drift d=sum sigma_i≠0, as the increments of half-gaps. Let g_(n+1)=g_n+sigma_(n mod ell), P_(n+1)=P_n+g_n. For odd primes, multiplication of all positions by two and a common translation do not affect admissibility; the prime-wheel problem is whether for some g_0 modulo p the set of residues P_n misses at least one. Infinite prime realization is a separate problem.

Subtract a quadratic a n²+b n with a=d/(2 ell), choosing b so the residual C_n is ell-periodic. This is possible since the first differences acquire d per period. The second difference of C is sigma_i−d/ell. On a constant-sign run of M letters the residual is an actual nonconstant quadratic on the corresponding M+2 consecutive positions because the period is nonconstant. Hence each rational center occurs at most twice along this run. In particular unrestricted center count cannot be bounded just by the number R of cyclic sign turns: the period (+)^m(−)^1 already has R=2 and arbitrarily many distinct rational centers (at least ceil(m/2)). That negates the naive center-count compression, not the finite wheel criterion.

## Long run veto and turn bound for admissible periods

Fix an odd prime p<=M with

    p does not divide 2 ell d (ell²−d²).

The center quadratic on the long run has nonzero leading coefficient (sigma ell−d)/(2ell) mod p; p consecutive positions therefore give a translate of a nonzero multiple of the full set Q_p of squares including zero. On each phase of the complete period the wheel in P_n is a translate of C_i+a Q_p, obtained by completing the square in k on n=k ell+i. As p does not divide 2 ell d, the phase runs cover all values k mod p. Every nonzero multiple of Q_p has (p+1)/2 elements. The sum of two sets of that size is the whole F_p by the pigeonhole intersection inequality. Hence the union of phase wheels is all of F_p, independently of the initial gap.

It follows that indefinite local admissibility forces each prime <=M to divide the nonzero integer B=2 ell d(ell²−d²) (including p=2 automatically). Since |d|<ell and ell<=R M,

    primorial(M) <= |B| <= 2 ell^4 <= 2 R^4 M^4.

By the standard Chebyshev lower bound log primorial(M)>=c M at large M, this implies M=O(log ell) and ell=O(R log(2R)). Thus for fixed turn count there are only finitely many locally admissible mixed nonzero-drift periods to test. This weaker but elementary bound is complementary to the much stronger explicit small-wheel / longest-run primorial restrictions in the [mixed-drift prime archive](https://github.com/eliottcassidy2000/math/commit/117863e270b40f907ba531e759c33091e5faed2f) and the [through-61 wheel ledger](https://github.com/eliottcassidy2000/math/commit/3807adadd99d2b08aad5bb2b3382407a033560a3).

## Independent complete two-turn check

With R=2, the bound primorial(M)<=32 M^4 fails for every M>=19. For M=19..28 check directly. For M>=29, the primorial through29 exceeds 32*58^4, and Bertrand's postulate supplies at least one new prime >29 at every subsequent doubling of the lower endpoint, while the polynomial bound grows by16. Thus M<=18 and ell<=36.

Up to cyclic rotation and simultaneous sign negation, each mixed nonzero-drift two-turn period is (+)^u(−)^v with 1<=v<u<=18. There are 153. For each test every initial gap residue modulo p=3,5,7, using the actual recurrence for ell*p positions. This covers the whole periodic wheel because after p periods both g and P return modulo an odd p. Counting each period by its first prime for which no initial-gap residue is admissible gives:

|p|number of first vetoes|
|---:|---:|
|3|108|
|5|42|
|7|3|

Zero survivors. Reproducible exact finite check:

```python
from collections import Counter
fail=Counter()
for u in range(2,19):
  for v in range(1,u):
    signs=[1]*u+[-1]*v
    for p in (3,5,7):
      possible=False
      for g0 in range(p):
        g,x=g0,0
        seen=set()
        for i in range(len(signs)*p):
          seen.add(x)
          x=(x+g)%p
          g=(g+signs[i%len(signs)])%p
        if len(seen)<p:
          possible=True
          break
      if not possible:
        fail[p]+=1
        break
assert fail=={3:108,5:42,7:3}
```

Thus two cyclic sign turns with a nonzero drift cannot survive every local wheel indefinitely. Constant signs or zero drift are not covered. The proof neither realizes primes for an admissible signature nor excludes arbitrary (including nonperiodic) prime-run patterns; it is an exact finite obstruction for the specified periodic family.
