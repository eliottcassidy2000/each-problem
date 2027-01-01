# Minimum integral jet banks at codimension one: the second simplex and the coupled quintic layer

Consider the [named jet map](https://github.com/eliottcassidy2000/each-problem/commit/c9bccdd0a3a8d82d64f4aad86f8d8e30b31e666d) on degree N=h+1 in d variables. Write T_k(m) for the minimum number of k-sets on m labels meeting every (k+1)-set by containment, equivalently binom(m,k) minus the maximum number of edges of a k-uniform simplex-free hypergraph. Let J_h(d) be the least number of retained derivative multi-indices giving the original integral column gcds. No hypergraph density value is assumed.

For fixed h>=4,

    J_h(d)=T_h(d)+d T_(h-2)(d-1)+O_h(d^(h-2)).

In fact for d>=4,

    J_4(d)=T_4(d)+d T_2(d-1)+d+d(d-1)+binom(d,2),
    J_5(d)=T_5(d)+d T_3(d-1)+d+d(d-1)+(d-1)binom(d,2)+d T_2(d-1).

Here T_2(m)=binom(m,2)-floor(m²/4). Thus the tetrahedron problem reappears as a second term for quintic jets after the leading simplex is subtracted. The quintic formula is exact despite a potential interaction between profiles 32, 311 and 221.

## Independence of the first two layers to leading order

Write a profile by its positive exponents; labels are always retained. For input i the only available slots are i-e_j with coefficient i_j. The gcd must equal gcd(i) separately for every i since named outputs have disjoint column blocks. Squarefree inputs give exactly T_h(d). A repeated input with any squarefree slot has profile 2,1^(h-1), and that slot has coefficient 2. Thus a slot keeping the 2 is obligatory and covers the whole input. For each location of the 2 this requires a cover by (h-2)-sets of the other d-1 labels, giving the second lower bound. Keeping all remaining smaller-support profiles suffices: inputs of support h-1 of type 3,1^(h-2) or 22,1^(h-3) have at least one singleton for h>=4, so a smaller-support slot of coefficient one exists. All lower supports are automatic. The remainder is bounded by the number of degree-h multisets of support at most h-2.

## Exact small layers

For h=4, profile 4 is forced by 5 and each 31 and 22 by 32 (both coefficients needed, since 2 and 3 are coprime). This is the entire remaining bank.

For h=5, profile 5 is forced by 6, and every 41 by 42 (coefficients 2 and 4, the former required). For fixed triple centre i in 311, inputs 3111 require T_2(d-1) singleton pairs: deleting the 3 alone cannot give gcd one. These are achievable with the within-class edges of a balanced bipartition.

Now fix an unordered pair {i,j}. At least one of its two ordered 32 jets is needed by 33. Among the d-2 jets 221 with this double pair, at most one singleton can be omitted: otherwise 2211 with those two singletons would have only even coefficients. If one 32 orientation is absent, **none** of these 221 jets can be omitted. Indeed on the input with that orientation and any singleton k, deleting the singleton would have used the absent 32; to get gcd one both the 311 (coefficient 2) and the 221 (coefficient 3) are necessary. Thus 32 and 221 together cost at least d-1 per pair.

For equality retain both orientations, and omit exactly one 221 per pair. On the first four labels let the omitted singleton be

    12→3, 23→4, 34→1, 14→2, 13→2, 24→1.

For every remaining pair omit the least label in the first four outside the pair. No triple has all three pairs pointing at its third vertex: check the four core triples, and outside the core a pair can never point at an outside label. This covers every 222. All 321 use the coefficient-one 32; 411 and 51 are covered by 41 or 5. This exhausts the partitions and allows arbitrary optimal covers in each independent layer, as claimed.

## Replay

The construction with full rather than minimal copies of the two higher simplex layers tests the lower-layer cost and every column gcd for 4<=d<=13 (50,352 columns). The independent simplex reductions above, not this test, give exact symbolic optima.

~~~python
from itertools import combinations as C
from math import gcd,comb
def compositions(n,d):
 if d==1:yield (n,);return
 for a in range(n+1):
  for b in compositions(n-a,d-1):yield (a,)+b
def chosen(r):
 a=sorted([v for v in r if v],reverse=True)
 if a in ([5],[4,1],[3,2]):return True
 if a==[2,2,1]:
  i,j=[i+1 for i,v in enumerate(r) if v==2]
  k=r.index(1)+1
  skip={(1,2):3,(2,3):4,(3,4):1,(1,4):2,(1,3):2,(2,4):1}
  return k!=skip.get((i,j),min(set(range(1,5))-{i,j}))
 if a==[3,1,1]:
  i=r.index(3)
  return len({(j-(j>i))%2 for j,v in enumerate(r) if v==1})==1
 return True  # full independent simplex covers, not claimed optimal here
t=0
for d in range(4,14):
 count=sum(chosen(r) and max(r)>=2 and r.count(1)<3 for r in compositions(5,d))
 assert count==d+d*(d-1)+(d-1)*comb(d,2)+d*(comb(d-1,2)-(d-1)**2//4)
 for a in compositions(6,d):
  retained=[]
  for j,u in enumerate(a):
   r=list(a); r[j]-=1
   if u and chosen(r):retained.append(u)
  assert gcd(*retained)==gcd(*a)
  t+=1
print(t)
~~~
