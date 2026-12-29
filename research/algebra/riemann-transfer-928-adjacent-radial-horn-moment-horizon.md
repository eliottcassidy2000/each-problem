# S420 transfer 928: exact adjacent-radial moment horizon and a three-index formal gate

Source: [Opus S420](https://github.com/eliottcassidy2000/math/commit/5fe1ef856fbe9d248ff72db65d340a00d465ec6a), tuned first-read cancellation. The all-powers univariate Laurent constant-term theorem is classical (Duistermaat–van der Kallen); [our earlier finite exterior-root bound](https://github.com/eliottcassidy2000/each-problem/commit/832586e102b58120e04f31c0da546d9a50516287) already supplies an explicit finite horizon binom(d,N), not a new priority claim here. In particular a bare Noetherian stabilization argument in the archive does not itself tell a program when to stop, and setting the middle coefficient zero leaves a two-sided *binomial*, not a monomial. The stronger two-level gcd test remains a separate question. This report extends [Euclid's opposite-charge EGF and sharp horizon](https://github.com/eliottcassidy2000/each-problem/commit/66c78eeb1cc72b10e8b26d5ef0722c71b213ad9e) to two neutral radial powers.

## 1. Exact formal gate for two arbitrary radial exponents

Normalize the Gaussian pair so E[Z^i W^j]=1[i=j] i!, absorbing the original factors of 2 by scaling Z,W. Put S=ZW,
```
P=a Z^p+c W^q+b S^h+d S^j,
p,q positive integers, 0≤h<j.
g=gcd(p,q), r=q/g, s=p/g, L=r+s, D=pq/g.
```
Then its formal exponential moment generating function is exactly
```
M(t)=F(a^r c^s t^L, b t, d t),
F(X,Y,V)=Σ_{k,i,l≥0} (Dk+hi+jl)! X^k Y^i V^l /[(rk)!(sk)!i!l!].
```
The angular balance forces (rk,sk); the neutral powers add exactly hi+jl to the gamma weight. There is no interchange of a divergent integral with an infinite series. Write Θ_X,Θ_Y,Θ_V for Euler operators and U=DΘ_X+hΘ_Y+jΘ_V. The three literal coefficient-ratio equations are
```
[prod_(u=0)^(r−1)(rΘ_X−u) prod_(v=0)^(s−1)(sΘ_X−v)
   − X prod_(w=1)^D(U+w)] F=0,
[Θ_Y − Y prod_(w=1)^h(U+w)] F=0,
[Θ_V − V prod_(w=1)^j(U+w)] F=0.
```
Empty products are 1. These follow directly by shifting one index at a time; they are formal hypergeometric identities, not an asserted finite ODE for the diagonal after singular eliminations.

## 2. First moment reduction and an exact all-p adjacent-radial theorem

If E[P]=0, the radial part is a multiple βf(S), where f=S^h/h!−S^j/j!. It is a real nonzero polynomial, E[f]=0 and M2=E[f²]>0. Denote M3=E[f³]. If p≠q then L≥3, so E[P²]=β²M2 forces β=0, and read L gives ac=0. The sharp uniform horizon is L, with the pure opposite-charge binomial attaining it.

If p=q, the second moment can be tuned:
```
E[P²] = β² M2+2ac p!.
```
After it vanishes, the third moment is exactly
```
E[P³] = β³ [M3−3 M2 z_p],
z_p=E[f S^p]/p! = binom(p+h,h)−binom(p+j,j).
```
If β=0 the second moment already forces ac=0. Otherwise the only possible third-moment cancellation is
```
binom(p+j,j)−binom(p+h,h) = −M3/(3 M2).
```
The left side is a strictly increasing positive integer function of p≥1: its increment at p is binom(p+j,j−1)−binom(p+h,h−1)>0, with the h=0 denominator term interpreted as zero. Thus for every fixed radial pair there is **at most one candidate charge p across the whole unbounded axis**, and it is found by exact doubling/binary search. This is stronger than checking a finite range of charges.

Now suppose h=j−1. Put f=(j−S)S^(j−1)/j!. The factorial identities give
```
M2=binom(2j−2,j−1),
−M3/(3M2) = (8j−6)/(3j) · binom(3j−3,j−1).
```
Indeed in M2 the polynomial expectation reduces to j², while the bracket in M3 is j²(6−8j) after cancellation of the last two terms. Pascal gives z_p=−binom(p+j−1,j). The candidate target is strictly between two consecutive charge values p=2j−2 and p=2j−1: measured in units binom(3j−3,j−1), these values are respectively (2j−2)/j and (3j−2)/j, while the target is (8j−6)/(3j). Both inequalities follow by multiplying by 3j, and include j=1 (lower p=0 allowed for the comparison). Therefore no positive integer p can cancel the third moment.

**The sharp equal-charge horizon is 3 for every adjacent neutral radial pair, of arbitrary radial degree.** Sharpness: choose β=1, a=1 and c=−M2/(2p!), giving first two moments zero and third nonzero. Thus the earlier constant-plus-linear result is exactly the j=1 case of an all-degree theorem. This is not an assertion that the entire general Gaussian moment problem was newly proved; [Wilson's preprint](https://arxiv.org/abs/2607.23887) is the separately credited GMC(2) result.

For arbitrary 0≤h<j≤100 the exact binary-search test excludes third-moment cancellation for **every integer p≥1** (5,050 radial pairs, only 120 with negative integral target, largest first exceeding p=199). Nonadjacent powers beyond this cutoff still require a uniform proof. The exact formulas supply a finite test per radial pair, not an assumed terminating stabilization.

## 3. Independent two-level toral audit

For each d≤40,1≤N<d,1≤j<d,j≠N, compute the first potentially nonzero CT polynomial in middle coefficient a for u^(−N)(1+a u^j+u^d). The candidate is found by explicit nonnegative integer occupation counts, with first level ≤d (endpoints alone suffice). There are 19,760 patterns, 626 with a nonmonomial first coefficient polynomial. In all of those the gcd of the first and double-level polynomial is a monomial. This is exact evidence extending the archive's 10-pattern table. It is not a proof of the sharp uniform two-level conjecture for arbitrary degree. The previously proved finite exterior-binomial horizon handles all degrees with a larger budget.

Three source lenses: [small-root product criterion](https://github.com/eliottcassidy2000/math/commit/187fcda5bc19f5fcdf871f1643212f2a92b935f4), [bounded charge-count Groebner bank](https://github.com/eliottcassidy2000/math/commit/3902e949ac078794885122056ae78389da616010), [original trinomial cancellation](https://github.com/eliottcassidy2000/math/commit/a05b3b2cb7f8a5c552272d6e1aad683263487202). The peer's formal recurrence uses a linear neutral term; the current Horn coefficient array and midpoint between consecutive binomial charges preserve the actual neutral exponents.

## Exact replay
```python
from math import factorial as f,comb
cand=0; maxp=0; hits=[]
for h in range(0,101):
 for j in range(h+1,101):
  m2=comb(2*h,h)+comb(2*j,j)-2*comb(h+j,h)
  m3=f(3*h)//f(h)**3-3*f(2*h+j)//(f(h)**2*f(j))+3*f(h+2*j)//(f(h)*f(j)**2)-f(3*j)//f(j)**3
  if j==h+1:
   assert m2==comb(2*j-2,j-1)
   assert -m3*j==m2*(8*j-6)*comb(3*j-3,j-1)
  if m3>=0 or m3%(3*m2):continue
  target=-m3//(3*m2);cand+=1
  lo,hi=0,1
  z=lambda p:comb(p+j,j)-comb(p+h,h)
  while z(hi)<target:hi*=2
  while hi-lo>1:
   mid=(lo+hi)//2
   if z(mid)<target:lo=mid
   else:hi=mid
  maxp=max(maxp,hi)
  if z(hi)==target:hits.append((h,j,hi))
assert not hits
print(cand,maxp,hits)
import sympy as S
a=S.symbols('a')
def C(m,N,j,d):
 terms={}
 for l in range(m+1):
  x=N*m-d*l
  if x<0:break
  if x%j:continue
  k=x//j
  if k+l<=m:terms[k]=comb(m,l)*comb(m-l,k)
 return S.Poly.from_dict({(k,):v for k,v in terms.items()},a,domain=S.QQ)
count=0;total=0
for d in range(3,41):
 for N in range(1,d):
  for j in range(1,d):
   if j==N:continue
   for m in range(1,d+1):
    P=C(m,N,j,d)
    if P:break
   total+=1
   if len(P.terms())==1:continue
   G=S.gcd(P,C(2*m,N,j,d))
   assert len(G.terms())==1
   count+=1
print(total,count)
```
