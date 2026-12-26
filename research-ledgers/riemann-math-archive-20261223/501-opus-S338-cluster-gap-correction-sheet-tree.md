# Transfer 501 — repair the cluster-gap theorem; reduce six-anchor scale to 128

Source [opus S338 / HYP-7210 / THM-955](https://github.com/eliottcassidy2000/math/commit/e0af296071170b03a8d0c3cbd7c47765e069830e), frozen index 4065. Archive canonizes the cluster gap and stages LRCClusterGap.lean with two sorries. This transfer corrects the mathematical statement and supplies stronger elementary bounds. No kernel check of a new Lean file.

## 1. Corrected sorted-gap pigeonhole, with exact endpoint constants

The archive's unconditional existence claim for every window is false when its lower bound is nonpositive. E.g. w=1, h=1/14, window [0,1/28] is entirely inside the open bad tooth. Even the draft's abstract sorted-gap statement fails at B=L if the only open tooth strictly contains the whole window. The positive-width premise cannot be omitted. Counting at most N tooth-covered *elementary endpoint segments* is also false: (0,3),(1,4) give three covered segments using two teeth. Instead count connected components of the union or count the increase in free components when inserting each tooth.

Correct theorem: let window [a,b] have length L>0, N open intervals with sum of clipped lengths B<L. Merge overlapping intervals (including touching intervals if their endpoint is not needed for positive width), or induct on removal. The complement has at most N+1 connected components including possible isolated points, and total length ≥L−B. Some closed free interval has length ≥(L−B)/(N+1)>0. This bound is optimal for arbitrary open intervals: N disjoint teeth of positive total length B, between N+1 equal free gaps, attain it when 0<B<L. For B=0 the generic bound need not be sharp.

For a comb with positive speed v and arbitrary phase at threshold 0<h<1/2, α=2h, normalized interval length X=vL, exact maximum bad mass is
```
B_v(L) = [α floor(X)+min(α,{X})]/v.
```
Partition into complete periods and one remainder; each complete period contributes α and the remainder can intersect the bad arc in at most min(α,{X}), attainable by alignment. This avoids the archive's inconsistent switch from two edge teeth to one. In particular B_v≤αL+α(1−α)/v.

Only full bad teeth lying inside the window can increase the number of free components by one; a boundary tooth merely clips a free component. The number of full interior teeth is bounded by
```
N_v(L)=max(0,floor(vL−α)+1).
```
Indeed their centers lie in an interval of normalized length vL−α, and the center lattice has spacing one. This count may include a tooth touching the window boundary, which is harmless for the upper bound. For a collection of combs, remove the two possible boundary teeth per comb without increasing the component count; remove the full interior teeth, each increasing it by at most one. Hence the **corrected and sharper cluster window certificate** is
```
P = L − Σ_v B_v(L) > 0
    ⇒ a closed common safe interval of width ≥ P / (1+Σ_v N_v(L)).
```
The order of removing intervals is irrelevant for the component upper bound; even if a tooth intersects several old components it creates at most one new component. The archived numerator (1−k/7)L−k/(7m) is a weaker lower bound at h=1/14 (since α(1−α)=6/49<1/7), and its denominator 1+k+LΣv is larger than the one above. Thus the displayed numeric inequality is justified when its numerator is positive, by this independent proof; the unconditional positive existence wording and the draft need repair. 3,000 exact random phased windows, 2,371 positive certificates, no violations.

## 2. Elementary pair-tree pushes the full-period horizon to seven

At h=1/14, for two distinct unshifted positive integer speeds with reduced pair p≥q coprime, their bad arcs overlap on a fraction J≥1/91 of the full circle. For p≤6 the common neighborhood of zero already gives ≥1/(7p)≥1/42. For p≥7, condition on the normalized p-coordinate phase in its bad arc. The q-coordinate samples p equally spaced sites because gcd(p,q)=1, so at least floor(p/7) sites are bad (almost everywhere); J≥floor(p/7)/(7p). For 7≤p≤13 this is at least 1/91, for p≥14 write p=7a+r with a≥2 and 0≤r≤6, giving a/p≥1/10. Equality at p=13,q=1 (only the central bad overlap, up to endpoints). Exact rational sweep through p=40 independently finds this same minimum.

For any spanning tree on k speeds, count at a phase x the bad-set depth d(x). The induced graph of the active bad vertices is a forest so has ≤(d(x)−1)_+ edges. Therefore tree-pair overlap sum is bounded above by wasted union mass, and
```
safe ≥ L − Σ singles + Σ_tree pair overlaps.
```
On any full common period of length L=1/g, g=gcd(all speeds), the singles are exactly L/7 and every tree pair contributes at least L/91 (its own period divides L). With k=7, the union budget saturates, but the pair overlap gives **safe mass ≥6L/91**, so a closed live interval of width ≥6L/[91(1+Σ N_v(L))]. This holds on every translated common-period window; consequently it holds inside every window of length at least 1/g. 150 exact seven-speed period checks. The archive's elementary union-bound horizon of six is not the elementary horizon once even a pair tree is retained. No claim for arbitrary phases in the p≤6 pair estimate, or for seven speeds in an arbitrarily tiny window. More general local tree certificate: for pair period 1/g_uv, subtract J_uv floor(g_uv L)/g_uv from single bad-mass bound, then use the same component denominator if the remaining safe lower bound is positive. This feeds transfer 500's nonuniform tail glue.

## 3. Same numerator across local cluster windows

[Transfer 500](https://github.com/eliottcassidy2000/each-problem/commit/6bd45242f9ae4daecbd1c189ac99b65238f4b743) used centered sheet mass over the entire normalized base live union A. Its output bank contained 1,222 order types and 685,723 root/type pairs. The centered inequality is true over **every subset of the base live set**, in particular every individual component I:
```
Σ_i [μ(I∩H_i)−f_i μ(I)]/m_i ≥ μ(I)/25,
H_i={x:u_i x+2m_i/25∈Z+[0,f_i]}, f_i={4m_i/25}.
```
It is not enough to maximize each component independently, because every occurrence of a named m must use the same u. For each root retain cards for A itself, each component, and the union of the two longest components. For each order m use a bitset of allowed coprime u≤128 (m=1 requires u>12) plus one Boolean flag for potentially larger u. For all cards compute rounded-up exact centered mass for finite u and uniform bound K f(1−f)/(129) for larger u, as in 500. Distinct copies of the same order use different u; up to six dummy larger-u maxima remain a conservative upper bound.

Given current candidate banks, a card's total weighted upper bound S is Σ(c/m) times top-s distinct allowed values. If 25 S<c·Qμ(I), exclude the root/type pair. For a named order with multiplicity s, let O be the total excluding one copy (use the top s−1 for that order). Every actual u must have rounded centered contribution at least ceil[(c·Qμ(I)−25O)/(25(c/m))] if this is positive. Delete finite values and the larger-u flag that do not meet this *necessary* threshold, intersect across cards, then recompute all the weighted maxima. Repeat to a fixed point. Deletions are monotone on a finite bank, and every actual cover is preserved by induction. We do not prune nonpositive individual thresholds, which is merely a missed opportunity. If a larger-u flag is false, every actual numerator of that order is in its literal finite mask; insufficient distinct values excludes that type. Negative sentinel values in the code only fill unavailable slots, and any shortage is excluded before recomputation.

Exact result: 71,684 root/types removed (10,232 in the first pass, 61,452 after recomputation), leaving 990 types over 88 scales≤252 and 614,039 root/type pairs. All six physical numerators ≤128 on 463 surviving local root/type pairs. No cutoff/timeouts in this filter.

## 4. Exact gcd pair intersections price every divisor layer

For effective orders a,b in a sheet quotient q=lcm(all active orders), each enlarged maximal bad mask has size s_a=floor(4a/25)+1 per a-cycle. Put d=gcd(a,b), s_a=d A+r, s_b=d B+t. Because affine slopes are units, the projection onto d residue classes has multiplicities A or A+1, with r of the latter, and B/B+1 with t of the latter. Each compatible pair of projected residues corresponds to q/lcm(a,b) sheet sites. Their intersection is therefore bounded below by the exact integer
```
(q/lcm(a,b)) [dAB+A t+B r+max(0,r+t−d)].
```
The bound is attainable for this pair by choosing both slopes 1 and positioning the two excess consecutive residues with minimum overlap. No independent attainment claim for all pairs. Compute the maximum spanning tree on active named occurrences using these lower weights. Its sum must be ≤E=Σ_i (q/k_i)s_i−q if the enlarged masks cover all sheets, by the forest argument above. Test each proper divisor of c, using the actual order multiset; this has no search cutoff and avoids solving exponential OR-cover on large quotient.

Result on the 990 types: 859 survive, 63 scales, **max scale 128**, 604,537 marked root/type pairs. All scales above 128 are excluded even without high-quotient mask enumeration. Independently the 500 pivot run completed over 5,100 pure-divisor survivors: 3,096 retained / 178 scales / max702, 2,085 with unresolved layer, 2,549,228 root/type pairs. Intersect with the new tree and local bank: 854 types, 63 scales≤128, 600,959 marked root/type pairs (135 order types still have at least one undecided pivot test). Timeouts are retained.

## 5. First literal bounded-numerator branch closed

Of the 463 local root/types with all numerators ≤128, 457 remain after the mask-tree and pivot intersection. For each, enumerate distinct choices within its physical numerator bank (grouped by repeated m); altogether 120,035 potential tuples. Mark three strictly interior rational points in every base live component, and *all c sheet lifts* of each of these points. At x=j0/(4Q) and t=(x+j)/c, outsider w=c u/m is bad exactly when
```
z=u*(j0+4Q*j) mod (4Q*m),
25 min(z,4Q*m−z) ≤ 2*(4Q*m).
```
A full cover must cover all marked sites. Precompute physical candidate bitmasks, then suffix-OR bound; choose distinct u within each group. This is an exact finite necessary coverage test, not a heuristic sample assertion or a proof that covering the finite grid would suffice. All 120,035 potential tuples excluded with 8,792 visited recursion nodes; *zero* cover even the finite mark bank. All 457 root/type pairs are eliminated. The final exact candidate bank is now **849 order types, 63 nontrivial scales≤128, 600,502 root/type pairs**. [Data, byte-verified](https://github.com/eliottcassidy2000/each-problem/blob/1b257f9d53bf06470d7c66037171278910d261e6/research-ledgers/riemann-math-archive-20261223/501-six-anchor-cluster-tree-bank.txt). Next handle five-bounded/one-unbounded types: for each possible fixed set, remaining live interval supplies a literal occupancy bound or last-tooth criterion for the last owner. Then integrate the same local candidate cards and mask samples into the continuous owner compiler. The seven-anchor theorem is already complete; the six-anchor theorem is not.

## 6. Historical lenses

- [Pascal block drift](https://github.com/eliottcassidy2000/math/commit/8f9292032695583853fe42fd4bca92bb971d4691) separates local parity from common cumulative offsets. Here the same numerator must satisfy all local centered inequalities, not unrelated maximizers.
- [Carry-one integer packing line](https://github.com/eliottcassidy2000/math/commit/d486d0a427ae1ee427ec91108293cbf244871214) retains a finite boundary line beyond an area estimate. The full interior tooth count similarly repairs a misleading endpoint-count heuristic.
- [Circular cycle matchings](https://github.com/eliottcassidy2000/math/commit/06a7598948adfc19adfd853ef869e73307f00fab) keeps named compatible supports, not just counts. The sheet forest upper bound is a different but exact incidence charge.
- Peer [weighted Kruskal Smith factors](https://github.com/eliottcassidy2000/each-problem/commit/9fbba72287f656c9f91fc90f3d000d247e9ff082) retains the gcd/valuation before a merge. Our pair lower bound likewise reads gcd before combining named overlaps; it does not identify a Smith invariant.
- [Triangle capacity saturation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/triangle-capacity-saturation/archive-notes.md), [7 atlas](https://github.com/eliottcassidy2000/numerology/blob/main/7/README.md), [proper coset cover translation](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md) separate the literal overlap carrier from scalar cost and unrelated numerical echoes.

## Replay

Use the exact transfer 500 bank as avgforce.out; run the pivot.py from that transfer on divphase.out if reproducing the intersection from scratch. It must retain unknown outcomes. Cluster checks:
```python
from fractions import Fraction as F
from math import gcd,floor,lcm
from random import Random
R=Random(501);h=F(1,14);alpha=2*h
def cut(I,v,p=F(0)):
 out=[]
 for a,b in I:
  for j in range(floor(v*a+p)-1,floor(v*b+p)+2):
   l=max(a,(j+h-p)/v);r=min(b,(j+1-h-p)/v)
   if l<r:out.append((l,r))
 return out
def bound(V,L):
 P=L
 N=1
 for v in V:
  x=v*L; k=floor(x);P-=(alpha*k+min(alpha,x-k))/v
  N+=max(0,floor(x-alpha)+1)
 return P/N
count=0;positive=0
for _ in range(3000):
 k=R.randint(1,7);V=R.sample(range(1,101),k);a=F(R.randrange(1000),1009);L=F(R.randrange(1,200),R.randrange(30,700));b=a+L
 W=[(a,b)]
 for v in V:W=cut(W,v,F(R.randrange(101),101))
 B=bound(V,L);count+=1
 if B>0:
  positive+=1;assert max((r-l for l,r in W),default=0)>=B
print(count,'phased windows',positive,'positive certificates')
def J(p,q):
 I=[(F(0),F(1))]
 # bad components using shifted safe bands (phase 1/2) with h replaced by 1/2-h
 def badcut(A,v):
  return [(max(l,F(j,v)-h/v),min(r,F(j,v)+h/v)) for l,r in A for j in range(floor(l*v)-1,floor(r*v)+2) if max(l,F(j,v)-h/v)<min(r,F(j,v)+h/v)]
 for v in [p,q]: I=badcut(I,v)
 return sum(r-l for l,r in I)
mn=min((J(p,q),p,q) for p in range(2,41) for q in range(1,p) if gcd(p,q)==1)
print('pair minimum through 40:',mn);assert mn==(F(1,91),13,1)
for _ in range(150):
 V=R.sample(range(1,101),7);g=0
 for v in V:g=gcd(g,v)
 L=F(1,g);a=F(R.randrange(1000),1009);I=[(a,a+L)]
 for v in V:I=cut(I,v)
 mass=sum(r-l for l,r in I);assert mass>=6*L/91
 N=1+sum(max(0,floor(v*L-alpha)+1) for v in V)
 assert max(r-l for l,r in I)>=6*L/(91*N)
print('150 seven-speed common-period width checks')
```
Local phase cards, save localforced.cc, compile g++ -O3 -std=c++17 localforced.cc -o localforced; ./localforced <avgforce.out >local.out 2>localforced.err. CASE lines encode six finite numerator banks, with m:count:allowed list.
```cpp
#include<bits/stdc++.h>
using namespace std;using L=long long;using I=__int128_t;const L Q=693000;const int N=924,U=128;
struct Pat{int c;array<int,6>m;bitset<N>r;};
L ceildiv(I a,L b){assert(b>0);return a>=0?(L)((a+b-1)/b):(L)(a/b);}
L prim(L z,L f){return f*(z/Q)+min(z%Q,f);}
int main(){
 vector<Pat>P;int c;set<int>orders;
 while(cin>>c){Pat p;p.c=c;for(int &m:p.m){cin>>m;orders.insert(m);}string x;cin>>x;int i=0;for(auto it=x.rbegin();it!=x.rend();it++){int v=isdigit(*it)?*it-'0':*it-'a'+10;for(int j=0;j<4 && i<N;j++,i++)if(v>>j&1)p.r.set(i);}P.push_back(p);}
 int maxm=*orders.rbegin();L roots=0,cut=0,stage1=0,stager=0;array<L,7> forced{};L maxcap=0,forcedsum=0;int index=0;
 vector<array<L,7>>T(maxm+1);
 for(int mask=0;mask<4096;mask++)if(__builtin_popcount((unsigned)mask)==6){
 // index in lexicographic combinations, not bitmask order
 vector<int>B;for(int v=1;v<=12;v++)if(mask>>(v-1)&1)B.push_back(v);
 int idx=0;int last=0;auto comb=[](int n,int k){int z=1;for(int j=1;j<=k;j++)z=z*(n-j+1)/j;return z;};
 for(int j=0;j<6;j++){for(int z=last+1;z<B[j];z++)idx+=comb(12-z,5-j);last=B[j];}
 vector<pair<L,L>>A{{0,Q/2}};for(int v:B){vector<pair<L,L>>D;L s=Q/v,h=2*s/25;for(auto [a,b]:A)for(L j=a/s;j<(b+s-1)/s;j++){L x=max(a,j*s+h),y=min(b,(j+1)*s-h);if(x<y)D.push_back({x,y});}A=D;}

 // All components, their full union and the two longest components.
 sort(A.begin(),A.end(),[](auto x,auto y){return x.second-x.first>y.second-y.first;});
 vector<vector<pair<L,L>>>W{A};for(auto z:A)W.push_back({z});if(A.size()>2)W.push_back({A[0],A[1]});
 int Z=W.size();
 struct Card{L len;L V[25][U+1],tail[25];vector<array<L,7>>T;};vector<Card>C(Z);
 set<int>active;for(auto &p:P)if(p.r.test(idx))for(int m:p.m)active.insert(m);
 if(active.empty()){index++;continue;}
 vector<bitset<U+1>> init(maxm+1);
 for(int m:active)for(int u=m==1?13:1;u<=U;u++)if(gcd(u,m)==1)init[m].set(u);
 auto tops=[&](Card &a,int m,const bitset<U+1>&B,bool tail){
  array<L,6>top;top.fill(tail?a.tail[m%25]:-1000000000000LL);
  for(int u=1;u<=U;u++)if(B[u]){L x=a.V[m%25][u];if(x<=top[5])continue;int j=5;while(j>0&&x>top[j-1]){top[j]=top[j-1];j--;}top[j]=x;}
  array<L,7>r{};for(int j=0;j<6;j++)r[j+1]=r[j]+top[j];return r;
 };
 for(int z=0;z<Z;z++){auto&a=C[z];a.len=0;for(auto[l,r]:W[z])a.len+=r-l;assert(a.len>0);a.T.resize(maxm+1);
  for(int t=0;t<25;t++){L f=(4*t%25)*Q/25,phase=2*t*Q/25;a.tail[t]=ceildiv((I)W[z].size()*f*(Q-f),Q*(U+1));
   for(int u=1;u<=U;u++){L x=0;for(auto[l,r]:W[z])x+=prim(u*r+phase,f)-prim(u*l+phase,f);a.V[t][u]=ceildiv((I)Q*x-(I)f*a.len*u,Q*u);}
  }
  for(int m:active)a.T[m]=tops(a,m,init[m],true);
 }
 for(Pat &p:P)if(p.r.test(idx)){
  roots++;vector<int>ms,ns;for(int j=0,k;j<6;j=k){for(k=j+1;k<6&&p.m[k]==p.m[j];k++);ms.push_back(p.m[j]);ns.push_back(k-j);}
  int g=ms.size();bool ok=true;vector<bitset<U+1>> candidates;for(int m:ms)candidates.push_back(init[m]);vector<char> tail(g,1);
  vector<vector<array<L,7>>> B(Z,vector<array<L,7>>(g));for(int z=0;z<Z;z++)for(int j=0;j<g;j++)B[z][j]=C[z].T[ms[j]];
  bool changed=true;int rounds=0;
  while(changed&&ok){changed=false;rounds++;
   for(int z=0;z<Z&&ok;z++){Card&a=C[z];L s=0;for(int j=0;j<g;j++)s+=B[z][j][ns[j]]*(p.c/ms[j]);if(25*s<(L)p.c*a.len){ok=false;break;}
    for(int j=0;j<g;j++){int m=ms[j];L w=p.c/m;L O=s-w*(B[z][j][ns[j]]-B[z][j][ns[j]-1]);L need=(L)p.c*a.len-25*O;
     if(need<=0)continue;L lower=ceildiv(need,25*w);
     if(tail[j]&&a.tail[m%25]<lower){tail[j]=0;changed=true;}
     auto old=candidates[j];for(int u=1;u<=U;u++)if(old.test(u)&&a.V[m%25][u]<lower)candidates[j].reset(u);
     if(candidates[j]!=old)changed=true;
     if(!tail[j]&&candidates[j].count()<(size_t)ns[j]){ok=false;break;}
    }
   }
   if(changed&&ok)for(int z=0;z<Z;z++)for(int j=0;j<g;j++)B[z][j]=tops(C[z],ms[j],candidates[j],tail[j]);
  }
  if(!ok){p.r.reset(idx);cut++;if(rounds==1)stage1++;else stager++;}else{int q=0;for(int j=0;j<g;j++)if(!tail[j])q+=ns[j];forced[q]++;if(q==6){cerr<<"CASE "<<p.c<<" "<<idx;for(int j=0;j<g;j++){cerr<<" "<<ms[j]<<":"<<ns[j]<<":";for(int u=1;u<=U;u++)if(candidates[j][u])cerr<<u<<",";}cerr<<"\n";}}
 }
 index++;
 }
 assert(index==N);set<int>S;L kept=0,R=0;for(auto&p:P)if(p.r.any()){kept++;R+=p.r.count();S.insert(p.c);cout<<p.c;for(int m:p.m)cout<<" "<<m;cout<<" ";bool start=false;for(int i=(N+3)/4-1;i>=0;i--){int x=0;for(int j=0;j<4;j++)if(i*4+j<N&&p.r[i*4+j])x|=1<<j;if(x||start||i==0){cout<<"0123456789abcdef"[x];start=true;}}cout<<"\n";}
 cerr<<"orig "<<P.size()<<" roots "<<roots<<" cut "<<cut<<" kept "<<kept<<" scales "<<S.size()<<" max "<<*S.rbegin()<<" rootpairs "<<R<<" stage1 "<<stage1<<" stager "<<stager<<endl;cerr<<"force";for(auto x:forced)cerr<<" "<<x;cerr<<" maxcap "<<maxcap<<" sum "<<forcedsum<<endl;
}
```
Tree filter (save tree.py, python tree.py >tree.out):
```python
from math import gcd,lcm
from functools import lru_cache
from collections import Counter
@lru_cache(None)
def pair(q,a,b):
 d=gcd(a,b);s=4*a//25+1;t=4*b//25+1;x,r=divmod(s,d);y,z=divmod(t,d)
 return q//lcm(a,b)*(d*x*y+x*z+y*r+max(0,r+z-d))
@lru_cache(None)
def test(K):
 q=lcm(*K);n=len(K);E=sum((4*k//25+1)*(q//k) for k in K)-q
 used={0};cost=0
 for _ in range(n-1):
  a,j=max((pair(q,K[i],K[j]),j) for i in used for j in range(n) if j not in used)
  cost+=a;used.add(j)
 return cost<=E,cost-E
n=0;kept=0;R=0;scales=set();fail=Counter()
for line in open('local.out'):
 c,*m,r=line.split();c=int(c);M=tuple(map(int,m));n+=1
 for d in range(1,c):
  if c%d:continue
  K=tuple(sorted(k for m in M if (k:=m//gcd(m,d))>1))
  ok,gap=test(K)
  if not ok:fail[c//d]+=1;break
 else:
  kept+=1;R+=int(r,16).bit_count();scales.add(c);print(line,end='')
print(n,kept,len(scales),max(scales),R,sorted(fail.items()),test.cache_info(),file=__import__('sys').stderr)
```
Intersection with completed pivot:
```python
import ast
P={}
for line in open('pivot.out'):
 c,r=line.split(" ",1);c=int(c);m=r.index(')')+1;M=ast.literal_eval(r[:m]);P[c,M]=int(r[m:])
with open('final501.out','w') as f:
 for line in open('tree.out'):
  c,*m,r=line.split()
  if (int(c),tuple(map(int,m))) in P:f.write(line)
```
First finite physical branch (save physical.py):
```python
from itertools import combinations,product
from math import comb,prod
from fractions import Fraction as F
Q=693000
B0=list(combinations(range(1,13),6))
D={}
for line in open('final501.out'):
 c,*m,r=line.split();D[(int(c),tuple(map(int,m)))]=int(r,16)
n=0;total=0;nodes=0;surv=[];excluded=[]
for line in open('localforced.err'):
 if not line.startswith('CASE '):continue
 _,c,i,*opts=line.split();c=int(c);i=int(i);M=[];G=[]
 for el in opts:
  m,s,u=el.split(':');m=int(m);s=int(s);U=list(map(int,u.rstrip(',').split(',')));M.extend([m]*s);G.append((m,s,U))
 if not D.get((c,tuple(M)),0)>>i&1:continue
 n+=1;total+=prod(comb(len(U),s) for m,s,U in G)
 A=[(0,Q//2)]
 for v in B0[i]:
  d=Q//v;h=2*d//25
  A=[(max(a,j*d+h),min(b,(j+1)*d-h)) for a,b in A for j in range(a//d,(b+d-1)//d) if max(a,j*d+h)<min(b,(j+1)*d-h)]
 # 3 strictly interior samples per component at denominator 4Q.
 xs=[(4*a+k*(b-a)) for a,b in A for k in (1,2,3)]
 full=(1<<(len(xs)*c))-1
 banks=[]
 for m,s,U in G:
  masks={}
  for u in U:
   W=0;mod=m*4*Q
   for t,x in enumerate(xs):
    for j in range(c):
     z=u*(x+4*Q*j)%mod
     if 25*min(z,mod-z)<=2*mod:W|=1<<(t*c+j)
   masks[u]=W
  V=[]
  for us in combinations(U,s):
   W=0
   for u in us:W|=masks[u]
   V.append((W,us))
  banks.append((m,V))
 banks.sort(key=lambda x:len(x[1]));suffix=[0]*(len(banks)+1)
 for j in range(len(banks)-1,-1,-1):
  z=0
  for W,us in banks[j][1]:z|=W
  suffix[j]=suffix[j+1]|z
 witnesses=[]
 def dfs(j,W,ws):
  global nodes
  nodes+=1
  if W|suffix[j]!=full:return
  if j==len(banks):
   assert W==full;witnesses.append(tuple(ws));return
  m,V=banks[j]
  for Z,us in V:dfs(j+1,W|Z,ws+[(c//m)*u for u in us])
 dfs(0,0,[])
 if witnesses:surv.append((c,i,tuple(M),witnesses))
 else:excluded.append((c,i,tuple(M)))
print("cases",n,"combinations",total,"nodes",nodes,"excluded",len(excluded),"root-type survivors",len(surv),"actual sample-cover candidates",sum(len(x[3]) for x in surv))
for x in surv:print('SURV',x[:3],len(x[3]),x[3][:2])
with open('physical-excluded.txt','w') as f:
 for c,i,M in excluded:print(c,i,*M,file=f)
```
Remove excluded marked root bits:
```python
D={}
for l in open('physical-excluded.txt'):
 c,i,*m=map(int,l.split());D.setdefault((c,tuple(m)),0);D[c,tuple(m)]|=1<<i
with open('final501-physical.out','w') as f:
 for l in open('final501.out'):
  c,*m,r=l.split();c=int(c);M=tuple(map(int,m));bits=int(r,16)&~D.get((c,M),0)
  if bits:print(c,*M,hex(bits)[2:],file=f)
```
No extrapolation outside the stated classes. No unrestricted LRC or Erdős #151 proof, and no new Lean audit.
