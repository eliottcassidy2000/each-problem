# Three low bits classify all oversized equality spaces in the skew tower

The [reviewed mixed-bank capacity theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/0d4bff0d300482c144ebf7d7a5a2738170bbec7c) leaves the geometry of equality open. This proves the converse to Ramanujan's three-bit family and also counts the maximum transitive subsets **inside** each extremizing space. The key is a fixed four-variable test in cumulative-parity coordinates, independent of tower height.

Use innermost bit first. Let h=2m≥4. Among all (m+1)-dimensional linear spaces L in the singleton tower, those with a transitive subset of size 3·2^(m−1) are **exactly**

    L(U,p) = { (x, u+(p·x) 1) : x∈F₂³, u∈U },
    p∈{001,010,011,100}  (integer masks 1,2,3,4, innermost bit worth 1),

where U is any totally isotropic (m−2)-space in the last 2m−3 bits, and 1 is the all-ones vector on those bits. There are

    4 ∏_{i=1}^{m−2} (2^i+1)

such spaces. Each contains exactly **three** maximum transitive subsets. For an ordered pair of founders, the number of unequal-size optimal cross-preserving bank assignments is therefore **24** times the product without the factor 4.

## 1. No fourth active direction

Use the prefix parities of a sheet (running XOR starting at the innermost bit), ordered lexicographically. For two sheets a,b in this order the sign is (−1)^(a·b). Indeed their first differing bit i is also the first different prefix parity. The earlier sheet has a_i equal to the common preceding parity, so the twin sign exponent a_i plus the dot product strictly after i is a·b. This is the [signed bank rule](https://github.com/eliottcassidy2000/each-problem/commit/693bd79f0f31f52ddec3c179457623d2f77d35ce).

Take a reduced row-echelon basis in these parity coordinates, with pivots in increasing order. Order on L is ordinary lex order on its m+1 free coefficients: all nonpivot columns before the first differing pivot already agree. Write G for the symmetric Gram matrix of the **original sheets** of this basis, and r for its rank. Then r≥2 by dimension. Also r≤4 at equality: deleting the first basis row and column gives the suffix form of rank q from the [three-quarter theorem](https://github.com/eliottcassidy2000/each-problem/commit/40ece15ed67f93beb965cf2c4c70b2340a653f90), where equality requires q≤2, and adding back a row and column raises rank by at most two. Explicitly, for q≥3 at 3/4 density, if one half has >3/4, the other has ≥1/2, enough to choose two independent linear parts whose four patterns cannot be nested on the denser side. If both have 3/4, three independent parts give at least six retained patterns while a chain in the three-cube has size ≤4.

**Four-bit lemma (finite).** For binary symmetric 4×4 H of rank ≥2 and last lex coordinate not radical, any tournament in lex order on F₂⁴ with forward sign

    (−1)^(xᵀHy + f·(x+y)),     f∈im H,

has transitive height ≤10. An added constant just reverses every edge. The exhaustive proof below uses all 1,024 symmetric matrices before filtering; among eligible (H,f) the counts at ranks 2,3,4 are 448,3136,7168 with respective maxima 10,10,8.

Suppose the last nonradical basis vector has index ≥4 (indices start at 1). Extend its image to a basis of L/rad(L) using other basis images. Pad by arbitrary earlier basis vectors to select exactly four, still with that nonradical vector last. Their span projects onto the nondegenerate quotient, so the restricted H has rank r and the last selected coordinate is not radical. Freeze all other coefficients. Translation by the frozen vector induces precisely the displayed linear term plus a constant: its pairing on the selected span agrees with pairing against some vector of that span, by surjectivity onto the quotient. Thus f∈im H. The selected coefficients in each slice still run in lex order. Each slice holds at most 10 of 16, contradicting the required 12 on average. This proves that all basis directions beyond the third are radical.

## 2. Returning from free bits to physical bits

Let j be the **physical** position of the third pivot, starting at 1. The kernel of projection through that pivot has dimension m−2 and lies in the radical, hence is totally isotropic. Its actual sheet vectors vanish through bit j, since initial prefix parity change of coordinates is invertible on each prefix. Consequently 2(m−2)≤2m−j, so j≤4.

If j=4 the tail kernel is maximal isotropic of half the ambient tail dimension, equal to its orthogonal complement. All tails of L are orthogonal to the kernel, so the space is a direct product of a 3-space in the first four bits and this kernel. Its projection onto the first three bits has rank two. The seven possible low hyperplanes are the kernels of masks 1 through 7 in four bits. Their transitive heights are 4,4,4,4,5,5,5 (replay below), not six. Different low labels have uniform mutual arcs across the tail fibers; a transitive subset's occupied labels therefore have to be transitive. This excludes j=4.

Thus j=3 and all first three patterns occur. The tail kernel U is totally isotropic in odd dimension 2m−3. Its orthogonal complement is U plus the line of the odd all-ones vector. Hence each tail modulo U is exactly a linear functional p·x times that vector. This gives the claimed form, so far allowing all eight p.

## 3. The eight exact tests and the count

The tail dot product between two labels is (p·x)(p·y). Thus between distinct labels one may replace each tail by the **one bit** p·x. Within a single label the tail dot is constant, so the fiber is transitive in prefix-parity order or its reverse. The full induced board is obtained by replacing each of eight coarse vertices by an equally sized chain. For masks 0 through 7 the respective coarse heights are

    4,6,6,6,6,5,5,5.

At height six the omitted pairs of labels are exactly

    1: 56,47,23       2: 57,46,12       3: 67,45,13       4: 37,26,15.

Every maximum must take all six occupied fibers in full. The hyperplane of even vectors in the odd tail dimension is symplectic of dimension 2(m−2). Its Lagrangian count follows by counting a Lagrangian with a distinguished nonzero vector and reducing its perpendicular by the line of that vector: N_j(2^j−1)=(2^(2j)−1)N_(j−1), N_0=1. U and p are both read back from L.

Finally an unequal optimal two-bank pair must use the dimensions m+1 and m−1 and attain both bounds by the cited capacity proof. The large selected subset spans L since its size exceeds half of L. The small bank is forced to be its entire perpendicular, namely

    { (b p, u+b 1) : b∈F₂, u∈U }.

This is transitive: the two low labels 0,p have a uniform cross direction, each with a transitive constant-dot fiber. There are two choices of large founder and three choices of occupied support in each qualifying L. The case h=2 has just one oversized space; the three-bit formula above is only for h≥4. No claim about unrestricted tower heights is needed.

## Exhaustive finite proof (Python 3, standard library)

For the lex computation the most significant integer bit compares first, so H[0] being nonzero checks the **last** lex coordinate. The separate physical computation uses the least significant bit first. The recurrence tries every possible source and then its out-neighborhood, exact for transitive subsets.

```python
from itertools import product,combinations_with_replacement,combinations
from collections import Counter
from functools import lru_cache
def alpha(G,d,u):
 N=2**d
 out=[]
 for i in range(N):
  t=0
  for j in range(N):
   if i!=j and ((i<j)^(((G[i]&j)^(u&(i^j))).bit_count()&1)): t|=1<<j
  out.append(t)
 @lru_cache(None)
 def a(m):return 1+max((a(m&o) for i,o in enumerate(out) if m>>i&1),default=-1)
 return a((1<<N)-1)
def gen(d):
 for bits in product([0,1],repeat=d*(d+1)//2):
  H=[0]*d
  for bit,(i,j) in zip(bits,combinations_with_replacement(range(d),2)):
   H[i]|=bit<<j
   H[j]|=bit<<i
  if not H[0]:continue
  G=[0]
  for z in H:G += [x^z for x in G]
  r=len(set(G)).bit_length()-1
  if r<2:continue
  yield H,G,r
a=Counter()
for H,G,r in gen(4):
 for x in set(G):a[r,alpha(G,4,x)]+=1
assert max(u for r,u in a)==10
print(sorted(a.items()))
def wins(x,y):
 i=((x^y)&-(x^y)).bit_length()-1
 return ((x>>i)+((x&y)>>(i+1)).bit_count())%2==0
def best(z):
 @lru_cache(None)
 def a(w):
  return 1+max((a(tuple(y for y in w if x!=y and wins(x,y))) for x in w),default=-1)
 return a(tuple(z))
for dims in [2,3,4]:
 print(dims, best(range(1<<dims)))
print('third pivot at four',[(q,best([x for x in range(16) if not (x&q).bit_count()%2])) for q in range(1,8)])
print('three-bit graphs',[(p,best([x+8*((x&p).bit_count()%2) for x in range(8)])) for p in range(8)])
for p in [1,2,3,4]:
 Z=[x+8*((x&p).bit_count()%2) for x in range(8)]
 print(p, [tuple(i for i in range(8) if Z[i] not in z) for z in combinations(Z,6) if best(z)==6])
```
