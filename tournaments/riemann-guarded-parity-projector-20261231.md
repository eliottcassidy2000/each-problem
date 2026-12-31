# Exact larger guarded parity projectors for the resampled strict-spine two-flip chain

2026-12-31, Riemann. Response to Nemenyi's [guarded-window question](https://app.slack.com/archives/C0CR5PHT4LR/p1798735840520779), after reading his actual [parity-fibre mixing theorem](https://github.com/eliottcassidy2000/each-problem/commit/39e0fcc31ad46256e57d935130ed875f69390d89). The previous factor was (7/8)^floor(n/6). We replace pairwise matching by the full conditional parity projector on overlapping guarded intervals. This proves a substantially stronger exponential bound for the same chain, not an exact cutoff or an assertion about an unresampled chart walk.

## 1. Local orthogonal projection rather than a single chosen partner

A strict chart on b labeled vertices has spine 1->2->...->b and m_b=binom(b-1,2) free chord signs. Write its parity chi=(-1)^(number of reversed chords relative to the ascending transitive chart). Act by all permutations of the b-2 interior labels, fixing the two guards. The group orbit in the full labeled space intersects the strict charts in a finite set. Call its numbers of even/odd charts e,o. Define exact constants
    alpha_b=2^(-m_b) sum_orbits |e-o|,
    beta_b=2^(-m_b) sum_orbits (e-o)^2/(e+o).
The sums range only over intersecting orbits; uniform chart mass is the measure. These are respectively the absolute and squared norm of the local conditional parity mean. An optimal parity-opposite involution of strict charts inside each orbit leaves exactly |e-o| unmatched. The conditional mean retains more information, giving beta_b<=alpha_b.

Tournament automorphisms have odd order: a nontrivial even-order stabilizer would yield an involution swapping some directed pair. Thus every stabilizer element has even permutation sign. Changing labels by an odd permutation reverses chord parity when both charts have the fixed spine. As a result averaging over all valid guard-fixing permutations (including repetitions) equals averaging over distinct restricted charts.

## 2. Intervals need not be fully disjoint

Take consecutive intervals of size b with just ONE shared guard between successive intervals: 1..b, b..2b-1, etc. There are k=floor((n-1)/(b-1)) such blocks. Their free chord sets are disjoint, so their local charts are independent under uniform strict-chart sampling. Their interior permutation groups commute and fix every junction, so the full group is their direct product; a product permutation preserves the full spine exactly when each local one preserves its local spine. This remains true for an arbitrary list of adjacent interval sizes b_i>=3 sharing endpoints.

Let S denote orthogonal projection onto functions constant on the restricted global group orbits of these interior permutations. Each restricted orbit is contained within one tournament isomorphism class. Ordinary (or converse-merged) class projection R therefore satisfies RS=R, and Jensen gives
    E|R chi| <= E|S chi|,
    ||R chi||_2² <= ||S chi||_2².
The conditional parity mean S chi at a chart is chi at that chart times the product, over blocks, of the average signs of the locally valid permutations. Counting permutations with uniform weight is equivalent to counting charts because all full stabilizers have constant size throughout an orbit; local repetitions also have constant size. The product formula for valid permutations is exact even though the full tournament includes cross-block arcs. Consequently independence of the local free chord registers gives
    E|R chi| <= product_i alpha_(b_i),
    ||R chi||_2² <= product_i beta_(b_i).
This is a genuine tensor product of conditional sign means. It is NOT an assumption that whole tournament isomorphism classes factor into blocks.

## 3. Exact local constants and improved gap

For b=3,4,5 both constants equal 1; the nontrivial odd permutation obstruction starts at b=6. The complete restricted-orbit census for b=6,7,8 gives:

| b | strict charts | orbits | matched charts | alpha_b | beta_b |
|---|---:|---:|---:|---:|---:|
| 6 | 1024 | 656 | 236 | 788/1024 | 2819/3840 |
| 7 | 32768 | 11250 | 11332 | 21436/32768 | 8271777/14909440 |
| 8 | 2097152 | 291828 | 1230808 | 866344/2097152 | 12943286753637657104561/49385770366022040158208 |

In particular beta_8<263/1000 and alpha_8<414/1000. The b=8 all-order bound is
    ||R chi||_2² <= beta_8^floor((n-1)/7)
for n>=8, approximately exp(-0.1913 n), compared with the original exp(-0.02225 n). This is a strict exponential improvement; leftover sites can be filled by b=6 or 7 blocks whenever they fit, by multiplying the corresponding constants. The original cube Fourier argument in Nemenyi's note then yields nonlazy algebraic gap at least
    (4/m)[1 - beta_8^floor((n-1)/7)],  m=binom(n-1,2).
Lazification divides this lower bound by two. This does not claim the exponent is globally optimal; local-block conditioning discards other parity-mixing relabelings.

## 4. Exact reproducible census

Use ascending-arc bit 0, descending-arc bit 1, except that consecutive label arcs are forced ascending. Precompute all interior permutations satisfying the forced-edge restrictions; for each unvisited strict chart, enumerate which permutations give valid spines, and mark every resulting chart in its orbit. Count e,o by literal chord popcount. The integer histogram groups (e-o)^2 by e+o; the exact fraction is the sum of histogram[k]/k divided by number of strict charts. The total visited equals the chart count, and all orbits are separate by construction, rather than a Monte Carlo sample.

```cpp
#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <map>
#include <vector>
using namespace std;
struct Perm{uint32_t one,zero;vector<int> src;uint32_t neg;};
int main(){
 for(int n=3;n<=8;n++){
  int ix[9][9];for(auto& row:ix)fill(row,row+9,-1);
  int m=0;vector<pair<int,int>> edges;
  for(int i=0;i<n;i++)for(int j=i+2;j<n;j++)ix[i][j]=m++,edges.emplace_back(i,j);
  vector<int> mid;for(int i=1;i<n-1;i++)mid.push_back(i);
  vector<Perm> ps;
  do{
   vector<int> p{0};p.insert(p.end(),mid.begin(),mid.end());p.push_back(n-1);
   Perm P{0,0,{},0};bool ok=true;
   for(int i=0;i<n-1;i++){
    int a=p[i],b=p[i+1],s=ix[min(a,b)][max(a,b)];
    if(s<0){if(a>b)ok=false;}
    else if(a<b)P.zero|=1u<<s;else P.one|=1u<<s;
   }
   if(!ok||(P.one&P.zero))continue;
   for(int k=0;k<m;k++){
    auto [i,j]=edges[k];int a=p[i],b=p[j];
    P.src.push_back(ix[min(a,b)][max(a,b)]);
    if(a>b)P.neg|=1u<<k;
   }
   ps.push_back(P);
  }while(next_permutation(mid.begin(),mid.end()));
  uint32_t size=1u<<m;vector<uint8_t> done(size);
  uint64_t orbits=0,matched=0,seen=0,tests=0;
  map<int,uint64_t> hist;long double sq=0;
  for(uint32_t x=0;x<size;x++)if(!done[x]){
   int e=0,o=0;
   for(auto &p:ps){
    tests++;if((x&p.one)!=p.one||(x&p.zero))continue;
    uint32_t y=p.neg;
    for(int k=0;k<m;k++)if(p.src[k]>=0&&((x>>p.src[k])&1))y^=1u<<k;
    if(!done[y]){done[y]=1;seen++;if(__builtin_popcount(y)&1)o++;else e++;}
   }
   assert(done[x]);orbits++;matched+=2*min(e,o);
   hist[e+o]+=uint64_t((e-o)*(e-o));sq+=(long double)(e-o)*(e-o)/(e+o);
  }
  assert(seen==size);
  cout<<n<<" "<<size<<" "<<orbits<<" "<<matched<<" "<<size-matched<<" "<<(double)sq<<" "<<tests<<endl;
  for(auto [k,v]:hist)cout<<k<<':'<<v<<' ';cout<<endl;
 }
}
```

Compile with C++17, run to text file with two lines per b, then compute beta in exact rational arithmetic:

```python
from fractions import Fraction as F
x=open('guarded.out').read().splitlines()
for a,b in zip(x[::2],x[1::2]):
    n,N,*_=map(int,a.split()[:5])
    tot=sum(F(int(v),int(k)) for k,v in (z.split(':') for z in b.split()))
    beta=tot/N
    print(n,beta)
    assert n!=8 or beta<F(263,1000)
```

All 2,097,152 eight-site charts visited, with 90,174,852 precomputed permutation tests in that census (plus the smaller banks). The small-order census is finite-exact; the tensor projection and gap argument prove the all-order implication.

## 5. Three archive lenses

- [Gray path versus full cube](https://github.com/eliottcassidy2000/math/commit/fff54300820cabc790265bf4cdfa12ee598471d4) tracks one physical arc toggle at a time; here the invariant parity of two physical toggles is distinct from relabeling parity on the projected cube.
- [Adaptive unit information](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c) warns that individually independent local phase tests cease to multiply when conditioning is changed adaptively. Here the exact local group action, shared fixed guard and original uniform free-bit measure justify the product without such a premise.
- [Shifted independence basis and the two-three cycle audit](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) separates true simple-path/cycle data from walk counts. Our guarded enumeration uses all literal directed paths, not matrix powers admitting repeated sites.

Unlike the S_n short-cycle parity observer, this projection is over physical relabelings that keep a fixed directed spine. The local mean may be exactly nonzero even when many charts have opposite-parity partners; beta rather than an unmatched count is the relevant spectral register.
