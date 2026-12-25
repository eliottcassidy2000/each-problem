# Transfer 373 — S315c3: exact double-blind census and an asymmetric strong wrapper

Source [THM-918 / HYP-7096, Klein S315c3](https://github.com/eliottcassidy2000/math/commit/a07beb5d99f54cc9d35bc1b203bfd4392cc11b1e). The archived coning tower proved both tree-vector collapse laws and predicted complete skew moment propagation. It left open the total n=8 invisible census and non-cone witnesses. This transfer settles the finite census through n=9 and constructs nonconverse strong examples at every n≥12. No theorem of full graph reconstruction.

## 1. The missing moment sequence is determined by adjacency alone

Use K=A^T−A, P(z)=det(zI−A), Q(z)=det(zI−K), R(z)=1^T adj(zI−K)1. By the rank-one determinant lemma,
```
Q(z)+R(z)=2^n(-1)^n P(−(z+1)/2),
Q(z)−R(z)=2^n P((z−1)/2).
```
The first follows from K=J−I−2A and the second uses A−J=−I−A^T. Their sum gives transfer 372's skew redundancy, their difference gives R. Thus the complete generating function R(z)/Q(z) of 1^T K^j 1 (Laurent at infinity) is already determined by P. This proves HYP-7096 at every order, not just up the cone tower. Since adding source/sink multiplies P by z, the entire d-moment sequence of the new ruler is automatically known.

## 2. Exhaustive isomorphism-class census (not labeled sampling)

The panels below all contain cpA, cpL, and H; cpK is redundant. Panel 1 adds sorted directed in-tree counts; panel 2 adds sorted out-tree counts; panel 3 adds the characteristic polynomial of the converse out-Laplacian; panel 4 further adds the sorted per-vertex triples (outdegree,tau_in,tau_out). Counts are unordered pairs of *distinct isomorphism classes*, not group counts.

| order | classes | panel 0 | panel 1 | panel 2 | panel 3 | panel 4 | strong pairs in panel 4 |
|---|---:|---:|---:|---:|---:|---:|---:|
|6|56|4|0|0|0|0|0|
|7|456|27|4|0|0|0|0|
|8|6880|265|27|4|4|4|0|
|9|191536|2693|277|35|35|35|8|

At order 8 there are exactly 27 panel-1 blind pairs, all with at least a source or sink, and exactly four panel-4 blind pairs. Those four are precisely the suspensions (one source, one sink) of the four order-6 equal-H deep ties. At order 9, the 35 panel-4 blind pairs consist of exactly 27 suspensions of the order-7 equal-H deep ties, plus eight strongly connected **module-free** pairs. All eight are converse pairs, no nonconverse strong blind pair at n≤9. All eight have equal Hamilton and full cover vectors and adjacency deletion polynomial decks, as expected for converse pairs. Each is distinguished by the unmarked *induced Laplacian* deletion polynomial deck. The order-8 four actually tie on the unmarked adjacency **and induced-Laplacian** deletion polynomial decks separately (not a claim that the full isomorphism decks agree).

Canonical masks use ascending vertex outdegrees, then the least edge-bit integer within score ties by enumerating within-score permutations, bits in lexicographic (i,j), i<j, 1 means i→j. Every n-class arises by deleting a vertex and reattaching it to one of the previous canonical representatives in all 2^(n−1) ways; sorting degrees is canonical and the residual enumeration is complete. Therefore every class appears exactly once. For the count of suspension pairs, adding both extremes preserves cpA/cpL/H, collapses both tree vectors; the (converse L) and joint tree additions are verified by the census. At order 8 four masks are:
```
8408064,592128; 12599808,98432; 8421888,598144; 8406016,590080.
```
The strong order-nine eight:
```
314106418,305426516 (H=3027)
307785772,305721394 (3039)
311779668,307556426 (3039)
444076684,307827362 (2779)
2797080101,2790855465 (2805)
2727873080,2723713336 (2799)
17624704387,4884437317 (2585)
18625143442,18560100490 (2655)
```
Exact arithmetic: Faddeev–LeVerrier coefficients, Bareiss cofactor determinants, subset Hamilton DP. Intermediate values within signed 64-bit for n≤9 (matrix powers have entries ≤8^9 times small coefficient sums, cofactor determinant minors bounded by Hadamard, Bareiss products fit; all exact divisions asserted). Known class counts recovered independently by canonical augmentation.

## 3. Strong nonconverse collision: close the cone with *asymmetric* ports

For core T on n sites define W_(a,b)(T) as three cyclic shores T→X_a→Y_b→T with X,Y transitive and nonempty. This is strongly connected regardless of core. The core's tree response polynomial is the **named** row
```
C_T(z)=1^T adj(zI+L_T).
```
Its normalized resolvent is C_T(z)/det(zI+L_T). If the weight vectors rooted at T,X,Y are t,u,v (row vectors), the left null equation is t(L_T+aI)=(sum v)1^T: hence t=(sum v) C_T(a)/det(aI+L_T). Also a sum t=b sum u=n sum v by summing the stationarity equations over each shore. The relative masses are therefore universal. The sum of all rooted tree counts is the coefficient of z in det(zI+L_W), which is determined by the core Laplacian polynomial and the port sizes: the subspace spanned by the constant vector in T and every coordinate of X,Y is invariant under L_W, with quotient on T equal to L_T+aI modulo its constant direction. Hence the named port weights are universal too (solve the transitive-block triangular left null equations with constant inflow). The same argument for the converse uses shift b and C_(T^op)(b).

In the special case b=1, the cofactor deleting y is D=a! det(L_T+aI), because the remaining shifted transitive X block has diagonal a,a−1,…,1. Then
```
t=a! C_T(a),   tau_y=D,
tau_(X_i)=(nD/a)(a+1)/[(a−i+1)(a−i+2)],  i=1..a.
```
The last formula follows recursively from incoming core mass nD/a and all earlier X weights. Exact checks on 60 random cores/port sizes.

Crucial additional finite discovery: **all eight order-9 strong pairs have equal joint multisets of (outdegree, C_T(z)_i, C_(T^op)(z)_i)** as entire integer coefficient vectors. Compute C through Faddeev's adjugate recurrence (not evaluations at a few z). Therefore one matching of their core vertices preserves both shifted responses at *every* positive a,b. In particular our first pair, masks 314106418 and 305426516, gives strong identical parent scores, both named tree vectors up to a common labeling, both Laplacian spectra, A and K spectra, and full cover counts at every W_(a,1), a≥2. This follows from the preceding transfer, not an extrapolation from the samples.

Adjacency and full cover statement: the core pair is converse, so every induced subset card has equal adjacency polynomial and cover counts under the converse bijection. Its scalar resolvent 1^T(zI−A)^−1 1 is also unchanged by transpose. For cyclic uniform shores the Schur complement determinant depends only on each block's determinant and scalar resolvent; explicitly P_T P_X P_Y (1−R_T R_X R_Y). This also works with empty blocks (R_empty=0). For covers, cut every cross-shore arc; the restriction is a cover in each shore. Reconnection count of paths in a directed cyclic shore graph depends only on the numbers of component paths (each path has its own marked ends, but all exterior arcs are uniform). It is independent of internal orientations, and cycles in the reconnection pattern are excluded. Thus all induced-card multidecks of the joint (A/K/cover vector) match at every cardinality. Not claiming induced Laplacian decks match.

Nonisomorphism follows from the unique outdegree-one vertex, the last X vertex: it beats y only, so y is intrinsically identified, and its in-neighborhood is precisely X. The remaining core is intrinsic, and the two cores are nonisomorphic. Since the new order is N=10+a, the largest score is max(9,a+5)<N−2=a+8 for a≥2, but a vertex of score 1 always exists: the converse has score N−2, so neither board is isomorphic to the other's converse. Thus nonconverse strong blind pairs at EVERY N≥12, stronger than the earlier order≥20 construction for this panel. The construction contains modules; smallest nonconverse strong order is narrowed to 10, 11, or 12, not resolved. For a=2 (N=12) H=136581 in both, exact full cover equality and both parent Laplacian and adjacency spectra/joint score-tree vector equality replayed. At a=4 (N=14) exact joint and spectral checks passed.

## Archive triangulation and next test

* [Numerology 8 / Pell selector](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/07-reflections/square-triangular-pell-pythagorean-clock-compiler-synthesis-codex-20260812.md): the sparse Pell state is lossless before the consumer forgets labels. Here *any n distinct positive shifts*, including Pell-selected shifts, determine a response polynomial of degree≤n−1 if the same vertex correspondence is retained; independent multiset matchings do not justify that interpolation.
* [Zeckendorf active seam ribbon](https://github.com/eliottcassidy2000/math/blob/8f462100a6712986ba7f7688e99b6a9f5e5261e0/05-knowledge/results/zeckendorf_aliquot_permutohedron7_20261130/README.md) has a strongly connected carrier with a product only at one evaluation. Our wrapper instead preserves the full cover polynomial by retaining its cut paths and endpoint attachments. Question: can a prime ribbon preserve C_T(z) without spectator modules?
* [Frobenius smaller proper-orbit register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/dedekind-positive-small-orbit-register.md), linked [math source](https://github.com/eliottcassidy2000/math/commit/1c5986de470592950b8f70a978c6b52fd6e3d167): all proper-orbit character reads must span the needed register, just as response interpolation needs the same label across shifts. This is a finite analogue, no analytic implication. The [abstract-structures marked row-deck completion](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-row-deck-completion/archive-notes.md) suggests testing the simultaneous complement rather than comparing a scalar cofactor.
* Peer [nonfactorization of arc-flip chain](https://github.com/eliottcassidy2000/each-problem/commit/82597186f8a5695af95035d5df823ccc84c79f52): preservation of spectral factors is not a genuine product decomposition of labeled physical states. Our two-shore mark is precisely an information seam that the scalar spectrum misses. Next test: prime and nonconverse at n=10/11, or a module-breaking attachment retaining the named shifted-response vectors.

## Replays

C++17 exact canonical census (n≤9).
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
int main(){set<ull> old{0};for(int n=2;n<=9;n++){set<ull> next;for(auto b:old){auto a=decode(b,n-1);for(int s=0;s<(1<<(n-1));s++){auto c=a;c.push_back(s);for(int i=0;i<n-1;i++)if(!(s>>i&1))c[i]|=1<<(n-1);next.insert(canon(c));}}old=move(next);cout<<"n="<<n<<" classes="<<old.size()<<"\n";if(n>=6){vector<Rec>rs;for(auto b:old)rs.push_back(rec(b,n));for(int k=0;k<=4;k++)report(rs,k);}}}

```
Python/SymPy founder inspection, port formulas, full polynomial equality. 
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
pairs=[(314106418,305426516),(307785772,305721394),(311779668,307556426),(444076684,307827362),(2797080101,2790855465),(2727873080,2723713336),(17624704387,4884437317),(18625143442,18560100490)]
for x,y in pairs:
 a,b=decode(x,9),decode(y,9)
 c,d=covers(a),covers(b);ss,tt=stats(a),stats(b)
 assert all(ss[2]) and all(tt[2])
 print(x,y,'H',c[1],d[1],'conv',keyed(a.T)==keyed(b),'modules',len(modules(a)),len(modules(b)),'covers equal',c==d,'delta',[int(u-v) for u,v in zip(c,d)],'Adeck',deck(a,0)==deck(b,0),'Ldeck',deck(a,1)==deck(b,1),'score',ss[3],'tau',ss[2],flush=True)
import random
def Lap(A):return S.diag(*[sum(A.row(i)) for i in range(A.rows)])-A
def wrap(A,a,b=1):
 n=A.rows;W=S.zeros(n+a+b);W[:n,:n]=A
 for i in range(n):
  for j in range(n,n+a):W[i,j]=1
 for i in range(n,n+a):
  for j in range(i+1,n+a+b):W[i,j]=1
 for i in range(n+a,n+a+b):
  for j in range(n):W[i,j]=1
  for j in range(i+1,n+a+b):W[i,j]=1
 return W
def tau(A):
 L=Lap(A);return [L.minor_submatrix(i,i).det() for i in range(A.rows)]
def predicted(A,a):
 n=A.rows;R=Lap(A)+a*S.eye(n);D=R.det()*S.factorial(a); r=list((S.ones(1,n)*R.adjugate())*S.factorial(a));s=S.Rational(n,a)*D
 x=[s*(a+1)/((a-i+1)*(a-i+2)) for i in range(1,a+1)]
 return r+x+[D]
r=random.Random(373)
for j in range(60):
 n=r.randint(1,6);A=decode(r.randrange(1<<(n*(n-1)//2)),n);a=r.randint(1,4)
 assert tau(wrap(A,a))==predicted(A,a)
 print('',end='')
print('60 exact wrapper-vector checks')
pairs=[(314106418,305426516),(307785772,305721394),(311779668,307556426),(444076684,307827362),(2797080101,2790855465),(2727873080,2723713336),(17624704387,4884437317),(18625143442,18560100490)]
for a in range(1,5):
 ties=0
 for x,y in pairs:
  X,Y=decode(x,9),decode(y,9)
  ties+=sorted(predicted(X,a))==sorted(predicted(Y,a))
 print('a',a,'in-vector ties',ties)
def lap(A):return S.diag(*[sum(A.row(i)) for i in range(A.rows)])-A
def resp(A):
 L=-lap(A);c=L.charpoly().all_coeffs();v=S.ones(1,A.rows);V=[list(v)]
 for k in range(1,A.rows):
  v=v*L+c[k]*S.ones(1,A.rows);V.append(list(v))
 return list(map(tuple,zip(*V)))
def joint(A):
 return sorted((sum(A.row(i)),a,b) for i,(a,b) in enumerate(zip(resp(A),resp(A.T))))
pairs=[(314106418,305426516),(307785772,305721394),(311779668,307556426),(444076684,307827362),(2797080101,2790855465),(2727873080,2723713336),(17624704387,4884437317),(18625143442,18560100490)]
for x,y in pairs:
 A,B=decode(x,9),decode(y,9)
 print(x,y,'in-poly',sorted(resp(A))==sorted(resp(B)),'joint-poly',joint(A)==joint(B))

```
