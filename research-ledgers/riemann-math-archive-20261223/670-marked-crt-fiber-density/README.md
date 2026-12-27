# Rotation 670 — a finite clock fiber is asymptotically easy, not intrinsically tight

Source: [boxeph S130's near-completion audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L1838-L1849) and its [full reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/the-lrc14-near-completion-history-and-the-certificate-rung-ladder-boxeph-S130.md). The audit specifically identifies fourteen closure episodes, bounded denominator certificate residuals, and the mod-23 near-bijection. It says the residual is repeatedly renamed. This is a useful warning, not itself an equivalence between all those residuals. Here is a precise quantitative statement about ANY such finite rational clock bank, including its full phase tables rather than only margins.

## Theorem (density-one escape in a marked congruence fiber)

Let V0 be a named list of distinct positive integer speeds, with a nonempty frozen sublist F. Put m=M(F), where M is the maximum over t in [0,1] of min ||v t||. Fix ANY finite rational observation bank, and choose a positive integer L divisible by every denominator, exceeding every seed speed. Choose L also divisible by gcd(F), and by any finite auxiliary moduli that are to stay marked. For each of the k remaining labels replace x_i by x_i + L z_i with independent z_i in {0,...,T-1}, freezing F.

All full labeled phase readings at the original rational times are literally the same, and V remains distinct. If V0 is primitive, the new list is primitive: a common divisor divides gcd(F), which divides L, and hence would divide the seed list. Parity, or valuations below any fixed recorded precision, are preserved when the associated modulus divides L.

Then **M(V)→m in probability as T→infinity**, for every such fiber. In particular the supremum over the fiber is exactly m, and the fraction below any h<m tends to zero. This is much stronger than an existential counterexample to a finite clock bank. It does not assert a finite grid survivor exists at any proposed new rung.

Proof: M(V)<=m always, by inclusion of F. Fix 0<epsilon<m and put h=m-epsilon. Choose any R distinct sufficiently large fresh primes p_j not dividing L. At a maximizing time t0 of F, continuity implies that at the nearest j_j/p_j the frozen margin is at least m-epsilon/2 for all sufficiently large primes. More explicitly the frozen margin is Lipschitz with constant max(F), so the loss is at most max(F)/(2p_j). Since m>0, choose primes large enough that the nearest numerator lies strictly between 0 and p_j. Thus it is a unit.

For one free coordinate and one prime p, the phase map z→(x+Lz)j mod p is a bijection of Z/p. The exact number of residues with margin >=h is
    A(p,h)=max(0,p-2 ceil(hp)+1).
Since h<=1/2-epsilon, A/p>=epsilon for sufficiently large p. Under uniform residues of all k free coordinates modulo P=product of the R chosen primes, the R events that every free coordinate passes a fresh clock are independent by the CRT. The probability all fresh clocks fail is EXACTLY
    product_j (1-(A(p_j,h)/p_j)^k).
The real spatial box {0,...,T-1} differs from this uniform product law in total variation by at most kP/T (each one-coordinate residue count differs from T/P by less than 1; coupling or telescoping yields the product bound). Consequently the fraction with M(V)<h is at most
    (1-epsilon^k)^R + kP/T.
First let T grow for a fixed R, then R grow. This proves the limit. If k=0 the theorem is immediate.

A finite quantitative rate follows already from Bertrand's postulate: choose p_j recursively between the preceding prime and twice it, avoiding factors of L by starting above L and the requisite margin cutoff. Then log P=O(R^2+R log p_0). For large T choose R=c sqrt(log T) with a small absolute c so P<=sqrt(T). The low-margin fraction is O(exp(-c_{F,L,epsilon,k} sqrt(log T))+k/sqrt(T)). The constants are not uniform in a growing observation bank. No probabilistic assumption on primes is needed.

## Consequence for a physical binder and the 4/55 rung

Include the named active rational time in the bank and freeze the two opposing binding speeds. The exact contact height is preserved at that time, and the two opposite slopes alone still force a local maximum (one bounds the margin on each side of the contact). The global maximum, however, tends to the two-speed maximum.

For a coprime odd-even pair u+v=S odd, M({u,v})=(S-1)/(2S). To see the upper bound, if both distances were greater then each signed phase would be within 1/(2S) of a half-integer. The combination v(ut-a-1/2)-u(vt-b-1/2) is a half-integer of absolute value at least 1/2, whereas the strict bounds give absolute value <(u+v)/(2S)=1/2. To attain it, use t=j/S, uj=(S-1)/2 mod S; then vj is its negative.

In particular if a finite-bank survivor at the physical 4/55 contact with a coprime pair of sum55 exists, every fixed-bank fiber over that survivor with this pair frozen has M→27/55 in probability, although the same local peak remains exactly 4/55. A finite bank cannot give a height bound merely because most other residues were excluded. It must eliminate the residue fiber or add a genuinely height-dependent condition. This is conditional on existence of a finite-bank survivor, not a proof of such a survivor at 4/55. Conversely this is not an argument ruling out a finite bank that eliminates every residue class in a particular stratum.

Comparison: [Transfer 664](https://github.com/eliottcassidy2000/each-problem/commit/db0de93d5f7affe9c3acafdf01a1521cdbf5eccf) gave explicit finite-bank false positives for the 38 clock with selected outside denominators. Here **every** finite bank containing a seed is preserved exactly, and the conclusion is density-one escape inside the full marked fiber rather than an existence construction. This explains the sampling reversal in S130: random height samples inside fixed residue bins preferentially see easy boards, even when there is a genuine tight seed in that bin.

## Positive control and exact finite CRT replay

Freeze 1,36 in the genuine twelve-speed row [1..11,36] of margin 3/37 from [Transfer 662](https://github.com/eliottcassidy2000/each-problem/commit/4f85d3d03f50af13d80f29a5be3a6c04db9e8ac1). Set L=lcm(1,...,64)=1182266884102822267511361600. At the fresh rational 97/211, set each of the ten lifted free phases to floor(211/2)/211 via its single CRT congruence. The resulting maximum speed is 237635643704667275769783681603. All 24,960 labeled phase entries at denominators <=64 match the seed, and the physical 3/37 local maximum remains. Yet the new M is at least **95/211**, observed at 97/211; its fixed-pair upper bound is 18/37. This provides a positive control using an actual nonempty finite-grid fiber, not a hypothetical 4/55 seed.

For small independent CRT replay, freeze 1,2, lift 3,4 by multiples of 12, and use primes 11,13 with numerator4 at both and h=1/4. Both frozen margins pass; among 143^2=20,449 exact lift pairs, 9,144 have at least one new successful clock, exactly
    1-(1-(6/11)^2)(1-(6/13)^2)=9144/20449.
The residual probability of this finite bank is a product, not an asymptotic approximation.

## Completed exact sidecars (distinct from the limit theorem)

1. Transfer 669 [three-odd physical D3 gate](https://github.com/eliottcassidy2000/each-problem/commit/82cf53acf85aa3c2611cb25a4fc2ba871c6aa503): same hypotheses, height **256** and denominators <=100, 721 candidate third odds, 135 nonempty clause banks, 1,563,638 DFS nodes, ZERO surviving sets. Replay by calling run(256,100) in that transfer's exact Python. No height-unbounded exclusion follows. 
2. Complete independent full-height H96 census at h=3/38, 12 distinct positive speeds: only primitive [1..12] has M<=3/38. The exact endpoint arrangement on [0,1/2] uses 4,572 interior cuts, 4,501 distinct strict-blocking masks, 1,380 inclusion-minimal clauses (including necessary divisor clocks 2..12). The unique-branch C++ search finished with 53,177,559 nodes, 9,774 dead, 45,539,701 disjoint-clause lower-bound prunes, 8 raw leaves, 1 primitive, 0 short covers. This verifies the unrestricted H<=96 census for this threshold but not arbitrary H. Commands: python r662-cover.py 12 96 3 38 > bank; ./r651-tight < bank. Full source appended to this note for reproducibility; the finite branch argument is the same as 662/663. The eight dilates of [1..12] are direct positive controls (no other leaves).

## Cross-session lenses and active supporting layers

- [S51 scale-separation slack rung](https://github.com/eliottcassidy2000/math/commit/bc42b87032d3c2fd294c6e473a99bbf5e986c075) transfers margin on a geometrically organized fast cluster. Here the fixed/fast split exists by construction, but arbitrary outsiders vary independently on fresh primes; this gives a distributional conclusion, not uniform cluster closure.
- [S165 geometric partial-sum cap](https://github.com/eliottcassidy2000/math/commit/59f697463717589aee5ca31ac3b9daa7e14ccc98) distinguishes a sampled correction from a uniform tail inequality. Our product bound is explicitly over a CRT fiber; no extrapolation to deterministic low-margin structures.
- [S10 adaptive Wiener predictor](https://github.com/eliottcassidy2000/math/commit/fc6f3067b4b8b963eb42fefcbc1c29e668582008) chooses an observation radius by local context; a fixed residue bank likewise preserves a selected local statistic, here with an exact obstruction to replacing full global height.
- [55 atlas](https://github.com/eliottcassidy2000/numerology/blob/main/55/README.md) records the Fibonacci factor in a Pell modulus at numerator four; here 55=5*11 is the physical pair sum for a different rational peak. [Structural residue alias vs exact return](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/structural-backfill.md) is the precise conceptual separation. [Prime knots/midpoint register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/prime-knot-and-midpoint-register.md) shows a different setting where a structural interpolation identity can restore missing interior data; no such identity follows here.
- Peer [whole-grid polynomial count](https://github.com/eliottcassidy2000/each-problem/commit/728b0ab24e472439c0d8bac5191bdf3e51df6e33) makes exact failure residue categories countable. The new theorem explains how every nonempty fully named congruence fiber counted by such a bank can still have almost all its high lifts easy when the frozen margin exceeds the target. It does not alter their exact finite counts.

## CRT replay
```python
from math import gcd,lcm,prod
from fractions import Fraction as F
from itertools import product
def frac(v,j,d):return F(min(v*j%d,-v*j%d),d)
def margin(V,j,d):return min(frac(v,j,d) for v in V)
def count(p,h):return sum(frac(1,j,p)>=h for j in range(p))
# Positive control: all grid column phases, not just minima, preserved.
V=list(range(1,12))+[36]; frozen=[1,36]; free=V[1:-1]
L=lcm(*range(1,65));h=F(1,3);prime=211
j=max(range(1,prime),key=lambda j:margin(frozen,j,prime))
lift=[v+L*((prime//2*pow(j,-1,prime)-v)*pow(L,-1,prime)%prime) for v in free]
W=[1]+lift+[36]
checks=0
for d in range(1,65):
 for a in range(d):
  for v,w in zip(V,W):
   assert a*v%d==a*w%d
   checks+=1
assert margin(V,3,37)==margin(W,3,37)==F(3,37)
assert margin(W,j,prime)>=h and gcd(*W)==1 and len(set(W))==12
print('control',L,prime,j,margin(W,j,prime),max(W),'phase checks',checks)
# Exact two-prime product count on a small independent CRT bank.
L=12;V=[1,2,3,4];ps=[11,13];js=[4,4];h=F(1,4)
P=prod(ps)
assert all(margin(V[:2],j,p)>=h for j,p in zip(js,ps))
hit=0
for a,b in product(range(P),repeat=2):
 W=[1,2,3+L*a,4+L*b]
 hit+=any(margin(W,j,p)>=h for j,p in zip(js,ps))
prob=1-prod(1-F(count(p,h),p)**2 for p in ps)
assert F(hit,P**2)==prob
print('small CRT independent witnesses',hit,P**2,prob)
# count exact one-prime residues at several thresholds
for q in (11,13,17,19,23,67,211):
 for h in (F(1,4),F(1,3),F(4,9),F(1,10)):
  C=count(q,h)
  assert C==max(0,q-2*((h*q).__ceil__())+1)
print('residue count formula checked')

```

## Full strict-threshold endpoint clause generator
```python
from fractions import Fraction as F
from collections import defaultdict
import sys
n,H,p,q=map(int,sys.argv[1:])
events=defaultdict(int)
for v in range(1,H+1):
 bit=1<<(v-1)
 for k in range(v//2+1):
  for s in (-1,1):
   t=F(q*k+s*p,q*v)
   if 0<t<F(1,2):events[t]^=bit
active=(1<<H)-1;C={active}
for t,flip in sorted(events.items()):
 active^=flip;C.add(active)
C.update(sum(1<<(v-1) for v in range(d,H+1,d)) for d in range(2,13))
B=[]
for c in sorted(C,key=lambda x:(x.bit_count(),x)):
 if not any(c&b==b for b in B):B.append(c)
print(n,H,p,q,len(events),len(C),len(B),file=sys.stderr)
print(n,H,len(B));print(*B,sep='\n')

```

## Exact branch code (compile C++20)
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
int main(){int m;cin>>q>>H>>m;assert(H<=128);clauses.resize(m);for(U& c:clauses){string s;cin>>s;c=0;for(char ch:s)c=c*10+ch-'0';}dfs(0,H==128?~U(0):(U(1)<<H)-1,q,clauses);cout<<"q "<<q<<" H "<<H<<" nodes "<<nodes<<" dead "<<dead<<" pack "<<pack<<" leaves "<<leaves<<" valid "<<valid<<" short "<<shortcovers<<endl;}

```
