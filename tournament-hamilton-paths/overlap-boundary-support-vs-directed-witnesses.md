# Wiggly flips: the boundary support is not the witness count

In the [S20eo fiber experiment](https://github.com/eliottcassidy2000/math/commit/2b19bcc774c6307e08bd42e3bd7c85a92eaf4546) the six-vertex report has only 512 boundary fibers but a bin labelled 2304 fibers. The code increments fiber_edge_witnesses once per directed **overlap flip**, not once per distinct boundary. The per-fiber edge set is separate and does not make that counter distinct. This note gives the two observables, a compressed support formula and a complete comparison through n=6.

## Scope

Use labeled tournaments on n≥4 sites. Merge isomorphism classes with their converses. Fix two exterior labels; the boundary consists of the 2n−3 arcs incident to at least one exterior label. The interiors of its fibers are cubes of dimension binom(n−2,2). For a nonloop metagraph edge e={A,B} count:

* W(e), the number of oriented cube steps in these fibers which project to e, summing both directions.
* F(e), the number of different boundary assignments in which at least one such step exists.

For any representative T of A let k(T,B) count arcs whose reversal reaches B. If L_A counts all labeled boards in A, then

    W(e)=2 L_A k(T,B) binom(n−2,2)/binom(n,2).

Indeed the number of eligible flips is invariant under isomorphism and converse, and permutation symmetry puts the same number on every possible label pair. Reversing the step supplies the factor two.

## A four-color chart for the actual support

For each eligible arc i→j in just T, choose an unordered exterior pair disjoint from i,j and order it a→b by its actual direction. For the remaining vertices count the four types

    h=(h00,h01,h10,h11),   color(v)=(1[a→v],1[b→v]).

Let h*=(h11,h01,h10,h00): taking converse requires swapping the ordered exterior sites again, hence (x,y) goes to (1−y,1−x). Put the lexicographically smaller of h,h* into a **set** S_e for each choice. Then

    F(e)= Σ_{h∈S_e} 2·(1+1[h≠h*])·(n−2)! / ∏ h_xy!.

Every realization can be read in this way by moving its A end back to T up to converse. Conversely the two choices for the exterior direction and every assignment of a fixed histogram to the interior occur by relabeling. Both endpoints of the chosen flip remain interior. This last fact is essential: we count any witnessing interior flip, not a prescribed named flip. Distinct canonical histograms have disjoint supports.

This reduces the support read to O(n³) possible types, after one has the metagraph transitions on representatives. For several edges their common fiber count is exactly the same weighted sum on the **intersection** of the type sets. It does not require all edges to be witnessed on the same interior configuration, only under one common boundary.

## Exact comparison

At n=6, 143 nonloop edges have 176256 directed witnesses but only 24944 distinct (boundary, edge) incidences. The range of F is 40 to 328. Among the fifteen edges with W=2304 the sorted F values are

    168,188,188,192,200,208,208,228,232,248,256,296,304,304,312.

Thus even knowing that exact witness count leaves twelve different answers for visibility. On all 143 edges the complete support sets have 118 distinct values. This is not an isomorphism decoder.

The following integer replay computes the raw supports and checks the compressed formula against all of them. Bit one orients the lex pair from lower to higher label.

~~~python
from itertools import combinations,permutations
from collections import Counter,defaultdict
from math import factorial,prod
def audit(n):
 pairs=list(combinations(range(n),2));ix={e:i for i,e in enumerate(pairs)}
 B=[i for i,(u,v) in enumerate(pairs) if u and v<n-1];mask=sum(1<<i for i in B)
 full=(1<<len(pairs))-1
 C={}
 for x in range(full+1):
  if x in C:continue
  for p in permutations(range(n)):
   y=0
   for i,(u,v) in enumerate(pairs):
    a,b=p[u],p[v];j=ix[min(a,b),max(a,b)]
    y|=(((x>>i)&1)^(a>b))<<j
   C[y]=C[full^y]=x
 W=Counter();F=defaultdict(set)
 for x in C:
  for i in B:
   a,b=C[x],C[x^(1<<i)]
   if a==b:continue
   e=tuple(sorted((a,b)))
   W[e]+=1;F[e].add(x&~mask)
 def arc(x,i,j):return ((x>>ix[min(i,j),max(i,j)])&1)^(i>j)
 def hist(x,a,b):
  if not arc(x,a,b):a,b=b,a
  v=[0]*4
  for i in range(n):
   if i!=a and i!=b:v[2*arc(x,a,i)+arc(x,b,i)]+=1
  return min(tuple(v),(v[3],v[1],v[2],v[0]))
 def mult(v):return (2 if v[0]==v[3] else 4)*factorial(n-2)//prod(factorial(k) for k in v)
 G=defaultdict(set);w=Counter()
 for x in set(C.values()):
  for i,(a,b) in enumerate(pairs):
   y=C[x^(1<<i)]
   if x>=y:continue
   e=(x,y)
   w[e]+=1
   for u,v in pairs:
    if not {u,v}&{a,b}:G[e].add(hist(x,u,v))
 assert {e:sum(map(mult,G[e])) for e in G}=={e:len(F[e]) for e in F}
 print(n,len(set(C.values())),len(W),sum(W.values()),sum(map(len,F.values())))
 print('types',len(set.union(*G.values())),len(set(map(frozenset,G.values()))))
 print('2304',sorted(len(F[e]) for e in W if W[e]==2304))
 for size in (min(map(len,F.values())),max(map(len,F.values()))):
  e=next(e for e,v in F.items() if len(v)==size)
  print(e,size,W[e],G[e])
for n in (4,5,6):audit(n)
~~~
