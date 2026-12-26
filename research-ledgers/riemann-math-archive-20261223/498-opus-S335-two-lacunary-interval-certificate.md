# Transfer 498 — a two-lacunary interval certificate (and conditional scaled-owner bank)

Source: [opus S335 / HYP-7180](https://github.com/eliottcassidy2000/math/commit/c427138e8247a570c0855daa065e08f6899b3042), frozen record opus:2026-07-17:S335, index 4062. The archive corrects its earlier textual grep of "sorry-free": it reports zero actual sorries, with LRCUpTo13 explicitly a citation proposition and the residual obligation still a hypothesis. It proposes cascade_lonely (all successive ratios ≥15) followed by gap_glue_lonely. The following direct interval certificate proves the mathematical cascade existence statement under a much weaker ratio, without claiming a new Lean build. It does not give the old measure lower bound or discharge the full residual.

## 1. Interval survival lemma, including arbitrary phases

Let 0<h<1/2, L=1−2h. For an interval I of length X≥2h in normalized coordinates, intersect it with the periodic closed bands [k+h,k+1−h]. A connected intersection has length at least min(L,(X−2h)/2). Indeed if I contains a whole band the first term applies. Otherwise I can meet at most one *open* bad gap in its interior unless it contains an intervening full band. Removing that gap costs at most 2h and leaves at most two good pieces, hence the second term. If X=2h and the only interior is a bad gap, its endpoints still belong to the closed bands. Translation of I handles arbitrary phase. For X>2h the resulting piece has positive length.

For k speeds 0<v_1<…<v_k with arbitrary phases p_i, choose I_1 as one full safe interval for v_1 t+p_1; |I_1|=L/v_1. Recursively keep a subinterval I_j contained in I_{j-1} on which ||v_j t+p_j||≥h. If v_j/v_{j-1}≥2, then normalized widths satisfy
```
v_j |I_j| ≥ min(L, (v_j |I_{j-1}| − 2h)/2)
            ≥ L − (j−1)h.
```
This is valid throughout whenever h≤1/(k+1), because just before the last step the normalized input is at least 2h. At h=1/(k+1) the last width is allowed to vanish: **a point is enough**, and no strictness claim is made at the tight bound. For h<1/(k+1) the final interval is positive. At h=1/(k+1), any strict ratio >2 at a step j≥2 gives strict extra width, retained thereafter (possibly capped by L, which is strictly above the baseline for j≥2). For integer speeds, reduce t modulo 1 if desired. This proves phase-shifted LRC for every two-lacunary packet, not merely thirteen speeds or ratios≥15.

For a uniform ratio R≤2 with a=R/2, the same recursion gives at each step lower width a^{j−1}L−h(1+a+…+a^{j−2}). Consequently existence is ensured for
h≤a^{k−1}/(2a^{k−1}+Σ_{i=0}^{k−2}a^i).
The intermediate lower widths are nonnegative under this condition and the inputs are ≥2h. For an arbitrary list of ratios, propagate the clipped recurrence using literal ratios; if it becomes negative the certificate is inconclusive. Full-band nesting itself is guaranteed by R≥(1+L)/L (13/6 for h=1/14); an interval of that normalized length always contains a full band. This threshold is sharp for full-band containment uniformly over the phase, because an interval of length <1+L can be placed strictly between the start of one band and the end of the next without containing either complete band. Our partial-band argument is stronger for existence.

The exact Fraction replay below checked 27,600 nested steps for arbitrary rational phases, k=2,…,24, and random ratios ≥2, plus each final point against all speeds. The proof is independent of this sample.

A direct local block gluing translation: for any nonempty periodic closed safe set of a faster block, let G be the longest open complementary component on its period circle. Every slow safe interval of length ≥G intersects it. This is sharp against arbitrary translations: a shorter interval can sit strictly inside a longest gap. For strict common safety take a strictly longer interval and use the open safe set with positive-width bands (finite unions); do not infer strict from merely closed endpoint contact. This is a maximum-desert register, distinct from the archived volume product. The one-component proof avoids charging the entire fragmentation count when only existence is required.

## 2. Scaled six-outsider finite bank (conditional on the seven-anchor completion)

Transfer 496 established the arbitrary-scale eight-anchor classification at threshold 2/25 and reduced the seven-anchor case to 32 scales. This run has completed 30 of 32 exact physical scale searches (through scale 52), all empty; 56 and 63 remain unfinished. Do not treat seven-anchor classification as proved on that basis. The direct six-small classification of transfer 494 is unconditional.

Suppose the remaining seven-anchor case is closed. Write a primitive potential counterexample with 6 members of c[1..12] and 6 genuine outsiders w_i; for each let m_i=c/gcd(c,w_i). The exact lcm of the m_i is c. For proper d|c, the partial integral block of six anchors and those outsiders with m_i|d is completable to 12 distinct speeds with ≥7 members of d[1..12], hence can be completed so its margin is strictly >2/25 by the same distinct-completion argument in transfer 496. In particular, a low completion must be an exact scaled canonical family: its gcd divides d since ≥7 indices in [1..12] have gcd 1, and a canonical 12-set has at most six multiples of any integer>1. For each fixed nonempty outsider set at most one such completion is low (the AP contains none, B contains one, A contains two; those exterior sets differ). With six missing base sites and at least one fill, more than one completion is possible. If no outsider is integral at d, choose a noncanonical completion of the anchors. Lift the strict witness over the c/d residue sheets. The remaining owners have orders k_i=m_i/gcd(m_i,d)>1; one covers at most floor(4k_i/25)+1 slots per k_i, and every sheet must be covered. Necessarily
Σ_{k_i>1} (floor(4k_i/25)+1)/k_i ≥ 1
for every proper divisor d.

At a stage with j not-yet-integral owners, at least one effective k obeys j(floor(4k/25)+1)≥k. Its maximum for j=2,3,4,5,6 is 2,3,8,25,150 respectively (for j=1 there is no k>1). Adjoin that order to d; the number of active owners drops by at least one. This proves c is among the multiplicative products with at most one allowed factor per j, optionally 1. It is not necessary to scan all 180,000 integers. The exact generator gives 3,739 candidate scales including 1; the all-divisor capacity filter leaves **362 nontrivial scales with 46,979 order multisets**, maximum 2520. For comparison r=5 reproduces exactly 32 scales and 221 order multisets.

A stronger necessary discrete test keeps literal residue masks. For each proper d with c/d≤24, each active k permits a mask {j:(aj+b) mod k < floor(4k/25)+1}, a any unit mod k, b arbitrary. This is a superset of actual feasible bad masks, so failure of cover is a valid exclusion. Work modulo lcm of the effective k, and by a global invertible affine change normalize one mask (units lift from a divisor). Exact OR-cover recursion, using remaining popcount upper bounds, leaves **27,868 multisets across 357 scales**, still max 2520. It eliminates 19,111 order multisets, conditional on the above seven-anchor completion. It does not establish physical cover feasibility for any survivor. The masks ignore shared phase and actual speed heights; both must be restored in the next owner search.

## 3. Three distinct archive lenses and peer bridge

- [Anti-palindrome H63](https://github.com/eliottcassidy2000/math/commit/105fca7233f54c5b2a5e00980d1863870fa1dfbe): the complete conflict graph realized the same scalar value in a different carrier. Likewise one surviving interval, rather than total retained mass, is a different sufficient carrier for existence.
- [Per-modulus kernel split](https://github.com/eliottcassidy2000/math/commit/86ccaf1d1766c15d8274b62196fff3126dfb4a07): a literal per-layer certificate avoids a global aggregation burden. Here the normalized interval is re-marked at each speed, and the divisor gate is tested separately at every primary scale.
- [Mixed-order Kummer sensor set cover](https://github.com/eliottcassidy2000/math/commit/f97ad5adc01c656267625307bb65e1a3c95cec81): the lcm rather than all individual exponents is the observation target. Here order-lcm provides the finite search universe, but the physical phase and target set remain additional constraints.
- Peer: [sparse Frobenius-phase holonomy forests](https://github.com/eliottcassidy2000/absolute-shtuka/blob/023729ab3a10877c587ad7d2b3fcb7c5f6f23e6b/research/M82773-sparse-frobenius-phase-holonomy-forests.md) retains primary-layer compatibility, not merely pairwise scalar counts. The analogous mask test tests every divisor layer rather than the total capacity at d=1; it is not a Frobenius descent construction.
- Supporting layers: [structural cards](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/structural-backfill.md), [first-42 atlas](https://github.com/eliottcassidy2000/numerology/blob/main/first-42/README.md) (13,14 are actual speed/runner-count marks), [translations](https://github.com/eliottcassidy2000/translations/blob/main/README.md) (keep reversible translations separate from new sufficient tests). The interval selection is a sufficient witness map, not reversible reconstruction of all live components.

## 4. Reproduction

Save the following as scale.cc, compile g++ -O3 -std=c++17 scale.cc -o scale, run ./scale 6 >scales.out 2>patterns.err. Save next Python block as masks.py, and set its input path to patterns.err. Last block is standalone.

```cpp
#include<bits/stdc++.h>
using namespace std;using L=long long;
int main(int argc,char**argv){
int r=atoi(argv[1]);set<int>S{1};for(int j=2;j<=r;j++){set<int>T=S;for(int k=2;k<=150;k++)if(j*(4*k/25+1)>=k)for(int c:S)T.insert(c*k);S=T;}
cerr<<"candidate scales "<<S.size()<<" max "<<*S.rbegin()<<endl;
L total=0,sc=0,exam=0;
for(int c:S)if(c>1){
 vector<int>D;for(int d=1;d*d<=c;d++)if(c%d==0){D.push_back(d);if(d*d!=c)D.push_back(c/d);}sort(D.begin(),D.end());
 vector<vector<int>>W;for(int d:D)if(d!=c){vector<int>v;for(int m:D){int k=m/gcd(m,d);v.push_back(k>1?(4*k/25+1)*(c/k):0);}W.push_back(v);}
 vector<int> M;vector<L> sums(W.size());vector<vector<int>>mx=W;for(auto&v:mx)for(int j=(int)v.size()-2;j>=0;j--)v[j]=max(v[j],v[j+1]);
 L cnt=0;
 function<void(int,int)>gen=[&](int lo,int l){int rem=r-M.size();if(!rem){if(l!=c)return;exam++;for(L s:sums)if(s<c)return;cnt++; for(int m:M) cerr<<m<<","; cerr<<" "<<c<<"\n"; return;}
 for(int j=lo;j<(int)D.size();j++){bool ok=true;for(int i=0;i<(int)W.size();i++)if(sums[i]+W[i][j]+(rem-1LL)*mx[i][j]<c){ok=false;break;}if(!ok)continue;M.push_back(D[j]);for(int i=0;i<(int)W.size();i++)sums[i]+=W[i][j];gen(j,lcm(l,D[j]));for(int i=0;i<(int)W.size();i++)sums[i]-=W[i][j];M.pop_back();}};
 gen(0,1);if(cnt){cout<<c<<" "<<cnt<<endl;sc++;total+=cnt;}
}
cerr<<"scales="<<sc<<" patterns="<<total<<" examined="<<exam<<endl;
}
```

```python
from math import gcd,lcm
from itertools import combinations_with_replacement as C
from functools import lru_cache
@lru_cache(None)
def bank(q,k):
 s=4*k//25+1
 masks=set()
 for a in range(1,k):
  if gcd(a,k)>1:continue
  for b in range(k):
   masks.add(sum(1<<j for j in range(q) if (a*j+b)%k<s))
 return tuple(masks)
@lru_cache(None)
def possible(K):
 q=lcm(*K); full=(1<<q)-1
 K=sorted(K, key=lambda k:len(bank(q,k)), reverse=True)
 a=K.pop(0); start=sum(1<<j for j in range(q) if j%a<4*a//25+1)
 K=tuple(sorted(K,key=lambda k:len(bank(q,k))))
 B=[bank(q,k) for k in K]; caps=[0]*(len(B)+1)
 for i in range(len(B)-1,-1,-1):caps[i]=caps[i+1]+B[i][0].bit_count()
 @lru_cache(None)
 def rec(i,M):
  if M==full:return True
  if i==len(B) or (full^M).bit_count()>caps[i]:return False
  return any(rec(i+1,M|x) for x in B[i])
 return rec(0,start)

n=0; kept=0; scales=set()
for line in open('patterns.err'):
 if ',' not in line:continue
 t,c=line.split();c=int(c);M=tuple(map(int,t[:-1].split(',')));n+=1
 ok=True
 for q in range(2,25):
  if c%q:continue
  d=c//q;K=tuple(sorted(k for m in M if (k:=m//gcd(m,d))>1))
  if not possible(K):ok=False;break
 if ok:kept+=1;scales.add(c)
print(n,kept,len(scales),max(scales),possible.cache_info())
```

```python
from fractions import Fraction as F
from random import Random
R=Random(498)
def choose(l,u,v,h,p):
 k0=(v*l+p).__floor__()-1
 k1=(v*u+p).__ceil__()+1
 A=[(max(l,(k+h-p)/v),min(u,(k+1-h-p)/v)) for k in range(k0,k1+1)]
 return max((z for z in A if z[0]<=z[1]),key=lambda z:z[1]-z[0])
checks=0
for k in range(2,25):
 h=F(1,k+1); L=1-2*h
 for _ in range(100):
  v=R.randint(1,10); p=F(R.randrange(101),101)
  l=(h-p)/v; u=(1-h-p)/v; speeds=[(v,p)]
  for j in range(1,k):
   w=2*v+R.randrange(4); p=F(R.randrange(101),101)
   old=w*(u-l)
   # only the neighboring complete interval need be checked; width ratio modest.
   l,u=choose(l,u,w,h,p)
   assert w*(u-l)>=min(L,max(F(0),(old-2*h)/2))
   assert w*(u-l)>=L-j*h
   v=w;speeds.append((v,p));checks+=1
  t=(l+u)/2
  for v,p in speeds:
   x=v*t+p;x-=x.__floor__()
   assert h<=x<=1-h
print(checks,"exact nested-step checks")
```

Scope: proof of phased two-lacunary existence, conditional finite scaled six-anchor bank, and partial seven-anchor progress. Unrestricted LRC(14), Erdős #151, and the full residual remain open. No new Lean kernel check.
