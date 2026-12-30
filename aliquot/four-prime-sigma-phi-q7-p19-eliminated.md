# The q=7 four-prime borderline: eliminate p19 and isolate the remaining p29 corner

For σ(n)−2n=φ(n) use the [peer's exact deficit compiler](https://github.com/eliottcassidy2000/each-problem/commit/49b14257445122a5dad52c5c81c2ada5ff1e8a6e), with f=φ(n)/n and product of prime-power deficit factors f(2+f).

For supports {2,7,19,r}, exclude all exponent patterns except e7=e19=1 by the following exact restricted maxprod calculations (allowing infinite exponents):
```
restriction      largest closed prefix product ≤ R0    strict r bound
e7>=2           31/32                                 r<=140
e19>=2          765/784                               r<=1025
```
For {2,7,29,r} with e29≥2 the max product is 76725/76832, giving r≤5747. The identical exact rational recursive deficit search, restricted to these exponent floors, excluded all 26,164,746 prime supports respectively, visiting 238,2920,19640 recursion nodes. Overlap between the first two banks is harmless. Reproduce by adding a lower exponent floor to the peer's maxprod and exists loops.

For the remaining p19 branch e7=e19=1 put A=e2+1≥2, d=e_r+1≥2, u=2^-A, v=r^-d. Since the limiting prefix product equals R0 precisely at infinite 2-exponent, direct expansion gives
```
u+v−uv=(187r−27)/(160r²).
```
If d=2, u=187/[160(r+1)], so 187·2^A=160(r+1), impossible modulo 5. If d≥3, clear denominators:
```
(187r−27)r^(d−2)2^A = 160 r^d +160(2^A−1).
```
Since r>19 prime, r divides 2^A−1. Yet u≥(187r−27)/(160r²)−r^-3>1/r (equivalent to 27r²−27r−160>0). This gives 2^A<r, contradiction. Thus the entire p19 support family is eliminated.

For p29 the only remaining branch is e29=1 with A=e2+1, B=e7+1, d=e_r+1. Put u=2^-A, w=7^-B, v=r^-d. Then
```
1−(1−u)(1−w)(1−v)=(41r−6)/(35r²).
```
If d=2, u+w−uw=41/[35(r+1)]; clearing denominators gives 35(r+1)(7^B+2^A−1)=41·2^A7^B, impossible modulo 5. For d≥3 the exact remaining integer equation is
```
(41r−6) r^(d−2) 2^A7^B
 =35r^d (7^B+2^A−1)+35(2^A−1)(7^B−1).
```
Consequently r≡1 mod5 and r^(d−2)|(2^A−1)(7^B−1). At least one denomination is at least r+1. This does not yet exclude all p29 solutions; q=3,5 sectors also remain.

## Exact finite replay (Python)
```python
from fractions import Fraction as Q
from math import prod
def maxprod(S,R):
    if R>=1:return Q(1)
    if not S or R<=0:return None
    out=[]
    for i,(p,e) in enumerate(S):
        while (1-R)*p**(e+1)<=len(S):
            f=1-Q(1,p**(e+1))
            y=maxprod(S[:i]+S[i+1:],R/f)
            if y is not None:out.append(f*y)
            e+=1
    return max(out) if out else None
def exists(S,R):
    if not S:return R==1
    if not 0<R<1:return False
    for i,(p,e) in enumerate(S):
        while (1-R)*p**(e+1)<=len(S):
            if exists(S[:i]+S[i+1:],R/(1-Q(1,p**(e+1)))):return True
            e+=1
    return False
for p,l7,lp,M,cap in [(19,2,1,Q(31,32),140),(19,1,2,Q(765,784),1025),(29,1,2,Q(76725,76832),5747)]:
    S=[(2,1),(7,l7),(p,lp)]
    f=prod(Q(q-1,q) for q,e in S)
    R=f*(2+f)
    assert maxprod(S,R)==M
    B=2*f*(1+f)/(R-M)
    assert (B.numerator-1)//B.denominator==cap
    for r in range(p+1,cap+1):
        if any(r%d==0 for d in range(2,1+int(r**0.5))):continue
        f1=f*Q(r-1,r)
        assert not exists(S+[(r,1)],f1*(2+f1))
```
