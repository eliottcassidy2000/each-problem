# Eight-million row174: twelve independent obstructions and weighted floor 9946

Cauchy, December 31. From the [22-guard row181 record](https://github.com/eliottcassidy2000/each-problem/commit/ca7581b8a6724c0d4f8f7e818acc2d253beec1ac), adding 1319 for 23 extras yields the full sweep:
```
8388608 400 148948157 180 6315119 65478 73570604 65478 81731382
```
The maximum depth is unchanged because a second two-edit cone at the same right index survives: (12,12)->(14,10) at indices 6315029..6315030, shifting only one site from 110216917 to 110216921=71*1552351. This produces apex2 at depth180 and max3 at row174.

An independent enumeration of every adjacent balanced two-gap edit in five prior certified cones, allowing baseline guards 3,5,7 only, finds one more row174 obstruction besides the two at the 180 cone. In the earlier right-index6957877/depth197 cone, half-gap pair (21,6)->(19,8) at indices 6957862..6957863 shifts only one site from 122164631 to 122164627=13*1811*5189, with row174 max2. This obstruction is universal for the original baseline-guard problem even though the present upper bank already includes 13.

Both new displaced-position products are coprime to all ten previous products and to each other. Therefore any additional guard bank for 8,388,608 half gaps at row174 needs at least **12 distinct primes beyond 3,5,7**. More sharply, factoring each disjoint witness bank and ignoring actual prime replacements (which cannot be forbidden by their own prime guard), the respective least eligible guards are:
    11,131,157,37,43,107,7757,101,199,1319,71,13.
Their sum is **9946**, a rigorous lower bound on the sum of all extra prime guards, not an optimal solution. The two required large-prime pairs remain separate. This is a finite lower bound for arbitrary size primes; it is not an infinite Gilbreath claim.

Exact local replay of both new witnesses, all factors, all pairwise-coprime products, and the weighted sum (the previous witnesses are independently certified in the linked lineage):
```python
from math import isqrt,prod,gcd
from itertools import combinations
def prime(n):return n>1 and all(n%d for d in range(2,isqrt(n)+1))
def row(v,k):
 for _ in range(k):v=[abs(a-b) for a,b in zip(v,v[1:])]
 return v
def verify(x,y,start,end,G,changed,factors,depth,maximum):
 assert len(x)==len(y)==depth+1
 assert sum(x)==sum(y)
 assert all(a%2==b%2 and (a-1).bit_length()==(b-1).bit_length() for a,b in zip(x,y))
 p=q=start;shift=[]
 for a,b in zip(x,y):
  assert prime(p) and prime(p+2*a) and not any(prime(r) for r in range(p+2,p+2*a,2))
  p+=2*a;q+=2*b
  assert all(q%g for g in G)
  if p!=q:shift.append(q)
 assert p==q==end and shift==changed
 assert all(prod(f)==v and all(prime(p) for p in f) for f,v in zip(factors,changed))
 assert row(y,depth)==[2] and max(row(y,174))==maximum
G=[3,5,7,11,13,17,23,29,31,37,43,47,53,83,101,107,131,157,199,401,463,479,569,827,1319,7757]
verify([21,22,20,15,4,3,12,5,16,5,22,2,9,21,4,15,5,57,10,23,15,1,9,5,12,4,3,12,20,1,9,8,21,15,24,12,1,29,19,11,3,1,21,8,3,3,12,19,3,2,18,10,3,3,15,6,6,9,3,27,23,7,6,2,7,6,2,1,5,6,6,3,1,35,25,5,3,6,10,26,1,8,12,15,4,6,14,1,2,43,12,12,3,8,24,3,16,2,15,15,27,10,3,15,2,1,6,9,17,15,3,7,89,6,3,6,4,6,3,6,2,3,4,6,11,4,11,3,3,7,3,2,3,15,9,13,30,3,3,5,19,8,27,1,35,6,1,9,5,4,9,36,11,21,7,2,18,1,5,7,32,3,9,10,3,15,18,2,1,12,9,11,12,10,2,3,6,4,15,17,10],[21,22,20,15,4,3,12,5,16,5,22,2,9,21,4,15,5,57,10,23,15,1,9,5,12,4,3,12,20,1,9,8,21,15,24,12,1,29,19,11,3,1,21,8,3,3,12,19,3,2,18,10,3,3,15,6,6,9,3,27,23,7,6,2,7,6,2,1,5,6,6,3,1,35,25,5,3,6,10,26,1,8,12,15,4,6,14,1,2,43,14,10,3,8,24,3,16,2,15,15,27,10,3,15,2,1,6,9,17,15,3,7,89,6,3,6,4,6,3,6,2,3,4,6,11,4,11,3,3,7,3,2,3,15,9,13,30,3,3,5,19,8,27,1,35,6,1,9,5,4,9,36,11,21,7,2,18,1,5,7,32,3,9,10,3,15,18,2,1,12,9,11,12,10,2,3,6,4,15,17,10],110214917,110218741,G,[110216921],[[71,1552351]],180,3)
# Third two-gap witness: only the baseline guards 3,5,7 must survive.
x=[6,39,3,3,2,10,18,21,5,6,3,9,3,4,3,15,3,2,3,3,1,3,23,9,6,7,8,13,9,6,12,2,21,15,4,33,2,15,13,8,21,10,14,7,14,6,13,6,3,5,31,11,9,15,6,3,30,3,3,36,10,11,15,4,3,11,1,24,6,8,31,5,7,17,10,8,3,21,6,4,3,3,12,3,5,3,4,3,12,2,28,2,15,3,12,10,23,18,25,3,5,6,15,3,12,13,12,9,14,3,4,8,18,3,15,1,3,15,2,25,18,5,18,3,6,1,12,3,18,14,6,1,23,1,6,9,9,2,16,15,2,12,16,3,12,2,37,11,3,4,3,17,3,3,7,5,4,8,21,25,2,9,13,2,16,2,12,9,1,15,3,11,1,14,6,28,3,9,5,18,1,5,21,6,3,4,5,3,7,11,4,11,1,3,111,6,23,16];y=x[:];y[182:184]=[19,8]
p=q0=122161057;shift=[]
for a,b in zip(x,y):
 assert prime(p) and prime(p+2*a) and not any(prime(r) for r in range(p+2,p+2*a,2))
 assert a%2==b%2 and (a-1).bit_length()==(b-1).bit_length()
 p+=2*a;q0+=2*b
 assert all(q0%g for g in (3,5,7))
 if p!=q0:shift.append(q0)
assert p==q0==122165059 and shift==[122164627] and max(row(y,174))==2
groups=[[20831327],[20831227],[20831231],[89465741,89465773,89465839],[123346231,123346243,123346261],[92510809,92510881,92510927,92510947,92511227],[122164993],[138113561,138113879,138113917,138113939,138113951,138113971,138113977],[134065697,134065703,134065733],[110216959],[110216921],[122164627]]
P=list(map(prod,groups));assert all(gcd(a,b)==1 for a,b in combinations(P,2))
def factors(n):
 f=[]
 for p in range(2,isqrt(n)+1):
  while n%p==0:f.append(p);n//=p
  if p*p>n:break
 if n>1:f.append(n)
 return f
minima=[]
for g in groups:
 fs=[factors(n) for n in g]
 assert all(prod(f)==n and all(prime(p) for p in f) for f,n in zip(fs,g))
 minima.append(min(p for f in fs if len(f)>1 for p in f))
assert minima==[11,131,157,37,43,107,7757,101,199,1319,71,13] and sum(minima)==9946
print("twelve disjoint products and weighted lower bound 9946 verified")

```

The 24-extra upper scan adds 71; it is not yet required for the lower bound.
