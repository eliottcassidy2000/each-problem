# Transfer 673 — exact full 55-band floor and 38-band enlargement

Archive [S133](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L1495), [actual q55 script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_q55_slice_census_boxeph_S133b.py). Its q55 cap ended at 34; full in-band enumeration was out of reach. We close the full band by open-chamber hitting sets rather than choosing 11 of 46 names for every scale.

For 13 distinct positive integer speeds V in [1,54], require gcd(V)=1, every d=2..13 divides a speed, and at some primitive t=m/55 all residues in [4,51] with both 4 and 51 represented. The stack adds four extra rungs q=17,19,23,25: a q-multiple or all folded unit shells. Let M be the maximal minimal distance to the integers over real time.

**Full-band theorem (exact replay).** The minimum M on the stack is 4/53, attained on exactly three boards and marks (m=17,23,23):
- [1..12,52] at time 4/53
- [1..11,13,48] at 22/53
- [1..9,11,13,20,48] at 22/53.

The first minimizers occur at height 48; the third appears at 52. Every killed rung already gives M>=2/25>4/53: choose a primitive clock whose inverse folded unit shell is missing; no q-multiple is present, so every residue has distance >=2/q. Hence the entire in-band marked slice, including those killed by the stack, has minimum 4/53. This exceeds both 3/41 and 4/55. The scale census through M<=1/12 has 22 marked leaves over 20 scales, 324622 recursive nodes. Exact M histogram: 4/53:3; 3/37:1; 5/63:1; 1/13:1; 4/49:1; 1/12:15. Height<=38 has no stack leaf M<=1/12; at 39..46 stack min=1/12; at 47 min=4/49; at 48..54 min=4/53. The last floor is not inferred from a sampled rung.

**Independent control.** Every primitive 13-set in [1,64] satisfying divisibility duties with M<=3/41 is one of [1..13], [1..11,13,24], [1..11,13,36]. Exact maxima 1/14,1/14,3/41, respectively. The last is the already archived S247 correction, not a newly discovered gap family. None has the marked 55 band at any unit scale. At H54 91139 nodes, 7 raw leaves, 3 primitive; H64 477097 nodes, 7 raw leaves, 3 primitive. This independently excludes 55-band low boards through H64, including repeated residue labels outside the in-band chart.

**38-side continuation from 672.** Fixed pair {3,35}, 12 names, min>=3, duties2..12, no extra stack: no M<=2/25 through height96 (2934646 nodes,781 dead,2534317 pack,0 leaves). With the five-rung stack, height80 and threshold1/10 gives 12 leaves, of which 11 equal 1/10 and one equals 3/31: {3,15,18,21,24,27,33,35,39,57,60,75}, max attained at 46/93. Thus min=1/10 through H74 and 3/31 from 75..80 by nesting. At H96 there is no stack board M<=1/12 (5275658 nodes,11199 dead,4569849 pack,0 leaves). This is a second new wall after 38, not an unbounded result.

Proof: apply Transfer672's exact continuous chamber hitting-set construction. At fixed scale restrict eligible speeds to the marked band, AND every clause with eligibility, add both endpoint clauses and rung clauses. In open chambers M<=h is exactly a hitting-set condition. Use disjoint clause lower bounds and branch on least remaining clause; explicitly exclude forbidden speeds from completion. The finite exact maxima evaluator in 672 checks every output against all tooth intersections/peaks, rather than assuming the maximum denominator is a particular rung.

Archive lenses:
- [S23 theta relation density](https://github.com/eliottcassidy2000/math/commit/70ddd3249df83d882909d135e7e76dca6d3842d3) shows slow truncated Fourier convergence for near-APs; the actual minimizer [1..12,52] resembles that hard regime, so retain literal chamber masks instead of approximate theta values.
- [S26 half-turn Hamilton meter](https://github.com/eliottcassidy2000/math/commit/941832a281a5fa23be5cf3a3cf67bb86e88ac06c) sees semicircle gaps, not arbitrary gap sizes. Two named endpoint residues are a finer read than scalar clearance.
- [S106f triple tau](https://github.com/eliottcassidy2000/math/commit/c0473e72d07195e24d63e35acb7f6ca4b9138866) distinguishes a genuine polynomial-root identity from near-integer echoes; the 55-to-53 floor is exact extremum calculation, not numerological inference. The archive's extrapolation of the tribonacci identity to arbitrary real tau is invalid.
- [S247](https://github.com/eliottcassidy2000/math/commit/9da39a87b6a1a0ce1872e23862f409a7690fb01a) already identifies 3/41 and rules out blanket window emptiness.
- [Named triple-common arc](https://github.com/eliottcassidy2000/each-problem/commit/6c6809d9d02265a4e9dda6cf2ca6ec6f057af90e) uses one physical occurrence with coherent increments to multiple pair reads; one speed likewise covers multiple named clock clauses, not independent costs.
- Supporting [founding structures](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md) distinguish quotient-remainder from carry; [41 coordinate](https://github.com/eliottcassidy2000/numerology/blob/main/first-42/README.md) provides a prime-clock echo; [marked odd-sum frontier](https://github.com/eliottcassidy2000/translations/blob/main/additive-seam/a203069-odd-sum-frontier-and-empty-direction-closure.md) illustrates retaining a moving boundary and names until closure.

Replay: compile C++ search below as r673; run Python driver "python r673-stack.py 54 1 12". For unmarked controls use all eligibility and no rung clauses, as in transfer672. Exact leaf M evaluator is also in transfer672. Counts below are complete, not heuristic.

## r673-stack.py
```python
from fractions import Fraction as F
from collections import defaultdict
from math import gcd
import sys,subprocess
H,p,q=map(int,sys.argv[1:])
events=defaultdict(int)
for v in range(1,H+1):
 for k in range(v//2+1):
  for s in (-1,1):
   t=F(q*k+s*p,q*v)
   if 0<t<F(1,2):events[t]^=1<<(v-1)
active=(1<<H)-1;C={active}
for t,f in sorted(events.items()):
 active^=f;C.add(active)
for d in range(2,14):
 C.add(sum(1<<(v-1) for v in range(d,H+1,d)))
for d in (17,19,23,25):
 for j in range(1,(d+1)//2):
  if gcd(j,d)==1:C.add(sum(1<<(v-1) for v in range(1,H+1) if v%d in (0,j,d-j)))
for m in range(1,28):
 if gcd(m,55)!=1:continue
 A=sum(1<<(v-1) for v in range(1,H+1) if 4<=v*m%55<=51)
 C0={c&A for c in C}
 for r in (4,51):C0.add(sum(1<<(v-1) for v in range(1,H+1) if v*m%55==r))
 B=[]
 for c in sorted(C0,key=lambda x:(x.bit_count(),x)):
  if not any(c&b==b for b in B):B.append(c)
 inp=f'13 {H} {len(B)}\n'+'\n'.join(map(str,B))+'\n'
 # explicitly remove all speeds outside the band from completion choices
 res=subprocess.run(['./r673',str(A)],input=inp,text=True,capture_output=True,check=True)
 print('SCALE',m,'eligible',A.bit_count(),'clauses',len(B),flush=True);print(res.stdout,end='',flush=True)

```

## r673.cpp
```cpp
#include <algorithm>
#include <bit>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <numeric>
#include <vector>
using namespace std;
using U=__uint128_t;
int q,H;vector<U> clauses;uint64_t nodes=0,dead=0,pack=0,leaves=0,valid=0,shortcovers=0;
int pop(U a){return __builtin_popcountll((uint64_t)a)+__builtin_popcountll((uint64_t)(a>>64));}
void complete(U take,U avail,int r){
 if(r==0){
  leaves++;int g=0,a=0,b=0;
  for(int i=0;i<H;i++)if(take>>i&1){g=gcd(g,i+1);b=a;a=i+1;}
  if(g==1){valid++;cout<<"TIGHT_OR_LOW ";for(int i=0;i<H;i++)if(take>>i&1)cout<<i+1<<",";cout<<endl;}return;
 }
 while(pop(avail)>=r){U bit=avail&-avail;avail^=bit;complete(take|bit,avail,r-1);}
}
void dfs(U take,U avail,int r,const vector<U>& C){
 nodes++;if(pop(avail)<r){dead++;return;}
 if(C.empty()){if(r)shortcovers++;complete(take,avail,r);return;}
 if(!r){dead++;return;}
 U best=0;int n=H+1;vector<U> B;B.reserve(C.size());
 for(U c:C){U a=c&avail;int k=pop(a);if(!k){dead++;return;}if(k<n){n=k;best=a;}B.push_back(a);}
 // Lower bound from pairwise disjoint remaining clauses.
 sort(B.begin(),B.end(),[](U a,U b){return pop(a)<pop(b);});
 U used=0;int lb=0;for(U a:B)if(!(a&used)){used|=a;if(++lb>r){pack++;return;}}
 // Branch uniquely by first chosen member of the chosen clause.
 while(best){U bit=best&-best;best^=bit;avail^=bit;
  vector<U> N;N.reserve(C.size());for(U c:C)if(!(c&bit))N.push_back(c);
  dfs(take|bit,avail,r-1,N);
 }
}
int main(int argc,char**argv){int m;cin>>q>>H>>m;assert(H<=128);clauses.resize(m);for(U& c:clauses){string s;cin>>s;c=0;for(char ch:s)c=c*10+ch-'0';}U A=0;for(char*p=argv[1];*p;++p)A=A*10+*p-'0';dfs(0,A,q,clauses);cout<<"q "<<q<<" H "<<H<<" nodes "<<nodes<<" dead "<<dead<<" pack "<<pack<<" leaves "<<leaves<<" valid "<<valid<<" short "<<shortcovers<<endl;}

```

## r673-stack54.out
```text
SCALE 1 eligible 48 clauses 272
q 13 H 54 nodes 22162 dead 8 pack 15986 leaves 0 valid 0 short 0
SCALE 2 eligible 48 clauses 266
q 13 H 54 nodes 16983 dead 4 pack 12267 leaves 0 valid 0 short 0
SCALE 3 eligible 48 clauses 245
q 13 H 54 nodes 13593 dead 66 pack 9796 leaves 0 valid 0 short 0
SCALE 4 eligible 48 clauses 260
q 13 H 54 nodes 15136 dead 9 pack 10798 leaves 0 valid 0 short 0
SCALE 6 eligible 48 clauses 260
TIGHT_OR_LOW 1,4,6,7,10,11,13,16,17,19,23,36,47,
q 13 H 54 nodes 15382 dead 174 pack 11017 leaves 1 valid 1 short 0
SCALE 7 eligible 48 clauses 248
q 13 H 54 nodes 16357 dead 132 pack 12011 leaves 0 valid 0 short 0
SCALE 8 eligible 48 clauses 259
TIGHT_OR_LOW 4,8,12,13,16,20,24,27,28,32,36,40,44,
TIGHT_OR_LOW 4,8,12,16,20,24,26,27,28,32,36,40,44,
TIGHT_OR_LOW 4,8,12,16,20,24,27,28,32,36,39,40,44,
TIGHT_OR_LOW 4,8,12,16,20,24,27,28,32,36,40,44,52,
q 13 H 54 nodes 15369 dead 47 pack 10895 leaves 4 valid 4 short 0
SCALE 9 eligible 48 clauses 262
q 13 H 54 nodes 20100 dead 110 pack 14514 leaves 0 valid 0 short 0
SCALE 12 eligible 48 clauses 260
q 13 H 54 nodes 11740 dead 13 pack 8188 leaves 0 valid 0 short 0
SCALE 13 eligible 48 clauses 254
q 13 H 54 nodes 12317 dead 17 pack 8843 leaves 0 valid 0 short 0
SCALE 14 eligible 48 clauses 259
q 13 H 54 nodes 19469 dead 25 pack 14073 leaves 0 valid 0 short 0
SCALE 16 eligible 48 clauses 244
TIGHT_OR_LOW 2,4,6,8,10,12,14,16,18,20,22,26,41,
TIGHT_OR_LOW 2,4,6,8,10,12,14,16,18,22,26,40,41,
q 13 H 54 nodes 12814 dead 83 pack 9230 leaves 2 valid 2 short 0
SCALE 17 eligible 48 clauses 262
TIGHT_OR_LOW 1,2,3,4,5,6,7,8,9,10,11,12,52,
TIGHT_OR_LOW 1,2,3,4,5,7,8,9,10,11,12,19,52,
TIGHT_OR_LOW 3,6,9,11,12,15,18,21,24,27,30,33,52,
TIGHT_OR_LOW 3,6,9,12,14,15,18,21,24,27,30,33,52,
TIGHT_OR_LOW 3,6,9,12,15,18,21,24,25,27,30,33,52,
TIGHT_OR_LOW 3,6,9,12,15,18,21,24,27,30,33,36,52,
TIGHT_OR_LOW 3,6,9,12,15,18,21,24,27,30,33,50,52,
q 13 H 54 nodes 15195 dead 32 pack 10864 leaves 7 valid 7 short 0
SCALE 18 eligible 48 clauses 262
q 13 H 54 nodes 21944 dead 36 pack 15931 leaves 0 valid 0 short 0
SCALE 19 eligible 48 clauses 272
TIGHT_OR_LOW 2,4,6,8,10,12,13,14,16,18,20,22,49,
TIGHT_OR_LOW 2,4,6,8,10,12,13,14,16,18,22,40,49,
TIGHT_OR_LOW 2,4,6,8,10,12,14,16,18,20,22,39,49,
TIGHT_OR_LOW 2,4,6,8,10,12,14,16,18,22,39,40,49,
q 13 H 54 nodes 11735 dead 52 pack 8497 leaves 4 valid 4 short 0
SCALE 21 eligible 48 clauses 249
q 13 H 54 nodes 21452 dead 194 pack 15155 leaves 0 valid 0 short 0
SCALE 23 eligible 48 clauses 265
TIGHT_OR_LOW 1,2,3,4,5,6,7,8,9,10,11,13,48,
TIGHT_OR_LOW 1,2,3,4,5,6,7,8,9,11,13,20,48,
TIGHT_OR_LOW 1,2,3,4,5,6,7,8,9,11,13,30,48,
q 13 H 54 nodes 11230 dead 37 pack 7941 leaves 3 valid 3 short 0
SCALE 24 eligible 48 clauses 253
q 13 H 54 nodes 17292 dead 25 pack 12454 leaves 0 valid 0 short 0
SCALE 26 eligible 48 clauses 245
TIGHT_OR_LOW 3,6,9,12,15,18,21,24,27,30,33,34,39,
q 13 H 54 nodes 13486 dead 42 pack 9749 leaves 1 valid 1 short 0
SCALE 27 eligible 48 clauses 260
q 13 H 54 nodes 20866 dead 30 pack 15114 leaves 0 valid 0 short 0

```
