# Mac-mini S77: exact witness polynomial for all canonical multiplier families and dilations

[Archived S77](https://github.com/eliottcassidy2000/math/commit/b7d275b0d0d0e2da482f1ed58b247b6ad5ad9765) supplies the sample witness 1/(14d) for dilated APs and identifies a quadratic norm obstruction. We extend the construction to the whole [canonical multiplier ladder proved in S257](https://github.com/eliottcassidy2000/each-problem/commit/78f3c2d3a7bab9fc4b8ef93ee5f0100e5c350f1e), determine every maximizing time, and separate genuine primitive-root promotion from extraneous common dilation.

Let n≥5, s=n−2, p the least prime not dividing s, and S_k=({1,...,n−1}\{s})∪{ks}, where 1≤k≤p/2. The prior theorem proves M(S_k)=1/n.

**Stronger witness theorem.** The entire maximizing-time set of every allowed S_k equals the AP witnessing set
```
{a/n : 1≤a<n, gcd(a,n)=1}.
```
For integer dilation d≥1, the entire set is
```
{a/(n d) : 1≤a<n d, gcd(a,n)=1}.
```
The monic polynomial whose distinct roots are these physical unit-circle witnesses is exactly
```
Φ_n(X^d) = product_{g|d, gcd(g,n)=1} Φ_(nd/g)(X).
```
In particular the number of witnesses is d φ(n), and the smallest reduced denominator is n times the part of d supported on the primes dividing n. The fraction of witnesses primitive at denominator nd is prod_{q|d, q prime, q∤n}(1−1/q). A covering dilation (one containing an n-divisible speed) occurs for the AP exactly when gcd(d,n)>1. For the allowed multiplier family the same covering condition holds: if gcd(d,n)>1 then some unchanged speed is divisible by n/gcd(d,n), or the missing s itself and hence ks supplies it; if gcd(d,n)=1 no base speed is n-divisible by S257.

**Proof of base set.** The case k=1 is AP; pigeonhole forces all n phases equally spaced, giving exactly primitive n-grid times. For k>1 the theorem S257 implies s is even (n even) and p is odd, so 2k<p. Suppose all speeds in S_k are safe at δ=1/n, but old s is not. Write t=a/s+h, |h|<δ/s, nearest integer a to st. As before gcd(a,s)=1 (including a not 0 mod s) since otherwise an unchanged smaller speed is strictly unsafe. Use the largest representatives b,c≤n−1 with ab≡1, ac≡−1 mod s. They satisfy b,c≥p, and unchanged speeds safe in the **closed** sense now give |h|≤2/(ns p). Thus ||ks t||≤2k/(np)<δ, contradiction. Hence every maximizing time is safe for the original AP, so is primitive on the n-grid. Conversely at every primitive n-grid time the modified speed ks is nonzero modulo n by S257, and the unchanged speeds include speed1 giving equality or the corresponding unit binder pair; therefore all AP witnesses persist. This proves equality of witness sets, not just existence. In fact for n even the changed speed stays nonunit modulo n, so the actual unit binders and infinitesimal slopes agree with AP exactly. The [near-top harmonic layer](https://github.com/eliottcassidy2000/each-problem/commit/69152f722999951e2d15ce38f1346f0d25693f73) is consequently identical for all allowed multipliers at sufficiently small slack, though the first secondary levels need not agree.

Dilation is the map t→d t on the circle. This directly gives all a/(nd) with gcd(a,n)=1. Reduced denominators q=nd/g have g|d and gcd(g,n)=1; conversely every primitive q-root arises this way. This proves the factorization, count and minimal denominator. The smallest q is obtained by taking the largest divisor of d coprime to n; if d itself coprime to n the original primitive n-grid already works. Thus not every covering or noncovering dilation is a single Φ_(nd) orbit, contrary to retaining only one displayed witness.

## Examples at n=14

For both AP and GW (12→24), the complete witness polynomial is Φ14(X^d). When d=2 or7 it is respectively Φ28 or Φ98, with every witness primitive at the finer denominator. At d=3 it is Φ14Φ42 (six old and twelve new primitive witnesses). At d=30 it is Φ28Φ84Φ140Φ420, the least denominator28. There are 180 distinct witnesses for this last dilation, of which 96 are primitive at420. These are exact families, not an assertion that every tight primitive tuple is AP or GW.

## Exact controls

516 full closed-safety interval intersections across n=5,...,40, every allowed multiplier and d=1,...,12. All 43,992 maximizing times were recovered exactly, matching the predicted denominators. Reproducible:
```python
from fractions import Fraction as F
from math import gcd
def inter(A,B):
    i=j=0;C=[]
    while i<len(A) and j<len(B):
        l=max(A[i][0],B[j][0]);r=min(A[i][1],B[j][1])
        if l<=r:C.append((l,r))
        a,b=A[i][1],B[j][1];i+=a<=b;j+=b<=a
    return C
for n in range(5,41):
    s=n-2;p=next(a for a in range(2,s) if gcd(a,s)==1)
    for k in range(1,p//2+1):
        for d in range(1,13):
            S=[d*u for u in range(1,n) if u!=s]+[d*k*s]
            A=[(F(0),F(1))]
            for v in S:A=inter(A,[(F(n*j+1,n*v),F(n*j+n-1,n*v)) for j in range(v)])
            assert A==[(F(a,n*d),F(a,n*d)) for a in range(1,n*d) if gcd(a,n)==1]
```

The norm observation in the archive is valid as a local obstruction: 47 is inert in Q(sqrt(−7)) and its odd valuation excludes 1081 from the integer or rational norm image. It also occurs with odd valuation in the rational dip 1081/76440. This says nothing about general positivity of the cap. Likewise the dihedral group is a semidirect product, whose order alone does not produce a witness map on arbitrary tuples. The exact construction here resolves all allowed canonical multipliers and all common dilations, not the unrestricted tight-locus classification or general Lonely Runner.