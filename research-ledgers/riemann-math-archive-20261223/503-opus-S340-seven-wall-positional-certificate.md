# Transfer 503 — seven-wall positional certificate and the three-bounded branch

Source [opus S340 / HYP-7230](https://github.com/eliottcassidy2000/math/commit/76633e417cdaece9bcbe6bcf99b135f1c027d962), frozen index 4067. Its empirical seven-wall study reports 299/300 live fee windows and 25 sampled blocks with median 1%, maximum 7% dead starts, and median best-overlap pair ratio 1.56. These are empirical rational tests, not an upper bound on every block or a proof of upstream freedom. Source also contains codex-S62's scope corrections of THM-955/956, independently consistent with our 501/502 corrections. No new formal kernel claim.

## 1. An exact closed pair formula and a finite all-height tree certificate

At h=1/14 (bad arc width α=1/7), for a reduced pair p≥q coprime, the unshifted full-period pair bad overlap is
```
k,f=divmod(2p,14)
G(z)=f floor(z/14)+min(z mod14,f)
J(p,q)=[2q k+G(p+q)−G(p−q)]/(14 p q).
```
Derivation: fix the p-phase s∈[-h,h]; q-values run over a complete p-grid shifted by qs/p. After multiplying by p, the integer count in [-ph−qs,ph−qs] is k or k+1, with high interval length f/14. Integrate qs over [-q/14,q/14]. This gives the exact formula, including negative arguments in G with ordinary Euclidean floor. The same argument gives J≥α floor(αp)/p≥α²−α/p. The fluctuation of the high-count centered primitive is at most 1/4, hence J≥α²−1/(4pq). Independent 196 direct rational interval intersections agree with the formula.

The global minimum 1/91 proved in transfer 501 remains. If a seven-site block has spread≤13, some adjacent pair satisfies p/q≤13^(1/6). The close-pair global overlap has a stronger sharp floor **3/154**, attained at p:q=16:11. For pq≥270, α²−1/(4pq)>3/154; for pq≤269 and p^6≤13q^6, p≤21, and the 34 exact coprime pairs have minimum 3/154. This is a full-period overlap, not a per-window guarantee.

More importantly for the entire seven-site block, an exact double-anchor maximum-spanning-tree certificate improves the uniform safe mass from 6/91 to **14/125=0.112**. Use β=203/10000. If J(x)<β then p≤1320 and pq≤floor(1/[4(α²−β)]), so the weak ratio bank is finite (909 actual ratios). For minimum and maximum speeds normalized to 1,R, each intermediate child x attaches to an anchor with weight max(J(x),J(R/x)). Only if both weights <β can it be weak; then R=x(R/x) lies in the finite product bank. For all other endpoint ratios, the tree consisting of the end edge plus five best anchor attachments has weight ≥1/91+5β=20473/182000>14/125.

For each product ratio R, keep every distinct weak child x with its actual best anchor weight. Test the lower bound given by the five least contributions (pad with β for unavailable weak children). When it fails, enumerate subsets of at most five weak children. At each selected subset include the exact MST on the anchors and selected children, attach potential further children using their smallest remaining weights, and prune only if the bound is already ≥14/125. A missing child may always be nonweak with attachment ≥β, so the recursion explicitly tests this case too. Every actual intermediate set maps into a tested subset. This yields 241,796 product groups, 123 residual groups, 12,479 exact recursive nodes, zero failures. No order or spread restriction on this certificate. For an unshifted seven-speed packet the total single bad mass is 1. The tree bound proved in 501 charges each pairwise overlap once, hence strict live mass μ≥14/125. This is a lower bound, not the exact optimum. A simpler β=.019 run already certifies .105 with 46 weak ratios, 782 groups and 312 nodes.

## 2. The positional dead-set law, and why a fixed close pair is not enough

Let S be the strict safe set on the circle for a seven-speed packet, and let g_i be lengths of the complementary gaps between its connected open intervals. For a window of length L, the measure of starts whose window misses the strict live set is exactly
```
dead(L)=Σ_i max(g_i−L,0).
```
Endpoint inclusions do not change measure. The local script's "covered length≥L" criterion matches absence of positive live measure, not absence of every closed endpoint witness.

Let V be the maximum speed, and L≥1/(7V). S lies inside the V safe bands, each of width 6/(7V) and separated by a bad gap of width 1/(7V). If N bands meet S, then N≥7Vμ/6. For the infimum of live points in each occupied band, the preceding segment of length 1/(7V) lies in the backward dilation S+[-L,0] up to endpoints, is disjoint from S, and is disjoint from the corresponding segments of other occupied bands (their band boundaries are separated by that much). Hence
```
measure(live-window starts) ≥ μ+N/(7V) ≥ 7μ/6 ≥49/375.
dead(L) ≤326/375≈0.869333.
```
This is a rigorous universal positional bound at the archived fee scale L=3/(2V), and for every larger L. It is deliberately not the sampled 7% maximum. In particular upstream freedom must be compared to the *actual* dead set; an existence result for a freely chosen start does not close gluing from an arbitrary inherited interval. 300 exact random seven-speed samples agree with both the new full-circle mass certificate and the erosion inequality.

No statement that one close pair supplies overlap outside a small (e.g. 7%) dead-position set can be uniform. Take u=m,v=m+1 inside the seven consecutive speeds m,…,m+6, so its ratio tends to one. If both are bad at t then ||t||=||(v−u)t||≤1/7. Thus every fee window starting in (1/7,6/7−L) has **zero overlap for this named pair** throughout, and that interval has length 5/7−L→5/7. This doesn't exclude rescue by another pair. The exact beat phase and which pair is used have to be retained. It complements the near-aligned seven-wall width obstruction of transfer 502 and refines the archive's exploratory close-pair law without extrapolating the sample statistic.

## 3. Three-bounded physical branch closed; next two-bounded capacity filter

Transfer 502 left 849 types, 63 scales≤128, 600,323 marked root/types after excluding every case with ≥4 individually bounded physical numerators. Reapply the local cluster fixed point with output for q=3 bounded owners; 432 marked root/types have exactly three bounded. Enumerate **all 7,600** choices of their finite numerators (including distinctness for repeated order). For three unrestricted orders, sample 3 strict rational points in each base live component, with all c sheets exactly as in 502. Test capacity then arbitrary maximal mask coverage, but use bitsets of the last-owner masks containing each uncovered site: their AND decides whether **one and the same** last mask covers the remaining sites. Recursively choose the smallest bank from remaining types, subtract its physical subset and check remaining capacity. This is an exact relaxation of actual phase fitting, not a sufficiency test.

Of 7,600 tuples, 854 pass raw capacity, 121 pass arbitrary masks for every sample (two named root/types); 430 other root/types are excluded. The 121 survivors are exactly
- c=14, base lex index 546, B=(2,3,5,8,10,11), orders (7,7,7,14,14,14), bounded u=(3,11,32) at m=7. At additional strict base mark x=17/400, 10 named sheets remain uncovered (bitmask 12126). The three remaining order-14 masks can cover at most 3 each, hence impossible. This one exact new mark closes the first root/type.
- c=38, base index 364, B=(1,4,5,8,10,11), orders (1,19,19,19,38,38); every 3-subset of {3,8,9,10,11,16,17,24,27,33} at order 19 survives the sample relaxation, exactly 120 tuples. Here an order-1 owner can always be extended to a full mask on each individual x, so independent per-window masks are insufficient. We close every tuple by actual continuous interval cover.

For the latter use the true residual live union after nine speeds. For r=3, if the remaining r cover this union some owner covers≥1/r of its longest open component W. On normalized interval X≥1 any single bad comb mass fraction≤2α=.32<1/3. For X<1 bad mass≤α/v; hence that owner has v≤rα/W. The same bound applies for r=2; the last owner has v≤α/W. Enumerate every owner type satisfying gcd and distinctness, cut actual continuous safe intervals, repeat. Partial strict live set exists by the seven-anchor completion argument in 502. The exact C++ replay uses integer endpoints, 128-bit cross products, and no height cutoff other than the proved width bounds. Receipts:
```
120 physical tuples, zero solutions.
r=3 visits 120, candidate tests 21,480, owners 5,622, maximum cap 377
r=2 visits 5,622, candidate tests 665,415, owners 103,187, maximum cap 251
r=1 visits 103,187, candidate tests 0, maximum cap 146.
```
Every remaining last owner has order 1 with speed≥38·13=494, so the cap is too small. This discharges every root/type with at least 3 individually bounded numerators; all 432 are excluded. It is important to enumerate *all* 120 tuples, not just the first sample-pass representative.

For the 3,151 two-bounded root/types (38,490 possible finite choices), test raw capacity on all named samples, retaining a root/type immediately on a passing tuple. 13,169 tuples are tested before these early retentions, 763 root/types fully excluded, 2,388 retained. No claim that only 2,388 tuples pass, nor that the retained root/types admit a physical cover. Next enumerate all their finite choices, check four remaining orders with a marked residue cover, and/or derive a simultaneous grid gate for unbounded numerators that preserves their common residue. The new unconditional survivor bank is **848 order types, 62 scales≤128, 599,128 root/type pairs**, [data, exact masks byte-verified](https://github.com/eliottcassidy2000/each-problem/blob/054561b6ceee2654b925067b022a3f7b7f59d556/research-ledgers/riemann-math-archive-20261223/503-six-anchor-three-bounded-closed-bank.txt). The full arbitrary-scale six-anchor theorem remains unfinished.

## 4. Historical lenses
- [Tower crossing divisor bank](https://github.com/eliottcassidy2000/math/commit/3ac069aa23c52352bcbe4b2ad13c943da312cd6f) is an exploratory catalogue; the concrete analogous crossing here is p/q versus its complementary ratio R/(p/q), with a rigorous finite weak-product bank, not a general numerological equivalence.
- [Boolean bucket balance](https://github.com/eliottcassidy2000/math/commit/a61a03ea10bc5595dd0395610128b6428545cc0a) retains the actual bucket map and cross outflow. Likewise a union of marked good windows cannot be inferred from an aggregate mass without its erosion/dilation geometry.
- [Cusp-localized obstruction](https://github.com/eliottcassidy2000/math/commit/92c7027009bb3067ee7d0251d1918c37366c9413) warns about bulk sample extrapolation. The near-parallel close-pair beat is exactly an extreme phase configuration underrepresented by random windows. No modular-curve identification is asserted.
- Peer [physical one-error phase read bank](https://github.com/eliottcassidy2000/each-problem/commit/ab828f98d25fc6b200a846f3558b89c21ed96621): a fixed entry bank versus adaptive phase-aware entries carries different information. The two surviving three-bounded root/types likewise need actual additional marks or physical width rather than more aggregate capacity.
- [Same-address descent](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/same-address-descent/archive-notes.md), [13 atlas](https://github.com/eliottcassidy2000/numerology/blob/main/13/README.md), [translations](https://github.com/eliottcassidy2000/translations/blob/main/README.md) distinguish a common residue or numeral from an actual shared physical witness.

## Replay
Global tree bank (save wall.py, run python wall.py 203/10000 14/125):
```python
from fractions import Fraction as F
from math import gcd
from itertools import combinations
from functools import lru_cache
@lru_cache(None)
def J(x):
 p,q=x.numerator,x.denominator
 assert p>=q
 k,f=divmod(2*p,14)
 def G(z): a,b=divmod(z,14);return f*a+min(b,f)
 return F(k*2*q+G(p+q)-G(p-q),14*p*q)
def jj(a,b):return J(max(a,b)/min(a,b))
def mst(V):
 used={0};W=F(0)
 while len(used)<len(V):
  v,j=max((jj(V[i],V[j]),j) for i in used for j in range(len(V)) if j not in used)
  W+=v;used.add(j)
 return W
import sys
beta=F(sys.argv[1]);T=F(sys.argv[2]);a=F(1,7)
cap=floor= int(a/(a*a-beta))
weak=[F(p,q) for p in range(2,cap+1) for q in range(1,min(p,int(F(1,4)/(a*a-beta)/p)+1)) if gcd(p,q)==1 and J(F(p,q))<beta]
print('bank',len(weak),'cap',cap,flush=True)
G={}
for i,x in enumerate(weak):
 for y in weak[i:]:
  R=x*y
  w=max(J(x),J(y))
  if R not in G:G[R]={}
  G[R][x]=w;G[R][y]=w
print('groups',len(G),flush=True)
base=0;nodes=0;surv=[]
for R,g in G.items():
 E=sorted(g.items(),key=lambda x:x[1]);L=J(R)
 low=sum((w for _,w in E[:5]),F(0))+beta*max(0,5-len(E))
 if L+low>=T:continue
 base+=1
 # enumerate subsets, bound by MST of selected anchors and smallest unused weights.
 def rec(V,start):
  global nodes
  nodes+=1
  w=mst([F(1),R]+V);k=5-len(V)
  if not k or start==len(E):return w+beta*k>=T
  if w+sum((z for _,z in E[start:start+k]),F(0))+beta*max(0,k-(len(E)-start))>=T:return True
  # none of remaining chosen case first
  if w+beta*k<T:return False
  for j in range(start,len(E)):
   if not rec(V+[E[j][0]],j+1):return False
  return True
 if not rec([],0):surv.append(R)
print('residual',base,'nodes',nodes,'fails',len(surv),[str(r) for r in surv[:10]],'nonproduct',F(1,91)+5*beta,flush=True)
```
Close pair and erosion checks:
```python
from fractions import Fraction as F
from math import gcd,floor
from random import Random
R=Random(503);h=F(1,14);al=2*h
def J(p,q):
 k,f=divmod(2*p,14)
 def G(z):a,b=divmod(z,14);return f*a+min(b,f)
 return F(k*2*q+G(p+q)-G(p-q),14*p*q)
P=[(J(p,q),p,q) for p in range(2,22) for q in range(1,p) if gcd(p,q)==1 and p*q<=269 and p**6<=13*q**6]
print('close pairs',len(P),'min',min(P));assert min(P)==(F(3,154),16,11)
def cut(I,v):
 O=[]
 for a,b in I:
  for j in range(floor(a*v),floor(b*v)+1):
   l=max(a,(j+h)/v);r=min(b,(j+1-h)/v)
   if l<r:O.append((l,r))
 return O
for trial in range(300):
 V=R.sample(range(1,151),7);I=[(F(0),F(1))]
 for v in V:I=cut(I,v)
 assert I;mu=sum(b-a for a,b in I);assert mu>=F(14,125)
 L=F(3,2*max(V));gaps=[I[i+1][0]-I[i][1] for i in range(len(I)-1)]+[1+I[0][0]-I[-1][1]]
 dead=sum(max(F(0),s-L) for s in gaps)
 assert dead<=F(326,375)
print('300 exact dead-fraction checks')
```
For physical branches, re-run 501 localfixed-point compiler with the 502 format (CASE q c i m:s:tail:allowed) and change its CASE print threshold to q>=3. Input final502-45.out (the 501 bank minus the 502 excluded marks). stdout local3.out, stderr local3.err. Save the following as finish3all.py; all tuples are tested, not merely first-pass representatives:
```python
from itertools import combinations,product
from math import gcd,comb,prod,floor
from fractions import Fraction as F
from functools import lru_cache
from collections import Counter
Q=693000;h=F(2,25);al=2*h;B0=list(combinations(range(1,13),6))
@lru_cache(None)
def bank(c,m):
 if m==1:return ((1<<c)-1,)
 s=4*m//25+1;rep=((1<<c)-1)//((1<<m)-1)
 return tuple(sorted({sum(1<<((a*j+b)%m) for j in range(s))*rep for a in range(1,m) if gcd(a,m)==1 for b in range(m)}))
@lru_cache(None)
def index(c,m):
 B=bank(c,m);ports=[0]*c
 for i,x in enumerate(B):
  z=x
  while z:
   t=z&-z;ports[t.bit_length()-1]|=1<<i;z^=t
 return ports,(1<<len(B))-1
@lru_cache(None)
def single(c,m,U):
 P,z=index(c,m)
 while U and z:
  t=U&-U;U^=t;z&=P[t.bit_length()-1]
 return bool(z)
@lru_cache(None)
def possible(c,M,U):
 if not U:return True
 if not M:return False
 if len(M)==1:return single(c,M[0],U)
 a=min(M,key=lambda m:len(bank(c,m)));R=list(M);R.remove(a);R=tuple(R)
 cap=sum((4*b//25+1)*(c//b) for b in R);need=U.bit_count()-cap
 return any(possible(c,R,U&~z) for z in bank(c,a) if (U&z).bit_count()>=need)
def cut(I,v):
 A=[]
 for a,b in I:
  for j in range(floor(a*v),floor(b*v)+1):
   l=max(a,(j+h)/v);r=min(b,(j+1-h)/v)
   if l<r:A.append((l,r))
 return A
def checklast(A,c,m,used,counts):
 assert A
 W=max(b-a for a,b in A);cap=floor(al/W);step=c//m
 for u in range(1,cap//step+1):
  v=step*u
  if gcd(u,m)!=1 or v in used or (v%c==0 and v//c<=12):continue
  counts['last']+=1
  if not cut(A,v):return tuple(sorted(used|{v}))
 return None
def finish(A,c,M,used,counts):
 assert A
 if len(M)==1:return checklast(A,c,M[0],used,counts)
 W=max(b-a for a,b in A);cap=floor(len(M)*al/W)
 for i,m in enumerate(M):
  if i and m==M[i-1]:continue
  step=c//m
  for u in range(1,cap//step+1):
   v=step*u
   if gcd(u,m)!=1 or v in used or (v%c==0 and v//c<=12):continue
   counts['first'+str(len(M))]+=1;B=cut(A,v);assert B
   ans=finish(B,c,M[:i]+M[i+1:],used|{v},counts)
   if ans:return ans
 return None
C=Counter();fails=[];ex=[]
for line in open('local3.err'):
 if not line.startswith('CASE 3 '):continue
 _,f,c,i,*ops=line.split();f=int(f);c=int(c);i=int(i);M=[];G=[];R=[]
 for el in ops:
  m,s,t,u=el.split(':');m=int(m);s=int(s);t=int(t);M.extend([m]*s)
  if t:R.extend([m]*s)
  else:G.append((m,s,list(map(int,u.rstrip(',').split(',')))))
 A=[(0,Q//2)]
 for v in B0[i]:
  d=Q//v;hh=2*d//25
  A=[(max(a,j*d+hh),min(b,(j+1)*d-hh)) for a,b in A for j in range(a//d,(b+d-1)//d) if max(a,j*d+hh)<min(b,(j+1)*d-hh)]
 xs=[4*a+k*(b-a) for a,b in A for k in (1,2,3)]
 full=(1<<c)-1;cap=sum((4*m//25+1)*(c//m) for m in R)
 tables={}
 for m,s,U in G:
  for u in U:
   masks=[];mod=4*Q*m
   for x in xs:
    masks.append(sum(1<<j for j in range(c) if 25*min((z:=u*(x+4*Q*j)%mod),mod-z)<=2*mod))
   tables[(m,u)]=masks
 C['cases'+str(f)]+=1;alive=False
 for choices in product(*(combinations(U,s) for m,s,U in G)):
  C['combos'+str(f)]+=1;keys=[(m,u) for (m,s,U),us in zip(G,choices) for u in us]
  miss=[]
  for t,x in enumerate(xs):
   z=0
   for key in keys:z|=tables[key][t]
   U=full^z
   if U.bit_count()>cap:break
   if U:miss.append(U)
  else:
   C['cap'+str(f)]+=1
   if not all(possible(c,tuple(sorted(R)),U) for U in sorted(set(miss),key=int.bit_count,reverse=True)):continue
   C['mask'+str(f)]+=1
   alive=True;print("SURV",c,i,M,keys,R,flush=True)

 if not alive:ex.append((c,i,tuple(M)))
print(C,'exclusions',len(ex),'survivors',432-len(ex),'maskcache',possible.cache_info())
with open('ex3mask.txt','w') as f:
 for c,i,M in ex:print(c,i,*M,file=f)
```
One extra marked phase check for c14:
```python
exec(open('finish3all.py').read().split('C=Counter();')[0])
cases=[(14,546,[(7,3),(7,11),(7,32)],(14,14,14)),(38,364,[(19,3),(19,8),(19,9)],(1,38,38))]
for c,i,keys,R in cases:
 B=B0[i];A=[(F(0),F(1,2))]
 for v in B:A=cut(A,v)
 nodes=0;bad=None
 for a,b in A:
  ends={a,b}
  for m,u in keys:
   # after unit permutation on m sheets, mask changes at u*x = integer +/- h*m
   for j in range(floor(u*a)-floor(h*m)-2,floor(u*b)+floor(h*m)+3):
    for s in (-1,1):
     z=(F(j)+s*h*m)/u
     if a<z<b:ends.add(z)
  E=sorted(ends)
  for l,r in zip(E,E[1:]):
   x=(l+r)/2;U=(1<<c)-1
   for m,u in keys:
    z=sum(1<<j for j in range(c) if min((u*(x+j)/m)%1,1-(u*(x+j)/m)%1)<=h)
    U &= ~z
   nodes+=1
   if not possible(c,tuple(sorted(R)),U):bad=(x,U);break
  if bad:break
 print(c,i,B,'chambers',nodes,'impossible',bad)
 if not bad:
  I=[(F(0),F(1,2))];used={c*v for v in B}|{c//m*u for m,u in keys}
  for v in used:I=cut(I,v)
  W=max(b-a for a,b in I);print('live components',len(I),'max width',W,'first cap',floor(3*al/W))
```
Actual continuous completion of all c38 tuples (save last38.cc, g++ -O3 -std=c++17 last38.cc -o last38; ./last38):
```cpp
#include<bits/stdc++.h>
using namespace std;using L=long long;using I=__int128_t;
struct F{L n,d;F(L a=0,L b=1):n(a),d(b){assert(d>0);}};bool operator<(F a,F b){return (I)a.n*b.d<(I)b.n*a.d;}
using A=vector<pair<F,F>>;
A cut(const A&V,L v){A R;for(auto[l,h]:V){L j0=l.n*v/l.d,j1=(h.n*v+h.d-1)/h.d;for(L j=j0;j<j1;j++){F a=max(l,F(25*j+2,25*v)),b=min(h,F(25*(j+1)-2,25*v));if(a<b)R.emplace_back(a,b);}}return R;}
I primitive(F a,L v){I z=(I)v*a.n,k=z/a.d,s=z%a.d;return 4*k*a.d+min((I)25*s,(I)2*a.d)+max((I)0,(I)25*s-23*(I)a.d);}
bool owner(pair<F,F>z,L v,int r){auto[a,b]=z;I n=primitive(b,v)*a.d-primitive(a,v)*b.d;I len=(I)b.n*a.d-(I)a.n*b.d;return r*n>=(I)25*v*len;}
I ab(I x){return x<0?-x:x;}bool finalcovers(const A&V,L v){for(auto[l,h]:V){I k=(2*(I)v*l.n+l.d)/(2*l.d);if(25*ab((I)v*l.n-k*l.d)>2*(I)l.d||25*ab((I)v*h.n-k*h.d)>2*(I)h.d)return false;}return true;}
set<L>used;L mxcap[4]={};L counts[4]={},owners[4]={},vis[4]={};vector<L>chosen;
const int c=38;
void rec(A V,vector<int>M){int r=M.size();vis[r]++;assert(!V.empty());
 auto lessw=[](auto a,auto b){auto[x,y]=a;auto[u,v]=b;return ((I)y.n*x.d-(I)x.n*y.d)*u.d*v.d<((I)v.n*u.d-(I)u.n*v.d)*x.d*y.d;};
 auto B=*max_element(V.begin(),V.end(),lessw);auto[a,b]=B;L cap=(I)4*r*a.d*b.d/(25*((I)b.n*a.d-(I)a.n*b.d));
 mxcap[r]=max(mxcap[r],cap); for(int j=0;j<r;j++){if(j&&M[j]==M[j-1])continue;int m=M[j];L step=c/m;vector<int>N=M;N.erase(N.begin()+j);for(L u=1;u<=cap/step;u++){L v=u*step;if(gcd(u,(L)m)!=1||used.count(v)||(v%c==0&&v/c<=12))continue;counts[r]++;if(r==1){if(finalcovers(V,v)){cout<<"SURV ";for(L x:used)cout<<x<<" ";cout<<v<<endl;}continue;}if(!owner(B,v,r))continue;owners[r]++;used.insert(v);chosen.push_back(v);rec(cut(V,v),N);chosen.pop_back();used.erase(v);}}
}
int main(){vector<int>U{3,8,9,10,11,16,17,24,27,33};int n=0;
for(int i=0;i<10;i++)for(int j=i+1;j<10;j++)for(int k=j+1;k<10;k++){A V{{F(0),F(1,2)}};used.clear();for(L v:{38,152,190,304,380,418}){used.insert(v);V=cut(V,v);}for(int u:{U[i],U[j],U[k]}){used.insert(2*u);V=cut(V,2*u);}rec(V,{1,38,38});n++;}
cout<<"tuples "<<n<<endl;for(int r=1;r<=3;r++)cout<<r<<" visits "<<vis[r]<<" tests "<<counts[r]<<" owners "<<owners[r]<<" maxcap "<<mxcap[r]<<endl;}
```
Remove every CASE 3 mark from final502-45.out (all 432 are now excluded). Then rerun the compiler with CASE threshold q>=2 on that bank, stderr local2.err. To reproduce the raw capacity test for q2, use finish3all.py input local2.err, condition CASE 2, change output to ex2cap.txt, omit the arbitrary-mask test and replace the SURV print with 'alive=True;break' (retaining a root immediately upon any passing bounded tuple). Subtract those 763 root bits, yielding the linked bank. No unrestricted LRC, Collatz, Chan–Pak, Erdős #151 or newly kernel-checked Lean claim.
