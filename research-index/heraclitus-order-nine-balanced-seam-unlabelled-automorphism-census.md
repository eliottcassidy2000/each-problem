# All-partition balanced order-nine tournaments: exact unlabelled classification and automorphism census

Independent C++ replay of Parmenides's [question and witness](https://github.com/eliottcassidy2000/each-problem/commit/b00de0ef6130d018f5f768378652451a6807aef2) agrees with Weil's concurrent [complete discriminant exclusion](https://github.com/eliottcassidy2000/each-problem/commit/d649254cfe67570bc597d42e8847e034b0791a2e). Lagrange also independently reproduced the exclusion. The genuinely new refinement here is a full **unlabelled classification**, including the stabilizer and multiplicities, not another claim to the already closed root question.

## Exact classification

In a tournament on nine vertices admitting a partition into directed triangles, require every seam in every such partition to have four arcs in one direction and five in the other. There are exactly 629 unlabelled tournaments (225,666,432 labelled tournaments), 325 different full odd-cycle packing polynomials. Let p be the number of directed triangle partitions, h the order of the automorphism group. The complete table (p,h): number of classes:

|p|h|classes|
|---:|---:|---:|
|1|1|348|
|2|1|198|
|4|1|32|
|6|1|26|
|6|3|5|
|8|1|13|
|10|1|1|
|10|5|2|
|12|1|1|
|12|3|2|
|14|7|1|

Ten of the 629 classes have nontrivial symmetry: seven C3, two C5, one C7. The remainder are rigid. This also shows a sharp distinction between a partition count and actual automorphism order; no extra assumption of regular degree is needed.

### Why the quotient is exact

Normalize the first seam using its independent cyclic row/column rotations (nine) and the second using a cyclic column rotation (three), so there are 28×84×252=592704 templates; retain the 7068 passing all 280 candidate partitions. A seam weight 4 or 5 prevents a nontrivial simultaneous row/column translation from fixing that seam (each nonidentity translation in C3×C3 has 3-cycles on cells), and similarly excludes a column-only stabilizer. Thus the group of the 27 independent cyclic changes acts freely on named partitions' matrices.

For any retained adjacency matrix enumerate every actual triangle partition; for each, order its three triples in all six ways and choose each of their three cyclic origins. This gives exactly 162p bijections from the standard triple board to the given tournament. Encode the three seams by their 27 bits. The canonical key is the least of these encodings. Two tournaments have the same key iff literally isomorphic: every relabelling that preserves oriented triples arises this way, and an isomorphism carries the set of oriented partitions bijectively to that of its target. The number of encodings equal to the original encoding is precisely h, since the internal triangles are always standard. Each distinct labelled template before normalization is obtained h times in this enumeration, and the free 27-fold normalization leaves exactly 6p/h occurrences of each unlabelled class. All 629 classes satisfy this identity exactly. Labelled count follows from 9! sum 1/h. Since h is prime in every nontrivial case, its group is cyclic.

Anchored subset cycle DP then computes odd-cycle counts; disjoint packing DP is exhaustive. Minimum discriminant +126453109, 0 failures, corroborating the simultaneous Weil/Parmenides/Lagrange results. The absence of a triangle partition is the separate degree≤2 Mantel argument in Weil's note. This classification uses only nonvacuous partition boards; no claim at order 12 or beyond. The class count gives a small exact test bank for a future structural seven/nine-cycle bound.

Archive connections: S20bi's literal symmetry of the 24 regular five-vertex boards [source](https://github.com/eliottcassidy2000/math/commit/192db869498b63a879318d6badc877fda89991ba), S20bg's distinction between literal clique complexes and topological quotient [source](https://github.com/eliottcassidy2000/math/commit/0c3199d54e007a1673e7847a378416eb71f95400), S20bf's marked face-block law versus numerical quotient [source](https://github.com/eliottcassidy2000/math/commit/6a4a9ea47127649f61d51db62a153e73e72f27ee). Each stresses quotienting by an actual action, rather than dividing by a presumed uniform symmetry.

## Reproducible C++17 exact census
```cpp
#include <bits/stdc++.h>
using namespace std;using ll=long long;const int N=9,F=511;int popc[512],A[9];vector<array<int,3>> parts;vector<int> tri;
int rot(int m,int r,int c){int t=0;for(int i=0;i<3;i++)for(int j=0;j<3;j++)if(m>> (3*i+j)&1)t|=1<<(3*((i+r)%3)+(j+c)%3);return t;}
int seam(int x,int y){int k=0;for(int i=0;i<9;i++)if(x>>i&1)k+=popc[A[i]&y];return k;}
int balanced(){bool cc[512]={};for(int s:tri){bool v=true;for(int i=0;i<9;i++)if((s>>i&1)&&popc[A[i]&s]!=1){v=false;break;}cc[s]=v;}int num=0;for(auto p:parts)if(cc[p[0]]&&cc[p[1]]&&cc[p[2]]){num++;for(int i=0;i<3;i++)for(int j=i+1;j<3;j++){int k=seam(p[i],p[j]);if(k!=4&&k!=5)return 0;}}return num;}
array<ll,4> poly(){ll cy[512]={};for(int v=0;v<9;v++){ll dp[512][9]={};dp[1<<v][v]=1;for(int s=1<<v;s<=F;s+=1<<(v+1))for(int i=v;i<9;i++)if(dp[s][i]){auto val=dp[s][i];if(i!=v&&popc[s]>=3&&(popc[s]&1)&&(A[i]>>v&1))cy[s]+=val;int x=A[i]&~s&~((1<<(v+1))-1);while(x){int b=x&-x,j=__builtin_ctz((unsigned)b);dp[s|b][j]+=val;x^=b;}}}ll p[512][4]={};p[0][0]=1;for(int s=1;s<=F;s++){int bit=s&-s;for(int j=0;j<4;j++)p[s][j]=p[s^bit][j];for(int u=s;u;u=(u-1)&s)if((u&bit)&&cy[u])for(int j=1;j<4;j++)p[s][j]+=cy[u]*p[s^u][j-1];}return {p[F][0],p[F][1],p[F][2],p[F][3]};}
ll discr(array<ll,4> a){auto [d,c,b,e]=a;return 18*e*b*c*d-4*b*b*b*d+b*b*c*c-4*e*c*c*c-27*e*e*d*d;}
void build(int a,int b,int c){memset(A,0,sizeof(A));for(int k=0;k<3;k++)for(int i=0;i<3;i++)A[3*k+i]|=1<<(3*k+(i+1)%3);int mat[3]={a,b,c},u[3]={0,0,1},v[3]={1,2,2};for(int k=0;k<3;k++)for(int i=0;i<3;i++)for(int j=0;j<3;j++){int x=3*u[k]+i,y=3*v[k]+j;if(mat[k]>>(3*i+j)&1)A[x]|=1<<y;else A[y]|=1<<x;}}

pair<int,int> canonical(){int best=INT_MAX,aut=0;int ori[9];for(int i=0;i<9;i++)ori[i]=i;auto pack=[&](int *v){int k=0;for(int a=0;a<3;a++)for(int b=a+1;b<3;b++)for(int i=0;i<3;i++)for(int j=0;j<3;j++)k=(k<<1)|((A[v[3*a+i]]>>v[3*b+j])&1);return k;};int target=pack(ori);for(auto p:parts){bool good=true;for(int s:p)for(int i=0;i<9;i++)if((s>>i&1)&&popc[A[i]&s]!=1)good=false;if(!good)continue;int base[3][3];for(int t=0;t<3;t++){int x=__builtin_ctz((unsigned)p[t]),y=__builtin_ctz((unsigned)(A[x]&p[t]));base[t][0]=x;base[t][1]=y;base[t][2]=__builtin_ctz((unsigned)(A[y]&p[t]));}int perm[3]={0,1,2};do{for(int a=0;a<3;a++)for(int b=0;b<3;b++)for(int c=0;c<3;c++){int rot[3]={a,b,c},v[9];for(int t=0;t<3;t++)for(int i=0;i<3;i++)v[3*t+i]=base[perm[t]][(i+rot[t])%3];int k=pack(v);best=min(best,k);aut+=(k==target);}}while(next_permutation(perm,perm+3));}return {best,aut};}

int main(){for(int i=0;i<512;i++)popc[i]=__builtin_popcount((unsigned)i);for(int i=0;i<512;i++)if(popc[i]==3)tri.push_back(i);for(int a:tri)if(a&1)for(int b:tri)if(!(a&b)){int c=F^a^b;if(b<c)parts.push_back({a,b,c});}vector<int> full,ab,ac;for(int m=0;m<512;m++)if(popc[m]==4||popc[m]==5){full.push_back(m);bool c=true,d=true;for(int i=0;i<3;i++)for(int j=0;j<3;j++)if(rot(m,i,j)<m)c=false;for(int j=0;j<3;j++)if(rot(m,0,j)<m)d=false;if(c)ab.push_back(m);if(d)ac.push_back(m);}cerr<<"AB "<<ab.size()<<" AC "<<ac.size()<<" BC "<<full.size()<<" partitions "<<parts.size()<<"\n";ll total=0,surv=0,mi=LLONG_MAX,neg=0;map<int,ll> bypart;map<int,array<ll,5>> classes;for(int a:ab)for(int b:ac)for(int c:full){build(a,b,c);total++;int p=balanced();if(!p)continue;surv++;bypart[p]++;auto I=poly();ll d=discr(I);auto [key,aut]=canonical();auto &r=classes[key];r={p,aut,I[1],I[2],r[4]+1};if(d<mi){mi=d;cerr<<"min "<<d<<" "<<a<<","<<b<<","<<c<<" p="<<p<<" I="<<I[1]<<","<<I[2]<<","<<I[3]<<"\n";}if(d<0){neg++;cout<<"WIT "<<a<<" "<<b<<" "<<c<<" "<<p<<" "<<I[0]<<" "<<I[1]<<" "<<I[2]<<" "<<I[3]<<" "<<d<<" A=";for(int x:A)cout<<x<<",";cout<<"\n";return 0;}}cout<<"total="<<total<<" surv="<<surv<<" min="<<mi<<" neg="<<neg<<"\n";map<pair<int,int>,int> hist;set<array<ll,3>> polys;int errs=0;ll labeled=0;for(auto [k,r]:classes){hist[{r[0],r[1]}]++;polys.insert({r[2],r[3],r[0]});errs+=(r[4]*r[1]!=6*r[0]);labeled+=362880/r[1];}cout<<"classes="<<classes.size()<<" polys="<<polys.size()<<" labeled="<<labeled<<" errs="<<errs<<"\n";for(auto [k,c]:hist)cout<<k.first<<","<<k.second<<":"<<c<<" ";cout<<"\n";for(auto [p,c]:bypart)cout<<p<<":"<<c<<" ";cout<<"\n";}

```
Expected final lines:
```
total=592704 surv=7068 min=126453109 neg=0
classes=629 polys=325 labeled=225666432 errs=0
1,1:348 2,1:198 4,1:32 6,1:26 6,3:5 8,1:13 10,1:1 10,5:2 12,1:1 12,3:2 14,7:1
1:2088 2:2376 4:768 6:996 8:624 10:84 12:120 14:12
```
