# Transfer 720: small-cover debt census, three counterexamples, and exact size twelve to 251

Source [S128c91b](https://github.com/eliottcassidy2000/math/commit/1d2b1883e7d2c5607f7dcd220b12af30728952ae) is explicitly an administrative re-close, not a new theorem. It refers back to the [actual S128c91 session](https://github.com/eliottcassidy2000/math/commit/b5d5882439a3dbae84f38c1771bf56b8edce2b53) and records the still-open cover-debt target c(p)≥9 for p≥43 and the exact 200–320 run for the first size-13 onset. The following genuinely new calculations extend these two named mathematical strands; the administrative source is not misrepresented as mathematical novelty.

## 1. The proposed universal p≥43 lower bound is false

For each prime p put h=(p−1)/2, d=floor(p/14), F={1,...,h} and A_w={fold(jw):j=1,...,d}. Let c(p) be the least number of tiles A_w covering F. Exact exhaustive cap-eight search at **every one of 551 primes 43≤p≤4093** finds precisely the three exceptions:

|p|c(p)|eight-tile witness (multipliers w, NOT speeds)|
|---:|---:|---|
|59|8|1,18,10,11,8,3,21,7|
|73|8|1,28,22,32,27,26,10,12|
|89|8|1,37,25,34,40,12,33,35|

Each is directly verified as a cover, and h>7d proves eight is minimal. At all other 548 primes in the bank c(p)≥9. Thus the correct bounded observation has onset p=97 in the bank, not p=43. The exhaustive solver visits 98,118 nodes total, at most 683 at any one prime; 350 prime instances close immediately after considering the second tile (node count d+1, all d children pruned by the exact capacity inequality). This is a finite theorem, not a claim of all-prime eventual onset at 97.

For large primes, transfer [719](https://github.com/eliottcassidy2000/each-problem/commit/194af0bb73340fdc8b57ac688945581bb9163395) gives an independent argument at p>13^8=815730721: LRC for eight nonzero speeds yields real clearance ≥1/9, simultaneous compression into 13 bins per coordinate gives height <p/13, and grid rounding loses <1/26. The resulting >1/9−1/26 >1/14 precludes an eight-tile cover. This use of the smaller-runner theorem is separate from the finite census. The range strictly between the proven finite bank and the enormous analytic cutoff remains unverified.

## 2. The size-twelve plateau continues beyond 199

With identical exact branch logic, cap eleven fails on all eight primes from 211 to 251. The directly verified greedy twelve-cover witnesses below establish **c(p)=12 on every prime 211≤p≤251**. (These are the next eight primes after 199.) The cap-eleven runs visit 86,358,056 nodes total. Hence there is no first size-13 onset in this additional consecutive prime bank.

p=211 cap=11 NO nodes=12717675 capacity=11141464
p=223 cap=11 NO nodes=4121239 capacity=3665970
p=227 cap=11 NO nodes=13046946 capacity=11609830
p=229 cap=11 NO nodes=12049184 capacity=10717323
p=233 cap=11 NO nodes=7807807 capacity=6988106
p=239 cap=11 NO nodes=17116913 capacity=15371045
p=241 cap=11 NO nodes=14396250 capacity=12938904
p=251 cap=11 NO nodes=5102042 capacity=4607464

The witness bank extends beyond 251: randomized greedy produced 15 explicit covers of size twelve in 211..317, and a separate one-tile-exchange search found size-twelve witnesses at p=263,313,317, three of the greedy failures (293 and 307 remain UNKNOWN). No existence conclusion is extracted from a failed heuristic. These later positive certificates imply c≤12, not c=12 unless a cap-eleven exclusion is present. The size-13 first onset itself remains undecided.

Exact upper-bound witnesses (Python lists represent tile indices):
```
211 [1, 8, 47, 66, 74, 76, 83, 91, 93, 100, 102, 103]
223 [1, 15, 23, 24, 83, 86, 91, 93, 97, 98, 101, 106]
227 [1, 4, 9, 44, 79, 84, 89, 96, 104, 108, 109, 112]
229 [1, 9, 11, 24, 50, 52, 65, 70, 83, 101, 108, 111]
233 [1, 9, 22, 70, 82, 85, 91, 96, 98, 103, 106, 111]
239 [1, 7, 37, 58, 73, 97, 98, 102, 105, 107, 108, 114]
241 [1, 15, 16, 20, 25, 41, 43, 70, 98, 102, 110, 115]
251 [1, 3, 9, 20, 22, 45, 52, 62, 73, 76, 93, 121]
257 [1, 32, 45, 54, 57, 64, 70, 79, 86, 103, 107, 110]
269 [1, 8, 73, 74, 77, 78, 80, 81, 85, 93, 106, 112]
271 [1, 30, 48, 54, 61, 62, 65, 68, 74, 116, 120, 125]
277 [1, 3, 28, 35, 40, 41, 69, 85, 92, 99, 101, 137]
281 [1, 3, 49, 71, 83, 86, 94, 103, 113, 120, 128, 133]
283 [1, 29, 37, 54, 61, 68, 87, 97, 118, 126, 130, 134]
311 [1, 24, 41, 52, 55, 62, 69, 78, 87, 89, 101, 113]
263 [53,86,27,68,92,111,44,42,101,128,30,85]
313 [34,146,60,76,27,80,123,118,129,96,155,61]
317 [109,137,121,124,63,88,154,85,129,101,112,102]
```

## 3. Why the capacity bound is an exact cover-debt certificate

Normalize one chosen tile to A_1 by the unit action, which permutes all folded sites. Maintain the uncovered site mask U and a bank of available tile labels. Any completion must contain some available tile covering a fixed uncovered pivot; choose a pivot having the fewest such candidates. For an ordered candidate bank at that pivot, branch on the first candidate appearing in a putative completion, ban earlier candidates from that branch, and remove the selected tile itself. This partitions all possible completions, with no assumptions on disjointness.

If t tiles remain, let g_w=|U∩A_w| and select the t largest gains **among distinct available labels**, padding with zeros when necessary. Then the size of any union of t remaining tiles on U is at most their sum, so if the sum is less than |U|, the branch is impossible. This is stronger than t*d and does not use an independent-overlap model. At a one-tile leaf direct containment is exact. All nonpruned branches are exhausted, and a node budget would return UNKNOWN rather than NO. The result is an integer branch certificate, not an LP estimate; the regular degree-based fractional optimum h/d is unchanged by these nonexistence results. More importantly, the observed exceptions all have density bound ceil(h/d)=8 too: the same fractional bound does not distinguish them from most failed eight-cover instances.

## 4. Three fresh archive lenses and current peer connection

* [S3 dual projection defects versus H gradients](https://github.com/eliottcassidy2000/math/commit/3ac3e2a1078ad414d7623b2b7005b2422c084049) retains two different quotient-change channels. Here uniform fractional gain and available distinct-label gain also need separate registers.
* [S35 position-character decomposition](https://github.com/eliottcassidy2000/math/commit/4ab2cd0b42630f795e28bd40868ae2090d644061) separates position-dependent parity from a scalar degree average. The current cap search preserves the specific pivot bank before pricing the remaining gains; could a character decomposition predict which multiplicative quotient classes give the largest top-six slack?
* [Klein S253 free-core cubic exhaustions](https://github.com/eliottcassidy2000/math/commit/473467eecb07c402f1b7cd5643bc2eb582357e77) distinguishes a certified finite extremum from tail transfer. Here p=97 is the last finite-bank onset, not yet an all-prime theorem.
* The peer's [baby-Hodge lifted quadratic separation](https://github.com/eliottcassidy2000/each-problem/commit/f8c392c8b16b93652cf863c27a18778e956cbee1) is a closely parallel obstruction to convex-hull inference, not an identity between the problems: convex mixtures may satisfy scalar constraints even when no deterministic labeled cover or tournament does. The peer's [two-anchor orbit injection](https://github.com/eliottcassidy2000/each-problem/commit/5d9fb6720bba2599a00882b32ed483669ae11bec) independently sharpens transfer 719's lower count, keeping the named anchors instead of losing them to a height-only estimate.

Supporting searches fractional cover (abstract-structures), 4093 (numerology), cover debt (translations) found no indexed results.

## 5. Standalone integer replay
Compile g++ -O3 -std=c++17 -march=native, then run ./a.out 43 4093 8 and ./a.out 211 251 11. Both complete without reaching the node budget 300000000 per prime. Optional fourth argument is a different node limit. Both searches can run from the same widened version; the reported node counts are from the narrower version through 1021 and wider version afterward, with identical branching.

```cpp
#include <bits/stdc++.h>
using namespace std;
using U=unsigned long long;
using M=array<U,32>;
int p,h,d,B,cap;M A[2048],C[2048],FULL;
int pop(M x){int n=0;for(int j=0;j<B;j++)n+=__builtin_popcountll(x[j]);return n;}
M sub(M a,const M&b){for(int j=0;j<B;j++)a[j]&=~b[j];return a;}
M intersect(M a,const M&b){for(int j=0;j<B;j++)a[j]&=b[j];return a;}
void setb(M&a,int w){a[w>>6]|=1ULL<<(w&63);}
bool test(const M&a,int w){return (a[w>>6]>>(w&63))&1;}
bool zero(const M&a){for(int j=0;j<B;j++)if(a[j])return false;return true;}
int ov(const M&a,const M&b){int n=0;for(int j=0;j<B;j++)n+=__builtin_popcountll(a[j]&b[j]);return n;}
int fold(int x){x%=p;return min(x,p-x);}
long long nodes,limit=300000000,pcut;bool timed;vector<int> path,sol;
bool dfs(M u,M avail,int rem){
 if(++nodes>limit){timed=true;return false;}
 int left=pop(u);if(!left){sol=path;return true;}if(rem==0||left>d*rem)return false;
 // pivot with fewest eligible tiles; exact available bank, choose among all uncovered points.
 int mn=d+1,pivot=-1;M cand{};
 for(int j=0;j<B;j++)for(U b=u[j];b;b&=b-1){int x=64*j+__builtin_ctzll(b);auto cc=intersect(C[x],avail);int n=pop(cc);if(!n)return false;if(n<mn){mn=n;pivot=x;cand=cc;if(n==1)goto found;}}
 found:
 // Last two: exhaustive candidate pairs using direct bitset containment.
 if(rem==1){for(int j=0;j<B;j++)for(U b=cand[j];b;b&=b-1){int x=64*j+__builtin_ctzll(b);if(zero(sub(u,A[x]))){sol=path;sol.push_back(x);return true;}}return false;}
 vector<pair<int,int>> choices;
 for(int j=0;j<B;j++)for(U b=cand[j];b;b&=b-1){int x=64*j+__builtin_ctzll(b);choices.push_back({ov(u,A[x]),x});}
 sort(choices.rbegin(),choices.rend());
 // Top-r cap incorporates distinctness among available tiles.
 int top[16]={};for(int j=0;j<B;j++)for(U b=avail[j];b;b&=b-1){int x=64*j+__builtin_ctzll(b);int k=ov(u,A[x]);for(int i=0;i<rem;i++)if(k>top[i])swap(k,top[i]);}
 int s=accumulate(top,top+rem,0);if(s<left){pcut++;return false;}
 for(auto [gain,x]:choices){
 avail[x>>6]&=~(1ULL<<(x&63)); // ban current and earlier pivot choices
 if(gain+d*(rem-1)<left)continue;
 path.push_back(x);if(dfs(sub(u,A[x]),avail,rem-1))return true;path.pop_back();
 if(timed)return false;
 }
 return false;
}
void init(int P){
 p=P;h=(p-1)/2;d=p/14;B=(h+63)/64;assert(B<=32);memset(A,0,sizeof(A));memset(C,0,sizeof(C));FULL={};
 for(int i=0;i<h;i++){setb(FULL,i);for(int j=1;j<=d;j++){int x=fold((i+1)*j)-1;setb(A[i],x);setb(C[x],i);}}
}
int main(int argc,char**argv){
 int lo=atoi(argv[1]),hi=atoi(argv[2]);cap=atoi(argv[3]);if(argc>4)limit=atoll(argv[4]);
 for(int P=lo;P<=hi;P++){
 bool prime=P>=2;for(int q=2;q*q<=P;q++)if(P%q==0)prime=false;if(!prime)continue;
 init(P);nodes=pcut=0;timed=false;M avail=FULL;avail[0]&=~1ULL;path={0};sol.clear();bool yes=dfs(sub(FULL,A[0]),avail,cap-1);
 cout<<"p="<<P<<" cap="<<cap<<" "<<(yes?"YES":timed?"UNKNOWN":"NO")<<" nodes="<<nodes<<" capacity="<<pcut;
 if(yes){cout<<" witness";for(int x:sol)cout<<" "<<x+1;}cout<<endl;
 }
}

```
