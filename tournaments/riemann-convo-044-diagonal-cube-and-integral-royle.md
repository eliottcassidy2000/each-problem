# Corpus pass 44 (passage 20) — exact universal toggle dimensions and an integral Royle matching

Source: convo.md passage 20, lines 8635–9200, SHA256 6eecc5166a21429cd18b5376a5548879ab83480cc6ea1a38206c806cf37c4dd3. The passage asks whether the tetrahedral two-toggle chart, after its eighth-turn diagonal collapse, extends to all sizes, and links it to Royle's orientation-even graphs and the marked Petersen tree register. The tree factorization is separate from representing tournament classes; here we determine both the obstruction to a single diagonal and a stronger integral form of the nonzero Walsh matching.

## 1. Universal toggle cubes: a finite classification

A coordinate cube fixes orientations on some edges and varies the orientations on the remaining d edges. It is universal if every tournament isomorphism class has a representative in it. Converse-universal means every class after merging converses. These are class-covering, not a bijection or adjacency-preserving encoding. Let D(n) and D_c(n) be the minimum d.

**Transitive anchoring lemma.** Any universal cube (even converse-merged) must contain a transitive board. Relabel along the unique transitive order of THAT board. Now every pinned comparison points forward, and the cube is precisely the collection of masks contained in one free-edge mask F in the lexicographic upper triangle. Thus the entire search is over subsets F alone, not all ternary pinned/free/orientation patterns. This reduction is valid even when arbitrary permutations of labels are allowed to realize the classes.

The resulting exact numbers at n=3,4,5,6,7 are:
  D = 1,2,4,7,12;
  D_c = 1,2,4,7,11.
At each minimum the number of successful free masks in the all-forward chart is, respectively, ordinary 1,1,1,1,387; converse-merged 1,7,1,11,18. These are counts of fixed-coordinate masks, not counts up to isomorphism.

The n=4 unique ordinary chart is free edges 02,13 (0-based names), precisely the proposed distance-two diagonal. At n=5 the unique optimal chart in both versions is mask 298, free edges 02,04,13,24: the complete distance-two diagonal PLUS the extreme chord. At n=6 the unique optimal ordinary chart mask 9562 frees edges 02,04,05,13,15,24,35. At n=7 eleven free bits can cover at most 454 of 456 ordinary classes; twelve suffice (mask 89790). For the merged 272 classes, eleven suffice (mask 185974), while ten reach at most 267. Thus even allowing an arbitrary set of coordinates, the information ceiling 2^d>=number of classes is insufficient from n=6.

Full search receipts (maximum hit count on all masks of each dimension tested):
* n=3 both versions d1: 2.
* n=4 ordinary d2:4; merged d2:3.
* n=5 ordinary d4:12; merged d4:10.
* n=6 ordinary d6:47, d7:56; merged d6:33, d7:34.
* n=7 ordinary d9:355, d10:431, d11:454, d12:456; merged d9:245, d10:267, d11:272.
Every d below the first tested value is excluded by the cardinality bound. All 2^21 labeled order-seven boards are truly classified by orbits under adjacent transpositions (generators of S_n); no invariant surrogate is used.

## 2. Asymptotic price of a universal coordinate chart

Write N=binom(n,2). Each isomorphism class has at most n! labels, each converse-merged class at most 2n!, so
  D(n)>=N-log2(n!); D_c(n)>=N-log2(2n!).
In particular a single diagonal of at most n-1 free bits is impossible for n>=6 even for the merged quotient (n6 census; n7 census; for n>=8 the elementary counting bound already exceeds n-1). At n=5 the optimal mask includes two diagonals and no single diagonal of four bits is universal. If the original Hamilton spine is kept fixed, a free diagonal has at most n-2 bits, so fails already at 5.

There is also a nontrivial all-order upper construction beyond a Hamilton spine. Define a fixed partial digraph recursively. In an n-slot carrier choose a pivot, partition the remaining slots into A of size a=floor((n-1)/2) and B of size b=ceil((n-1)/2), require pivot->A, and recursively impose the corresponding patterns inside A and B. Leave all other arcs free. Every tournament contains this spanning oriented pattern after relabeling: choose any vertex of outdegree at least half the others (exists by average), choose A among its wins, put remaining vertices in B, and use induction independently within both sets. The pinned arc count f(n) satisfies f(0)=f(1)=0 and f(n)=a+f(a)+f(b). Balanced recursion has log2 n+O(1) levels; at level l the sum of subproblem sizes is n minus the previously selected pivots, at most 2^l-1, and the floor costs at most 2^l. Summing through floor(log2(n+1))-1 gives f(n) >= (n/2)log2 n - O(n). Consequently
  N-log2(n!)-1 <= D_c(n) <= D(n) <= N-(n/2)log2 n+O(n).
Both require N-Theta(n log n) free bits. This rules out a linear diagonal extension, while preserving a substantial recursively constructed saving relative to complete labeled orientation. It does not settle the leading coefficient of the saving, nor claim that arbitrary non-coordinate codes need that many bits.

## 3. Royle matching is integrally dyadic

The corpus gives a real invertible evaluation matrix between tournament classes and orientation-even graphs (Royle et al. 2022). Normalize each graph column instead as the SIGNED SUM of its distinct labeled Walsh monomials, choosing the sign of one representative. The sign of a relabeling within a graph orbit is well defined precisely for orientation-even graphs (a graph with an automorphism reversing an odd number of reference edge orientations is excluded). Write M for the integer matrix of these sums evaluated on named representative tournaments. The following is stronger than a real determinant matching:
* M is invertible over Z[1/2], hence over EVERY odd-characteristic field.
* All integer Smith invariants are powers of two dividing 2^N; exactly one is odd, and it is 1.
* For every odd prime the bipartite nonzero evaluation graph MOD THAT PRIME has a perfect matching. It can be chosen to assign one of each non-self-converse pair of tournaments to an odd-edge graph, and the other to an even-edge graph, with every self-converse class assigned an even-edge graph.

Proof: the full Walsh matrix W has integer coefficients +/-1, inverse 2^-N W (using the standard self-dual Boolean coordinate conventions), and intertwines the relabeling actions on functions and the signed graph monomial module. Over any ring with 2 invertible, invariant functions have the indicator basis of tournament classes. In the graph-coordinate permutation-with-sign action, the invariants have exactly one free basis vector per orientation-even orbit, since an inconsistent sign stabilizer forces coefficient c=-c and thus c=0. The Walsh restriction and its inverse preserve the invariant modules, yielding the claimed integral isomorphism over Z[1/2]. Moreover 2^N M^-1 has integer entries: apply the unnormalized Fourier coefficient sum to any tournament class indicator, then read its signed orbit coefficient. This implies every nonzero Smith factor divides 2^N. Mod 2 all rows of M are identical, because each monomial evaluates to +/-1 and hence to 1. The empty graph gives a nonzero column, so rank mod 2 is exactly one.

Let t_i be the labeled tournament class size and g_j the labeled graph orbit size. Walsh orthogonality also gives M^t diag(t_i) M=2^N diag(g_j), hence det(M)^2=2^(N*m) product(g_j)/product(t_i), m the number of classes. The coefficient of the empty graph in the inverse image of a class indicator is t_i/2^N; every tournament automorphism group has odd order (an involution would reverse an internal arc of a swapped pair, and Cauchy's theorem excludes even order). Therefore the largest dyadic Smith exponent is at least N-v2(n!), and at most N. The finite replay attains the lower bound at n=3..6; no uniform equality is assumed.

Converse negates every orientation bit. Its plus eigenspace on class functions has dimension c+p (c self-converse classes and p pairs); the minus dimension is p. In the Walsh basis the signs are precisely +/- according to the number of graph edges. Over any odd field the invertible transform restricts separately. Evaluate the minus columns on one representative per converse pair, and the plus columns on all c fixed classes and one representative per pair. Both matrices are square and invertible by the eigenspace isomorphism. In each, a nonzero determinant term gives a matching. Combining them using opposite members of each pair gives the claimed paired matching in the original matrix. This is choice-dependent: it does NOT claim a natural local transformation or flip-graph isomorphism. A matching valid modulo a particular odd prime need not work modulo all odd primes simultaneously.

Exact Smith exponents (exponent:multiplicity) for n3..6:
 n3: 0:1,2:1
 n4: 0:1,2:1,3:2
 n5: 0:1,2:1,3:2,4:3,5:2,6:2,7:1
 n6: 0:1,2:1,3:2,4:4,5:7,6:9,7:10,8:10,9:7,10:3,11:2.
These are for integer signed orbit sums, not averaged columns.

## 4. Runnable finite replay

C++17:
```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
for(int n=3;n<=7;n++){
 int N=n*(n-1)/2,H=1<<N, idx[8][8];vector<pair<int,int>> E;
 for(int i=0;i<n;i++)for(int j=i+1;j<n;j++){idx[i][j]=idx[j][i]=E.size();E.push_back({i,j});}
 vector<vector<pair<int,int>>> swaps(n-1);
 for(int i=0;i<n-1;i++)for(int k=0;k<n;k++)if(k!=i&&k!=i+1)swaps[i].push_back({idx[i][k],idx[i+1][k]});
 vector<int> cls(H,-1),rep,q;int C=0;
 for(int x=0;x<H;x++)if(cls[x]<0){
  rep.push_back(x);q.clear();q.push_back(x);cls[x]=C;
  for(size_t k=0;k<q.size();k++)for(int i=0;i<n-1;i++){
   int m=q[k]^(1<<idx[i][i+1]);
   for(auto [a,b]:swaps[i]) if(((m>>a)^(m>>b))&1)m^=(1<<a)|(1<<b);
   if(cls[m]<0){cls[m]=C;q.push_back(m);}
  }C++;
 }
 vector<int> conv(C,-1);int M=0;
 for(int c=0;c<C;c++)if(conv[c]<0){int j=cls[(H-1)^rep[c]];conv[c]=conv[j]=M++;}
 cout<<"order "<<n<<" classes "<<C<<" converse classes "<<M<<endl;
 for(bool merged:{false,true}){
  int target=merged?M:C, lower=0;while((1<<lower)<target)lower++;
  vector<int> stamp(target,0);int seq=0;
  for(int d=lower;d<=N;d++){
   int best=0,bmask=0,good=0;
   for(int f=0;f<H;f++)if(__builtin_popcount((unsigned)f)==d){
    ++seq;int hits=0;
    for(int sub=f;;sub=(sub-1)&f){
     int c=cls[sub];if(merged)c=conv[c];
     if(stamp[c]!=seq){stamp[c]=seq;hits++;}
     if(sub==0)break;
    }
    if(hits>best){best=hits;bmask=f;}
    if(hits==target)good++;
   }
   cout<<(merged?"merged":"ordinary")<<" d="<<d<<" best="<<best<<" mask="<<bmask<<" good="<<good<<" edges=";
   for(int i=0;i<N;i++)if(bmask>>i&1)cout<<E[i].first<<E[i].second<<",";cout<<endl;
   if(good)break;
  }
 }
}
}
```

Python/SymPy integral Smith replay:
```python
from itertools import combinations
from collections import Counter
from sympy import Matrix,ZZ
from sympy.matrices.normalforms import smith_normal_form
for n in range(3,7):
 E=list(combinations(range(n),2));N=len(E);M=1<<N; idx={e:i for i,e in enumerate(E)}
 sw=[[(idx[tuple(sorted((i,k)))],idx[tuple(sorted((i+1,k)))]) for k in range(n) if k not in (i,i+1)] for i in range(n-1)]
 def act(m,i):
  for a,b in sw[i]:
   if (m>>a^m>>b)&1:m^=(1<<a)|(1<<b)
  return m
 T=[];seen=set()
 for m in range(M):
  if m in seen:continue
  T.append(m);seen.add(m);q=[m]
  for x in q:
   for i in range(n-1):
    y=act(x,i)^(1<<idx[(i,i+1)])
    if y not in seen:seen.add(y);q.append(y)
 graphs=[];seen=set()
 for m in range(M):
  if m in seen:continue
  sign={m:1};q=[m];ok=True
  for x in q:
   for i in range(n-1):
    y=act(x,i);sg=sign[x]*(-1 if x>>idx[(i,i+1)]&1 else 1)
    if y not in sign:sign[y]=sg;q.append(y)
    elif sign[y]!=sg:ok=False
  seen.update(q)
  if ok:graphs.append(sign)
 assert len(T)==len(graphs)
 A=Matrix([[sum(sg*(-1 if (g&t).bit_count()%2 else 1) for g,sg in G.items()) for G in graphs] for t in T])
 S=smith_normal_form(A,domain=ZZ)
 vals=[abs(int(S[i,i])) for i in range(len(T))]
 assert all(v>0 and v&(v-1)==0 for v in vals)
 print(n,len(T),sorted(Counter(v.bit_length()-1 for v in vals).items()),flush=True)
```

## Three past archive lenses and peer result
- [S259 Royle flip-graph non-isomorphism](https://github.com/eliottcassidy2000/math/commit/bf4a71f29f3eb9c9e96d000727f47ac47baadd22) motivates an explicit matching that does not claim flip preservation.
- [S20am staircase as information machine](https://github.com/eliottcassidy2000/math/commit/bc6aa9b303c18717028abfbd49e4c9fcf9fde26b) separates bit counts for labeled tournaments, class coverage, and the scalar Hamilton output.
- [S110g literal anti-diagonal cells](https://github.com/eliottcassidy2000/math/commit/54f9ed0597b40be88a8393452c94eeee89c3fa9c) supplies the precise physical meaning of a straight line of toggles.
- Peer [pinned Hamilton Walsh interpolation](https://github.com/eliottcassidy2000/each-problem/commit/2654c3bf4315f3df3628ccc4875c2a97c85d95a5) compresses a scalar polynomial using low-degree monomials; here the cube must cover physical isomorphism classes, and the lower bound is quadratic in n. The related [distributed read budget](https://github.com/eliottcassidy2000/each-problem/commit/e3ccfd9d580168d9f7801f36402aacffc136c74a) and [dyadic Petersen spread](https://github.com/eliottcassidy2000/each-problem/commit/4a2c4c262663e23beb942a72600009f7c6328f27) also distinguish integral registers from physical comparisons.

Scope: universal coordinate subcube bounds and exact small-order dimensions, plus a constructive, odd-primary-valid Royle matching. No closed A000568 enumeration, Petersen group-equivariant tree bijection, or Chan-Pak proof is claimed.
