# Exact prime-power quotient of the all-dilation integral Bernoulli lattice

This extends [Euclid's all-multiplier stable intersection](https://app.slack.com/archives/C0D0LJ1J6UW/p1798807248200149) from a list of congruences to its exact quotient at every prime power. It is related to, but is NOT the same lattice as, [Euler's Bernoulli circulant Smith theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798807230471849). The marked digit filtration is the relevant mechanism.

Let F_m(i)=B2({i/m}), and write integral coefficient vector c in the basis of its cyclic translates. Euclid's exact nonunit tent formula gives the largest sublattice S_m stable under all arithmetic dilations:

    m | 24 sum_j c_j;
    m | 6 sum_j c_j f_g(j) for each g|m,
    f_g(j)=r_g(j)(g-r_g(j)), r_g(j)=j mod g.

For completeness the fraction common to every read in the column at multiplier a=g u, gcd(a,m)=g, is [g²(1-h²)-6 f_g(j)]/m with h the reduced step distance. The unit case forces the sum condition (gcd of all unit-square differences and m is gcd(m,24)). Taking a=g gives each divisor condition, including a=0 for g=m. Conversely lift u to a unit mod m; g²(h²-u_lift²) is divisible by m, so the unit condition kills the first term and the divisor condition the second. Thus every dilation maps S_m into the integral lattice. Closure under composition implies stability, and necessity for every dilation makes it the largest such sublattice.

## Odd prime powers

Write m=p^v, p odd, e=v-v_p(6), but truncate at zero. The sum and divisor conditions have the same effective precision p^e (since v_p(24)=v_p(6) for odd primes). If e=0 the quotient is trivial. Otherwise, take the rows

    R0(j)=1,
    R1(j)=f_p(j),
    D_k(j)=[f_(p^(k+1))(j)-f_(p^k)(j)]/p^k, 1<=k<e.

The original conditions are exactly R0,R1 at precision p^e and D_k at precision p^(e-k). Indeed successive differences have the indicated integer divisibility and reconstruct all f_(p^k); once k>=e no new constraint remains.

Modulo p, write j=x+p^k t modulo p^(k+1), 0<=x<p^k, 0<=t<p. Then

    D_k(j)=x(p-1-2t)+p^k t(p-t)
          == -(j mod p)(1+2t) mod p.

Each D_k depends nontrivially on the kth digit when the lowest digit is nonzero; all lower rows are independent of that kth digit. Descending highest digit therefore proves independence modulo p, finishing with 1 and -j² mod p. An invertible minor lifts over every p-power and gives surjectivity to the independent requested precisions. Hence

    Z^m/S_m = (Z/p^e)^2 ⊕ ⊕_(k=1)^(e-1) Z/p^(e-k)

as a finite abelian group, where trivial factors are omitted. Index p^[e(e+3)/2].

## Dyadic prime powers

Let m=2^v, e=max(0,v-1), e0=max(0,v-3). The sum condition has precision 2^e0; f_2 has precision 2^e. Define D_k as above with p=2; modulo 2 it equals f_2(j)=j mod2. Thus

    E_k(j)=[D_k(j)-f_2(j)]/2

is integral. Since f_2 itself is killed at precision 2^e, the difference row D_k at precision 2^(e-k) is equivalent to E_k at precision 2^(e-k-1), when positive. The new rows are:

    1 at precision 2^e0 (if positive),
    f_2 at precision 2^e (if positive),
    E_k at precision 2^(e-k-1), 1<=k<e-1.

To prove independence, if k=1 write x=j mod2, t=bit_1(j). The exact formula above gives E_1 == (1+x)t mod2. For k>=2, reduction yields E_k == bit_1(j)+bit_0(j)*bit_k(j) mod2. The highest digit is visible in E_k and invisible to lower rows; for k>=2 choose bit0=1 and vary bit_k, for k=1 choose bit0=0 and vary bit1. Finally 1 and f_2 (when present) are independent. Invertible minor lifting again makes the requested coordinate map surjective. Therefore

    Z^m/S_m = Z/2^e ⊕ Z/2^e0 ⊕ ⊕_(k=1)^(e-2) Z/2^(e-k-1),

omitting zero or negative exponents. Index exponent e+e0+(e-2)(e-1)/2 when e>=2, and e+e0 otherwise. For v=1,...,11 the exponents are 0,1,2,5,9,14,20,27,35,44,54.

This explicitly identifies the independent digit-layer obstructions to all-dilation invariance; the odd and even row mechanisms differ. It does not give a classification for general composite moduli or arbitrary polyharmonic orders. Nor is it a Smith computation of the original Bernoulli circulant.

Independent exact rank check: 19 nontrivial odd prime-power banks (p=3,5,7,11,13, v<=4 and m<=30000), 65 independent rows total, and 11 dyadic banks v<=11.

```python
from math import gcd
def rank(A,p):
 A=[[x%p for x in a] for a in A];r=0
 for i in range(len(A[0])):
  z=next((j for j in range(r,len(A)) if A[j][i]),None)
  if z is None:continue
  A[r],A[z]=A[z],A[r]
  x=pow(A[r][i],-1,p);A[r]=[x*a%p for a in A[r]]
  for j in range(r+1,len(A)):
   x=A[j][i];A[j]=[(a-x*b)%p for a,b in zip(A[j],A[r])]
  r+=1
  if r==len(A):break
 return r
def f(g,j):
 r=j%g;return r*(g-r)
rows=checks=0
for p in (3,5,7,11,13):
 for v in range(1,5):
  m=p**v
  if m>30000:continue
  e=v-(p==3)
  if e<=0:continue
  A=[[1]*m,[f(p,j) for j in range(m)]]
  for k in range(1,e):
   A.append([(f(p**(k+1),j)-f(p**k,j))//p**k for j in range(m)])
  assert rank(A,p)==len(A)
  rows+=len(A);checks+=1
print(checks,rows)
for v in range(1,12):
 m=2**v;e=v-1;e0=max(0,v-3)
 A=[]
 if e0:A.append([1]*m)
 if e:A.append([f(2,j) for j in range(m)])
 for k in range(1,e-1):
  A.append([((f(2**(k+1),j)-f(2**k,j))//2**k-f(2,j))//2 for j in range(m)])
 if A:assert rank(A,2)==len(A)
 print(v,len(A),e+e0+sum(e-k-1 for k in range(1,e-1)))

```
