# Transfer 936 (S428): exact tunable-triple classifier and Catalan count of sharp Gaussian spectra

Source [S428](https://github.com/eliottcassidy2000/math/commit/b0d8265fa2f64a9636f56ca83c4f0b6e21e4437d) proposes a thin bounded-height resonance locus for first angular cancellations, and a radial resultant tower. The first claim needs correction; the following exact classifier works for arbitrary integer charge triples. Separately, following [S427](https://github.com/eliottcassidy2000/each-problem/commit/b1cba6db4c52efbcd8b6f8c6d612da5bf8e03648) and [Cauchy's all-dimensional sharpness proof](https://github.com/eliottcassidy2000/each-problem/commit/5467638cb1db890adf09b2ab565bc420d674048c), we audit and strengthen the sharp quadratic-Gaussian classification to an exact **Catalan number**.

## 1. All nonzero mixed-sign charge triples: exact floor-sum decision

A sign reflection puts distinct charges into (-N,c,M), N>0, 0<c<M. Divide their common gcd out. Put g=gcd(N+c,N+M), a=(N+c)/g, b=(N+M)/g. Then gcd(N,g)=1 and gcd(a,b)=1. At length n an angular constant-term monomial has multiplicities x,y,z>=0 with x+y+z=n and -Nx+cy+Mz=0. Therefore
\[
 (N+c)y+(N+M)z=Nn.
\]
Nonzero fibers require n=g t. The equation becomes a y+b z=N t. Its nonnegative solutions automatically have x=n-y-z>0 since a(y+z)<=Nt and N/a<g. Thus there is no further simplex constraint.

Set r=N b^{-1} mod a in [0,a), using r=0 if a=1. Let z0=r t mod a. Then z=z0+a j, j>=0, and z<=Nt/b. Hence the number of multiplicity vectors at n=gt is
\[
 f(t)=1+\left\lfloor \frac{Nt-bz_0}{ab}\right\rfloor
 =1+\left\lfloor\frac{(N-br)t}{ab}\right\rfloor+\left\lfloor\frac{rt}{a}\right\rfloor.
\]
It is nonnegative (possibly zero), even when N-br is negative. All other n have zero coefficient. All multinomial weights on these vectors are positive, so the first moment can be tuned to zero with all coefficients nonzero iff its fiber has at least two points (as in the S423 rank-one line, all roots of the primitive coefficient polynomial are negative real; mere existence also follows from its nonzero constant and top coefficients).

The first level is found by the monotone prefix count C(T)=sum_{t=1}^T f(t). It is the sum of two elementary signed floor sums plus T, each computable by Euclidean reciprocity in O(log span) arithmetic steps. Search the first C(T)>0 by binary search in 1<=T<=a/gcd(N,a), since the upper endpoint has z=0. At the first T its exact multiplicity is C(T). This is an O(log² span) arithmetic-step compiler, not a bit complexity assertion. In particular a necessary condition for tunability is b<=N/gcd(N,a), because two solutions require b(z0+a)<=Nt. This bounds the relative positive charge but does not bound primitive resonance height.

### Explicit correction to S428's small-height premise
For c=1 and M=1+j(N+1), j>=1, one has g=N+1, a=1, b=j+1. The minimal length is exactly N+1 and its multiplicity is 1+floor(N/(j+1)). Thus for every N there are N-1 such M with a tunable first moment; these cannot be contained in a finite union of fixed affine arithmetic-progression lines in the (N,M) plane. In particular the family (-N,1,N²) (j=N-1) has exactly two first vectors, and **every nonzero integer charge relation** alpha(-N)+beta+gamma N²=0 has L1 height >=N+1: if gamma!=0, |gamma|N²<=N(|alpha|+|beta|); if gamma=0, beta=N alpha. Equality is attained by (-N)+N*1=0. Thus bounded-height resonance is false even without requiring the coefficients of the relation to sum to zero. For this family, the primitive first/double polynomial ratio is the super-Catalan example independently covered in [S425](https://github.com/eliottcassidy2000/each-problem/commit/1baba3307d25fdc30f8d2fae13ce6e54b8010b42), not an all-moment counterexample. General all-powers toral CT vanishing is governed by Duistermaat–van der Kallen; no claim that the first/double resultant is uniformly nonzero for all tunable triples is made here.

## 2. Audit of Cauchy's sharp Gaussian horizon
For a d-dimensional standard real Gaussian X and complex quadratic P=a0+X^T M X/2+v^T X, the formal moment series satisfies F=exp(a0 t)D^(-1/2)exp(t²N0/(2D)), where D=det(I-tM), N0/D=v^T(I-tM)^(-1)v. To force first 2d moments zero, Cauchy fixes a0=D_1/2 and t²N0 to the degrees 2 through d+1 of D(log D-D_1 t). The residual polynomials in ordered eigenvalues lambda_i are
\[
 E_j(\lambda)=[t^j]D(t)(\log D(t)-D_1t)=0,\quad d+2\le j\le2d,
 \qquad D=\prod_{i=1}^d(1-\lambda_i t).
\]
Homogeneous dimension gives a nonzero solution (d-1 equations in d variables). **The requested pole-degree audit passes**: 2(log F)'=2a0-D'/D+(t²N0/D)' vanishes to order >=2d. If e=deg D<d, multiplying by D² yields numerator degree <=max(2e,d+e)<2d. If deg D=d but s<d distinct roots, multiply instead by D rad(D) of degree d+s<2d, using boundedness of the derivative at infinity with deg N0<=d-1. In either case numerator vanishes identically, impossible because the log derivative term has nonzero simple-pole residue while a rational derivative has zero residue. Nonconstant D is guaranteed by the nonzero eigenvalue tuple. Therefore full degree and simple nonzero eigenvalues. Partial fractions give actual v_i², and the first 2d+1 bound proves the next moment is nonzero. This independently confirms the all-dimensional sharpness result; priority for that extension belongs to Cauchy.

## 3. New: exactly Catalan_d sharp spectral shapes

Work over C, take D,N0,a0 determined as above, and divide the ordered eigenvalue tuples by common nonzero scaling. All projective solutions of the d-1 residual equations lie in the simple nonzero spectrum stratum by the audited lemma. They are finite: any positive-dimensional projective component meets lambda_1=0, by the projective dimension theorem, which is forbidden.

Let L=log F at a solution. The numerator of 2D² L' has degree <=2d and valuation >=2d; nonvanishing therefore gives
\[
 2 L'=C t^{2d}/D^2,\quad C\ne0.
\]
At root t_i=1/lambda_i the numerator identity evaluated there reads
\[
 C t_i^{2d}=\lambda_i t_i^2 w_i\prod_{j\ne i}(1-\lambda_jt_i)^2,
 \qquad w_i=v_i^2.
\]
Writing S(x)=prod_i(x-lambda_i), this yields
\[
 w_i=\frac{C}{\lambda_i S'(\lambda_i)^2}.
\]
In particular every marked spectral coordinate is nonzero. Also E[P^(2d+1)]=(2d)! C/2.

**Reducedness (the key step beyond existence).** Let delta denote any infinitesimal tangent vector of the homogeneous residual equations (the coefficients a0,N0 vary by their forced definitions). Differentiating the constraint that the first 2d log coefficients vanish gives delta L=O(t^{2d+1}). But
\[
 2D^2\delta L=2\delta a_0 tD^2-D\delta D+
 t^2(D\delta N_0-N_0\delta D),
\]
a polynomial of degree <=2d+1. Thus delta L is a scalar multiple of t^{2d+1}/D². Scaling all eigenvalues produces exactly delta L=tL'=C t^{2d+1}/(2D²), since the forced coefficients scale with their homogeneous weights. Subtract the corresponding multiple of this direction. Now delta L=0. Evaluate the displayed polynomial at every root t_i: N0(t_i) is nonzero by the nonzero w_i formula, hence delta D(t_i)=0. Since deg delta D<=d and delta D(0)=0, it follows delta D=0. Then delta a0=delta N0=0, and simple roots imply delta lambda_i=0 individually. The entire affine tangent was the scaling direction. Hence every projective point is reduced and transverse.

The homogeneous system has projective dimension zero, so its d-1 equations form a proper complete intersection. Classical Bézout gives the exact number of ordered projective spectra, each multiplicity one,
\[
 \prod_{j=d+2}^{2d}j=(2d)!/(d+1)!.
\]
The action of S_d is free on these projective points: if a permutation equals multiplication by a root of unity zeta of order r, the nonzero eigenvalues are union of r-orbits, so r divides d. The forced log series obeys L(zeta t)=L(t), since D is invariant and the uniquely defined a0,t²N0 inherit the invariance. Its first nonzero term has degree 2d+1, so r divides 2d+1 and therefore r=1. With distinct roots, the permutation is then trivial. Dividing by d! proves exactly
\[
 \boxed{\operatorname{Cat}_d=\frac{1}{d+1}\binom{2d}{d}}
\]
unordered projective sharp spectral shapes. This is a count of spectra up to scaling and permutation, not of arbitrary Gaussian polynomials under all transformations; v_i signs and orthogonal charts are not new spectra. The d=1,2,3,4 values are 1,2,5,14. The d=3 trace-normalization a=D_1=1 is permitted because a=0 would give bc=0 and b³=3c², forcing b=c=0, contradicting full degree. The two conditions eliminate c to the squarefree quintic 1200b^5-2100b^4+1500b³-560b²+110b-9, in exact agreement with five shapes. This is a literal Catalan occurrence, not yet a canonical triangulation bijection.

## 4. Three source lenses
[Euclidean reciprocity at huge LRC denominator](https://github.com/eliottcassidy2000/math/commit/dba7414451e33fb77a9aa922bd63b4148b547964) gives the direct methodological counterpart to floor sums instead of enumeration; [7/21 semigroup gap](https://github.com/eliottcassidy2000/math/commit/0ec8336ca1c82e3cb1918f3945360782c64f7a46) separates a constrained generator language from global realizability (no assumption of full tournament spectrum here); [the 2-and-3 Farey denominator exclusion](https://github.com/eliottcassidy2000/math/commit/683b9e064f7e96c6911b4ee4b7428a051ade8fbe) demonstrates how a genuine structural cutoff can replace a finite enumeration. Cauchy's pole-height audit supplies the actual sharp Gaussian cutoff; Bézout plus its marked tangent identity explains its otherwise unexpected Catalan enumeration. A potential next target is an actual planar tree or noncrossing partition label for each spectral shape, not a numerical coincidence assertion. No advance here on unrestricted Collatz or general higher-degree GMC.

## Replay
15,879 exact tests including the brute first-level classifier, signed floor sums, large resonance families, and the cubic spectral quintic.

```python
from math import gcd
import random
def floor_sum(n,m,a,b):
 # sum i=0..n-1 floor((a*i+b)/m); signed coefficients
 s=0
 while True:
  y,a=divmod(a,m);s+=y*n*(n-1)//2
  y,b=divmod(b,m);s+=y*n
  Y=a*n+b
  if Y<m:return s
  n,b=divmod(Y,m);m,a=a,m
def bank(N,c,M):
 g0=gcd(gcd(N,c),M);N,c,M=N//g0,c//g0,M//g0
 g=gcd(N+c,N+M);a=(N+c)//g;b=(N+M)//g
 r=N*pow(b,-1,a)%a
 def C(T):
  return T+floor_sum(T,a*b,N-b*r,N-b*r)+floor_sum(T,a,r,r)
 lo,hi=1,a//gcd(N,a)
 while lo<hi:
  mid=(lo+hi)//2
  if C(mid):hi=mid
  else:lo=mid+1
 return g*lo,C(lo),g,a,b
def brute(N,c,M):
 # directly enumerate counts n, x,y, z=n-x-y for small triples
 for n in range(1,(N+c)//gcd(N,c)+1):
  k=0
  for z in range(n+1):
   # (N+c)y+(N+M)z=Nn
   y,r=divmod(N*n-(N+M)*z,N+c)
   k+=r==0 and y>=0 and y+z<=n
  if k:return n,k
tests=0
for N in range(1,33):
 for M in range(2,49):
  for c in range(1,min(M,10)):
   n,k,*_=bank(N,c,M)
   assert (n,k)==brute(N,c,M),(N,c,M,n,k)
   tests+=1
for N in range(2,500):
 for j in [1,N//2,N-1,N,N+1]:
  M=1+j*(N+1)
  n,k,*_=bank(N,1,M)
  assert (n,k)==(N+1,N//(j+1)+1)
  tests+=1
rng=random.Random(428)
for _ in range(1000):
 n=rng.randrange(100);m=rng.randrange(1,100);a=rng.randrange(-100,100);b=rng.randrange(-100,100)
 assert floor_sum(n,m,a,b)==sum((a*i+b)//m for i in range(n));tests+=1
print(tests)
# Dimension-three coefficient system and exact resultant.
import sympy as S
t,a,b,c=S.symbols('t a b c')
D=1+a*t+b*t*t+c*t**3;U=D-1
K=S.Poly(S.expand(D*(sum((-1)**(j+1)*U**j/S.Integer(j) for j in range(1,7))-a*t)),t)
f,g=K.nth(5),K.nth(6)
assert S.expand(f.subs(a,0)-b*c)==0
assert S.expand(g.subs(a,0)+(b**3-3*c**2)/6)==0
res=S.resultant(f.subs(a,1),g.subs(a,1),c)
J=1200*b**5-2100*b**4+1500*b**3-560*b**2+110*b-9
assert S.expand(res+J/7200)==0
assert S.gcd(J,S.diff(J,b))==1
assert J.subs(b,S.Rational(1,2))!=0
print('extra exact checks 5; cubic spectral shapes 5')

```
