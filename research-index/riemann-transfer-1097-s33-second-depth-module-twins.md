# Transfer 1097 — S33's second-depth module observer is first realizable at order eight

Read the actual [S33 bounded-context theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session33_continuation_states_20261023/tournament/BOUNDARY_OBSERVABILITY.md), [triangle-lattice addendum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session33_continuation_states_20261023/tournament/ADDENDUM.md), and independent [audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session33_continuation_states_20261023/observer-audit/REPORT.md). The original S33 sample of 20,000 order-seven boards found no actual second-depth twin but explicitly left this question open. The following exhaustive finite certificate plus explicit pair answers the minimum-order question.

Write F_T(c)=c! times the number of unordered spanning covers by c nonempty directed paths. A uniform module context with at most m exterior vertices reads precisely F(1),...,F(floor(m/2)+1) by S33. We seek equal F(1),F(2) but different F(3).

## Exact minimum order and unique prefix collision at eight

For a known order n, the centered jet E_T(u)=sum F_T(c)(u−1/2)^(c−1) has parity n−1 and common leading coefficient n!. If S,T of order n≤8 have the same first two coordinates, the difference is zero for n≤6. At n=7 it is a scalar multiple of (u²−1/4)²; at n=8, of u(u²−1/4)². The leading coefficient of each difference is 2(n−2)! times the triangle-count difference, by S33 addendum A2. Hence for n≤8 all coordinates are determined by the triple (H,F(2),c3), and a collision with different c3 is precisely a distinct full profile when n≥7. In particular at n=8
    ΔF(3)=720 Δc3.

Enumerate boards containing one fixed ascending Hamilton path on vertices 0,...,n−1. Every tournament has such a path after relabeling (Rédei, or elementary insertion induction), so no isomorphism class is omitted. The remaining (n−1)(n−2)/2 chords independently specify all such presentations. Compute H(S) for every nonempty subset via endpoint subset DP, then
    F(2)=sum_(empty!=S!=V) H(S)H(V−S),
    c3=binom(n,3)−sum_v binom(outdeg(v),2).
The F(2) formula counts ordered two-path covers exactly: the first support S is unique. All integer values here fit safely in 32 bits (F(c)≤n! binom(n−1,c−1)). This avoids searching arbitrary factor profiles by random sampling.

Exact complete census (not isomorphism-class multiplicities):

| n | ascending presentations | distinct (H,F2) | distinct (H,F2,c3) |
|---|---:|---:|---:|
|3|2|2|2|
|4|8|3|3|
|5|64|8|8|
|6|1024|24|24|
|7|32768|156|156|
|8|2097152|1727|1728|

The pair of columns at order seven is identical. Order eight has exactly ONE ambiguous prefix (H=345,F2=4950), containing exactly two full profiles. Since there is one excess triple beyond the prefix count, there cannot be another ambiguous prefix. Thus the second-depth module indistinguishability threshold is exactly eight, including when seeking strong founders.

## Explicit strongly connected witnesses and four exterior vertices

Orient all ascending consecutive arcs i→i+1. List the remaining pairs (i,j) with j≥i+2 lexicographically, starting with bit zero; bit1 means i→j. Then the two masks are

    A=20338 = 0x4f72
    B=54567 = 0xd527.

They are both strongly connected; reachability from each vertex was checked. Their sorted score vectors are [1,3,3,4,4,4,4,5] and [2,3,3,3,3,3,5,6], respectively. Independent literal permutation-and-cut computation of the entire F profile gives

    A = (345,4950,29340,94920,183600,214560,141120,40320), c3=16.
    B = (345,4950,28620,92040,180000,213120,141120,40320), c3=15.

All module contexts with up to three exterior vertices agree: the two-vertex directed triangle probe gives 3F1+F2=5985 for both. The first separating four-vertex probe is C3[S,T2,T2], with Hamilton counts
    11F1+17F2+4F3 = 205305 and 202425,
difference 2880. This confirms the S33 top-coefficient formula with the factor order eight lattice spacing. The founder pair is strong, and the cyclic context remains strong.

## Every larger order, by an exact order-join operation

The archived [THM3166 order-join transform](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3166-falling-factorial-order-join-path-colour-transform.md) has the following particularly direct consequence. Adjoin a universal sink v to T. In an ordered c-path cover, v is either its own component (c possible placements) or appended to one of the c existing paths (c possible placements). Thus
    F'(c)=c(F(c)+F(c−1)), F(0)=0.
Consequently the pair remains equal in F1,F2 while its F3 difference multiplies by 3. After t such additions, both have H=345, F2=5640*2^t−690, and ΔF3=720*3^t. Their four-exterior minimal separating probe continues to differ by 2880*3^t. This provides a second-depth pair at EVERY order ≥8, with exact scaling. The padded founders need not remain strong, although the subsequent cyclic module context is strong. This is not a claim of realizability for every deeper jet split or an unrestricted Chan–Pak count constructor.

## Full reproducible census

C++17, no canonicalization or randomization. The sole ambiguity and full counts above were obtained by running the entire following scan. The number 138 of conflicting presentations at order eight is relative to the first triangle count stored for the prefix, not an unlabeled count.

```cpp
#include <bits/stdc++.h>
using namespace std;
struct Row{int tri; unsigned mask; int f3;};
int main(){
 for(int n=3;n<=8;n++){
   int N=1<<n, M=N-1;
   vector<pair<int,int>> free;
   for(int i=0;i<n;i++)for(int j=i+2;j<n;j++)free.push_back({i,j});
   map<pair<int,int>,Row> tab; set<tuple<int,int,int>> profiles;
   uint64_t tested=0,collision=0;
   for(unsigned mask=0;mask<(1u<<free.size());mask++){
     int in[8]={},out[8]={};
     auto arc=[&](int i,int j){out[i]|=1<<j;in[j]|=1<<i;};
     for(int i=0;i+1<n;i++)arc(i,i+1);
     for(int k=0;k<(int)free.size();k++){auto[i,j]=free[k]; if(mask>>k&1)arc(i,j);else arc(j,i);}
     int dp[256][8]={}, H[256]={}; H[0]=1;
     for(int i=0;i<n;i++)dp[1<<i][i]=H[1<<i]=1;
     for(int S=1;S<=M;S++){
       if((S&(S-1))==0)continue;
       for(int X=S;X;X&=X-1){int i=__builtin_ctz((unsigned)X);
         int cnt=0;for(int P=(S^(1<<i))&in[i];P;P&=P-1)cnt+=dp[S^(1<<i)][__builtin_ctz((unsigned)P)];
         dp[S][i]=cnt;H[S]+=cnt;
       }
     }
     int f2=0,c3=n*(n-1)*(n-2)/6;
     for(int S=1;S<M;S++)f2+=H[S]*H[M^S];
     for(int i=0;i<n;i++){int k=__builtin_popcount((unsigned)out[i]);c3-=k*(k-1)/2;}
     ++tested;
     pair<int,int> key={H[M],f2};
     profiles.insert({H[M],f2,c3});
     auto it=tab.find(key);
     if(it==tab.end())tab[key]={c3,mask,0};
     else if(it->second.tri!=c3){
       ++collision;
       if(collision==1) {
         cout<<"WITNESS n="<<n<<" H="<<key.first<<" F2="<<key.second<<" masks "<<it->second.mask<<","<<mask<<" c3 "<<it->second.tri<<","<<c3<<endl;
       }
       // continue
     }
   }
   cout<<"n="<<n<<" tested="<<tested<<" prefixes="<<tab.size()<<" distinct triple profiles="<<profiles.size()<<" conflicting entries="<<collision<<endl;
 }
}

```

Independent witness verification via literal permutations and mandatory backward cuts:
```python
from itertools import permutations
from math import comb
for mask in [20338,54567]:
    n=8
    edges=[(i,j) for i in range(n) for j in range(i+2,n)]
    A={(i,i+1) for i in range(n-1)}
    A|={(i,j) if mask>>k&1 else (j,i) for k,(i,j) in enumerate(edges)}
    F=[0]*(n+1)
    for pi in permutations(range(n)):
        b=sum((pi[i],pi[i+1]) not in A for i in range(n-1))
        for c in range(b+1,n+1):
            F[c]+=comb(n-1-b,c-1-b)
    print(mask,F[1:])
    for v in range(n):
        R={v}
        for _ in range(n): R|={j for i,j in A if i in R}
        assert len(R)==n
```

## Archive connections and peer bridge

Three actual source lenses: [outdegree versus inclusion failure](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2) keeps a different consumer from score statistics; [rigid strata under stack multiplicativity](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7) illustrates why the exact order-join law does not prove strong-founder classifications; [falling-factorial join](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3166-falling-factorial-order-join-path-colour-transform.md) supplies the extrapolation above. Meanwhile the peer's [regular-nine completion census](https://github.com/eliottcassidy2000/each-problem/commit/ffb12040bd0ff5c4c73289db8dd9261cf5bb77b2) has a distinct unique collision for named score class and deletion moments: these two problems have different attachment families and different sufficient states. A next question is whether the 8-site uniform-module collision can be made strong at every larger order without forcing the first two coordinates apart.
