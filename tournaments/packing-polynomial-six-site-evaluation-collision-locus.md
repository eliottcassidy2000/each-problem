# Transfer 1122 — exact six-site evaluation collision locus
Source: https://github.com/eliottcassidy2000/math/commit/c80da56a61adf08a354e361b5f87daef89559c62 (S19h).

Use P_T(z) counting vertex-disjoint **named simple directed odd cycles**, including pentagons. The standard Rédei–Berge identity is H(T)=P_T(2). At six vertices P=1+az+bz²; a=c3+c5 and b=number of disjoint directed triangle pairs. This fixes the archive's conflation with triangle-only counts. At n≤5 every nonzero evaluation determines P, but not T. At n=6 the possible positive evaluation collisions are exactly

**1/2, 2/3, 1, 5/3, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14.**

In particular 11,12,13, and every integer ≥15 already distinguish every six-site polynomial; two evaluation points are not necessary for this finite bank. Every irrational nonzero real evaluation also distinguishes the quadratic bank. The first alias at z=2 has P=1+4z versus 1+2z+z²; both H=9. The collision extends to every order ≥6 by ordinal singleton padding. The triangle-only independence polynomial is a distinct object.

Exact reproducible census: encode arc i→j (i<j) by the corresponding bit in lexicographic pair order. For every mask 0..32767, run the following Python pseudocode (valid Python with itertools.combinations imported).

```python
from itertools import combinations
from fractions import Fraction
n=6; pairs=list(combinations(range(n),2)); bank={}
for mask in range(1<<len(pairs)):
 A=[[0]*n for _ in range(n)]
 for k,(i,j) in enumerate(pairs): A[i][j]=(mask>>k)&1; A[j][i]=1-A[i][j]
 c=[0]*(1<<n)
 for i in range(n):
  def dfs(last,s,l):
   if l>=3 and l%2 and A[last][i]: c[s]+=1
   for j in range(i+1,n):
    if not (s>>j)&1 and A[last][j]: dfs(j,s|(1<<j),l+1)
  dfs(i,1<<i,1)
 a=sum(c); b=sum(c[s]*c[t] for s in range(1,1<<n) for t in range(s+1,1<<n) if not s&t)
 bank[a,b]=mask
assert len(bank)==27
bad={Fraction(c-a,b-d) for a,b in bank for c,d in bank if b!=d and Fraction(c-a,b-d)>0}
assert bad=={Fraction(x) for x in [1,2,3,4,5,6,7,8,9,10,14]}|{Fraction(1,2),Fraction(2,3),Fraction(5,3)}
```

27 coefficient pairs and witness masks (a,b,mask): [[0,0,32767],[1,0,32765],[2,0,32763],[2,1,32680],[4,0,32759],[5,0,32755],[6,0,32694],[6,1,32684],[7,0,32749],[8,0,32751],[9,0,32747],[9,1,32686],[10,2,32614],[11,0,32743],[11,1,32687],[12,0,32678],[12,1,32613],[12,2,32622],[13,1,32621],[14,1,32611],[14,2,32623],[14,4,32359],[16,0,32679],[16,1,32619],[16,2,32487],[19,1,32423],[20,1,31435]].
The finite collision proof is simply (a-c)+(b-d)z=0 for z≠0. No assertion about the unbounded real-root or SRCP conjectures.
