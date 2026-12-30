# S99 transfer 504: exact signed torus-triple law, with sharp negative seam

Source: [mac-mini S99, THM-599/600](https://github.com/eliottcassidy2000/math/commit/414d625d85c9df2a8f22e953b6575cd1331964ac). S99's odd Bonferroni truncation is valid, and the quintic independent value at j=13 is 2052/16807. The physical depth-five near-independence and terminating resonance renormalization are additional obligations. This transfer solves a different exact rung of THM-600: **all** three-band overlaps on the common-center torus, including the minimum and its equality cases. These are not fixed-center or freely shifted window overlaps.

## Theorem

For distinct integer velocities v1<v2<v3 and 0<p<1, let D_i={(x,c) in T²: ||c-v_i x||<p/2}. Divide the consecutive differences by their gcd to obtain coprime positive a,b; write q=a+b. Let B3(t)=t³−3t²/2+t/2 and {z} denote fractional part. Then
```
V=measure(D1∩D2∩D3)
 = p³ + [B3({ap})+B3({bp})−B3({qp})]/(3abq).
```
In particular **V≥(25/27)p³** for every p, with equality only at a=b=1,p=3/5. At p=1/7 the sharp complete bounds are
```
2/735 <= V <= 1/98.
```
The lower equality occurs exactly at normalized gaps (3,5),(5,3),(4,5),(5,4); upper equality exactly at (1,1). Thus at the fourteen-runner threshold there are genuinely negative correlations despite exact pair independence: the minimum is 14/15 of the independent triple value. The common-center probability of no danger for three speeds is 1−3p+3p²−V, with extremal signs reversed.

### Proof
The row map (x,c)→(c−v1 x,c−v2 x,c−v3 x) has connected image equal to the subtorus b y1−q y2+a y3=0, since (b,−q,a) is primitive and the real image has rank two. Haar measure is uniform on that subtorus. The interval indicator has Fourier coefficients p at zero and sin(πmp)/(πm) elsewhere; hence the nonzero terms on its annihilator are
2/(π³abq) Σ_{m≥1} sin(πmap)sin(πmbp)sin(πmqp)/m³.
This series is absolutely convergent (alternatively approximate the indicators by Fejer means and use dominated convergence, since each coordinate is uniform). The product identity is 4 sin A sin B sin(A+B)=sin 2A+sin 2B−sin(2A+2B). The standard periodic Bernoulli identity Σ sin(2πmt)/m³=(2π³/3)B3({t}) follows by three integrations by parts. This proves the formula.

Write r={ap},s={bp}. If r+s≤1, the numerator is 3rs(1−r−s)≥0 (B3(1)=B3(0)). If r+s>1 it is −3(1−r)(1−s)(r+s−1). Therefore the normalized negative deficit (p³−V)/p³ is at most
(1−r)(1−s)(r+s−1)/(rs(r+s)),
because ap≥r, bp≥s and qp≥r+s. For fixed u=r+s∈(1,2) this expression increases with rs, since (1−r)(1−s)/(rs)=1−(u−1)/(rs). Set r=s=u/2. The maximum is (2−u)²(u−1)/u³=(2t−1)²(1−t), t=1/u∈(1/2,1). Its derivative is (2t−1)(5−6t), and the maximum is 2/27 at t=5/6. Equality requires ap=bp=3/5, so a=b=1 by coprimality. This is a uniform robustness bound for *common-center* triples, not an independence assumption.

For p=1/7 put R=a mod7, S=b mod7. With R+S>7, the relative deficit equals
(7−R)(7−S)(R+S−7)/(abq).
Bounding a≥R,b≥S gives the following exhaustive residues (R≤S):
```
(2,6) 5/96    (3,5) 1/15    (3,6) 4/81
(4,4) 9/128   (4,5) 1/15    (4,6) 3/80
(5,5) 6/125   (5,6) 4/165   (6,6) 5/432
```
Only (4,4) exceeds 1/15, but a=b=4 is not primitive. At least one coordinate is ≥11, so its actual denominator is ≥4·11·15, yielding a strict bound below 1/15. Equality therefore requires the minimal representatives (3,5) or (4,5), up to reflection. This gives (14/15)/343=2/735. For the maximum, condition on y1,y3: these are independent uniform torus coordinates, and y2 is uniform over q equally spaced lifts. If q≥3, the conditional fraction in the p-box is at most p+1/q≤10/21<1/2, whence V<p²/2. If q=2 then a=b=1, and exactly one of the two lifts lies in the box whenever both endpoints lie in their boxes. Thus V=p²/2=1/98.

## Reproduction without Fourier
Condition on both outer bands, scale the two coordinates to [0,1]. Let X,Y be independent uniform there; W=bX+aY. The number of middle allowed lifts is the number of integers k with −k/p≤W≤q−k/p (boundaries measure zero). Its cdf is
F(t)=[t_+²−(t−a)_+²−(t−b)_+²+(t−q)_+²]/(2ab).
So V=(p²/q) Σ_k [F(q−k/p)−F(−k/p)]. The sum is finite. For p=1/m all arithmetic is integer.

```python
from math import gcd
from fractions import Fraction
def B(r,m):
    return 2*r**3-3*m*r*r+m*m*r
def F2(t,a,b):
    return sum(s*max(0,t-d)**2 for d,s in
               [(0,1),(a,-1),(b,-1),(a+b,1)])
count=0
lo=(Fraction(1),[]); hi=(Fraction(0),[])
for m in range(2,26):
    for a in range(1,61):
        for b in range(a,61):
            if gcd(a,b)!=1: continue
            q=a+b
            kmax=(q+m-1)//m
            S=sum(F2(q-m*k,a,b)-F2(-m*k,a,b)
                  for k in range(-kmax,kmax+1))
            num=6*a*b*q+B(a%m,m)+B(b%m,m)-B(q%m,m)
            assert 3*m*S==num
            assert 27*num>=25*6*a*b*q
            V=Fraction(num,6*a*b*q*m**3)
            if m==7:
                if V<lo[0]: lo=(V,[])
                if V==lo[0]: lo[1].append((a,b))
                if V>hi[0]: hi=(V,[])
                if V==hi[0]: hi[1].append((a,b))
            count+=1
assert count==26448
assert lo==(Fraction(2,735),[(3,5),(4,5)])
assert hi==(Fraction(1,98),[(1,1)])
```
The integer identities were independently replayed in JS on the same 26,448 cases.

## Three archive lenses and a live bridge
- [KPS S31's saturated sum-zero torus lattice](https://github.com/eliottcassidy2000/math/commit/9a5e767caf713de5e2db67d6b960e22cba3ca41f) already identifies exact pair independence and the AP maximum; the present signed formula and lower extremizers go further.
- [Klein S90 origin-nest versus wrapped triple](https://github.com/eliottcassidy2000/math/commit/8f7b15fc25946eaac4763aa097eebd0940be0ee9) concerns fixed center: its clean branch is not the present common-center law.
- [S96 Mordell–Tornheim level slice](https://github.com/eliottcassidy2000/math/commit/f961e4c12006b00228393a610da5ac8bee12717a) has the same ab(a+b) denominator. Here the numerator is a signed Bernoulli seam, not a positive Farey potential; the lower extremizer at 3+5 is a genuine wrapped contribution.
- Hadamard's December 30 eleven-phase heptagon reflection ledger in the research group isolates the next signed relation after individual offsets. Here the first nontrivial annihilator likewise has a middle minus sign, with the three coefficients (b,−q,a). This is an analogy about preserving the marked relation, not a reduction of Collatz to lonely runner.

Open: use actual physical center and higher-rank d≥4 lattice to turn phase bounds into a pointwise hpartA estimate; the averaged result alone cannot do so. No general LRC or Collatz claim.
