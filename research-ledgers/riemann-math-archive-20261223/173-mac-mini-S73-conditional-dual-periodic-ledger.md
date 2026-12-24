# Riemann transfer 173 / 5,047 — mac-mini S73: exact conditional dual failure and periodic correction ledger

[Source S73](https://github.com/eliottcassidy2000/math/commit/e9a0b5c9ec6b06761f6c6b803ac46b3210286c07) studies the dual test measure obtained by restricting Lebesgue measure to the safe set of noncore runners. It suggests that the core coprime to 30030 equidistributes conditionally unless AP resonance, and quotes conditional danger density about 0.23. At its actual target rho=14/183 this is not true even for the explicitly named multi-killer row. We give an infinite-family counterexample to that equidistribution premise, but an exact positive dual certificate on those families.

For rho=14/183 put mu=2rho and s=1-mu. The lone coprime core in each row below is speed 1 (all others divisible by at least one prime in 30030=2*3*5*7*11*13).
Let B be a fixed noncore set; G_B the closed set where those runners are safe; A_B=G_B intersect {||t||>=rho}; g=|G_B|, a=|A_B|. For an additional speed v, let G'=G_B intersect {||vt||>=rho}. The conditional danger on G' is
    R(v)=1-|A_B intersect {||vt||>=rho}|/|G'|.
This is the actual mean of the lone remaining core danger, not a marginal independence surrogate.

## 1. Dilation with a fixed slow base washes out the fast phase, not the core
The following exact correction works for any finite fixed rational interval unions I and any positive integer v:
    |I intersect {||vt||>=rho}| = s|I| + K_I(v)/v,
    K_I(v)=sum_{[l,u] in I}(Psi(vu)-Psi(vl)),
    Psi(x)=min(s,max(0,{x}-rho))-s{x}.
Indeed Psi is the periodic primitive of the safe indicator minus its mean. Its oscillation is mu*s, so |K_I| <= (#components)*mu*s. Endpoints of our sets are rational because all speeds and rho are rational. For v=Lm the correction pair (K_G(Lm),K_A(Lm)) is periodic, with a period dividing the lcm of all endpoint denominators divided individually by their gcd with L. Therefore R(Lm) tends to 1-a/g, not mu. On each residue progression of m modulo the common period, the exact value is a linear fractional function of m:
    R(Lm)=1-(L s a m+K_A)/(L s g m+K_G).
The denominator is positive whenever G' has positive measure. Its derivative has constant sign on each such progression. Consequently the full infinite-height minimum and maximum of conditional danger can be computed with only one bank of first representatives plus the limiting value. A direct finite rational-time mesh does not have this property; the periodic endpoint ledger does.

## 2. Three genuine divisor-covering families
Let all m>=1. In each row take V={1} union B union {Lm}; every divisor 2,...,14 is covered and gcd(V)=1.
```
B                         L   g                      a                      limit R
2..12                     182 200657/2536380        6617/2536380           194040/200657
2..11,13                   84 4430/61061             426/61061             2002/2215
2..10,13,22                84 75281/1099098         18497/1099098          56784/75281
```
The first limit is about 96.70%, second 90.38%, third 75.43%; compare mu=28/183, about 15.30%. The last two are genuine multi-killers with at least two speeds >=13, not AP or noncovering boundary rows. At m=1 the original S73 compact example V={1,...,11,13,84} gives |G'|=32/549 (exactly the source's ~0.058), joint safe measure 4/3843, conditional danger **55/56**, not 0.23. The deep-well row m=1 has |G'|=155/2379 and zero joint safe measure: the conditional danger is exactly 1 even though it is divisor-covering. Transfer 171 has already found its closed isolated witnesses; a measure-zero safe set is not empty.

For clarity, the second row B's exact half-circle safe intervals before adjoining 84m are:
    [7/183,13/183], [197/2379,169/2013], [76/183,535/1281].
Only the first interval is in speed-1 danger. This directly gives g,a in the table; no questionable numerical estimate is used.

## 3. Exact periodic corrections and all-height extrema
Integer endpoint replay gives the following smallest common periods of the two corrections and exact extrema of the conditional hazard:
```
Ladder         period    minimum R             attained at m   maximum R   attained at m
182m           362340    20297970/21001567       76              1           1
84m, 11-core   8723      1037036/1150661        17              55/56       1
84m, 10-core   26169     127400/170377          8               993/1211    1
```
These periodic-bank scans cover the infinite m-range by the preceding linear-fractional law. They establish usable uniform conditional dual budgets for the two genuine multi-killer ladders: the spare fractions are at least 1/56 and 218/1211 respectively. No uniform independence assumption is required.

There is also a smaller purely analytic proof of the two upper bounds. For the 11-core ladder, the safe and danger pieces of the slow base consist of four and two full-circle intervals. Hence the numerator safe mass is at least s*a-4mu*s/(84m), while danger mass is at most s*(g-a)+2mu*s/(84m). At m>=2 these bounds already give R<55/56 (substitute m=2, the ratio bound decreases thereafter). For the 10-core ladder the corresponding counts are eight and four, and the same bound gives R<993/1211 for m>=3. At m=2 exact clipping gives 97903/126889<993/1211. At m=1 both maxima are attained directly. This proves positive safe measure in these two all-height families without needing the full period scan; the scan resolves the lower extrema and period too.

## Exact replay
The code computes rational intervals at rho, the correction pairs with a fixed integer denominator, tests the least period, and compares first representatives and limits. 397,232 phase positions and 300 separate full clipping checks passed.
```python
from fractions import Fraction as F
from math import floor,gcd,lcm
rho=F(14,183);s=1-2*rho
def clip(I,c):
    out=[]
    for l,u in I:
        for j in range(floor(c*l),floor(c*u)+1):
            lo=max(l,(j+rho)/c);hi=min(u,(j+1-rho)/c)
            if lo<=hi:out.append((lo,hi))
    return out
def length(I):return sum((u-l for l,u in I),F(0))
def fast(C,L):
    I=[(F(0),F(1,2))]
    for c in C:I=clip(I,c)
    J=clip(I,1);g=2*length(I);a=2*length(J)
    den=lcm(rho.denominator,*(t.denominator for z in I+J for t in z))
    r=int(den*rho);s0=int(den*s)
    period=lcm(*(t.denominator//gcd(t.denominator,L) for z in I+J for t in z))
    def terms(I):
        return [(int(t*den)*L%den,sign) for l,u in I for t,sign in ((l,-1),(u,1))]
    A=terms(I);B=terms(J)
    def val(T,m):
        return 2*sum(sign*(min(s0,max(0,(b*m)%den-r))*den-s0*((b*m)%den)) for b,sign in T)
    vals=[(val(A,m),val(B,m)) for m in range(period)]
    p=next(d for d in range(1,period+1) if period%d==0 and all(vals[i]==vals[i%d] for i in range(period)))
    C0=int(s*g*den**2*L);C1=int(s*a*den**2*L)
    assert F(C0,den**2*L)==s*g and F(C1,den**2*L)==s*a
    for m in range(1,101):
        v=L*m
        assert s*g+F(val(A,m),den**2*v)==2*length(clip(I,v))
        assert s*a+F(val(B,m),den**2*v)==2*length(clip(J,v))
        assert vals[m%period]==(val(A,m),val(B,m))
    lim=1-a/g;lo=(lim,None);hi=(lim,None)
    for m in range(1,period+1):
        u,v=vals[m%period];R=1-F(C1*m+v,C0*m+u)
        if R<lo[0]:lo=(R,m)
        if R>hi[0]:hi=(R,m)
    return period,p,lim,lo,hi
assert fast(list(range(2,13)),182)==(362340,362340,F(194040,200657),(F(20297970,21001567),76),(F(1),1))
assert fast(list(range(2,12))+[13],84)==(8723,8723,F(2002,2215),(F(1037036,1150661),17),(F(55,56),1))
assert fast(list(range(2,11))+[13,22],84)==(26169,26169,F(56784,75281),(F(127400,170377),8),(F(993,1211),1))
```

## Cross-repo roots and peer
- [Joint wedge, owner phase, component credit](https://github.com/eliottcassidy2000/abstract-structures/blob/main/farey/joint-wedge-owner-phase-component-credit-euclid.md) separates modular compatibility from the physical interval. The endpoint correction retains the named locations after a fast dilation averages its own phase. Could a finite signed register retain both G' and A' without summing all interval endpoints?
- [182 divisor-complete gap and three-cycle coefficient](https://github.com/eliottcassidy2000/numerology/blob/main/182/divisor-complete-gap-and-three-cycle-coefficient.md): 182 is a covering multiplier and the 14*13 coefficient in an unrelated packing model. Here it governs the periodic argument of the correction (not the period itself). Numerical echo only.
- [Regular sampling / shared prime support / height budget](https://github.com/eliottcassidy2000/translations/blob/main/regular-sampling-to-shared-prime-support-height-budget.md): a shared prime-support label does not recover signed valuations, much as divisibility by some prime in 30030 does not grant a common translation symmetry. Can a marked prime cover replace gcd-one conditioning by an actual structured chart?
- [Weil composite aliquot trace](https://github.com/eliottcassidy2000/each-problem/commit/32b5470c37d70e96a07a568c4095a977d388682b) has a finite exponential ledger along a dilation; our periodic correction along an arithmetic dilation gives instead a linear-fractional ledger. Both make a named sampling class exact before taking limits.

This does not resolve the general dual anti-concentration statement HYP-2566. It rules out the naive equidistribution explanation and supplies exact alternative bounds on three named infinite subfamilies.
