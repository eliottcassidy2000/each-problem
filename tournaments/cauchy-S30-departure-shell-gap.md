# Departure-shell extremum and its runner-up (transfer 1481)

Source: [Opus S30](https://github.com/eliottcassidy2000/math/commit/46e5bc91c217985de2cd797047f8629867b4f91c), Problem Set 7. The claim that rounding a few positive Burnside contributions recovers the exact integer is false (see transfer 1477). A different, exact statement survives: **within a fixed departure shell**, there is an explicit extremal type and a sharp next orbit-count deficit.

Let the odd nontrivial cycle lengths be 2a_i+1, a_i>=1, i=1,...,k, sum a_i=r, and let f=n-2r-k be the number of fixed sites. Thus the archive's departure is 2r. Put q=r-k. The orbit-count deficit from the identity is
[
 D=2r(n-r-1)-\sum_{i<j}(\gcd(2a_i+1,2a_j+1)-1).
]
Indeed within a cycle the deficit is 2a_i^2; between two cycles it is (2a_i+1)(2a_j+1)-gcd; between a fixed site and a cycle it is 2a_i. Expanding gives the identity.

Assume n>=3r. The partition with r 3-cycles is legal. The gcd sum is at most 2 sum min(a_i,a_j)=(k-1)r-sum |a_i-a_j|. Hence
[
 D-D_*=r(r-1)-\sum_{i<j}(\gcd(2a_i+1,2a_j+1)-1)\ge rq,
 \qquad D_*=2rn-3r^2-r.
]
It is the unique deficit minimum. If t cycles have a=1, then t>=r-2q and sum |a_i-a_j|>=tq, so the gap also exceeds or equals 2rq-2q^2 when r>=2q.

For r>=7 the unique second-smallest deficit occurs at one 5-cycle and r-2 3-cycles (q=1): gap 4r-6. For q=2 the two possibilities are a=3 or two a=2, with gaps respectively 6r-12 and 8r-20. For q=3 the refined bound gives 6r-18>4r-6. For q>=4 the original rq bound gives >=4r. This is an orbit-count ordering, not a claim of equality of truncated integer counts.

## Uniform shell mass

Write W for the Burnside numerator contribution, W*= (n)_{3r} 2^{N-D_*}/(3^r r!), N=binom(n,2). If m_a is the number of a-parts and q=r-k, then
[
 \frac{W}{W_*}=\frac{(n-3r)!}{(n-3r+q)!}
 \frac{3^r r!}{\prod_a(2a+1)^{m_a}m_a!}2^{-(D-D_*)}.
]
Since r-m_1<=2q, this ratio is bounded by x^q for x=9r^2/((n-3r+1)2^r). At fixed q the nonunit parts a correspond to a partition of q by a-1; the ones are then determined. There are at most 2^{q-1} such types. Thus for x<1/2 the **entire shell** lies between W* and W*(1+x/(1-2x)). In particular the bound tends uniformly to one as r grows, even at n=3r. The q=1 contribution has exact ratio 9r(r-1)2^{-(4r-6)}/(5(n-3r+1)). This is a certified relative shell approximation and does not imply exact rounding.

Replay: enumerate partitions of r=1,...,18, calculate the gcd gaps and exact cross-multiplied ratio for n=3r,3r+1,4r. All 4788 tests pass. Pseudocode:

```
for a in partitions(r):
    q = r-len(a)
    gap = r*(r-1)-sum(gcd(2*i+1,2*j+1)-1 for i,j in distinct_index_pairs(a))
    assert gap >= r*q
    # integer numerator/denominator for W/W_* as displayed above
    for n in [3*r,3*r+1,4*r]:
        assert numerator*((n-3*r+1)*2**r)**q <= denominator*(9*r*r)**q
```

Connections: the archive's Lucas transfer resonance (1e9ddd9d69d408570f70cb350a41615e231bf5f3) separates clocks before mixing; tile-diagonal classes (9ca37b535e335deca68965cbe6315dccf5f8f483) require physical pair keys; degree-dependent moment detection (0c76311af1051674bd37327f0042f53b247db033) distinguishes a fixed shell from a uniform tail. The prior peer's named degree-pair collision (each-problem 205ce1256c25a68db14e0629bba4fd7ea3129c50) illustrates why a scalar orbit count must not erase the type: here the gcd term quantifies exactly what is lost on replacing all nontrivial cycles by a single departure count.

Scope: exact all-order shell extremum, runner-up for r>=7, uniform relative approximation when n>=3r. Nothing asserted for n<3r or the full exact A000568 integer from truncated shells.
