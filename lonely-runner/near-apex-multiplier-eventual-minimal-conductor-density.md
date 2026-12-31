# Near-apex tight replacements: eventual exact least conductor and asymptotic density

The [verified near-apex doubling criterion](https://github.com/eliottcassidy2000/each-problem/commit/cb02cfd2f7ec67846fe3aa8eadbd3b7b017327aa) and [Euclid's multiplier extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798705555193779) reduce tightness of [1,n−1] with d=n−r>n/2 replaced by qd, for fixed integer q>=2, to d>qr and gcd(d,j)>1 for every r<=j<qr. Euclid obtained log d_min,q(r)~(q−1)r. Here the hitting problem has an eventual exact solution, plus exponentially accurate natural density, with no additional hypothesis beyond the classical prime number theorem.

## Theorem
Fix q>=2. For all sufficiently large integer r, define
    M_q(r) = product_(p prime, r<=p<qr) p
              * product_(p prime, p<=sqrt(qr−1)) p.
Then d_min,q(r)=M_q(r) exactly, uniquely. The natural density of all successful d is
    M_q(r)^(-1) [1+O_q(exp(−c_q sqrt(r)))]
for some c_q>0. Thus the exact second tariff is theta(sqrt(qr−1)), not merely an O(sqrt(r)) correction. Almost every successful d, in this relative natural-density sense as r->infinity, is divisible by the full least conductor. The conclusion is eventual (no explicit first threshold supplied), for fixed q; it is not a classification of unrelated tight speed sets.

## Proof
For large r the two prime banks in M are disjoint. Any prime j in [r,qr) is forced into d, as is every p with r<=p²<qr. All composite j in the interval have a prime factor <=sqrt(qr−1), so M succeeds; also M>qr for large r by PNT.

Let S be the set of omitted primes p<sqrt(r), and suppose S is nonempty. Let s=min S. All other missing baseline primes are already excluded by the mandatory singleton and square conditions. For every prime ell in
    max(r/s,sqrt(qr)) < ell < min(r,qr/s)
(the open endpoints safely avoid any equality issues), the integer s ell lies in [r,qr), and ell lies OUTSIDE both baseline prime banks. Since s is omitted, every such ell must divide d. Write Q_s for this new forced prime bank. We prove uniformly in the omitted set S that
    log product_(ell in Q_s) ell − log product_(p in S)p >= c sqrt(r)
with, for instance, some absolute c>0 for sufficiently large r at any fixed q.

Put R=sqrt(r), a=s/R, and use theta(x)=x+o(x). If s<=R/sqrt(q), then the lower endpoint is x=r/s>=sqrt(q)R. Since s>=2, x<=r/2; the upper endpoint is min(r,qx)>=2x. Uniform PNT at x>=sqrt(q)R gives theta of the forced bank >=(1−o(1))x >=(sqrt(q)−o(1))R, whereas the entire possible omitted bank costs <=theta(R)=(1+o(1))R. Their gap is a positive multiple of R.

If R/sqrt(q)<s<R, endpoints are sqrt(q)R and qR/a; for sufficiently large r the upper is below r. Now a lies in a fixed compact interval [1/sqrt(q),1], so uniformly
    forced cost = (q/a−sqrt(q)+o(1))R,
    omitted cost <=theta(R)−theta(s−1) = (1−a+o(1))R.
The difference in coefficients is q/a+a−1−sqrt(q), decreasing on that interval, hence at least q−sqrt(q)>0. Open endpoint exclusions cost O(log r), negligible. This proves the strict excess uniformly over every nonempty missing bank. Any successful d omitting one or more baseline primes must therefore have squarefree kernel strictly larger than M; additional powers can only increase d. This proves exact eventual minimum.

## Density
All conditions are divisibility tests involving finitely many primes <=qr, so CRT gives independent Bernoulli divisibility indicators with probabilities 1/p under natural density. All multiples of M succeed except finitely many below the bound d>qr. Conditional on choosing precisely the omitted baseline bank S (mandatory square and singleton primes all remain), the probability of the forced extra primes Q_s is the product of their reciprocals. Divide the density of these successful d by the baseline 1/M: it is at most
    product_(p in S)(p−1) / product_(ell in Q_s)ell <= exp(−cR).
There are at most 2^pi(R)=exp(o(R)) omitted banks, by PNT. Summing their relative contributions proves the claimed exponentially small error. This does not assume independence of composite hitting events, only the exact CRT prime-coordinate independence.

## Three archive bridges
[Seven-prime Gilbreath tent hitting set](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/ramanujan_gilbreath_large_sharp_tents_seven_prime_hitting_set.md) treats a finite weighted prime cover; this argument gives an eventual exact minimizer in an expanding interval. [THM-4042 prime-sector AP clock](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-4042-prime-sector-ap-cover-exact-clock-and-holonomic-law.md) separates an exact minimal phase from an overlarge universal LCM. [Torus square interval wedge](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/torus-square-interval-wedge.md) finds exactly one large prime divisor per row in its smaller square interval. Here the compulsory *second factor* s ell supplies a much wider prime bank, so its tariff is available from ordinary PNT and needs no Legendre conjecture. The prime bank, not a shared numeral, is the mechanism.
