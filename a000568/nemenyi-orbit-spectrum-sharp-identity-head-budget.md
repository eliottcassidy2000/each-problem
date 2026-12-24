# Two-scale identity-only head certificate for A000568

Archive session canonical 5161, dated-orbit_spectrum_session_20261103, [counting note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/orbit_spectrum_session_20261103/counting/NOTE.md). Scope: exact leading-bit query, not full counts or Hamilton-spectrum completeness.

## Finite theorem
Let Q=n(n-1)/2, f=n! a(n)/2^Q. For n>=32 set c=ceil(log2 n), d=2n-4 and K=min(ceil(5(2n-6)/3)-5c, ceil(n(n-1)/3)-nc). Then

    1+L <= f <= 1+L+n*2^(-K),
    L=(n)_3/3 * 2^(-d).

Proof. The only moved-support-three permutations are the 3-cycles, and their exact Burnside defect is 2n-4 (one orbit on the three internal edges and one on each external triple). The permutation multiplicity is (n)_3/3. No allowable moved support 1,2,4 exists. For each m>=5 the source's inequality D>=m(2n-m-1)/3 and the total permutation count <=(n)_m<=2^(mc) bound mass m by 2^(-ceil(m(2n-m-1)/3)+mc). The real quadratic m(2n-m-1)/3-mc is concave, so its minimum on [5,n] is an endpoint; rounding upward commutes with the minimum. At most n masses remain. QED.

This is tighter than the old identity-only geometric bound; it preserves the true first correction, not the weaker worst-mass loss. In particular f-1 ~ (n)_3/3 * 2^(-2n+4) because K=(10/3)n-O(log n) for sufficiently large n and the tail/leading ratio tends to zero exponentially. Thus the normalized identity uncertainty has 2n-O(log n) bits rather than n-O(log n). The small tail is also a direct upper bound on the probability mass of symmetries not accounted for by moved triple permutations (by the union bound). No assumption about raw integer rounding.

## Exact head-budget controls
Use the archive shift e=max(0,Q-bitlength(n!)+1-B). Compare floors of the scaled identity-only lower bound 2^(Q-e)/n! and upper bound multiplied by 1+L+n*2^(-K). For comparison, old upper bound multiplier 1+r^3/(1-r), r=n/2^floor((n-1)/3). These are exact rational tests; the displayed B is the largest certified requested precision for THIS certificate, not a claim that no less conservative certificate can certify more. Monotonicity follows from discarding binary suffixes.

| n | K | old B | new B |
|---:|---:|---:|---:|
| 32 | 72 | 15 | 46 |
| 40 | 94 | 23 | 61 |
| 64 | 174 | 45 | 107 |
| 100 | 289 | 79 | 177 |
| 128 | 382 | 103 | 232 |
| 160 | 484 | 136 | 290 |
| 200 | 617 | 174 | 371 |
| 1000 | 3274 | 966 | 1966 |
| 10000 | 33254 | 9959 | 19956 |

Replay (Python exact, no floating point):
```python
from math import factorial
for n in (32,40,64,100,128,160,200,1000,10000):
    f=factorial(n); Q=n*(n-1)//2; c=(n-1).bit_length()
    d=2*n-4; K=min((5*(2*n-6)+2)//3-5*c,(n*(n-1)+2)//3-n*c)
    M=max(d,K); R=n*(n-1)*(n-2)//3*2**(M-d)+n*2**(M-K); D=2**M
    p=2**((n-1)//3)
    def budget(R,D):
        lo,hi=0,min(Q-f.bit_length()+2,3*n)
        while lo<hi:
            B=(lo+hi+1)//2
            e=max(0,Q-f.bit_length()+1-B)
            a=2**(Q-e)
            if a//f == a*(D+R)//(f*D): lo=B
            else: hi=B-1
        return lo
    print(n,K,budget(n**3,p*p*(p-n)),budget(R,D))
```

The computation avoids the enormous raw identity power: n=10000 uses about 138,415 bits rather than 49,995,000. The 19,956-bit identity-only certificate nearly doubles the original conservative budget. The correction itself remains necessary for raw rounding. Related concepts in the session: [unit-tail core kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-514-the-a000568-unit-tail-core-kernel-and-prime-tail-ladder.md), [divisor feature kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-516-burnside-core-kernel-phi-reframe.md), [Gaussian meromorphic expansion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4845-a000568-as-a-gaussian-average-gcd-covariance-cycle-index-exponential-and-the-meromorphic-normalized-series-with-poles-at-powers-of-four.md).

Next: retain the named three-cycle symmetry rather than its scalar mass when querying particular Hamilton counts.