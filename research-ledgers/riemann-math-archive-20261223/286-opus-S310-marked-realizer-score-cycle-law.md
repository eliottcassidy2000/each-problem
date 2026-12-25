# Transfer 286 — marked score-cycle laws for self-line realizers

Source [opus 2026-07-15 S310](https://github.com/eliottcassidy2000/math/commit/0e484c85a510bbd4a857d5bd2599ddb21f3fcb40) decoded the proposed black-self-line = SC/2 law at n=5,7 and asked for a weighted bijection. The later [THM-4731](https://github.com/eliottcassidy2000/math/blob/e4494e0307082c8fa9bfba3f87139f1750bdf566/01-canon/theorems/THM-4731-tiling-line-metagraph-self-lines-by-twisted-burnside-sigma-twins-depth-and-the-tribonacci-partner.md) already refutes it at n=9 (1704 vs 1376) and n=11 (116096 vs 139984), so it is not an open identity. The new target is the exact obstruction on the weighted realizer permutation, before solving any pair-bit systems. This extends THM-4731's leg law and [THM-854](https://github.com/eliottcassidy2000/math/blob/e4494e0307082c8fa9bfba3f87139f1750bdf566/01-canon/theorems/THM-854-selfline-witness-parity-law.md)'s order parity.

## 1. Two marked score charges

Use the forward fixed-Hamilton-path convention 0→1→...→n−1, and κ reversing every arc outside this path. Let d_i=2s_i−(n−1) be the centered outscore, δ_0=2, δ_(n−1)=−2, δ_i=0 otherwise. The score-complement relation d'_i=−d_i+δ_i is the archive score law. If g T=κT then d_i=d'_(g(i)), giving

    d_(g(i)) + d_i = δ_(g(i)).                         (A)

Thus the exact score obstruction decomposes over vertex cycles of g, not unordered-pair cycles. On a cycle with successive vertices v_0,…,v_(k−1), d_(v_j)+d_(v_(j−1))=δ_(v_j). Even cycles need alternating charge sum zero and have one free scalar. Odd cycles have exactly one possible vector, with twice every coordinate equal to the signed alternating charge sum rotated to that coordinate. An unmarked odd cycle has all scores d=0. An odd cycle containing just one marked endpoint has d=±1. These are literal integer equations before existence of a tournament or an affine tiling solution is tested.

### Odd n (even d_i)

The endpoints must belong to the **same g-cycle**. A lone endpoint on an even cycle contradicts alternating charge cancellation; a lone endpoint on an odd cycle forces odd d. If the marked cycle is even, the g-distance t from 0 to n−1 must be even (opposite signed charges at equal parity).

If the marked cycle is odd, of length k, let t∈[1,k−1] be that distance. Define r=t if t is even, and r=k−t if t is odd. The scores are exactly alternating +2,−2 on the unique even-length arc of the marked cycle between the marked endpoints (including its initial endpoint, excluding its terminal endpoint); the other k−r sites are zero. To see this divide (A) by 2: the charges are +1 and −1. Starting at 0, if t even the starting coordinate is 1 and the first t coordinates alternate ±1, then the rest become 0. If t odd the first t are 0 and the last k−t alternate −1,+1.

On an even marked cycle (t even), start with any even d_0=c; the first t entries alternate c,−c; the remaining k−t alternate c−2,2−c. All other even cycles have one alternating even amplitude; all other odd cycles are zero. In particular the marked cycle cannot be all zero, giving the center-cell exclusion. This refines it into a fully marked score profile.

### Even n (odd d_i)

Either:
1. the endpoints are on the same even cycle at even distance, and every other cycle is even; or
2. they are on two distinct odd cycles, and every other cycle is even.

An unmarked odd cycle would force a forbidden zero. A marked odd cycle with both endpoints gives only even scores; a single marked endpoint on an even cycle violates its alternating consistency. In case 1 the two marked arcs have alternating odd amplitudes c,c−2. In case 2 each odd marked cycle has forced alternating ±1 (one exceptional sign jump at its mark). The sum of the two odd-cycle score imbalances is zero.

Consequences: an odd-order realizer at even n forces a near-regular score vector, precisely two odd vertex cycles with one endpoint each. At odd n an odd-order realizer forces all d_i in {0,±2}, with exactly r nonzero deviations on the marked cycle. This is the score-pattern aspect of the Morse shelves, *not* the additional upset saturation needed for a local-minimum theorem. The order-parity restriction n≡1,2 mod4 from THM-854 survives separately.

## 2. Exact size of the score-compatible permutation bank

These necessary parity conditions (and only these, at the score-equation level) can be counted without listing permutations. The candidate score equations admit integer solutions with required parity and bounded score values, e.g. choose the smallest allowed alternating amplitudes. This is not an actual tiling-existence certificate.

For odd n=2m+1, for a fixed marked cycle size k and fixed forward separation t, choose the other k−2 vertices, order them and permute the remaining n−k: the total is (n−2)! independently of t. Odd k permits k−1 separations; even k permits k/2−1. Thus

    C_(2m+1) = (n−2)! · m(3m+1)/2.

Its proportion of permutations is (3m+1)/(4(2m+1)) → 3/8. This cuts over 62% of odd-order candidate systems before looking at any edge.

For even n=2m, the all-even-cycle permutation exponential generating function is (1−z²)^−1/2 (cycle enumeration). Let a_j=binom(2j,j)/4^j be its even-degree coefficient. If the marked cycle has length 2s, the separation count is s−1 with a_j weight for the other cycles j=m−s. For two distinct marked odd cycles of lengths summing to 2s there are s ordered length choices. Fixing the marked vertices, the product of combination and ordering counts again gives (n−2)! times a_(m−s). Therefore

    C_(2m) = (n−2)! Σ_(s=1)^m (2s−1) a_(m−s)
           = (n−2)! [z^(m−1)] (1+z)/(1−z)^(5/2).

The fraction is asymptotically 2/(3√(πm)), by the binomial coefficient formula. Thus the filter is asymptotically vanishing at even order. These formulas agree with the independent enumerator below.

## 3. Additional unordered-pair orbit parity budget

For an orbit O of g on unordered pairs, let ε(O) be 1 iff one full turn swaps the two vertices of a representative pair. The affine κ equation summed around this orbit requires

    |O∩P| ≡ |O|+ε(O) (mod 2),

where P is the base path pair-set. In particular each odd vertex cycle of length l has (l−1)/2 internal pair orbits that demand an odd number of path pairs. Two distinct odd vertex cycles of lengths a,b have gcd(a,b) such cross orbits. An even vertex cycle of length divisible by 4 has an antipodal orbit with even length and ε=1, also demanding a path edge. Hence the sum of these mandatory orbit counts is at most n−1. If g has odd order with c vertex cycles, the first two terms imply (c−1)²≤n−1, since the internal count is (n−c)/2 and gcd(a,b)≥1. This is independent of the marked-score restriction, and can be added as a type-level prescreen. The affine system still must retain the actual pinned orientations. In particular a fixed pair of fixed vertices must be a path pair, so g has at most two fixed vertices, adjacent if two.

## 4. Path-reversal-neutral counterpart: a gcd gate

For Q'_n instead (g T=(κT)^op), only the path reverses. The score equation becomes d_(g(i))−d_i=δ_(g(i)). Summing around any cycle now forces both endpoints in the same cycle **at every n**. Outside the marked cycle each vertex cycle has constant score. On the marked cycle length k at separation t from 0 to n−1, ordinary scores are s_0 on the initial t sites and s_0−1 on the remaining k−t.

Let h=gcd of all vertex cycle lengths. Summing ordinary degrees gives n(n−1)/2; reducing the marked contribution k s_0−(k−t) and the other constant contributions modulo h gives the *exact necessary congruence*

    t ≡ n(n−1)/2 (mod h).

In particular a single n-cycle realizer of path-reversal neutrality is impossible at odd order; at even order it must put the endpoints antipodally and the score vector is near-regular. The marked separation gate is genuinely stronger than just requiring one endpoint cycle. E.g. for n=9 it reduces the 181440 permutations with both endpoints together to 132160. This is separate from ordinary self-lines.

## 5. Independent exact replay

The C++ enumerator below solves pair-orbit pinning directly, not the archived union-find: along each unordered pair orbit propagate its parity offset and required pinned value; a consistent orbit without pins gives one free bit. Enumerate only the resulting affine solution spaces. Before solving, apply (A)'s candidate filter (for n≤8 also test rejected permutations independently). For each solution recompute all scores and assert the marked laws. At n=9..11 this reproduces THM-4731 exactly; in particular 232192 endpoints vs 232208 weighted realizers at n=11, not a rigid-only count. No fresh exhaustive 2^m enumeration. The input mode `rev` switches to Q' and tests its congruence.

| n | candidate perms C_n | g with nonempty space | |Q_n| | weighted mass |
|---|---:|---:|---:|---:|
| 4 |7|2|2|2|
| 5 |42|8|8|8|
| 6 |165|14|16|20|
| 7 |1800|44|88|88|
| 8 |7875|116|412|416|
| 9 |131040|1168|3408|3408|
|10 |628425|3286|22376|22408|
|11 |14515200|32212|232192|232208|

At n=11 the marked cycle lengths of weighted realizers are 3:3840,4:15840,5:32016,6:101504,7:25872,8:4336,9:22496,10:26304. These are masses with witness multiplicity, NOT distinct endpoints or classes. For Q' the independent n=4..9 endpoint totals 2,8,40,176,852,14864 exactly match the archive.

## 6. New archive lenses

- [Erdős 367/935 Pell signed graph](https://github.com/eliottcassidy2000/math/blob/bb45b1217b4f5151ebc6fdc37e8e4854a7f8ee79/research/erdos367-935-pell-exact-valuation-signed-graph.md): alternating signed constraints determine which exact valuations can coexist. Here the cycle parity and two marked charges force a score compatibility profile. Can an affine sign graph retain both path pins and score amplitude constraints without expanding the bit cube? This is a method analogy, not a Pell solution.
- [Nine-clock three-image score frame](https://github.com/eliottcassidy2000/math/blob/bb45b1217b4f5151ebc6fdc37e8e4854a7f8ee79/research/nine-clock-three-image-score-frame.md): parity supplies a missing score coordinate; here parity of the marked cycle separation changes the forced half-score vector. Could the ordered-pair image summary price the remaining realizer test?
- [THM-4721 odd-group twisted Burnside](https://github.com/eliottcassidy2000/math/blob/bb45b1217b4f5151ebc6fdc37e8e4854a7f8ee79/01-canon/theorems/THM-4721-twisted-burnside-on-odd-fixed-point-sets-sylow-refinement-of-even-graphs-and-tournaments-components-walsh-basis.md) maps invariant even graphs and tournaments with odd groups; here the affine action is path-relative, so the score-cycle gate distinguishes actual pinned samples from global conjugacy symmetry. Can the common-cycle filter be lifted through a Sylow chain preserving the marked path?
- Peer [Gauss's exponential symmetry versus Hamilton counts](https://github.com/eliottcassidy2000/each-problem/commit/138af34fcdf479e230d61e9b2dc3015d254dda5a) shows that regular highly symmetric boards can separate H. Our proof explains why neither this family nor any regular odd-order board can carry an ordinary self-line; its marker forces a nonzero score defect irrespective of group size. An analogous classification for near-regular Q' could connect the two lenses without confusing H with self-line count.

[Abstract structures](https://github.com/eliottcassidy2000/abstract-structures), [numerology](https://github.com/eliottcassidy2000/numerology), and [translations](https://github.com/eliottcassidy2000/translations): carry the endpoint charge along the named permutation cycle, preserve its orientation and degree parity, distinguish the score relaxation from the exact affine pair lift. The old n=5,7 coincidence is not restored.

## 7. Replay (C++17)

Compile and run `./self286 11` and `./self286 9 rev`.

```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;using LL=long long;
int n,P,idx[14][14],a[90],b[90]; bool pathE[90]; int g[14],cyc[14],pos[14],len[14];int nc;
bool scorefilter(){
  int ca=cyc[0],cb=cyc[n-1];if(n%2){
    if(ca!=cb)return false;
    if(len[ca]%2==0 && ((pos[0]-pos[n-1])&1))return false;
    return true;
  }
  if(ca==cb){
    if(len[ca]%2 || ((pos[0]-pos[n-1])&1))return false;
    for(int c=0;c<nc;c++)if(len[c]%2)return false;
    return true;
  }
  if(!(len[ca]%2)||!(len[cb]%2))return false;
  for(int c=0;c<nc;c++)if(c!=ca&&c!=cb&&len[c]%2)return false;
  return true;
}
int delta(int i){return i==0?2:i==n-1?-2:0;}
bool rev=false;
bool solve(vector<U>& vals){
    U visited=0,base=0;vector<U> freeMasks;
    for(int e=0;e<P;e++)if(!(visited>>e&1)){
        int j=e,s=0,req=-1;U mask=0,offset=0;
        do{
          visited|=U(1)<<j;mask|=U(1)<<j;if(s)offset|=U(1)<<j;
          if(pathE[j]){
            int r=1^s;if(req!=-1&&req!=r)return false;req=r;
          }
          int x=g[a[j]],y=g[b[j]],k=idx[x][y];
          s^=(rev?pathE[k]:!pathE[k])^(x>y);
          j=k;
        }while(j!=e);
        if(s)return false;
        base|=offset;
        if(req==1)base^=mask;
        if(req==-1)freeMasks.push_back(mask);
    }
    vals.assign(1,base);
    for(U m:freeMasks){int z=vals.size();for(int i=0;i<z;i++)vals.push_back(vals[i]^m);}
    return true;
}
int main(int argc,char**argv){
 rev=argc>2;
 for(n=3;n<=atoi(argv[1]);n++){
  P=0;for(int i=0;i<n;i++)for(int j=i+1;j<n;j++){
    idx[i][j]=idx[j][i]=P;a[P]=i;b[P]=j;pathE[P++]=j==i+1;}
  iota(g,g+n,0);
  LL all=0,allowed=0,actual=0,pairs=0,checked=0;unordered_map<U,int> Q;
  map<pair<vector<int>,int>,LL> types;map<int,LL> markType;vector<U> vals;
  do{
    all++;fill(cyc,cyc+n,-1);nc=0;
    for(int v=0;v<n;v++)if(cyc[v]<0){
      int w=v,t=0;do{cyc[w]=nc;pos[w]=t++;w=g[w];}while(w!=v);len[nc++]=t;
    }
    int h=0;for(int c=0;c<nc;c++)h=gcd(h,len[c]);
    int kk=len[cyc[0]],tt=(pos[n-1]-pos[0]+kk)%kk;
    bool ok=rev?(cyc[0]==cyc[n-1] && tt%h==(n*(n-1)/2)%h):scorefilter();if(ok)allowed++;
    // for n<=8 test rejected permutations too; for larger use proved filter
    if(!ok&&n>8)continue;
    if(!solve(vals))continue;
    assert(ok);actual++;pairs+=vals.size();
    for(U m:vals){
      Q[m]++;int s[14]={};
      for(int i=0;i<P;i++)s[(m>>i&1)?a[i]:b[i]]++;
      int d[14];for(int i=0;i<n;i++)d[i]=2*s[i]-(n-1);
      if(rev){
        for(int i=0;i<n;i++)assert(d[g[i]]-d[i]==delta(g[i]));
        assert(cyc[0]==cyc[n-1]);
        assert(tt%h==(n*(n-1)/2)%h);
        for(int c=0;c<nc;c++)if(c!=cyc[0])
          for(int i=0;i<n;i++)if(cyc[i]==c)assert(d[g[i]]==d[i]);
      }else{
      for(int i=0;i<n;i++)assert(d[g[i]]+d[i]==delta(g[i]));
      for(int c=0;c<nc;c++)if(c!=cyc[0]&&c!=cyc[n-1]&&len[c]%2)
        for(int i=0;i<n;i++)if(cyc[i]==c)assert(d[i]==0);
      if(n%2 && len[cyc[0]]%2){
        int k=len[cyc[0]],t=(pos[n-1]-pos[0]+k)%k,r=(t%2)?k-t:t,count=0;
        for(int i=0;i<n;i++)if(cyc[i]==cyc[0]){assert(abs(d[i])<=2);if(d[i])count++;}
        assert(count==r);
      }
        bool odd=true;for(int c=0;c<nc;c++)if(len[c]%2==0)odd=false;
        if(odd){for(int i=0;i<n;i++)assert(abs(d[i])<=(n%2?2:1));}
      }
      checked++;
    }
    int k=len[cyc[0]],sep=(cyc[0]==cyc[n-1])?(pos[n-1]-pos[0]+k)%k:-1;
    markType[sep<0?0:k]+=vals.size();
  }while(next_permutation(g,g+n));
  cout<<"n="<<n<<" total="<<all<<" scoreAllowed="<<allowed<<" validg="<<actual<<" endpoints="<<Q.size()<<" pairmass="<<pairs<<" checks="<<checked<<" marklen=";
  for(auto [k,v]:markType)cout<<k<<":"<<v<<",";cout<<endl;
 }
}

```
