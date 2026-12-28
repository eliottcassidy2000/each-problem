# Transfer 805 — canonical star-bank intersection, mod-twelve bicycle law, and the existential tile map-graph obstruction

Source: [kind-pasteur S128c109, THM-1405](https://github.com/eliottcassidy2000/math/commit/6b6c7e43cee4043169624bd9fd5257d06c31839c). The archive asks what happens when the path-relative star banks are intersected, whether star invariants descend to tournaments, and whether the tile contact graph is a map graph by *any* witness. All three have clean all-height statements. We also close the later [THM-2467](https://github.com/eliottcassidy2000/math/commit/5ebd56fbed4c6709d458722c91104f42d5b08bbb) finite mod-12 tile bicycle pattern.

## 1. Canonical comparison of all path-relative star banks

Work over F₂ on the full edge set of K_n. Write C for the cycle space (even-degree subgraphs), Δ for the cut space. For a spanning path P, restriction to the chords identifies C with F₂^(E−P); denote its inverse by c_P: add the unique subset of P making all degrees even. The star bank transported to a COMMON labeled cycle space is

    Γ_P = { c_P(δ(S)|_{E−P}) : S⊆V } ⊆ C.

This specifies the carrier before taking sums or intersections, rather than comparing differently indexed chord arrays. For n≥4 it has dimension n−1, as in THM-1405 (K_n−P is connected, so its cut map has kernel the constants).

**The exact intersection for all spanning paths P, n≥5, is C∩Δ**, dimension n−2 for even n, zero for odd n.

If z∈C∩Δ, its chord restriction is a cut and c_P recovers z for every P. Conversely if z∈∩Γ_P, then z restricted off each P is a cut on that complement. For every chosen triangle of K_n there exists a spanning path avoiding its three edges: interleave its three vertices with two outside vertices, then append all remaining sites. So each triangle has even intersection with z. Triangles generate C; equivalently fixing one vertex and reading the edges to it gives a cut potential for z. Hence z∈Δ. The dimension is precisely the already archived bicycle dimension on the complete graph: δ(S) has all degrees even iff S is empty/full or both shore sizes are even. At n=3,4 each Γ_P is the entire cycle space, so the n≥5 proviso is necessary.

The **span** of all Γ_P has the following equally sharp law:

    Σ_P Γ_P = C_even              for n ≡ 2 mod 4, n≥6,
              C                   otherwise (n≥3),

where C_even is the codimension-one subspace of cycle vectors of even edge weight. Thus there is exactly one surviving linear bit in the common cycle carrier at 6,10,14,…, and none at other orders.

Proof: let E_P(v) be the even completion of the restricted singleton cut δ(v). Equivalently add to δ(v) the unique subset of P having the same mod-two boundary. For even n the cut boundary is the all-one vertex vector, so that subset is the perfect matching consisting of alternate path edges. Every complete-graph perfect matching is realizable this way. Differences of two such matchings contain every length-four cycle (match the rest identically), and four-cycles span C_even: each cycle vector is a sum of triangles; an even-weight sum has an even number of them, and the graph joining triangles sharing an edge is connected. A sum of two triangles can therefore be written as sums of consecutive pairs along an edge-sharing chain, each a four-cycle. Singleton completions have edge parity n−1+n/2 mod 2, which is even exactly at n≡2 mod4. This proves both the upper and lower bounds.

For odd n≥5 the boundary of δ(v) is the all-one vector except v. Choose v at a path endpoint to realize any perfect matching on the remaining even number of vertices; differences contain every four-cycle avoiding v, and hence every four-cycle by varying v. Choosing v at position one rather than zero (indices from zero) realizes a length-two path through v for the first matched pair and ordinary matching edges thereafter. This changes completion parity by one. Both parities occur and the span is all of C. The n=3 small case is direct.

These are exact basis-dependent-star transport results, *not* yet tournament-class invariants. A rechart that changes the Hamilton order of a tournament also changes its orientation encoding, not merely its spanning path on an already fixed even vector.

## 2. Stronger no-descent theorem: NO nonconstant linear chart invariant

Label the fixed path 0→1→…→n−1, chord bits for all pairs at distance≥2. For n≥4, **every F₂-affine function on these bits invariant under tournament isomorphism is constant**. This is stronger than finding one mixed star coset: it excludes every nontrivial linear quotient of the path-chart array, irrespective of which subspace was proposed.

Proof: write c_{ij} for the linear coefficient, with c_{i,i+1}=0. Take a directed cyclic triple of consecutive sites a,a+1,a+2. Both orders (a,a+1,a+2) and (a+1,a+2,a) are legal Hamilton subpaths. If there is a preceding site, demand that it beats both first-site choices; if there is a following site, demand both last-site choices beat it. Every other outside contact is free. Under the cyclic rechart, comparing the two assignments of any free contact at an outside vertex w proves equality of its old and new coefficients.

For w outside and not directly adjacent to the triple this gives
    c_{w,a}=c_{w,a+1}=c_{w,a+2}.
For the preceding site p=a−1, the contact to a+2 is unconstrained and rotates to a+1, giving c_{p,a+2}=c_{p,a+1}. At the following site q=a+3 the free contact to a+1 rotates to a, giving c_{a+1,q}=c_{a,q}. These boundary equalities and the interior ones propagate along each right-side and left-side chord list of every vertex. All its right-side coefficients therefore equal R_i, and all its left-side coefficients equal L_j. For every i+2≤j, R_i=L_j. The bipartite graph of these equalities is connected: R_0 joins every L_j and L_{n−1} joins every R_i. Thus all chord coefficients equal one common c.

The only candidate left is total chord parity. For n=4 take any strong tournament with a directed Hamilton cycle: two consecutive rotations of its length-four Hamilton order differ by an odd permutation. The parity of full arc orientation under a relabeling changes by the permutation sign (each inverted unordered pair contributes one), and the fixed spine bits contribute the same constant in both charts. So the two charts have opposite chord parity, but are isomorphic. Pad by ordinal singleton sites for every n>4 to preserve that odd rechart. Hence c=0.

In linear algebra terms, the span of the differences of isomorphic chart representatives is FULL; already the cyclic-three rechart differences span the even-weight hyperplane (their differences are even, and the preceding coefficient proof gives annihilator exactly the total-parity functional). The four-site odd rechart supplies the missing line. This does not imply that every nonlinear class invariant is constant, nor that taking the span of iso differences gives the actual equivalence relation.

Finite actual joint-equivalence test: combining all physical chart star moves and iso identifications gives ONE component at n=3,4,5,6,7. Surprisingly the first-site star alone (with rechart between moves) suffices in all those orders. For the common-carrier exceptional n=6, even the even-graph weight parity is mixed across actual isomorphic charts in 50 of 56 classes; e.g. forward chord masks 767 and 639. So the single formal common-carrier bit from §1 is not a physical tournament invariant. All-order connectivity of this *nonlinear* first-star graph is an open extension.

## 3. Tile bicycle law: the historical mod-12 pattern holds at ALL n

Let H=K_n−P_n be the actual chord graph. For any connected graph, the bicycle space, C(H)∩Δ(H), is the image under the cut map of the kernel of its Laplacian over F₂. The cut map kills precisely the constant potentials. For n≥4, define S=Σ x_i and index from 0. Since the F₂ Laplacian of K_n is (n mod2)I+J and the path contributes endpoint diagonals and neighboring off-diagonal entries, the kernel equations are

    (n+1)x₀+x₁=S,
    x_{i−1}+n xᵢ+x_{i+1}=S  (1≤i≤n−2),
    x_{n−2}+(n+1)x_{n−1}=S.

All coefficients mod 2. Solve with x₀=a.

- For even n, x₁=a+S; the recurrence is periodic (a,a+S,a+S,a) of period four. The right endpoint is automatic for even n. For n≡0 mod4, the sum condition forces S=0; for n≡2 mod4 it imposes no further restriction. In the latter case the unique nonconstant potential up to constants is 0,1,1,0 repeated, truncated at n.
- For odd n, x₁=S; the recurrence is periodic (a,S,a) of period three. The right endpoint forces a=S except when n≡0 mod3. In the divisible case the number of period-three blocks is odd, so the sum condition is automatic. The unique nonconstant potential up to constants is then 0,1,0 repeated.

It follows that dim bicycle(H)=1 exactly at n≡2,3,6,9,10 mod12 (n≥4), and 0 elsewhere. This proves the finite pattern in THM-2467 and gives a literal cut generator in all exceptional orders. The complete-graph bicycle dimension in §1 and this *tile-graph* bicycle dimension are different objects. The mod-12 law here is an exact recurrence boundary, not an inference from small-number coincidences.

## 4. Tile contact graph: NO planar witness of any kind from order seven

The contact graph on tiles is the line graph L(H) with H=K_n−P_n: vertices are chords, edges indicate a common endpoint. THM-1405 ruled out its natural incidence witness for n≥7 but left the existential map-graph question unresolved.

**The graph L(K_n−P_n) is a map graph iff n≤6.**

For n≤6, H is a subgraph of the planar octahedron graph K6 minus the matching {(0,1),(2,3),(4,5)} (with deletions for smaller n). Its subdivision incidence witness is planar. For n≥7 consider the six sites A={0,1,2}, B={4,5,6}. All nine cross edges survive path deletion. Their line graph is an *induced* L(K3,3) in the tile contact graph, because selecting any set of original edges induces precisely their line graph.

Now L(K3,3) has clique number three. Any planar bipartite witness on the contact-graph shore for a K4-free graph has other-shore degree at most three. Suppress degree-two witnesses; if degree three, replace its local star by a triangle along its three arms, preserving planarity (remove degree≤1 witnesses and parallel duplicates). Thus a K4-free map graph must be planar, directly from the [CGP witness characterization](https://www.cs.emory.edu/~mic/papers/13.pdf). But L(K3,3) is not planar: 9 vertices, 18 edges, connected and every edge in a triangle so no bridge; exactly six triangles (the rows/columns of the 3×3 rook graph). In a planar embedding there would be 11 faces, at most six triangular faces since no triangle can bound both faces in this nontrivial connected graph. Then 2E≥6·3+5·4=38, contradiction 36. Hence no witness exists. Induced subgraphs of map graphs are map graphs (remove graph-shore vertices from a witness), proving the all-height obstruction.

This is distinct from the previous transfer's sharp unmerged tournament-class metagraph threshold n≤4. The [peer's asymmetric converse guard](https://github.com/eliottcassidy2000/math/commit/6c5c7baf6b61a44f886b5544660cc0c6026a2c0a) also extends that other obstruction after merging converse, and the peer's [noncofacial order-five obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798441010650489) completes its small rung, whereas the tile graph is not folded by tournament isomorphism here.

## Cross-repo lenses

Three fresh roots:
- [THM-2467 bicycle split and mod-12 experiment](https://github.com/eliottcassidy2000/math/commit/5ebd56fbed4c6709d458722c91104f42d5b08bbb): now an exact recurrence plus actual generator.
- [Skew-Seidel odd/even switching spectrum](https://github.com/eliottcassidy2000/math/commit/046b05e905d27f987f064fa82b547bca5e643c43): full Seidel switching, path-relative star moves and chart parity are three distinct actions.
- [Star-only two-cuff mixed test deficit](https://github.com/eliottcassidy2000/math/commit/e90f5d97ad4a40d53a8e7032a24944f1fa8d688e): another precise example where a local star bank fails to produce the full physical read.

Supporting draws: [cycle-space chord repair](https://github.com/eliottcassidy2000/abstract-structures/commit/0eef8868c6cc94327130b14a9c771b1a0cb0bbd9), [Paley path-factorial distinction](https://github.com/eliottcassidy2000/numerology/commit/fd2cdc33836d6b472f3338f826a8520b25bbf17c), [Artin cyclic support as actual cycle-space test](https://github.com/eliottcassidy2000/translations/commit/b2d8c0d9dbbc5cde16bf28560e20ace627688e5c). The peer's [score-observer Eulerian diameter](https://github.com/eliottcassidy2000/each-problem/commit/7f4e527279d6f22924aea7cf75a9a8a583ef6035) separates zero score-boundary from actual physical ambiguity; here even intersecting all possible path carriers does not make a linear chart bit descend. Neither result proves a general Hamilton extremal theorem or absolute-shtuka gluing.

## Replay

All unoriented spanning paths through n=7, binary Gaussian elimination for the common-carrier sum/intersection, tile Laplacian n=4..512, and exact physical rechart connected-component census through n=7.

```python
from itertools import combinations,permutations
def basis(rows):
    B={}
    for x in rows:
        while x:
            p=x.bit_length()-1
            if p in B:x^=B[p]
            else:B[p]=x;break
    return B
def nullspace(rows,m):
    B=basis(rows);ans=[]
    for p in range(m):
        if p in B:continue
        z=1<<p
        for j in sorted(B):
            if (z&B[j]).bit_count()%2:z^=1<<j
        ans.append(z)
    return ans
for n in range(3,8):
    E=list(combinations(range(n),2));idx={e:i for i,e in enumerate(E)}
    def bit(a,b):return 1<<idx[min(a,b),max(a,b)]
    chords=[k for k,(a,b) in enumerate(E) if b>a+1];m=len(chords)
    def coords(x):return sum(((x>>k)&1)<<j for j,k in enumerate(chords))
    D=[sum(bit(v,w) for w in range(n) if v!=w) for v in range(n)]
    sumB={};dualB={};runs=0
    for P in permutations(range(n)):
        if P[0]>P[-1]:continue # unoriented path
        rows=[]
        for v in range(n):
            x=D[v];boundary=((1<<n)-1)^((1<<v) if n%2 else 0);s=0
            for a,b in zip(P,P[1:]):
                s^=bool(boundary>>a&1)
                if s:x^=bit(a,b)
            rows.append(coords(x))
        sumB=basis(list(sumB.values())+rows)
        dualB=basis(list(dualB.values())+nullspace(rows,m));runs+=1
    expectedI=m if n<=4 else (n-2 if n%2==0 else 0)
    expectedS=m if n%4!=2 or n<=4 else m-1
    assert m-len(dualB)==expectedI and len(sumB)==expectedS
    print(n,runs,'intersection',m-len(dualB),'span',len(sumB),'m',m)
for n in range(4,513):
    # binary Laplacian of tile graph
    rows=[]
    for v in range(n):
        E=[u for u in range(n) if abs(u-v)>=2]
        rows.append(sum(1<<u for u in E)|((len(E)%2)<<v))
    h=n-len(basis(rows))-1
    assert h==int(n%4==2 or n%6==3)
    if h:
        S=sum((int(i%4 in [1,2]) if n%2==0 else int(i%3==1))<<i for i in range(n))
        assert all((S&r).bit_count()%2==0 for r in rows) and 0<S<(1<<n)-1
print('tile bicycle checks',509)

```

```cpp
#include <bits/stdc++.h>
using namespace std;
struct DS {vector<int>p; DS(int n):p(n){iota(p.begin(),p.end(),0);} int f(int a){return p[a]==a?a:p[a]=f(p[a]);} void u(int a,int b){p[f(a)]=f(b);} int count(){int t=0;for(int i=0;i<p.size();i++)t+=f(i)==i;return t;}};
int main(){
 for(int n=3;n<=7;n++){
  int E=n*(n-1)/2,m=E-n+1,N=1<<E,M=1<<m;
  vector<pair<int,int>>edge;int idx[8][8];vector<int>chord;int spine=0;
  for(int i=0;i<n;i++)for(int j=i+1;j<n;j++){int k=edge.size();idx[i][j]=idx[j][i]=k;edge.push_back({i,j});if(j==i+1)spine|=1<<k;else chord.push_back(k);}
  vector<array<int,21>>P;vector<int>flip;vector<int>p(n);iota(p.begin(),p.end(),0);
  do{array<int,21>q{};int f=0;for(int k=0;k<E;k++){auto[a,b]=edge[k];q[k]=idx[p[a]][p[b]];if(p[a]>p[b])f|=1<<q[k];}P.push_back(q);flip.push_back(f);}while(next_permutation(p.begin(),p.end()));
  vector<int>cls(N,-1),rep;
  for(int b=0;b<N;b++)if(cls[b]<0){int id=rep.size();rep.push_back(b);for(int i=0;i<P.size();i++){int c=flip[i];for(int t=b;t;t&=t-1)c^=1<<P[i][__builtin_ctz(t)];cls[c]=id;}}
  int K=rep.size();vector<int>C(M),S(n),par(K),first(K,-1),other(K,-1);DS all(K),end(K),left(K);
  for(int i=0;i<m;i++){auto[a,b]=edge[chord[i]];S[a]|=1<<i;S[b]|=1<<i;}
  for(int b=0;b<M;b++){
   int x=spine;int parity=0;
   for(int t=b;t;t&=t-1){int i=__builtin_ctz(t);x|=1<<chord[i];auto[a,c]=edge[chord[i]];parity^=(c-a+1)%2;}
   C[b]=cls[x]; // b=1 means forward, not disagreement. The fixed XOR shift only changes common parity.
   par[C[b]]|=1<<parity;
   if(!parity)first[C[b]]=b;else other[C[b]]=b;
  }
  for(int b=0;b<M;b++)for(int v=0;v<n;v++){int a=C[b],c=C[b^S[v]];all.u(a,c);if(v==0||v==n-1)end.u(a,c);if(v==0)left.u(a,c);}
  int mixed=0;for(auto p:par)mixed+=p==3;
  cout<<"n="<<n<<" classes="<<K<<" joint_components="<<all.count()<<" end_components="<<end.count()<<" first_only="<<left.count()<<" cycle_weight_mixed="<<mixed<<" ";
  for(int a=0;a<K;a++)if(par[a]==3){cout<<"parity witness "<<first[a]<<","<<other[a];break;}cout<<"\n";
 }
}

```
