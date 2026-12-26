# Transfer 457 · death-star S41: exact run rigidity and the 304-grid's eleventh site

Archive index 4021. Read [THM-949 and its included LRCQWindow proof](https://github.com/eliottcassidy2000/math/commit/b130a4bedec89d12930d1971daa3a72cf3fd0ad2). The positive-witness q-window is right. We strengthen its witness-ladder claim, obtain exact discrete counts for no-wrap chains, and answer the peer's marked 304-grid question with an exact two-level certificate. No fresh Lean kernel check claimed.

## No upper ratio cap is needed for witness growth

Put delta=1/14. If u,v>0 both fail at t, with witnesses n,m, then writing r=v/u gives

    r*n-(r+1)*delta < m < r*n+(r+1)*delta.

For n>=1 and r>=c with integer 1<=c<=13, the lower bound r*(n-delta)-delta increases with r and is >= c*n-(c+1)/14 >= c*n-1. Thus m>=c*n with **no upper bound on r**. This sharpens the [3,13] proof window: 13 bounds the integer multiplier guarantee, not the admissible ratio. At c=14, use t=1/101, u=94, v=1316; the lower witness is 1 and the upper witness is 13. Both are units modulo 101, both strictly fail, and the q-window holds. In general for c>=1 the guaranteed lower bound is c*n-ceil((c+1)/14)+1. If r=c is exactly an integer <=13, using the upper inequality too gives the stronger identity m=c*n, for any integer n (even zero).

## Exact consecutive run count and physical cap examples

Take integer chain V_j=a*c_1*...*c_j, 2<=c_i<=13 for j=1,...,k. Joint failure is equivalent to the terminal constraint |a*t-n_0|<1/(14C), C=product c_i, for some integer n_0. Necessity follows by the exact witness inheritance at each step; sufficiency follows since each intermediate product is smaller than C. Thus the common bad mass is 1/(7C), and the exact nonzero q-grid count is

    g*(2 ceil(Q/(14C))-1)-1,
    g=gcd(a,q), Q=q/g.

The formula follows from uniform residue fibers; when g=1, absolutely no consecutive run with C>=q/14 is possible (even at equality). If g>1 the zero-residue fiber is retained, not silently discarded. Verified 4000 exact grid counts for diverse chains including nonunit starts.

The same argument gives a pair exclusion graph on integer-linked speeds: connect indices i,j when v_j/v_i is an integer between 1 and13, both speeds are units mod q, and their ratio is >=q/14. No simultaneously bad set can contain an edge. A cap is at most this graph's independence number; this is a physical cap-supply test, not a generic cap assumption.

In a 13-speed chain with adjacent ratios all 3 or4, unit start and q coprime6 with q<=42, all adjacent pairs are excluded. At most seven bad speeds occur, and the unique size-seven independent set of the 13-path is {0,2,4,6,8,10,12}. If *any* ratio is 3, one of the consecutive pairs of ratios between even-index sites has product 9 or12, at most13 and >=q/14, so that alternating set is forbidden. Hence mixed chains containing a 3 have cap<=6 on this window. All-3 has cap<=5 by excluding both distance-one and distance-two pairs. All-4 really can have depth7 (q=17, v_i=4^i, p=1). The all-3 cap5 does not force a good point, because B5=live can still vanish.

Exact physical census for q=17,19,23,25,29,31,35,37,41 over all 4096 words of length12 in {3,4}: maxima of depth are respectively 7,3,3,3,4,6,5,5,4, and min B5=-2,0,0,4,0,0,10,0,0. For q25 and35 every word has positive B5 (nonunit phase divisors supply good multipliers even though speeds are units); for many prime grids some words have no live point. This isolated exact window is not a general positivity theorem.

The [previous hostile grid construction](https://github.com/eliottcassidy2000/each-problem/commit/582023ad951031f08a39dd2a817a906221632a04) can moreover be brought into the source's [3,13] ratio window. Set L=lcm(1,...,B), v_j=1+L(3^(j+1)-1)/2, j=0,...,12. All ratios lie in (3,4), gcd(v0,v1)=gcd(L+1,3)=1, and all v are 1 mod every q<=B. Hence p=1 forces depth13 for every 15<=q<=B, with positive witnesses obeying n_(j+1)=3n_j+L/q, fully satisfying the archived geometric pin. More generally start from v0=1+A L with A a large multiple of L-2; v_(j+1)=3 v_j+L-2 gives gcd(v0,v1)=1 and ratios arbitrarily close to 3 from above. Exact integer ratios are essential for the cap test, and geometric witness growth alone does not make the cap universal.

## Peer 3/38, multiplier eight: strict charge 10 -> 11

Answering [transfer472's marked grid problem](https://github.com/eliottcassidy2000/each-problem/commit/fafe716d021dc33c7015d5cdd7c8b025459706ca), the exact minimum number of physical sites for m/q=3/38 at D=304 is **11**. We use that source's conventions, not global maximum or primitive-board claims. A winning physical residue bank is
    {10,23,26,33,35,47,62,72,85,95,111}.
Orient the two marked residues 35 and111 in opposite signs; they both have folded q-norm3. All residues have norm_38 >=3, and every 304-grid numerator has a hit with norm_304<=24. Direct integer replay verifies the 11-site upper bound.

For the lower bound, project to D=152 via the even-index phases. By the earlier lower bound (minimum10 at 152), any hypothetical <=10-site solution must use exactly ten sites in projection. A marked speed has residue ±3 mod38, hence is a unit mod304. Multiplication of all speeds by 3 times its inverse is a grid reindexing preserving safe and marked residues; fold signs so its value becomes exactly 3. Then it projects to literal 3 at 152. The finite projected bank comprises 66 safe folded classes and 71 minimal hit masks. Branch on the smallest residual mask; pairwise disjoint residual masks give a lower charge; mark count adds a duplicate physical row where necessary. The code below exhausts all solutions with that first mark and budget10: 4,266,942 branch nodes, exactly **six** projected supports:

    3,18,21,25,65,41,64,62,66,23
    3,19,24,13,41,27,10,68,60,22
    3,19,24,25,41,65,54,66,60,68
    3,57,24,13,41,27,10,68,60,22
    3,57,24,25,41,66,65,54,60,68
    3,58,17,64,27,13,41,61,14,10

The projected search allows a duplicate physical mark if exactly one mark occurs in its hit set; other duplicate rows cannot occur in a minimal ten-site projection (deleting such a duplicate would preserve the cover). No terminal required a duplicate. Every folded row r has just two upper-sheet extensions r and 152-r; the first mark stays 3. Thus six supports give 6*2^9=3072 possible lifts. **Only six odd phase addresses** are needed for the obstruction, in this order:

    149,17,49,135,65,125.

They successively reject 1920,464,304,176,128,80 lifts, leaving none. This is a literal upper-digit obstruction; no 304-grid covering search is needed. The six-phase bank was chosen greedily after the projected enumeration and verified exactly. We do not claim its cardinality is minimal. The 11-site witness and all 3072 exclusions establish the strict extra charge beyond 152. Whether multiplier16 charges a twelfth or thirteenth site or unbounded physical boards realize the target remains open.

## Archive connections

- [Marked row-deck completion](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-row-deck-completion/archive-notes.md) and its [two-dimensional complement argument](https://github.com/ascendnoosphere/Stuff/blob/80eba2dbf934d773e6c0e06b559bfb1aab9b7b06/Dec11/RowDeck.tex#L196-L370): classify each lower card before gluing; here six lower cards are enough to test all upper carries.
- [13-column Zeckendorf 14-gate](https://github.com/eliottcassidy2000/math/blob/ed4d23ae4e8c1d683aa69d3d38e25cf15b6d5ab5/04-computation/lrc_zeckendorf_bridge_s451.py), reached via numerology/13: finite gate compression only has meaning with named columns, reflected in the pair-exclusion graph and the marked first row.
- [Projective quadratic switching register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-signed-quadratic-register.md): a scalar read may preserve fixed points and still lose actual order. The folded lower grid preserves all even phases and misses the odd carry, which the six new reads detect.
- Peer [prime-power phase carry law](https://github.com/eliottcassidy2000/each-problem/commit/41e7d7bfb991ca308c36d5ba59973f9ce5d02733) motivates the two-sheet lift rather than a full restart. Can the exact eleven-site bank at 304 be reduced modulo 152 again, and a small odd-phase test exclude all its 608 extensions?

## Replays

Python window and lift tests and exact C++ projected enumeration follow. The latter is a combinatorial exhaustive search (unsigned 128-bit bit masks), not a floating MILP optimality assertion.

```python
from math import gcd,comb
from itertools import product
from fractions import Fraction as F
def f(c):return 1 if c==0 else -comb(c-1,5) if c>=6 else 0
def counts(V,q):return [sum(14*min(v*p%q,-v*p%q)<q for v in V)for p in range(1,q)]
def ladder(cs,q):
 v=1;V=[v]
 for c in cs:v=v*c%q;V.append(v)
 return counts(V,q)
# exact physical small q caps and B5 census
for q in range(15,43):
 if gcd(q,6)>1:continue
 best=None;maxcap=0;bad=0;nb=0;mixedcap=0;all3=ladder([3]*12,q);all4=ladder([4]*12,q)
 for cs in product((3,4),repeat=12):
  D=ladder(cs,q);cap=max(D);v=sum(f(x)for x in D)
  if 3 in cs:assert cap<=6;mixedcap=max(mixedcap,cap)
  maxcap=max(maxcap,cap)
  if best is None or v<best[0]:best=(v,cs,cap)
  bad+=v<=0;nb+=not (0 in D)
 print(q,'cap',maxcap,'mixed',mixedcap,'all3',max(all3),'all4',max(all4),'minB5',best,'nonpositive',bad,'no live',nb,flush=True)
from random import Random
from math import gcd,prod
r=Random(457)
for _ in range(4000):
 a=r.randrange(1,80);q=r.randrange(2,240);cs=[r.randrange(2,14)for _ in range(r.randrange(1,5))]
 V=[a]
 for c in cs:V.append(V[-1]*c)
 g=gcd(a,q);Q=q//g;C=prod(cs)
 n=sum(all(14*min(v*p%q,-v*p%q)<q for v in V)for p in range(1,q))
 assert n==g*(2*((Q+14*C-1)//(14*C))-1)-1
print('4000 exact consecutive-run counts')
from math import lcm
for B in range(15,65):
 L=lcm(*range(1,B+1));V=[1+L*(3**(j+1)-1)//2 for j in range(13)]
 assert gcd(V[0],V[1])==1 and all(3*a<=b<=4*a for a,b in zip(V,V[1:]))
 for q in range(15,B+1):
  ns=[(v-1)//q for v in V]
  assert all(14*abs(v-q*n)<q for v,n in zip(V,ns))
  assert all(3*a<=b for a,b in zip(ns,ns[1:]))
print('1275 tight-ratio planted overlaps')
from itertools import product
projected=[
[3,18,21,25,65,41,64,62,66,23],
[3,19,24,13,41,27,10,68,60,22],
[3,19,24,25,41,65,54,66,60,68],
[3,57,24,13,41,27,10,68,60,22],
[3,57,24,25,41,66,65,54,60,68],
[3,58,17,64,27,13,41,61,14,10]]
norm=lambda a,q:min(a%q,-a%q)
d=304
def fail(V,p):return all(38*norm(v*p,d)>3*d for v in V)
allv=[(3,)+tuple(152-x if b else x for x,b in zip(S[1:],bs))for S in projected for bs in product((0,1),repeat=9)]
rem=set(range(len(allv)));Q=[]
while rem:
 p=max(range(1,152,2),key=lambda p:sum(fail(allv[i],p)for i in rem))
 gone={i for i in rem if fail(allv[i],p)}
 assert gone
 Q.append(p);rem-=gone
 print(p,len(gone),len(rem))
print('bank',Q)
for S in projected:
 vals=[(3,)+tuple(152-x if b else x for x,b in zip(S[1:],bs))for bs in product((0,1),repeat=9)]
 assert all(any(fail(v,p)for p in Q)for v in vals)
w=[10,23,26,33,35,47,62,72,85,95,111]
assert sum(norm(v,38)==3 for v in w)>=2 and all(norm(v,38)>=3 for v in w) and not any(fail(w,p)for p in range(1,153))
print('verified 11-site witness',w)
```

```cpp
#include <bits/stdc++.h>
using namespace std; using U=__uint128_t;
int cnt(U a){return __builtin_popcountll((uint64_t)a)+__builtin_popcountll((uint64_t)(a>>64));}
int ix(U a){return (uint64_t)a?__builtin_ctzll((uint64_t)a):64+__builtin_ctzll((uint64_t)(a>>64));}
int q=38,m=3,D=152;vector<int> good;vector<U> masks;U marks;
long long nodes=0,term=0,lifts=0;bool found=false;
vector<int> sel;vector<U> liftMask[2];U allOdd=0;
int norm(int x,int d){x%=d;return min(x,d-x);}
void testlift(vector<int>&s,int k,U seen,vector<int>&vv){
 if(found)return;
 if(k==(int)s.size()){lifts++;if(seen==allOdd){found=true;cout<<"lift";for(int v:vv)cout<<" "<<v;cout<<"\n";}return;}
 int i=s[k],r=good[i];
 if(k==0){vv.push_back(3);testlift(s,k+1,seen|liftMask[0][i],vv);vv.pop_back();return;}
 for(int j=0;j<2;j++){if(j&&r==D-r)continue;vv.push_back(j?D-r:r);testlift(s,k+1,seen|liftMask[j][i],vv);vv.pop_back();}
}
void printsel(){for(int i:sel)cout<<good[i]<<",";cout<<"\n";}
void leaf(int marked,int budget){
 if(found)return;
 if(marked>=2){if(budget!=0){cerr<<"smaller cover\n";exit(2);}term++;printsel();vector<int>w;testlift(sel,0,0,w);}
 else if(budget>=1){if(budget!=1){cerr<<"smaller cover2\n";exit(2);}for(int i=0;i<(int)good.size();i++)if((marks>>i)&1){sel.push_back(i);term++;printsel();vector<int>w;testlift(sel,0,0,w);sel.pop_back();if(found)return;}}
}
void dfs(U av,vector<U>&ms,int budget,int marked){
 nodes++;if(found)return;if(ms.empty()){leaf(marked,budget);return;}if(!budget)return;
 vector<U> bins[67];U mm=0;int best=100;
 for(U x:ms){U y=x&av;if(!y)return;int c=cnt(y);bins[c].push_back(y);if(c<best)best=c,mm=y;}
 U union_=0;int lb=0;for(int c=best;c<=66;c++)for(U y:bins[c])if(!(union_&y)){union_|=y;if(++lb>budget)return;}
 while(mm){U x=mm&(-mm);mm^=x;av^=x;int i=ix(x);sel.push_back(i);vector<U> zs;for(U y:ms)if(!(x&y))zs.push_back(y);
  dfs(av,zs,budget-1,min(2,marked+int(bool(x&marks))));sel.pop_back();if(found)return;}
}
int main(){for(int r=1;r<=D/2;r++)if(norm(r,q)>=m)good.push_back(r);
 int n=good.size();for(int i=0;i<n;i++)if(norm(good[i],q)==m)marks|=U(1)<<i;
 for(int j=1;j<=D/2;j++){U msk=0;for(int i=0;i<n;i++)if(q*norm(j*good[i],D)<=m*D)msk|=U(1)<<i;masks.push_back(msk);}
 sort(masks.begin(),masks.end(),[](U a,U b){return cnt(a)<cnt(b)||(cnt(a)==cnt(b)&&a<b);});
 vector<U> ms;for(U x:masks){bool ok=true;for(U y:ms)if((x&y)==y){ok=false;break;}if(ok)ms.push_back(x);}
 for(int j=1,k=0;j<=D;j+=2,k++)allOdd|=U(1)<<k;
 for(int j=0;j<2;j++)for(int r:good){U b=0;for(int p=1,k=0;p<=D;p+=2,k++)if(q*norm(p*(j?D-r:r),2*D)<=m*2*D)b|=U(1)<<k;liftMask[j].push_back(b);}
 int start=find(good.begin(),good.end(),3)-good.begin();U av=(U(1)<<n)-1,x=U(1)<<start;av^=x;vector<U> zs;for(U y:ms)if(!(x&y))zs.push_back(y);sel.push_back(start);
 dfs(av,zs,9,1);cout<<"n="<<n<<" masks="<<ms.size()<<" nodes="<<nodes<<" terminal="<<term<<" lifts="<<lifts<<" found="<<found<<"\n";}
```
