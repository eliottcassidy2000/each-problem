# Sharp total size of a bidirected filling, allowing the two fillings themselves to vary

Use regular paths (nonconsecutive repeats allowed, adjacent repeats zero), with full signed boundaries including forbidden faces. See [one-hole cocycle](https://github.com/eliottcassidy2000/each-problem/commit/37778a0518ea473e6e8609f3a781c87fbfed79f1) and [single-arrow support price](https://github.com/eliottcassidy2000/each-problem/commit/ce287a1697c1d41eb6c9f46602635c934412ef0a). A different minimization lets **every** representative of a primitive old H₂ class and every pair of fillings compete.

Take out-neighbor masks (bit j is j) [16,8,35,5,14,27] with missing {0,1}. Let X add 01, Y add 10, and B add both. The minimum number of distinct allowed 4-paths of B in W subject to

    ∂U=∂V=z,  ∂W=U−V,   U in X, V in Y, [z] a generator of H₂(G;Z)

is **five**, with **exactly three** minimum support sets. The minimum number of mixed paths of W, i.e. using both arrows, is three with two possible minimizing mixed masks. All three total minima lift over Z at the same z:

~~~
z = +250 -251 +320 -421 +530 -532 -541 +542
W1 = -25010 -32010 -53010 +53210 -54210
W2 = -25101 -42101 +53201 -54101 +54201
W3 = -25101 -42101 -54101 +54301 -54321
~~~

The first two have a structural explanation. In any directed graph with missing ab, let z be a regular 2-cycle whose terminal vertices belong to {a,b} or point to both a and b. Write juxtaposition for right append, with adjacent repetitions zero. Then U=−zb, V=−za are allowed in the respective completions, and W₁=Ua or W₂=−Vb is allowed in the joint completion. Indeed ∂(cx)=(∂c)x+(−1)^(k+1)c for degree k≥1, also when an appended repeat vanishes. Hence ∂U=∂V=z and ∂W_i=U−V. This is a sufficient **terminal support** test for death of the gluing class for these choices, not a universal suspension principle. Here the only other terminal is 2. W3 needs a different U.

## Exact eliminator

Let R be reduction of regular triples modulo all raw old allowed 3-path boundaries. On old cycles this loses exactly old homology boundaries, since a raw allowed chain with allowed boundary is in Ω. For both boards below, a unit-pivot kernel basis of old ∂₂ has all nonzero R-images equal to one common vector with a unit entry, proving H₂=Z. Call that vector r. The block system for unknown raw allowed U,V,W reads

    ∂W−U+V=0 ;  forbidden_G(∂U)=0 ; R(∂U)=r.

The first equation implies ∂U=∂V. This incorporates regularity and all Ω constraints without first choosing fillings. Eliminate U,V and pure W columns from the system. In the first board their 320 columns have rank 303, the remaining 32 mixed columns have quotient rank 24 and adjoining the target does not increase it. Unit pivots throughout give the entire affine binary solution set on mixed columns by taking all 2^8 kernel translates. Its counts by weight 3 through 13 are

    2,1,10,32,36,42,52,40,26,13,2.

For each mixed mask of size ≤5, eliminate just U,V and test all possible supplementary pure sets up to total size five. Only the three displayed supports survive. Every integral solution reduces to a binary one without increasing support, also for the opposite primitive sign. The integer back-solves below attain all three minima.

In contrast [52,16,2,7,12,30] has base rank 266 on 282 columns, then 34 mixed columns of quotient rank 26, increasing to 27 with the target: no such W even with all choices free. This is about one missing pair, not a counterexample for complete tournaments.

### Python replay (assertions enabled)

~~~python
from itertools import product, combinations
from collections import Counter
def add(a,b,r=1):
 for x,y in b.items():
  a[x]=a.get(x,0)+r*y
  if not a[x]:del a[x]
def dword(w):
 a={}
 for i in range(len(w)):
  s=w[:i]+w[i+1:]
  if i==0 or i==len(w)-1 or w[i-1]!=w[i+1]:add(a,{s:1},(-1)**i)
 return a
def d(a):
 b={}
 for w,y in a.items():add(b,dword(w),y)
 return b
def el(cols,lin=None):
 T={};Z=[];rem=[]
 for tag,x in cols:
  x=x.copy();y={tag:1}
  while x:
   i=min(x)
   if i not in T:
    if abs(x[i])!=1:
     rem.append((x,y));break
    if x[i]<0:x={k:-v for k,v in x.items()}; y={k:-v for k,v in y.items()}
    T[i]=(x,y)
    break
   z,g=T[i];r=-x[i]
   add(x,z,r);add(y,g,r)
  else:Z.append(y)
 assert not rem
 return T,Z
def paths(G,k):
 r=[str(i) for i in range(len(G))]
 for _ in range(k):r=[a+str(j) for a in r for j in range(len(G)) if (G[int(a[-1])]>>j)&1]
 return r
def show(a):
 return ' '.join(('+' if v>0 else '-')+(str(abs(v))+'*' if abs(v)>1 else '')+k for k,v in sorted(a.items()))
def calc(G):
 print('G',G)
 X=G[:];X[0]|=2
 Y=G[:];Y[1]|=1
 B=X[:];B[1]|=1
 G2=paths(G,2)
 F={k:v for k,v in el([(w,dword(w)) for w in paths(G,3)])[0].items()}
 def red(x):
  x=x.copy()
  for i in sorted(F):
   if i in x:add(x,F[i][0],-x[i])
  return x
 Z=el([(w,dword(w)) for w in G2])[1]
 zz=[(red(z),z) for z in Z if red(z)]
 base,z=min(zz,key=lambda a:len(a[1]))
 print('resids',set(tuple(sorted(w.items())) for w,z0 in zz)); print('z',show(z))
 for mode in (2,):  # unrestricted bidirected paths
  W=paths(B,4)
  U=paths(X,3);V=paths(Y,3);t=set(G2)
  # unknowns W,U,V with dW-U+V=0, forbidden(dU)=0, red(dU)=red(z)
  def eq(tag):
   if tag[0]=='W':return dword(tag[1:])
   if tag[0]=='V':return {tag[1:]:1}
   w=tag[1:];a={w:-1};D=dword(w)
   a.update({'!'+i:j for i,j in D.items() if i not in t})
   a.update({'~'+i:j for i,j in red(D).items()})
   return a
  tags=['U'+u for u in U]+['V'+v for v in V]+['W'+w for w in W if not('01' in w and '10' in w)]
  mix=['W'+w for w in W if '01' in w and '10' in w];T1,_=el([(w,eq(w)) for w in tags])
  def proj(x):
   x=x.copy();t={}
   for i in sorted(T1):
    if i in x:
     r=x[i]
     add(x,T1[i][0],-r)
     add(t,T1[i][1],r)
   return x,t
  aim={'~'+i:j for i,j in base.items()};x,certificate=proj(aim)
  bank={i:proj(eq(i))[0] for i in mix}
  print('target',x,'size',len(tags),'base rk',len(T1))
  print('active',len([b for b in bank.values() if b]))
  P,K=el(list(bank.items())+[('!',x)])
  print('rk',len(P),'null',len(K))
  C=[y for y in K if '!' in y]
  print('mix rank',len(el(list(bank.items()))[0]))
  if not C:continue
  y0=C[0].copy();y0.pop('!')
  generators=[v for v in K if '!' not in v]
  sets=[]
  for toggles in product([0,1],repeat=len(generators)):
   y=y0.copy()
   for i,g in zip(toggles,generators):add(y,g,i)
   sets.append(tuple(sorted(i for i,j in y.items() if j%2)))
  print('distribution',sorted(Counter(map(len,sets)).items()))
  mi=min(map(len,sets));best=sorted(w for w in sets if len(w)==mi)
  print('min',mi,best)
  FUV,_=el([(w,eq(w)) for w in tags if not w.startswith('W')])
  def left(x):
   x=x.copy()
   for i in sorted(FUV):
    if i in x:add(x,FUV[i][0],-x[i])
   return frozenset(i for i,j in x.items() if j%2)
  P0={w:left(eq(w)) for w in tags if w.startswith('W')}
  opt=[]
  for sol in sets:
   if len(sol)>5:continue
   y=left(aim)
   for w in sol:y=y^left(eq(w))
   for k in range(6-len(sol)):
    for A in combinations(P0,k):
     s1=y
     for w in A:s1=s1^P0[w]
     if not s1:
      assert len(sol)+k==5
      opt.append(sol+A)
  assert len(opt)==3
  for sol in opt:
   TT,z=el([(w,eq(w)) for w in tags if w[0]!='W']+[(w,eq(w)) for w in sol]+[('!',aim)])
   assert z and '!' in z[-1]
   if z:
    f={i:-j for i,j in z[-1].items() if i!='!'}
    def read(c):return {i[1:]:j for i,j in f.items() if i[0]==c}
    u,v,w=map(read,'UVW')
    print('z=',show(d(u)),'\nU=',show(u),'\nV=',show(v),'\nW=',show(w))
    assert d(u)==d(v) and red(d(u))==base and set(d(u))<=set(G2) and not d(d(u))
    a=d(w);add(a,u,-1);add(a,v);assert not a
for G in [[16,8,35,5,14,27],[52,16,2,7,12,30]]:calc(G)

~~~
