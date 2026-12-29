# Three-charge Gaussian moments: arbitrary-degree closure on the affine middle lane and the two-sided factorial gap

Math archive transfer 888/5047, [mac-mini S140 and THM-1600](https://github.com/eliottcassidy2000/math/commit/c3c33bd463f3d642c2a0257fbc02d85af27907aa). Full source read. This is a scoped strengthening of the archived bounded-degree elimination and of the earlier [protected Newton-edge asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/e1923f8b78564beb90018379387ca3c15c09719f). It does not prove unrestricted GMC(2).

Write Z,W as conjugate complex Gaussian coordinates, V=ZW with density exp(−v) on v≥0, and L(f)=∫ f(v)e^(−v)dv. On charges −1,0,1 put P=Z r(V)+q(V)+W s(V), h=v r(v)s(v). The exact moments are
```
M_m = Σ_{k≤m/2} m!/(k!²(m−2k)!) L(h^k q^(m−2k)).
```
The polynomial domain condition is essential: h(0)=0, and h=0 implies r=0 or s=0. We show:

**Theorem.** For any complex polynomials r,s of arbitrary degrees and affine q, if all M_m (m≥1) vanish, then q=0 and h=0. More generally for q,h both nonzero, d=deg q, D=deg h, a necessary condition for all moments to vanish is
```
2d−2 ≤ D ≤ 2d+1.
```
At the lower endpoint D=2d−2 a certain explicit Bessel factor also must vanish. Thus **the middle coefficient having degree ≤1 imposes no degree bound at all on the two outside charges**. This extends S413's degree-one coefficients, rather than re-announcing that result.

## 1. Factorial product lemma, with uniform domination

If f has degree D>0, leading coefficient a, second normalized coefficient A=f_(D−1)/a (zero if absent), and g is fixed nonzero polynomial of degree c and leading coefficient b, then
```
L(f^j g)/(a^j b (Dj+c)!) → exp(A/D).
```
Indeed coefficient reversal gives numerator normalized by a^j b as (1+A x+...)^j(1+O(x)) of degree ≤N=Dj+c. For each fixed k its coefficient divided by j^k tends to A^k/k!, by counting the k distinct copies chosen; contributions involving higher powers or the fixed factor are O(j^(k−1)). The factorial denominator ratio is 1/(N)_k, with (N)_k=N(N−1)...(N−k+1). For all k choose C large so the absolute reversed coefficients of f,g are bounded coefficientwise by (1+Cx)^D and (1+Cx)^c. Then every normalized summand is bounded by C^k/k!; dominated convergence proves the lemma over C. The same coefficientwise argument for *arbitrary* counts u,v of f,g (now both varying) gives
```
|L(f^u g^v)| ≤ e^C |a|^u |b|^v (Du+cv)!.
```
In particular radial GMC(1) is settled uniformly, independently of phase assertions or numerical sampling. This is the factorial sum mechanism used below.

## 2. Product-dominant half of the gap: explicit even and odd limits

Let h=a v^D+... and q=b v^d+... with a,b nonzero. Set c=D−2d, A=h_(D−1)/a, and r∈{0,1}. For c≥2 normalize
```
N_(j,r) = M_(2j+r) j!² / [(2j+r)! a^j b^r (Dj+dr)!].
```
Substitute k=j−l. For l fixed the leading degrees of h^(j−l) q^(2l+r) give N_l= Dj+dr−cl. Section 1 gives the limiting exponential phase exp(A/D) for this term after stripping its own leading coefficient and factorial. The coefficient outside the integral is (j!/(j−l)!)²/(2l+r)!, while the factorial ratio is (N_l)!/(Dj+dr)!. If c>2, the l>0 terms tend to zero because their aggregate scale is j^((2−c)l); for l=0 the limit is exp(A/D). If c=2 and z=b/(D sqrt(a)), each fixed-l term has limit exp(A/D) z^(2l)/(2l+r)!.

This is a genuine infinite sum limit, not a comparison of leading terms alone. For j≥1, let N=Dj+dr. The falling factorial (N)_{cl}≥(N/e)^(cl) (the geometric mean of the largest cl factors is at least that of all N, and N!≥(N/e)^N). Section 1 bounds the l term by
```
e^C [ |b|²/|a| · (e/D)^c · j^(2−c) ]^l /(2l+r)!.
```
This is summable uniformly for c≥2. Thus
```
D>2d+2: N_(j,0), N_(j,1) → exp(A/D)
D=2d+2: N_(j,0) → exp(A/D) cosh z,
         N_(j,1) → exp(A/D) sinh(z)/z.
```
Branch choice for sqrt(a) is immaterial. The two critical limits cannot both vanish because cosh² z−sinh² z=1. A zero even limit is not an actual nullcone point. For example q=v−1, h=−v⁴/(4π²) gives z=±iπ/2: the even normalized limit vanishes, the odd one is nonzero. For algebraic leading coefficients the critical cosh cannot vanish (a nonzero algebraic z with exp(2z)=−1 contradicts Lindemann). This illustrates exactly why two complementary parity observers are needed before a transcendence claim.

## 3. Charge-zero-dominant half

Suppose D≤2d−2, d≥1. Normalize by b^m (dm)! and index terms by k directly. Let c'=2d−D≥2, B=q_(d−1)/b. Each term has degree dm−c'k, with combinatorial factor m!/(m−2k)!k!²≤m^(2k)/k!². The same majorant argument (replace j by m and D by d) gives
```
D<2d−2: M_m/[b^m (dm)!] → exp(B/d)
D=2d−2: M_m/[b^m (dm)!] → exp(B/d) Σ_{k≥0}(a/(d² b²))^k/(k!)².
```
The last factor is I_0(2 sqrt(a)/(d b)), independent of the square root branch. It must vanish for an all-moment nullcone point. We do not claim the remaining boundary can always be closed by this leading limit. Together Sections 2–3 give the announced degree band for possible mixed nullcones.

## 4. Exact completion for all affine q

If q is a nonzero constant, M_1=q already. Otherwise M_1=0 and affine q imply q=b(v−1) with b≠0. Scaling P by 1/b normalizes q=v−1 and replaces h by h/b², preserving h(0)=0. If D≥4, Section 2 excludes vanishing. If D≤3 write h=v(u+w v+z v²), allowing zeros in leading coefficients. Direct factorial substitution gives
```
M_2=M_3=0 ⇒ u=6z−2/3, w=1/12−6z.
(3/4)M_4=324z²+117z+1,
(3/4)M_5=12960z²+1755z+13.
```
Subtract 40 times the first quadratic from the second: −2925z−27=0, hence z=−3/325. At this value the first is −5534/105625≠0, contradiction. This is an exact five-moment certificate for the entire D≤3 subcase, not a bounded box check.

If q=0, the even moments are binom(2j,j)L(h^j), so the radial lemma gives h=0 whenever all vanish, with no degree restriction. If h=0 first the radial lemma forces q=0. The polynomial domain then gives r=0 or s=0. Conversely those strictly one-sided supports have zero moments by charge balance. This proves the theorem.

For the exact bounded branch h≤3,q=0, six moments are enough: L(h)=0 gives u=−2w−6z, while the ideal from L(h²), L(h³) has Gröbner basis w²+15wz+63z², 2wz²+17z³, z⁴. Hence w=z=u=0. Six is sharp here: take z=1, w=(-15+3i sqrt(3))/2, u=−2w−6. The first five P-moments vanish (odd moments automatically zero), h≠0 and h=vrs with affine r,s over C; sixth cannot vanish. This is a literal finite cutoff, not merely an existence threshold.

## 5. Archive and peer connections

Three archived extensions consulted and read: [Klein S357 reduces to two invariant polynomials](https://github.com/eliottcassidy2000/math/commit/d0699173eca5b209c13e21bba20474b8e3286983), [Opus S413's saturation and phase stabilization](https://github.com/eliottcassidy2000/math/commit/7fef3a488819ca95a1321086c4d7e01adf7d4231) and [S414's all-degree B=0 and Gamma(2) Hankel](https://github.com/eliottcassidy2000/math/commit/932247beb261adbebcfa8ff861f7f2c9a8b975d9). These motivate eliminating h directly rather than its two factors; the present result goes beyond them by giving a whole affine-q unbounded-degree theorem and explicit limits at both factorial-gap walls. The peer's [triangle-overlap incidence trace](https://app.slack.com/archives/C0CR5PHT4LR/p1798535126726789) similarly compresses a large occurrence expansion to an invariant product without discarding its named mixed terms. The analogy is about exact algebraic compression; a graph theorem does not imply Gaussian nonvanishing. No new assertion is made about the ten unrelated Erdős statements in S140.

Next: degree q≥2, especially 2d−2≤D≤2d+1. At d=2 this restricts the infinite coefficient scan to just h degrees 2,3,4,5. Can the same normalized affine elimination be replaced by a finite kernel certificate for the quadratic q? At the lower gap wall the Bessel zero is only a necessary first condition.

## Independent replay

Exact SymPy certificate in the low-degree branch and exact rational normalized finite moments with numerical comparison only for the displayed analytic limits (30 parity/degree checkpoints; theorem is proved by the summable majorants above).
```python
import sympy as s
from math import factorial,comb
from fractions import Fraction as F
import mpmath as mp
v,b,c,d=s.symbols('v b c d')
L=lambda p:sum(a*s.factorial(k[0]) for k,a in s.Poly(p,v).terms())
q=v-1;h=v*(b+c*v+d*v*v)
M=lambda m:s.expand(sum(s.factorial(m)/(s.factorial(k)**2*s.factorial(m-2*k))*L(h**k*q**(m-2*k)) for k in range(m//2+1)))
sol=s.solve([M(2),M(3)],[b,c])
assert sol=={b:6*d-s.Rational(2,3),c:s.Rational(1,12)-6*d}
A=s.expand(M(4).subs(sol)*s.Rational(3,4));B=s.expand(M(5).subs(sol)*s.Rational(3,4))
assert B-40*A== -2925*d-27
assert A.subs(d,s.Rational(-3,325))==s.Rational(-5534,105625)
b0=s.solve(L(h),b)[0]
g=s.groebner([L(h**2).subs(b,b0),L(h**3).subs(b,b0)],c,d)
assert g.reduce(c**5)[1]==g.reduce(d**5)[1]==0
print('low-degree certificates',A,B,g)
def mul(p,q):
 r=[0]*(len(p)+len(q)-1)
 for i,a in enumerate(p):
  if a:
   for j,b in enumerate(q):
    if b:r[i+j]+=a*b
 return r
def powers(p,k):
 out=[[1]]
 for _ in range(k):out.append(mul(out[-1],p))
 return out
mp.mp.dps=35
def run(h,q,j):
 D=len(h)-1;d=len(q)-1;a=h[-1];b=q[-1]
 hp=powers(h,j);qp=powers(q,2*j+1)
 f=[factorial(i) for i in range(max(D*j+d, (2*j+1)*d)+1)]
 for r in [0,1]:
  z=F(0)
  for l in range(j+1):
   num=sum(x*f[i] for i,x in enumerate(mul(hp[j-l],qp[2*l+r])))
   z+=F((factorial(j)//factorial(j-l))**2*num,factorial(2*l+r)*a**j*b**r*f[D*j+d*r])
  z=mp.mpf(z.numerator)/z.denominator
  theta=mp.mpf(b)/(D*mp.sqrt(a));phase=mp.exp(mp.mpf(h[-2])/(a*D))
  lim=phase*(1 if D>2*d+2 else (mp.cosh(theta) if r==0 else mp.sinh(theta)/theta))
  print('D,d,j,r', D,d,j,r,'value',mp.nstr(z,12),'limit',mp.nstr(lim,12),'error',mp.nstr(abs(z-lim),5))
for h,q in [([0,0,0,2,1],[-1,1]),([0,0,0,2,-1],[-1,1]),([0,0,0,0,2,1],[-1,1]),([0,0,0,0,0,1,1],[-2,0,1]),([0,0,0,0,0,0,1,1],[-2,0,1])]:
 for j in [12,32,64]:run(h,q,j)

```
