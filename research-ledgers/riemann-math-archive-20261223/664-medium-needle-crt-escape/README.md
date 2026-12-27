# Transfer 664 — the medium-needle union does not certify the 3/38 gap

Source [boxeph S124](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2146) found a beating medium clock (denominator 14..37) on all 1066 sampled band-filled covering families near the determinant-three pinch. The source explicitly marked the conclusion empirical. The proposed all-height medium-needle cover fails, already at height 37 if the maximizing grid numerator and pinch pair can vary; at height 50 even with t=1/38 and the marked pair (3,35). Moreover there is an exact CRT obstruction to any finite bank of denominators not divisible by 38, preserving the marked contact and the *entire* local 38-grid test from [663](https://github.com/eliottcassidy2000/each-problem/commit/5b44d91a8e0146cfc0007c105f88d8ef4dc23b84).

## 1. Minimal finite counterexample to the medium-needle proposal

Define the test (not a test of continuous global maximality):
- a marked physical pair u,38-u, with gcd(u,38)=1, both present;
- a=3*u^{-1} mod38, t=a/38. Every speed satisfies 3<=a v mod38<=35, so t has exact clearance3/38 and the marked pair gives a two-sided local max, determinant3;
- every other clock on the 38-grid is either strictly below threshold or has both signs of the binding residue (a local max at equality);
- **every reduced rational clock of denominator <=37** has clearance strictly below3/38.

The last requirement implies ordinary covering for d=2..12, since 1/d>3/38, hence at t=1/d some speed is divisible by d. It is stronger than the archived medium-needle condition.

The smallest maximum speed in this class is 37. Two witnesses are
  A={9,19,20,22,23,24,25,28,29,31,34,37},
  B={13,18,19,20,22,23,24,25,28,31,32,37}.
A has marked pair (9,29) at 13/38, B has (13,25) at 9/38. Their signed normalized residue lists are respectively
  [3,8,19,20,21,22,23,24,25,32,33,35]
  [3,8,10,13,17,19,22,24,26,28,29,35].
Yet their exact continuous maxima are 9/46 at 1/46 and 13/50 at 1/50. This gives the missing beat outside the medium window, not a solution of 3/38.

If the fixed marked contact is specifically (3,35) at t=1/38, the smallest height is 50, witnessed by
 C={3,19,23,27,29,30,31,33,35,42,48,50}.
Its reduced 38-residues are [3,4,10,12,19,23,27,29,30,31,33,35]. Its true M=3/13, at ±32/65. All three sets are primitive (direct gcd), satisfy the whole 38-grid local test, and have no strict beating witness on any rational clock of reduced denominator <=37. No selected sample argument can convert the finite medium bank to a global obstruction.

Proof of minimality: normalize the marked pair to u<19; the only nine possibilities are odd u=1,3,...,17. At each height H, enumerate candidates V distinct from the fixed pair and in the safe band. Each rational clock j/d (d<=37, gcd(j,d)=1) not already strictly blocked by the pair contributes the clause of v in V with 38*min(jv mod d,-jv mod d)<3d. For each normalized j=1,...,19 the local 38-grid condition contributes TWO clauses, each allowing a strict blocker or one specified equality sign. This conjunction exactly tests these finite conditions. Deduplicate and delete any clause containing a smaller clause. Select ten candidates. Branch on the smallest remaining clause by its first selected bit, and prune using a greedily chosen disjoint family of residual masks larger than the remaining budget. This exhaustive search is monotone in H. The per-pair minima through H65 are:
 u=1,5,7: none
 u=3:50; u=9:37; u=11:50; u=13:37; u=15:40; u=17:48.
At u=3,H49: 3,601 nodes, zero leaves; u=9,H36:370 nodes, zero leaves. The other pairs' impossibility through H36 follows from their monotone per-pair checks. This is exact finite arithmetic. Code below reproduces the search and witnesses. Independently evaluate each witness on all times j/(v+w), v,w in A (allow v=w for apices) to obtain its continuous maximum. All clocks including j/d above half are handled by reflection.

## 2. Stronger obstruction: each medium clock can be killed at zero

There is even a primitive covering 12-set in which every d=2..37 **divides some speed**:
 D={3,35,58,276,279,288,296,297,300,364,374,399}.
It has exact clearance3/38 at 1/38 with marked pair 3,35, and satisfies the whole local 38-grid test. Residues in the displayed speed order: 3,35,20,10,13,22,30,31,34,22,32,19. Its true maximum is 7/31 at t=±20/217 (a reduced-time denominator of 217, not 31).

The smallest height with this stronger divisibility property, the fixed pair (3,35), and the full 38-grid local condition is 399. Replace the small-clock clauses in the above proof by the 18 maximal uncovered divisor clauses d=19..37 other than35, requiring a multiple; all d<=18 divide one of these or35. There are 32 remaining grid clauses, total50. Deduplicate candidate coverage masks and drop any properly dominated coverage mask. This is valid for selecting AT MOST ten extras: replacing a dominated column by a larger one cannot hurt and any duplicate can be omitted. Pad with any distinct safe-band speeds to obtain twelve names if fewer are selected (adding names does not spoil any hit or the marked pair). Exact recursive mask cover at H398 has 136 maximal masks,16,596 memoized nodes and no cover within10; at H399 it has 136 masks,7,498 nodes and returns ten extras. The code is included below. This is a minimum for the stated stronger condition, not for the ordinary clock test.

## 3. Every finite bank with no denominator divisible by38 has a CRT escape, even with a literal local maximum

Take the following 12 integer residue names, allowing the indicated multiplicities:
 (3,13,15,16,17,18,19,21,23,35,41,73).
They satisfy the local 38-grid test as stipulated above (direct 19-clock check; distinct residue set has size10 and includes both 3 and35). Keep 3 and35 physically fixed. Let B be any finite set of denominators d>=2 with 38 not dividing d. Split B into d not divisible by19 and d divisible by19. The latter d are necessarily odd. Let L_e and L_o be their respective LCMs (empty=1).

Assign the residue-16 speed to be a multiple of L_e with residue16 mod38. This is possible because gcd(L_e,38)|2. Assign the residue-19 speed to be a multiple of L_o with residue19 mod38; gcd(L_o,38)|19. Every clock in B now has zero clearance, while the 38-grid data are unchanged. Other exteriors retain their marked residues modulo38.

In fact we can make all ten exteriors arbitrarily large AND the actual global maximum arbitrarily close to 1/2. Pick a large prime P not dividing 38 L_e L_o and set t=(P−1)/(2P) (a reduced rational). The fixed odd speeds 3 and35 have clearances 1/2−3/(2P), 1/2−35/(2P) when P>35. Impose on each exterior the additional congruence (P−1)v/2 ≡ (P−1)/2 mod P, equivalently v≡1 mod P. This is compatible by CRT with its previous congruences. Add independent multiples of the combined modulus to make all exteriors positive, distinct, and larger than any prescribed number. At this t the exterior clearances are (P−1)/(2P); thus M>=1/2−35/(2P), tending to1/2. The gcd of the whole board remains1 by fixed 3,35. This rigorously answers the archive's medium-needle hypothesis, including the all-actual-small-core question raised by the peer: this *finite grid signature cannot force a small actual-speed core beyond the marked pair*. A true first-exit condition or a clock divisible by38 beyond the original grid is a separate restriction.

Explicit B={2,...,37} example: L_e=281206918792800, L_o=19, replace 16 by 6L_e=1687241512756800, leave other names as displayed. At 1/38 the marked pair binds, all q<=37 are killed at zero, and at 8/43 clearance>=4/43. The finite minimum in section1 is much smaller, showing the limitation is not confined to huge CRT lifts.

## 4. Archive lenses and peer bridge

- [Mac-mini S112 simultaneous tooth coverage](https://github.com/eliottcassidy2000/math/commit/fbce2bf7c8988a9e739845df2f5ce0b5b752c664): literal intersections across all lifts are stronger than capacity. Here the finite needle bank can be defeated, but the new clock 1/46 or1/50 witnesses a nonempty continuous chamber.
- [Mac-mini S110 geometric ladder and Morse shelves](https://github.com/eliottcassidy2000/math/commit/f3c7420e4af53e9a1182c94caf337bc54f0cebb3): a genuine local maximum can coexist with a higher global height. This is an exact one-dimensional tent-envelope example of the local/global distinction, not a claim about quintic unsolvability.
- [KPS S16 nonlinear predictor](https://github.com/eliottcassidy2000/math/commit/0e83e6de3eb5009fcc379afb6681a2147f9a81b8): small fixed context loses information that added coefficients cannot recover; the CRT construction shows the analogous loss for every predeclared bank of the indicated moduli, without a statistical assumption.
- [Gauss 2036 exact gcd-stratum clock register](https://github.com/eliottcassidy2000/each-problem/commit/5abce71126e2201b3e2de0b189518651a3dfd409) proves modular-shadow non-sufficiency near the floor via a common lift of AP. Here the specified *determinant-three physical contact* remains fixed and the normalized local-max sign bank also survives, even when the physical maximin approaches1/2. The residual is to find a genuinely physical observer with a height-dependent clock or chamber budget.

Source boxeph:2026-07-19:S124; manifest index4228, transfer664/5047. No global exclusion of 3/38, nor proof of LRC, is claimed.

## Exact finite weak-bank replay
```python
import subprocess
from math import gcd
from fractions import Fraction as F
def maskgen(H,u):
 fixed=(u,38-u);a=3*pow(u,-1,38)%38
 V=[v for v in range(1,H+1) if v not in fixed and 3<=a*v%38<=35]
 tests=[]
 for d in range(2,38):
  for j in range(1,d//2+1):
   if gcd(j,d)==1 and not any(38*min(v*j%d,-v*j%d)<3*d for v in fixed):
    tests.append(('s',d,j))
 for j in range(1,20):
  for s in (3,35):
   if not any(min(a*v*j%38,-a*v*j%38)<3 or a*v*j%38==s for v in fixed):tests.append(('g',j,s))
 C=set()
 for mode,d,s in tests:
  if mode=='s': mask=sum(1<<i for i,v in enumerate(V) if 38*min(v*s%d,-v*s%d)<3*d)
  else:mask=sum(1<<i for i,v in enumerate(V) if min(a*v*d%38,-a*v*d%38)<3 or a*v*d%38==s)
  C.add(mask)
 B=[]
 for c in sorted(C,key=lambda x:(x.bit_count(),x)):
  if not any(b&c==b for b in B):B.append(c)
 return V,B,a
def solve(H,u):
 V,B,a=maskgen(H,u)
 if H<38-u or len(V)<10:return None
 x='10 %d %d\n'%(len(V),len(B))+'\n'.join(map(str,B))+'\n'
 z=subprocess.run(['./r664-first'],input=x,text=True,capture_output=True,check=True).stdout.strip()
 A=None
 if z.startswith('FOUND'):A=sorted([u,38-u]+[V[int(i)-1] for i in z[6:].strip(',').split(',')])
 print(u,a,H,len(V),len(B),z,A,flush=True)
 return A
best=[]
for u in range(1,19,2):
 lo=38-u-1;hi=65
 if solve(hi,u) is None:continue
 while hi-lo>1:
  mid=(hi+lo)//2
  if solve(mid,u):hi=mid
  else:lo=mid
 A=solve(hi,u);best.append((u,hi,A))
print('minima',best)
```

Compile the following as r664-first (the candidate index, not actual gcd, is used for enumeration).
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
  {valid++;cout<<"FOUND ";for(int i=0;i<H;i++)if(take>>i&1)cout<<i+1<<",";cout<<endl;exit(0);}return;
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
int main(){int m;cin>>q>>H>>m;assert(H<=128);clauses.resize(m);for(U& c:clauses){string s;cin>>s;c=0;for(char ch:s)c=c*10+ch-'0';}dfs(0,H==128?~U(0):(U(1)<<H)-1,q,clauses);cout<<"q "<<q<<" H "<<H<<" nodes "<<nodes<<" dead "<<dead<<" pack "<<pack<<" leaves "<<leaves<<" valid "<<valid<<" short "<<shortcovers<<endl;}
```

## Exact stronger divisibility replay
```python
from functools import lru_cache
from math import gcd
import sys
Q=38;h=3;B=37
fixed=(3,35)
divs=[d for d in range(2,B+1) if not any(v%d==0 for v in fixed) and 2*d>B]
tests=[('div',d,0) for d in divs]
for j in range(1,20):
 for s in (3,35):
  if not any(min(v*j%38,-v*j%38)<3 or v*j%38==s for v in fixed):
   tests.append(('grid',j,s))
ALL=(1<<len(tests))-1
def sig(v):
 mask=0
 for i,(typ,d,s) in enumerate(tests):
  ok=(v%d==0) if typ=='div' else (min(v*d%38,-v*d%38)<3 or v*d%38==s)
  if ok:mask|=1<<i
 return mask
def solve(H):
 masks={}
 for v in range(1,H+1):
  if v in fixed or not 3<=v%38<=35:continue
  a=sig(v)
  if a and a not in masks:masks[a]=v
 # Remove dominated columns; retain some speed with each maximal mask.
 keep=[]
 for a in sorted(masks,key=int.bit_count,reverse=True):
  if not any(a&b==a for b in keep):keep.append(a)
 C=[[a for a in keep if a>>i&1] for i in range(len(tests))]
 nodes=0
 @lru_cache(None)
 def dfs(R,k):
  nonlocal nodes
  nodes+=1
  if not R:return ()
  if not k:return None
  if max((a&R).bit_count() for a in keep)*k<R.bit_count():return None
  ids=[i for i in range(len(C)) if R>>i&1]
  i=min(ids,key=lambda j:len(C[j]))
  # greedily select disjoint columns of incidence matrix for lower bound
  seen=set();lb=0
  for j in sorted(ids,key=lambda j:len(C[j])):
   if not any(a in seen for a in C[j]):
    seen.update(C[j]);lb+=1
    if lb>k:return None
  for a in sorted(C[i],key=lambda a:(a&R).bit_count(),reverse=True):
   t=dfs(R&~a,k-1)
   if t is not None:return (masks[a],)+t
  return None
 res=dfs(ALL,10)
 print(H,len(keep),nodes,res,flush=True)
 return res
if __name__=='__main__':
 print('tests',len(tests),tests,flush=True)
 lo=35;hi=int(sys.argv[1]) if len(sys.argv)>1 else 5000
 if solve(hi) is not None:
  while hi-lo>1:
   mid=(lo+hi)//2
   if solve(mid) is None:lo=mid
   else:hi=mid
  print('minimum',hi,solve(hi))
```
