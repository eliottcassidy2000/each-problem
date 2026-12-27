# Transfer 678 — the full 191 first-rung census and its forced tower

[Archive S138](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L1025), [actual min-conflicts source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_minconflicts_p191_boxeph_S138.py). The source's 3/15,2/15,2/2 results were heuristic admits, not exclusions. We exhaust its complete first-rung phase space (no sparse assumption) and identify the exact tower on those named bases, including the extra ×14 admit.

**Exact full ×7 census (p191).** For all 25 original seed1913 bases generated in S136 (first 15 are S138), fix the canonical signed p-residue of each of the 13 slots. A lift mod7p is primitive when at least one of its phases mod7 is nonzero. The full gate requires the closed band p/2 at every scale. Exactly bases 0 and 11 admit primitive lifts, each with precisely SIX choices (one common unit orbit), the other 23 have NONE. On base0 the unique nonzero slot is 12; on base11 it is 4 (0-indexed); all other slots must be zero mod7. The two pure-p covers of size12 are unique as named covers. This proves exact existence and counts for the sample, not merely a bound: 204750 zero subsets, 189333 capacity rejections, 15825621 phase DFS nodes. The first-15 portion has exactly 12 canonical lifts (9721653 nodes); the remaining ten have none. The 25 original base inputs are in 677. Canonical sign means one sign representative at p; if one retains independent signed p-residues, multiply labeled choices by 2^13 (mod7 phases adjusted by sign), not an unlabeled count.

**Proof engine.** Classify Z the zero-phase slots, k=13-|Z|. Pure-7 scales force Z nonempty; primitive forces k>=1. For t=1..95 set j_i to the centered representative of 7*r_i*t mod191, reduced mod7. The scale has b≡7t mod191, so a zero phase hits its entire seven-seat row iff j_i=0. An ordinary unit phase u_i hits exactly the single seat j_i/u_i mod7. If Z covers every row, count 6^k freely. Otherwise each uncovered row needs at least one zero column owner and at least six ordinary slots with j_i!=0. Require all six nonzero seats in each uncovered row, with the same named u_i for all rows. Quotient rows only if their complete coefficient vectors on ordinary slots differ by a common nonzero scalar (zero locations equal), a reversible row reindexing. Fix one ordinary phase to 1 by common unit multiplication; recursively assign all six phases to each remaining slot, checking the actual number of unassigned nonzero hits available in every row. Multiply count by 6. This is complete; no search cap, all-positive representative checks included. All-zero board excluded from primitive count (it always passes these level-one bases).

**Full ×14 correction.** Every primitive ×14 lift projects to a primitive ×7 lift at the same named base. Exhaust its parity choices: on each of 0 and 11, exactly six primitive ×14 lifts (12 zeros mod14 and one odd ordinary phase); on all other bases none. But S138's acceptance test checks any v not divisible14 and at least one even and odd speed; it does NOT require a name nondivisible7. Among all-7-divisible boards with both 0,7 classes mod14, the only additional admissible bases are 0,11 and 12, one mixed board each in canonical-signed coordinates. Thus the historical 3/15 admit count is exact for the predicate it implemented, but its third admit must be a nonprimitive-7 board at base12. Explicit example for that extra board:
[203,1351,2317,49,434,2345,637,2548,77,1988,1043,280,2191].
It is improper mod2674, every speed divisible7. Pure sign changes do not remove the gcd defect. Exact parity-mask enumeration corroborates the two sparse-sector counts from 677 and resolves the entire remaining dense ×14 sector for these bases by projection.

**All pure seven-power lifts forced on the original 25 bases.** For base0 and base11 the complete primitive lift set modulo 7^a*191, a>=1, consists of the SAME twelve slots zero mod7^a and the one remaining slot arbitrary unit mod7^a. Canonical count 6*7^(a-1) per base. No other base can admit any primitive lift because projection to ×7 would contradict the full first-rung census. Induction: reducing the a-th lift to the (a-1)-th gives those 12 names divisible by 7^(a-1) and exactly one lower name. Apply 676's exact top-layer reduction: divided top list alone must cover ×7. Rescale the p-residues by the common factor 7^(a-1) using a CRT unit congruent1 mod7, returning to the original named residues. If any of the twelve divided phases is nonzero, adjoining the omitted name with mod7 phase0 yields a primitive first-rung lift whose ordinary slot is NOT the single permitted slot, contrary to the full census. Thus all top phases vanish mod7 as claimed. Conversely those 12 zeros alone cover the pure-p grid, so every refinement of the single unit phase works. In particular ×49 gives exactly 42 lifts per surviving base, not an unrestricted refinement plateau: each deeper conditional fraction is 7/7^13=7^-12, while optimizer success remains 2/2. The source's "collapse at first rung, plateau later" concerns existence in this sample, not a plateau of counts or conditional probabilities. This proof now controls dense as well as sparse primitive lifts for these named bases at every height.

**Independent control.** Entire 42-base greedy-max-cover sample from 675 also exhausted at ×7: 246 canonical primitive lifts in total; 31 bases admit only wholesale (minZ12), 9 none, and both AP/GW control bases have a single nonwholesale orbit each of six lifts (minZ1). The control patterns are 2461350246135 and 2461350246156; they agree with the obvious actual speed lists after scaling the phase. Hence the dense/different-type control was not removed by our pruning. 32,220,630 phase nodes. The difference from the source 25 depends on generation bias, not a population probability claim. The 31 noncontrol surviving greedy bases may have more than one ordinary-slot choice; no unique-slot tower conclusion is asserted for those without that property.

Archive lenses:
- [S177 fractional simplex](https://github.com/eliottcassidy2000/math/commit/8391737ca96e0211ef6cb74f803c3c4e3f252ce6) separates exact generating coefficients from their growth; here 6*7^(a-1) is a true lift count, not an inference from a density sample.
- [S57 constant residues](https://github.com/eliottcassidy2000/math/commit/b1b20f14bba13f3d3f6e4960e083eb8a5fc22429) demonstrates a finite prime bank can miss a composite-clock escape; here actual named ×7 compatibility must be tested, and the first-rung obstruction is proved only on specified bases.
- [S73 Chebyshev alternation](https://github.com/eliottcassidy2000/math/commit/d9d355f84ba46ed041d94dbb0f580626497075dc) retains binding owners at a minimax; the unique ordinary slot is a different binding mark, not a claimed continuous minimax theorem.
- [Peer antipodal controller](https://github.com/eliottcassidy2000/each-problem/commit/90e71dbe364495fc9031a477ae2f494658ed913c) gives exact 2^f lifts by named controls rather than independent signs; the present tower leaves one free unit phase and twelve forced sheets.
- Supporting [unit-anchor atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md), [seven coordinate](https://github.com/eliottcassidy2000/numerology/blob/main/first-42/README.md), [proper coset-cover budget](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md) motivate retaining the named carrier. No claim of a general first-rung collapse asymptotic or unrestricted Lonely Runner proof.

Replay: compile r678.cpp with -O3 -std=c++20; prepend 191 to the 13-name rows of r676-source191.in (omit its first line, which includes the prime count) or r675-191.in. Split first15/last10 to match the printed file labels. Phase verification and ×14/49 cascade check scripts and outputs below.

### r678.cpp
```cpp
#include <cstdint>
#include <iostream>
#include <vector>
#include <algorithm>
#include <bit>
#include <array>
using namespace std;using U=__uint128_t;
int p,N,nr,nk,a[13],jv[13][127],order[13],rows[127],val[13][127][6],remain[14][127],used[127],assign[13],example[13];
U ZM[13],FULL;uint64_t nodes=0,profiles=0,capkill=0,p6[14],hist[14],nonwhole[14];int firstZ;
uint64_t dfs(int k){
 nodes++;
 if(k==nk){if(firstZ<0){firstZ=13-nk;for(int i=0;i<13;i++)example[i]=assign[i];}return 1;}
 int i=order[k];uint64_t total=0;
 for(int c=0;c<(k?6:1);c++){
  int old[127];bool ok=true;
  for(int r=0;r<nr;r++){
   old[r]=used[r];int v=old[r]|val[i][rows[r]][c];
   if(6-popcount((unsigned)v)>remain[k+1][r]){ok=false;break;}
  }
  if(!ok)continue;
  for(int r=0;r<nr;r++)used[r]|=val[i][rows[r]][c];
  assign[i]=c+1;total+=dfs(k+1);
  for(int r=0;r<nr;r++)used[r]=old[r];
 }
 return total;
}
void profile(int Z){
 profiles++;U cover=0;for(int i=0;i<13;i++)if(Z>>i&1)cover|=ZM[i];
 int K=8191^Z;nk=popcount((unsigned)K);int z=13-nk;
 if(cover==FULL){hist[z]+=p6[nk];if(firstZ<0){firstZ=z;for(int i=0;i<13;i++)example[i]=(Z>>i&1)?0:1;}return;}
 if(nk<7){capkill++;return;}
 nr=0;int weight[13]={};
 for(int t=0;t<N;t++)if(!(cover>>t&1)){
  int nz=0,zz=0;for(int i=0;i<13;i++)if(K>>i&1){if(jv[i][t])nz++;else zz++;}
  if(!zz||nz<6){capkill++;return;}
  // distinct rows up to common scalar multiplication of nonzero jv
  bool duplicate=false;
  for(int r=0;r<nr&&!duplicate;r++){
   bool e=true;int f=-1;
   for(int i=0;i<13;i++)if(K>>i&1){
    int u=jv[i][t],v=jv[i][rows[r]];
    if((u==0)!=(v==0)){e=false;break;}
    if(!u)continue;
    int x=1;while(x*v%7!=u)x++;
    if(f<0)f=x;else if(f!=x){e=false;break;}
   }
   duplicate=e;
  }
  if(duplicate)continue;
  rows[nr++]=t;for(int i=0;i<13;i++)if((K>>i&1)&&jv[i][t])weight[i]+=1<<(12-nz);
 }
 int n=0;for(int i=0;i<13;i++)if(K>>i&1)order[n++]=i;
 sort(order,order+nk,[&](int i,int j){return weight[i]>weight[j];});
 for(int i=0;i<13;i++)assign[i]=0;
 for(int r=0;r<nr;r++){remain[nk][r]=0;used[r]=0;for(int k=nk-1;k>=0;k--)remain[k][r]=remain[k+1][r]+(jv[order[k]][rows[r]]!=0);}
 uint64_t c=6*dfs(0);hist[z]+=c;nonwhole[z]+=c;
}
int main(){cin>>p;N=p/2;FULL=(U(1)<<N)-1;p6[0]=1;for(int i=1;i<=13;i++)p6[i]=6*p6[i-1];int bi=0,x;
 while(cin>>x){a[0]=x;for(int i=1;i<13;i++)cin>>a[i];
 for(int i=0;i<13;i++){ZM[i]=0;for(int t=0;t<N;t++){int j=7*a[i]*(t+1)%p;if(j>N)j-=p;j=(j%7+7)%7;jv[i][t]=j;if(!j)ZM[i]|=U(1)<<t;for(int c=1;c<=6;c++){int inv=1;while(inv*c%7!=1)inv++;int b=j*inv%7;val[i][t][c-1]=b?1<<(b-1):0;}}}
 uint64_t sn=nodes,sp=profiles,sf=capkill;for(int z=0;z<=13;z++)hist[z]=nonwhole[z]=0;firstZ=-1;
 for(int z=1;z<=12;z++)for(int Z=1;Z<8191;Z++)if(popcount((unsigned)Z)==z)profile(Z);
 uint64_t t=0,n=0;for(int z=1;z<=12;z++){t+=hist[z];n+=nonwhole[z];}
 cout<<"BASE "<<bi++<<" TOTAL "<<t<<" nonwholesale "<<n<<" minZ "<<firstZ<<" nodes "<<nodes-sn<<" profiles "<<profiles-sp<<" capacityfail "<<capkill-sf<<" HIST ";for(int z=1;z<=12;z++)if(hist[z])cout<<z<<":"<<hist[z]<<",";cout<<" example ";if(firstZ>=0)for(int d:example)cout<<d;cout<<endl;
 }
}

```

### r678-verify.py
```python
from math import gcd
from collections import Counter
def direct(a,p,c):
 v=[r+p*((d-r)*pow(p,-1,7)%7) for r,d in zip(a,c)]
 assert any(x%7 for x in v)
 Q=7*p
 return all(any(min(x*b%Q,-x*b%Q)<=Q//14 for x in v) for b in range(1,Q//2+1))
for fname,rows in [('r678-191.out',open('r676-source191.in').read().splitlines()[1:16]),('r678-191b.out',open('r676-source191.in').read().splitlines()[16:]),('r678-191greedy.out',open('r675-191.in').read().splitlines()[1:])]:
 n=0;A=[l.split() for l in open(fname)]
 for l,row in zip(A,rows):
  a=list(map(int,row.split()))
  if int(l[3])==0:continue
  t=list(map(int,l[-1]));assert direct(a,191,t)
  for u in range(1,7):
   assert direct(a,191,[u*c%7 for c in t]);n+=1
 print(fname,'base count',len(A),'primitive lifts',sum(int(x[3]) for x in A),'nonwholesale',sum(int(x[5]) for x in A),'nodes',sum(int(x[9]) for x in A),'profiles',sum(int(x[11]) for x in A),'capacityfail',sum(int(x[13]) for x in A),'minZhist',dict(Counter(int(x[7]) for x in A)),'checks',n)

```

### r678-cascade.py
```python
from collections import Counter
from itertools import product
P=191
rows=[list(map(int,l.split())) for l in open('r676-source191.in').read().splitlines()[1:]]
def dist(x,m):return min(x%m,-x%m)
def crt(r,c,m):return r+P*((c-r)*pow(P,-1,m)%m)
def direct(V,Q):return all(any(dist(v*b,Q)<=Q//14 for v in V) for b in range(1,Q//2+1))
def masks(r,c):
 Q=14*P;v=crt(r,c,14)
 return sum(1<<(b-1) for b in range(1,Q//2+1) if dist(v*b,Q)<=P)
for i,a in enumerate(rows):
 if i in {0,11}:j=12 if i==0 else 4
 M=[[masks(r,c) for c in range(14)] for r in a];FULL=(1<<(7*P))-1
 def pass14(t):
  C=0
  for u,c in enumerate(t):C|=M[u][c]
  return C==FULL
 deg=0;proper=0;wit=None
 for x in product((0,7),repeat=13):
  if not pass14(x):continue
  if 7 in x:deg+=1
 if i in {0,11}:
  for c in range(1,14):
   if c%7==0:continue
   for t in product((0,7),repeat=12):
    x=list(t);x.insert(j,c)
    if not pass14(x):continue
    if not any(v%2 for v in x):continue
    proper+=1
    V=[crt(r,v,14) for r,v in zip(a,x)]
    assert direct(V,2674)
    wit=V
  count=0
  for c in range(1,49):
   if c%7==0:continue
   V=[crt(r,c if u==j else 0,49) for u,r in enumerate(a)]
   assert direct(V,9359);count+=1
  assert count==42
 print(i,'primitive14',proper,'degenerate14_mixed',deg,'witness',wit)

```

### r678-191.out
```text
BASE 0 TOTAL 6 nonwholesale 0 minZ 12 nodes 786730 profiles 8190 capacityfail 7609 HIST 12:6, example 0000000000001
BASE 1 TOTAL 0 nonwholesale 0 minZ -1 nodes 806429 profiles 8190 capacityfail 7599 HIST  example 
BASE 2 TOTAL 0 nonwholesale 0 minZ -1 nodes 403503 profiles 8190 capacityfail 7499 HIST  example 
BASE 3 TOTAL 0 nonwholesale 0 minZ -1 nodes 765255 profiles 8190 capacityfail 7611 HIST  example 
BASE 4 TOTAL 0 nonwholesale 0 minZ -1 nodes 573387 profiles 8190 capacityfail 7622 HIST  example 
BASE 5 TOTAL 0 nonwholesale 0 minZ -1 nodes 463313 profiles 8190 capacityfail 7500 HIST  example 
BASE 6 TOTAL 0 nonwholesale 0 minZ -1 nodes 760004 profiles 8190 capacityfail 7305 HIST  example 
BASE 7 TOTAL 0 nonwholesale 0 minZ -1 nodes 1022658 profiles 8190 capacityfail 7590 HIST  example 
BASE 8 TOTAL 0 nonwholesale 0 minZ -1 nodes 217482 profiles 8190 capacityfail 7597 HIST  example 
BASE 9 TOTAL 0 nonwholesale 0 minZ -1 nodes 279410 profiles 8190 capacityfail 7656 HIST  example 
BASE 10 TOTAL 0 nonwholesale 0 minZ -1 nodes 957669 profiles 8190 capacityfail 7409 HIST  example 
BASE 11 TOTAL 6 nonwholesale 0 minZ 12 nodes 739413 profiles 8190 capacityfail 7603 HIST 12:6, example 0000100000000
BASE 12 TOTAL 0 nonwholesale 0 minZ -1 nodes 583737 profiles 8190 capacityfail 7513 HIST  example 
BASE 13 TOTAL 0 nonwholesale 0 minZ -1 nodes 720991 profiles 8190 capacityfail 7610 HIST  example 
BASE 14 TOTAL 0 nonwholesale 0 minZ -1 nodes 641672 profiles 8190 capacityfail 7647 HIST  example 

```

### r678-191b.out
```text
BASE 0 TOTAL 0 nonwholesale 0 minZ -1 nodes 596639 profiles 8190 capacityfail 7669 HIST  example 
BASE 1 TOTAL 0 nonwholesale 0 minZ -1 nodes 633724 profiles 8190 capacityfail 7709 HIST  example 
BASE 2 TOTAL 0 nonwholesale 0 minZ -1 nodes 578219 profiles 8190 capacityfail 7555 HIST  example 
BASE 3 TOTAL 0 nonwholesale 0 minZ -1 nodes 517908 profiles 8190 capacityfail 7466 HIST  example 
BASE 4 TOTAL 0 nonwholesale 0 minZ -1 nodes 788736 profiles 8190 capacityfail 7494 HIST  example 
BASE 5 TOTAL 0 nonwholesale 0 minZ -1 nodes 758285 profiles 8190 capacityfail 7592 HIST  example 
BASE 6 TOTAL 0 nonwholesale 0 minZ -1 nodes 342949 profiles 8190 capacityfail 7717 HIST  example 
BASE 7 TOTAL 0 nonwholesale 0 minZ -1 nodes 547562 profiles 8190 capacityfail 7613 HIST  example 
BASE 8 TOTAL 0 nonwholesale 0 minZ -1 nodes 597474 profiles 8190 capacityfail 7548 HIST  example 
BASE 9 TOTAL 0 nonwholesale 0 minZ -1 nodes 742472 profiles 8190 capacityfail 7600 HIST  example 

```

### r678-191greedy.out
```text
BASE 0 TOTAL 6 nonwholesale 6 minZ 1 nodes 836207 profiles 8190 capacityfail 6935 HIST 1:6, example 2461350246135
BASE 1 TOTAL 6 nonwholesale 6 minZ 1 nodes 811324 profiles 8190 capacityfail 7202 HIST 1:6, example 2461350246156
BASE 2 TOTAL 6 nonwholesale 0 minZ 12 nodes 622112 profiles 8190 capacityfail 7485 HIST 12:6, example 0000000100000
BASE 3 TOTAL 6 nonwholesale 0 minZ 12 nodes 370149 profiles 8190 capacityfail 7483 HIST 12:6, example 0001000000000
BASE 4 TOTAL 6 nonwholesale 0 minZ 12 nodes 632030 profiles 8190 capacityfail 7256 HIST 12:6, example 0000000000001
BASE 5 TOTAL 6 nonwholesale 0 minZ 12 nodes 688345 profiles 8190 capacityfail 7335 HIST 12:6, example 0000010000000
BASE 6 TOTAL 6 nonwholesale 0 minZ 12 nodes 1668861 profiles 8190 capacityfail 7135 HIST 12:6, example 0000000000001
BASE 7 TOTAL 0 nonwholesale 0 minZ -1 nodes 782782 profiles 8190 capacityfail 7320 HIST  example 
BASE 8 TOTAL 6 nonwholesale 0 minZ 12 nodes 963208 profiles 8190 capacityfail 7225 HIST 12:6, example 0000000000010
BASE 9 TOTAL 0 nonwholesale 0 minZ -1 nodes 1297089 profiles 8190 capacityfail 7222 HIST  example 
BASE 10 TOTAL 6 nonwholesale 0 minZ 12 nodes 774623 profiles 8190 capacityfail 7365 HIST 12:6, example 0100000000000
BASE 11 TOTAL 6 nonwholesale 0 minZ 12 nodes 1059226 profiles 8190 capacityfail 7380 HIST 12:6, example 0000000010000
BASE 12 TOTAL 12 nonwholesale 0 minZ 12 nodes 301626 profiles 8190 capacityfail 7464 HIST 12:12, example 0100000000000
BASE 13 TOTAL 0 nonwholesale 0 minZ -1 nodes 421033 profiles 8190 capacityfail 7490 HIST  example 
BASE 14 TOTAL 6 nonwholesale 0 minZ 12 nodes 857959 profiles 8190 capacityfail 7387 HIST 12:6, example 0000000100000
BASE 15 TOTAL 6 nonwholesale 0 minZ 12 nodes 705104 profiles 8190 capacityfail 7449 HIST 12:6, example 0000000000100
BASE 16 TOTAL 6 nonwholesale 0 minZ 12 nodes 1162699 profiles 8190 capacityfail 7191 HIST 12:6, example 0000000000010
BASE 17 TOTAL 6 nonwholesale 0 minZ 12 nodes 657043 profiles 8190 capacityfail 7476 HIST 12:6, example 0000000010000
BASE 18 TOTAL 12 nonwholesale 0 minZ 12 nodes 429090 profiles 8190 capacityfail 7447 HIST 12:12, example 0000000001000
BASE 19 TOTAL 6 nonwholesale 0 minZ 12 nodes 837614 profiles 8190 capacityfail 7314 HIST 12:6, example 0001000000000
BASE 20 TOTAL 6 nonwholesale 0 minZ 12 nodes 859198 profiles 8190 capacityfail 7389 HIST 12:6, example 0000000001000
BASE 21 TOTAL 12 nonwholesale 0 minZ 12 nodes 564807 profiles 8190 capacityfail 7367 HIST 12:12, example 0000000100000
BASE 22 TOTAL 6 nonwholesale 0 minZ 12 nodes 718810 profiles 8190 capacityfail 7362 HIST 12:6, example 0000000000010
BASE 23 TOTAL 0 nonwholesale 0 minZ -1 nodes 766637 profiles 8190 capacityfail 7666 HIST  example 
BASE 24 TOTAL 6 nonwholesale 0 minZ 12 nodes 818731 profiles 8190 capacityfail 7190 HIST 12:6, example 0000000000100
BASE 25 TOTAL 12 nonwholesale 0 minZ 12 nodes 279098 profiles 8190 capacityfail 7342 HIST 12:12, example 0000000010000
BASE 26 TOTAL 12 nonwholesale 0 minZ 12 nodes 682665 profiles 8190 capacityfail 7301 HIST 12:12, example 0001000000000
BASE 27 TOTAL 6 nonwholesale 0 minZ 12 nodes 926628 profiles 8190 capacityfail 7412 HIST 12:6, example 0000000000010
BASE 28 TOTAL 6 nonwholesale 0 minZ 12 nodes 663781 profiles 8190 capacityfail 7294 HIST 12:6, example 0000000010000
BASE 29 TOTAL 6 nonwholesale 0 minZ 12 nodes 1529070 profiles 8190 capacityfail 7222 HIST 12:6, example 0000000010000
BASE 30 TOTAL 0 nonwholesale 0 minZ -1 nodes 565741 profiles 8190 capacityfail 7386 HIST  example 
BASE 31 TOTAL 12 nonwholesale 0 minZ 12 nodes 1090905 profiles 8190 capacityfail 7393 HIST 12:12, example 0000000010000
BASE 32 TOTAL 6 nonwholesale 0 minZ 12 nodes 1357064 profiles 8190 capacityfail 7175 HIST 12:6, example 0001000000000
BASE 33 TOTAL 0 nonwholesale 0 minZ -1 nodes 561820 profiles 8190 capacityfail 7261 HIST  example 
BASE 34 TOTAL 6 nonwholesale 0 minZ 12 nodes 605570 profiles 8190 capacityfail 7491 HIST 12:6, example 0000000010000
BASE 35 TOTAL 12 nonwholesale 0 minZ 12 nodes 516638 profiles 8190 capacityfail 7477 HIST 12:12, example 0000000000001
BASE 36 TOTAL 6 nonwholesale 0 minZ 12 nodes 466742 profiles 8190 capacityfail 7428 HIST 12:6, example 0000000000100
BASE 37 TOTAL 12 nonwholesale 0 minZ 12 nodes 522006 profiles 8190 capacityfail 7330 HIST 12:12, example 0000000000001
BASE 38 TOTAL 0 nonwholesale 0 minZ -1 nodes 365495 profiles 8190 capacityfail 7609 HIST  example 
BASE 39 TOTAL 6 nonwholesale 0 minZ 12 nodes 818732 profiles 8190 capacityfail 7224 HIST 12:6, example 0000000000001
BASE 40 TOTAL 0 nonwholesale 0 minZ -1 nodes 632639 profiles 8190 capacityfail 7448 HIST  example 
BASE 41 TOTAL 0 nonwholesale 0 minZ -1 nodes 1029729 profiles 8190 capacityfail 7348 HIST  example 

```

### r678-cascade.out
```text
0 primitive14 6 degenerate14_mixed 1 witness [2114, 784, 1372, 1946, 2520, 420, 1386, 1960, 56, 1400, 2380, 2002, 1623]
1 primitive14 0 degenerate14_mixed 0 witness None
2 primitive14 0 degenerate14_mixed 0 witness None
3 primitive14 0 degenerate14_mixed 0 witness None
4 primitive14 0 degenerate14_mixed 0 witness None
5 primitive14 0 degenerate14_mixed 0 witness None
6 primitive14 0 degenerate14_mixed 0 witness None
7 primitive14 0 degenerate14_mixed 0 witness None
8 primitive14 0 degenerate14_mixed 0 witness None
9 primitive14 0 degenerate14_mixed 0 witness None
10 primitive14 0 degenerate14_mixed 0 witness None
11 primitive14 6 degenerate14_mixed 1 witness [196, 1918, 994, 42, 447, 448, 1596, 1792, 462, 2184, 1232, 1806, 476]
12 primitive14 0 degenerate14_mixed 1 witness None
13 primitive14 0 degenerate14_mixed 0 witness None
14 primitive14 0 degenerate14_mixed 0 witness None
15 primitive14 0 degenerate14_mixed 0 witness None
16 primitive14 0 degenerate14_mixed 0 witness None
17 primitive14 0 degenerate14_mixed 0 witness None
18 primitive14 0 degenerate14_mixed 0 witness None
19 primitive14 0 degenerate14_mixed 0 witness None
20 primitive14 0 degenerate14_mixed 0 witness None
21 primitive14 0 degenerate14_mixed 0 witness None
22 primitive14 0 degenerate14_mixed 0 witness None
23 primitive14 0 degenerate14_mixed 0 witness None
24 primitive14 0 degenerate14_mixed 0 witness None

```
