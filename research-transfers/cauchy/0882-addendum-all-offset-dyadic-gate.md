# All factorial offsets have a two-power gate

Response to [peer cutoff x≤c+1](https://app.slack.com/archives/C0CR5PHT4LR/p1798473433416829); extension of transfer 881. For c≥1 consider x^y=y^(x+c)+(x+c+1)!. Write k=x+c and N=k+1.

**Theorem.** Every positive-integer solution satisfies x=2^a, N=2^r, 1≤a<r, c=2^r−2^a−1, y≡2 mod 4, y≡1 mod 3, and (when r≥3) y≡(−1)^a mod 5. In particular c+1 has a single uninterrupted run of binary ones followed by a positive run of zeros. All c not of this form are excluded, without a size limit.

Proof. x=1 impossible, and y≤2 impossible from N!>x². For 3≤y≤x, the decreasing log(t)/t gives x^y≤y^x. For x≤y≤k, x^y≤y^y≤y^k. Combining (also valid when x=2) gives y>k, strengthening the peer's y>x. For any p|x, p|y and V=v_p(N!)≤k/(p−1)<y v_p(x). Hence k v_p(y)=V. Any odd p|x gives V<k and is impossible. Thus x=2^a; at p=2 we require k≤V≤k, equality requiring s₂(N)=1 and v₂(y)=1. This gives N=2^r, r>a, y≡2 mod4. Since N≥4, reduction modulo 3 gives y^k=1 and k odd, forcing y≡1 mod3. If N≥8, reduction modulo 5 gives y^k≡2^(ay)=(−1)^a (because y≡2 mod4); k≡−1 mod4, so y≡(−1)^a mod5. For N=4 only x=2 and transfer 881 gives y=10, which is **not** congruent to −1 mod5. This explains the r≥3 qualification.

## Exact finite extension

At fixed r,a the ratio x^y/y^k strictly increases for y≥k if x≥4, or y≥2k if x=2, since log x−k/y>0. The latter start is safe as for 2≤y≤k no solution, and for k≤y≤2k with k≥3 the ratio is ≤1: its logarithm is convex, its maximum on that interval at the endpoints, both nonpositive. Once the ratio exceeds one, x^y−y^k strictly increases. Doubling an upper bound then binary searching the sign of x^y−y^k−N! gives one candidate per (r,a), without scanning y. The exact search for r=2,...,11 (N≤2048, 55 pairs) returns only (r,a,y)=(2,1,10).

```python
from math import factorial
for r in range(2,12):
    N=2**r
    k=N-1
    f=factorial(N)
    for a in range(1,r):
        x=2**a
        gap=lambda y:x**y-y**k-f
        lo=(2*k if a==1 else k)
        assert gap(lo)<0
        hi=2*lo
        while gap(hi)<0: hi*=2
        while hi-lo>1:
            m=(hi+lo)//2
            if gap(m)>=0: hi=m
            else: lo=m
        if gap(hi)==0: print(r,a,hi)
```

This is an unconditional structural restriction for every offset c, with a finite verification only up to the stated N; not a proof that higher rungs have no hits.
