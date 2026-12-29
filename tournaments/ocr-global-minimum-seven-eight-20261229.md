# Transfer 1083 — the archived 7–8 OCR plateau is the global minimum
Source: https://github.com/eliottcassidy2000/math/commit/4242049577c4e48376c18697396d76838d82ab85 (S16b).
Define OCR as squared correlation of uniform labeled Hamilton count with sum of squared centered scores (linear regression, NOT full conditional expectation). Let normalized H have mean1 and variance V. Its degree-two Walsh component is -2/(n(n−1)) times sum of outward wedge products, proportional to the centered score quadratic. This follows by contracting a specified wedge into a three-site block in a Hamilton order (two opposite traversal directions have the same negative sign). Thus V2=2(n−2)/(n(n−1)), and OCR=V2/V.

From the oriented-overlap identity, V=sum_{j=1}^{floor((n−1)/2)} V_{2j}, with
V_{2j}=(n−2j)!/n! sum_{r=1}^j binom(j−1,r−1) binom(n−2j,r) 2^r.
For j>=2, write u=n−2j≥1. Since (n−j)_j≥u^j≥u^r, the term is at most 2·3^(j−1)/(n)_j, where (n)_j is falling factorial. Also (n)_j≥n(n/2)^(j−1). Hence sum_{j>=2} V_{2j} ≤(2/n)*6/(n−6) for n>6. For n>=100 the relative tail divided by V2 is ≤6(n−1)/[(n−6)(n−2)] < 11/120. Thus OCR>120/131 there. The exact bank below checks every n from 3 to99, where equality occurs only at 7 and 8. This proves the global minimum; OCR(3)=OCR(4)=1. n=1,2 have zero variance and OCR undefined.

Runnable exact replay:
```python
from math import comb,factorial
for n in range(3,100):
    D=sum(factorial(n-2*j)*sum(comb(j-1,r-1)*comb(n-2*j,r)*2**r
              for r in range(1,min(j,n-2*j)+1))
          for j in range(1,(n-1)//2+1))
    N=2*(n-2)*factorial(n-2)
    assert 131*N>=120*D
    assert (131*N==120*D)==(n in (7,8))
```
For n>=100 the bound decreases, so the cutoff is rigorous. This global statistic is about typical boards, not an extremal Hamilton conjecture.
