# Transfer 304/5047 — first complete Kendall–Wei tower collision and hidden rank-two switch

Source [boxeph S30](https://github.com/eliottcassidy2000/math/commit/1918590de8c9fcd28889177e67c930d6d603611c), manifest index 3868; substantive [THM-896 Kendall–Wei atlas](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-896-kendall-wei-perron-atlas.md). Its later S32 addendum conjectures that the joint per-vertex row sums A^k 1, k=1,...,n−1, plus spectrum resolve every cospectral ambiguity; asks for n=8 census. Answer: the first failure is exactly order **8**, and all six pairs have a two-dimensional invisible space. We prove a general all-order reconstruction criterion and switch classification. The earlier invariant-mean deviation identity remains exact; transfer 303 disproved its inferred uniform bound.

## 1. Full tower versus actual adjacency

Fix a tournament adjacency A. Let v_j=A^j 1, and K=span(v_0,...,v_{n−1}), W=K^⊥. The named full tower means the rows of this n-column Krylov matrix; unlabelled comparison is the multiset of rows. Because v_0=1, A+Aᵀ=J−I and K is A-invariant by Cayley–Hamilton, K is also Aᵀ-invariant. Thus K,W are reducing orthogonal summands, and A|W=−I/2+T_A with T_A real skew-symmetric.

If B has the same full row-tower multiset, match the rows by a permutation. Then D=B−A is skew since both are tournaments. It kills v_0,...,v_{n−2}. If dim K≥n−1, these first n−1 columns are independent; D has rank at most 1, hence rank 0, since skew rank is even. **So the named tower alone determines A whenever its rank is n−1 or greater.** If rank K≤n−2, the first dependency occurs at index dim K, and v_0,...,v_{dim K−1} span K, hence D kills K and A,B agree there. The full tower can never distinguish their skew actions on W, and the incoming tower adds nothing: Aᵀ=J−I−A, and its powers on 1 are computable from the outgoing tower (or by reduction on K). For joint spectrum and tower equality, compare the skew operators T_A,T_B on W: they are cospectral iff orthogonally similar, by the real skew normal form. This gives an orthogonal conjugacy of A and B fixing K pointwise, and conversely any such physical conjugacy preserves the full tower and spectrum.

In the first possible defect dim W=2, a real skew operator is just a scalar times the standard plane rotation. Same spectrum forces its sign to stay or reverse. Hence a nontrivial matched cospectral B is **uniquely** B=A−P_W(A−Aᵀ)P_W, with P_W the orthogonal projector on W. Any reflection in W extended by I on K conjugates A to B; conversely if this expression is not a 0/1 tournament there is no nontrivial physical alternative for that row matching. One named nonzero affected adjacency entry distinguishes the two alternatives.

## 2. Rank-two flip support

For a physical nontrivial rank-two difference D, entries lie in {0,±1}, D1=0. Choose i,j with D_ij=1 (swap if needed). Every other coordinate has vector (D_ik,D_jk)∈{−1,0,1}². Rank-two Pfaffian identity gives D_kl=D_ik D_jl−D_il D_jk. Nonzero coordinate vectors have at most three projective directions: the two axes and at most one of the two diagonals (both diagonals have determinant of magnitude 2, forbidden). Zero coordinates are isolated, equal projective directions give zero entries, and distinct directions give ±1 with sign factoring through the two coordinate representatives. Thus the changed arcs are a complete bipartite or tripartite graph on a marked subset. In the bipartite case signed sums within both types must be zero. In the tripartite case choose representative signs and order the directions so the base signs are cyclic; D1=0 then says the three signed sums are equal. The choices of signs merely reparametrize the same D. Conversely such an integer signed bipartite/tripartite matrix has rank 2 (if at least two nonempty types) and annihilates 1 under those sum conditions. It need not be a valid switch on any prescribed A, so the physical 0/1 condition and the spectral condition remain separate.

## 3. Exhaustive first failure and physical four-site switch

Canonical labelling: sort vertices by their integer outdegree, enumerate all permutations within each score block, and take the minimum upper-triangle bitmask in lexicographic edge order (i,j) with i<j. This is a valid canonical representative: isomorphisms preserve the ordered score partition and all remaining label permutations are enumerated. Starting with the unique one-vertex board, append every possible contact vector to each representative and canonicalize. Every larger tournament has a deletion card, so this inductive census hits all isomorphism classes, with no reliance on numerical eigenvalue comparisons. Exact trace vectors tr(A^k), k=1..n, determine the characteristic polynomial by Newton identities. Group by trace vector and sorted rows of (1,A1,...,A^(n−1)1).

Counts n=2..8: 1,2,4,12,56,456,6880, matching the unlabeled tournament sequence. No collisions through n=7, exactly six two-element collisions at n=8. Independently match each pair by its row vectors (all eight rows distinct), compute exact rational ranks, Hamilton subset DP counts, and the minimum labeled arc change. All twelve boards strong, all K rank6, all D rank2 with 15 changed arcs; the flip graph has types (3,3,1) and an isolated eighth vertex in every pair. A single refinement by out-neighbor full-tower color multisets separates all six pairs. The six exact masks and resulting H are:

| A mask | B mask | H(A) | H(B) |
|---:|---:|---:|---:|
|17965208|84459684|441|433|
|10617617|50905537|441|433|
|17371684|25481506|531|539|
|17896460|25514385|539|539|
|17118242|25522322|531|539|
|17641889|17928458|539|539|

First two have polynomial x⁸−16x⁵−30x⁴−50x³−42x²−21x−4. Other four have x⁸−18x⁵−35x⁴−64x³−58x²−34x−8. Thus four of six pairs also differ in Hamilton path count, though the complete Kendall–Wei tower is identical. The archive's n≤7 completion stands; the extrapolation fails at n=8.

For first pair, matching B labels to A is p=(0,1,2,3,5,4,7,6), i.e. C=B[p,p]. A rows are
```
00001100
10100000
10010001
11000010
01110001
01111000
11101100
11010110
```
The vector u=(0,0,0,−1,1,1,0,−1) lies in W, has norm²=4. The reflection Q=I−uuᵀ/2 fixes 1 and satisfies Q A Qᵀ=C. The other five also have four-site vectors with two plus and two minus entries (replay). This is much smaller support than the 15 flipped arcs. On the four support coordinates a sign-vector contact x is physical under Q iff u·x∈{−4,0,4}: if dot=0 fixed, if dot=±4 then x=±u on those sites and gets negated there; if ±2, at least one output is 0 or ±2. Equivalently the four bits have even parity (product u=+1). This is a [4,3] binary code with weight enumerator 1+6z²+z⁴. Exactly 128 of 256 eight-site contact sign vectors are compatible, and exactly 38 balanced, from [z⁴](1+z)^4(1+6z²+z⁴). Replay exhausts all 256 for each pair. The switch renews on every one-vertex extension using a compatible contact and its image, taking Q⊕1. At later order n the count of matched contacts is half of all 2^n sign vectors, and balanced contacts (when n even) equal [z^(n/2)](1+z)^(n−4)(1+6z²+z⁴). It preserves spectrum and full tower, not a specified H gap.

## 4. Infinite strong distinct pairs

Given the first A,C matched by Q, append a singleton x and a transitive r-vertex L with A→x→L→A. Extend orthogonal conjugacy by I on the new coordinates; every cross contact is all ones or all zeros, Q fixes 1, therefore the extended adjacency matrices are cospectral and have identical full towers on named vertices. They are strong (cyclic quotient). For r≥7 the original eight vertices are exactly those of outdegree≤6 (old scores range2..5, plus one to x; x has outdegree r; L vertices at least8), so an isomorphism of extended boards would restrict to an isomorphism of the eight-site pair, impossible. Hence such strong collision pairs exist at every order ≥16. With transitive source/sink padding instead one gets nonstrong collisions at every order≥8 and preserves the original Hamilton count difference, but there is no claim the strong padding preserves a fixed count gap.

## 5. Cross-archive directions and peer bridge

- [S41 twin path homology mechanism](https://github.com/eliottcassidy2000/math/commit/5a09423815a97f398110c71a325848809370fad9): identical neighborhoods give hidden path differences; here all eight tower rows are distinct, yet a rank-two signed *linear* relation is hidden. Could hidden path cycles distinguish row-space rank from literal twins?
- [S45 Eisenstein torus lift](https://github.com/eliottcassidy2000/math/commit/b2849466d4a750a087ce49b87868e6166cce14b4): a two-dimensional lift is not necessarily the same as its one-dimensional arithmetic shadow. Here the invisible real plane is explicit and the sign of its skew oscillator is lost even to eigenvalues. Can a marked integral orientation of that plane furnish a useful congruence invariant?
- [S159 rank-two resonance marginal decomposition](https://github.com/eliottcassidy2000/math/commit/d9ca55e117be3a9a470f8f2f7fd57a223b71812f): three named marginal planes versus joint resonance. Our rank-two flip is exactly three projective types with sign sums equal, not three independent complete bipartite flips. Could the signed type sums be carried as one joint residue?
- [Abstract structures](https://github.com/eliottcassidy2000/abstract-structures): exact observable quotient K, invisible reducing complement W, repair = a named entry or Gram plane orientation; [Numerology](https://github.com/eliottcassidy2000/numerology): fifteen changed arcs arise as 3·3+3·1+3·1, distinct from order-15 tournament counts; [Translations](https://github.com/eliottcassidy2000/translations): full tower+spectrum equivalence means orthogonal gauge fixing 1, not isomorphism; physical coordinate permutations are stricter.
- Peer [six-site renewable rational switch](https://app.slack.com/archives/C0CR5PHT4LR/p1798183735873549) had [6,4] contact code and order-six switch. The present eight-founder / four-site [4,3] involution gives a different renewable gauge, with all vertex tower labels surviving, and four H-different founders. [Fermat's stock boundary](https://github.com/eliottcassidy2000/each-problem/commit/6a4d956a884182541783a1a63638b33affe886e2) is the correct caveat: preserving a spectral gauge is not preserving a single-visit count difference. Next test: classify all half-integral reflection supports at growing defect and find which multi-visit stocks distinguish these founders. No Chan–Pak resolution.

## Exact enumeration (C++17)
```cpp
#include <bits/stdc++.h>
using namespace std;using ull=unsigned long long;using ll=long long;
int n;
ull canon(const vector<int>&a,int n){
 vector<int>v(n);iota(v.begin(),v.end(),0);vector<int>d(n);for(int i=0;i<n;i++)d[i]=__builtin_popcount((unsigned)a[i]);sort(v.begin(),v.end(),[&](int i,int j){return d[i]<d[j]||(d[i]==d[j]&&i<j);});
 vector<pair<int,int>>blocks;for(int i=0;i<n;){int j=i+1;while(j<n&&d[v[i]]==d[v[j]])j++;if(j-i>1)blocks.push_back({i,j});i=j;}
 ull best=ULLONG_MAX;function<void(int)>go=[&](int b){if(b==(int)blocks.size()){ull m=0;int k=0;for(int i=0;i<n;i++)for(int j=i+1;j<n;j++,k++)if((a[v[i]]>>v[j])&1)m|=1ULL<<k;best=min(best,m);return;}auto [i,j]=blocks[b];sort(v.begin()+i,v.begin()+j);do{go(b+1);}while(next_permutation(v.begin()+i,v.begin()+j));};go(0);return best;
}
vector<int> board(ull mask,int n){vector<int>a(n);int k=0;for(int i=0;i<n;i++)for(int j=i+1;j<n;j++,k++)if((mask>>k)&1)a[i]|=1<<j;else a[j]|=1<<i;return a;}
vector<ll> key(const vector<int>&a,int n){
 vector<vector<ll>>tower(n,vector<ll>(n));vector<ll>x(n,1),y(n);for(int k=0;k<n;k++){for(int i=0;i<n;i++)tower[i][k]=x[i];for(int i=0;i<n;i++){y[i]=0;for(int j=0;j<n;j++)if(a[i]>>j&1)y[i]+=x[j];}x=y;}
 sort(tower.begin(),tower.end());vector<ll>key;for(auto &row:tower)key.insert(key.end(),row.begin(),row.end());
 vector<vector<ll>>M(n,vector<ll>(n)),N=M;for(int i=0;i<n;i++)M[i][i]=1;
 for(int k=1;k<=n;k++){ll tr=0;for(int i=0;i<n;i++)for(int j=0;j<n;j++){N[i][j]=0;for(int l=0;l<n;l++)if(a[i]>>l&1)N[i][j]+=M[l][j];if(i==j)tr+=N[i][j];}M=N;key.push_back(tr);}
 return key;
}
int main(){vector<ull>prior{0};for(n=2;n<=8;n++){unordered_set<ull>C;
 for(ull m:prior){auto b=board(m,n-1);for(int s=0;s<(1<<(n-1));s++){vector<int>a=b;a.push_back(s);for(int j=0;j<n-1;j++)if(!(s>>j&1))a[j]|=1<<(n-1);C.insert(canon(a,n));}}
 prior.assign(C.begin(),C.end());sort(prior.begin(),prior.end());map<vector<ll>,vector<ull>>g;for(ull m:prior)g[key(board(m,n),n)].push_back(m);int pairs=0,groups=0;for(auto &[k,ms]:g)if(ms.size()>1){pairs+=ms.size()*(ms.size()-1)/2;groups++;cout<<"collision "<<n;for(auto m:ms)cout<<" "<<m;cout<<"\n";}
 cout<<"n "<<n<<" classes "<<prior.size()<<" groups "<<groups<<" pairs "<<pairs<<endl;
 if(n==8){ofstream f("/tmp/atlas304-n8.txt");for(auto m:prior)f<<m<<"\n";}
 }}

```

## Independent exact pair replay (Python + SymPy)
```python
import sympy as sp
from itertools import permutations,product
from collections import defaultdict
from functools import lru_cache
pairs=[(17965208,84459684),(10617617,50905537),(17371684,25481506),(17896460,25514385),(17118242,25522322),(17641889,17928458)]
def board(m,n=8):
 A=sp.zeros(n);k=0
 for i in range(n):
  for j in range(i+1,n):
   A[i,j]=(m>>k)&1;A[j,i]=1-A[i,j];k+=1
 return A
def K(A):
 v=sp.ones(A.rows,1);cols=[]
 for _ in range(A.rows):cols.append(v);v=A*v
 return sp.Matrix.hstack(*cols)
def ham(A):
 n=A.rows
 @lru_cache(None)
 def f(s,j):
  if s==1<<j:return 1
  return sum(f(s^(1<<j),i) for i in range(n) if i!=j and s>>i&1 and A[i,j])
 return sum(f((1<<n)-1,j) for j in range(n))
def strong(A):
 n=A.rows;return all(x>0 for x in sum((A**k for k in range(1,n+1)),sp.zeros(n)))
def hist(A):
 return sorted(tuple(sorted((int(A[i,j]),int(A[j,i])) for j in range(A.rows) if j!=i)) for i in range(A.rows))
for a,b in pairs:
 A,B=board(a),board(b);n=8;X,Y=K(A),K(B);g=defaultdict(list);h=defaultdict(list)
 for i in range(n):g[tuple(X.row(i))].append(i);h[tuple(Y.row(i))].append(i)
 assert set(g)==set(h)
 best=None
 for ps in product(*(permutations(h[k]) for k in g)):
  p=[0]*n
  for k,lst in zip(g,ps):
   for i,j in zip(g[k],lst):p[i]=j
  C=B.extract(p,p);D=C-A
  assert D*X==sp.zeros(n)
  dif=sum(abs(x) for x in D)//2
  key=(dif,D.rank(),tuple(p))
  if best is None or key<best[0]:best=(key,D,C)
 key,D,C=best
 print('pair',a,b,'rankK',X.rank(),'classes',[len(v) for v in g.values()],'scores',sorted(A*sp.ones(n,1)),'strong',strong(A),strong(B),'H',ham(A),ham(B),'char',A.charpoly().as_expr(),'diff',key)
 print('flips',[(i,j,int(D[i,j])) for i in range(n) for j in range(i+1,n) if D[i,j]])
 print('A', [''.join(map(str,A.row(i))) for i in range(n)])
 # check one-dimensional hidden switch if rankK=n-2
 if X.rank()==n-2:
  N=(X.T).nullspace();W=sp.Matrix.hstack(*N);P=W*(W.T*W).inv()*W.T
  assert C==A-P*(A-A.T)*P
 # one round after initial full tower colors: 1-WL count to classes
 def wld(A,K):
  k=[tuple(K.row(i)) for i in range(n)]
  return sorted((k[i],tuple(sorted(k[j] for j in range(n) if A[i,j]))) for i in range(n))
 print('WL splits',wld(A,X)!=wld(B,Y))
for a,b in pairs:
 A,B=board(a),board(b);X,Y=K(A),K(B);p=[next(j for j in range(8) if Y.row(j)==X.row(i)) for i in range(8)];C=B.extract(p,p);D=C-A;W=(X.T).nullspace()
 lines={}
 for i in range(8):
  v=tuple(w[i] for w in W)
  if v==(0,0):key='zero'
  else:
   k=next(x for x in v if x);key=tuple(x/k for x in v)
  lines.setdefault(key,[]).append(i)
 w=min((D[:,j] for j in range(8) if D[:,j]!=sp.zeros(8,1)),key=lambda x:sum(v!=0 for v in x))
 Q=sp.eye(8)-2*w*w.T/(w.dot(w))
 assert Q*A*Q.T==C and Q*sp.ones(8,1)==sp.ones(8,1)
 sig=[]
 for X0 in product((-1,1),repeat=8):
  V=sp.Matrix(X0);R=Q*V
  if all(x in (-1,1) for x in R):sig.append(X0)
 print(a,b,'lines',list(lines.values()),'reflector',list(w),'physical contact count',len(sig),'balanced',sum(sum(x)==0 for x in sig))

```
