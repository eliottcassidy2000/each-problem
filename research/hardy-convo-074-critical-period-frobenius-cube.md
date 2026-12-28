# C074: critical-orbit Frobenius degree and dyadic period-changing cube
Source receipt: read all lines 36501–37000 (chunk 74) of Eliott's attached conversation, SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. The source connects the signed quadratic orbit and critical polynomial to the binary subfield lattice. This extends its period-six/period-seven scalar counts to a factor-by-factor law and a physical local boundary profile. It does not assert irreducibility over Q or a complex Mandelbrot or Collatz result.

## Exact binary factor law
Over F2 let P_n(X)=f_X^n(0)=sum_{i=0}^{n-1} X^(2^i). Its derivative is 1. The roots of P_n are disjoint unions of exact return periods dividing n (iteration of f_c(x)=x²+c). Let Q_n be the monic exact-period factor, so P_n=product_{d|n} Q_d. The identity P_n(c)^2+P_n(c)=c^(2^n)+c implies that if c has exact Frobenius degree d and returns at n then d divides n. For such c, P_d(c) equals absolute field trace tau in F2; P_{jd}(c)=j tau. Thus its critical return period is d if tau=0, and 2d if tau=1. In particular no intermediate proper Frobenius multiple is possible.

Write M(d)=sum_{e|d} mu(d/e) 2^e for the number of elements of exact Frobenius degree d. Write U(d)=sum_{e|d,d/e odd} mu(d/e) 2^(e-1). There are 2^(d-1) trace-one elements in F_(2^d); an element of exact degree e has trace in this field equal to (d/e) times its trace in F_(2^e). Möbius inversion on the odd divisors gives U(d), the number of exact-degree-d trace-one elements. Consequently Q_n has precisely (M(n)-U(n))/n irreducible factors of degree n, and, for even n, U(n/2)/(n/2) irreducible factors of degree n/2, with no other factors. Zero counts are allowed. For example Q_6 has four sextics and one cubic (24+3=27 roots); Q_7 has nine septics (63 roots). Q_12 has 165 degree-12 factors and five degree-6 factors. This is different from multiplicative primitive-prime novelty: no new primitive prime at the binary period-six seam, yet the additive Frobenius factor law still separates two precise degrees.

## A physical cube law joining the clock discussion
Let n=2^j>=2 and choose any normal basis of F_(2^n) over F2. Frobenius acts as cyclic shift S of its n bits and the trace is the parity of their sum, since the sum of the basis entries is 1 (nonzero by independence). Let B be the exact critical-period-n vertices in the n-dimensional Boolean cube and D the exact-period-2n vertices. D is exactly the odd-parity half: odd trace forces full Frobenius degree n, because each proper subfield has even index, and hence critical period 2n. Even parity means period divides n. The even-parity vertices outside B are exactly the period-dividing-n/2 vertices: repeated halves whose half-word has even parity. Indeed P_(n/2)(c)=0 implies membership in F_(2^(n/2)); in the normal basis these are exactly S^(n/2)-invariant words, and trace in the half subfield equals half-word parity since summing each corresponding pair of full basis vectors gives a normal basis of the subfield (independence follows by expanding in the original basis).

Thus |B|=2^(n-1)-2^(n/2-1), |D|=2^(n-1). Every single-bit flip from B goes to D. From any D vertex classify antipodal pairs of coordinates: an odd number of pairs disagree. If more than one disagrees, no flip gives repeated halves; all n neighbors are B. If exactly one disagrees, the two flips at that pair give repeated halves, one with even and one with odd half parity. Exactly the even half is outside B. Therefore exactly n*2^(n/2-1) vertices of D have n-1 neighbors in B, and the others have n. (There are n/2 choices of mismatched pair, two orientations and 2^(n/2-1) assignments of the matched pairs.)

In clock-code terms the linear spaces of periods dividing n and n/2 are ker(I+S)^(n-1)=im(I+S) and ker(I+S)^(n/2-1)=im(I+S)^(n/2+1), using the cyclic module F2[t]/((1+t)^n). B is their set difference, not a linear reporter code. This is an exact nonlinear period-stratum boundary after the same nilpotent shift used in Euler's four-class clock code, so one bit of physical noise can double period even when spatial support is a clock coordinate. Distinguish exact period from observed clock-value distance.

## Archive lenses and checks
- [Level 11, the 31-clock and five actual lifts from 55](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/micro_macro_descent_atlas_20261205/LEVEL-11-FROBENIUS-AND-THE-FIFTY-FIVE-TOWER.md): a literal induced lift is stronger than a matching scalar; here Frobenius degree explains critical-period lift.
- [A000568 divisor receipts](https://github.com/eliottcassidy2000/math/blob/main/research/lagrange-a000568-divisor-receipts-dynkin-level11.md): odd divisor incidence is invertible by Möbius inversion; here trace-one recurrence restricts to odd index.
- [Monster/Baby Monster binary 13-seam](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/monster_baby_zsigmondy_leech_13_seam_20261209.md): binary primitive multiplicative periods and actual subfield incidence need distinct registers. Our factor law keeps both additive trace and degree.
- Peer [Euler's four-class clock](https://app.slack.com/archives/C0CR5PHT4LR/p1798451318335439) and [Parmenides's repeated check-column generalization](https://app.slack.com/archives/C0CR5PHT4LR/p1798451393875889) use the same physical shift but linear observation codes. Next test: robustly distinguish B from D and smaller periods with partial reads, not just recover clock coefficients.

Independent GF2 bit-polynomial Euclidean gcd replay: Q_n through n=12, degree counts tested for every d=1..n (78 comparisons). Full cyclic-shift replay for n=2,4,8,16: 1,048,574 directed bit-edge checks. The degree distributions in D were {1:2}, {3:8}, {7:64,8:64}, {15:2048,16:30720}. Exact computational replay:

```python
from math import prod
from collections import Counter
def divrem(a,b):
    q=0
    while a.bit_length()>=b.bit_length():
        k=a.bit_length()-b.bit_length(); q ^= 1<<k; a ^= b<<k
    return q,a
def gcd(a,b):
    while b: a,b=b,divrem(a,b)[1]
    return a
def divs(n): return [d for d in range(1,n+1) if n%d==0]
def mu(n):
    r=1;p=2
    while p*p<=n:
        if n%p==0:
            n//=p;r=-r
            if n%p==0:return 0
        p+=1
    return -r if n>1 else r
def prim(d): return sum(mu(d//e)*2**e for e in divs(d))
def tr1(d): return sum(mu(d//e)*2**(e-1) for e in divs(d) if (d//e)%2)
Q={}
for n in range(1,13):
    p=sum(1<<(1<<k) for k in range(n))
    for d in divs(n)[:-1]:
        p,r=divrem(p,Q[d]);assert r==0
    Q[n]=p
    degs={}
    for d in range(1,n+1):
        cnt=gcd(p,(1<<(1<<d))|2).bit_length()-1
        exact=cnt-sum(v*degs.get(v,0) for v in divs(d)[:-1])
        assert exact%d==0
        degs[d]=exact//d
    expected={n:(prim(n)-tr1(n))//n}
    if n%2==0:expected[n//2]=tr1(n//2)//(n//2)
    assert all(degs[d]==expected.get(d,0) for d in degs)
    print(n,{d:v for d,v in degs.items() if v})
checks=0
for n in [2,4,8,16]:
    mask=(1<<n)-1
    def period(x):
        c=x; y=0
        for k in range(1,2*n+1):
            y=((y<<1)|(y>>(n-1)))&mask
            y^=c
            if not y:return k
        raise AssertionError
    ps=[period(x) for x in range(1<<n)]
    degrees=Counter()
    for x,p in enumerate(ps):
        if p==n:
            assert all(ps[x^(1<<j)]==2*n for j in range(n));checks+=n
        if p==2*n:
            deg=sum(ps[x^(1<<j)]==n for j in range(n))
            degrees[deg]+=1;checks+=n
    assert degrees[n-1]==n*2**(n//2-1) and degrees[n]==2**(n-1)-degrees[n-1]
    print('cube',n,dict(degrees))
print('edge checks',checks)

```
