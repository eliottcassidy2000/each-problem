# SCC-coarsening under simultaneous cross edits, and the first bad-join gap

Transfer of [S599p-r, HYP-2179](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-979-from-opus-2026-06-03-opus-s599p-r-tournament-h-imp.md). That archive cautiously sampled the values 7,21,63. The [known exclusions of 7,21](https://github.com/eliottcassidy2000/each-problem/commit/42edd378a967817c564861a3b5851d7af9bfedaa) and [explicit witness at 63](https://github.com/eliottcassidy2000/each-problem/commit/44c5db54556cd0a9bae35d3642b70ef8860842a8) supersede the sampled conjecture. Here we give a new exact simultaneous-edit extension of the [single-seam strictness](https://github.com/eliottcassidy2000/each-problem/commit/11c24bffd73624e0031cb6e27008e00c581a2476), and classify the vanishing of the [bad-join register](https://github.com/eliottcassidy2000/each-problem/commit/67ed1e2149c04173dfb95cdd5ed377c5d20af57c).

## 1. All simultaneous cross-SCC edits, not merely one seam

Let T' be obtained by reversing ANY subset of arcs between distinct original strongly connected components (SCCs) of T, and no arc within an original component. The exact inequality H(T')≥H(T) holds, with equality if and only if the original SCC partition survives as a partition into SCCs (their order may change). The statement does not require matching, independent edits, or a bound on their number.

Proof: the [odd-cycle packing identity](https://github.com/eliottcassidy2000/each-problem/commit/e88011e2ca59ffa89010b74c39004c1a4773e0b8) says H(T)=sum over disjoint directed odd-cycle packs of 2^(number of cycles). Every old directed cycle is internal to one original SCC, hence every old pack survives. Every new directed cycle crosses the old SCC partition. Let N be the bank of directed odd cycles in T' crossing that partition. Then there is the sharper exact formula

H(T') - H(T) = sum over nonempty vertex-disjoint subpacks J⊆N of 2^|J| H(T - union V(J)).

Indeed partition each new pack by its complete collection of crossing cycles. The remaining cycles are precisely a pack of old T on the complementary sites. The old arcs have not changed within SCCs, and deleting sites cannot create a new crossing cycle in T. All terms are positive. In particular each new crossing triangle contributes at least 2H(T minus its three vertices), even if all other new cycles intersect it.

If there is NO crossing triangle, each pair of original SCCs has uniform cross orientation. To see this, suppose a vertex b of B sees A in both directions. Strong connectivity of A implies an edge from a vertex dominated by b to a vertex dominating b, giving a directed triangle. Thus each b sees A uniformly. If two b in B see A in opposite directions, strong connectivity of B gives a directed triangle with any a in A by the same argument. Singleton components are covered vacuously. The quotient tournament now has no directed triangle, hence is transitive, so the old components are still exactly the SCCs of T'. Conversely, if the SCC partition survives, no crossing cycle is possible. This proves the equality characterization.

The coarsening criterion is therefore controlled by the actual new triangle bank even when several return seams are used simultaneously. Note that applying edits one after another need not remain cross-SCC relative to the *current* board; the above proof is simultaneous, using the *original* partition. Internal edits can invalidate the inequality.

## 2. Exactly which cores have no bad joins?

For any tournament C on n vertices let B_1(C) count permutations of its vertex set with exactly one adjacent transition directed backwards. The ordered two-cover statistic G(C)=sum_{U⊆C} H(U)H(C\\U) satisfies G=(n+1)H+B_1. This includes empty paths. Every permutation with no backward adjacency contributes n+1 cuts, a permutation with exactly one contributes one cut, and all others contribute none.

**Classification.** B_1=0 exactly for the empty board, singleton, and directed triangle. For a strong C of order n≥4, B_1(C)≥n−1.

For a nonstrong board of at least two vertices, join a Hamilton path in a suffix of the SCC order to a Hamilton path in the nonempty prefix, in that order. There is exactly one bad seam. For a directed triangle, directly the three cyclic permutations are good and the three reversed permutations have two bad seams. For strong n≥4 there is a strong (n−1)-card. Elementary proof: start a directed triangle and extend a directed cycle of length l<n by inserting any outside vertex with mixed orientation to it. If none is mixed, split the outside into A dominating that cycle and B dominated by it. Strong connectivity requires both nonempty and an edge b→a. Follow l−1 consecutive cycle vertices, then b,a, and close, producing length l+1. Thus a cycle of length n−1 exists. Call its omitted vertex a and consider the n−1 rotations of the card cycle. Prepend a to each rotation or append a to it. The first construction is bad exactly when the card's first vertex dominates a, and the second when a dominates the card's last vertex. Across the rotations there are exactly n−1 such bad joins. All these permutations are distinct (n≥4), and each has exactly one bad adjacency. Hence the bound. More generally each strong (n−1)-card yields n−1 such marked witnesses. These witnesses are actually disjoint across omitted vertices: among bad-prefix examples the omitted vertex is first, among bad-suffix examples it is last, and the two families cannot meet since their sole bad adjacency is at a different index (n≥4). Thus B_1≥(n−1)g for g the number of strong cards. Separately the bad-prefix and bad-suffix populations are at least the sums of the respective in- and outdegrees of those g omitted vertices. Independent contemporaneous proofs of the base classification by the team include [this strong-card argument](https://github.com/eliottcassidy2000/each-problem/commit/22ef23e7b61ecc621458e48c39a9e58ac826da66) and [this graded seam proof](https://github.com/eliottcassidy2000/each-problem/commit/d315d7094c329c18c848de23f988daf51c7cbe0e). The disjoint-card aggregation and simultaneous cross-SCC formula are separate extensions.

Consequently the intermediate-component factor G(C)=(n+1)H(C) of the old lower bound is exact only for singleton or triangle among nonempty strong C. Every larger intermediate component has a strictly positive additive surplus; this classification does not require the numerical H value.

## 3. Independent bounded replay of the archive

A Hamilton path on an induced card can always have a new vertex inserted somewhere (look for the first incoming-to-outgoing transition with respect to that vertex, including endpoints). Thus H is nondecreasing under vertex addition. The nested strong cards from the cycle argument justify growing the single oriented triangle via mixed new columns and discarding H>63. This covers all isomorphism types at every tested order, albeit with repeated labels. Counts are:
```
3 1: 3=1
4 6: 5=6
5 84: 9=30 11=24 13=18 15=12
6 2520: 15=84 17=96 19=132 23=312 25=156 27=48 29=300 31=120 33=348 37=456 41=144 43=240 45=84
7 17124: 25=168 27=504 29=180 31=264 33=936 35=312 37=648 39=756 41=768 43=468 45=1044 47=1152 49=2076 51=2004 53=1044 55=1056 57=816 59=2676 61=252
witness 63
```
In particular there is no 63 at order <=7, and our distinct literal strong witness at order 8 has outgoing masks [194,252,249,241,33,1,176,48]. SCC factorization means the only possible factorization of 63 uses a factor 7 or 21 unless 63 itself occurs as one component. Combining the prior all-order 7,21 exclusions, minimum order 8 follows even for nonstrong boards. Ordered sums with cyclic triangles realize every 7·3^k for k≥2. This is an independent finite minimum check, not a new claim of admissibility or a proof of all Chan–Pak.

Replay for the strong-card enumeration:
```cpp
#include<bits/stdc++.h>
using namespace std;
int hp(vector<int> const&a){
 int n=a.size(),N=1<<n; int d[256][8]={};
 for(int i=0;i<n;i++)d[1<<i][i]=1;
 for(int s=1;s<N;s++)for(int i=0;i<n;i++)if(d[s][i]){
 int b=a[i]&~s;while(b){int j=__builtin_ctz(b);b&=b-1;d[s|(1<<j)][j]+=d[s][i];}}
 return accumulate(d[N-1],d[N-1]+n,0);}
int main(){vector<vector<int>> bank={{2,4,1}};for(int n=3;n<=7;n++){map<int,int>hist;for(auto &a:bank)hist[hp(a)]++;cout<<n<<" "<<bank.size()<<":";for(auto[h,c]:hist)cout<<" "<<h<<"="<<c;cout<<endl;if(n==7)break;vector<vector<int>>next;for(auto&a:bank)for(int m=1;m<(1<<n)-1;m++){auto b=a;for(int i=0;i<n;i++)if(!(m>>i&1))b[i]|=1<<n;b.push_back(m);if(hp(b)<=63)next.push_back(b);}bank.swap(next);}cout<<"witness "<<hp({194,252,249,241,33,1,176,48})<<endl;}
```
A separate 6000 seeded exact checks at n=3..8 confirmed the simultaneous-edit inequality/equality criterion (1626 strict coarsenings); direct subset DP:
```cpp
#include<bits/stdc++.h>
using namespace std;
int hp(vector<int> const&a){
 int n=a.size(),N=1<<n; int d[256][8]={};
 for(int i=0;i<n;i++)d[1<<i][i]=1;
 for(int s=1;s<N;s++)for(int i=0;i<n;i++)if(d[s][i]){
 int b=a[i]&~s;while(b){int j=__builtin_ctz(b);b&=b-1;d[s|(1<<j)][j]+=d[s][i];}}
 return accumulate(d[N-1],d[N-1]+n,0);}
int main(){mt19937 rng(2000);int count=0,strict=0; for(int n=3;n<=8;n++)for(int k=0;k<1000;k++){vector<int>a(n);for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)if(rng()&1)a[i]|=1<<j;else a[j]|=1<<i; auto reach=[&](vector<int> x){for(int i=0;i<n;i++)x[i]|=1<<i;for(int v=0;v<n;v++)for(int i=0;i<n;i++)if(x[i]>>v&1)x[i]|=x[v];return x;};auto r=reach(a);auto b=a;for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)if(!((r[i]>>j&1)&&(r[j]>>i&1))&&(rng()&1)){b[i]^=1<<j;b[j]^=1<<i;}auto s=reach(b);bool merge=false;for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)if((s[i]>>j&1)&&(s[j]>>i&1)&&!((r[i]>>j&1)&&(r[j]>>i&1)))merge=true;int h=hp(a),g=hp(b);assert(g>=h&&((g>h)==merge));count++;strict+=merge;}cout<<count<<" "<<strict<<endl;}
```

Historical comparison pass:
* [Fourier-completion interval floor](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L18329-L18338): explicit denominator floor supplies a quantitative margin instead of mere nonvanishing; analogous to B_1's explicit n−1 margin.
* [LCM obstruction to uniform witness denominator](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L29818-L29827): bounded sample gaps need not be stable, so the 63 minimum relies on complete nested-card enumeration, not extrapolation.
* [King vertex H-increment and cuts](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61210-L61222): deletion matters by actual odd-cycle incidence; our simultaneous cross edits preserve every old pack and add a positive bank.
The atlas move is [local-update/global-read](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/local-update-global-read): the exact crossing-cycle collection retains much more than the scalar change in H. Ordinary Collatz and unrestricted Chan–Pak remain open.
