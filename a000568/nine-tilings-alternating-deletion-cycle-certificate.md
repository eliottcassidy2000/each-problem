# Nine path tilings: five strong cores, two different factorizations

With t(T)=H(T)/|Aut T| as in the [two-clock proof](https://github.com/eliottcassidy2000/each-problem/commit/2b18e2a9be8763196db57c1560ead109a59ba79f), the **strong** t=9 classes have orders 5,5,6,6,7. In the canonical encoding below their respective codes are 0,1,18,83,7491. The order-six pair are converses. The other three are self-converse; the last is Paley 7 (out-steps 1,2,4, also independently enumerable).

For arbitrary tournaments write C(z)=1/(1−z−z³). The ordinary class series at nine is

    (2z⁵+2z⁶+z⁷) C(z)² + z¹⁰ C(z)³.

The converse-merged mass-nine series is

    (2z⁵+z⁷) C(z²) + z¹⁰ C(z²)² (1+z+z³).

The two terms mean one mass-nine core, or two mass-three pentagons. Use multiplicativity along strong components and the mass-one and mass-three classifications from the preceding proof. For the merged count take only palindromes under converse, since a pair of distinct classes has even combined mass. In the two-pentagon case the middle string is a palindrome of singletons and directed triangles.

## All larger orders

Suppose n≥10. By the linear bound already proved, n≤27. Use the two rotation clocks there: d≤9 divides n, m=n/d is odd. If not vertex transitive, every deletion remains strong as m≥3 and d≥2. For each orbit i of size m b_i, choose the deletion rotation order s_i as in the linked proof. It is odd, divides n−1 and every other b_j, and the s_i are pairwise coprime. Also

    18 ≥ (n−1) Σ 1/s_i,     Σ b_i=d.

If every s_i≥3 then d≥3+5=8. This forces n=24 or 27; at 24 and 27 the odd factors greater than one of n−1 are respectively at least 23 and 13, impossible. Thus some s_i=1 and n≤18. For 10,12,14,15,18 the largest possible d is respectively 2,4,2,5,6; no odd divisor >1 of n−1 is below d. Thus all s_i=1 and 18≥2(n−1). At n=10 equality is not yet excluded: there must be two orbits of size five. The first rotation index is 2, so along the original Hamilton cycle every closing path word alternates the two vertex orbits. To handle this boundary use the explicit two-step-periodic test below. Orders 11,13,17 are prime forcing d=1, and 16 has no eligible divisor.

If vertex transitive, n is odd and T regular. At 17,19,…,27 use k=3 disjoint triangles in the previous proof; the integer inequalities are included below. At 11,13,15 let c=n(n²−1)/24 count triangles, r=3c/n their incidence at one vertex, and u_e their incidence on edge e. The number of unordered disjoint pairs is

    P = binom(c,2) − n binom(r,2) + Σ_e binom(u_e,2).

Indeed pairs meeting in an edge were subtracted twice. Since Σ u_e=3c, round the average incidence up and down as evenly as possible to minimize the last sum. This gives P≥495,1716,4690 respectively. Now H≥1+2c+4P, exceeding 9 times the previous group bounds of 165,729 at 11 and 13. At 15, every such pair leaves nine vertices with a directed triangle: a transitive nine would have an outdegree at least eight while the ambient degree is seven. Each triple of disjoint triangles is counted three times by choosing a pair, adding at least 8P/3 to the lower bound, enough against 9·2187. This uses only the triangle terms of the [packing formula](https://github.com/eliottcassidy2000/each-problem/commit/2812f69266e693d14e1e3f27c1be549c088bdd7f).

## Finite search

Force a Hamilton cycle on the first N vertices. Through size eight vary all other arcs freely. At nine, any cycle with shift index 1 or 3 is covered by the shift-three test. If some cycle has index 9 then all nine path words close. Choose an eight-cycle; it exists by growing from a triangle one site at a time. A mixed vertex inserts directly. Otherwise, by strong connectivity, there is a pair outside, the first dominated by the cycle and the second dominating it, with an arc from the first to the second. Replace one cycle site by that pair. This proves the required growth.

On an eight-cycle with remaining vertex v, two consecutive sites beating v would give a nonclosing path (start at the second, follow the cycle, end at v). Two consecutive sites losing to v are excluded by reversal. Hence the contacts alternate, and one phase suffices up to rotation. Finally at order ten use the mandatory shift by two, fixing the full cycle.

The following C++17 check uses cases 3–8 directly, 9 for shift three, 10 for the alternating nine, and 11 for shift two at ten. The word reads the arcs from each earlier j to each new i, in order of increasing i and then j<i−1; as a fixed-width binary integer take its minimum over all Hamilton orderings. Equal words reconstruct equal ordered tournaments. The search stops at ten different words. At order ten the 36-bit word requires a 64-bit type.

```cpp
#include <cstdio>
#include <algorithm>
#include <set>
using namespace std;
unsigned long long words[11]; unsigned a[10],ord[10]; int n,nw;
void edge(int i,int j){a[i]|=1u<<j;}
void visit(unsigned r,int i,int l,unsigned long long w){
 ord[l]=i;
 for(int j=0;j+1<l;j++)w=w*2+((a[ord[j]]>>i)&1);
 if(!r){
  if(find(words,words+nw,w)==words+nw) words[nw++]=w;
  return;
 }
 for(unsigned b=r&a[i];b&&nw<10;b&=b-1)visit(r^(b&-b),__builtin_ctz(b),l+1,w);
}
int main(){
 for(int z:{3,4,5,6,7,8,9,10,11}){
  n=z==11?10:min(9,z); int N=z==10?8:n; int d=z==11?2:(z==9?3:N);
  set<unsigned long long>S; int hit=0,tot=0;
  for(unsigned mask=0;;mask++){
   fill(a,a+n,0);
   for(int i=0;i<N;i++)edge(i,(i+1)%N);
   if(z==10)for(int i=0;i<8;i++){if(i%2)edge(i,8);else edge(8,i);}
   int cnt=0;
   for(int i=0;i<N;i++)for(int j=0;j<i;j++){
    if((a[i]>>j&1)||(a[j]>>i&1))continue;
    bool b=mask>>cnt++&1;
    for(int k=0;k<N;k+=d)edge(((b?i:j)+k)%N,((b?j:i)+k)%N);
   }
   if(mask==(1u<<cnt))break;
   tot++;nw=0;
   for(int i=0;i<n&&nw<10;i++)visit(((1u<<n)-1)^(1u<<i),i,0,0);
   if(nw==9){hit++;S.insert(*min_element(words,words+nw));}
  }
  printf("case %d: %d masks, %d hits, %zu classes:",z,tot,hit,S.size());
  for(auto w:S)printf(" %llu",w);puts("");
 }
}

```

```python
from itertools import permutations
for n,nums in [(5,[0,1]),(6,[18,83]),(7,[7491])]:
 for b in nums:
  t={(i,i+1) for i in range(n-1)}
  for i in reversed(range(n)):
   for j in reversed(range(i-1)):
    t.add((j,i) if b%2 else (i,j));b//=2
  def canon(u):
   ans=[]
   for w in permutations(range(n)):
    if not all((i,j) in u for i,j in zip(w,w[1:])): continue
    b=0
    for i in range(n):
     for j in range(i-1):
      b=2*b+((w[j],w[i]) in u)
    ans.append(b)
   return min(ans),len(ans),len(set(ans))
  print(n,canon(t),canon({(v,u) for u,v in t}))
from math import factorial,prod
for n in range(17,28,2):
 k=3
 a=prod(2*(n-3*i)*((n-3*i)**2-1-27*i*i) for i in range(k))
 assert a>9*24**k*factorial(k)*3**((n-1)//2)

```
