# All-t integral vanishing of the ten exceptional sparse prime ladder cards

This **closes the all-t fine-board question**, not merely the common detector. It upgrades [finite t≤7 ranks](https://github.com/eliottcassidy2000/each-problem/commit/8ce9b1ebd96ffedd371a3d141062a94a2a6e954a), [the user's ten exceptional cards](https://github.com/eliottcassidy2000/each-problem/commit/6645e2191f2681c6efaa206e2fc41d292e332892), and the earlier independent fine-card unit-pivot computations. The new ingredient is **support-preserving anchored elimination**, checked on at most six fine indices, followed by an exact embedding induction which covers every t, not polynomial extrapolation.

Let T_t be the sparse-return prime ladder: cyclic A coarse labels 0..4, B opposite, each fiber labelled k=0,...,t−1 with both vertical orders increasing. Across shores all A→B except matching backward edges B_(i,k)→A_(i,k). Delete entire adjacent A fibers 0,1. Rotations and converse (including reversed fine order) identify the other nine exceptional cards with this representative.

## Ordered-index basis theorem

Fix fine index 0 as an anchor. The **support** of any path or face is its set of distinct NONZERO fine indices; the anchor is omitted from this set but may occur in the word. An order-preserving injection of index sets fixing 0 preserves all actual arc predicates: comparison inside an individual fiber and equality in a matched pair, as well as coarse arcs. It preserves regularity and whether a face is forbidden.

For each raw boundary matrix, order columns (allowed paths) by increasing size of their support S, then by increasing bitmask of S, then lexicographically by the full vertex word (coarse label first, fine index second). Order rows (raw regular faces, or the forbidden projection) by increasing support SIZE then lexicographic vertex word. Perform integer column elimination, using the **last** nonzero row as the pivot. The finite verifier below checks, whenever a new pivot is installed, both:
1. its signed coefficient is ±1;
2. its row support is EXACTLY the support S of the column currently being processed.

These two properties imply every saved pivot vector has entries supported on subsets of S, since its original column and every subtracted earlier pivot do. (Initially deleting one vertex never enlarges support.) Crucially a pivot of support U can only act on a residual column supported in S∪{0} if U⊆S, and then that pivot itself is supported inside S∪{0}.

Suppose these two properties have been checked on t=K+1, where K is the number of vertices in any input column word (K=4 for D3; K=5 for D4 and F4). They hold for EVERY t as follows.

Process groups S in the prescribed order and within a group process the columns in order. Induct on that entire order. For a group S of size s≤K, restrict to indices U={0}∪S and compress order-preservingly to 0,1,...,s. All columns in that group and all their boundary rows are images of exactly the corresponding local columns and rows, and their relative lex orders are unchanged. Group ordering of subsets is likewise preserved (bitmask comparisons depend on the greatest differing index). By induction, earlier pivots on supports not contained in S cannot occur in this residual column, since their leading row contains an index outside S. Earlier pivots on subset supports and earlier columns of the same group are therefore EXACTLY the compressed calculation's pivots, by the same induction. Each subtraction stays inside the compressed index set and is identical there. The next residual is thus the image of the residual in the checked s+1-index system, and its new pivot (if any) has coefficient ±1 and full support S. This completes the induction. No larger support occurs because a column has K positions.

It follows that the number of pivot rows created at each fixed support size s is independent of the particular subset, giving an exact binomial rank formula. This also proves saturation at every t over Z, rather than just a field rank statement.

## Finite certificate

Replay at t=1..5 for D3, t=1..6 for D4,F4. The table lists new-pivot counts PER support set, independent of t; a **zero** in the largest support is a checked zero, not a missing case.

| support s | D3 | D4 | F4 |
|---:|---:|---:|---:|
|0|206|719|673|
|1|1929|16209|14192|
|2|3728|63102|53818|
|3|2006|83023|69695|
|4|0|35412|29396|
|5|not possible|0|0|

For example t=6 D4 actual per-size counts: 719,81045,631020,830230,177060,0; F4: 673,70960,538180,696950,146980,0. Every pivot was ±1 and every pivot support matched its source group; no support drop. For t=5 D3: 206,7716,22368,8024,0.

The resulting rank formulas, now theorems:
```
D3(t)=(1003t³−426t²+44t−3)/3
D4(t)=(8853t⁴−5507t³+1023t²−61t+6)/6
F4(t)=t(7349t³−3795t²+499t−15)/6.
```
Literal allowed 3path count A3(t)=t(752t³+147t²−164t+21)/3: count by order patterns of at most four distinct indices, as proved in the earlier note (or verify per-support column counts in the same finite script). Direct substitution gives A3−D3−D4+F4=0 identically.

By unit pivot saturation, im D4 is saturated in the raw regular 3word group, and the actual boundary lattice is its intersection with the allowed rows. Thus B3 is saturated in Z3. Rank equality implies B3=Z3 integrally.

**Conclusion: H3=0 for every t≥1 on all ten exceptional fine cards, including no invisible free or torsion class.** In any field the same pivots and ranks certify vanishing. This settles the user's sharp exceptional-card question for this sparse ladder. It does not classify the entire fine parent H3 or the dense ladder.

## Standalone exact replay

Compile C++17, run `./supportelim t 3 4` for D3 and `./supportelim t 3 5` for D4/F4. For each t=1,...,5 and t=1,...,6 respectively check the printed counts divided by binom(t−1,s) give the table. The program fails on a nonunit pivot or support drop; both criteria matter. The finite checks for largest supports were actually run, including t=6 (5,388,984 raw allowed 4paths). The all-t assertion uses the ordered-embedding argument above, not the size of that brute run.

```cpp
#include<bits/stdc++.h>
using namespace std;
int t,n,K,M,del;vector<int>C,I,perm,rowmask;vector<vector<int>> E;
bool edge(int x,int y){if(x==y)return false;int a=C[x],b=C[y],i=I[x],j=I[y];if(a==b)return i<j;if((a<5)==(b<5)){int d=(b-a+5)%5;return a<5?(d==1||d==2):(d==3||d==4);}if(a<5)return a!=b-5||i!=j;return a-5==b&&i==j;}
int enc(vector<int>&q){int r=0;for(int x:q)r=r*n+x;return r;}
struct Rank{vector<vector<pair<int,int>>> p;long long rank=0;vector<int> count;Rank(int M):p(M),count(t){}
 bool add(vector<pair<int,int>> w,int S){sort(w.begin(),w.end(),greater<pair<int,int>>());vector<pair<int,int>> v;for(int i=0;i<(int)w.size();){int j=i+1,s=w[i].second;while(j<(int)w.size()&&w[j].first==w[i].first)s+=w[j++].second;if(s)v.push_back({w[i].first,s});i=j;}
 while(!v.empty()){int pos=v[0].first,a=v[0].second;auto &q=p[pos];if(q.empty()){if(abs(a)!=1){cerr<<"NONUNIT "<<a<<" S "<<S<<" rank "<<rank<<endl;return false;}if(rowmask[pos]!=S){cerr<<"SUPPORT DROP "<<S<<" -> "<<rowmask[pos]<<" rank "<<rank<<endl;return false;}if(a<0)for(auto &r:v)r.second=-r.second;rank++;count[__builtin_popcount(S)]++;q.swap(v);return true;}
 vector<pair<int,int>> z;z.reserve(v.size()+q.size());size_t i=0,j=0;while(i<v.size()||j<q.size()){int k,s;if(j==q.size()||(i<v.size()&&v[i].first>q[j].first)){k=v[i].first;s=v[i++].second;}else if(i==v.size()||q[j].first>v[i].first){k=q[j].first;s=-a*q[j++].second;}else{k=v[i].first;s=v[i++].second-a*q[j++].second;}if(s)z.push_back({k,s});if(abs(s)>10000000)return false;}v.swap(z);}return true;}
};
int main(int argc,char**argv){t=atoi(argv[1]);del=atoi(argv[2]);K=atoi(argv[3]);for(int a=0;a<10;a++)if(!(del>>a&1))for(int i=0;i<t;i++){C.push_back(a);I.push_back(i);}n=C.size();E.resize(n);for(int i=0;i<n;i++)for(int j=0;j<n;j++)if(edge(i,j))E[i].push_back(j);
 M=1;for(int i=0;i<K-1;i++)M*=n;vector<int> ord(M),mask(M);iota(ord.begin(),ord.end(),0);for(int r=0;r<M;r++){int x=r,S=0;for(int j=0;j<K-1;j++){S|=(1<<I[x%n]);x/=n;}mask[r]=S&~1;}
 stable_sort(ord.begin(),ord.end(),[&](int a,int b){return __builtin_popcount(mask[a])<__builtin_popcount(mask[b]);});perm.resize(M);rowmask.resize(M);for(int i=0;i<M;i++){perm[ord[i]]=i;rowmask[i]=mask[ord[i]];}
 Rank D(M),F(M);vector<vector<long long>> P(1<<t);vector<int> q;function<void(int,long long)> go=[&](int S,long long p){if((int)q.size()==K){P[S&~1].push_back(p);return;}if(q.empty()){for(int x=0;x<n;x++){q.push_back(x);go(S|(1<<I[x]),x);q.pop_back();}}else for(int x:E[q.back()]){q.push_back(x);go(S|(1<<I[x]),p*n+x);q.pop_back();}};go(0,0);vector<int> ss(1<<t);iota(ss.begin(),ss.end(),0);stable_sort(ss.begin(),ss.end(),[](int a,int b){return __builtin_popcount(a)<__builtin_popcount(b);});
 for(int S:ss)for(long long p:P[S]){vector<int> w(K);for(int j=K-1;j>=0;j--){w[j]=p%n;p/=n;}vector<pair<int,int>> v,f;for(int j=0;j<K;j++){vector<int> q;for(int i=0;i<K;i++)if(i!=j)q.push_back(w[i]);bool reg=1,allow=1;for(int i=1;i<(int)q.size();i++){if(q[i-1]==q[i])reg=0;if(!edge(q[i-1],q[i]))allow=0;}if(!reg)continue;int r=perm[enc(q)];v.push_back({r,j%2?-1:1});if(!allow)f.push_back({r,j%2?-1:1});}if(!D.add(v,S)){cerr<<"FULL fail t "<<t<<" K "<<K<<"\n";return 2;}if(K==5&&!F.add(f,S)){cerr<<"FORBID fail t "<<t<<" K "<<K<<"\n";return 2;}}
 cout<<"t "<<t<<" K "<<K<<" D "<<D.rank<<" F "<<F.rank<<" Dcounts ";for(int x:D.count)cout<<x<<" ";cout<<" Fcounts ";for(int x:F.count)cout<<x<<" ";cout<<endl;
}

```

Archive roots: [relative deletion acyclicity](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753), [zero inclusion versus zero homology](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9), [order-seven exception](https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9). The anchored support basis is analogous to the [universal anchored local cochain](https://github.com/eliottcassidy2000/each-problem/commit/623bed94cd249ab6a5265929f19941088897bc86), but here it proves exact rank and torsion vanishing, not merely a primitive detector.

## Parent rank-one addendum (same ordered-index certificate)

The same support-preserving verification also succeeds for the **full sparse prime ladder** (deletion mask 0), both vertical orders forward. Run the identical standalone replay with final mask argument 0. At t=5 D3 full support counts by size are (519,18000,50670,17860,0). At t=6, D4 counts (2560,255575,1904850,2443400,512050,0); F4 counts (2360,226000,1657150,2104850,438050,0). No nonunit pivot and no support drop occurred. The above ordered-injection proof applies without change. Thus exact Newton coefficients in binomial(t−1,s) are:

| s | A3 | D3 | D4 | F4 |
|---:|---:|---:|---:|---:|
|0|720|519|2560|2360|
|1|10415|4500|51115|45200|
|2|33215|8445|190485|165715|
|3|38320|4465|244340|210485|
|4|14800|0|102410|87610|
|5|0|0|0|0|

A3 is exact degree≤4 by literal order-pattern counting with anchor (or direct DP through t1..5 gives 720,11135,54765,169930,409750). Rowwise A3−D3−D4+F4 gives (1,0,0,0,0,0), so rank H3=1 exactly for EVERY t. Unit pivots give saturation, hence **H3(T_t;Z)=Z for every t**, with no invisible parent classes. Combining the [common primitive-class prism](https://github.com/eliottcassidy2000/math/commit/1b6e83aa214363095b5f19547b9ea34ed625eac0), [the exact 2t detector boundary](https://github.com/eliottcassidy2000/each-problem/commit/6645e2191f2681c6efaa206e2fc41d292e332892), and this proof: all deletion images with fewer than 2t vertices deleted are onto; at exactly 2t every nonexceptional card maps onto and the ten exceptional cards have *zero entire integral H3*. This strengthens the module-free counterexample family to rank-one parents. It does not assert the homology groups of every nonexceptional fine deletion card are rank one.
