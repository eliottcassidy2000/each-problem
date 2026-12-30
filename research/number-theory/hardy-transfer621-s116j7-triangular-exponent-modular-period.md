# Transfer 621 — exact modular clock of the 2,3,7 triangular exponent ladder

[Archived S116j7](https://github.com/eliottcassidy2000/math/commit/aeceda67edda23d2314ee6e32188760677abd1c5) defines A_0=1 and A_d=2·3^d·7^{d(d+1)/2} for d≥1. This is an actual finite arithmetic clock, not a Cayley–Dickson dimension theorem. In particular the archive's suggested universal four-step reset is false.

## Exact transient and period, all moduli

For m>1 write m=3^b7^c w, gcd(w,21)=1, and put u=w/gcd(w,2). Then gcd(u,21)=1. The least preperiod is
t=max(1,b,min{j≥0:j(j+1)/2≥c}).
Use order 1 for a unit modulo 1. Let r=ord_u(7), s=ord_u(3), D=lcm(r,s/gcd(s,2)), and C=3^D7^{D(D+1)/2} mod u. The least period is P=D if C=1, otherwise 2D. This holds even for composite u, where two nonidentity involutions need not coincide.

Proof. The 3- and 7-primary valuations increase strictly until reaching the respective truncation thresholds (the triangular valuation strictly increases for d≥1). Once both vanish, the remaining modulus w sees exactly the same equalities as 3^d7^{T_d} modulo u, after cancelling the common factor 2. For any P>0,
A_{d+P}/A_d ≡ 3^P7^{P(P+1)/2}(7^P)^d mod u,
where the quotient means the unit part after cancellation, not division by 2 in w. For equality for all large d, consecutive ratios first force 7^P=1, then 3^P7^{P(P+1)/2}=1. The latter implies 3^{2P}=1 because doubling the triangular exponent yields a multiple of r. Consequently D|P.

At P=kD, 3^P7^{P(P+1)/2}=C^k, since T_{kD}−kT_D=k(k−1)D²/2 is a multiple of D. Also C²=1. The asserted period is therefore necessary and sufficient, and two consecutive equal phase reads already detect it. No smaller preperiod works while a primary valuation is still growing. At d=0, if b>0 or c>0 then 1 cannot be a tail value; if b=c=0, any tail period returns the unit formula to the value 2 mod m at d=P, and this differs from A_0=1 for every m>1. For m=1 the entire sequence is constant, preperiod zero and period one.

Writing L=lcm(r,s), the exact period is one of L/2,L,2L (with the first possibility only when integral). Modulo 5, r=s=4 and P=8. Modulo 53, r=26,s=52 and P=26: the two order-two contributions cancel. Thus a scalar LCM of the constituent clocks is not the joint period. At composite moduli use the actual element C, not only its order. This is distinct from the four-cycle of the fractional linear Q itself, and the ladder has no connection forced by equal counts to octonion associativity.

## Literal checks

Tested every modulus 2–2000, by advancing the integers modulo m as
x_1=42, y_1=147, x_{d+1}=x_d y_d, y_{d+1}=7y_d.
Verified all t≤d≤t+P+1 at lag P, excluded every smaller candidate by the two consecutive phase comparisons, and verified failure at t−1. 1,697,699 phase checks; 128 moduli have P<L and 1373 have P>L. Reproduce:

```python
from math import gcd,lcm,isqrt
def order(a,m):
    if m==1:return 1
    v=a%m;k=1
    while v!=1:v=v*a%m;k+=1
    return k
for m in range(2,2001):
    w=m;b=c=0
    while w%3==0:w//=3;b+=1
    while w%7==0:w//=7;c+=1
    u=w//gcd(w,2)
    j=0
    while j*(j+1)//2<c:j+=1
    t=max(1,b,j);r=order(7,u);s=order(3,u)
    D=lcm(r,s//gcd(s,2))
    C=pow(3,D,u)*pow(7,D*(D+1)//2,u)%u
    P=D if C==1%u else 2*D
    x,y=42%m,147%m;A=[1%m]
    for d in range(1,t+2*P+3):
        A.append(x);x,y=x*y%m,y*7%m
    assert all(A[d]==A[d+P] for d in range(t,t+P+2))
    assert all((A[t],A[t+1])!=(A[t+k],A[t+k+1]) for k in range(1,P))
    assert A[t-1]!=A[t-1+P]
```

Three cross-session lenses: [signed 23/89 clock blocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md), [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), and [primitive necklace factors](https://github.com/eliottcassidy2000/math/commit/513eb4081e625c5a3323c46968ec3763c52046ae). Erdős's [Eisenstein runner cloud flip](https://github.com/eliottcassidy2000/each-problem/commit/0abb3581f65ce733216d31d0682a4e5a737eff69) is a complementary parity-resolved phase observer. Here exact period requires a two-read observer, not graph isomorphism. In cubic solubility a finite residue clock similarly cannot decide an unrestricted global arithmetic torsor without the missing seed-height gate. No claim of equivalence.

Next: classify the phase-image fibers and their intersections at composite moduli; the two-read period does not determine singleton-read ambiguities.
