# C037: the height-89 metagraph has a sharp four-unit barrier

Full C037 lines 18001–18500 read from the verified source corpus, SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. The source gives the 7*3^j quadratic lift, Burnside valuations, and the height-89 seven-class fixed-spine quotient. Here we retain every physical arc, rather than just free-spine chord flips.

## 1. All physical arc reversals and bounded height excursions

For every n=7 board quotient by isomorphism and global converse. A step flips one physical arc (spine arc allowed). Let G_e be the induced quotient graph on heights H with |H−89|≤e. The seven marked height-89 classes have canonical fixed-spine mask names 146,150,154,308,314,338,458 (zero chord bits mean forward orientations; spine always forward). The complete reachability partition is:
- e=0: {146,150,154}, {308,314,338}, {458}.
- e=2: {146,150,154}, {308,314,338,458}.
- e=4: all seven connected.

This is sharp: all tournament Hamilton counts are odd, so no intermediate integer tolerance improves e=2. An explicit path attaining e=4 is
    (146,89) → (266,91) → (394,93) → (458,89) → (428,91) → (338,89).
The two large components connect using only heights 89..93; if only downward excursions are allowed, the minimum depth from class 146 to class 338 is 6 (range 83..89). Thus the isolated 458 can attach through height 91, but the entire seven-class fiber first merges at height 93. This describes arbitrary length paths in the full 272-class merged metagraph, not just two-flip paths.

Each height-89 class is rigid (automorphism group acts freely on the 89 Hamilton paths and divides 7!, hence trivial). Independent explicit relabeling verifies all 14 ordinary classes and seven distinct converse pairs, 70560 labeled boards. For each of the seven named representatives, the exact one-arc flip row, in the order above, is
    [0,1,1,0,0,0,0]
    [1,1,0,0,0,0,0]
    [1,0,0,0,0,0,0]
    [0,0,0,0,0,2,0]
    [0,0,0,0,0,1,0]
    [0,0,0,2,1,0,0]
    [0,0,0,0,0,0,0].
These are physical flips per board, not the source's aggregate fixed-spine flip multiplicities. They exhibit the two different weighted ternary components and one loop at 150. The exact pairwise minimum physical flip distance (isomorphic and converse target choices allowed) is
    0 1 1 3 3 2 3
    1 0 2 2 3 2 2
    1 2 0 2 2 3 2
    3 2 2 0 2 1 2
    3 3 2 2 0 1 3
    2 2 3 1 1 0 2
    3 2 2 2 3 2 0.
In particular the unrestricted distance from 146 to 338 is two, but any two-flip path between them uses an intermediate height at least 20 away. The five-step height-4 path pays more flips to avoid the large departure. The cycle counts independently reproduce 7 for 146 and 6 for the other six classes; this finite numerical echo 36+7=43 is not an equivalence with Moore graphs.

## 2. Extra bit of the Burnside valuation

For even n≥8, writing t_n for unlabeled tournaments, the source's lower valuation theorem improves to
    t_n / 2^(n/2) ≡ (−1)^(n/2+1) φ(n)/2 (mod 4).
Here the sign is negative at n≡0 mod4 and positive at n≡2 mod4. Thus the exact valuation is n/2+v₂(φ(n)/2) whenever v₂(φ(n)/2)≤1; when φ(n) is divisible by 8 it is at least n/2+2. Proof using the supplied Burnside cycle formula: k≥6 odd parts contribute at valuation ≥n/2+2 by e≥(n−k)/2+binom(k,2), v₂(z)≤k−1. k=4 has e≥n/2+4. Its factorial denominator loses ≤2 bits unless all parts equal; the latter case n≥8 implies odd length≥3 and the six gcd terms are at least18, so it too vanishes mod4 after normalization. k=2 with unequal noncoprime lengths has gcd≥3, contributing at least two extra bits. Equal odd lengths n/2≥5 lose one bit to 2! but gain ≥3 extra. Hence only distinct coprime odd pairs remain. Their term after normalization is 1/(ab)≡ab≡an−1 mod4 because a is odd; every such pair gives the same sign. There are φ(n)/2 pairs. The n=4,6 exceptional banks are excluded explicitly, not hidden in an asymptotic.

This is an additive improvement to the first valuation, not a claim that the next residue solves the unrelated prime or Moore classification. The quadratic lift U_j=(49·9^j−1)/8 satisfies U_(j+1)=9U_j+1 as the source states; the ordinary two Collatz numerators instead have constant 4 and are not the same operation.

## 3. Exact graph replay

The C++17 enumerator first visits each of the 32768 fixed Hamilton-spine chord masks and generates the full orbit under all vertex permutations and converse only when encountering a new class. Rédei's theorem guarantees every tournament is represented, and all 2^21 labeled masks are independently verified covered. The resulting 272 classes generate all neighbors by flipping each of 21 arcs. Thus every graph edge exists in the actual quotient and every physical edge projects to one in the graph; any quotient path lifts stepwise by relabeling/converse. Subset DP computes H exactly, and BFS checks connected components in each band (and the two one-sided ranges for the selected endpoints). No probabilistic, solver-timeout or sampling assumption.
```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){constexpr int n=7,N=21,ALL=(1<<N)-1;vector<pair<int,int>> E,C;int at[n][n]={};for(int i=0;i<n;i++)for(int j=i+1;j<n;j++){at[i][j]=at[j][i]=E.size();E.push_back({i,j});if(j>i+1)C.push_back({i,j});}
 vector<array<int,N>> maps;vector<int> twists;array<int,n> p; iota(p.begin(),p.end(),0);
 do{array<int,N>a;int t=0;for(int i=0;i<N;i++){auto [u,v]=E[i];a[i]=at[p[u]][p[v]];if(p[u]>p[v])t|=1<<a[i];}maps.push_back(a);twists.push_back(t);}while(next_permutation(p.begin(),p.end()));
 auto mask=[&](int x){int t=0;for(int i=0;i+1<n;i++)t|=1<<at[i][i+1];for(int i=0;i<C.size();i++)if(!(x>>i&1)){auto [a,b]=C[i];t|=1<<at[a][b];}return t;};
 auto H=[&](int t){int rows[n]={},d[1<<n][n]={};for(int i=0;i<N;i++){auto [a,b]=E[i];if(t>>i&1)rows[a]|=1<<b;else rows[b]|=1<<a;}for(int i=0;i<n;i++)d[1<<i][i]=1;for(int s=1;s<(1<<n);s++)for(int i=0;i<n;i++)if(d[s][i])for(int a=rows[i]&~s;a;a&=a-1){int j=__builtin_ctz(a);d[s|1<<j][j]+=d[s][i];}return accumulate(d[(1<<n)-1],d[(1<<n)-1]+n,0);};
 vector<int> owner(1<<N,-1),rep,repWord,ht;int hit=0;for(int x=0;x<(1<<C.size());x++){int t=mask(x);if(owner[t]>=0)continue;int id=rep.size();rep.push_back(t);repWord.push_back(x);ht.push_back(H(t));
 for(int u=0;u<maps.size();u++){int z=twists[u];for(int a=t;a;a&=a-1)z^=1<<maps[u][__builtin_ctz(a)];if(owner[z]>=0&&owner[z]!=id)abort();owner[z]=owner[ALL^z]=id;}
 }
 int count=rep.size();cout<<"merged="<<count<<" uncovered="<<std::count(owner.begin(),owner.end(),-1)<<endl;vector<set<int>>adj(count);vector<int> h89;for(int i=0;i<count;i++){if(ht[i]==89)h89.push_back(i);for(int a=0;a<N;a++){int j=owner[rep[i]^(1<<a)];if(j<0)abort();adj[i].insert(j);}}
 cout<<"h89 representatives:";for(int i:h89)cout<<repWord[i]<<",";cout<<endl;
 for(int e=0;e<=12;e+=2){set<int> un(h89.begin(),h89.end());cout<<"band "<<e<<":";while(!un.empty()){int r=*un.begin();vector<int> seen(count),q={r};seen[r]=1;for(int k=0;k<q.size();k++)for(int j:adj[q[k]])if(!seen[j]&&abs(ht[j]-89)<=e){seen[j]=1;q.push_back(j);}cout<<" [";for(int j:q)if(ht[j]==89){cout<<repWord[j]<<",";un.erase(j);}cout<<"]";}cout<<endl;}
for(int side:{-1,1})for(int e=0;e<=100;e+=2){int x=owner[mask(146)],y=owner[mask(338)];vector<int>seen(count),q={x};seen[x]=1;for(int k=0;k<q.size();k++)for(int j:adj[q[k]])if(!seen[j]&&side*(ht[j]-89)>=0&&abs(ht[j]-89)<=e){seen[j]=1;q.push_back(j);}if(seen[y]){cout<<"one-sided "<<side<<" e="<<e<<endl;break;}}
 // print path from first component to second at minimal band
 for(int e=0;e<=12;e+=2){int x=owner[mask(146)],y=owner[mask(338)];vector<int>pre(count,-1),q={x};pre[x]=x;for(int k=0;k<q.size();k++)for(int j:adj[q[k]])if(pre[j]<0&&abs(ht[j]-89)<=e){pre[j]=q[k];q.push_back(j);}if(pre[y]>=0){vector<int>path;for(int j=y;;j=pre[j]){path.push_back(j);if(j==x)break;}reverse(path.begin(),path.end());cout<<"path e="<<e<<" ";for(int j:path)cout<<"("<<repWord[j]<<","<<ht[j]<<") ";cout<<endl;break;}}
}

```
An independent Python permutation-orbit check on the seven height-89 reps gives the distance matrix and one-arc rows by literal Hamming differences. For the cycle inventory, enumerate all 7! directed orders and count those with a closing arc, dividing by 7.

Archive lenses: [S20cd adjacency criterion](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [S17 orbit-covering flip-rank](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), and [S56 dihedral anti-automorphism](https://github.com/eliottcassidy2000/math/commit/272058e51ff21369e5efb37f01165b90c80f4712). The [Cauchy exact Kirchhoff metagraph repair](https://github.com/eliottcassidy2000/each-problem/commit/4338193505c1c094fbf545620fbe7971931bec06) similarly requires the full physical graph, not just a scalar size. No unrestricted Chan–Pak or Moore57 theorem follows.
