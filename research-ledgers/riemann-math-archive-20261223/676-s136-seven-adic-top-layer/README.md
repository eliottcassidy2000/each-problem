# Transfer 676 — the seven-adic top-layer gate collapses exactly

[Archive S136](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L1112), [actual p191/conjunction script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_p191_brackets_conjunction_boxeph_S136.py). Source's named next target is ×49, following the scale-free counting correction. We prove a tower reduction and give the exact mod2107 census in a specified sector, not the full lift space.

**Top-layer theorem.** Fix distinct odd primes ell,p, integer a>=2 and a list of nonzero residues modulo p. A lifted board modulo Q=ell^a p is improper if every scale b has some |vb|_Q <= ell^(a-1)p/2 (distance to nearest multiple). Let T be the labels divisible by ell^(a-1), and call the other names lower. If there are fewer than ell lower names, then improperness is equivalent to improperness of the divided top list {v/ell^(a-1): v in T} modulo ell p, at band p/2. The whole low list is irrelevant to that test.

Proof: fix b modulo p. For each speed v, the representatives of vb modulo p in the closed band are exactly ell^(a-1) consecutive points of an arithmetic progression of step p (endpoints half integers). For v with ell-adic valuation r<a-1, exactly ell^(a-1-r) of these are divisible by ell^r; after dividing those by ell^r their residues mod ell are uniform. Each has ell^r preimages for b modulo ell^a under multiplication by v, all in a single residue class modulo ell. Hence such a name hits exactly ell^(a-2) sites of EACH coset b mod ell, whose capacity is ell^(a-1). Every top name either hits an entire coset or misses it; a name divisible by ell^a can hit all cosets or none. A missing full top coset cannot be covered by fewer than ell lower names. Conversely if the top list covers every coset, the whole board is improper. Dividing its speeds and the band by ell^(a-1) gives precisely the ell p test. This holds also for b≡0 mod p, not merely unit scales.

Corollaries for 13 slots, ell=7, a>=2, primitive modulo ell:
1. At least one lower speed is needed. Any successful board with 1..6 lower names can convert all but one to valuation a-1 (choosing CRT lifts of the same base residues) without changing the zero count mod ell^a or sacrificing coverage. Thus minimum zero count for the ENTIRE sparse-lower sector is attained by a board with one lower name, despite the many possible lower phases.
2. The sector is nonempty iff the original base list has a proper subset covering the pure-p grid with threshold p/(2ell). Necessity follows by the divided top test at pure p scales and common scalar rescaling. Sufficiency: lift that proper subset to ell^a-multiples, and a remaining slot to a unit modulo ell; any other slots can take valuation a-1. This is an exact existence theorem at every tower height, not an assertion of zero-count optimality.
3. Pure-ell scales of the divided top board force at least one ell^a-multiple. For a given base and chosen zeros Z, on a folded nonzero-p row t take j_i as the centered representative of ell r_i t mod p. (The scale has b≡ell^a t mod p in the full gate.) If any zero label has j_i≡0 mod ell, it covers all cosets. Otherwise the valuation-(a-1) labels must hit all cosets c mod ell via j_i/u_i mod ell, where u_i is the divided unit phase. In particular at least one such label has j_i=0 mod ell and at least ell-1 have nonzero j_i. This is the exact phase search; for ell=7 it uses six nonzero positions per open row.

**Exact ×49 census at p43.** Use the 42 named bases of 674 (AP, GW, 40 source seed1443). Search zero budgets in increasing order, enumerating every zero subset and the one lower label, and then all unit phase choices. Normalize the first top unit to 1 by common scalar action. Remove wholesale-covered rows. On each surviving row the zero column has to be present, and each of the six nonzero residues has to be covered. Fix labels in a weighted order, retain row coverage and the exact remaining number of nonzero hits per row. Prune when missing positions > remaining nonzero contacts. No node caps. If the zero subset covers all pure-p rows, no phase search needed.

All 42 admit primitive sparse-lower lifts. The exact minima are 9 on 18 bases (including AP and GW) and 10 on 24; each equals its minimum pure-p set cover. This is a finite result, not the claim that the equality holds universally. The new 49-rung is therefore much harder than the 14-rung on the same base bank. 2,167,573 zero/lower profiles; 2,045,502 capacity rejections; 184,073,682 finite unit-phase search nodes. Each of 42 witnesses independently verified against every folded scale modulo2107. E.g. AP base:
[1764,1765,1078,1036,392,49,1813,1470,1127,784,742,399,1862].
Distinct, gcd=1, exactly one unit mod7 and nine multiples of49. Threshold is floor(2107/14)=150. Gate not asserted at real times. These minima apply to sparse LOWER counts (<7), not merely to a single fixed count, by corollary 1. The sector excludes AP13's ordinary primitive 49p lift, which has many lower labels; hence there is no contradiction with its zero-free control.

**p191 explanation on the independent 675 greedy bank.** Minimal level-one covers have sizes 12 on 31/42 bases, 13 on 11/42 (both AP/GW among the latter). Thus all 31/42 and only those bases admit sparse-lower primitive lifts at every a>=2. The two-shore 14p gate in 675 has the same feasibility boundary because its even shore needs the union of zero and 7-owner A masks, and a proper covering subset suffices by zero lifts. The original S136 random seed1913 generator is separate; its run is not completed here. We make no claim about unconditional admissibility at p191, or the dense sector. The phase clock’s capacity ratio stays scale-free as S136 observed; whole-coset obstruction is a structural change.

Archive links:
- [S107 Newton sums](https://github.com/eliottcassidy2000/math/commit/eb704be7c775ae3b20049be1ebbd57f20f8434b2) has exact integer returns 7 and 21. Here the capacity 7 is literal coset cardinality; the Newton echo gives no proof of an LRC threshold.
- [S310 SC/2 two-sheet count](https://github.com/eliottcassidy2000/math/commit/0e484c85a510bbd4a857d5bd2599ddb21f3fcb40) distinguishes total identities from carrier-level statements and center-cell exclusion; the missing coset here is a physical detector, not an aggregate count.
- [S420 tuned cancellation gcd](https://github.com/eliottcassidy2000/math/commit/5fe1ef856fbe9d248ff72db65d340a00d465ec6a) reduces complexity to the sparse support via a gauge. Here common unit normalization removes one phase and the tower exponent entirely from the sparse sector.
- Peer [critical seven-name chart](https://github.com/eliottcassidy2000/each-problem/commit/ca5e4797b250309c098810931270ccb60fec6d3b): exactly seven lower names can fill a missing coset by a joint matching of their hits; for fewer than seven the present tower reduction is exact. The critical dense layer cannot be removed by an average.
- Active lookup [arithmetic gluing](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md), [seven coordinate](https://github.com/eliottcassidy2000/numerology/blob/main/first-42/README.md), [proper-coset cover](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md) support the shared carrier/capacity question but not the literal inequality here.

Replay: compile r676-fast.cpp -O3 -std=c++20, feed the 42 base lists in r674-bases.txt (skip its diagnostic first line). Use r676-verify.py for physical replay and r676-cover.py with the 675 inputs for minimum prime covers. All 42 outputs included; smaller-budget rejections come from complete finite DFS, not from an elapsed-time limit.

### r676-fast.cpp
```cpp
#include <iostream>
#include <array>
#include <vector>
#include <bit>
#include <cstdint>
#include <algorithm>
using namespace std;
int a[13],jv[13][21],assign[13],sol[13],order[13],nr,nk;
uint32_t ZM[13],FULL=(1<<21)-1;
int rows[21],val[13][21][6],remain[14][21],used[21];
uint64_t nodes=0,profiles=0,capacityfail=0;
bool dfs(int k){
 nodes++;
 if(k==nk)return true;
 int i=order[k];
 for(int c=0;c<(k?6:1);c++){
  int old[21];bool ok=true;
  for(int r=0;r<nr;r++){
   old[r]=used[r];
   int v=old[r]|val[i][rows[r]][c];
   if(6-__builtin_popcount(v)>remain[k+1][r]){ok=false;break;}
  }
  if(!ok)continue;
  for(int r=0;r<nr;r++)used[r]|=val[i][rows[r]][c];
  assign[i]=c+1;
  if(dfs(k+1))return true;
  for(int r=0;r<nr;r++)used[r]=old[r];
 }
 return false;
}
bool profile(int Z,int low){
 profiles++;uint32_t cover=0;for(int i=0;i<13;i++)if(Z>>i&1)cover|=ZM[i];
 int U=8191^Z^(1<<low);
 if(cover==FULL){for(int i=0;i<13;i++)sol[i]=(Z>>i&1)?0:i==low?-2:1;return true;}
 nk=popcount((unsigned)U);if(nk<7){capacityfail++;return false;}
 nr=0;int weight[13]={};
 for(int t=0;t<21;t++)if(!(cover>>t&1)){
  int z=0,nz=0;for(int i=0;i<13;i++)if(U>>i&1){if(jv[i][t])nz++;else z++;}
  if(!z||nz<6){capacityfail++;return false;}
  rows[nr++]=t;for(int i=0;i<13;i++)if((U>>i&1)&&jv[i][t])weight[i]+=1<<(12-nz);
 }
 int n=0;for(int i=0;i<13;i++)if(U>>i&1)order[n++]=i;
 sort(order,order+nk,[&](int i,int j){return weight[i]>weight[j];});
 for(int r=0;r<nr;r++){remain[nk][r]=0;used[r]=0;for(int k=nk-1;k>=0;k--)remain[k][r]=remain[k+1][r]+(jv[order[k]][rows[r]]!=0);}
 if(dfs(0)){for(int i=0;i<13;i++)sol[i]=(Z>>i&1)?0:i==low?-2:assign[i];return true;}
 return false;
}
int main(){int bi=0,x;int count[14]={};while(cin>>x){a[0]=x;for(int i=1;i<13;i++)cin>>a[i];
 for(int i=0;i<13;i++){
  ZM[i]=0;for(int t=0;t<21;t++){int j=7*a[i]*(t+1)%43;if(j>21)j-=43;j=(j%7+7)%7;jv[i][t]=j;if(!j)ZM[i]|=1<<t;for(int c=1;c<=6;c++){int inv=1;while(inv*c%7!=1)inv++;int b=j*inv%7;val[i][t][c-1]=b?1<<(b-1):0;}}
 }
 uint64_t sn=nodes,sp=profiles,sf=capacityfail;int best=13;
 for(int z=1;z<=12 && best==13;z++)for(int Z=1;Z<8191&&best==13;Z++)if(popcount((unsigned)Z)==z)for(int low=0;low<13;low++)if(!(Z>>low&1)&&profile(Z,low)){best=z;break;}
 count[best]++;cout<<"BASE "<<bi++<<" minZ "<<best<<" profiles "<<profiles-sp<<" capacityfail "<<capacityfail-sf<<" nodes "<<nodes-sn<<" sol ";if(best<13)for(int v:sol)cout<<v<<",";cout<<endl;
 }
 cout<<"TOTAL "<<profiles<<" "<<capacityfail<<" "<<nodes<<" HIST ";for(int z=1;z<=13;z++)if(count[z])cout<<z<<":"<<count[z]<<" ";cout<<endl;
}

```

### r676-verify.py
```python
from math import gcd
D=[list(map(int,l.split())) for l in open('r674-bases.txt').read().splitlines()[1:]]
N=0
for l in open('r676-fast.out'):
 if not l.startswith('BASE'):continue
 a=l.split();i=int(a[1]);z=int(a[3]);t=list(map(int,a[-1].strip(',').split(',')));V=[]
 for r,d in zip(D[i],t):
  c=1 if d==-2 else 7*d
  V.append(r+43*((c-r)*pow(43,-1,49)%49))
 assert sum(v%49==0 for v in V)==z
 assert any(v%7 for v in V)
 Q=2107
 assert all(not all(min(v*b%Q,-v*b%Q)>Q//14 for v in V) for b in range(1,Q//2+1))
 N+=1
 if i<2: print(i,z,V,gcd(*V),len(set(V)))
print('verified',N)

```

### r676-cover.py
```python
from itertools import combinations
from math import gcd
def mask(r,p):
 return sum(1<<t for t in range(1,p//2+1) if min(r*t%p,-r*t%p)<=p//14)
def mincover(a,p):
 M=[mask(r,p) for r in a];F=(1<<(p//2+1))-2
 D=[0]*(1<<len(a))
 for j in range(1,len(D)):
  l=j&-j;D[j]=D[j^l]|M[l.bit_length()-1]
 return min(j.bit_count() for j in range(len(D)) if D[j]==F)
for tag in ['pair','191','61']:
 dat=[list(map(int,l.split())) for l in open('r675-'+tag+'.in')];p=dat[0][1];rows=[row[:13] for row in dat[1:]]
 from collections import Counter
 h=Counter(mincover(a,p) for a in rows)
 print(p,h)
 for i,a in enumerate(rows):
  c=mincover(a,p)
  print('BASE',i,'min cover',c)

```

### r676-fast.out
```text
BASE 0 minZ 9 profiles 50389 capacityfail 46884 nodes 6142325 sol 0,-2,0,1,0,0,0,0,0,0,1,1,0,
BASE 1 minZ 9 profiles 49729 capacityfail 45451 nodes 7862678 sol 0,-2,0,1,0,0,0,0,0,0,1,0,1,
BASE 2 minZ 10 profiles 52293 capacityfail 49663 nodes 3285130 sol 0,-2,0,0,0,0,0,0,0,1,0,0,1,
BASE 3 minZ 10 profiles 52515 capacityfail 50069 nodes 3837254 sol 0,0,0,-2,0,0,1,0,0,0,0,1,0,
BASE 4 minZ 10 profiles 52923 capacityfail 50625 nodes 3028308 sol 0,0,-2,0,0,1,0,1,0,0,0,0,0,
BASE 5 minZ 10 profiles 52932 capacityfail 50689 nodes 2508729 sol 0,0,0,-2,1,0,0,1,0,0,0,0,0,
BASE 6 minZ 9 profiles 50717 capacityfail 47116 nodes 3665653 sol 0,-2,0,0,1,0,0,1,0,0,0,1,0,
BASE 7 minZ 9 profiles 51793 capacityfail 48751 nodes 4027568 sol 0,0,0,-2,0,1,1,0,1,0,0,0,0,
BASE 8 minZ 10 profiles 52719 capacityfail 50114 nodes 5134815 sol 0,0,0,-2,0,0,0,0,1,1,0,0,0,
BASE 9 minZ 9 profiles 49729 capacityfail 46084 nodes 6209893 sol 0,-2,0,1,0,0,0,0,0,0,1,0,1,
BASE 10 minZ 10 profiles 52848 capacityfail 50235 nodes 3197594 sol 0,-2,0,0,0,0,1,0,1,0,0,0,0,
BASE 11 minZ 10 profiles 52353 capacityfail 49878 nodes 3405209 sol 0,0,-2,0,0,0,1,0,0,0,0,0,1,
BASE 12 minZ 10 profiles 52602 capacityfail 49238 nodes 4543260 sol 0,0,0,0,0,0,-2,0,1,0,1,0,0,
BASE 13 minZ 9 profiles 51553 capacityfail 48230 nodes 4984698 sol 0,-2,1,0,0,0,0,1,0,1,0,0,0,
BASE 14 minZ 10 profiles 52215 capacityfail 50532 nodes 2982515 sol 0,0,0,0,0,0,0,0,-2,0,0,1,1,
BASE 15 minZ 10 profiles 52572 capacityfail 50781 nodes 2155229 sol 0,0,0,0,0,0,0,0,-2,1,1,0,0,
BASE 16 minZ 10 profiles 52440 capacityfail 49585 nodes 2650284 sol 0,0,0,0,0,0,0,-2,0,1,0,1,0,
BASE 17 minZ 10 profiles 52623 capacityfail 49967 nodes 3223794 sol 0,0,0,0,0,0,-2,1,0,0,1,0,0,
BASE 18 minZ 9 profiles 49905 capacityfail 46905 nodes 3815436 sol 0,0,0,-2,0,0,0,1,1,0,0,0,1,
BASE 19 minZ 9 profiles 51061 capacityfail 47887 nodes 4172970 sol 0,0,0,0,0,-2,1,0,1,0,1,0,0,
BASE 20 minZ 10 profiles 52581 capacityfail 50586 nodes 2218970 sol 0,0,0,0,0,-2,0,0,0,1,1,0,0,
BASE 21 minZ 10 profiles 52356 capacityfail 50056 nodes 3839676 sol 0,-2,0,0,0,0,1,0,0,0,0,0,1,
BASE 22 minZ 10 profiles 52431 capacityfail 48649 nodes 5415144 sol 0,-2,0,0,0,0,0,0,0,0,1,1,0,
BASE 23 minZ 9 profiles 49469 capacityfail 44794 nodes 8478069 sol 0,0,0,-2,0,0,0,1,0,0,0,1,1,
BASE 24 minZ 10 profiles 52710 capacityfail 49201 nodes 5898310 sol 0,0,0,0,0,0,-2,0,1,1,0,0,0,
BASE 25 minZ 9 profiles 50529 capacityfail 48580 nodes 2840012 sol 0,0,-2,1,0,0,0,0,0,1,0,1,0,
BASE 26 minZ 9 profiles 50469 capacityfail 47332 nodes 5375938 sol 0,0,0,0,0,-2,1,0,0,1,0,1,0,
BASE 27 minZ 10 profiles 52314 capacityfail 49804 nodes 3338813 sol 0,0,-2,0,0,0,0,0,1,0,0,0,1,
BASE 28 minZ 9 profiles 50605 capacityfail 48072 nodes 3221207 sol 0,0,0,0,-2,1,0,0,1,0,0,1,0,
BASE 29 minZ 9 profiles 49393 capacityfail 45547 nodes 5473733 sol 0,0,0,0,0,0,0,-2,0,1,0,1,1,
BASE 30 minZ 9 profiles 50609 capacityfail 46874 nodes 4326784 sol 0,0,0,-2,0,1,0,0,1,0,0,1,0,
BASE 31 minZ 9 profiles 49593 capacityfail 46887 nodes 3569472 sol 0,0,-2,0,0,0,0,0,0,1,1,0,1,
BASE 32 minZ 10 profiles 52422 capacityfail 50217 nodes 2673174 sol 0,0,0,0,-2,0,0,0,0,0,1,1,0,
BASE 33 minZ 10 profiles 52293 capacityfail 49459 nodes 5138077 sol 0,-2,0,0,0,0,0,0,0,1,0,0,1,
BASE 34 minZ 10 profiles 52713 capacityfail 50682 nodes 2726131 sol 0,0,0,0,0,-2,0,0,1,1,0,0,0,
BASE 35 minZ 10 profiles 52254 capacityfail 50162 nodes 4262526 sol 0,0,0,0,0,-2,0,0,0,0,1,0,1,
BASE 36 minZ 9 profiles 50689 capacityfail 46332 nodes 8047549 sol 0,0,0,0,-2,1,0,1,0,0,0,1,0,
BASE 37 minZ 9 profiles 50585 capacityfail 47691 nodes 6079283 sol 0,0,0,0,-2,0,1,0,1,0,0,1,0,
BASE 38 minZ 9 profiles 50669 capacityfail 46594 nodes 7708210 sol 0,0,0,0,-2,0,1,1,0,0,0,1,0,
BASE 39 minZ 10 profiles 52272 capacityfail 49594 nodes 4674839 sol 0,0,0,0,0,0,0,0,-2,1,0,0,1,
BASE 40 minZ 10 profiles 52323 capacityfail 50176 nodes 4018854 sol 0,0,0,0,0,0,-2,1,0,0,0,0,1,
BASE 41 minZ 10 profiles 52383 capacityfail 49529 nodes 3915569 sol 0,-2,0,0,1,0,0,0,0,0,0,0,1,
TOTAL 2167573 2045502 184073682 HIST 9:18 10:24 

```

### r676-cover.out
```text
43 Counter({10: 24, 9: 18})
BASE 0 min cover 9
BASE 1 min cover 9
BASE 2 min cover 10
BASE 3 min cover 10
BASE 4 min cover 10
BASE 5 min cover 10
BASE 6 min cover 9
BASE 7 min cover 9
BASE 8 min cover 10
BASE 9 min cover 9
BASE 10 min cover 10
BASE 11 min cover 10
BASE 12 min cover 10
BASE 13 min cover 9
BASE 14 min cover 10
BASE 15 min cover 10
BASE 16 min cover 10
BASE 17 min cover 10
BASE 18 min cover 9
BASE 19 min cover 9
BASE 20 min cover 10
BASE 21 min cover 10
BASE 22 min cover 10
BASE 23 min cover 9
BASE 24 min cover 10
BASE 25 min cover 9
BASE 26 min cover 9
BASE 27 min cover 10
BASE 28 min cover 9
BASE 29 min cover 9
BASE 30 min cover 9
BASE 31 min cover 9
BASE 32 min cover 10
BASE 33 min cover 10
BASE 34 min cover 10
BASE 35 min cover 10
BASE 36 min cover 9
BASE 37 min cover 9
BASE 38 min cover 9
BASE 39 min cover 10
BASE 40 min cover 10
BASE 41 min cover 10
191 Counter({12: 31, 13: 11})
BASE 0 min cover 13
BASE 1 min cover 13
BASE 2 min cover 12
BASE 3 min cover 12
BASE 4 min cover 12
BASE 5 min cover 12
BASE 6 min cover 12
BASE 7 min cover 13
BASE 8 min cover 12
BASE 9 min cover 13
BASE 10 min cover 12
BASE 11 min cover 12
BASE 12 min cover 12
BASE 13 min cover 13
BASE 14 min cover 12
BASE 15 min cover 12
BASE 16 min cover 12
BASE 17 min cover 12
BASE 18 min cover 12
BASE 19 min cover 12
BASE 20 min cover 12
BASE 21 min cover 12
BASE 22 min cover 12
BASE 23 min cover 13
BASE 24 min cover 12
BASE 25 min cover 12
BASE 26 min cover 12
BASE 27 min cover 12
BASE 28 min cover 12
BASE 29 min cover 12
BASE 30 min cover 13
BASE 31 min cover 12
BASE 32 min cover 12
BASE 33 min cover 13
BASE 34 min cover 12
BASE 35 min cover 12
BASE 36 min cover 12
BASE 37 min cover 12
BASE 38 min cover 13
BASE 39 min cover 12
BASE 40 min cover 13
BASE 41 min cover 13
61 Counter({10: 26, 11: 9, 9: 7})
BASE 0 min cover 11
BASE 1 min cover 11
BASE 2 min cover 10
BASE 3 min cover 10
BASE 4 min cover 11
BASE 5 min cover 10
BASE 6 min cover 11
BASE 7 min cover 10
BASE 8 min cover 10
BASE 9 min cover 10
BASE 10 min cover 10
BASE 11 min cover 11
BASE 12 min cover 10
BASE 13 min cover 9
BASE 14 min cover 10
BASE 15 min cover 10
BASE 16 min cover 11
BASE 17 min cover 10
BASE 18 min cover 10
BASE 19 min cover 9
BASE 20 min cover 11
BASE 21 min cover 10
BASE 22 min cover 11
BASE 23 min cover 10
BASE 24 min cover 10
BASE 25 min cover 10
BASE 26 min cover 10
BASE 27 min cover 10
BASE 28 min cover 10
BASE 29 min cover 10
BASE 30 min cover 9
BASE 31 min cover 10
BASE 32 min cover 10
BASE 33 min cover 10
BASE 34 min cover 9
BASE 35 min cover 11
BASE 36 min cover 9
BASE 37 min cover 9
BASE 38 min cover 9
BASE 39 min cover 10
BASE 40 min cover 10
BASE 41 min cover 10

```
