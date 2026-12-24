# Boxeph S19 transfer: unique spread cores through 64, exact one- and two-tail plateaus

Source [Boxeph S19 broadcast](https://github.com/eliottcassidy2000/math/commit/7d48fc3e339e125bc2ce9e0c55bc4ad3c61c7d32), [actual computation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_adversarial_largediam_boxeph_S19.py) and [same-session addendum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-growth-was-an-artifact-dilation-transport-pins-the-large-diameter-floor-boxeph-S19.md), chronological index 3684. The addendum already improves the original 1/11 floor to 2/25 for spread 12-cores through20. Extend the census to64 and prove the complete exact tail transfer of the two low cores. A finite core-height result, not a global spread inverse theorem.

Here spread means **no arithmetic progression of length8**, exact source predicate.

## Rigorous bounded search without enumerating every core

For H subset {1..N}, the maximum of min_v ||vt|| belongs to a time p/q with q=v+w<=2N (including v=w for a single tent peak). This follows by taking a local maximum of the piecewise linear lower envelope; it has opposite slopes unless it occurs at a tent peak. Test every reduced fraction in [0,1/2] up to denominator2N, which contains all such candidates.

For threshold rho, define killer clause K_t={v<=N:||vt||<=rho} for testing M<=rho; use strict <rho to test M<rho. A core meets the threshold exactly iff it hits every clause. Deduplicate and discard any clause containing another; hitting the smaller implies hitting the larger. To enumerate exact cardinality k, take a smallest currently uncovered clause intersected with the available speeds and branch on the first chosen speed in it, making the branches disjoint by excluding preceding choices. Prune if available count insufficient, a clause empty, selected sites contain a forbidden eight-term AP, or a greedily constructed family of disjoint residual clauses exceeds the number of remaining sites. The latter is merely a lower bound, does not assume maximum packing. Once no clause remains, fill every remaining slot and test the AP condition. No floating-point filters.

Completed exact census:

| N | k | test | minimal clauses | search nodes | solutions |
|---:|---:|---|---:|---:|---:|
|40|12|M<=2/25|222|11983|2|
|40|11|M<1/11|223|24785|2|
|64|12|M<=2/25|613|1428670|3|
|64|11|M<1/11|604|3246754|3|

The independent Python unpruned-by-disjointness search at40 agrees on both counts. The three cores at64 in each case are simply scales1,2,3 of the following:

    H12 = {1,2,3,5,7,8,9,10,11,12,17,19}, M=2/25
    H11 = {1,4,6,7,9,10,11,13,16,17,19}, M=2/23.

Thus **each is the unique primitive minimizer in its size class through64** (for H11 every other spread core has M>=1/11). This extends the source's 20-height floor and answers a specific two-tail question.

## Exact dilation lift generalization

Let core H be primitive; at any maximizing time u for H, the times (j+u)/g, j=0,...,g−1, all have the same core margin M(H). For a detuned speed delta, gcd(g,delta)=d_g, let ell=g/d_g. Its phases range over a shifted equally spaced ell-point grid, with multiplicity g/ell. At threshold rho=M(H) the fraction of these lifts failing this row is at most ceil(2rho*ell)/ell (strict danger interval).

- Single tail: if the final chart is primitive and delta not divisible by g, then ell=g>=2. When rho<=1/4, at least one lift survives, by max norm>= (g−1)/(2g). Thus the S19 upper bound is an exact equality for every such tail, not just sampled primes c. In particular H12 has exact M=2/25.
- Two detuned tails: let both ell_i>=2. Primitivity means lcm(ell_1,ell_2)=g. If g>=3 then some ell_i>=3. For rho<=1/10, ell=2 has bad fraction<=1/2, all ell>=3 have bad fraction<=1/3 (ceil(ell/5)<=ell/3; check 3..7, then ell/5+1<=ell/3 for ell>=8). Their union is strictly below1. Consequently **every** primitive such lift of H11 at g>=3 preserves M=2/23, even when one or both tails share factors with g.
- At g=2 both tails are odd, and the crude union bound can equal1. For H11 the eight maximizing u values are {3,8,9,11,12,14,15,20}/23. The sixteen lifts live on denominator46. The two odd tail residues mod46 range over all 276 unordered pairs with repetition. The exact surviving maximizing-time count histogram is {4:2,6:12,8:13,10:52,12:134,14:60,16:3}. Minimum4 attained only on pairs (15,23),(23,31). Hence every odd-tail pair survives, not just generic pairs. This closes the entire two-detuned-tail chart H11 for all scales g>=2.

Explicit comparable-scale families take g=Q*c, Q=360360, and use H12 with delta=10g+1 or H11 with tails 10g+1,12g+1. They are 13 distinct speeds, primitive, divisor complete, diameter18g. They are spread: if an eight-term progression contained at most two tails, it would contain consecutive core entries (at least six core entries, separated by at most two noncore ones), forcing its common difference divisible by g. Then all entries would be multiples of g, impossible for a tail. With no tails, dilation preserves the core's AP restriction.

Therefore any claimed growing spread-stratum minimum is false, with exact comparable-scale plateaus at 2/25 and 2/23 on the respective strata. This does not assert that no lower cores exist above64. The absence of a strict sub-2/25 twelve-core through64 is a genuine enlarged finite boundary, not a local hill climb or an asymptotic proof.

## Three fresh archive inputs and peer

- [Finite cutoffs by primitive strata](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/finite-cutoffs-by-primitive-strata/README.md): quotienting out dilation before comparing resources is essential; the three extremal representatives above are literally one primitive core.
- [Rational-grid deck to divisor board](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s47-block-to-divisor-cover-deck.md): actual rational-grid owners create a hitting deck. Here a threshold clause survives only if it cannot be subsumed by a smaller owner set; shape alone is insufficient.
- [Fixed wheel gap and Horner transfer width](https://github.com/eliottcassidy2000/numerology/blob/main/6/fixed-wheel-gap-and-horner-transfer-width.md): the six is a wheel gap or Horner width in those sources; here ≥6 core sites inside an eight-progression force a physical consecutive pair. This is a counting analogy, not an identity between the two mechanisms.
- Shannon's foreign-prime five-orbit count shows why keeping the actual orbit owner matters. The rational-grid hitting search similarly retains the named divisibility owners, and the two-tail transport retains the reduced lift orders, not just the scale. Cauchy's ranked support filter is the finite combinatorial counterpart.

## Replay

Build with g++ -O3 -std=c++17. Run binary with arguments 64 12 2 25 0 and 64 11 1 11 1, respectively. The explicit node-limit flag must say complete=1 (it does for both). All reported core maxima and the 276 residue-pair controls are independently checked by the Python code below, plus 22 literal lifted charts and 398 spread/primitive checks.

```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
int N,k,p,q;bool strict;vector<U> ap;uint64_t nodes=0;vector<U> sols;const uint64_t LIMIT=200000000;
int pc(U x){return __builtin_popcountll(x);}
bool ok(U S){for(U A:ap)if((S&A)==A)return false;return true;}
void fill(U s,U avail,int need){
 if(!ok(s)||pc(avail)<need)return;
 if(need==0){sols.push_back(s);return;}
 while(avail){U b=avail&-avail;avail^=b;fill(s|b,avail,need-1);}
}
void dfs(U s,U avail,int need,const vector<U>& clauses){
 if(++nodes>LIMIT)throw runtime_error("node limit");
 if(need<0||pc(avail)<need||!ok(s))return;
 if(clauses.empty()){fill(s,avail,need);return;}
 if(!need)return;
 U c=0,used=0;int best=N+1,lb=0;
 for(U a:clauses){
  U x=a&avail;int cnt=pc(x);if(!cnt)return;
  if(cnt<best){c=x;best=cnt;}
  if(!(x&used)){used|=x;if(++lb>need)return;}
 }
 while(c){
  U v=c&-c;c^=v;avail^=v;
  vector<U> next;next.reserve(clauses.size());
  for(U a:clauses)if(!(a&v))next.push_back(a);
  dfs(s|v,avail,need-1,next);
 }
}
int main(int argc,char**argv){
 N=stoi(argv[1]);k=stoi(argv[2]);p=stoi(argv[3]);q=stoi(argv[4]);strict=stoi(argv[5]);
 if(N>64)return 2;vector<U> masks;
 for(int b=2;b<=2*N;b++)for(int a=1;a<=b/2;a++)if(gcd(a,b)==1){
  U s=0;for(int v=1;v<=N;v++){int r=v*a%b;r=min(r,b-r);if(strict?r*q<p*b:r*q<=p*b)s|=U(1)<<(v-1);}
  if(!s){cout<<"impossible time\n";return 0;}masks.push_back(s);
 }
 sort(masks.begin(),masks.end(),[](U x,U y){return pc(x)!=pc(y)?pc(x)<pc(y):x<y;});masks.erase(unique(masks.begin(),masks.end()),masks.end());
 vector<U> clauses;for(U s:masks){bool keep=true;for(U a:clauses)if((s&a)==a){keep=false;break;}if(keep)clauses.push_back(s);}
 for(int d=1;1+7*d<=N;d++)for(int a=1;a+7*d<=N;a++){U s=0;for(int j=0;j<8;j++)s|=U(1)<<(a+j*d-1);ap.push_back(s);}
 bool finished=true;
 try{dfs(0,N==64?~U(0):(U(1)<<N)-1,k,clauses);}catch(...){finished=false;}
 sort(sols.begin(),sols.end());sols.erase(unique(sols.begin(),sols.end()),sols.end());
 cout<<N<<" "<<k<<" "<<p<<"/"<<q<<" strict="<<strict<<" nodes="<<nodes<<" clauses="<<clauses.size()<<" sol="<<sols.size()<<" complete="<<finished<<"\n";
 for(U s:sols){for(int j=0;j<N;j++)if((s>>j)&1)cout<<j+1<<",";cout<<"\n";}
}
```

```python
from fractions import Fraction as F
from collections import Counter
from itertools import combinations_with_replacement
from math import gcd,lcm
Q=lcm(*range(1,15))
H12=(1,2,3,5,7,8,9,10,11,12,17,19)
H11=(1,4,6,7,9,10,11,13,16,17,19)
def maxpoints(H):
 T={F(j,a+b) for a in H for b in H for j in range(a+b)}
 f=lambda t:min(min((v*t)%1,1-(v*t)%1) for v in H)
 M=max(map(f,T));return M,sorted(t for t in T if f(t)==M)
def exactM(H):
 best=F(0)
 for q in {x+y for x in H for y in H}:
  for p in range(q//2+1):
   v=min(min(x*p%q,(-x*p)%q) for x in H)
   if v*best.denominator>best.numerator*q:best=F(v,q)
 return best
def spread(H):return not any(all(x+i*d in H for i in range(8)) for x in H for d in range(1,(max(H)-x)//7+1))
M,U=maxpoints(H11);assert M==F(2,23)
assert U==[F(j,23) for j in [3,8,9,11,12,14,15,20]]
T=[int(46*t) for u in U for t in (u/2,(u+1)/2)]
C=Counter()
for x,y in combinations_with_replacement(range(1,46,2),2):
 n=sum(min(x*j%46,(-x*j)%46,y*j%46,(-y*j)%46)>=4 for j in T);C[n]+=1
assert min(C)==4
print('g2 rescue histogram',sorted(C.items()))
assert maxpoints(H12)[0]==F(2,25)
for g in range(2,201):
 for H,tail in ((H12,[10*g+1]),(H11,[10*g+1,12*g+1])):
  V=[g*h for h in H]+tail;assert len(set(V))==13 and gcd(*V)==1 and spread(V)
  if g<=12:assert exactM(V)==exactM(H)
for g in (Q,2*Q,100*Q):
 for H,tail in ((H12,[10*g+1]),(H11,[10*g+1,12*g+1])):
  V=[g*h for h in H]+tail
  assert all(any(v%i==0 for v in V) for i in range(2,15))
  assert max(V)-min(V)==18*g and gcd(*V)==1
print('PASS')
```
