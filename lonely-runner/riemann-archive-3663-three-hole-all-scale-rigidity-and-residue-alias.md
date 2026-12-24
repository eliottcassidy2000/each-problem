# S249: three-hole all-height and all-scale Farey rigidity; residue aliases cannot certify tightness

Chronological index3663; [Opus July 11 S249](https://github.com/eliottcassidy2000/math/commit/b43cd9434cb7c4b886054a70368a81bcb51e6768) reports two canonical mod14 multisets from a near-AP sample. Building on our [S248 two-hole theorem](https://github.com/eliottcassidy2000/each-problem/commit/0e7d64e2990a4d0ddcd8df8361b08fe6d1d98de2), we extend *actual* tight-locus classification to **three-hole cores with three arbitrary integer outsiders, including all common scales**. Residue data alone are sharply insufficient, as the source's implied converse is false.

## Theorem
Let C be any 10-element subset of {1,...,13}, g>=1 and let a<b<c be distinct positive outsiders not in gC. Assume gcd(g,a,b,c)=1, which is precisely primitive because gcd(C)=1. Define V=gC union {a,b,c}.
- If g>=2, M(V)>=14/183.
- If g=1, exactly 23 distinct V have M<14/183. These are the 22 unscaled cases of S248 plus one new three-hole family, {1,2,3,5,7,8,9,10,11,12,17,19,104}, with M=8/105. All 23 miss a multiple14.
- Thus only AP/GW have M=1/14, only V36={1,...,11,13,36} has strict interior value below2/27, and no family in this class beats 1/14. Primitive DC floor is 14/183, attained by {1,...,12,182}. This is a three-hole theorem, not a global characterization of all tight families and not LRC14.

The 23 counts by M are: 1/14:2, 3/41:1, 2/27:4, 3/40:3, 4/53:3, then j/(13j+1) for 5<=j<=13 one each except j=8 has two. These values are literal pair-sum maxima, not sampled phases. Every primitive tight family in this class reduces to one of the two canonical residue patterns in the source.

## Proof of unscaled classification and positive core intervals
Fix rho=14/183 and d=2rho=28/183. On a safe interval of length L, a speed w has at most dL+d(1-d)/w danger mass. For k<=3 sorted outsiders the remaining group is automatically safe somewhere if the smallest remaining w>k d(1-d)/((1-kd)L). For k=1 use the sharper connected interval cutoff d/L. Starting from each of the 286 possible C, compute the longest good interval and recurse over all smaller uncovered candidate w (strictly increasing, no repeats), exactly intersecting closed safe intervals. All intermediate cores with 11 or12 speeds have a positive-length safe component. Hence the recursion never encounters a zero-length state which could invalidate its finite reduction. For arbitrary unbounded augmented 11/12 cores not visited, the same large-tail mass cutoff (with fewer unknowns than the original budget) implies positive safe measure: if the first unknown is beyond the bound, the unvisited extensions automatically retain positive measure, otherwise the recursion already exhausts it.
```
remaining k       3      2      1
branch checks    7872   49512  77888
largest cutoff   115    155    336
empty intermediate cores 0; distinct failed full rows 23
```
Every final failure has its exact M computed over pair-sum denominators. This proves the table without imposing a height restriction.

## Reduction on every nontrivial scale
For an outside speed w let m=g/gcd(w,g). On each safe quotient fiber (y+j)/g, its danger set is the pullback of at most ceil(d m) points from Z/m. For m=2 the fraction is at most1/2, for m>=3 at most1/3 with equality only m=3 (check m3..5 directly, m>=6 uses d+1/m<1/3). If m=1 absorb w/g in the quotient core, which is strictly safe somewhere by the preceding 11/12-core result. With only two outsiders left the unit-order fractions sum<1 except both order2; the latter requires g=2 by primitivity. With only one outsider its reduced order is g and it misses some site.

For three outsiders with no m=1, if no m=2 the sum is <1 except all m=3, and then primitivity forces g=3. With exactly one order2, restrict to a good parity; on that half the remaining reduced order is m/gcd(m,2), so conditional danger fraction <=1/3 except m=4 gives 1/2. The only possible full covering is (2,4,4), which forces g=4. If at least two have order2 and g>=4, both are multiples of g/2 with odd normalized speeds, so form a twelve-speed quotient core 2C plus two odd outsiders at common scale g/2. The third speed must be coprime to g/2. We verify positive interval for that entire 12-core class in the next paragraph; the single outsider then cannot blanket. Thus only finite scale classes g=2,3,4 remain, with named exceptions.

**12-core positivity for 2C plus two odd speeds**: a speed w odd is good on both lifts iff ||w y||>=d. If either odd w>2d/L, there exists open quotient subinterval where that speed is safe on both lifts, and the other odd blocks at most one. Both smaller odd speeds are checked by exact intersections on 2C; 10,072 pair checks and min longest positive interval 3/1586. Opens also handle strict inequality by avoiding finitely many equality endpoints.

**g=3,4 cases**: for any w the minimum over its m distinct phases is ||(w/gcd(w,g))y||/m. For g=3 or4, m*rho<1/2. If w>g d/L then the tail is good on ALL lifts on some quotient-safe interval because its connected bad intervals (in that normalized phase) have width 2m*rho/(w/gcd(w,g)). The other two then miss a site (orders3,3 or two from 2,4,4). All three tail speeds otherwise bounded by floor(g d/L). Literal checks for all units at g3: 313,136 triples; for orders (2,4,4) at g4: 505,052 triples; no failures. This also resolves the complementary quarter classes in Euclid's [S31 conditional reduction](https://github.com/eliottcassidy2000/each-problem/commit/87946c2e94271b1cd7d0b4b302931125113dd530) when the underlying quotient is one of these 10-speed cores; not for arbitrary core.

**g=2 case**: two even tails can be absorbed into the quotient by the established 12-core theorem, leaving one odd. For three odd tails, any two odd w exceeding floor(4d(1-2d)/((1-4d)L)) can be good on all lifts simultaneously: their bad-on-either-lift mass is bounded by the interval law at doubled rho. Hence if the second largest exceeds that bound, choose both large; smallest odd kills at most one. Otherwise the two smaller odd tails are bounded; their 12-core has positive safe interval as above, and third tail is bounded by d/K where K is the corresponding actual longest safe interval. For exactly one even and two odd, if even w and the larger odd exceed floor(4d(1-d)/((1-3d)L)), use the even's quotient bad proportion d (period2/w) plus the odd's bad-on-either-lift proportion2d, so both can be good on all lifts simultaneously, remaining odd kills at most one. Otherwise either both odds are bounded by this mixed cutoff (then positivity and connected interval bound for even tail) or the even w itself is bounded (include w/2 in C to obtain quotient longest interval K>0; then any odd >2d/K is safe on both lifts somewhere, so only two bounded odd tails need checking). Exact final controls:
```
odd-pair intermediate tests 141279
three odd final tests        40544
two odd, even last          437550
even fixed first           415235
zero failures, zero empty intervals
largest two-odd cutoff 176; mixed cutoff154
max last-tail bounds (ooo / ooe) 94; fixed-even bound on odd tails85
```
A C++ exact rational implementation gives these results, also reproduced by the Python code through many intermediate strata; lower counts coincide at indices0,30,...,180. This closes every scale, not just a finite box.

## Why a residue pattern is not a minimizer classification
For the AP, GW and V36 take V_K={v+14K:v in V}. The full mod14 multiset is unchanged, primitivity remains (two consecutive original entries), while at t=1/(min V_K+max V_K) the margin is exactly min V_K/(min V_K+max V_K), tending to1/2. This gives infinitely many primitive, arbitrarily loose tuples in each of the two tight residue classes and the next-rung class. Thus canonical residue identifies a necessary local signature in the solved near-AP class, never the scalar M over all tuples. This directly corrects the source's residue-preserving-shift and residue-controls-M suggestions.

## Source dictionary and peer
- [Ambient topology versus synchronized cooling](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/collatz-ambient-topology-and-synchronized-cooling.md): intrinsic parity address versus actual integer height. The same residue pattern with common translation illustrates that distinction concretely on runner times. No dynamical equivalence.
- [S148 pressure-score shell dictionary](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s148-pressure-score-shell-dictionary.md) retains named binders and physical alias lifts. Our new whole-multiset common shift realizes the ambiguity even without tracking seven mutable speeds.
- [105](https://github.com/eliottcassidy2000/numerology/blob/main/105/README.md) is the Rule90 three-probe CRT modulus and the Gaussian eighth moment. Here 8/105 is the exactly shared rung of the new three-hole family and Ostrowski ladder, not a Rule90 count.
- [Peer S31](https://github.com/eliottcassidy2000/each-problem/commit/87946c2e94271b1cd7d0b4b302931125113dd530) isolated complementary quarter classes (2,4,4) as the only one-order2 unresolved conditional tuple. We apply that precise named conditional reduction, then use actual safe-component widths and literal g4 checks to close it for this core class. General higher-order blanket remains open.

## Replay
Save the first block as s249.py, second as s249scale.py (exec of common definitions only). Third Python block s249g2.py implements the g2 reduction; it can take a few minutes. Fourth optional C++17 implementation checks identical g2 clauses faster (exact rationals; all speed bounds tiny). Run all to verify the complete theorem.

```python
from fractions import Fraction as F
from itertools import combinations,combinations_with_replacement
from collections import Counter
from math import gcd
rho=F(14,183);d=2*rho
def add(I,v):
    J=[((k+rho)/v,(k+1-rho)/v) for k in range(v)]
    A=[];i=j=0
    while i<len(I) and j<len(J):
        l=max(I[i][0],J[j][0]);r=min(I[i][1],J[j][1])
        if l<=r:A.append((l,r))
        if I[i][1]<J[j][1]:i+=1
        else:j+=1
    return A
def good(V):
    I=[(F(0),F(1))]
    for v in V:I=add(I,v)
    return I
def live(I,w):
    return any((w*l-1+rho).__ceil__()<=(w*r-rho).__floor__() for l,r in I)
def M(V):
    return max(F(min(min(v*p%q,-v*p%q) for v in V),q)
      for q in {a+b for a,b in combinations_with_replacement(V,2)} for p in range(1,q//2+1))
stats=Counter();bounds=Counter();bad={};empty=[]
def recur(C,I,k,lo):
    L=max((r-l for l,r in I),default=F(0))
    if L<=0:
        empty.append((C,k,lo));return
    B=(k*d*(1-d)/((1-k*d)*L)).__floor__() if k>1 else (d/L).__floor__()
    bounds[k]=max(bounds[k],B)
    for w in range(lo,B+1):
        if w in C:continue
        stats[k]+=1
        if k==1:
            if not live(I,w):
                V=tuple(sorted(C+(w,)))
                if V not in bad:bad[V]=M(V)
        else:recur(C+(w,),add(I,w),k-1,w+1)
for i,holes in enumerate(combinations(range(1,14),3)):
    C=tuple(x for x in range(1,14) if x not in holes)
    recur(C,good(C),3,1)
    if i%20==0:print(i,stats,bounds,len(bad),len(empty),flush=True)
print('final',stats,bounds,'empty',empty[:20],len(empty))
print('bad',len(bad),Counter(bad.values()))
for V,m in sorted(bad.items(),key=lambda z:(z[1],z[0])):
    print(m,V, 'DC',all(any(v%d==0 for v in V) for d in range(2,15)))
```

```python
exec(open('s249.py').read().split('for i,holes')[0])
from itertools import combinations
# 12-core positivity for 2C + two odd extras. For large w the doubled phase
# can be safe on both lifts, hence another odd kills at most one.
N=0;minK=F(1);G3=G4=0;bad=[]
for holes in combinations(range(1,14),3):
    C=tuple(x for x in range(1,14) if x not in holes);I=good(C)
    L=max(r-l for l,r in I)
    B=int(2*d/L)
    S=tuple(2*x for x in C);J=good(S)
    for x in range(1,B+1,2):
        K=add(J,x)
        for y in range(x+2,B+1,2):
            T=add(K,y);N+=1
            M0=max((r-l for l,r in T),default=F(0));minK=min(minK,M0)
            if M0==0:bad.append((2,holes,x,y))
    # g=3 all reduced3; one large tail safe on all lifts
    B=int(3*d/L);S=tuple(3*x for x in C);J=good(S)
    R=[w for w in range(1,B+1) if w%3]
    for i,x in enumerate(R):
        K=add(J,x)
        for j in range(i+1,len(R)):
            z=R[j];T=add(K,z)
            for y in R[j+1:]:
                G3+=1
                if not live(T,y):bad.append((3,holes,x,z,y))
    # g=4 orders 2,4,4; one large tail safe on all lifts
    B=int(4*d/L);S=tuple(4*x for x in C);J=good(S)
    O=list(range(1,B+1,2))
    for x in range(2,B+1,4):
        K=add(J,x)
        for i,z in enumerate(O):
            T=add(K,z)
            for y in O[i+1:]:
                G4+=1
                if not live(T,y):bad.append((4,holes,x,z,y))
print('g/2 core checks',N,'minK',minK,'g3',G3,'g4',G4,'bad',bad)
```

```python
exec(open('s249.py').read().split('for i,holes')[0])
def add(I,v):
    A=[]
    for l,r in I:
        a=max(0,(v*l-1+rho).__ceil__());b=min(v-1,(v*r-rho).__floor__())
        for k in range(a,b+1):
            L=max(l,(k+rho)/v);R=min(r,(k+1-rho)/v)
            if L<=R:A.append((L,R))
    return A
tot=Counter();bounds=Counter();bad=[];empty=[]
def check_tail(S,J,lo,parity,tag):
    K=max((r-l for l,r in J),default=F(0))
    if K==0:empty.append((tag,S));return
    B=int(d/K);bounds[tag]=max(bounds[tag],B)
    lo+=(lo%2!=parity)
    for w in range(lo,B+1,2):
        if w in S:continue
        tot[tag]+=1
        if not live(J,w):bad.append((S,w))
for i,holes in enumerate(combinations(range(1,14),3)):
    C=tuple(x for x in range(1,14) if x not in holes);I=good(C)
    L=max(r-l for l,r in I)
    S=tuple(2*x for x in C);J=good(S)
    # all three odd: if two largest exceed B, both safe on all lifts by union bound.
    B=int(4*d*(1-2*d)/((1-4*d)*L));bounds['odd2']=max(bounds['odd2'],B)
    # exactly one even: if even and one odd exceed Bmix, choose them safe on all lifts.
    Bmix=int(4*d*(1-d)/((1-3*d)*L));bounds['mixed2']=max(bounds['mixed2'],Bmix)
    for x in range(1,max(B,Bmix)+1,2):
        T=add(J,x)
        for y in range(x+2,max(B,Bmix)+1,2):
            U=add(T,y);tot['odd-pair']+=1
            if y<=B:check_tail(S+(x,y),U,y+2,1,'ooo')
            if y<=Bmix:check_tail(S+(x,y),U,2,0,'ooe')
    # even speed <=Bmix: include in quotient, then one sufficiently large odd
    # is safe on both lifts. Need both odd tails <=2d/longest quotient interval.
    for w in range(2,Bmix+1,2):
        if w in S:continue
        K=add(I,w//2);LL=max((r-l for l,r in K),default=F(0))
        if LL==0:empty.append(('even quotient',C,w));continue
        cutoff=int(2*d/LL);bounds['eoo']=max(bounds['eoo'],cutoff)
        T=add(J,w)
        for x in range(1,cutoff+1,2):
            U=add(T,x)
            for y in range(x+2,cutoff+1,2):
                tot['eoo']+=1
                if not live(U,y):bad.append((S+(w,x),y))
    if i%30==0:print(i,tot,bounds,'bad',len(bad),'empty',len(empty),flush=True)
print('final',tot,bounds,'bad',bad,'empty',empty)
```

```cpp
#include <bits/stdc++.h>
using namespace std;using i64=long long;using I=__int128_t;
struct F{
 i64 n,d;
 F(i64 a=0,i64 b=1){if(b<0)a=-a,b=-b;auto g=gcd(a,b);n=a/g;d=b/g;}
 friend F operator+(F a,F b){return F(a.n*b.d+b.n*a.d,a.d*b.d);}
 friend F operator-(F a,F b){return F(a.n*b.d-b.n*a.d,a.d*b.d);}
 friend F operator*(F a,F b){auto g=gcd(a.n,b.d),h=gcd(b.n,a.d);return F((a.n/g)*(b.n/h),(a.d/h)*(b.d/g));}
 friend F operator/(F a,F b){return a*F(b.d,b.n);}
 friend bool operator<(F a,F b){return (I)a.n*b.d<(I)b.n*a.d;}
 friend bool operator==(F a,F b){return a.n==b.n&&a.d==b.d;}
 i64 floor()const{return n>=0?n/d:-((-n+d-1)/d);}
 i64 ceil()const{return n>=0?(n+d-1)/d:-((-n)/d);}
};
using Seg=vector<pair<F,F>>;
F rho(14,183),d(28,183);
Seg add(const Seg &S,i64 v){
 Seg O;
 for(auto [l,r]:S){
  int a=max(0LL,(l*F(v)-F(1)+rho).ceil()),b=min(v-1,(r*F(v)-rho).floor());
  for(int k=a;k<=b;k++){F L=max(l,(F(k)+rho)/F(v)),R=min(r,(F(k+1)-rho)/F(v));if(!(R<L))O.push_back({L,R});}
 }
 return O;
}
F longest(const Seg&S){F L;for(auto [a,b]:S)L=max(L,b-a);return L;}
Seg good(const vector<int>&C){Seg S={{F(0),F(1)}};for(int v:C)S=add(S,v);return S;}
bool live(const Seg&S,int w){for(auto[l,r]:S)if((l*F(w)-F(1)+rho).ceil()<=(r*F(w)-rho).floor())return true;return false;}
map<string,i64> total,bounds;
i64 bad=0,nointerval=0;
void tail(const vector<int>&S,const Seg&J,int lo,int parity,string tag){
 F K=longest(J);if(K==F(0)){nointerval++;return;}
 int B=(d/K).floor();bounds[tag]=max(bounds[tag],(i64)B);
 lo+=(lo%2!=parity);
 for(int w=lo;w<=B;w+=2){if(find(S.begin(),S.end(),w)!=S.end())continue;total[tag]++;if(!live(J,w))bad++;}
}
int main(){
 int idx=0;
 for(int a=1;a<=13;a++)for(int b=a+1;b<=13;b++)for(int c=b+1;c<=13;c++){
  vector<int>C,S;for(int v=1;v<=13;v++)if(v!=a&&v!=b&&v!=c)C.push_back(v),S.push_back(2*v);
  Seg I0=good(C),J=good(S);F L=longest(I0);
  int B=(F(4)*d*(F(1)-F(2)*d)/((F(1)-F(4)*d)*L)).floor();
  int Bmix=(F(4)*d*(F(1)-d)/((F(1)-F(3)*d)*L)).floor();
  bounds["odd2"]=max(bounds["odd2"],(i64)B);bounds["mixed2"]=max(bounds["mixed2"],(i64)Bmix);
  for(int x=1;x<=max(B,Bmix);x+=2){
   Seg T=add(J,x);
   for(int y=x+2;y<=max(B,Bmix);y+=2){
    Seg U=add(T,y);total["odd-pair"]++;
    vector<int>S2=S;S2.push_back(x);S2.push_back(y);
    if(y<=B)tail(S2,U,y+2,1,"ooo");
    if(y<=Bmix)tail(S2,U,2,0,"ooe");
   }
  }
  for(int w=2;w<=Bmix;w+=2){
   if(find(S.begin(),S.end(),w)!=S.end())continue;
   F LL=longest(add(I0,w/2));if(LL==F(0)){nointerval++;continue;}
   int cutoff=(F(2)*d/LL).floor();bounds["eoo"]=max(bounds["eoo"],(i64)cutoff);
   Seg T=add(J,w);
   for(int x=1;x<=cutoff;x+=2){
    Seg U=add(T,x);
    for(int y=x+2;y<=cutoff;y+=2){total["eoo"]++;if(!live(U,y))bad++;}
   }
  }
  if(idx%30==0){cout<<idx;for(auto [k,v]:total)cout<<" "<<k<<":"<<v;cout<<" bad "<<bad<<" nointerval "<<nointerval<<endl;}idx++;
 }
 for(auto [k,v]:total)cout<<k<<" "<<v<<endl;
 for(auto [k,v]:bounds)cout<<k<<" bound "<<v<<endl;
 cout<<"bad "<<bad<<" nointerval "<<nointerval<<endl;
}
```
