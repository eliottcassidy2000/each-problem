# Boxeph S20 transfer: the first noncompressed DC equality carrier, and the full floor through80

Source [Boxeph S20](https://github.com/eliottcassidy2000/math/commit/8b0d538679f34bcc25438b82d275fca333fdffc0), chronological index 3685. Major correction of the archived equality conjecture, finite strengthening of lower bound, and all-height local isolation. The inequality for arbitrary height remains open.

The source proved the primitive divisor-complete 13-speed floor 1/13 through height30 and conjectured M>=1/13 with equality only on compressed near-dilates. The inequality survives the new bound through80, but the equality clause is FALSE.

## 1. New equality carrier

    V*={1,4,6,10,13,14,16,17,18,19,22,23,60}.

It is primitive, divisor complete (4,6,10,13,14,18,22,60 pay all 2..14), **spread with longest AP5**, and cannot be a compressed near-dilate (the number of even speeds is only eight, and no divisor g>=2 divides twelve of its speeds). Yet M(V*)=1/13 exactly. At the three maximizing times in [0,1/2], the binders are

    5/26: speeds 10,16, phases 12/13,1/13
    7/26: speeds 4,22, phases 1/13,12/13
    35/78: speeds 18,60, phases 1/13,12/13.

The literal minimum at each time is 1/13. For independent upper certificate, here is a chain of 51 closed danger arcs indexed (v,j), interval [(j−1/13)/v,(j+1/13)/v]. First starts below 0, last ends above 1/2, and each consecutive pair overlaps or touches with monotonically increasing right endpoints:

    (1,0),(13,1),(60,5),(23,2),(22,2),(10,1),(18,2),
    (17,2),(16,2),(23,3),(22,3),(14,2),(13,2),(6,1),
    (22,4),(16,3),(10,2),(19,4),(23,5),(18,4),(13,3),(4,1),
    (22,6),(18,5),(14,4),(17,5),(10,3),(16,5),(22,7),(6,2),
    (23,8),(17,6),(14,5),(22,8),(19,7),(16,6),(13,5),(23,9),
    (10,4),(17,7),(60,25),(19,8),(14,6),(16,7),(18,8),(60,27),
    (22,10),(13,6),(17,8),(23,11),(4,2).

Reflection covers [1/2,1]. This verifies the equality without relying on any search. An exact 611-candidate rational sweep independently gives the three contact times, and longest AP5 occurs on the two step-4/step-3 runs starting at6 and10. This is **not** a counterexample to LRC or to DC>=1/13; it is a counterexample to the compressed-only equality conjecture.

## 2. Complete finite lower-envelope census

Extend the ranked killer-clause method from Boxeph S19. For any 13-core in [1..N], the maximum of its lower envelope occurs at a rational time with denominator <=2N (opposite-slope binding pair, including individual peak). Each such t yields the named clause {v<=N:||vt||<=rho}; for strict M<rho use <. Add the thirteen divisor-completeness clauses {v<=N:d divides v}, d=2..14, before dominance pruning. All are necessary and together sufficient; filter primitive at leaves. Recursively branch on the smallest unsatisfied clause and choose its first selected speed. A greedy disjoint residual-clause packing is only a lower bound on required remaining cardinality, so pruning is safe. No exhaustive list of all 13-subsets is needed.

| N | test | minimal clauses | nodes | primitive DC survivors |
|---:|---|---:|---:|---:|
|30|M<1/12|104|2687|2 (exact reproduction of archive)|
|64|M<=1/13|582|3111428|5|
|72|M<=1/13|759|12980701|9|
|80|M<1/13|940|36210864|0|
|80|M<=1/13|941|50163492|9|

Every search completed below the explicit 200M node guard. All nine equality carriers are V* plus compressed families g[1..12] U {delta} with

    g=2 or 4, delta in {13,39,65};
    g=6, delta in {13,65}.

This classification follows directly from the nine survivors, and independently from the exact compressed family rule: gcd(g,delta)=1, M=1/13 by the S19 single-tail plateau, 13 must divide g or delta, and either gcd(g,14)>1 or 14 must divide delta. For d<=12 the compressed core itself has a multiple. At Vmax<=80, g<=6, odd g=3,5 require delta multiple182, too large; the even g cases give exactly the list above. The census thus proves **all primitive DC charts with maximum<=80 satisfy M>=1/13** and first noncompressed equality occurs at 60. There is still no uniform bound-independent proof.

## 3. The new carrier is globally isolated under up to THREE coordinate replacements

This is all-height local isolation, not an additional ambient cut at80. Delete k speeds from V*, k<=3, and retain a largest open safe component I of the remaining bank at rho=1/13. If I has length L, k replacement speeds must cover it by closed danger intervals for M<=rho.

Put d=2rho=2/13. The exact integral of a danger indicator on I is at most dL+d(1−d)/w: the primitive of the mean-zero periodic indicator oscillates by exactly d(1−d)/w (a single contiguous arc per period). Hence for k*d<1 a covering bank must have

    minimum replacement speed <= k*d*(1−d)/[(1−kd)*L].

After choosing its smallest speed, intersect the actual safe components again and repeat. For the final single replacement the sharper geometric cap is w<=d/L because one connected open component must lie within one closed danger arc. If at any stage safe measure vanishes before filling all slots, flag an unbounded subtree rather than applying a fake finite cap.

Exact results, including all primitive/divisor predicates:

- All 13 single deletions have a positive residual safe interval. Caps range 12..66. The only replacement passing is the old speed.
- All 78 two deletions: max initial cap123, 9,778 last-coordinate comparisons, no unbounded subtree, only V*.
- All 286 three deletions: 16,857 first-coordinate states, 163,795 second-coordinate states, 142,621 final comparisons, caps132,132,199. No unbounded subtree and the **only** primitive DC chart of margin<=1/13 is V* again.

Since any replacement of fewer than three entries is included by returning some old entries, the last census independently proves isolation through distance three in the 13-subset graph, globally over unbounded replacement integers. Six-row versions of the same bound retain positive uncovered length (6d<1), but no claim of isolation at distance four or higher is made.

## Dictionary roots

- [Affine gap constraint propagation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/affine-gap-constraint-propagation/README.md): enforce physical local alphabets before branching; dominance and disjoint-clause lower bounds are the exact rational-grid version of that move.
- [Normal fan to actual singleton repair](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s186-normal-fan-to-actual-singleton-repair.md): use the deleted-row **actual** safe interval, not argmin owner alone. This is precisely what allows the unbounded replacement cutoff.
- [Hidden digit count and small prime gap](https://github.com/eliottcassidy2000/numerology/blob/main/6/20261212-euclid-hidden-digit-count-and-small-prime-gap.md): a bounded gap example must preserve actual consecutive-prime adjacency. The shared small integer six appears in the compressed g=6 chart; no number-theoretic implication is assumed.
- Peer S264/S265's simultaneous CRT controller needs actual common word rather than local feasibility, while this exact cover search imposes all divisor and band clauses at once. Peer Klein S117's pin reflection correction is also pertinent: the interval recursion retains every *named* component (including reflected mobile triples), not a doubled half without checking the fixed domain.

## Replay

C++ 128-bit clause engine, run 30 13 1 12 1, 64 13 1 13 0, 72 13 1 13 0, 80 13 1 13 1, 80 13 1 13 0. Search complete=1. Python interval engine independently replays the new atom and its 1- and 3-neighborhoods. The 2-neighborhood is implied by the 3-neighborhood (standalone 9,778 check also executed).

```cpp
#include <bits/stdc++.h>
using namespace std;using U=__uint128_t;
int N,k,p,q;bool strict;vector<U> ap;uint64_t nodes=0;vector<U> sols;const uint64_t LIMIT=200000000;
int pc(U x){return __builtin_popcountll((uint64_t)x)+__builtin_popcountll((uint64_t)(x>>64));}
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
 if(N>128)return 2;vector<U> masks;
 for(int d=2;d<=14;d++){U x=0;for(int v=d;v<=N;v+=d)x|=U(1)<<(v-1);if(!x)return 2;masks.push_back(x);}
 for(int b=2;b<=2*N;b++)for(int a=1;a<=b/2;a++)if(gcd(a,b)==1){
  U s=0;for(int v=1;v<=N;v++){int r=v*a%b;r=min(r,b-r);if(strict?r*q<p*b:r*q<=p*b)s|=U(1)<<(v-1);}
  if(!s){cout<<"impossible time\n";return 0;}masks.push_back(s);
 }
 sort(masks.begin(),masks.end(),[](U x,U y){return pc(x)!=pc(y)?pc(x)<pc(y):x<y;});masks.erase(unique(masks.begin(),masks.end()),masks.end());
 vector<U> clauses;for(U s:masks){bool keep=true;for(U a:clauses)if((s&a)==a){keep=false;break;}if(keep)clauses.push_back(s);}
 
 bool finished=true;
 try{dfs(0,N==128?~U(0):(U(1)<<N)-1,k,clauses);}catch(...){finished=false;}
 sort(sols.begin(),sols.end());sols.erase(unique(sols.begin(),sols.end()),sols.end());
 sols.erase(remove_if(sols.begin(),sols.end(),[](U s){int g=0;for(int j=0;j<N;j++)if((s>>j)&1)g=gcd(g,j+1);return g!=1;}),sols.end());
 cout<<N<<" "<<k<<" "<<p<<"/"<<q<<" strict="<<strict<<" nodes="<<nodes<<" clauses="<<clauses.size()<<" sol="<<sols.size()<<" complete="<<finished<<"\n";
 for(U s:sols){for(int j=0;j<N;j++)if((s>>j)&1)cout<<j+1<<",";cout<<"\n";}
}
```

```python
from fractions import Fraction as F
from math import gcd,floor
from itertools import combinations_with_replacement
r=F(1,13);Q=360360
V=(1,4,6,10,13,14,16,17,18,19,22,23,60)
def inter(I,J):
 K=[];i=j=0
 while i<len(I) and j<len(J):
  a,b=I[i];x,y=J[j]
  if max(a,x)<min(b,y):K.append((max(a,x),min(b,y)))
  if b<y:i+=1
  elif b>y:j+=1
  else:i+=1;j+=1
 return K
def safe(H):
 I=[(F(0),F(1))]
 for v in H:I=inter(I,[((j+r)/v,(j+1-r)/v) for j in range(v)])
 return I
def dc(H):return gcd(*H)==1 and all(any(v%d==0 for v in H) for d in range(2,15))
def exact(H):
 best=F(0);T=[]
 for q in {v+w for v in H for w in H}:
  for p in range(q//2+1):
   m=min(min(v*p%q,(-v*p)%q) for v in H);x=F(m,q)
   if x>best:best=x;T=[F(p,q)]
   elif x==best:T.append(F(p,q))
 return best,sorted(set(T))
for v in V:
 H=[x for x in V if x!=v];I=safe(H);L=max(b-a for a,b in I);B=floor(2*r/L)
 sol=[]
 for w in range(1,B+1):
  if w in H:continue
  # test each positive open safe component is entirely danger for w (closed)
  if safe(H+[w]):continue
  M,_=exact(H+[w]);assert M<=r
  sol.append((w,str(M),dc(H+[w])))
 print(v,'max component',L,'cap',B,'solutions',sol)
print('M',exact(V))
from itertools import combinations
d=2*r
sol=set();tests=0;uncapped=[];caps=[0,0,0];nodes=[0,0,0,0]
def dfs(H,I,remaining,lower,path):
 global tests
 nodes[3-remaining]+=1
 if not I:uncapped.append((tuple(H),remaining,path));return
 L=max(b-a for a,b in I)
 cap=floor(d/L) if remaining==1 else floor(remaining*d*(1-d)/((1-remaining*d)*L))
 caps[3-remaining]=max(caps[3-remaining],cap)
 for w in range(lower,cap+1):
  if w in H:continue
  if remaining==1:
   tests+=1
   if any(max(a,(j+r)/w)<min(b,(j+1-r)/w) for a,b in I for j in range(max(0,int(w*a)-1),min(w-1,int(w*b)+1)+1)):continue
   Y=tuple(sorted(H+[w]))
   if dc(Y):sol.add(Y)
  else:
   I1=inter(I,[((j+r)/w,(j+1-r)/w) for j in range(w)])
   dfs(H+[w],I1,remaining-1,w+1,path+[w])
for n,R in enumerate(combinations(V,3)):
 H=[v for v in V if v not in R];dfs(H,safe(H),3,1,[])
 if n%20==0:print(n+1,'tests',tests,'sol',len(sol),'uncapped',len(uncapped),flush=True)
print('nodes',nodes,'caps',caps,'tests',tests,'uncapped',len(uncapped),'sol',sorted(sol))
```
