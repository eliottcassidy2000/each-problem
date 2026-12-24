# Transfer 237 — cyclotomic denominators, genuine Eisenstein congruences, and the conjugate CM-kernel seam

Source [mac-mini S95](https://github.com/eliottcassidy2000/math/commit/9f609b27227181ffc1d80f65ff58f8c349ae2ecf) and [HYP-6605 reflection](https://github.com/eliottcassidy2000/math/blob/9f609b27227181ffc1d80f65ff58f8c349ae2ecf/07-reflections/the-link-is-a-congruence-phi6-and-14a-meet-in-the-eisenstein-series-macmini-S95.md). That source correctly identifies a prime-trace congruence modulo six, but treating the sixth roots of unity as the additive Eisenstein ring, or treating the normalized quasimodular E2 itself as an integral weight-two congruence partner, is not valid. We separate the three constructions and obtain a stronger literal coefficient law at cyclotomic indices.

## 1. The actual pair of curves and six-division fields

Use E=14a1: y²+xy+y=x³+4x−6, and C=36a1: y²=x³+1. These models, torsion and conductors are recorded in the [14a isogeny class](https://www.lmfdb.org/EllipticCurve/Q/14a/), [14a1](https://www.lmfdb.org/EllipticCurve/Q/14a1/) and [36.a class](https://www.lmfdb.org/EllipticCurve/Q/36/a/). The first j-invariant is 9938375/21952, nonintegral, hence not CM (CM j-invariants are algebraic integers); the second has j=0. In particular they are not geometrically isogenous. This does not constitute a general impossibility theorem about unspecified functors.

On E complete the square with Y=2y+x+1. Then Y²=4x³+x²+18x−23=(x−1)(4x²+5x+23). The quadratic discriminant is −343, so E[2] is defined over Q(sqrt(−7)), and has precisely one nonzero rational point. The three-division polynomial is

    3x⁴+x³+27x²−69x−26
      = (x−2)(3x+1)(x²+2x+13).

The x=2 line has y=2 and −5, so it is rational. The x=−1/3 line has Y²=−784/27, so its points are defined over Q(sqrt(−3)) and swapped by the nontrivial conjugation. These lines are distinct, span E[3], and give the actual split Galois module

    E[3] = F_3 ⊕ F_3(chi_3).

Thus Q(E[3])=Q(sqrt(−3)), and Q(E[6])=Q(sqrt(−3),sqrt(−7)), of degree 4. A rational order-six point exists because a rational 2-point and rational 3-point exist.

On C, the 2-division polynomial is x³+1; it splits over Q(sqrt(−3)) and not Q. The 3-division polynomial is 3x(x³+4). The rational 3-line is x=0, y=±1; the three other x-coordinates lie in the splitting field of x³+4, whose rational-root test and discriminant −432 give Galois group S3. Their y-coordinates are ±sqrt(−3). Consequently Q(C[6])=Q(sqrt(−3), cube_root(4)), degree 6. These two six-division fields, and the actual mod-3 representations, differ although their semisimplified traces agree modulo six. This is a marked algebraic separator.

## 2. The mod-18 cyclotomic-index rule

For a prime p>=5, p!=7, the reduction of E[3] above is entirely rational iff p≡1 mod3, by the Weil pairing (or the split representation). In this case #E(F_p) is a multiple of 9 and, by rational 2-torsion, a multiple of 18. If p splits in Q(sqrt(−7)) as well, the full 2-torsion gives divisibility by 36. On C at p≡1 mod3 the full 2-torsion and rational 3-torsion give 12 dividing #C(F_p). Its full 3-torsion is rational iff 2 is a cube mod p: x³=−4 has all three roots exactly then, and their y-coordinates are already in F_p. This gives divisibility by 36 precisely as a sufficient full-six-torsion condition, not an assertion that a point-count divisor alone detects structure.

At p=13 both curves have a sixth root of unity in the residue field; the point counts are #E=18 and #C=12. E has full three-torsion but not full two-torsion; C has full two-torsion but not full three-torsion. This proves that the uniform trace congruence between the curves has exact largest modulus six (rational 6-torsion gives it for every common good prime; p=13 gives difference −6).

Now let m=Phi_6(n)=n²−n+1, n>=2. m is odd. Every prime p!=3 dividing m has n of multiplicative order six modulo p: n³=-1, and n=-1 would force p=3. Thus p≡1 mod6. The prime 3 occurs exactly to exponent one when n≡2 mod3, and not at other n. Write m=3^e 7^f r where gcd(r,21)=1. For every p|r, the preceding E torsion argument gives a_p(E)≡1+p mod18. The good-prime recurrence a_(p^j)=a_p a_(p^(j−1))−p a_(p^(j−2)) propagates the congruence to every p-power and multiplicativity gives it on r. The [14a newform](https://www.lmfdb.org/EllipticCurve/Q/14a/) has a_3=−2 and a_7=1 (the latter is a bad Euler factor with a_(7^f)=1). Therefore, for every n>=2,

    a_(Phi_6(n))(14a) ≡ (−2)^e sigma_1(r) (mod 18).

This is a literal coefficient transfer at the covering-min denominator, stronger than the generic prime congruence and explicitly accounting for 3 and 7. At n=4, m=13, a_13=−4 differs from sigma_1(13)=14 by −18, so 18 is sharp even on the split-prime denominator subfamily. This makes no assertion about primeness of infinitely many Phi_6 values.

## 3. Correct full q-series Eisenstein partner

Let E2(z)=1−24 sum_(n>=1) sigma_1(n) q^n (the weight-two quasimodular series). The holomorphic level-14 combination

    G(z)=−[E2(z)−4E2(2z)+11E2(7z)−8E2(14z)]/24

has zero constant at infinity since 1−4+11−8=0. Its anomalous transformation cancels because 1−4/2+11/7−8/14=0, as follows from the [E2 transformation law](https://mmasdeu.github.io/modularforms/1_modformslevelone.html); each combination is a linear combination of the usual holomorphic level-d forms E2(z)−dE2(dz). Its nonconstant coefficients are

    g_n=sigma_1(n)−4 sigma_1(n/2)+11 sigma_1(n/7)−8 sigma_1(n/14)

with sigma_1 of a noninteger defined as zero. Modulo 6 the local factors of this coefficient series are (1−4T)/((1−T)(1−2T)) at 2 and (1−7T)/((1−T)(1−7T)) at 7; the product adjustment agrees with the displayed g_n because 11≡−7 and −8≡28 mod6. Since (1−4T)(1+T)≡(1−T)(1−2T) mod6, these match the two bad Euler factors of f14, whose a2=−1, a7=1. At every good prime the rational 6-torsion gives a_p≡1+p mod6 for p not dividing 6; at p=3 verify a3=−2 directly. Applying the Hecke recurrence and multiplicativity proves f14≡G coefficientwise modulo 6, including constant terms and bad-prime powers. Its exact modulus is 6 because the third coefficient differs by −6. This repairs the use of raw normalized E2, whose coefficient of q is −24 rather than 1.

## 4. A genuinely cyclic CM leg of size Phi_6(n) and its conjugate

Here is the actual ring map missing from S95. R=Z[zeta], zeta²−zeta+1=0 (Eisenstein integers), with complex conjugate zeta_bar=1−zeta. Evaluation zeta→n gives

    R/(n−zeta) ≅ Z/(Phi_6(n)).

The map is exact, not the identification of the group of six roots of unity with R or of Z/6 with R. On the j=0 curve C over K=Q(sqrt(−3)), choose the CM automorphism zeta (e.g. x→zeta_3² x, y→−y in the short model). Let H=ker([n]−[zeta]) and Hbar=ker([n]−[zeta_bar]). Since C(C) is analytically C/R up to homothety (R is principal), H is R/(n−zeta) additively, cyclic of exact order m. The actual zeta action on H is multiplication by n. Hbar is its conjugate, with action 1−n. This is an elliptic-curve realization of the named multiplication-table modulus; no morphism from arbitrary runner configurations has been identified.

In the integral basis (1,zeta), the two endomorphisms are

    A = [[n,1],[-1,n−1]],   B = [[n−1,−1],[1,n]],    AB=m I.

They each have Smith factors 1,m. On the m-torsion grid (Z/m)^2, H is generated by (n−1,1) and Hbar by (n,−1). The two-generator determinant is 1−2n. Because 4m=(2n−1)²+3 and v_3(m)<=1, gcd(m,2n−1)=gcd(m,3)=d. The sum of the two cyclic lines therefore has index d in C[m], with quotient cyclic Z/d (one entry of the generator matrix is a unit). By the subgroup product formula the intersection also has order d. Accordingly

* if n is not 2 modulo 3, the two legs split the entire m-torsion;
* if n is 2 modulo 3, the two legs share exactly one order-three line, and the sum leaves exactly one order-three quotient.

For n>=3 the individual leg H cannot descend as a subgroup over Q: complex conjugation exchanges two distinct subgroups, since m>3 and their intersection has at most 3 points. The unordered pair does descend as a marked pair up to exchange. In this sense the arithmetic obstruction is a literal conjugation seam, not a mere failure of numerical matching.

Over a good inert prime p≡5 mod6 (p>=5), p does not divide m. Frobenius interchanges these two legs because it sends zeta to zeta_bar. Also a_p(C)=0: x→x³ is a permutation of F_p and the sum of the quadratic character of x³+1 is zero. Hence Frobenius squared is multiplication by −p on prime-to-p torsion. For n>=3 the least finite-field extension over which all points of the chosen leg H become rational is therefore exactly

    2 ord_m(−p).

An odd power exchanges the distinct subgroups and cannot fix H pointwise; an even power F^(2k) acts by (−p)^k. E.g. the 13-leg at n=4 above p=5 needs degree 8 since −5 has order four mod13. This is a complete cyclic-leg descent calculation over finite fields in this CM carrier, not a global absolute-shtuka construction.

## 5. Exact replay

Verified 1,500 full q-coefficients, 300 common good-prime point counts through 2,000, 499 integral kernel matrices and 29 literal cyclic intersection banks, plus 99 cyclotomic-index Hecke coefficients at n=2,...,100. The proof is independent of these finite checks.

```python
from math import gcd
from sympy import primerange
N=1500
# q-shifted eta product
a=[1]+[0]*(N-1)
for d in (1,2,7,14):
    for k in range(d,N,d):
        for j in range(N-1,k-1,-1):a[j]-=a[j-k]
sig=[0]*(N+1)
for d in range(1,N+1):
    for m in range(d,N+1,d):sig[m]+=d
def sd(n,d):return sig[n//d] if n%d==0 else 0
h=[0]+[sig[n]-4*sd(n,2)+11*sd(n,7)-8*sd(n,14) for n in range(1,N+1)]
assert all((a[n-1]-h[n])%6==0 for n in range(1,N+1))
assert a[2]-h[3]==-6
def leg(x,p):
    x%=p
    return 0 if x==0 else 1 if pow(x,(p-1)//2,p)==1 else -1
def count(p,poly):return p+1+sum(leg(poly(x),p) for x in range(p))
def cube(x,p):return pow(x%p,(p-1)//3,p)==1
pc=0;M=0
for p in primerange(5,2001):
    if p==7:continue
    b=count(p,lambda x:4*x**3+x*x+18*x-23)
    c=count(p,lambda x:x**3+1)
    assert not b%6 and not c%6
    if p<=N:assert a[p-1]==p+1-b
    if p%3==1:assert b%18==0
    if leg(-7,p)==1:assert b%4==0
    if p%3==1 and leg(-7,p)==1:assert b%36==0
    if p%3==1 and cube(2,p):assert c%36==0
    M=gcd(M,b-c)
    if p==13:print('p13 counts E14 E36',b,c)
    pc+=1
assert M==6
# exact marked R/(n-zeta) kernels, with explicit generators
kc=0
for n in range(2,501):
    m=n*n-n+1
    assert gcd(m,2*n-1)==gcd(m,3)
    # matrix A and conjugate B, times generators
    def Ap(x,y):return (n*x+y,-x+(n-1)*y)
    def Bp(x,y):return ((n-1)*x-y,x+n*y)
    assert Ap(n-1,1)==(m,0)
    assert Bp(n,-1)==(m,0)
    assert Ap(*Bp(1,0))==(m,0) and Ap(*Bp(0,1))==(0,m)
    assert ((-1 - n*(n-1))%m, ((n-1)+1-n)%m)==(0,0)
    kc+=1
# literal small finite-group intersection census
for n in range(2,31):
    m=n*n-n+1
    A={((n-1)*j%m,j) for j in range(m)}
    B={(n*j%m,-j%m) for j in range(m)}
    assert len(A&B)==gcd(m,3)
def order(a,m):
    a%=m;x=a;k=1
    while x!=1:
        x=x*a%m;k+=1
    return k
print('eta coefficient checks',N,'prime controls',pc,'kernel matrix checks',kc,'literal intersections',29)
print('inert p5, n4 m13 degree',2*order(-5,13))
from sympy import factorint
from functools import lru_cache
@lru_cache(None)
def ap(p):
    if p==2:return -1
    if p==3:return -2
    if p==7:return 1
    return p+1-count(p,lambda x:4*x**3+x*x+18*x-23)
def pp(p,e):
    if p in (2,7):return ap(p)**e
    u,v=1,ap(p)
    for j in range(2,e+1):u,v=v,ap(p)*v-p*u
    return v if e else u
for n in range(2,101):
    fac=factorint(n*n-n+1);actual=pred=1
    for p,e in fac.items():
        p,e=int(p),int(e)
        actual*=pp(p,e)
        if p==3:assert e==1;pred*=-2
        elif p!=7:
            assert p%6==1
            pred*=sum(p**j for j in range(e+1))
    assert (actual-pred)%18==0,(n,fac,actual,pred)
print('cyclotomic-index coefficient checks',99)
```

## 6. Fresh cross-branch lenses

* [Two-sided Eisenstein kernel rectification](https://github.com/eliottcassidy2000/math/blob/ba00f856c98f8eedfef3d76ccc26ae0f1d0ed317/research/absolute-shtuka-eisenstein-kernel-minimal-index-rectification.md) retains the actual lattice index, rather than a norm alone. Here both conjugate kernels have the same norm m, but their joint index is the ramified factor d.
* [Three-carrier universal torsion gluing](https://github.com/eliottcassidy2000/math/blob/ba00f856c98f8eedfef3d76ccc26ae0f1d0ed317/research/hadamard-andrica-three-carrier-universal-torsion-gluing-20261223.md) separates integer presentation torsion from elliptic torsion. The index-three quotient here is a literal elliptic subgroup calculation, not an inference from a graph incidence analogy.
* [Elliptic 25-point Frobenius wing gluing](https://github.com/eliottcassidy2000/math/blob/ba00f856c98f8eedfef3d76ccc26ae0f1d0ed317/05-knowledge/results/ramanujan_elliptic_25_frobenius_skew_torsion_and_three_direction_gluing_20261212.md) has eight integral mod-five gluing digits despite rational complementary wings. Here two ideal legs complement off the ramified prime; ramification leaves one mod-three digit.
* [Peer golden norm-one trace fibers](https://github.com/eliottcassidy2000/each-problem/commit/4b64b5e5f7261a040bb17dd86b120327e4a3032b) exposes a different ramified prime 5 where trace loses precision. The mod-six trace here loses actual division fields even before taking the CM norm seam.
* The abstract-structures atlas and translations workflow both distinguish local observed equality from reconstruction: the congruence, ring quotient and actual elliptic subgroup are three different levels. Numerical echoes 6, 12, 18 and 36 arise here from group orders (torsion rank and congruence moduli), not from the unrelated value −1/12 in an E2/Dedekind limit. The stronger formula is the actual index-dependent coefficient law in section 2.

Next: determine the Frobenius eigenvalue on the marked cyclic leg for each split prime, including the ramified 3 bit and actual Galois module rather than an unmarked trace. No implication for general Lonely Runner, BSD or the absolute-shtuka existence conjecture is claimed.
