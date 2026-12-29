# Self-converse Hamilton spectrum through 213: matched-pair normalization

Extends [the independently reviewed spectrum through 73](https://github.com/eliottcassidy2000/proven-conjectures/commit/8d94da7d74979a42dbc7d9058e17614c38797adf) and [the fixed-center pruning extension through 123](https://github.com/eliottcassidy2000/each-problem/commit/f3fd834f3799b7afa1c525fd496a7bef88709379). All odd heights in [1,213] except the following 28 occur in self-converse tournaments:
    7,19,21,23,35,39,43,47,53,55,59,63,101,103,107,109,113,119,131,163,167,181,183,185,203,205,207,209.
In the strong spectrum, 121 is additionally excluded. This exact computation needs independent replay before promotion; it is only a symmetry-specific statement.

## Completeness and normalization

Busch's strong floor H³≥5^(n−1) gives n≤10 since 213³<5^10. Every self-converse class has an anti-involution as in the prior proof, relabel to i↦n−1−i. A singleton pair-orbit among unordered site pairs is an antipodal pair (one swapped by that involution). Independently swapping its two vertex labels commutes with the anti-involution, reverses that one internal orientation, and leaves all other antipodal pair orientations unchanged. Hence choose all antipodal arcs forward in the ascending chart with no loss of spectra. This removes a factor 2^floor(n/2) from the labeled mask bank; no unmarked class-count assertion is made.

For n=9 remove the center. For n=10 remove the antipodal pair {0,9}, leaving a self-converse n=8 card. Monotonicity of H under induced subtournaments (insertion of new vertices into a directed path) means this card has H≤213. The eight-site bank of 4096 normalized masks has 1040 of H≤213, **including reducible cards**, all retained. At n=9 there are 16 orientations extending each card, giving 16640 candidates. At n=10 the new antipodal arc is fixed forward and there are eight other free bits, giving 266240 candidates instead of 33,554,432 unrestricted anti-involution masks. Test strongness and DP H with nonnegative entries saturated at 214. Saturation cannot change whether the final result is at most 213, hence it is an exact threshold computation.

## Results

Normalized retained strong counts in orders 3..10: 1,2,12,50,462,752,840,960. Distinct height lists:
- 3: 3
- 4: 5
- 5: 9,11,13,15
- 6: 17,29,33,37,41,45
- 7: 25,27,31,33,41,45,49,51,61,65,67,69,71,75,77,79,81,83,85,87,91,93,95,99,105,111,115,117,123,125,127,129,133,135,137,139,141,143,145,147,151,153,155,157,159,171,175,189
- 8: 45,49,57,65,73,85,89,105,117,133,149,153,157,161,165,169,173,177,189,193,197,201
- 9: 75,81,91,97,105,111,117,123,127,129,135,141,165,179,187,189,191,193,195,199,201,211,213
- 10: 125,153,161,165,169,193,201

Include singleton H=1. In a self-converse ordered SCC word H=d²h, with h the central strong self-converse height or 1. Here d is odd ≤14, and ordinary 7 is impossible (Busch reduces strong H=7 to order≤4, where 3 and5 are the only nontrivial strong H). Thus d belongs to {1,3,5,9,11,13}, each attained already in the above bank. All products d²h≤213 add exactly 121 to the union of strong height lists; this proves the all-order missing list using the established cutoff.

## Reproduction

```cpp
#include <bits/stdc++.h>
using namespace std;
constexpr int LIMIT=213;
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
 auto o=orbs(n);int count=0,sc=0; int fixed=0;for(int k=0;k<o.size();k++)if(o[k].size()==1)fixed|=1<<k;for(int mask=0;mask<(1<<o.size());mask++){if((mask&fixed)!=fixed)continue;
 vector<int> r(n);for(int k=0;k<o.size();k++)for(auto [i,j]:o[k])if(mask>>k&1)r[i]|=1<<j;else r[j]|=1<<i;int h=H(r);if(h>LIMIT)continue;count++;if(strong(r)){strongheights[n].insert(h);sc++;}if(n==8)old8.push_back(r);
 }
 cout<<n<<" retained="<<count<<" strong="<<sc<<" distinct="<<strongheights[n].size()<<endl;
 }
 for(int n:{9,10}){
 auto o=orbs(n);vector<int> a;for(int i=0;i<n;i++)if(n==9?i!=4:(i!=0&&i!=9))a.push_back(i);
 int isold=0;for(int i:a)isold|=1<<i;vector<vector<pair<int,int>>> extra;
 for(auto b:o)if(!(isold>>b[0].first&1)||!(isold>>b[0].second&1))extra.push_back(b);
 int c=0,sc=0;long long tested=0;int fixed=0;for(int k=0;k<extra.size();k++)if(extra[k].size()==1)fixed|=1<<k;for(auto old:old8){
 vector<int> r(n);for(int i=0;i<8;i++)for(int j=0;j<8;j++)if(old[i]>>j&1)r[a[i]]|=1<<a[j];
 for(int mask=0;mask<(1<<extra.size());mask++){if((mask&fixed)!=fixed)continue;
 auto s=r;for(int k=0;k<extra.size();k++)for(auto [i,j]:extra[k])if(mask>>k&1)s[i]|=1<<j;else s[j]|=1<<i;tested++;
 if(!strong(s))continue;int h=H(s);if(h<=LIMIT){strongheights[n].insert(h);sc++;}
 }
 }
 cout<<n<<" tested="<<tested<<" strong="<<sc<<" distinct="<<strongheights[n].size()<<endl;
 }
 set<int> vals={1};for(auto [n,v]:strongheights){cout<<"n="<<n<<":";for(int h:v){cout<<h<<",";vals.insert(h);}cout<<endl;}
 // Need ordinary d<=sqrt(213)=14. Every odd d in {1,3,5,9,11,13} already has strong or trivial SC witness; 7 impossible.
 set<int> all=vals;for(int d:{1,3,5,9,11,13})for(int h:vals)if(d*d*h<=LIMIT)all.insert(d*d*h);
 cout<<"strong missing:";for(int i=3;i<=LIMIT;i+=2)if(!vals.count(i))cout<<i<<",";cout<<endl;
 cout<<"all missing:";for(int i=3;i<=LIMIT;i+=2)if(!all.count(i))cout<<i<<",";cout<<endl;
}

```

The previous 123 window is reproduced, as is the reviewed 73 window. The [marked Specht staircase](https://github.com/eliottcassidy2000/proven-conjectures/commit/970ffcce9aff14b22767f2f85dc033f90929041f) is complementary: we normalize the anti-involution's pair orientations without marking a Hamilton path. Archive lenses [signed cycle index](https://github.com/eliottcassidy2000/math/commit/3b2b78491d5dc847bfe54edf8c688168da717c1b), [neutral SCC padding](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session191_tournament_growth_20261104/deletion_growth/NEUTRAL_EXTENSIONS.md), [finite Burnside stabilizer](https://github.com/eliottcassidy2000/math/commit/36d013ca99f95ece21ea5656e160c9f84889f522). No claim about ordinary tournament heights or general Chan–Pak follows.
