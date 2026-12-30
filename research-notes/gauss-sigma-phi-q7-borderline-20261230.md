# Closing the {2,7,19,r} abundance corner

Follow-up to https://github.com/eliottcassidy2000/each-problem/commit/49b14257445122a5dad52c5c81c2ada5ff1e8a6e. The equation is sigma(n)-2n=phi(n), with distinct prime support.

For prefix {2,7,19}, the exact closed-product equality occurs with 7 and 19 exponents both 1 and 2 exponent infinite. Apply the same maxprod recursion but enforce exponents at least 2 for one of those slots. For 7 exponent>=2 the maximum closed product <=R0 is 31/32, gap 4601/566048 and r<=140. For 19 exponent>=2 the maximum is 765/784, gap 45/40432 and r<=1025. The unrestricted fixed-support deficit compiler on all primes 19<r<=1025 excludes all 164 supports in 4438 nodes, so only both exponents equal1 remains.

Write X=2^(a+1) and d>=1 the r-exponent. For both exponents equal1, divide the exact equation by the prefix limiting product to obtain
 (1−1/X)(1−r^(-d-1))=1−187/(160r)+27/(160r²),
 hence X[(187r−27)r^(d−1)−160]=160(r^(d+1)−1).
For d=1, cancel r−1 to get 187X=160(r+1), impossible modulo5 since X is a power of2. For d>=2 the integer J=187X−160r equals
 (4320r^d+25600r−29920)/[(187r−27)r^(d−1)−160].
It is strictly >23 for every r>=23. It is strictly <24 if d>=3 or r>=157, as the denominator times 24 minus the numerator is r^(d−1)(168r−648)−25600r+26080>0 in either range. Remaining d=2, primes 23<=r<157 have no integral X (direct small divisibility replay). This closes the complete p19 branch, all exponents and all r.

For prefix {2,7,29} with 29 exponent>=2, the constrained maximum product is 76725/76832, gap 13155/64615712, so r<=5747. The exact unrestricted compiler on 746 supports (42708 nodes) finds no solution. It remains to treat 29 exponent1. Here X=2^(a+1), Y=7^(b+1) and
(1−1/X)(1−1/Y)(1−r^(-d-1))=1−41/(35r)+6/(35r²).
With P=XY, S=X+Y−1, the d=1 identity simplifies to 35S(r+1)=41P, impossible modulo5. For d>=2, clearing denominators gives 35(P−S)(r^(d+1)−1)=P(35r²−41r+6)r^(d−1), implying r≡1 mod5 and r|(X−1)(Y−1). That last two-exponent branch remains; indeed r>5747 by the unrestricted finite replay. No full four-prime classification.

Standalone exact replay for all bounded components (same general compiler, with per-coordinate lower bounds):
```python
from fractions import Fraction as F
from math import prod,isqrt
def prime(p): return p>=2 and all(p%d for d in range(2,isqrt(p)+1))
def maxprod(S,R):
 if R>=1: return F(1)
 if not S or R<=0:return None
 out=[]
 for i,(p,e0) in enumerate(S):
  e=e0
  while (1-R)*p**(e+1)<=len(S):
   x=1-F(1,p**(e+1)); y=maxprod(S[:i]+S[i+1:],R/x)
   if y is not None:out.append(x*y)
   e+=1
 return max(out) if out else None
def has(S,R):
 if not S:return R==1
 if not 0<R<1:return False
 for i,p in enumerate(S):
  e=1
  while (1-R)*p**(e+1)<=len(S):
   if has(S[:i]+S[i+1:],R/(1-F(1,p**(e+1)))):return True
   e+=1
 return False
for p,b,c,m,cap in [(19,2,1,F(31,32),140),(19,1,2,F(765,784),1025),(29,1,2,F(76725,76832),5747)]:
 f=F(3*(p-1),7*p);R=f*(2+f)
 assert maxprod([(2,1),(7,b),(p,c)],R)==m
 K=2*f*(1+f)/(R-m)
 assert (K.numerator-1)//K.denominator==cap
for p,cap in [(19,1025),(29,5747)]:
 for r in range(p+1,cap+1):
  if prime(r):
   S=[2,7,p,r];f=prod(F(l-1,l) for l in S)
   assert not has(S,f*(2+f))
for r in range(23,157):
 if prime(r): assert 160*(r**3-1)%((187*r-27)*r-160)!=0
```
Independent BigInt JS replay completed the 910 support checks plus the d=2 small exceptional bank. The q3,5 branches from the previous proof also remain.
