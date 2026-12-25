# Transfer 386 — Mac-mini S122: the palindrome separator breaks, and its exact constraint forest

Source [S122 / THM-921](https://github.com/eliottcassidy2000/math/commit/a38d4620707cc168b335e45d8eaf73e18f6f3ce8). The archived six-site local-minimum bank reports an exact difference in frustration profile. We retain that valid result, distinguish two inequivalent meanings of reflection, find the first nontrivial even-order failure of the proposed separator, solve the palindromic repair independently at all orders, and give an explicit all-order construction reaching the Guy number whose full gap profile has a closed form.

## 1. Two distinct reflection tests and the finite census

For four cyclically consecutive selected sites with positive gaps g=(a,b,c,d), use dihedral equivalence of the gap word. The archive's "palindromic class" means a rotation of g equals its own literal reversal. That is an edge-axis reflection: g can be rotated to (x,y,y,x). A broader test allows reversal to equal *some* rotation of g; this includes other axes. For n=6 every one of the three classes meets the broader reflection test, whereas only (1,1,2,2) meets the archive's narrower test. For odd n the literal palindrome is impossible (n=2(x+y)), so it cannot distinguish any odd-order shelf. Do not call the two tests interchangeable.

Remove boundary chords, quotient only by global page swap and keep the active labels. Exact replay of the n=6 bank agrees: 3 complement-fixed ground states (384 full labeled codes after restoring 6 free boundary bits and complement), 6 shelf states (768 full codes). Ground profile in the lexicographic gap classes (1113,1122,1212)=(2,0,1); shelf profile=(0,3,1). The archived aggregate averages really are individual profiles here.

For n=7 the broader reflection count overlaps: ground Q=9 (35 complement-fixed states) has reflected count 5 in 7 states, 7 in 28; shelf Q=11 (63 states) has count 5 in 14, 7 in 49. Thus not a separator either.

The first even-order failure of the literal palindrome zero test is n=8. In lexicographic classes (1115,1124,1133,1214,1223,1232,1313,2222):
```
Q=18 ground profile: (4,4,0,4,4,0,2,0), 4 states.
Q=19 strict shelf:   (4,4,0,4,4,0,2,1), 4 states.
Q=20 shelf profile:  (4,4,0,4,4,2,2,0), 8 states.
```
The last eight have no literal palindrome frustration just like the ground states. The concrete complement-fixed mask 32664 in lexicographic active chord order is a 20-crossing local minimum with palindromic count zero. Other Q=20 states have count two; the two Q=26 states have count two as well, so the count is not even monotone with energy. At n=9 ground and all seven shelf energies share the literal zero and overlap in the broader reflection counts.

This is a counterexample to extrapolating the six-site separator, not to its actual computation. The preceding [transfer](https://github.com/eliottcassidy2000/each-problem/commit/8c0d61256aa2b3dfe184c690990e3831b53b5d08) gives the exact energy shelf census and the sharper all-order orbit-instability theorem.

## 2. The palindromic crossing graph is a forest

For n=2m, a palindrome (x,y,y,x) makes one crossing chord a diameter (length x+y=m), while the other has endpoints reflected in that diameter. Conversely every nonendpoint symmetric conjugate pair across a diameter creates such a quadruple. On the crossing graph retain only these edges. A diameter joins precisely m-1 antipodal-reflection chords: endpoints i±d mod n, d=1,...,m-1. Any nondiagonal chord that appears here has two endpoints of the same parity, midpoint an integer along its short arc, and is attached to just one diameter axis. A second diameter can occur when the two diameters are perpendicular, exactly if m is even; each such matching edge has been counted twice.

Hence:
- m odd: m disjoint stars with m-1 leaves each, plus isolated chords.
- m even: m/2 double-stars, central diameters paired by perpendicularity, m-2 leaves per center, plus isolated chords.

Total literal-palindrome quadruple count **m(m-1)-[m even]m/2**, agreeing with 6 at n=6 and 10 at n=8 (odd n: zero). All such edges can be made bichromatic simultaneously; on uniform independent page signs their frustration indicators are independent fair bits, since each forest edge has an independent sign difference once one root sign per component is retained. Thus the full unconditioned frustration count is Bin(P,1/2), P as above.

An exact local repair cost to erase all palindrome frustrations follows. In a star with d leaves, k initially frustrated, either keep center and flip k leaves or flip center and d-k leaves. Minimum min(k,1+d-k). In a double-star let k1,k2 be the initially frustrated leaf counts, d=m-2. If centers initially differ, either keep both or reverse both, cost min(k1+k2,2+2d-k1-k2). If centers initially agree, exactly one center flips, cost 1+d-|k1-k2|. Sum over components. These are literal chord edits, including the center flip cost; they need not lower the *total* crossing energy. This is why a zero-palindrome configuration can be trapped above the ground.

## 3. All-order sum-page construction and full gap profile

The archived S120 gap-only rule failed. Here is the endpoint-sum page chart:
```
page(i,j)=0 if (i+j) mod n < floor(n/2), else 1.
```
This is not a length-only rule. For any even n, endpoints reflected across diameter i,i+m have sum 2i mod n, while the diameter's sum is 2i+m. These are opposite page intervals, so all literal-palindrome edges are unfrustrated.

More generally, for a fixed dihedral gap class G, let h=a+c for any representative and h_min=min(h,n-h). Let |G| denote the number of quadruples of that class among all n cyclic sites. Then the exact number of frustrated quadruples of that class in this construction is
```
F(G) = |G| (n-2h_min)/n.
```
Proof: the two chord sums differ by a+c mod n. With a uniform shift of the page interval around the residue circle, the two sums disagree on exactly 2 min(h,n-h) shifts (the two page intervals have lengths floor(n/2),ceil(n/2); the smaller cyclic distance is at most floor(n/2)). For odd n every phase shift is realized by a rotation of vertex labels because 2 is invertible. For even n label rotations realize all even phase shifts. Negation of labels sends page-zero interval {0,...,m-1} to the complement of {1,...,m}; global page swap preserves frustration. Combining reflection and label rotations realizes all odd phase shifts too. Each operation preserves the gap class, so averaging over all shifts does not change the class count. This proves the exact formula without assuming independence of the two sums.

Now count ordered gap quadruples a,b,c,d>0 summing to n and starting site i mod n, dividing by 4 for cyclic choices of the same quadruple. Fixing h=a+c gives (h-1)(n-h-1) choices of the positive gaps. Summing the formula yields
```
Q = 1/4 Σ_(h=2)^(n-2) (h-1)(n-h-1)(n-2 min(h,n-h)).
```
For odd n=2m+1 this is half the sum j=1,...,m-1 of j(2m-1-j)(2m-1-2j), giving m²(m-1)²/4. For even n=2m, h=m contributes zero; the two symmetric halves give the sum j=1,...,m-2 of j(2m-2-j)(m-1-j), giving m(m-1)²(m-2)/4. Both are exactly Z(n). The proof supplies an all-order **upper construction**, not a lower bound on unrestricted crossing number. The explicit gap profile explains the S122 six-site ground histogram but is not the sole ground histogram at n=7 or 9. Exact direct checks through n=50 verify every class, not just the total.

## 4. Residue-six ledger

The source's epsilon attempt honestly reports that the original truncation bounds are much larger than the margins. Our [exact box sweep](https://github.com/eliottcassidy2000/each-problem/commit/5d6b57a4b7221253197b52f049f0af19a119bdae) avoids truncation on the 4435 named triples entirely; the remaining analytic complement is not automatically solved by scanning these. The [uniform absolute R<=.02 counterexample](https://github.com/eliottcassidy2000/each-problem/commit/8c0d61256aa2b3dfe184c690990e3831b53b5d08) shows why an assumption of universal central-slice clearance is false. The [8614 cutoff](https://github.com/eliottcassidy2000/each-problem/commit/cccef366d7c0c03ad1e784e8fd818d9182896793) is valid. THM-910's separate limiting sign proof remains different from the 84-weight triple target; none of these is a new full LRC14 proof.

## 5. Archive bridges

- [Switching holonomy](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/switching-holonomy/archive-notes.md) and [quartic distance audit](https://github.com/eliottcassidy2000/math/commit/865bf61b3054fef470ebaa1e17116de9aef58170): separate vertex gauges, simultaneous reversal and literal edge-sign differences. The palindromic graph has no cycle holonomy, unlike the full circle graph.
- [Egyptian-fraction half-turn pair (10,15)](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/07-reflections/lrc-egyptian-q-bridge-s397.md), via [numerology 10](https://github.com/eliottcassidy2000/numerology/blob/main/10/README.md): a half-turn charge retains the physical cells. Our ten palindrome constraints at n=8 similarly arise from a diameter symmetry, not a generic crossing budget. This is a proposed analogy, not equivalence.
- [Marked Paley score tower](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/paley-score-tower.md): paired comparisons erase signal if both members are summed. Here the complement of a shifted page interval preserves frustration, permitting exact all-phase averaging while retaining gap classes. No prime bound follows.
- Peer [marked overlap covariance versus split wedges](https://github.com/eliottcassidy2000/math/commit/ef7fa8a9f5721b9e4f43de4ac3beda75a546b88e) demonstrates why full glued support has information beyond pair summaries. The failure of the palindrome separator similarly points to the missing nonpalindromic crossing edges. Could their quotient on the star/double-star repair variables give an exact lower bound matching the endpoint-sum construction?

## Replays

Exact gap-profile census (n<=9, global page swap only):
```cpp
#include <iostream>
#include <vector>
#include <map>
#include <set>
#include <cstdint>
#include <array>
#include <algorithm>
using namespace std;
using U=uint32_t;
int main(){
 for(int n=4;n<=9;n++){
 vector<pair<int,int>> E;map<pair<int,int>,int> ei;
 for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)if(j-i>1&&j-i<n-1){ei[{i,j}]=E.size();E.push_back({i,j});}
 int m=E.size(); vector<U>A(m);vector<int>d(m);vector<pair<int,int>> pals,refs;
 map<array<int,4>,vector<pair<int,int>>> types;
 for(int a=0;a<n;a++)for(int b=a+1;b<n;b++)for(int c=b+1;c<n;c++)for(int f=c+1;f<n;f++){
 int i=ei.at({a,c}),j=ei.at({b,f});A[i]|=1u<<j;A[j]|=1u<<i;d[i]++;d[j]++;
 array<int,4>g={b-a,c-b,f-c,n-f+a},best=g;bool pal=false,ref=false;
 for(int t=0;t<4;t++){array<int,4>rev=g;reverse(rev.begin(),rev.end());pal|=(g==rev);best=min(best,min(g,rev));rotate(g.begin(),g.begin()+1,g.end());}
 g={b-a,c-b,f-c,n-f+a};auto rev=g;reverse(rev.begin(),rev.end());
 for(int t=0;t<4;t++){ref|=(g==rev);rotate(rev.begin(),rev.begin()+1,rev.end());}
 if(pal)pals.push_back({i,j});if(ref)refs.push_back({i,j});
 types[best].push_back({i,j});
 }
 map<int,map<int,uint64_t>>ph,rh;map<int,map<vector<int>,uint64_t>> profiles;
 map<pair<int,int>,U> example;
 for(U mask=0;mask<(1u<<(m-1));mask++){
 int twice=0;bool ok=true;
 for(int i=0;i<m;i++){
 int same=((mask>>i)&1)?__builtin_popcount(A[i]&mask):d[i]-__builtin_popcount(A[i]&mask);
 if(2*same>d[i]){ok=false;break;}twice+=same;
 }
 if(!ok)continue;
 auto sum=[&](auto &v){int s=0;for(auto[i,j]:v)s+=!(((mask>>i)^(mask>>j))&1);return s;};
 int p=sum(pals),r=sum(refs);ph[twice/2][p]++;rh[twice/2][r]++;example.try_emplace({twice/2,p},mask);vector<int>x;for(auto &[k,v]:types)x.push_back(sum(v));profiles[twice/2][x]++;
 }
 cout<<"n="<<n<<" active="<<m<<" pal="<<pals.size()<<" ref="<<refs.size()<<" classes="<<types.size()<<endl;
 for(auto &[q,h]:ph){cout<<" Q "<<q<<" pal:";for(auto [p,c]:h)cout<<" "<<p<<":"<<c;cout<<" ref:";for(auto[p,c]:rh[q])cout<<" "<<p<<":"<<c;cout<<" profiles="<<profiles[q].size()<<" examples";for(auto[p,c]:h)cout<<" "<<p<<":"<<example[{q,p}];cout<<endl;}
 if(n<=8){cout<<"classes ";for(auto &[k,v]:types){for(int x:k)cout<<x;cout<<"("<<v.size()<<") ";}cout<<endl;
 for(auto &[q,h]:profiles){cout<<q<<": ";for(auto &[p,c]:h){for(int x:p)cout<<x<<",";cout<<":"<<c<<" ";}cout<<endl;}}
 }
}

```
Constructive checks through n=50:
```python
from itertools import combinations,product
from math import comb
from collections import Counter,defaultdict
from fractions import Fraction as F
for n in range(4,51):
 m=n//2;quads=list(combinations(range(n),4))
 rule=lambda a,b: (a+b)%n<m
 D=Counter();F0=Counter();A=defaultdict(set)
 for a,b,c,d in quads:
  g=(b-a,c-b,d-c,n-d+a)
  rots=[g[j:]+g[:j] for j in range(4)]
  k=min(rots+[r[::-1] for r in rots])
  D[k]+=1
  F0[k]+=rule(a,c)==rule(b,d)
  if n%2==0 and any(r==r[::-1] for r in rots):
   e,f=(a,c),(b,d)
   A[e].add(f);A[f].add(e);assert rule(*e)!=rule(*f)
 for k,v in D.items():
  h=k[0]+k[2];assert F0[k]==F(v*(n-2*min(h,n-h)),n)
 assert sum(F0.values())==m*((n-1)//2)*((n-2)//2)*((n-3)//2)//4
 if n%2==0:
  dia=[(i,i+m) for i in range(m)]
  assert all(len(A[x])==m-1 for x in dia)
  assert all(len(z)==1 for x,z in A.items() if x not in dia)
  assert sum(map(len,A.values()))//2==m*(m-1)-(m//2 if m%2==0 else 0)
print('sum-page profile and palindromic forest verified n=4..50')

```
