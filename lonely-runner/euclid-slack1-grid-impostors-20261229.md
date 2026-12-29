# Slack-one active-pair grid impostors at determinants 2 through 8

Transfer 569, frozen index4280 opus July19 S396. [THM-1235 source and tested slack ladder](https://github.com/eliottcassidy2000/math/commit/8c00bfad685b5dd6b2139bf17626b5cd304863ce). The archive asked whether 4/55,5/69,… can be attained globally. Its integer slack statement alone does not imply a spectral gap: positive slack divided by a large sum can be arbitrarily small; negative slack is exactly a counterexample. Also only unbounded realized determinants along the slack-one ladder would prove accumulation, not a single additional rung. Transfer566 already shows 2/27 attained at 10→20 and 13→26, missed by the historical sample.

**New distinction:** for every D=2,...,8, q=14D−1, there are primitive thirteen-speed families with *exactly two maximizing points on the entire q-grid*, t=±1/q, both height D/q and strict local maxima with actual active pair (D,q−D), hence slack exactly1 there. An arbitrary finite bank of other denominators b not divisible by q can simultaneously be forced to have zero gap at every grid point. Nevertheless the physical global gap can be made arbitrarily close to (q−1)/(2q), far above D/q. Thus even marked q-grid slopes plus every small off-multiple sieve cannot establish the global nature of these slack-one candidates.

## Concrete residue certificates
Write R for additional residue classes, excluding the fixed pair D,q−D:
|D|q|R|guard residues|
|--:|--:|--|--|
|2|27|9,4,5,7,8,10,11,13|9|
|3|41|4,5,7,9,11,12,13,20,8|4|
|4|55|11,7,9,13,19,5,26,6,8|11,5|
|5|69|23,6,7,11,13,34,8,10,19|23,6|
|6|83|7,17,9,10,8,11,21,27,19,39,12|7|
|7|97|8,9,17,10,11,13,24,28,31,19,46|8|
|8|111|37,13,15,22,29,25,52,35,50|37,15|

All additional classes are strictly between D and q−D. For k=±1, the pair gives exact distance D/q, with opposite slopes. For every other k mod q (including zero), one of the pair or additional residues has circular residue strictly below D. The exact grid replay below checks every k. Since gcd(D,q)=1, the fixed pair is primitive. At ±1/q the other speeds have strict slack, and the pair alone has strictly rising/falling one-sided upper bounds. Thus these are strict physical local maxima, not merely stationary grid peaks.

For any prime p|q, the listed guard for p (in ascending prime order) is a nonzero multiple of q/p. For a finite B excluding multiples of q, put L_p=lcm of those b whose p-adic valuation is below v_p(q). Choose the guard speed w_p congruent to its named residue mod q and 0 mod L_p. CRT gives an unbounded arithmetic progression because gcd(L_p,q)|q/p. Every b misses at least one full prime-power slot, so one guard is divisible by b. This kills the entire b-grid. All other additional speeds can be chosen in their designated residue classes; pad to thirteen with arbitrary additional lifts of any listed strict interior residue, keeping distinct physical speeds. All q-grid values and marked local maxima survive.

Finally the two immutable speeds D,q−D have a common phase with distance (q−1)/(2q), since D is a unit modulo q and one may choose k so Dk≡(q−1)/2 mod q. For any prescribed h smaller than this distance, choose an open interval around that phase where both exceed h. Insert each adjustable guard or ordinary lift sufficiently fast in its unbounded arithmetic progression, choosing a half-phase in the current common safe open interval and shrinking it slightly. This preserves a positive open interval where every speed exceeds h. The actual global radius is bounded above by the two-speed radius (q−1)/(2q): at a positive maximum of the pair there are opposing active slopes, giving denominator q, or a common half-phase, impossible since q odd and both speeds coprime. Thus the approach to that radius is sharp. We do not claim equality for the full lifted family. This cleanly separates the physical global question from the residue witness.

## Exact replay
```python
from math import gcd,isqrt
R={2:[9,4,5,7,8,10,11,13],3:[4,5,7,9,11,12,13,20,8],
4:[11,7,9,13,19,5,26,6,8],5:[23,6,7,11,13,34,8,10,19],
6:[7,17,9,10,8,11,21,27,19,39,12],
7:[8,9,17,10,11,13,24,28,31,19,46],
8:[37,13,15,22,29,25,52,35,50]}
checks=0
for D,r in R.items():
    q=14*D-1
    assert gcd(D,q)==1 and len(r)+2<=13 and all(D<x<q-D for x in r)
    P=[p for p in range(2,q+1) if q%p==0 and all(p%d for d in range(2,isqrt(p)+1))]
    guard=[next(v for v in r if v%(q//p)==0) for p in P]
    assert len(set(guard))==len(P)
    for k in range(q):
        m=min(min(v*k%q,(-v*k)%q) for v in [D,q-D]+r)
        assert (m==D) if k in (1,q-1) else (m<D)
        checks+=1
assert checks==483
```
Independent JS replay completed all 483 q-grid and seven guard checks. These are constructive local slack-one certificates. They do not exhibit actual global heights 4/55,5/69,…, refute a global stability gap, or establish unrestricted LRC.

Connections: [finite composite sieve invisibility](https://github.com/eliottcassidy2000/each-problem/commit/b0a02c479ba2338aafa8269f81cfc17b8ea246f6) handles D=1. [S395 determinant ladder](https://github.com/eliottcassidy2000/math/commit/8f514e9b16f91ad611e45bc4e9fff8818657c74e) distinguishes an actually attained point, and [S396 slack sample](https://github.com/eliottcassidy2000/math/commit/8c00bfad685b5dd6b2139bf17626b5cd304863ce) motivates the missing strict marks. [Erdős's antipodal prime-grid construction](https://github.com/eliottcassidy2000/each-problem/commit/6a85316ae724ebbfe5ac4168713e9a2d8d4d17ab) gives a complementary exact value-only observer obstruction. This proof imposes strict local slopes and unique reflected grid peaks even at larger determinants.
