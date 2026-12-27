# Transfer 735 — Independent twelve-speed recertification, height 80 rigidity, and sharp certificate ceilings

Source [klein S323b (MISTAKE-194 resolution)](https://github.com/eliottcassidy2000/math/commit/ae68034bec78371176cd6038a6aee5fc08aea7a1) explicitly leaves mac-mini's height-48 re-run open. The [actual archived mac-mini harness](https://github.com/eliottcassidy2000/math/blob/ae68034bec78371176cd6038a6aee5fc08aea7a1/04-computation/lrc_gap_census40_S54.c) chooses TWELVE moving speeds (its 'n=12' convention; thirteen runners including the stationary one), interval (1/13,2/25), and unsoundly prunes missing unit pairs even when a future multiple of the modulus remains possible. We do not modify the source. Instead independently certify its conclusion, extend the height, and calculate sharp rational banks, using the integer-clause method of [transfer 730](https://github.com/eliottcassidy2000/each-problem/commit/e7999572c79cf93bbe40b7b92786f6b278e260fb).

## Main results (finite, exhaustive)

1. For every 12-subset V of [1,80], M(V) >= 1/13, and if M(V)<2/25 then V=d{1,...,12} for d=1,...,6. Conversely each of those six sets has M=1/13. Thus the disputed height48 result is independently re-certified and the gap is empty through height80, including nonprimitive families. Notice this is the twelve-moving-speed (thirteen-runner) version, not an improvement to the thirteen-moving-speed height90 result.
2. For the floor threshold 1/13, the **sharp universal rational denominator at height80 is 65**. Every V has a reduced rational witness with q<=65; one particular nonprimitive family needs q exactly65.
3. For the stricter threshold 2/25 with the AP dilates excluded, the sharp universal denominator ceiling at height80 is **72**, whereas at height48 it is exactly **47**. At height80 all primitive non-AP families already have a witness of denominator <=56. The extra tariff to 72 is a literal dilation of the one-hole AP. These are optimal *certificate ceilings* for these finite universes, not claims about optimal actual margin across arbitrary height.

### Exact coverage inversion and replay protocol

For height B, threshold P/R, and every reduced rational a/q (q<=Q, 1<=a<=q/2), build a bitset C(a,q) of precisely those v<=B with R*min(av mod q,q-(av mod q)) < P*q. A candidate V has no rational witness in the bank iff it hits EVERY clause. Equality correctly gives a witness. Reflection covers all omitted phases.

Deduplicate and retain inclusion-minimal clauses. Branch on the smallest available residual clause, in the order of descending coverage; branch on the first selected member, excluding earlier members. Empty residual clauses or a packing of disjoint residual clauses exceeding the remaining budget reject the branch. Last-budget-one is exact intersection. The returned terminal sets are exhaustive; a terminal with spare slots would require enumeration of unrestricted extensions, but every terminal in the main runs below has spare=0. No pair masking, no assumptions on ratio, primitivity, covering divisibility, or eligible pair sums are used. In particular each clause automatically contains all future multiples q; MISTAKE-194 cannot enter the proof. The final sat=0 in the enumeration source is only its exhaustive-return convention (covers may have been printed). We count and verify the printed covers.

### Direct census and independent witness spectroscopy

Threshold 2/25:
| B | Q | rational clauses | minimal | nodes | all covers |
|--:|--:|--:|--:|--:|--:|
|48|40|245|203|391,834|236|
|48|48|356|256|270,199|4|
|48|60|551|279|83,656|4|
|64|96|1403|549|1,200,327|5|
|80|56|482|453|72,116,838|7|
|80|112|1918|839|21,217,210|6|

At each of B48,Q60; B64,Q96; B80,Q112 the covers are exactly d{1,...,12}, d<=floor(B/12). The standard 13-point circle packing proof gives their maximum 1/13 (take t=1/(13d), and the 13 points jt*d must have some gap <=1/13). Every other family has a literal rational time witnessing >=2/25; hence the gap statement and also LRC itself in the bounded domain.

At B48,Q40 the 236 covers comprise the four AP dilates and 232 other sets; their **first successful q** distribution, obtained by exact direct scanning q=41..96, is
    41:152, 42:14, 43:53, 44:2, 45:5, 46:5, 47:1.
The unique hardest family is V={17,21,25,27,29,30,31,33,38,39,46,48}; first threshold witness t=4/47. Since the enumeration includes all failures for q<=40 and scanning checks all q through46, ceiling47 suffices and cannot be lowered. Interestingly the actual maximum is much larger, 17/65 at 1/65 (exact binding-sum scan). A delayed rational certificate need not indicate proximity to the true loneliness floor.

At B80,Q56 threshold2/25 the seven covers are exactly six AP dilates and
    V*=6{1,...,11,13}.
This seventh cover has first threshold witness denominator72 (numerator1), verified by literal scanning q57..72. Hence 72 is sharp. Every non-AP primitive family at this height has a threshold witness already by Q56; the only escape is nonprimitive and belongs to the base of the [least-missing-prime ladder](https://github.com/eliottcassidy2000/each-problem/commit/9445076abc1ac4513b0f1109b77df7d2f76303a0). Its maximum is 1/12, not a near-floor counterexample.

At B80,Q48 threshold1/13 the EXACT SINGLE cover (356 clauses, 334 minimal, 54,512,340 nodes) is the same V*. Its first witness denominator is 65, numerator28, with the scan q49..65 proving that every smaller bank fails this family. All other V already have q<=48, hence 65 is universally sufficient and sharp. The direct rational value at t=28/65 illustrates that different thresholds use genuinely different prime clocks; simply lifting a maximum-witness denominator is not optimal for lower thresholds.

The proof of the ceiling assertions uses the entire candidate set from the lower-Q search, followed by direct exhaustive checks, so it does not depend on estimating search completeness from random samples or on the historical 20k/1B counts. The exact code is included.

## Three archive lenses + peer linkage

- [klein S229 parity in the 966 bank](https://github.com/eliottcassidy2000/math/commit/d1a524ef4e0d6442656e711b87d7a2aca305ebbd) formalizes reflection p↔q-p and uses parity as an invariant. Here reflection safely halves the rational representative bank, with no additional pruning by guessed orbit sizes. No new Lean build claimed.
- [opus S294 equivariant wiggly profiles](https://github.com/eliottcassidy2000/math/commit/dcee64b69dbd12501f8bd7f1d55e21b016a0ed85) separates sorted profiles from routing of literal neighbors; the first-success denominator histograms likewise are not substitutes for their named escape family. We preserve the actual q=47 and q=72 witnesses.
- [boxeph S79 Lipschitz margin converter](https://github.com/eliottcassidy2000/math/commit/49703d9fcdcb5f704629c5937ddaf73bb0035fa5) gives a threshold-dependent good interval. Our delayed-witness family shows one cannot infer closeness to the margin floor from the rational witness denominator; the converter's upper search scale is sufficient, not an equality.
- [Gauss all-dilation historical five-point resonance](https://github.com/eliottcassidy2000/each-problem/commit/51245d96eec1c87e5e8f24bbefc6e27f65a47b97) separates fixed shape from dilation using a periodic primitive. The exceptional shape here similarly reappears as a pure-dilation tariff rather than an irregular primitive core, but rational witnesses and integrated safe mass differ.

Supporting repos abstract-structures, numerology, translations searched for Farey gap twelve pinning, no indexed hits. math source unchanged. No unrestricted LRC assertion and no claim to have re-certified other historical calculations not represented in the listed runs.

## Complete code

Compile g++ -O3 -std=c++17 lrc12.cpp -o lrc12. Arguments B,Q,P,R. Print all terminal covers.

```cpp
#include <bits/stdc++.h>
using namespace std;
using U=__uint128_t; using L=unsigned long long;
int B,Q,K=12,P=1,R=14; vector<U> clauses; long long nodes=0,leaves=0,prune=0; 
int count(U x){return __builtin_popcountll((L)x)+__builtin_popcountll((L)(x>>64));}
int ct(U x){return (L)x?__builtin_ctzll((L)x):64+__builtin_ctzll((L)(x>>64));}
U bit(int i){return U(1)<<i;}
bool dfs(U allowed,U chosen,int k,const vector<U>& in){
 ++nodes;
 if(in.empty()){++leaves;cout<<"COVER spare="<<k;for(int i=0;i<B;i++)if(chosen&bit(i))cout<<" "<<i+1;cout<<endl;return false;}
 if(k==0){++prune;return false;}
 vector<U> rem;U pick=0;int best=1000; U common=allowed; 
 for(U c:in){U a=c&allowed;int s=count(a);if(!s){++prune;return false;}if(s<best){best=s;pick=a;}rem.push_back(a);common&=a;}
 if(k==1){for(U a=common;a;a&=a-1){++leaves;cout<<"COVER spare=0"; U ch=chosen|bit(ct(a));for(int i=0;i<B;i++)if(ch&bit(i))cout<<" "<<i+1;cout<<endl;}if(!common)++prune;return false;}
 // greedy disjoint clause packing, smallest first
 U unioned=0;int lb=0;
 // Greedy disjoint original row order is valid; no sorting needed.
 for(U c:rem)if(!(c&unioned)){unioned|=c;if(++lb>k){++prune;return false;}}
 // rank candidate by coverage count
 vector<pair<int,int>> order;
 for(U a=pick;a;a&=a-1){int i=ct(a);int freq=0;for(U c:rem)freq+=bool(c&bit(i));order.push_back({-freq,i});}
 sort(order.begin(),order.end());
 for(auto [f,i]:order){
   U b=bit(i);allowed^=b;vector<U> sub;for(U c:rem)if(!(c&b))sub.push_back(c);
   if(dfs(allowed,chosen|b,k-1,sub))return true;
 }
 return false;
}
int main(int argc,char**argv){B=atoi(argv[1]);Q=atoi(argv[2]);if(argc>3)P=atoi(argv[3]);if(argc>4)R=atoi(argv[4]);
 for(int q=2;q<=Q;q++)for(int a=1;2*a<=q;a++)if(gcd(a,q)==1){U c=0;for(int v=1;v<=B;v++){int r=v*a%q;r=min(r,q-r);if(R*r<P*q)c|=bit(v-1);}clauses.push_back(c);}
 sort(clauses.begin(),clauses.end(),[](U a,U b){return count(a)!=count(b)?count(a)<count(b):a<b;});
 vector<U> mini;
 for(U c:clauses){bool redundant=false;for(U d:mini)if((d&c)==d){redundant=true;break;}if(!redundant)mini.push_back(c);}
 cerr<<"B="<<B<<" Q="<<Q<<" clauses="<<clauses.size()<<" minimal="<<mini.size()<<endl;
 bool sat=dfs(B==128?~U(0):bit(B)-1,0,K,mini);
 cout<<"sat="<<sat<<" nodes="<<nodes<<" leaves="<<leaves<<" prune="<<prune<<endl;
}

```

Run the six gap census parameter rows plus ./lrc12 80 48 1 13. For the exact witness spectroscopy, scan using the following Python verifier (filenames match the indicated commands; raw q40 table may be large, it is generated by the C++ program, not embedded).

```python
from math import gcd
from collections import Counter
from fractions import Fraction as F
def read(f):
 for l in open(f):
  if l.startswith('COVER'):
   assert l.split()[1]=='spare=0',l
   yield list(map(int,l.split()[2:]))
def ap(v):
 d=gcd(*v);return v==[d*i for i in range(1,13)]
def witness(v,P,R,Q):
 for q in range(Q+1,2*max(v)+1):
  for a in range(1,q//2+1):
   if gcd(a,q)==1 and all(R*min(a*w%q,q-a*w%q)>=P*q for w in v):
    return q,a
 return None
for f,B in [('r735gap48.out',48),('r735gap64.out',64),('r735gap80.out',80)]:
 V=list(read(f));assert len(V)==B//12 and all(ap(v) for v in V)
 print(f,len(V),'all AP')
for f,B,Q,P,R in [('r735gap48q40.out',48,40,2,25),('r735floor80.out',80,48,1,13),('r735gap80q56.out',80,56,2,25)]:
 H=Counter();named=[]
 for v in read(f):
  if ap(v) and P*13>R:continue
  hit=witness(v,P,R,Q)
  assert hit is not None,(f,v)
  H[hit[0]]+=1;named.append((hit,v))
 print(f,'outside AP histogram',H,'worst',max(named))
```

## Additional completed classification of the CLOSED first-gap edge through height80

Take P/R=323/4025=2/25+1/(25*161), and Q=160. Every maximum of the triangular-distance lower envelope has reduced denominator <=2B (an internal maximum is at a cusp of one tent, denominator <=2v, or at an intersection of increasing and decreasing linear pieces, denominator <=v+w). Every rational value strictly above 2/25 with denominator <=160 differs from 2/25 by at least 1/(25*160), greater than the chosen epsilon. Hence no cover for q<=160 at this slightly raised threshold can have M>2/25, and every set with M<=2/25 must be a cover. This avoids any delicate equality interpretation or floating point.

The completed run:
    B=80, Q=160, P/R=323/4025: 3903 raw clauses, 959 minimal,
    22,405,212 nodes, 18,180,533 prunes, thirteen terminal covers (all spare=0).

Exact M scan classifies them into the six AP dilates at M=1/13, plus **exactly seven first-gap edge realizers** at M=2/25:
- d{1,...,11,24}, d=1,2,3;
- d{1,2,3,5,7,8,9,10,11,12,17,19}, d=1,2,3,4.

Thus exactly TWO primitive founders at the edge within height80. The first edge realization occurs at height19, not24. This is a genuine closed-edge extension of the earlier open-gap classification. It does not establish that no other primitive edge families appear above80.

Raw terminal output:
```
COVER spare=0 1 2 3 4 5 6 7 8 9 10 11 12
COVER spare=0 1 2 3 5 7 8 9 10 11 12 17 19
COVER spare=0 1 2 3 4 5 6 7 8 9 10 11 24
COVER spare=0 2 4 6 10 14 16 18 20 22 24 34 38
COVER spare=0 2 4 6 8 10 12 14 16 18 20 22 24
COVER spare=0 2 4 6 8 10 12 14 16 18 20 22 48
COVER spare=0 5 10 15 20 25 30 35 40 45 50 55 60
COVER spare=0 3 6 9 12 15 18 21 24 27 30 33 36
COVER spare=0 3 6 9 12 15 18 21 24 27 30 33 72
COVER spare=0 3 6 9 15 21 24 27 30 33 36 51 57
COVER spare=0 4 8 12 16 20 24 28 32 36 40 44 48
COVER spare=0 4 8 12 20 28 32 36 40 44 48 68 76
COVER spare=0 6 12 18 24 30 36 42 48 54 60 66 72
sat=0 nodes=22405212 leaves=13 prune=18180533
```

Verification:
```python
from math import gcd
from fractions import Fraction as F
from collections import defaultdict
D=defaultdict(list)
for l in open('r735closed80.out'):
    if not l.startswith('COVER'):continue
    assert 'spare=0' in l
    v=list(map(int,l.split()[2:])); d=gcd(*v); base=tuple(x//d for x in v)
    z,t=max((F(min(min(a*w%q,q-a*w%q) for w in v),q),F(a,q))
        for q in range(2,2*max(v)+1) for a in range(1,q//2+1) if gcd(a,q)==1)
    D[(base,z)].append((d,t))
assert {k[1]:sum(len(v) for a,v in D.items() if a[1]==k[1]) for k in D}=={F(1,13):6,F(2,25):7}
for k,v in sorted(D.items()):print(k,v)
```
