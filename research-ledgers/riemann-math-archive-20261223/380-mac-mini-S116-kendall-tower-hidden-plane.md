# Transfer 380 — Mac-mini S116: the invisible two-plane of the Kendall–Wei tower

[Source session](https://github.com/eliottcassidy2000/math/commit/5e4c2c1c4cf1cdf8fd6c388c89b6bdbe16ddeb39) and [THM-898](https://github.com/eliottcassidy2000/math/blob/5e4c2c1c4cf1cdf8fd6c388c89b6bdbe16ddeb39/01-canon/theorems/THM-898-resistant-31-separator.md): the fourth row-sum iterate and the sorted in-arborescence vector separately split the 35 n=7 pairs resisting the second iterate. The proposed logarithmic tower-depth schedule is tested here. We independently reproduce the source counts and the spectral score-square identity. The new answer is a **rank-defect theorem, first all-depth collisions at 8, and an infinite strong row-unique family**. The archive's j≤5 covering boundary is independently supported by transfer 378; no sixth-row conclusion is asserted (our separate sweep remains pending). No unrestricted LRC14 or Hamilton-count conjecture is resolved.

## 1. Exact observer reduction

For a tournament matrix A of order n let v_j=A^j 1, W=span_R{v_0,...,v_(n−1)}, and r=dim W. The joint tower is the multiset of n row vectors across these columns, not just separate multisets at each power. Cayley–Hamilton means that for cospectral pairs, equality of the joint rows through n−1 is exactly equality at every depth. Fix a common row alignment for A and B with the same tower. Then

> Δ=A−B is skew-symmetric and annihilates W.

Indeed Δv_j=v_(j+1)−v_(j+1)=0; for the last column use the common characteristic polynomial. Skew-symmetry follows from A+Aᵀ=B+Bᵀ=J−I. Hence im Δ⊂W^⊥, and nonzero Δ has even rank ≥2. **If r≥n−1, A=B after alignment.** Thus one missing direction cannot hide a different tournament.

Both W and U=W^⊥ are invariant under A and Aᵀ: W is A-invariant and Aᵀ=J−I−A preserves W since 1∈W. On U, A=−I/2+K_A for a real skew matrix K_A. The same holds for B; they agree identically on W and cospectrality forces K_A,K_B to have the same skew eigenvalue multiset. By real orthogonal normal form there is an orthogonal similarity supported on U that takes A to B and fixes W pointwise. Conversely such a block similarity preserves every marked row-sum column and the spectrum, provided the resulting matrix is a tournament. The complete converse tower is redundant under this alignment, because Aᵀ=J−I−A preserves W and acts there by the same operator as Bᵀ. This is the exact hidden state; it is not general color refinement or arbitrary orthogonal equivalence.

The source's score energy x is indeed spectral: write s=A1, c₃=tr(A³)/3, then Σ s_i²=2 binom(n,3)−2c₃+binom(n,2), and x=4Σs_i²−n(n−1)². That determines gradient energy, not the hidden plane's orientation.

## 2. Rank-two ambiguity is a signed odd tripartite flip

Suppose dim U=2 and A≠B. A nonzero real skew operator on a two-plane is t times its canonical quarter turn; the shared spectrum forces K_B=−K_A (the other option equality). Consequently Δ|U=2K_A has eigenvalues ±i√f, where f is the number of flipped physical arcs: tr(ΔᵀΔ)=2f. The common invisible quadratic characteristic factor is

> X²+X+(1+f)/4.

Since W is spanned by rational vectors, U is rational; the factor is monic rational and divides the monic integer characteristic polynomial. It is integer, so **f≡3 mod4**.

A rank-two skew matrix with entries 0,±1 admits a literal two-column representation. Pick i,j with Δ_ij=1, put u=Δ[:,j], v=Δ[i,:]ᵀ. Then Δ_kl=u_k v_l−v_k u_l (rank two and pivot). All projective nonzero coordinate directions are among (1,0),(0,1),(1,1),(1,−1). The final two cannot both be present since their determinant has magnitude 2. Thus its flip support is complete multipartite on at most three nonzero direction classes, together with zero rows. If there were just two, the condition Δ1=0 balances the plus and minus counts separately in each class. Their sizes would both be even, contrary to f≡3 mod4. There are therefore three directions, and the vector sum constraint forces their signed imbalances to have the same absolute value (choose representatives e₁,e₂,e₁±e₂). Their sizes have common parity. All even again contradict f≡3 mod4, so all three are odd. This classifies the necessary support of a rank-two, codimension-two tower-preserving cospectral flip as a signed complete tripartite graph with odd part sizes. No statement that every such signed pattern has a tournament realization is made.

## 3. Completed census

Use canonical score blocks and append one vertex in every possible out-neighborhood. Every n-class can be obtained from a representative of one of its (n−1)-cards; canonicalization enumerates only permutations within equal sorted-score blocks. Exact characteristic coefficients use Newton identities and exact cofactor determinants use Bareiss elimination (not the floating determinant in the source code). All pair counts below are unordered within an entire spectral class.

| n | classes | spectral classes | cospectral pairs | A² rowsums tie | A³ tie | A⁴ tie | all-power separate tie | full joint tie | sorted in-tree tie | both in/out-tree tie | joint tower + named in/out-tree tie |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|6|56|28|42|0|2|3|0|0|0|0|0|
|7|456|168|718|35|17|8|0|0|8|0|0|
|8|6880|1523|25253|894|239|80|6|6|54|8|0|
|9|191536|34177|1193716|30838|6575|2020|314|314|887|70|4|

At orders ≤5 direct extension data and spectral grouping also give no all-tower pair: order 5 has 12 classes, 9 spectral classes, and can be checked by the same code (adjust the lower size filter; no ambiguity in the tiny case). At n=8 there are six full-tower collisions. All six are strong, nonconverse, rank r=6, with **eight distinct marked tower rows in each tournament**. Thus failure is neither regularity nor a repeated-row ambiguity. In all six the uniquely aligned difference flips exactly 15 arcs on K_(3,3,1) with signed coordinate classes and one spectator, so the common invisible quadratic is X²+X+4. Their integer bitmask representatives under the replay convention are:
```
17928458 17641889
25481506 17371684
25514385 17896460
25522322 17118242
50905537 10617617
84459684 17965208
```
Sorted rooted-tree reads separate all six. At n=9 there are 314 joint-tower pairs, 302 both strong and 286 nonconverse; joint tower plus named in/out-tree vector leaves exactly four, all strong, three nonconverse. These four are:
```
43543265 39383266   regular, tau=27916
169437410 43575522   regular, tau=28072
303392994 171502049  regular, tau=28114
18625143442 18560100490  nonregular converse pair, rank 3
```
The first three each defeat *both* tree directions, with constant score and tree vectors. The third is the previously audited nine-site cospectral Hamilton theta pair (transfer 372). Thus neither the separate depth schedule nor even the combined invariant tower with tree counts can universally classify tournaments. The 8-vertex failure and its rank-two support are distinct new conclusions.

## 4. A strong, row-unique infinite family from the first n=8 pair

Take row masks A=(20,137,98,69,142,27,51,109), B=(66,140,73,49,135,23,58,109), with B aligned by p=(0,3,1,2,6,5,4,7). The seven nonzero coordinate pairs for Δ in this alignment, including spectator, are
```
(0,0), (1,0), (-1,0), (0,1), (1,0), (0,-1), (-1,-1), (0,1).
```
The first site is the spectator (e₀∈kerΔ=W). All common tower rows are distinct. The two eight-site matrices are strong, nonisomorphic and not converse; distinct canonical codes and the census establish this directly. Their spectra agree. For n=9 adjoin an apex receiving only the edge from site 0, and pointing to all others. Its column vectors e₀ and 1−e₀ lie in W. The orthogonal similarity that is identity on W extends by identity on the apex, preserving spectrum and every marked row tower vector because the enlarged Krylov space lies in W⊕R. This remains strong, and the apex has unique maximum score 7, so an isomorphism would restrict to one of the founders. Exact replay also shows all nine resulting tower rows distinct. The minimum score is ≥2, excluding converse equivalence.

For n=8+a+1≥10, put the founders in cyclic relation A→X_a→y→A, where X_a is a transitive block of a≥1 vertices and y is a singleton. This is strong, and again extend the similarity by identity on ports; all new coupling uses 1∈W. Entire common tower columns and spectrum are retained. Recover y as the sole outneighbor of the unique degree-one vertex (the last vertex of X_a), and X_a as the in-neighborhood of y. The remainder is the founder, so the pair is nonisomorphic. For a≥2 the maximum score is at most max(a+5,8)<n−2=a+7, so it cannot be converse to any board with score 1. For a=1 the unique degree-one and degree-eight roles swap under converse, and a converse isomorphism would require the founders to be converse.

All tower rows remain distinct: on the founder block the new k-th column is A^k 1 plus a linear combination of earlier columns, so the first place two original rows differ survives. Scores distinguish different X_a sites and all founder-versus-X_a sites (max X score a, min founder a+2). The y score is 8. If some original site has score 8, its old score d=8−a is in [2,5], hence a∈[3,6]; its second row-sum is at most 5d+ad+a(a+1)/2, strictly less than y's second row-sum 28+8a. If an X_a site has score 8, its second row-sum is 8+1+...+7=36, again strictly less than y's 28+8a≥92 for a≥8. This establishes an infinite all-order n≥8 family of strong nonconverse, nonisomorphic, **fully row-unique** cospectral tournaments that cannot be separated by any depth of the joint two-sided tower. Exact n=8..16 rank replay gives rank n−2 for these examples; no all-n claim of that rank equality is needed for the construction.

## 5. Three archive mechanisms

- [Mixed prime quarter-cost trade](https://github.com/eliottcassidy2000/math/blob/e1642a6dd7aba3a68e06b068203989611121a0fd/research/mixed_prime_quarter_cost_three_axis_trade_20261214.md), via [abstract-structures hidden mixed direction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md): a projected directional quantity can miss the signed trade on the third axis. Here the rank-two difference requires three odd support classes, not just a two-shore sign switch.
- [Eight Frobenius-state minimum](https://github.com/eliottcassidy2000/math/blob/709bc16642a69d8d04cf8daeea9a60d3808b5344/research/quintic-frobenius-fixed-point-moment-budget-26-8-6-5.md) via [numerology 8](https://github.com/eliottcassidy2000/numerology/blob/main/8/README.md): a specified observation is sufficient only for the claimed discrimination problem; eight distinct tournament rows here do not determine their common hidden plane.
- [Permutation bank and palette contrasts](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/permutation-bank-and-palette-contrasts.md): the centered block norm forgets character names and phases, while a marked row retains the named contrast on its arithmetic subspace. Here even all the named Krylov rows remain insufficient off that subspace.

Peer comparison: [The Petersen seven-/eight-deck boundary](https://github.com/eliottcassidy2000/each-problem/commit/0a4b40525953818a9c12f77218bb809fc8454780) retains residual triangle interactions the lower data omit; our first n=8 obstruction is a signed rank-two change of a seven-site support. Also [Petersen ordinary versus marked equality fibers](https://app.slack.com/archives/C0CR5PHT4LR/p1798230486791559?thread_ts=1798068356.969559&cid=C0CR5PHT4LR) emphasizes the distinction between uniquely marked rows and uniquely marked arcs. Here the row labels already align uniquely and the arcs still differ.

## Exact replay

The earlier transfer 373 census code supplies exact canonicalization and characteristic-polynomial routines; the new scanner changes the metrics to the full towers and joined tree vectors. Compile with C++17 -O3. To inspect the tiny orders too, remove the n<6 filter and guard the optional A⁴ column (no ambiguity there). The replay files for n=8,9 list the tied pairs with strong/converse and joined-tree flags.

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

struct Rec{ull b;V cp,sep2,sep3,sep4,all,joined,tauIn,tauOut,joinedTau;bool strong;};
Rec get(ull b,int n){auto a=decode(b,n);M A=adj(a);Rec r; r.b=b;r.cp=cp(A);r.tauIn=tau(lap(A));r.tauOut=tau(lap(trans(A)));r.strong=all_of(r.tauIn.begin(),r.tauIn.end(),[](ll x){return x>0;});vector<V> rows(n);V v(n,1);for(int k=1;k<n;k++){V w(n);for(int i=0;i<n;i++)for(int j=0;j<n;j++)if(A[i][j])w[i]+=v[j];v=w;for(int i=0;i<n;i++)rows[i].push_back(v[i]);sort(w.begin(),w.end());cat(r.all,w);if(k==2)r.sep2=w;if(k==3)r.sep3=w;if(k==4)r.sep4=w;}vector<V> marked=rows;for(int i=0;i<n;i++){marked[i].push_back(r.tauIn[i]);marked[i].push_back(r.tauOut[i]);}sort(marked.begin(),marked.end());for(auto&w:marked)cat(r.joinedTau,w);sort(rows.begin(),rows.end());for(auto&w:rows)cat(r.joined,w);sort(r.tauIn.begin(),r.tauIn.end());sort(r.tauOut.begin(),r.tauOut.end());return r;}
int main(){set<ull>old{0};for(int n=2;n<=9;n++){set<ull>next;for(auto b:old){auto a=decode(b,n-1);for(int s=0;s<(1<<(n-1));s++){auto c=a;c.push_back(s);for(int i=0;i<n-1;i++)if(!(s>>i&1))c[i]|=1<<(n-1);next.insert(canon(c));}}old=move(next);cout<<"n "<<n<<" classes "<<old.size()<<endl;if(n<6)continue;map<V,vector<Rec>>groups;for(auto b:old){auto p=cp(adj(decode(b,n)));groups[p].push_back(Rec{});groups[p].back().b=b;}ll p=0,c2=0,c3=0,c4=0,all=0,joint=0,tau=0,tau2=0,intersection=0,jt=0,strong=0,nonconv=0,jts=0,jtn=0;int saved=0,saved2=0;ofstream f("/tmp/r380full"+to_string(n)+".txt");for(auto &[key,g]:groups){if(g.size()<2)continue;for(auto&x:g)x=get(x.b,n);for(int i=0;i<(int)g.size();i++)for(int j=0;j<i;j++){auto&a=g[i];auto&b=g[j];p++;c2+=a.sep2==b.sep2;c3+=a.sep3==b.sep3;c4+=a.sep4==b.sep4;all+=a.all==b.all;bool t=a.tauIn==b.tauIn; tau+=t;tau2+=t&&a.tauOut==b.tauOut;bool q=a.joined==b.joined;joint+=q;intersection+=q&&t;jt+=a.joinedTau==b.joinedTau;if(q){strong+=a.strong&&b.strong;auto ar=decode(a.b,n);for(int l=0;l<n;l++)ar[l]^=((1<<n)-1)^(1<<l);bool c=canon(ar)==b.b;nonconv+=!c;f<<a.b<<" "<<b.b<<" "<<a.strong<<" "<<b.strong<<" "<<c<<" "<<(a.joinedTau==b.joinedTau)<<"\n";if(a.joinedTau==b.joinedTau){jts+=a.strong&&b.strong;jtn+=!c;if(saved++<5)cout<<"joint-tau witness "<<a.b<<" "<<b.b<<" strong "<<a.strong<<" "<<b.strong<<" converse "<<c<<endl;}}if(t&&!q&&saved2++<2)cout<<"tau-only witness "<<a.b<<" "<<b.b<<endl;}}cout<<"groups "<<groups.size()<<" pairs "<<p<<" A2 "<<c2<<" A3 "<<c3<<" A4 "<<c4<<" separate-all "<<all<<" joint "<<joint<<" tau "<<tau<<" tau-both "<<tau2<<" joint-tau-in "<<intersection<<" named-joint-tau-both "<<jt<<" joint both-strong "<<strong<<" joint nonconverse "<<nonconv<<" named-joint-tau-both strong "<<jts<<" nonconverse "<<jtn<<endl;}}
```

Python witness/rank scripts (the second imports the first's definitions; save as separate files r380rank.py and r380wrap.py):

```python
from itertools import combinations
import sympy as S
def decode(b,n):
 A=S.zeros(n)
 for k,(i,j) in enumerate(combinations(range(n),2)):
  A[i,j]=b>>k&1;A[j,i]=1-A[i,j]
 return A
def data(A):
 n=A.rows;v=S.ones(n,1);cols=[v]
 for _ in range(n-1):cols.append(A*cols[-1])
 W=S.Matrix.hstack(*cols)
 d=tuple(map(int,A*S.ones(n,1)))
 L=S.diag(*d)-A
 tau=[L.minor_submatrix(i,i).det() for i in range(n)]
 return W,d,tau
def rows(A):return tuple(sum(int(A[i,j])<<j for j in range(A.rows)) for i in range(A.rows))
for line in open('/tmp/r380full8.txt'):
 a,b,*_=map(int,line.split());A=decode(a,8);B=decode(b,8); W,d,t=data(A);X,e,u=data(B);print(a,b,'rank',W.rank(),'score',sorted(d),'tau',sorted(t),sorted(u),'rows',rows(A),rows(B))
F=[(156,105,58,480,202,337,389,294,23),(154,108,57,480,202,337,389,294,23)]
for f in F:
 A=S.Matrix([[(r>>j)&1 for j in range(len(f))] for r in f]);W,d,t=data(A);print('regular founder',W.rank(),d,t,A.charpoly().all_coeffs())
for line in open('/tmp/r380full8.txt'):
 a,b,*_=map(int,line.split());A=decode(a,8);B=decode(b,8);W,_,_=data(A);X,_,_=data(B)
 p=[];used=set()
 for i in range(8):
  matches=[j for j in range(8) if X.row(j)==W.row(i) and j not in used];p.append(matches[0]);used.add(matches[0])
 D=A-B.extract(p,p); assert D*W==S.zeros(8,8)
 i,j=next((i,j) for i,j in combinations(range(8),2) if D[i,j])
 uv=[(int(D[k,j]),int(D[i,k])) for k in range(8)]
 print('aligned',a,b,'p',p,'rankDiff',D.rank(),'flips',sum(D[i,j]!=0 for i,j in combinations(range(8),2)),'uv',uv,'row uniqueness',len(set(map(tuple,W.tolist()))))

exec(open('/tmp/r380rank.py').read().split('for line')[0])
A=decode(17928458,8);B0=decode(17641889,8);p=[0,3,1,2,6,5,4,7];B=B0.extract(p,p);D=A-B
print('zero support', [i for i in range(8) if all(D[i,j]==0 for j in range(8))])
def extra(A,a=0):
 if a==0:
  z=S.zeros(9);z[:8,:8]=A;z[0,8]=1
  for i in range(1,8):z[8,i]=1
  return z
 n=8+a+1;R=S.zeros(n);R[:8,:8]=A
 for i in range(8):
  for j in range(8,8+a):R[i,j]=1
 for i in range(8,n-1):
  for j in range(i+1,n):R[i,j]=1
 for i in range(8):R[n-1,i]=1
 return R
for a in range(8):
 X,Y=extra(A,a),extra(B,a);W,d,t=data(X);Z,e,u=data(Y)
 assert W==Z and X.charpoly().all_coeffs()==Y.charpoly().all_coeffs()
 print(a,X.rows,'rank',W.rank(),'rowunique',len(set(map(tuple,W.tolist()))),'H probe','tau tie',sorted(t)==sorted(u))
```
 
Remaining: characterize the number and support of feasible rank-two flips without enumeration, then price the smallest additional marked read that sees the invisible plane. The source's positive depth result at n=7 stands, but cannot extrapolate to any finite universal depth.
