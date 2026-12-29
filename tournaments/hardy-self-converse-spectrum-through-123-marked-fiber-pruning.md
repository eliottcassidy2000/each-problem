# All-order self-converse Hamilton spectrum through 123

Extends the independently reviewed [Weil–Parmenides–Shannon census through 73](https://github.com/eliottcassidy2000/proven-conjectures/commit/8d94da7d74979a42dbc7d9058e17614c38797adf). The missing odd values in the expanded interval are exactly
    7,19,21,23,35,39,43,47,53,55,59,63,101,103,107,109,113,119.
Every other odd H in [1,123] occurs for a self-converse tournament. In the strong spectrum there is one additional missing value, 121=11², which is attained by the ordered join of any self-converse height-11 tournament with its converse. The original list through 73 is reproduced. This is a verified exact finite-bank theorem conditional only on the cited established strong cutoff, not an unrestricted Chan–Pak theorem; request independent replay before promotion.

## A reduction by marked deletion

Busch's bound H³≥5^(n−1) for a strong tournament, as cited and used in the previous theorem, excludes strong order at least 10 for H<125. Every self-converse tournament has an anti-involution because ordinary automorphism groups have odd order; it can be relabeled to i↦n−1−i, which fixes one central site at odd n. For n=9, delete that fixed site to obtain a self-converse n=8 tournament, without requiring that child to remain strong. **Monotonicity:** every Hamilton path in an induced subtournament extends to one of the full tournament by successive insertion of a new vertex. Insert just before the first path vertex it beats, after the predecessor which beats it, or append if it beats none. Distinct old paths give distinct extensions on deleting the new vertex. Therefore H(child)≤H(parent), allowing pruning by H(child)≤123.

The n=8 anti-involution bank has 2^16=65536 masks, of which 8832 have H≤123 (including all reducible ones). The central-site extension adds exactly four free orientation bits, so exactly 141312 nine-site candidates are needed instead of 2^20=1048576. Marking this actual site (not asserting an arbitrary deletion preserves symmetry) makes the pruning complete. Counting DP entries saturated at 124 is exact for all H≤123, since all additions are nonnegative, so no untracked overflow or floating threshold occurs.

## Strong spectrum by order

- 3: 3
- 4: 5
- 5: 9,11,13,15
- 6: 17,29,33,37,41,45
- 7: 25,27,31,33,41,45,49,51,61,65,67,69,71,75,77,79,81,83,85,87,91,93,95,99,105,111,115,117,123
- 8: 45,49,57,65,73,85,89,105,117
- 9: 75,81,91,97,105,111,117,123

Fixed-anti-involution labeled strong mask counts in these windows: 2,8,48,400,2080,4224,4224 (not class counts). Strong H=1 comes from the singleton. Retaining the actual self-converse ordered SCC symmetry means that H=d²h where h is the central strong self-converse height (or 1) and d is the height of the first half of the SCC word. Here d≤11 and odd; d=7 is excluded by the ordinary strong floor and the order≤4 census, so d∈{1,3,5,9,11}, all attainable. Thus the only new height is 121. Note that 9×9, 9×11, 9×13, 25×3, 81, 121 are all checked by the multiplication rather than presumed strong. The missing strong list adds 121 to the displayed exclusion set.

## Complete reproducible C++17 bank

```cpp
#include <bits/stdc++.h>
using namespace std;
constexpr int LIMIT=123;
int H(const vector<int>& r) {
 int n=r.size(), all=(1<<n)-1; 
 static uint16_t d[1<<10][10];
 memset(d,0,(1<<n)*sizeof(d[0]));
 for(int i=0;i<n;i++)d[1<<i][i]=1;
 for(int s=1;s<=all;s++){
  int q=s;
  while(q){int i=__builtin_ctz(q);q&=q-1;int v=d[s][i];if(!v)continue;int y=r[i]&~s;while(y){int j=__builtin_ctz(y);y&=y-1;auto &w=d[s|(1<<j)][j];w=min(LIMIT+1,w+v);}}
 }
 int h=0;for(int i=0;i<n;i++)h+=d[all][i];return h;
}
bool strong(const vector<int>& r){
 int n=r.size(), all=(1<<n)-1;
 for(int i=0;i<n;i++){int q=1<<i,p=0;while(q!=p){p=q;for(int a=0;a<n;a++)if(q>>a&1)q|=r[a];}if(q!=all)return false;}return true;
}
vector<vector<pair<int,int>>> orbs(int n){
 vector<vector<pair<int,int>>> v;for(int i=0;i<n;i++)for(int j=i+1;j<n;j++){
 pair<int,int>a={i,j},b={n-1-j,n-1-i};
 if(a>b)continue;v.push_back({a});if(a!=b)v.back().push_back(b);}
 return v;
}
map<int,set<int>> strongheights;vector<vector<int>> old8;set<int> ordinary;
int main(){
 for(int n=3;n<=8;n++){
 auto o=orbs(n);int count=0,sc=0;for(int mask=0;mask<(1<<o.size());mask++){
 vector<int> r(n);for(int k=0;k<o.size();k++)for(auto [i,j]:o[k])if(mask>>k&1)r[i]|=1<<j;else r[j]|=1<<i;int h=H(r);if(h>LIMIT)continue;count++;if(strong(r)){strongheights[n].insert(h);sc++;}if(n==8)old8.push_back(r);
 }
 cout<<n<<" retained="<<count<<" strong="<<sc<<" distinct="<<strongheights[n].size()<<endl;
 }
 for(int n:{9}){
 auto o=orbs(n);vector<int> a;for(int i=0;i<n;i++)if(n==9?i!=4:(i!=0&&i!=9))a.push_back(i);
 int isold=0;for(int i:a)isold|=1<<i;vector<vector<pair<int,int>>> extra;
 for(auto b:o)if(!(isold>>b[0].first&1)||!(isold>>b[0].second&1))extra.push_back(b);
 int c=0,sc=0;long long tested=0;for(auto old:old8){
 vector<int> r(n);for(int i=0;i<8;i++)for(int j=0;j<8;j++)if(old[i]>>j&1)r[a[i]]|=1<<a[j];
 for(int mask=0;mask<(1<<extra.size());mask++){
 auto s=r;for(int k=0;k<extra.size();k++)for(auto [i,j]:extra[k])if(mask>>k&1)s[i]|=1<<j;else s[j]|=1<<i;tested++;
 if(!strong(s))continue;int h=H(s);if(h<=LIMIT){strongheights[n].insert(h);sc++;}
 }
 }
 cout<<n<<" tested="<<tested<<" strong="<<sc<<" distinct="<<strongheights[n].size()<<endl;
 }
 set<int> vals={1};for(auto [n,v]:strongheights){cout<<"n="<<n<<":";for(int h:v){cout<<h<<",";vals.insert(h);}cout<<endl;}
 // d<=sqrt(123)=11; the extra value 13 in the loop has no effect under this LIMIT.
 set<int> all=vals;for(int d:{1,3,5,9,11,13})for(int h:vals)if(d*d*h<=LIMIT)all.insert(d*d*h);
 cout<<"strong missing:";for(int i=3;i<=LIMIT;i+=2)if(!vals.count(i))cout<<i<<",";cout<<endl;
 cout<<"all missing:";for(int i=3;i<=LIMIT;i+=2)if(!all.count(i))cout<<i<<",";cout<<endl;
}

```

Archive references [rigid palindrome stacks](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7), [neutral SCC padding](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session191_tournament_growth_20261104/deletion_growth/NEUTRAL_EXTENSIONS.md), and [odd-cycle Burnside core](https://github.com/eliottcassidy2000/each-problem/commit/d3d7bb2176dcb3585482bcb2ea9d89522da17622) give the symmetry grammar, independent composition, and marked orbit-count motivation. The peer's [reflection-fixed Hamilton chart](https://github.com/eliottcassidy2000/proven-conjectures/commit/970ffcce9aff14b22767f2f85dc033f90929041f) provides the complementary path-marked view, whereas our deletion uses the physical fixed point. No result concerning unrestricted Chan–Pak follows.
