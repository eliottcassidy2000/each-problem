# Sparse prime return ladder: exceptional cards vanish integrally through t=7; full parents t=2,3 rank one

Independent signed sparse computation extending [the t≤4 fine-card certificate](https://github.com/eliottcassidy2000/each-problem/commit/9b2193a0720c5cc69c817bd0ace29eabd199e1ce) for the [ten detector-zero cards](https://github.com/eliottcassidy2000/each-problem/commit/6645e2191f2681c6efaa206e2fc41d292e332892). Delete entire adjacent A fibers 0 and1 in the same-index sparse-return tournament, both internal orders forward. Rotations and the converse map swapping shores and reversing fine order cover all ten cases.

The exact signed integer ranks are:

|t|A3|A4|D3|D4|F4|H3|
|---:|---:|---:|---:|---:|---:|---:|
|1|252|766|206|719|673|0|
|2|4198|24504|2135|16928|14865|0|
|3|21156|179286|7792|96239|82875|0|
|4|66460|734856|19183|321675|274398|0|
|5|161460|2198178|38314|811671|688525|0|
|6|333522|5388984|67191|1720074|1453743|0|
|7|616028|11515322|107820|3236143|2727935|0|

All pivots in the actual boundary column bases are ±1 (no modular reductions). Full raw boundary `im D4` is saturated; B3 is its intersection with allowed rows. Hence B3 is saturated in the cycle lattice Z3; rank equality proves H3=0 integrally, including no torsion. At t7, 56 vertices, 11,515,322 allowed 4-paths, 89,871,734 D4 and 17,141,390 F4 pivot subtractions, maximum pivot support 21 and5. The fine parent at t=2 has A3=11,135, D3=5019,D4=53,675,F4=47,560; t=3 has A3=54,765,D3=17,964,D4=295,275,F4=258,475. Thus both full parents have integral H3=Z (the common detector splits off the primitive class), with no additional invisible classes at these sizes.

## Exact counts and conjectural rank polynomials

Since arc tests depend only on coarse position and order/equality of fine labels, choose the distinct fine labels and then choose an order pattern of occurrences. Counts A3(t), A4(t) are therefore polynomials of degree at most 4,5, respectively. Interpolating the verified first values (starting at t0 with no vertices) gives exact for all t:
```
A3(t)=t(752t³+147t²−164t+21)/3
A4(t)=t(18887t⁴+13220t³−11135t²+2140t−132)/30.
```
The ranks D3,D4,F4 fit degree3,4,4 polynomials at t1..7:
```
D3(t)=(1003t³−426t²+44t−3)/3
D4(t)=(8853t⁴−5507t³+1023t²−61t+6)/6
F4(t)=t(7349t³−3795t²+499t−15)/6.
```
These three rank formulas are **conjectural for t≥8**, not proved by the polynomial fitting. Their finite-difference Newton coefficients at t=1 are respectively (206,1929,3728,2006), (719,16209,63102,83023,35412), (673,14192,53818,69695,29396). This suggests an anchored ordered-index decomposition, because all are nonnegative integer coefficients of binomial(t−1,k), but no such basis is yet established. Crucially A3−D3−D4+F4 is identically zero for these candidate rank polynomials. A proof of their exactness (or a more direct relative contraction) would settle all t, whereas interpolation alone does not.

## Standalone signed C++17 replay

The implementation streams path columns; assigns dense row identifiers in first encounter order; uses maximal assigned index for elimination. This is the efficient and independently verified ordering from the peer t≤4 proof (lexicographic leading-index order can be far slower and an arbitrary row-degree order can encounter nonunit pivots). Usage `./finefast 7 3` for deletion of coarse labels 0 and1; `./finefast 3 0` for full board. The full and forbidden projection rows use the same assigned index. Repeated adjacent vertices in any face give zero, not arbitrary repeated labels.

```cpp
#include<bits/stdc++.h>
using namespace std;
struct Rank{
 vector<vector<pair<int,int>>> p; long long rank=0,maxfill=0,additions=0,maxcoeff=0;
 Rank(int m):p(m){}
 void add(vector<pair<int,int>> w){sort(w.begin(),w.end(),greater<pair<int,int>>());vector<pair<int,int>> v;for(int i=0;i<(int)w.size();){int j=i+1,s=w[i].second;while(j<(int)w.size()&&w[j].first==w[i].first)s+=w[j++].second;if(s)v.push_back({w[i].first,s});i=j;}
 while(!v.empty()){int pos=v[0].first,a=v[0].second;auto &q=p[pos];if(q.empty()){if(abs(a)!=1){cerr<<"NONUNIT "<<a<<" pivot "<<pos<<" rank "<<rank<<endl;exit(2);}if(a<0)for(auto &r:v)r.second=-r.second;rank++;maxfill=max(maxfill,(long long)v.size());q.swap(v);return;}
 vector<pair<int,int>> z;z.reserve(v.size()+q.size());size_t i=0,j=0;while(i<v.size()||j<q.size()){int k,s;if(j==q.size()||(i<v.size()&&v[i].first>q[j].first)){k=v[i].first;s=v[i++].second;}else if(i==v.size()||q[j].first>v[i].first){k=q[j].first;s=-a*q[j++].second;}else{k=v[i].first;s=v[i++].second-a*q[j++].second;}if(s)z.push_back({k,s});maxcoeff=max(maxcoeff,(long long)abs(s));if(abs(s)>10000000){cerr<<"coeff too large";exit(3);}}v.swap(z);additions++;}}
};
int t,N,n;vector<int> C,I;vector<vector<int>> E;vector<int> P;
bool edge(int x,int y){if(x==y)return false;int a=C[x],b=C[y],i=I[x],j=I[y];if(a==b)return i<j;if((a<5)==(b<5)){int d=(b-a+5)%5;return a<5?(d==1||d==2):(d==3||d==4);}if(a<5)return a!=b-5||i!=j;return a-5==b&&i==j;}
vector<int> idx; int at=0;
int enc(vector<int>&q){int r=0;for(int x:q)r=r*n+x;if(idx[r]<0)idx[r]=at++;return idx[r];}
void calc(int k,Rank& D,Rank* F,long long&cnt){
 function<void()> go=[&](){if((int)P.size()==k){cnt++;vector<pair<int,int>> v,f;for(int j=0;j<k;j++){vector<int> q;for(int i=0;i<k;i++)if(i!=j)q.push_back(P[i]);bool reg=1,allowed=1;for(int i=1;i<(int)q.size();i++){if(q[i-1]==q[i])reg=0;if(!edge(q[i-1],q[i]))allowed=0;}if(!reg)continue;int r=enc(q);v.push_back({r,j%2?-1:1});if(!allowed)f.push_back({r,j%2?-1:1});}D.add(v);if(F)F->add(f);return;}if(P.empty()){for(int x=0;x<n;x++){P.push_back(x);go();P.pop_back();}}else for(int x:E[P.back()]){P.push_back(x);go();P.pop_back();}};go();
}
int main(int argc,char**argv){t=atoi(argv[1]);int del=atoi(argv[2]);for(int a=0;a<10;a++)if(!(del>>a&1))for(int i=0;i<t;i++){C.push_back(a);I.push_back(i);}n=C.size();E.resize(n);for(int i=0;i<n;i++)for(int j=0;j<n;j++)if(edge(i,j))E[i].push_back(j);
 long long A3=0,A4=0;idx.assign(n*n*n,-1);Rank D3(n*n*n);calc(4,D3,nullptr,A3);cerr<<"D3 "<<A3<<" "<<D3.rank<<" fill "<<D3.maxfill<<endl;idx.assign(n*n*n*n,-1);at=0;Rank D4(n*n*n*n),F4(n*n*n*n);calc(5,D4,&F4,A4);cout<<t<<" "<<del<<" n "<<n<<" A3 "<<A3<<" A4 "<<A4<<" D3 "<<D3.rank<<" D4 "<<D4.rank<<" F4 "<<F4.rank<<" H3 "<<A3-D3.rank-D4.rank+F4.rank<<" maxfills "<<D4.maxfill<<" "<<F4.maxfill<<" adds "<<D4.additions<<" "<<F4.additions<<endl;
}

```

Archive roots: [relative deletion acyclicity](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753), [zero inclusion versus zero homology](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9), [order-seven Paley exception](https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9). These are actual finite fine-card calculations, not a claim the coarse detector completely captures all t.
