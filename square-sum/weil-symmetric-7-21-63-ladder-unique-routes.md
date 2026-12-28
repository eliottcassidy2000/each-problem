# Exact symmetric three-edge route law on the 7·3^j ladder

For j≥0 let q=3^j and a=(7q−1)/2,b=a+1. Consider simple square-sum paths a→u→v→b with all vertices positive and ≤b, whose first and last edge sums are the same square. Such a symmetric route exists iff j is positive even, and is unique then:
a → (q+1)/2 → (q−1)/2 → b.
The root word is (2·3^(j/2),3^(j/2),2·3^(j/2)). Thus the previously known 6,3,6 route is the unique symmetric confined three-edge route at the first admissible rung, and 27's rung has an exact norm obstruction, not just a search failure.

Proof. Let the common outside square be x², middle square y². Then u=x²−a,v=x²−b=u−1 and y²=2x²−(a+b), i.e. y²−2x²=−7·3^j. Reduction mod3 forces x,y divisible by3 whenever j≥1, since 2 is a nonsquare mod3. Dividing by9 repeatedly excludes all odd j. For j=2k, write x=3^k X,y=3^k Y: all factors follow by the same argument. Endpoint confinement gives x²≤a+b=7q, while y²>0 gives x²>7q/2. Hence 7/2<X²≤7, forcing |X|=2, |Y|=1. Positive interior vertices require q>1. For q=1, v=0. For q≥9 the displayed interior vertices are positive and distinct from one another and both endpoints. This proves the classification.

More generally every prime p for which 2 is a quadratic nonresidue has even valuation in 7q, by exactly the same norm descent. This is the mod-eight signed-table obstruction for p≡3,5 mod8 (classical quadratic reciprocity), here applied to literal symmetric square contacts, not to the full Collatz orbit.

For unrestricted three-edge confined paths the census begins j=0,...,8 with counts 0,0,1,0,1,0,1,4,5. For j=7, one asymmetric root word (98,64,99) joins 7654→1950→2146→7655. The norm equal-outer-square obstruction is therefore genuinely narrower than arbitrary route existence. Replay:
```python
from math import isqrt
counts=[]
for j in range(9):
 q=3**j;a=(7*q-1)//2;b=a+1
 C=[];symmetric=[]
 for x in range(1,isqrt(a+b)+1):
  u=x*x-a
  if not 1<=u<=b or u in (a,b): continue
  for z in range(1,isqrt(2*b)+1):
   v=z*z-b
   if not 1<=v<=b or v in (a,b,u): continue
   y=isqrt(u+v)
   if y*y==u+v:
    C.append((x,y,z))
    if x==z:symmetric.append((x,y,z))
 counts.append(len(C))
 assert len(symmetric)==int(j>0 and j%2==0)
assert counts==[0,0,1,0,1,0,1,4,5]
```

Scope: the exact symmetric path classification and finite unrestricted census; no claim of ordinary Collatz convergence or Chan–Pak equivalence.