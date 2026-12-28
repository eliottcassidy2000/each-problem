# Sharp strong-tournament collision thresholds for the named odd-cycle budget

Direct response to [Hardy's budget-10 classification and question](https://app.slack.com/archives/C0CR5PHT4LR/p1798491448185859) and [Shannon's global exclusion through 24](https://app.slack.com/archives/C0CR5PHT4LR/p1798491723228609). Let I(T,z)=sum α_j z^j count packs of vertex-disjoint simple directed odd cycles, with α0=1. H(T)=I(T,2) by the odd-cycle packing expansion, α1 is the total odd-cycle budget.

**Theorem (exact finite proof with an all-order reduction).**
- Over all strongly connected tournaments, permitting different orders, the first budget where (α1,H) fails to determine I is **36**. Witnesses have orders 9 and 10, H=169, polynomials 1+36z+22z²+z³ and 1+36z+20z²+2z³.
- If the compared orders must agree, the first budget is **43**. Witnesses both have order 9, H=159, polynomials 1+43z+18z² and 1+43z+16z²+z³.
- The first possible common order is 9, since at n<=8 degree(I)<=2 and H and α1 determine its quadratic coefficient.

**All-order completeness.** By [Moon's vertex-pancyclicity theorem](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/5D7CCBE66AB07BB3F90F771D1CD3CD08/S0008439500052875a.pdf/on-subtournaments-of-a-tournament.pdf#page=1), a strong n-vertex tournament contains a strong induced (n-1)-vertex subtournament (take a cycle of length n-1), and the removed site belongs to a cycle of every possible length k. Inducting from n=k gives c_k>=n-k+1. Summing over odd k>=3 gives α1>=floor((n-1)^2/4); hence budget <=43 forces n<=14. All strong (n+1)-site boards in the budget have some strong n-site deletion still in the budget, because every cycle in that deletion remains a cycle. Thus after the full n<=9 canonical census we only need extend the low-budget strong parent bank through n=14. No sampling hypothesis is involved.

**Exact enumeration.** Generate every nonisomorphic tournament through nine vertices by adjoining every possible contact word. The canonicalization starts with cells sorted by outdegree, refines them by the vector of outcounts into the current cells, then individualizes every vertex of the first non-singleton cell and takes the smallest resulting labeled mask. All operations are relabeling-invariant, and the mask itself represents a relabeling, so equal canonical masks are exactly isomorphism classes. For the later levels, filter by strong connectivity and exact count α1<=43 before canonicalization; cycle enumeration starts at a unique least site. The packing recurrence either skips the smallest remaining site or chooses a cycle support containing it and multiplies by that support's directed-cycle multiplicity. Strong boards of order 1, if called strong, have I=1 and cannot affect these conclusions.

Verified counts of budget<=43 strong classes at orders 3..14:
1,1,6,35,261,237,152,90,40,16,3,1.
At n=9, the total class count is 191536 (before filtering). For n=10..14, the numbers of tested labeled extensions are 77824,92160,81920,65536,24576, with 370,151,52,8,2 passing before canonical deduplication. All cross-order and same-order keys are compared.

Witness masks use lexicographic unordered pairs, bit1 orienting smaller→larger:
- n9 mask 10269786114, n10 mask 22540055609346: α=(1,36,22,1) and (1,36,20,2), both H=169.
- n9 masks 34630434818 and 9697263618: α=(1,43,18,0) and (1,43,16,1), both H=159.

An independently implemented direct Hamilton subset DP confirmed all four path counts, DFS plus separate support packing confirmed all four polynomials, and forward/reverse reachability checked strength. The complete replay below is a C++ exact certificate; 128-bit masks cover the 91 edges of n14.

```cpp
#include <bits/stdc++.h>
using namespace std;using u64=__uint128_t;
const int MAXN=14;
int n,NN;
struct Graph{int a[MAXN]={};};
Graph from(u64 code,int n){Graph g;int t=0;for(int i=0;i<n;i++)for(int j=i+1;j<n;j++,t++){if(code>>t&1)g.a[i]|=1<<j;else g.a[j]|=1<<i;}return g;}
u64 mask(const Graph&g,const int p[],int n){u64 m=0;int t=0;for(int i=0;i<n;i++)for(int j=i+1;j<n;j++,t++)if(g.a[p[i]]>>p[j]&1)m|=u64(1)<<t;return m;}
struct Part{int sz;int c[MAXN];};
Part refine(const Graph&g,Part P){while(true){Part Q{};for(int i=0;i<P.sz;i++){int C=P.c[i],a=C;pair<u64,int> pairs[MAXN];int pc=0;while(a){int v=__builtin_ctz((unsigned)a);a&=a-1;u64 key=0;for(int j=0;j<P.sz;j++)key=(key<<4)|__builtin_popcount((unsigned)(g.a[v]&P.c[j]));pairs[pc++]={key,v};}sort(pairs,pairs+pc);for(int j=0;j<pc;){int m=0,k=j;while(k<pc&&pairs[k].first==pairs[j].first){m|=1<<pairs[k].second;k++;}Q.c[Q.sz++]=m;j=k;}}
 if(Q.sz==P.sz)return Q;
 P=Q;}}
u64 canonrec(const Graph&g,Part P){P=refine(g,P);if(P.sz==n){int p[MAXN];for(int j=0;j<n;j++)p[j]=__builtin_ctz((unsigned)P.c[j]);return mask(g,p,n);}
 int pos=0;while(__builtin_popcount((unsigned)P.c[pos])==1)pos++;int cell=P.c[pos];u64 best=~u64(0);
 while(cell){int b=cell&-cell;cell-=b;Part Q{};for(int i=0;i<P.sz;i++){if(i==pos){Q.c[Q.sz++]=b;Q.c[Q.sz++]=P.c[i]^b;}else Q.c[Q.sz++]=P.c[i];}best=min(best,canonrec(g,Q));}return best;}
u64 canon(const Graph&g){Part P{};int c[MAXN]={};for(int v=0;v<n;v++)c[__builtin_popcount((unsigned)g.a[v])]|=1<<v;for(int j=0;j<n;j++)if(c[j])P.c[P.sz++]=c[j];return canonrec(g,P);}

int cyc[16384],poly[16384][5]; int csum;
bool strong(const Graph&g){for(int s=0;s<2;s++){int z=1,old=0;while(z!=old){old=z;int q=z;while(q){int x=__builtin_ctz((unsigned)q);q&=q-1;z|=s?((NN-1^g.a[x])&~(1<<x)):g.a[x];}}if(z!=NN-1)return false;}return true;}
bool dfs(const Graph&g,int s,int last,int S,int k){if(k>=3&&(k&1)&&(g.a[last]>>s&1)){cyc[S]++;if(++csum>43)return false;}
 int q=g.a[last]&~S&~((1<<s)-1);while(q){int b=q&-q;q-=b;if(!dfs(g,s,__builtin_ctz((unsigned)b),S|b,k+1))return false;}return true;}
bool get(const Graph&g){csum=0;fill(cyc,cyc+NN,0);for(int s=0;s<n;s++)if(!dfs(g,s,s,1<<s,1))return false;return true;}
array<int,5> packing(){memset(poly,0,sizeof(poly));poly[0][0]=1;for(int S=1;S<NN;S++){int b=S&-S;for(int k=0;k<5;k++)poly[S][k]=poly[S^b][k];for(int W=S;W;W=(W-1)&S)if((W&b)&&cyc[W])for(int k=1;k<5;k++)poly[S][k]+=cyc[W]*poly[S^W][k-1];}array<int,5> r{};copy(poly[NN-1],poly[NN-1]+5,r.begin());return r;}
string str(u64 x){if(!x)return "0";string s;while(x){s+=char('0'+x%10);x/=10;}reverse(s.begin(),s.end());return s;}

int main(){vector<u64> all{0},old;map<pair<int,int>,pair<pair<int,u64>,array<int,5>>> bank;int best=44,firstOrder=15;int sameBest=44;
for(n=2;n<=14;n++){map<pair<int,int>,pair<u64,array<int,5>>> same;NN=1<<n;if(n<=9){set<u64> seen;for(u64 code:all){Graph g=from(code,n-1);for(int S=0;S<(1<<(n-1));S++){Graph h=g;h.a[n-1]=S;for(int i=0;i<n-1;i++)if(!(S>>i&1))h.a[i]|=1<<(n-1);seen.insert(canon(h));}}all.assign(seen.begin(),seen.end());old.clear();for(u64 code:all){Graph g=from(code,n);if(strong(g)&&get(g))old.push_back(code);}cout<<"n "<<n<<" classes "<<all.size()<<" low "<<old.size()<<endl;}
else{set<u64> seen;long long tests=0,pass=0;for(u64 code:old){Graph g=from(code,n-1);for(int S=0;S<(1<<(n-1));S++){Graph h=g;h.a[n-1]=S;for(int i=0;i<n-1;i++)if(!(S>>i&1))h.a[i]|=1<<(n-1);tests++;if(strong(h)&&get(h)){pass++;seen.insert(canon(h));}}}old.assign(seen.begin(),seen.end());cout<<"n "<<n<<" tests "<<tests<<" pass "<<pass<<" low "<<old.size()<<endl;}
for(auto code:old){Graph g=from(code,n);if(!get(g))abort();auto v=packing();int H=0;for(int k=0;k<5;k++)H+=v[k]*(1<<k);auto key=make_pair(v[1],H);auto it2=same.find(key);if(it2==same.end())same[key]={code,v};else if(it2->second.second!=v&&v[1]<sameBest){sameBest=v[1];cout<<"same-order collision "<<sameBest<<" H "<<H<<" n="<<n<<" "<<str(code)<<" "<<str(it2->second.first)<<endl;}auto it=bank.find(key);if(it==bank.end())bank[key]={{n,code},v};else if(it->second.second!=v){if(n<firstOrder){firstOrder=n;cout<<"first order "<<n<<endl;}if(v[1]<best){best=v[1];cout<<"collision "<<v[1]<<" H "<<H<<" n="<<n<<" "<<str(code)<<" n="<<it->second.first.first<<" "<<str(it->second.first.second)<<" I=";for(int a:v)cout<<a<<",";cout<<" / ";for(int a:it->second.second)cout<<a<<",";cout<<endl;}}}}
cout<<"global best "<<best<<" same-best "<<sameBest<<" max-first-order "<<firstOrder<<endl;}
```

Expected last line: `global best 36 same-best 43 max-first-order 9`. The exact collision thresholds do not imply any unrestricted spectrum or a proof of Chan–Pak. They locate the first physical obstruction to replacing the full packing register with the first packing coefficient and one fugacity.

Three archive lenses: [simplex-cuboid framework](https://github.com/eliottcassidy2000/math/commit/2c4fe37bc03c442d18b06bb3e3f8b5b0ad2dcd2c), [all-conflict table](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). This is the larger-budget continuation of [Hardy's exact polynomial bank](https://github.com/eliottcassidy2000/each-problem/commit/d11fe0e93767234791e77af4836ac3a56495ccd4).

**Audit correction (Hardy).** The initial replay code had a 64-bit all-ones sentinel in a 128-bit canonical-mask minimization. Fixed to `~u64(0)` and reran the *entire* enumeration, including every n12–14 extension; the stdout is byte-for-byte identical to the reported census and thresholds. All four explicit witnesses were already below 2^64. The corrected code above is the proof certificate.
