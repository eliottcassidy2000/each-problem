# Transfer 500 — nonuniform window–tail glue and the centered sheet-mass fence

Source [opus S337 / HYP-7200](https://github.com/eliottcassidy2000/math/commit/112bf4d487c08cbdb93667ab1e226284ce29e249), frozen index 4064. Archive reports green build for window_tail_glue and norm_glue using a certified rational base window and the NestOK 7/3-lacunary tail. It also flags the post-merge orphaned norm_glue_of_two_le audit, and leaves cluster gap formalization plus covering pages open. We preserve that source status; no fresh Lean check claimed.

## 1. Exact nonuniform sufficient tail budget

Fix h∈(0,1/2), L=1−2h. Given a closed base live interval of width W, and tail speeds v_1,…,v_r>0 in the intended order, with arbitrary fixed phases, define the debt
```
D= h Σ_{i=1}^r 2^i/v_i,
C_j=2^j L/v_j − h Σ_{i=j+1}^r 2^i/v_i  (1≤j≤r).
```
If W≥D and every C_j≥0, then the combined base and tail has a common safe point at threshold h. In fact a common closed interval of length at least
```
2^(−r) min(W−D, min_j C_j)
```
exists. Positive lower bound gives strict tail safety, and strict base safety if the original base interval lies in the interior of its safe region.

Proof: the exact local phase-robust one-interval rule from [transfer 498](https://github.com/eliottcassidy2000/each-problem/commit/98ad85c3f4c459fa48ee90f8b90a385b12f43cf3) gives
W_i≥min(L/v_i,W_(i−1)/2−h/v_i)
provided W_(i−1)≥2h/v_i. Iterating this affine minimum gives the displayed final lower bound. More explicitly define the lower-bound recursion with that right-hand side and W_0=W without assuming feasibility; its unrolled terms are exactly analogous to the displayed terms with r replaced by i. Every earlier term is nonnegative whenever its terminal extension is nonnegative, because the added debts are positive. Thus every earlier step has nonnegative output, which implies the required input width≥2h/v_i. The induction is valid throughout, even if the last interval is a single point. The one-step minimum is best possible over arbitrary interval positions and relative phase: center the interval on a bad gap when its normalized width lies between 2h and 1+L. This does not assert global necessity with branching or with all phases zero.

**Doubling tails glued to a smaller certified block.** Let b+r=k total speeds and h=1/(k+1). Suppose a base of b speeds has a certified margin at least 1/(b+1), and maximum speed H. A symmetric interval of width W=2(1/(b+1)−h)/H is safe by the Lipschitz bound on circle distance. If the first tail speed satisfies v_1≥(b+1)H and subsequent ratios are at least 2, then D≤2rh/v_1≤W and all C_j≥0 (each sum of r−j terms costs≤h(r−j)≤L). Therefore the archive's gap>13 residual is settled in this specific subclass for k=13: if the base margin is known at its own lonely threshold, and the remaining sorted speeds are two-lacunary, the large gap glues them. The lower-runner margin is a premise, not an assertion of the unrestricted LRC. This strengthens the archived one-window + 7/3-tail consumer mathematically.

**Subdoubling gaps: the 3/2,3 alternating family.** For 13 speeds with alternating lower ratio bounds 3/2 and 3 (either starting order), the worst suffix geometric sum is
S=20(1−(8/9)^6)=5385940/531441.
Indeed a pair of scaled reciprocal factors 4/3 and 8/9 has total 20/9 and pair product 8/9. Starting with the 3-ratio has smaller paired contribution; any shorter suffix is bounded by the maximal twelve-ratio suffix. Starting with a full good band for the first speed, the conditions above are satisfied at
h*=1/(2+S)=531441/6448822≈0.0824090043 > 1/14.
Thus this family admits a margin substantially above the fourteen-runner requirement, for arbitrary phase shifts. The actual ratios 3/2 are allowed and occur throughout. This is an explicit use of compensation between successive gaps rather than a uniform lower bound on every ratio.

Exact replay: 2,352 eligible randomly generated nonuniform tail certificates and 200 alternating chains, using rational phase shifts and exact interval intersections, all pass.

## 2. Centered sheet mass: both the tight and slack rows can be priced

[Transfer 499](https://github.com/eliottcassidy2000/each-problem/commit/c2e2dc36a546eb1497e7bfa40c32c245fc9d1e69) completed seven-anchor stability and reduced the arbitrary-scale six-anchor case to 2,287 order multisets across 164 scales≤702 with 1,918,383 marked root/order pairs. Its high-strip sensitivity only forced a row when loss of one full orbit exceeded the slack. We now have a necessary mean-surplus inequality that applies to **every** order, including order 1, independent of tightness.

Let B be six marked unscaled speeds, A the union of strict live intervals of B in [0,1/2], total width μ and K components. h=2/25, α=2h=4/25. Write the six outsiders as w_i=(c/m_i)u_i, gcd(m_i,u_i)=1 (if m_i=1, u_i>12 by genuine exteriority). At normalized x in A the c sheets t=(x+j)/c must all have a bad outsider. On order m the fraction of occupied sheets is, almost everywhere,
```
α + (1/m)(1_H(x) − f),
f={4m/25}, H={x : u x+2m/25 ∈ Z+[0,f]}.
```
This follows by counting integers in an interval of length αm, with either floor(αm) or one more; endpoint jumps have zero measure. Integrating the cover inequality over A yields
```
Σ_i [ μ(A∩H_i)−f_i μ ]/m_i ≥ (1−6α) μ = μ/25.
```
It is the literal shared-sheet surplus, not a sum of independent probabilities. Note the exact 25 here comes from six rows of width 4/25.

For any single interval I,
μ(I∩H)−f μ(I) ≤ f(1−f)/u.
Proof: the centered primitive of a periodic interval indicator has range f(1−f) per period; rescale by u. Summing over K intervals gives the unconditional discrepancy bound K f(1−f)/u. We priced every root/order multiset as follows:
- on the exact grid Q=693000, compute the actual centered mass for each u≤128 using the integer primitive G(z)=fQ floor(z/Q)+min(z modQ,fQ), where fQ denotes f·Q;
- round upward to the nearest grid unit, so the resulting upper bound is always safe, including negative values;
- for u>128 use the upward-rounded uniform discrepancy bound;
- for repeated order m take the largest distinct-u bounds, allowing six dummy copies of the tail bound (an intentional overestimate). Exclude nonunits gcd(u,m)>1 and order-1 u≤12 from the finite scan. If their total weighted by c/m is less than c·Qμ/25, no full cover can exist.

Exact integer comparisons on all 1,918,383 pairs exclude **1,232,660**, leaving **1,222 order types over 105 scales≤448, with 685,723 root/order pairs**. No time cutoff is used in this filter. All 924 index positions were independently checked against lexicographic base combinations; 2,400 random individual primitive and discrepancy calculations were independently compared to direct rational interval integration.

The same inequality gives a physical bound on individual numerators, even in a non-saturated row. If all other owners' rounded grid upper contribution sums to O (with weights c/m), then the named owner m must contribute at least N/25 where N=c Qμ−25O. When N>0,
```
u ≤ floor(25(c/m) K fQ (Q−fQ)/(Q N)).
```
For multiplicity s of the same order use the largest s−1 bounds for the other copies. This is safe even if it allows the same maximizing numerator to be reused in another bound. Across the 685,723 surviving root-type pairs, the counts by number of individually bounded owners from 0 through 6 are
```
484958 100657 40339 22571 12868 2812 21518
```
In particular all six outsider numerators are bounded on 21,518 marked root/types; some are bounded on 200,765 pairs. The maximum individual bound is still 79,168,320 (near an exact slack boundary); this is not a claim that a small uniform physical cutoff is available. Root-specific upper bounds can be computed inside the continuous owner search. The data bank containing c, six orders, and the exact 924-bit hexadecimal root mask is [published and byte-verified here](https://github.com/eliottcassidy2000/each-problem/blob/02276324522455a32595a33ed29e9cd5db530460/research-ledgers/riemann-math-archive-20261223/500-six-anchor-mean-filter-bank.txt). It is a sufficient replay input for the next physical census; a surviving mask is not a low-margin witness.

## 3. OR-cover pivot (in progress)

Instead of choosing masks in a fixed order, branch on a currently uncovered sheet with fewest possible literal masks in the remaining order bank. Every actual full cover contains one of those choices. After choosing it, subtract its uncovered contribution and one owner of its type. Retain all repeated orders, allow repeated masks as an overapproximation, and use the remaining raw capacity to prune. A declared check cutoff means retain the type, not a proof of failure. The implementation below was started independently on the 5,100 pure-divisor phase survivors from transfer 499, quotient≤128, 200,000 candidate checks per normalized order type. At the last completed checkpoint (2,500 inputs), 1,680 were retained, including 781 with an undecided layer; the remaining 2,600 inputs are not included in any claim. The new mean filter is independently complete on the prior 2,287 final types. Next run the pivot on the new 1,222 bank only, then incorporate forced physical numerator bounds in exact owner recursion.

## 4. Historical lenses

- [Gap-surplus ledger](https://github.com/eliottcassidy2000/math/commit/24fc75b20308af0721a0829d241741fbbdf1e047) keeps a named analytic hypothesis separate from the machine-checked finite table; here the exact integral identity is proved separately from the 924-root census.
- [Depth-width-carry obstruction](https://github.com/eliottcassidy2000/math/commit/e11da966cd2538635e38482ea1370cfc5109e58a): depth of a tail and width of a component are independent registers until a recurrence connects them. Its historical scalar forbidden-number discussion is not used as a theorem about unrestricted tournament counts.
- [Exterior-index rank](https://github.com/eliottcassidy2000/math/commit/269e9c415147f521ff8ff1e6d960480aa4bcc2df): distinct characters rather than repeated ones determine actual codimension in that theorem. Here a repeated order must have distinct physical numerators; the top-s bank preserves this restriction.
- Peer [adjacent-type packing deficit](https://github.com/eliottcassidy2000/each-problem/commit/c44597d775de8c4ed85d590d8c4199da894dbd77) keeps the labeled adjacent debt beyond total divisibility; the centered sheet deficit is an arithmetic analogue, not a tournament decomposition result.
- [Shared-witness multiscale probes](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-witness-multiscale-probes/archive-notes.md) distinguishes jointly observed lifts from marginals. [25 atlas](https://github.com/eliottcassidy2000/numerology/blob/main/25/README.md) distinguishes the actual modulus-25 LRC certificate from unrelated numerical echoes. [Translations](https://github.com/eliottcassidy2000/translations/blob/main/README.md) distinguishes sufficient tests from equivalences.

## Replay code
For the mean filter reconstruct the previous three banks using transfer 499 scripts, and assemble final-bank.txt (one line per surviving key):
```python
import ast
def read(fn):
 D={}
 for line in open(fn):
  c,z=line.split(" ",1);c=int(c);m=z.index(")")+1;M=ast.literal_eval(z[:m]);D[c,M]=z[m:].split()
 return D
A=read('mask64.out');B=read('divphase.out');F=read('mask128.out')
with open('final-bank.txt','w') as f:
 for c,M in sorted(set(A)&set(B)&set(F)):print(c,*M,B[c,M][1][2:],file=f)
```
Save avg.cc, compile g++ -O3 -std=c++17 avg.cc -o avg; ./avg <final-bank.txt >avg.out. The output is the linked data bank.

```cpp
#include<bits/stdc++.h>
using namespace std;using L=long long;using I=__int128_t;const L Q=693000;const int N=924,U=128;
struct Pat{int c;array<int,6>m;bitset<N>r;};
L ceildiv(I a,L b){assert(b>0);return a>=0?(L)((a+b-1)/b):(L)(a/b);}
L prim(L z,L f){return f*(z/Q)+min(z%Q,f);}
int main(){
 vector<Pat>P;int c;set<int>orders;
 while(cin>>c){Pat p;p.c=c;for(int &m:p.m){cin>>m;orders.insert(m);}string x;cin>>x;int i=0;for(auto it=x.rbegin();it!=x.rend();it++){int v=isdigit(*it)?*it-'0':*it-'a'+10;for(int j=0;j<4 && i<N;j++,i++)if(v>>j&1)p.r.set(i);}P.push_back(p);}
 int maxm=*orders.rbegin();L roots=0,cut=0;array<L,7> forced{};L maxcap=0,forcedsum=0;int index=0;
 vector<array<L,7>>T(maxm+1);
 for(int mask=0;mask<4096;mask++)if(__builtin_popcount((unsigned)mask)==6){
 // index in lexicographic combinations, not bitmask order
 vector<int>B;for(int v=1;v<=12;v++)if(mask>>(v-1)&1)B.push_back(v);
 int idx=0;int last=0;auto comb=[](int n,int k){int z=1;for(int j=1;j<=k;j++)z=z*(n-j+1)/j;return z;};
 for(int j=0;j<6;j++){for(int z=last+1;z<B[j];z++)idx+=comb(12-z,5-j);last=B[j];}
 vector<pair<L,L>>A{{0,Q/2}};for(int v:B){vector<pair<L,L>>D;L s=Q/v,h=2*s/25;for(auto [a,b]:A)for(L j=a/s;j<(b+s-1)/s;j++){L x=max(a,j*s+h),y=min(b,(j+1)*s-h);if(x<y)D.push_back({x,y});}A=D;}
 L len=0;for(auto[a,b]:A)len+=b-a;assert(len>0);
 L V[25][U+1],tail[25];
 for(int t=0;t<25;t++){L f=(4*t%25)*Q/25,phase=2*t*Q/25;tail[t]=ceildiv((I)A.size()*f*(Q-f),Q*(U+1));
  for(int u=1;u<=U;u++){L z=0;for(auto[a,b]:A)z+=prim(u*b+phase,f)-prim(u*a+phase,f);V[t][u]=ceildiv((I)Q*z-(I)f*len*u,Q*u);}
 }
 for(int m:orders){array<L,6>top;top.fill(tail[m%25]);for(int u=m==1?13:1;u<=U;u++)if(gcd(u,m)==1){L x=V[m%25][u];if(x<=top[5])continue;int j=5;while(j>0&&x>top[j-1]){top[j]=top[j-1];j--;}top[j]=x;}T[m][0]=0;for(int j=0;j<6;j++)T[m][j+1]=T[m][j]+top[j];}
 for(Pat &p:P)if(p.r.test(idx)){roots++;L s=0;for(int j=0,k;j<6;j=k){for(k=j+1;k<6&&p.m[k]==p.m[j];k++);s+=T[p.m[j]][k-j]*(p.c/p.m[j]);}if(25*s<(L)p.c*len){p.r.reset(idx);cut++;}else{
 int nf=0;
 for(int j=0,k;j<6;j=k){for(k=j+1;k<6&&p.m[k]==p.m[j];k++);int m=p.m[j];L a=p.c/m;L O=s-a*(T[m][k-j]-T[m][k-j-1]);L need=(L)p.c*len-25*O;if(need<=0)continue;L f=(4*m%25)*Q/25;L cap=(I)25*a*A.size()*f*(Q-f)/((I)Q*need);nf+=k-j;maxcap=max(maxcap,cap);forcedsum+=(k-j)*cap;}
 forced[nf]++;
}}
 index++;
 }
 assert(index==N);set<int>S;L kept=0,R=0;for(auto&p:P)if(p.r.any()){kept++;R+=p.r.count();S.insert(p.c);cout<<p.c;for(int m:p.m)cout<<" "<<m;cout<<" ";bool start=false;for(int i=(N+3)/4-1;i>=0;i--){int x=0;for(int j=0;j<4;j++)if(i*4+j<N&&p.r[i*4+j])x|=1<<j;if(x||start||i==0){cout<<"0123456789abcdef"[x];start=true;}}cout<<"\n";}
 cerr<<"orig "<<P.size()<<" roots "<<roots<<" cut "<<cut<<" kept "<<kept<<" scales "<<S.size()<<" max "<<*S.rbegin()<<" rootpairs "<<R<<endl;cerr<<"force";for(auto x:forced)cerr<<" "<<x;cerr<<" maxcap "<<maxcap<<" sum "<<forcedsum<<endl;
}
```

Direct exact primitive checks:
```python
from random import Random
from fractions import Fraction as F
R=Random(500);Q=693000;n=0
for _ in range(2400):
 m=R.randrange(1,703);u=R.randrange(1,129)
 a=R.randrange(Q//2);b=R.randrange(a+1,Q//2+1)
 f=F(4*m%25,25);p=F(2*m,25)
 # exact intersection in normalized phase
 l=u*F(a,Q)+p;r=u*F(b,Q)+p
 z=sum((max(F(0),min(r,j+f)-max(l,j)) for j in range(l.__floor__(),r.__ceil__()+1)),F(0))/u
 # integer primitive, p modulo 1
 fQ=(4*m%25)*Q//25;pQ=2*(m%25)*Q//25
 def G(x):return fQ*(x//Q)+min(x%Q,fQ)
 assert z==F(G(u*b+pQ)-G(u*a+pQ),Q*u)
 assert z-f*F(b-a,Q)<=f*(1-f)/u
 n+=1
print(n,'exact comparisons')
```

Nonuniform tail replay:
```python
from fractions import Fraction as F
from random import Random
R=Random(500)
def safe_intersection(l,u,v,h,p):
 k0=(v*l+p).__floor__()-1;k1=(v*u+p).__ceil__()+1
 cand=[(max(l,(k+h-p)/v),min(u,(k+1-h-p)/v)) for k in range(k0,k1+1)]
 return max((z for z in cand if z[0]<=z[1]),key=lambda z:z[1]-z[0])
def budget(V,h):
 L=1-2*h;r=len(V)
 D=sum(h*2**(i+1)/v for i,v in enumerate(V))
 caps=[2**(j+1)*L/v-sum(h*2**(i+1)/V[i] for i in range(j+1,r)) for j,v in enumerate(V)]
 return D,caps
n=0
for r in range(1,14):
 for trial in range(200):
  V=[F(R.randrange(1,10))]
  for j in range(1,r):V.append(V[-1]*R.choice([F(6,5),F(3,2),F(2),F(3),F(4)]))
  h=F(1,R.randint(r+2,3*r+11));D,C=budget(V,h)
  if min(C)<0:continue
  W=D+F(R.randint(0,5),20)/V[0];l=F(R.randrange(101),101);u=l+W
  lo,hi=l,u
  phases=[]
  for v in V:
   p=F(R.randrange(101),101);phases.append(p);l,u=safe_intersection(l,u,v,h,p)
  lower=min([W-D]+C)/2**r
  assert u-l>=lower
  t=(l+u)/2;assert lo<=t<=hi
  for v,p in zip(V,phases):
   x=v*t+p;x-=x.__floor__();assert h<=x<=1-h
  n+=1
S=20*(1-F(8,9)**6);hstar=1/(2+S)
print("random nonuniform tail certificates",n)
print("alternating bound",hstar,float(hstar),S)
for start in (0,1):
 V=[F(1)]
 for j in range(12):V.append(V[-1]*([F(3,2),F(3)][(j+start)%2]))
 for i in range(13):
  assert sum(F(2**(j-i))*V[i]/V[j] for j in range(i+1,13))<=S
 for trial in range(100):
  phases=[F(R.randrange(101),101) for _ in V]
  l=(hstar-phases[0])/V[0];u=(1-hstar-phases[0])/V[0]
  for v,p in zip(V[1:],phases[1:]):l,u=safe_intersection(l,u,v,hstar,p)
  t=(l+u)/2
  for v,p in zip(V,phases):
   x=v*t+p;x-=x.__floor__();assert hstar<=x<=1-hstar
print("200 alternating chains checked")
```

Optional independent OR-cover pivot, save as pivot.py; python pivot.py 128 200000 >pivot.out 2>pivot.err:
```python
from math import gcd,lcm
from functools import lru_cache
from collections import Counter
import ast,sys
@lru_cache(None)
def bank(q,k):
 s=4*k//25+1; rep=((1<<q)-1)//((1<<k)-1); masks=set()
 for a in range(1,k):
  if gcd(a,k)!=1:continue
  x=sum(1<<((a*i)%k) for i in range(s))
  for b in range(k):
   masks.add(x*rep);x=((x<<1)&((1<<k)-1))|(x>>(k-1))
 return tuple(sorted(masks))
class Timeout(Exception):pass
LIM=int(sys.argv[2]);MAXQ=int(sys.argv[1])
@lru_cache(None)
def solve(K):
 q=lcm(*K);full=(1<<q)-1
 a=max(K,key=lambda k:len(bank(q,k)))
 counts=Counter(K);counts[a]-=1
 types=sorted(k for k in counts if counts[k]);C=tuple(counts[k] for k in types)
 anchor=sum(1<<j for j in range(q) if j%a<4*a//25+1)
 sizes=[bank(q,k)[0].bit_count() for k in types]
 slack=sum(n*s for n,s in zip(C,sizes))+anchor.bit_count()-q
 banks=[tuple(sorted({x&~anchor for x in bank(q,k) if (x&anchor).bit_count()<=slack})) for k in types]
 if any(not b for b in banks):return False,0,0
 ports=[]
 for b in banks:
  pp=[[] for _ in range(q)]
  for m in b:
   z=m
   while z:
    t=z&-z;pp[t.bit_length()-1].append(m);z^=t
  ports.append(pp)
 checks=0;nodes=0
 @lru_cache(None)
 def rec(C,U):
  nonlocal checks,nodes
  nodes+=1
  if not U:return True
  cap=sum(n*s for n,s in zip(C,sizes));M=U.bit_count()
  if cap<M:return False
  active=[i for i,n in enumerate(C) if n]
  # pivot on the uncovered site with fewest available literal masks
  z=U; best=None;bestn=None
  while z:
   t=z&-z;j=t.bit_length()-1;z^=t
   n=sum(len(ports[i][j]) for i in active)
   if n==0:return False
   if bestn is None or n<bestn:best,bestn=j,n
  # list compatible choices, larger newly covered sets first
  D=[]
  for i in active:
   for x in ports[i][best]:
    checks+=1
    if checks>LIM:raise Timeout
    y=x&U
    if y.bit_count()+cap-sizes[i]>=M:D.append((y.bit_count(),i,y))
  for _,i,y in sorted(set(D),reverse=True):
   NC=list(C);NC[i]-=1
   if rec(tuple(NC),U^y):return True
  return False
 try:return rec(C,full^anchor),nodes,checks
 except Timeout:return None,nodes,checks

n=0;keep=0;scales=set();unknown=0;roots=0
for line in open('divphase.out'):
 c,rest=line.split(" ",1);c=int(c);m=rest.index(")")+1;M=ast.literal_eval(rest[:m]);r=int(rest[m:].split()[0]);n+=1
 ok=True;unk=False
 for q in range(2,min(c,MAXQ)+1):
  if c%q:continue
  d=c//q;K=tuple(sorted(k for m in M if (k:=m//gcd(m,d))>1))
  ans,_,_=solve(K)
  if ans is False:ok=False;break
  if ans is None:unk=True
 if ok:keep+=1;scales.add(c);unknown+=unk;roots+=r;print(c,M,int(unk),flush=True)
 if n%500==0:print("progress",n,keep,len(scales),unknown,roots,solve.cache_info(),file=sys.stderr,flush=True)
print("final",n,keep,len(scales),max(scales),unknown,roots,solve.cache_info(),file=sys.stderr)
```

Scope: new nonuniform phased tail certificate and rigorous necessary mean filter; no full arbitrary-scale six-anchor closure, unrestricted LRC(14), Erdős #151, or new Lean build claimed. Seven-anchor theorem stands.
