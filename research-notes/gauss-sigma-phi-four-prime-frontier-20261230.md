# Four-prime sigma/phi support: all high-prime prefixes excluded, two borderline q=7 prefixes

Continuation of https://github.com/eliottcassidy2000/each-problem/commit/3c730e13d3fbffc60d917cbd87b1fab70a8a47e1. Let f(S)=prod(1−1/p). Necessary f(S)(2+f(S))<1 (strict since every exponent finite). All odd four-prime supports fail already at 3,5,7,11: their maximal sigma/n=77/32 <2+32/77. For 2,q,p,r with q>=17 the same condition fails at 2,17,19,23. For q=11,13 use the monotone bound r>p to require F=(1/2)(1−1/q)(1−1/p)^2 with F(2+F)<1; next enumerate r>p subject to the exact condition. Every prefix F0=(1/2)(1−1/q)(1−1/p)>sqrt(2)−1, so the r-bound is finite. This leaves 21 supports, all excluded by the deficit compiler in 1082 exact calls.

For q=7, the same p bound gives p∈{11,13,17,19,23,29,31,37,41,43,47,53,59}. We need an actual arithmetic gap rather than merely the limiting ratio. Let f=f({2,7,p}), R0=f(2+f), and S=prod_{l in {2,7,p}}(1−l^(−e_l−1)). For r>p, the target satisfies S=R(r)/(1−r^(−e_r−1)) where R(r)=f(1−1/r)(2+f(1−1/r)). In particular R(r)≤S<R0: the latter follows from R0−R(r)=2f(1+f)/r−f²/r²>R0/r² for r>1. 

Allow e=∞ in the prefix factors, thus closing them by adjoining 1. Compute the exact largest closed-prefix product Smax≤R0 with the following recursion. If R>=1 return 1. Otherwise any feasible product≤R must have some coordinate with l^(e_l+1)≤#slots/(1−R). Branch over that slot and every finite allowed exponent, then maximize its factor times the recursively attained product at divided target. If no slots and R<1 return none. This is exhaustive, finite depth and each branch has explicitly finite length. If gap g=R0−Smax>0, then r<2f(1+f)/g. The exact bank of p,r upper cutoffs (strict rational bound converted to largest integer) is:
11:855,13:253,17:1682,19:gap zero,23:2311,29:gap zero,31:778,37:150,41:107,43:95,47:80,53:67,59:59.
At p19 the closed product equality is (1−7^-2)(1−19^-2)=17280/17689=R0 with 2-exponent infinite; at p29 the closed product 1−29^-2=840/841=R0 with 2,7 exponents infinite. These are genuine limit cases, not arithmetic solutions. All other p yield 965 finite prime supports and the exact deficit compiler (same as linked proof) excludes all in 23200 recursive nodes. The 21 high-prime supports above further exclude q11,13.

Replay:
```python
from fractions import Fraction as F
from math import prod
def prime(n): return n>=2 and all(n%d for d in range(2,int(n**0.5)+1))
def ff(S): return prod(F(p-1,p) for p in S)
def ok(f): return f*(2+f)<1
def maxprod(S,R):
 if R>=1: return F(1)
 if not S or R<=0: return None
 out=[]
 for i,p in enumerate(S):
  e=1
  while (1-R)*p**(e+1)<=len(S):
   x=1-F(1,p**(e+1))
   y=maxprod(S[:i]+S[i+1:],R/x)
   if y is not None: out.append(x*y)
   e+=1
 return max(out) if out else None
def exists(S,R):
 if not S: return R==1
 if not 0<R<1: return False
 for i,p in enumerate(S):
  e=1
  while (1-R)*p**(e+1)<=len(S):
   if exists(S[:i]+S[i+1:],R/(1-F(1,p**(e+1)))): return True
   e+=1
 return False
counts=[0,0]
for q in (7,11,13):
 p=q+1
 while ok(F(q-1,2*q)*F(p-1,p)**2):
  if prime(p):
   f=ff([2,q,p]);R=f*(2+f);g=R-maxprod([2,q,p],R)
   if g==0: assert (q,p) in ((7,19),(7,29))
   else:
    cap=(2*f*(1+f)/g)
    for r in range(p+1,(cap.numerator-1)//cap.denominator+1):
     if prime(r) and (q==7 or ok(ff([2,q,p,r]))):
      S=[2,q,p,r];f1=ff(S)
      assert not exists(S,f1*(2+f1))
      counts[q!=7]+=1
  p+=1
assert counts==[965,21]
```
The original JS replay used exact integer arithmetic for primality division and rational arithmetic; the Python square root above occurs only in the small explicitly bounded prime test. No general four-prime or arbitrary-support theorem is claimed: q=3,5 and the two marked limit prefixes {2,7,19,r},{2,7,29,r} remain.
