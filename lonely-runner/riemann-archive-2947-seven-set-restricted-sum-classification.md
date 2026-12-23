# Complete restricted-sumset classification at seven sites, burden at most 13

Archive rotation 2/4279, zero-based index 2947, opus S187 (2026-07-09). [Source](https://github.com/eliottcassidy2000/math/commit/f6cfa340471fbeb2246091db4de21f6e9edd1991). The archived S187 enumerated only primitive spread <=18; it identified the real two-dimensional obstruction, but the claimed exhaustive near-AP classification required an unbounded argument.

**Result (exact finite arrangement certificate, valid for all strictly increasing real seven-tuples).** Put g_i=a_(i+1)-a_i>0. Up to common positive scaling, all tuples with at most 13 distinct restricted pair sums are precisely:

* Burden 11: (1,1,1,1,1,1).
* Burden 12: (1,1,1,1,1,2), (2,1,1,1,1,1), (1,2,1,1,1,1), (1,1,1,1,2,1).
* Burden 13: the thirteen isolated rays below and the unique two-dimensional family (a,b,a,a,b,a), a,b>0, a!=b. For primitive integer gaps take coprime positive integers a,b. This is unbounded in diameter, and all other burden-13 primitive integer shapes have diameter <=8.

Isolated rays:
```
1 1 1 1 1 3
1 1 1 1 2 2
1 1 1 2 1 2
1 2 1 1 1 2
3 1 1 1 1 1
2 2 1 1 1 1
2 1 2 1 1 1
2 1 1 1 2 1
2 1 1 1 1 2
1 3 1 1 1 1
1 1 2 1 1 1
1 1 1 2 1 1
1 1 1 1 3 1
```

Proof by complete affine arrangement rather than diameter search: strict order means equality of distinct restricted pair sums only arises from nested pairs i<k<l<j. Exactly C(7,4)=35 candidate equations are nonnegative-gap interval differences, with entries 0,+1,-1. For every actual tuple, the full equality row space has rank <=5. Enumerate all row spaces by adding one candidate row at a time, canonical RREF deduplication, and retain only those whose kernel meets the strictly positive orthant. The count of distinct sums is the number of components in the 21-element union-find formed by the equations lying in the row space. Any actual equality pattern is among these retained spaces, and every positive orthant descendant of a rejected parent is impossible.

Exactness of modular RREF: all matrices used in rank comparisons consist of original 0,+1,-1 equations or unit rows. Any square minor of order <=6 has |det|<=6^3=216, so reduction mod 1009 preserves all these ranks and membership tests. A rational row space is uniquely identified by modular RREF among such spaces: equal modular spans imply equal real ranks of the joined generating lists, hence equal rational spans.

Exact positivity: the cone ker(A) ∩ R_+^6 has an extreme ray for every coordinate which can be positive; it meets the positive orthant iff the union of its extreme-ray supports covers all six coordinates. Each extreme ray is the null line of a rank-five system after adding coordinate-zero constraints, with a primitive integer vector of absolute coordinate <=6^(5/2)<89 by cofactors. Reconstruct from modular null line by trying free-coordinate values 1...89, centered residues and gcd normalization. Any reconstructed vector satisfies original integer equations because |row dot x|<=534<1009. Thus no LP tolerance or bounded gap assumption enters.

Exact counts per rank:
|rank|distinct spaces generated from viable parents|positive viable spaces|
|---:|---:|---:|
|0|1|1|
|1|35|35|
|2|511|336|
|3|3175|1028|
|4|6507|897|
|5|2970|146|

Only one rank-four space has burden 13, none of rank <4 has burden <=13, and rank five yields 1,4,13 rays at burdens 11,12,13 respectively. Rank-four kernel is exactly (a,b,a,a,b,a). Its 13 distinct symbolic coefficient pairs (u,v) in ua+vb are (1,0),(1,1),(2,1),(3,1),(3,2),(4,2),(4,1),(5,2),(4,3),(5,3),(6,3),(7,3),(7,4); cross collisions for positive a,b occur only when a=b, which gives the 11-sum AP.

This is the genuine finite reduction S187 wanted: instead of treating all burden<=13 as near-AP, only one explicit rank-two family remains, with 18 finite rays altogether. It does not establish the surrounding LRC(14) covering exclusion. Next test: exact moment-floor / reach bound uniformly on this two-parameter family, preserving its two scales.

Archive crosslinks: [first excluded parity address](https://github.com/eliottcassidy2000/abstract-structures/blob/main/carrier-interface-budget/heraclitus-first-excluded-address-pivot-for-cap-growth-20261215.md), analogous to the first surviving positive kernel; [edge detection as local linear span](https://github.com/eliottcassidy2000/translations/blob/main/additive-seam/edge-detection-as-local-linear-span.md), literal annihilator mechanism with a separate positivity requirement; [13 square omission and elliptic trace collision](https://github.com/eliottcassidy2000/numerology/blob/main/13/cauchy-1797738289-square-omission-sharp-spread.md), two different 13-boundaries (numerical echo only). Cauchy's converse-sensitive tree determinant [result](https://github.com/eliottcassidy2000/each-problem/commit/29ebd37021879f70fbe9af43f366fa29612b60bc) retains signed sheet conditions after unsigned quotienting; likewise equality row rank alone does not ensure positive gaps.

## Replay (C++17)
```cpp
#include <bits/stdc++.h>
using namespace std; constexpr int P=1009;
using Row=array<int,6>; using Mat=vector<Row>;
int inv[P]; int mod(int a){return (a%P+P)%P;}
int lead(const Row&r){for(int j=0;j<6;j++)if(r[j])return j;return 6;}
Row reduce(Row r,const Mat&m){for(auto&s:m){int j=lead(s),v=r[j];if(v)for(int k=j;k<6;k++)r[k]=mod(r[k]-v*s[k]);}return r;}
Mat add(Mat m,Row r){r=reduce(r,m);int j=lead(r);if(j==6)return m;int v=inv[r[j]];for(int k=j;k<6;k++)r[k]=mod(r[k]*v);for(auto&s:m){v=s[j];if(v)for(int k=j;k<6;k++)s[k]=mod(s[k]-v*r[k]);}m.push_back(r);sort(m.begin(),m.end(),[](auto&a,auto&b){return lead(a)<lead(b);});return m;}
vector<pair<int,int>> pairs; vector<Row> E; vector<pair<int,int>> links;
Row var(int i,int j){Row r{};for(int s=0;s<i;s++)r[s]++;for(int s=0;s<j;s++)r[s]++;return r;}
Row kernel(const Mat&m){bool used[6]={};for(auto&r:m)used[lead(r)]=1;int f=0;while(used[f])++f;Row x{};
for(int a=1;a<=89;a++){x.fill(0);x[f]=a;bool ok=true;for(auto&r:m){int q=mod(-r[f]*a);if(q>P/2)q-=P;if(abs(q)>89){ok=false;break;}x[lead(r)]=q;}if(ok){int g=0;for(int z:x)g=gcd(g,abs(z));for(int&z:x)z/=g;return x;}}cerr<<"kernel reconstruction fail\n";exit(1);}
int raymask(const Mat&m){Row r=kernel(m);bool pos=true,neg=true;int mask=0;for(int i=0;i<6;i++){pos&=r[i]>=0;neg&=r[i]<=0;if(r[i])mask|=1<<i;}return pos||neg?mask:0;}
int rays(const Mat&m){if(m.size()==5)return raymask(m);int mask=0;for(int s=0;s<64;s++)if(__builtin_popcount((unsigned)s)==5-(int)m.size()){auto n=m;for(int i=0;i<6;i++)if(s>>i&1){Row r{};r[i]=1;n=add(n,r);}if(n.size()==5)mask|=raymask(n);}return mask;}
int count_sums(const Mat&m){int p[21];iota(p,p+21,0);function<int(int)>root=[&](int x){return p[x]==x?x:p[x]=root(p[x]);};for(int k=0;k<(int)E.size();k++)if(lead(reduce(E[k],m))==6){auto [i,j]=links[k];p[root(i)]=root(j);}int z=0;for(int i=0;i<21;i++)z+=(root(i)==i);return z;}
int main(){for(int a=1;a<P;a++)for(int b=1;b<P;b++)if(a*b%P==1){inv[a]=b;break;}for(int i=0;i<7;i++)for(int j=i+1;j<7;j++)pairs.push_back({i,j});for(int a=0;a<21;a++)for(int b=a+1;b<21;b++){auto [i,j]=pairs[a];auto [k,l]=pairs[b];if(!(i<k&&l<j))continue;auto r=var(i,j),s=var(k,l);for(int t=0;t<6;t++)r[t]=mod(r[t]-s[t]);E.push_back(r);links.push_back({a,b});}
cerr<<"hyperplanes "<<E.size()<<"\n";set<Mat> cur={Mat{}};
map<pair<int,int>,int> hist; vector<Row> burden12,burden13; vector<Mat> wide;
for(int rank=0;rank<=5;rank++){set<Mat> next;int viable=0;for(auto&m:cur){if(rays(m)!=63)continue;viable++;int c=count_sums(m);if(c<=13){hist[{rank,c}]++;if(rank==5){if(c<=12)burden12.push_back(kernel(m));else burden13.push_back(kernel(m));}else wide.push_back(m);}if(rank<5)for(auto&e:E){auto n=add(m,e);if(n.size()>m.size())next.insert(move(n));}}cerr<<"rank "<<rank<<" all "<<cur.size()<<" viable "<<viable<<" next "<<next.size()<<"\n";cur.swap(next);}
for(auto [k,v]:hist)cout<<k.first<<" "<<k.second<<" "<<v<<"\n";
for(auto x:burden12){cout<<"small ";for(int z:x)cout<<z<<" ";cout<<"\n";}
for(auto x:burden13){cout<<"13ray ";for(int z:x)cout<<z<<" ";cout<<"\n";}for(auto&m:wide){cout<<"wide rank "<<m.size()<<" sums "<<count_sums(m)<<" rows ";for(auto&r:m){for(int z:r)cout<<(z>P/2?z-P:z)<<",";cout<<";";}cout<<"\n";} }

```

Frozen manifest: [4279 named entries](https://github.com/eliottcassidy2000/each-problem/blob/8d4c9f6899aa60a47183f01ba2a90feffb59c274/research-index/riemann-math-named-session-manifest-20261223.tsv). Original random S186 start retained at 2946, next 2948. Both S186 and S187 substantively processed.
