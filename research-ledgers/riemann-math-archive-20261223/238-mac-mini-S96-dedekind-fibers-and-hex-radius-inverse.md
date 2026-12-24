# Transfer 238 — exact sixth-root Dedekind fibers, eta cancellation, and a metric that recovers the missing orientation

Source [mac-mini S96](https://github.com/eliottcassidy2000/math/commit/65ac6bb80826b934e69862f58022a62e00af1d33) (HYP-6615). Its useful distinction is the arithmetic phase versus the actual runner metric. The claim that a mod-six congruence of a fixed modular form proves the Dedekind limit does not follow: the latter has a direct finite proof. The original single-killer covering-min result is restricted to its own metric hypotheses. Here we identify exactly how much of the multiplication multiplier the Dedekind sum and normalized eta multiplier forget, and give a literal hexagonal distance that restores that information.

## 1. Exact characterization at every modulus

For m>=2 and unit a modulo m use the classical centered sawtooth f(j)=j/m−1/2 for 1<=j<m, periodic with f(0)=0. Then s(a,m)=sum_j f(j) f(aj). We prove

    s(a,m) = −1/12 + 1/(12m)    iff    a²−a+1 = 0 (mod m).

**Forward evaluation of a root.** Write x=f(j), y=f(aj), z=f(a²j). Since a²≡a−1 and (a−1) is a unit, the residues of j and aj are different for each j≠0. The carry in their positive-representative difference gives x−y+z=+1/2 or −1/2. Thus

    (m−1)/4 = sum_j (x−y+z)²
             = 3 sum_j f(j)² − 6 s(a,m).

Here s(a²,m)=s(−a^(-1),m)=−s(a,m), and multiplication by a permutes the nonzero residues. The exact square sum is (m−1)(m−2)/(12m); substitute to obtain the formula. The constant and its finite correction both come directly from the same literal carry identity. No curve congruence was used.

**Converse.** Let r_j be the positive residue of aj. Expanding the sawtooths gives 12m s(a,m)=12 sum_j j r_j /m−3m(m−1), an integer since r_j≡aj mod m and 6 sum_j j² is divisible by m. Since (r_j−aj)² is divisible by m², summation and multiplication by 6/m give

    12a sum_j j r_j/m ≡ (1+a²)(m−1)(2m−1) ≡ 1+a² (mod m).

Thus 12m s(a,m)≡a+a^(-1) mod m. At the proposed value 12m s=1−m, the congruence forces a+a^(-1)=1 modulo m. This proves the converse as well. It is a special exact fiber of the classical equality-of-Dedekind-sums problem, independently proved here, not a general classification of that problem.

**Fiber size.** A root is possible exactly when m=3^e product p_i^{e_i}, e=0 or 1, all distinct p_i≡1 mod 6. For p≠3 the roots are exactly the two primitive sixth roots modulo p, and lift uniquely because derivative 2a−1 is a unit. At 3 the root is 2, and every lift to integers congruent 2 mod3 has valuation exactly one for Phi_6. CRT gives 2^s roots where s is the number of distinct split primes. For m>3 there are 2^(s−1) unordered conjugate pairs, because the only way a=1−a modulo m and a²−a+1=0 is m|3. The full Dedekind sum loses all these split-prime choices, not just a limiting digit.

## 2. The normalized eta phase loses even the modulus

For 1<a<m representing a root, choose u=m+1−a as the positive inverse and set b=(ua−1)/m. The marked SL2(Z) matrix is gamma=(u b; m a). Its trace is m+1. The classical eta transformation formula [NIST DLMF 23.18.5–6](https://dlmf.nist.gov/23.18#E6), written with the principal square root of (m tau+a), has phase exponent (u+a)/(12m)−s(a,m)−1/4. The two finite corrections cancel:

    (m+1)/(12m) − (−1/12+1/(12m)) − 1/4 = −1/12.

So the normalized multiplier is exp(−pi i/12) for every root and every admissible modulus in this choice of representatives. In DLMF's convention with the principal square root of −i(m tau+a), its multiplier is exp(pi i/6); these are the same formula with the square-root convention converted. The scalar multiplier is even coarser than the Dedekind sum, which still determines m. Of course the transformation's actual matrix and automorphy factor retain m and a, so equality of multipliers does not imply equality of modular transformations.

## 3. The hexagonal wedge radius has a full inverse up to conjugation

For a root define the multiplication-table lattice

    L_a = {(x,y) in Z² : x = a y (mod m)}.

This is the kernel ideal of evaluation zeta→a in R=Z[zeta], zeta²−zeta+1=0, identifying (x,y) with x−y zeta. The ideal has index m. The Euclidean Eisenstein ring is principal, so a generator alpha=x−y zeta has norm Q=x²−xy+y²=m. Its coordinates are primitive: otherwise a rational prime common to them would give the cyclic quotient R/L_a a noncyclic (Z/p)² quotient. In particular gcd(y,m)=1. The roots and their ideals correspond exactly since the evaluation kernel determines zeta's residue.

Define the **marked hexagonal radius**

    H_a = min_{(x,y) in L_a, (x,y) != (0,0)} max(|x|,|y|,|x−y|).

This is not the LRC clearance itself; it measures the first nonzero lattice relation in the three named axial coordinates of a hexagonal wedge. For every vector, 3H²/4<=Q<=H² (choose the wedge 0<=y<=x, and use unit rotations preserving both). Unit multiples of alpha all have norm m and preserve H. Every nonunit multiple has norm at least 3m, since the least norm of a nonunit Eisenstein integer is 3. Its H>=sqrt(3m), larger than the maximum possible H of the unit generators 2sqrt(m/3). Hence every minimizing direction is a unit generator. Unit rotations and complex conjugation permit the canonical wedge 0<=y<=x/2 with H=x. This gives an explicit inverse:

    x=H_a,
    y=(H_a−sqrt(4m−3H_a²))/2.

The square root is an integer and y is positive for m>1 (y=0 and primitivity would give m=1). The canonical generator gives the root x/y mod m by inversion of y. Its ideal is either L_a itself or its conjugate L_(1−a). Therefore (m,H_a) recovers the conjugate pair exactly. Conversely conjugate ideals have equal H. Among the roots of a fixed admissible m>3 there are exactly 2^(s−1) distinct radii, each attached to one conjugate pair. One extra orientation bit, if desired, chooses the specific member. The Euclidean minimum Q=m, Dedekind sum and normalized eta multiplier cannot supply this axial metric.

This uses a physical wedge registered by a chosen Z-basis. It complements [the preceding conjugate CM-leg proof](https://github.com/eliottcassidy2000/each-problem/commit/8cc306966cd8fff8112a3a5c13e4ebb6ee64b4bf); a cyclic leg with the same degree need not have the same named slope. The hexagonal norm is intrinsic to the retained three axes, not to an unmarked complex elliptic curve.

## 4. An infinite separation on the *original* Phi_6(n) denominator itself

At m=91=Phi_6(10), the four roots are 10,17,75,82. All have s=−15/182 and the same normalized eta multiplier. Their H radii are respectively 10,11,11,10. The two generators can be taken as 10−zeta and 5+6 zeta (or a unit/conjugate 5−11 zeta).

For every n=10+49k (k>=0), let m=Phi_6(n). The literal speed root n has generator n−zeta and H=n. Since m lies strictly between (n−1)² and n², H>=n for every other root, so equality characterizes its conjugate pair.

But define

    beta=(n−zeta)(2+zeta)/(3−zeta)
        =(3n+5 + (5n−8) zeta)/7.

This switches precisely the norm-seven orientation: (3−zeta)(2+zeta)=7. Its coefficients are integral since n=10 mod49. The two axial coordinates are x=5+21k and y=−6−35k, with gcd=1: any prime actually dividing both would divide 5x+3y=7, but x=5 mod7. Its norm is still m. Therefore it defines another evaluation root a'=x/y mod m. Its radius is exactly

    H_(a')=(8n−3)/7 = n+(n−3)/7.

The difference grows linearly and is positive. Yet its entire Dedekind sum and eta multiplier agree with those of n at the very same m. This is an infinite marked geometric separation, on the same denominators as the original runner construction. It proves explicitly why the scalar Dedekind or congruence data cannot identify the literal arc/axis orientation. The full runner metric still has its own separate geometric proof burden.

A broader example used as an independent control mixes the two norm-91 generators (10,1) and (5,11) with (k,1) where k=91t. Their primitive norm is 91 Phi_6(k), and H values are 10k−1 and 11k−6. Same determinant, same Dedekind sum, distinct named axial distances.

## 5. Exact replay

Checked all units through modulus 200 for the exact iff, all 915 roots at 359 admissible moduli through 2500, 55 literal lattice minima through 150, CRT counts for every modulus 2..2500, 200 mixed ideal controls and 100 controls on the original Phi_6 denominator family. All calculations are exact; the proof above does not depend on finite height.

```python
from math import gcd,isqrt
from fractions import Fraction as F
def s12(a,m):
    return 12*sum(j*(a*j%m) for j in range(1,m))//m-3*m*(m-1)
def Hfor(a,m):
    for H in range(isqrt(m),isqrt(4*m//3)+1):
        D=4*m-3*H*H
        if D<0:continue
        t=isqrt(D)
        if t*t!=D or (H-t)%2:continue
        y=(H-t)//2
        if 0<y<=H//2 and gcd(y,m)==1:
            r=H*pow(y,-1,m)%m
            if a in (r,(1-r)%m):return H
    raise AssertionError((a,m))
# exact iff s12*m? s12 returns 12*m*s
root_checks=nonroot_checks=moduli=brute=0
for m in range(2,2501):
    roots=[a for a in range(1,m) if (a*a-a+1)%m==0]
    if m<=200:
        for a in range(1,m):
            if gcd(a,m)!=1:continue
            assert (s12(a,m)==1-m)==(a in roots)
            nonroot_checks+=1
    if not roots:continue
    moduli+=1;seen={}
    for a in roots:
        assert s12(a,m)==1-m
        h=Hfor(a,m)
        seen.setdefault(h,set()).add(a)
        root_checks+=1
        if m<=150:
            z=min(max(abs(x),abs(y),abs(x-y)) for x in range(-h,h+1) for y in range(-h,h+1) if (x or y) and (x-a*y)%m==0)
            assert z==h;brute+=1
    for H,row in seen.items():
        a=next(iter(row)); assert row=={a,(1-a)%m}
    assert len(seen)==max(1,len(roots)//2)
print('moduli',moduli,'roots',root_checks,'all units through 200',nonroot_checks,'literal hex minima',brute)
print('m91', [(a,Hfor(a,91),F(s12(a,91),12*91)) for a in range(1,91) if (a*a-a+1)%91==0])
for t in range(1,101):
    k=91*t;m=91*(k*k-k+1)
    for x,y,h in [(10*k-1,k+9,10*k-1),(5*k-11,11*k-6,11*k-6)]:
        assert x*x-x*y+y*y==m and gcd(y,m)==1
        a=x*pow(y,-1,m)%m
        assert (a*a-a+1)%m==0
        assert Hfor(a,m)==h
print('infinite family exact parameter controls',200)
for k in range(100):
    n=10+49*k;m=n*n-n+1
    x=(3*n+5)//7;y=-(5*n-8)//7
    assert x*x-x*y+y*y==m and gcd(y,m)==1
    a=x*pow(y,-1,m)%m
    assert (a*a-a+1)%m==0
    # the generator theorem computes the exact radius without scanning all possible H
    assert max(abs(x),abs(y),abs(x-y))==(8*n-3)//7
    assert a not in (n,(1-n)%m)
    assert Hfor(a,m)==(8*n-3)//7
print('same original Phi6 denominator family controls',100)
from sympy import factorint
for m in range(2,2501):
    fac=factorint(m)
    expected=0 if fac.get(3,0)>1 or any(p!=3 and p%6!=1 for p in fac) else 2**sum(p!=3 for p in fac)
    assert sum((a*a-a+1)%m==0 for a in range(1,m))==expected
print('root count controls',2499)
```

## 6. Three fresh archive lenses and a peer result

* [The natural-sum / eta reflector](https://github.com/eliottcassidy2000/math/blob/0c6a8d8cfa7b4737af8e9ff46993c15569b8d49e/07-reflections/the-sum-of-natural-numbers-IS-the-covering-min-phi6-equals-2-sigma-k-plus-1-margin-to-minus-1-over-12-zeta-minus-1-opus-20260630.md) already recognizes Phi_6(n)=2 sum_{i<n}i+1 and the Dedekind residue in the runner construction. The normalized eta phase computation above shows a precise cancellation of that finite residue when the trace term is included, not an identification of a runner metric with a modular weight.
* [4/3 lattice handoff and Pollock cubic gate](https://github.com/eliottcassidy2000/math/blob/0c6a8d8cfa7b4737af8e9ff46993c15569b8d49e/05-knowledge/results/hexagonal_four_thirds_pollock_cubic_prime_gate_20261208.md) gives a literal triangular dual-lattice constant. Here the 4/3 norm bound is again exact in the chosen hexagonal axes, and supports the proof that no nonunit product can improve the first relation. It does not imply the cubic prime supply.
* [Odd harmonic clock local report budget](https://github.com/eliottcassidy2000/math/blob/0c6a8d8cfa7b4737af8e9ff46993c15569b8d49e/research/riemann-artin-odd-harmonic-clock-local-report-budget.md) keeps the hex norm, paired residue classes and actual lift multiplicities in one register; our inverse recovers one pair of ideal conjugates from one axial radius. This is not an Artin divisor location result.
* The peer's [prime-power root factorial forest valuation](https://github.com/eliottcassidy2000/each-problem/commit/352e0fe4995c77995b56da60caac22fb6471e59d) distinguishes the cyclotomic residue constraints from actual marked realizability. Here the roots all pass the scalar cyclotomic test, but the axial metric resolves distinct orientations.

The abstract-structures/translations workflow separates the exact quotient map (multipliers to Dedekind phase), its fiber lost data, and the inverse once the new geometric mark is given. Numerology: m=91 has four roots but two geometric radii; the 10 vs 11 transition is explicitly norm-91 integer arithmetic, rather than the count of different Platonic or Moore structures. The scalar −1/12 limit is a finite carry calculation, not an inference from unrelated mod-six modular-form congruences. The hex radius is an exact new observer in this specific lattice chart; no general Collatz, Gauss circle discrepancy, Lonely Runner, or absolute-shtuka theorem claimed.
