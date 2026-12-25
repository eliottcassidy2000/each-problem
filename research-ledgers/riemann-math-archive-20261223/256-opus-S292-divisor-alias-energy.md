# Transfer 256 — exact divisorial alias energy and the geometric Fourier bridge

Source: [Opus S292](https://github.com/eliottcassidy2000/math/commit/2d4143c85723c9923d1cb33a09433c677f6456a6), THM-755. The archived Lean code instantiates the norm-of-integral and integration-by-parts bounds on interval-family Fourier coefficients and composes the finite positive-frequency sum. The source explicitly leaves the geometric alias/autocorrelation bridge in prose. Below is a direct proof of that bridge, and an exact divisor transform of its frequency average. No fresh Lean build or machine-formalization claim is made.

## Fourier bridge without a pointwise Poisson assertion

Let F=1_G on the circle, G a finite disjoint interval union, and mu=integral F. For v>=1 define
N_v(x)=sum_{j=0}^{v-1} F((j+x)/v), x in [0,1).
The lth Fourier coefficient of N_v/v equals c_(lv): substitute t=(j+x)/v on each interval, using integer l and exp(2 pi i l j)=1. Since N_v/v is a bounded step function, ordinary L² Parseval directly proves
disc_v=sum_{l !=0}|c_(lv)|²=integral (N_v/v-mu)^2.
Thus the positive-frequency bound in Lean applies to the physical grid variance by doubling the bound and taking the nonnegative limit. This avoids any question of pointwise convergence of the Fourier series at interval endpoints. Disjointness is needed to identify the interval-family integral with an indicator rather than a multiplicity function; endpoints themselves are irrelevant a.e.

The same variance has a finite rational form. Write signed endpoints (x_i,e_i), e_i=+1 for starts and -1 for ends, sum e_i=0. For a.e. x, the count on [a,b] is ceil(vb-x)-ceil(va-x). Therefore N_v-vmu=sum_i e_i {v x_i-x}. The elementary sawtooth correlation (integrate a split linear function on two intervals)
integral_0^1 ({y}-1/2)({y+t}-1/2)dy = B2({t})/2,
B2(z)=z²-z+1/6,
gives
W(v)=v² disc_v=(1/2)sum_ij e_i e_j B2({v(x_i-x_j)}).
For rational endpoints x_i=j_i/D, W is exactly D-periodic (set W(0)=0, which agrees with the signed expression). No truncation or Fourier numerical error remains.

## Divisor transform

For every divisor m of the common denominator D, read the clock v=(D/m)k, k modulo m. Define
```
E(d) = sum_{r mod d}(sum_{i:j_i=r mod d} e_i)^2,
A(m) = (1/m) sum_{k mod m} W((D/m)k).
```
Then
```
12 m² A(m) = sum_{d|m} J_2(d) E(d).
J_2(d)=d² product_{p|d}(1-1/p²).
```
Proof: for an endpoint pair with difference delta=j_i-j_j, order h=m/gcd(m,delta), the uniform k-average of B2({k delta/m}) is 1/(6h²) by the elementary Bernoulli sum over h residues. Therefore 12m²A(m)=sum_ij e_i e_j gcd(m,delta)². Expand gcd²=sum_{d|gcd} J_2(d), and regroup congruent pairs to obtain E(d). All contributions are nonnegative. This is a named boundary-aggregation energy, not unsigned endpoint frequency.

The transform is reversible by Möbius inversion:
```
J_2(m) E(m) = 12 sum_{d|m} mobius(m/d) d² A(d).
```
Thus the full divisor-average register determines exactly the corresponding signed bucket energies. It does not determine the complete arrangement of endpoints or every individual W(v).

For units k modulo m, define U(m)=mean W((D/m)k) over gcd(k,m)=1. Reduction of units modulo the pair order h is uniform; inclusion-exclusion gives
```
mean_{u unit mod h} B2(u/h) = (-1)^omega(h) rad(h)/(6h²)
U(m) = (1/12) sum_ij e_i e_j (-1)^omega(h)rad(h)/h².
```
Here h=1 has rad=1, omega=0. Alternatively grouping every k by its order yields m A(m)=sum_{d|m} phi(d) U(d), inverted by
phi(m) U(m)=sum_{d|m} mobius(m/d) d A(d).
Consequently every conductor-gcd average can be computed by divisors, without enumerating the D residues. This is especially useful when the common rational denominator is enormous. A(m) and U(m) are different quantities; neither is the maximum residue error.

## Four actual core examples

The source's four cores give the following exact average unnormalized count variance (the decimals are just summaries; the replay prints fractions).

| Core | D | A(D) all residues | U(D) units |
|---|---:|---:|---:|
| 1..12 | 388080 | 1.99036049666 | 1.93877505006 |
| 1..11,13 | 70070 | 0.66641295991 | 0.65839466656 |
| 2..12,14 | 388080 | 2.40974718482 | 2.08578896145 |
| 1,10,21,24,56,65,77,135,219,265,335,367 | 1439877234715920 | 48.33315067717 | 36.50837768804 |

The denominator includes singleton coordinates, but their opposite jumps cancel, so the formula is insensitive to them. Positive component counts are 12,4,14,278 respectively. The last average was obtained with divisor and endpoint sums, not a 1.4-quadrillion phase enumeration. In particular no universal average <=r/6 bound follows (the loose and spread cores exceed it). The unit conditional average can be strictly different even on the same physical core.

## Replay

6,304 exact controls: random binary cell boards on D=2..40, verifying all divisor means, unit means in both forms, and inversion; 24 additional actual-core residue and physical-grid checks. Python standard library.

```python
from fractions import Fraction as F
from math import gcd,lcm,isqrt
from collections import Counter
from random import Random
def primes(n):
 p=2;out=[]
 while p*p<=n:
  if n%p==0:
   out.append(p)
   while n%p==0:n//=p
  p+=1
 if n>1:out.append(n)
 return out
def divs(n):
 return sorted({d for j in range(1,isqrt(n)+1) if n%j==0 for d in (j,n//j)})
def mob(n):
 ps=primes(n)
 return 0 if any(n%(p*p)==0 for p in ps) else (-1)**len(ps)
def phi(n):
 z=n
 for p in primes(n):z=z//p*(p-1)
 return z
def J2(n):
 z=n*n
 for p in primes(n):z=z//(p*p)*(p*p-1)
 return z
def energy(J,d):
 C=Counter()
 for j,e in J:C[j%d]+=e
 return sum(z*z for z in C.values())
def W(J,D,v):
 C=Counter()
 for j,e in J:C[v*j%D]+=e
 h=sum((x or D)*e for x,e in C.items());prev=0;z=0
 for x,e in sorted(C.items()):
  if not x:continue
  z+=(x-prev)*h*h;prev=x;h+=D*e
 z+=(D-prev)*h*h
 return F(z,D**3)
def avg(J,m):
 return F(sum(J2(d)*energy(J,d) for d in divs(m)),12*m*m)
def unitavg(J,m):
 z=F(0)
 for a,s in J:
  for b,t in J:
   d=m//gcd(m,a-b);r=1
   for p in primes(d):r*=-p
   z+=F(s*t*r,d*d)
 return z/12
rng=Random(292);checks=0
for D in range(2,41):
 for _ in range(10):
  f=[rng.randrange(2) for j in range(D)]
  J=[(j,f[j]-f[j-1]) for j in range(D) if f[j]!=f[j-1]]
  for m in divs(D):
   assert avg(J,m)==sum(W(J,m,k) for k in range(m))/m
   vals=[W(J,m,k) for k in range(m) if gcd(k,m)==1]
   assert unitavg(J,m)==sum(vals)/len(vals)
   assert unitavg(J,m)==sum(mob(m//d)*d*avg(J,d) for d in divs(m))/phi(m)
   assert 12*sum(mob(m//d)*d*d*avg(J,d) for d in divs(m))==J2(m)*energy(J,m)
   checks+=4
print('exact identities',checks)
def good(V):
 I=[(F(0),F(1))]
 for w in V:
  K=[];i=j=0;J=[(F(14*k+1,14*w),F(14*k+13,14*w)) for k in range(w)]
  while i<len(I) and j<len(J):
   a,b=I[i];c,d=J[j]
   if max(a,c)<=min(b,d):K.append((max(a,c),min(b,d)))
   if b<=d:i+=1
   else:j+=1
  I=K
 return I
def discrepancy(I,v):
 E=Counter({F(0):0,F(1):0});mu=sum(b-a for a,b in I);N=0
 for a,b in I:
  w=v*(b-a);N+=w.__floor__();x=v*a%1;y=x+w%1
  if y>=1:N+=1;y-=1
  E[x]+=1;E[y]-=1
 last=F(0);d=F(0)
 for x,k in sorted(E.items()):
  d+=(x-last)*(F(N,v)-mu)**2;N+=k;last=x
 return d
for V in (list(range(1,13)),list(range(1,12))+[13],list(range(2,13))+[14],[1,10,21,24,56,65,77,135,219,265,335,367]):
 I=good(V);D=lcm(*(x.denominator for ab in I for x in ab));J=[(int(x*D),s) for a,b in I for x,s in ((a,1),(b,-1))]
 # divisor enumeration via factorization, not sqrt(D) for large D
 def divs(n):
  ds=[1]
  for p in primes(n):
   temp=ds[:]
   while n%p==0:n//=p;temp=[d*p for d in temp];ds+=temp
  return sorted(ds)
 A=avg(J,D);U=unitavg(J,D)
 print(V,'D',D,'r',sum(a<b for a,b in I),'all',A,float(A),'units',U,float(U))
 # Check residue periodicity and exact Bernoulli equivalence by independent function
 for v in (1,2,7,13,24,99):
  assert W(J,D,v)==v*v*discrepancy(I,v)==W(J,D,v+D)
  checks+=1
print('total',checks)

```

## Connections

- [KPS S116m11, eigenvector projection](https://github.com/eliottcassidy2000/math/commit/32da9487cc0fc29c039a3ec817dfddc54122fef1): the archive asks which information survives projection. Here exactly the signed class-sum norm survives a divisor view; no octonion identification or Jordan-block interpretation is inferred.
- [Opus S71v, Möbius gradient](https://github.com/eliottcassidy2000/math/commit/7ca3a6d5eda3fbd31c94f3c5cbc1a1f201f63e42): the gradient is a signed register, unlike a scalar node label. Here start/end signs are indispensable and the inversion on the divisor lattice is literal.
- [Klein S70, heptagon Ramanujan moments](https://github.com/eliottcassidy2000/math/commit/41c77d5b33225a5d19cc5bf98476de0fb3a17530): unit averaging is not the full ring average; our unit Bernoulli multiplier is a signed rad(h), rather than a Ramanujan exponential moment.
- Peer [matched-arc reflection penalty](https://github.com/eliottcassidy2000/each-problem/commit/3901f278b3b31a4216185e6b73771cfd5822edc8) bounds individual residue errors by retaining matched arcs; the present mean keeps a different invariant, the signed bucket energy. Neither replaces the other.
- [Abstract structures](https://github.com/eliottcassidy2000/abstract-structures): signed endpoint quotient -> hierarchical norm. [Translations](https://github.com/eliottcassidy2000/translations): physical grid variance, L² spectral alias, and finite periodic Bernoulli expression are exactly equal; divisor means invert to E but not to the endpoint names. [Numerology](https://github.com/eliottcassidy2000/numerology): factor 12 here arises by 2 from correlation and 6 from Bernoulli normalization, not a proof of a separate twelvefold symmetry.

Next: can actual runner endpoints enforce a uniform bound on particular divisor energies or a higher moment of W, rather than an average alone? The general LRC and the formal Lean bridge remain separate open tasks here.
