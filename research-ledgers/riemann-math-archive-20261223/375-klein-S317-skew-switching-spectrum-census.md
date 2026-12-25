# Transfer 375 — S317: skew spectral collapse beyond switching, with all-order strong collisions

Source [Klein S317, THM-931, OEIS draft and cascade formalization](https://github.com/eliottcassidy2000/math/commit/4dd8d1a690cd95b97a79e088b807a2c749116ddb). The source already proves the order-9 parent-panel census described in transfer 373, including the eight chiral pairs; our census was an independent replay. The source reports the cascade, clock table and flip lemmas kernel-checked; no new kernel compilation here. The source's draft spectral sequences stop at 8. This transfer extends the census and separates the skew-spectrum collapse into a true switching quotient and additional loss. No OEIS submission performed, no current absence claim.

## 1. Exact spectra and switching-class counts

K=A^T−A. Switching a subset means diagonal conjugation of K by signs; it preserves its full characteristic polynomial. Converse sends K to −K and preserves this polynomial too (skew spectrum comes in ± pairs, with one zero when n odd). We count switch classes up to ordinary vertex permutation, and then merge with converse; not merely labeled switching orbits.

|n|tournament classes|distinct cpA|distinct cpK|switching classes|merged with converse|
|---:|---:|---:|---:|---:|---:|
|1|1|1|1|1|1|
|2|1|1|1|1|1|
|3|2|2|1|1|1|
|4|4|3|2|2|2|
|5|12|9|2|2|2|
|6|56|28|6|6|6|
|7|456|168|11|12|12|
|8|6880|1523|50|79|69|
|9|191536|34177|183|792|484|
|10|9,733,056 (archived count; not enumerated here)|not computed|2067|19576|10616|

At order 10 the source-cone reduction enumerated only the 191,536 order-nine representatives rather than 98,066,432 full extension candidates: the exact new skew term is 2067. Its largest fiber contains 77 switching classes (40 after merging converse); the unordered collision-pair counts are 183,794 and 48,432, respectively. At order 9 the largest cpK fiber contains 566 distinct cpA polynomials, 28 distinct switching classes, or 15 switching+converse classes. The corresponding number of unordered pairs of distinct switching classes that share cpK is 3097, or 902 after merging converse. At order 8 the numbers are 45 and 25; at order 7 exactly one pair in either model. Thus the first skew collision **beyond all switching and converse** is order seven, not order nine. The source's draft correct 168 distinct cpA at n=7 reconciles its earlier atlas value 152 (116 groups plus 52 singleton classes =168). At n=9 there are 33,225 adjacency tie groups covering 190,584 of the 191,536 classes.

Exact canonical method: for ordinary classes, recursively attach a vertex to every previous class in all 2^(n−1) ways, sort by scores, minimize the edge-mask integer over permutations within each score tie. For switching classes, every board can have any chosen root switched to a source, uniquely up to global sign. The remaining board is on n−1 vertices. Given any board, take the *least ordinary canonical mask of the remaining board over all choices of switched-to-source root*. This is a complete invariant of switching+isomorphism: necessity follows by transporting the root, and sufficiency follows because equal canonical rooted source boards are isomorphic including their source. Enumerate only source cones over all n−1 ordinary classes, take these keys, and merge keys with the key of the converse. No hash collision or floating determinant. In particular cpK(n) can be counted without enumerating all n-vertex tournaments, by taking source cones of the n−1 classes (or even source cones over distinct cpA(n−1) polynomials, since P_cone=zP and THM-924 applies). This is a different target than the archived 98M-extension full parent-panel hunt.

## 2. The first collision has two *strong* adjacency-cospectral representatives

Use outgoing row masks:
```
U=(60,37,72,50,70,84,11)
V=(50,100,57,67,74,88,5)
```
Their common cpA=[1,0,0,-13,-21,-33,-22,-8], cpK=[1,0,21,0,115,0,119,0] (descending). Both are strongly connected and have no ordinary twin pair: no two vertices have identical directions to every outside vertex. Their switch-normalized source-cone base keys in the above canonical bit order are 132 and 260, still distinct modulo converse. Exhaustively normalize at each root and minimize inside degree ties; this also proves the exact order-7 witness. It is not merely a converse pair, unlike the eight strong order-nine pairs in the stronger parent panel.

Their skew vertex-deletion decks are different. Both have 10 of 35 four-subsets with Pfaffian-square 9 and 25 with Pfaffian-square 1 (the fourth coefficient 115=25+9·10). But the sorted vertex incidence counts of these ten marked quartets are [4,4,6,6,6,7,7] and [4,5,5,6,6,7,7]. Since every 4-site principal skew minor is switching-, converse- and permutation-equivariant, this simple incidence multiset is already a proof of inequivalence, independently of canonicalization. It exhibits what cpK's fourth coefficient forgets.

At order 8 we also find two strong, ordinary-twin-free representatives with identical adjacency spectra beyond switching/converse:
```
(150,204,40,209,38,203,21,84)
(104,229,73,146,103,140,168,21)
```
Common cpA=[1,0,0,-18,-37,-66,-62,-38,-10], source-cone base keys 417 and 9985 under the merged switching/converse convention. Direct computation checks inequivalence.

## 3. All higher orders: a strong cyclic seam whose support is intrinsically recognizable under switching

For r≥1 attach a transitive port X_r and singleton y by U→X_r→y→U, and the same to V. Both strong. For any core A put R_A(z)=1^T(zI−A)^−1 1. By walk reciprocity (THM-924) it is determined by cpA. Eliminating the constant rank-one cross blocks in this three-shore cycle gives
```
P_wrapper=P_A P_X P_y (1−R_A R_X R_y),   P_y=z, R_y=1/z.
```
For example expand the determinant by the matrix determinant lemma on the sum of the three rank-one intershore blocks; the small 3×3 transfer has diagonal 1, directed cyclic entries −R_i and determinant 1−product R_i. Thus the two wrapped boards remain adjacency-cospectral and skew-cospectral by THM-924.

To prove permanent inequivalence even under switching and converse, define the switching-twin graph: distinct i,j adjacent if their rows in K restricted away from i,j are proportional by ±1. This property is invariant under diagonal sign switching, relabeling and global reversal. The two cores have no ordinary twins and no universal source/sink. Within the old core, vertices cannot be switching twins in the wrapper: they all have identical directions to the ports so proportionality would have to be +1, contradicting no ordinary twins. Between a core vertex and an X vertex, their opposite directions to y require proportionality −1, which would force the core vertex to beat every other core site, impossible. Between a core vertex and y, directions to X are opposite and proportionality −1 would force a core sink, impossible. Inside the ports, adjacent vertices of the transitive order X are twins (+1); nonconsecutive ones fail due to an intervening X site. The first X site and y are twins (−1) because they see all other X sites oppositely and the whole core oppositely; no other X site twins with y. Therefore the switching-twin graph consists of one path of r+1 vertices (y, first X, second X, …) and seven isolated core vertices. The component with edges is intrinsic, so any switching/reversal equivalence must restrict to one between the original U,V, already impossible.

Combining with the explicit 7- and 8-site pairs yields **strong tournaments with equal ordinary and skew adjacency spectra but inequivalent even after switching and converse for every order n≥7**, and the finite census excludes n≤6 for the skew spectrum alone. The construction has modules, and does not claim tree-vector/cover equality. The number 7 here is the true threshold in this finite-equivalence model, not the Hurwitz genus threshold.

A useful warning: appending just one ordinary sink to the chosen seven-site pair actually makes the two eight-site *switching classes coincide*, although two or more sink sites restore inequivalence by the unique consecutive-twin path. This is why ordinary cone persistence cannot be automatically promoted to switching persistence. The cyclic two-port wrapper avoids that collapse, with exact checks at n=9,10,11,12.

## 4. Cross-index links and test

* [Quartic gauge weight classification](https://github.com/eliottcassidy2000/math/commit/865bf61b3054fef470ebaa1e17116de9aef58170), indexed by [switching holonomy](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/switching-holonomy/archive-notes.md): named four-cycle ratio signs recover gauge information; cpK's scalar fourth coefficient forgets even the distribution of nontrivial four-subsets at named vertices. Test whether the entire per-vertex Pfaffian incidence vector and higher minor decks identify switching classes at order nine.
* [Black-core spectral obstruction](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/05-knowledge/results/order10_prime_types_n11_ledger_spectral_blackcore_20261027/README.md), located through [numerology 7](https://github.com/eliottcassidy2000/numerology/blob/main/7/README.md): the nuclear norm of skew adjacency has strong extremal discrimination but any two cospectral witnesses share it exactly. The unique switching-twin path can preserve the hidden core even as this norm is unchanged between the two boards. The nuclear norm alone cannot read the marked repair.
* [Hidden composition 4+7=5+6](https://github.com/eliottcassidy2000/math/blob/2a8fcbd9d75eca4a1c1be108161625983c079918/05-knowledge/results/hidden_compositions_5_6_7_eleven_20261113/README.md): ordinal decompositions share scalar H products, whereas the cyclic wrapper shares the whole characteristic polynomial without sharing the gauge class. The [marked permutation-bank translation](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/permutation-bank-and-palette-contrasts.md) similarly has a marked inverse but an unmarked spectral norm that forgets character names. No GRH deduction.
* Peer [heat trace denominator](https://github.com/eliottcassidy2000/each-problem/commit/4309113f48582ad0f3d9c89456e3df72998cd840): an exact scalar algebraic read is still weaker than a named state; our switch-normalization gives an explicit physical graph certificate of what is lost. The next question is whether minimum entropy of named Pfaffian reads distinguishes these new fibers.

## Replays

Exact C++17 census through n=9:
```cpp
#include <bits/stdc++.h>
using namespace std; using ll=long long; using ull=unsigned long long;
using V=vector<ll>; using M=vector<vector<ll>>;
vector<int> decode(ull b,int n){vector<int>a(n);int k=0;for(int i=0;i<n;i++)for(int j=i+1;j<n;j++,k++){if((b>>k)&1)a[i]|=1<<j;else a[j]|=1<<i;}return a;}
ull encode(const vector<int>&a,const vector<int>&p){ull b=0;int k=0,n=p.size();for(int i=0;i<n;i++)for(int j=i+1;j<n;j++,k++)b|=ull((a[p[i]]>>p[j])&1)<<k;return b;}
ull canon(const vector<int>&a){int n=a.size();vector<int>p(n);iota(p.begin(),p.end(),0);sort(p.begin(),p.end(),[&](int i,int j){return pair(__builtin_popcount((unsigned)a[i]),i)<pair(__builtin_popcount((unsigned)a[j]),j);});vector<pair<int,int>>blocks;for(int l=0,r;l<n;l=r){r=l+1;while(r<n&&__builtin_popcount((unsigned)a[p[r]])==__builtin_popcount((unsigned)a[p[l]]))r++;blocks.push_back({l,r});}ull best=ULLONG_MAX;function<void(int)> go=[&](int z){if(z==(int)blocks.size()){best=min(best,encode(a,p));return;}auto[l,r]=blocks[z];do{go(z+1);}while(next_permutation(p.begin()+l,p.begin()+r));};go(0);return best;}
M adj(const vector<int>&a){int n=a.size();M x(n,V(n));for(int i=0;i<n;i++)for(int j=0;j<n;j++)x[i][j]=(a[i]>>j)&1;return x;}
M trans(M a){for(int i=0;i<(int)a.size();i++)for(int j=i+1;j<(int)a.size();j++)swap(a[i][j],a[j][i]);return a;}
M lap(M a){int n=a.size();for(int i=0;i<n;i++){ll d=accumulate(a[i].begin(),a[i].end(),0LL);for(int j=0;j<n;j++)a[i][j]=-a[i][j];a[i][i]=d;}return a;}
V cp(M a){int n=a.size();M b(n,V(n));for(int i=0;i<n;i++)b[i][i]=1;V c{1};for(int k=1;k<=n;k++){M d(n,V(n));for(int i=0;i<n;i++)for(int j=0;j<n;j++)for(int l=0;l<n;l++)d[i][j]+=a[i][l]*b[l][j];ll t=0;for(int i=0;i<n;i++)t+=d[i][i];assert(t%k==0);c.push_back(-t/k);for(int i=0;i<n;i++)d[i][i]+=c.back();b=move(d);}return c;}
ll det(M a){int n=a.size();if(n==0)return 1;ll sg=1,pr=1;for(int k=0;k<n-1;k++){int p=k;while(p<n&&!a[p][k])p++;if(p==n)return 0;if(p!=k){swap(a[p],a[k]);sg=-sg;}for(int i=k+1;i<n;i++)for(int j=k+1;j<n;j++){ll v=a[i][j]*a[k][k]-a[i][k]*a[k][j];assert(v%pr==0);a[i][j]=v/pr;}pr=a[k][k];}return sg*a[n-1][n-1];}
V tau(M a){int n=a.size();V t;for(int r=0;r<n;r++){M b;for(int i=0;i<n;i++)if(i!=r){V row;for(int j=0;j<n;j++)if(j!=r)row.push_back(a[i][j]);b.push_back(row);}t.push_back(det(b));}return t;}
ll ham(vector<int>a){int n=a.size();vector<V>d(1<<n,V(n));for(int i=0;i<n;i++)d[1<<i][i]=1;for(int m=1;m<(1<<n);m++)for(int i=0;i<n;i++)if(d[m][i])for(int s=a[i]&~m;s;s&=s-1){int j=__builtin_ctz((unsigned)s);d[m|1<<j][j]+=d[m][i];}return accumulate(d.back().begin(),d.back().end(),0LL);}
void cat(V&v,const V&w){v.insert(v.end(),w.begin(),w.end());}
struct Rec{ull b; V a,l,lo,ti,to,score,joint;ll h;int src,snk;bool strong;};
Rec rec(ull b,int n){auto a=decode(b,n);M A=adj(a),L=lap(A),O=lap(trans(A));Rec r{b,cp(A),cp(L),cp(O),tau(L),tau(O),{}, {},ham(a),0,0,true};vector<array<ll,3>> j;for(int i=0;i<n;i++){int d=__builtin_popcount((unsigned)a[i]);r.score.push_back(d);r.src+=d==n-1;r.snk+=d==0;r.strong&=r.ti[i]>0;j.push_back({d,r.ti[i],r.to[i]});}sort(j.begin(),j.end());for(auto x:j)for(auto t:x)r.joint.push_back(t);sort(r.score.begin(),r.score.end());sort(r.ti.begin(),r.ti.end());sort(r.to.begin(),r.to.end());return r;}
void report(const vector<Rec>&r,int keytype){map<V,vector<int>>grp;for(int i=0;i<(int)r.size();i++){auto&x=r[i];V key=x.a;cat(key,x.l);key.push_back(x.h);if(keytype>=1)cat(key,x.ti);if(keytype>=2)cat(key,x.to);if(keytype>=3)cat(key,x.lo);if(keytype>=4)cat(key,x.joint);grp[key].push_back(i);}ll pairs=0,groups=0,strong=0,anycone=0,neither=0;vector<pair<ull,ull>>w;for(auto&[k,g]:grp)if(g.size()>1){groups++;for(int i=0;i<(int)g.size();i++)for(int j=0;j<i;j++){auto&a=r[g[i]];auto&b=r[g[j]];pairs++;strong+=a.strong&&b.strong;anycone+=(a.src||a.snk||b.src||b.snk);neither+=!(a.src||a.snk||b.src||b.snk);if(keytype>=2)w.push_back({a.b,b.b});}}cout<<"panel "<<keytype<<" groups "<<groups<<" pairs "<<pairs<<" both strong "<<strong<<" either cone "<<anycone<<" neither cone "<<neither<<"\n";if(keytype>=2)for(auto[a,b]:w)cout<<a<<","<<b<<" ";cout<<"\n";}
V skew(const vector<int>&a){M A=adj(a),K=trans(A);for(int i=0;i<(int)A.size();i++)for(int j=0;j<(int)A.size();j++)K[i][j]-=A[i][j];return cp(K);}
ull switchkey(const vector<int>&a){int n=a.size();ull best=ULLONG_MAX;for(int r=0;r<n;r++){vector<int>u;for(int i=0;i<n;i++)if(i!=r)u.push_back(i);vector<int>b(n-1);for(int i=0;i<n-1;i++)for(int j=i+1;j<n-1;j++){int v=u[i],w=u[j];int x=(a[v]>>w&1)^((a[r]>>v&1)!=(a[r]>>w&1));if(x)b[i]|=1<<j;else b[j]|=1<<i;}best=min(best,canon(b));}return best;}
int main(){set<ull> old{0};for(int n=1;n<=9;n++){if(n>1){set<ull> next;for(auto b:old){auto a=decode(b,n-1);for(int s=0;s<(1<<(n-1));s++){auto c=a;c.push_back(s);for(int i=0;i<n-1;i++)if(!(s>>i&1))c[i]|=1<<(n-1);next.insert(canon(c));}}// switching classes from source cones of all previous reps
map<V,set<ull>> skSw;set<ull> allSw;
for(auto b:old){auto a=decode(b,n-1);a.push_back((1<<(n-1))-1);auto k=switchkey(a);skSw[skew(a)].insert(k);allSw.insert(k);}
int swmax=0;ll swpairs=0;ull sw1=0,sw2=0;for(auto&[k,g]:skSw){int d=g.size();if(d>swmax){swmax=d;sw1=*g.begin();sw2=*g.rbegin();}swpairs+=ll(d)*(d-1)/2;}
cout<<"n="<<n<<" switching="<<allSw.size()<<" skewSwitch="<<skSw.size()<<" swMax="<<swmax<<" swPairs="<<swpairs<<" coneBases="<<sw1<<","<<sw2<<"\n";
old=move(next);}
map<V,set<V>> bins;map<V,int> Agroup;set<V> Ks;for(auto b:old){auto a=decode(b,n);V A=cp(adj(a)),K=skew(a);Agroup[A]++;Ks.insert(K);bins[K].insert(A);}int maxf=0,Atie=0,classesAtie=0;ll Apairs=0;for(auto&[k,g]:bins)maxf=max(maxf,(int)g.size());for(auto&[a,m]:Agroup)if(m>1){Atie++;classesAtie+=m;Apairs+=ll(m)*(m-1)/2;}cout<<"classes="<<old.size()<<" cpA="<<Agroup.size()<<" cpK="<<Ks.size()<<" largestAperK="<<maxf<<" A-tie groups="<<Atie<<" tied classes="<<classesAtie<<" A-pairs="<<Apairs<<"\n"<<flush;}}

```
For the converse-merged census substitute the following main:
```cpp
int main(){set<ull> old{0}; for(int n=2;n<=9;n++){map<V,set<ull>> skSw;set<ull> allSw;for(auto b:old){auto a=decode(b,n-1);a.push_back((1<<(n-1))-1);auto k=switchkey(a);for(auto &r:a)r^=(1<<n)-1;for(int i=0;i<n;i++)a[i]^=1<<i;auto t=switchkey(a);k=min(k,t);skSw[skew(a)].insert(k);allSw.insert(k);}
int mx=0;ll pairs=0;ull a=0,b=0;for(auto &[k,g]:skSw){int d=g.size();if(d>mx){mx=d;a=*g.begin();b=*g.rbegin();}pairs+=ll(d)*(d-1)/2;}cout<<n<<" mergedSwitch="<<allSw.size()<<" max="<<mx<<" pairs="<<pairs<<" witnessBases="<<a<<","<<b<<"\n"<<flush;
if(n==9)break;set<ull>next;for(auto b:old){auto a=decode(b,n-1);for(int s=0;s<(1<<(n-1));s++){auto c=a;c.push_back(s);for(int i=0;i<n-1;i++)if(!(s>>i&1))c[i]|=1<<(n-1);next.insert(canon(c));}}old=move(next);
}}
```
Exact Python/SymPy witness search and sink-padding test:
```python
import itertools, math
import sympy as S
F=[(156,105,58,480,202,337,389,294,23),(154,108,57,480,202,337,389,294,23)]
def mat(rows):
 return S.Matrix([[(r>>j)&1 for j in range(len(rows))] for r in rows])
def covers(A):
 n=A.rows; h=[[0]*n for _ in range(1<<n)]
 for i in range(n):h[1<<i][i]=1
 for m in range(1,1<<n):
  for i in range(n):
   if h[m][i]:
    for j in range(n):
     if not m>>j&1 and A[i,j]:h[m|1<<j][j]+=h[m][i]
 H=[sum(x) for x in h]
 d=[[0]*(n+1) for _ in H];d[0][0]=1
 for m in range(1,1<<n):
  s=m; b=m&-m
  while s:
   if s&b:
    for k in range(1,n+1):d[m][k]+=H[s]*d[m^s][k-1]
   s=(s-1)&m
 return d[-1]
def comp(a,b):
 c=[0]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):
   for k in range(min(i,j)+1):c[i+j-k]+=x*y*math.comb(i,k)*math.comb(j,k)*math.factorial(k)
 return c
def board(seq):
 blocks=[mat(F[i]) if i in (0,1) else S.zeros(1) for i in seq]+[S.zeros(1),S.zeros(1)]
 ns=[b.rows for b in blocks];starts=[0]+list(itertools.accumulate(ns)); B=S.zeros(starts[-1]);s=len(ns)-2
 for i,b in enumerate(blocks):
  B[starts[i]:starts[i+1],starts[i]:starts[i+1]]=b
  for j in range(i+1,len(ns)):
   if (j<s) or (j==s) or (i==s and j==s+1):
    B[starts[i]:starts[i+1],starts[j]:starts[j+1]]=S.ones(ns[i],ns[j])
   else:B[starts[j]:starts[j+1],starts[i]:starts[i+1]]=S.ones(ns[j],ns[i])
 return B
def stats(A):
 n=A.rows; D=S.diag(*[sum(A.row(i)) for i in range(n)]);L=D-A
 cp=A.charpoly().all_coeffs();K=(A.T-A).charpoly().all_coeffs()
 x=S.Symbol('x');P=A.charpoly(x).as_expr(); expr=S.expand(2**(n-1)*((-1)**n*P.subs(x,-(x+1)/2)+P.subs(x,(x-1)/2)))
 assert S.Poly(expr,x).all_coeffs()==K
 tv=[L.minor_submatrix(i,i).det() for i in range(n)]
 return cp,L.charpoly().all_coeffs(),tv,tuple(D.diagonal())
def aut(A):
 n=A.rows;return sum(all(A[i,j]==A[p[i],p[j]] for i in range(n) for j in range(i+1,n)) for p in itertools.permutations(range(n)))
def decode(m,n):
 A=S.zeros(n);k=0
 for i in range(n):
  for j in range(i+1,n):
   A[i,j]=(m>>k)&1; A[j,i]=1-A[i,j];k+=1
 return A
def keyed(A):
 n=A.rows; deg=[sum(A.row(i)) for i in range(n)]
 blocks=[[i for i in range(n) if deg[i]==d] for d in sorted(set(deg))]
 return min(tuple(int(A[i,j]) for a,i in enumerate(p) for j in p[a+1:]) for pp in itertools.product(*(list(itertools.permutations(b)) for b in blocks)) for p in [sum((list(x) for x in pp),[])])
def modules(A):
 n=A.rows
 return [m for m in range(1,(1<<n)-1) if m.bit_count()>=2 and all(len({A[v,w] for w in range(n) if m>>w&1})==1 for v in range(n) if not m>>v&1)]
def deck(A,kind):
 n=A.rows; out=[]
 for i in range(n):
  B=A.minor_submatrix(i,i); L=S.diag(*[sum(B.row(j)) for j in range(n-1)])-B
  out.append(tuple((B if kind==0 else L).charpoly().all_coeffs()))
 return sorted(out)
def source(A):
 n=A.rows;B=S.zeros(n+1);B[:n,:n]=A;B[n,:n]=S.ones(1,n);return B
def flip(A,s):
 n=A.rows;B=A.copy()
 for i in range(n):
  for j in range(i+1,n):
   if (s>>i&1)!=(s>>j&1):B[i,j],B[j,i]=B[j,i],B[i,j]
 return B
def key(A):
 n=A.rows
 return min(keyed(flip(A,sum(1<<i for i in range(n) if i!=r and A[r,i]==0)).minor_submatrix(r,r)) for r in range(n))
def rowmask(A):
 return tuple(sum(int(A[i,j])<<j for j in range(A.rows)) for i in range(A.rows))
def strong(A):
 n=A.rows
 for i in range(n):
  R={i}
  while True:
   T=R|{j for u in R for j in range(n) if A[u,j]}
   if R==T:break
   R=T
  if len(R)<n:return False
 return True
def twins(A,sw):
 return [(i,j) for i,j in itertools.combinations(range(A.rows),2) if len({int(A[i,k])^int(A[j,k]) for k in range(A.rows) if k not in (i,j)})==1 and (sw or all(A[i,k]==A[j,k] for k in range(A.rows) if k not in (i,j)))]
def pad(A,r):
 n=A.rows;B=S.zeros(n+r);B[:n,:n]=A
 B[:n,n:]=S.ones(n,r)
 for i in range(n,n+r):
  for j in range(i+1,n+r):B[i,j]=1
 return B
A,B=[source(decode(z,6)) for z in (132,260)]
bank=[]
for C in [A,B]:
 P={}
 for s in range(1<<(C.rows-1)):
  D=flip(C,s)
  if strong(D) and not twins(D,False):P[tuple(D.charpoly().all_coeffs())]=(s,D)
 bank.append(P)
print('strong no twin spectra',*[len(P) for P in bank])
p=sorted(bank[0].keys()&bank[1].keys())[0];x,X=bank[0][p];y,Y=bank[1][p]
print('witness',x,y,rowmask(X),rowmask(Y),'cpA',p,'cpK',(X.T-X).charpoly().all_coeffs())
print('key distinct mod converse',min(key(X),key(X.T))!=min(key(Y),key(Y.T)))
for r in [1,2,3,5]:
 U,V=pad(X,r),pad(Y,r)
 assert U.charpoly().all_coeffs()==V.charpoly().all_coeffs()
 print('n',U.rows, 'twins',twins(U,True),twins(V,True),'keys distinct',min(key(U),key(U.T))!=min(key(V),key(V.T)))

```

For order 10 use this replacement main in the same C++ definitions; it enumerates the order-nine representatives and then only source cones.
```cpp
int main(){set<ull> old{0};for(int n=2;n<=9;n++){set<ull>next;for(auto b:old){auto a=decode(b,n-1);for(int s=0;s<(1<<(n-1));s++){auto c=a;c.push_back(s);for(int i=0;i<n-1;i++)if(!(s>>i&1))c[i]|=1<<(n-1);next.insert(canon(c));}}old=move(next);cerr<<n<<" "<<old.size()<<"\n";}
map<V,set<ull>> sc,mc;set<ull> S,M;int c=0;for(auto b:old){auto a=decode(b,9);a.push_back(511);V K=skew(a);ull k=switchkey(a);for(auto &r:a)r^=1023;for(int i=0;i<10;i++)a[i]^=1<<i;ull K2=min(k,switchkey(a));sc[K].insert(k);mc[K].insert(K2);S.insert(k);M.insert(K2);if(++c%20000==0)cerr<<c<<"\n";}
auto report=[](const auto &s){int maxf=0;ll p=0;for(auto &[k,v]:s){maxf=max(maxf,(int)v.size());p+=ll(v.size())*(v.size()-1)/2;}cout<<"maxfiber "<<maxf<<" pairs "<<p<<"\n";};
cout<<"n=10 cpK "<<sc.size()<<" switching "<<S.size()<<" merged "<<M.size()<<"\n";report(sc);report(mc);
}
```
Exact witness and wrapper checks (after the Python definitions above):
```python
A=mat((60,37,72,50,70,84,11));B=mat((50,100,57,67,74,88,5))
for C in (A,B):
    K=C.T-C
    print(sorted(sum(K.extract(I,I).det()==9 for I in itertools.combinations(range(7),4) if i in I) for i in range(7)))
for C,D in [(A,B),(mat((150,204,40,209,38,203,21,84)),mat((104,229,73,146,103,140,168,21)))]:
    assert strong(C) and strong(D) and C.charpoly().all_coeffs()==D.charpoly().all_coeffs()
    assert min(key(C),key(C.T))!=min(key(D),key(D.T))
def wrap(C,r):
    n=C.rows;X=S.zeros(n+r+1);X[:n,:n]=C;X[:n,n:n+r]=S.ones(n,r);X[n+r,:n]=S.ones(1,n)
    for i in range(n,n+r):
        for j in range(i+1,n+r+1):X[i,j]=1
    return X
for r in [1,2,3,4]:
    X,Y=wrap(A,r),wrap(B,r)
    assert strong(X) and strong(Y)
    assert X.charpoly().all_coeffs()==Y.charpoly().all_coeffs()
    assert min(key(X),key(X.T))!=min(key(Y),key(Y.T))
    print(X.rows,twins(X,True),twins(Y,True))
```
