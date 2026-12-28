# Transfer 804 — planar map obstruction, ordinal metric additivity, and exact spine-contact parity

Source: [S128c108, THM-1400](https://github.com/eliottcassidy2000/math/commit/8e3a425b961af09ba8fa921b4ac3760e306cb7aa), which corrects the halved-cube identification and leaves the actual Chen–Grigni–Papadimitriou map-graph question open. We settle the unmerged one-flip graph at every order and give scaled obstructions to its higher contact powers.

## 1. Three metrics, and a forced-path lemma

Let δ(T,U) be the minimum number of arc disagreements over all relabelings of U relative to T. This is the metric on isomorphism classes induced by the full labeled tournament hypercube. A chart fixes a directed Hamilton path 0→1→…→n−1 and has m=binom(n−1,2) free chord bits. Define d_chart(T,U) as the minimum Hamming distance of any two such chart representatives. Finally let d_graph be the shortest-path metric in the quotient of the chord cube's single-bit adjacency. Always δ≤d_graph≤d_chart.

**Lemma.** An arc belongs to every Hamilton path of a tournament iff its endpoints are two consecutive singleton strong components in the ordinal strong-component decomposition.

Proof: delete the arc uv to make D. If D has no Hamilton path, take a Hamilton path P of T−u. Attempt to insert u. Before the occurrence of v, every vertex must dominate u: otherwise either u can start the path or there is the first legal insertion from a predecessor dominating u to a successor beaten by u. The symmetric argument from the end shows u dominates all vertices after v. This includes the cases v first or last by the same one-sided argument. Replace v in P by u, obtaining an allowed path on T−v. Since v cannot be inserted, the same argument proves that v has exactly the same exterior adjacencies as u. Thus u,v are twins outside the deleted edge.

Contract the twin pair into w. If w belongs to a nontrivial strong component in the contracted tournament, its directed Hamilton cycle (Camion's theorem, or the standard longest-cycle extension proof) can be opened at w, substituting u at its start and v at its end. This gives a directed Hamilton path covering the original expanded component and avoiding uv. Concatenate the other strong-component paths in ordinal order. So if D is nontraceable, w is a singleton strong component, and the two original vertices have to be consecutive singleton components. Conversely such consecutive singletons are unavoidable in every Hamilton path because the strong-component order is forced.

For distinct isomorphism classes joined by an arc flip, the common digraph obtained by deleting the flipped arc therefore has a Hamilton path: if it does not, the exterior twin transposition makes the flipped tournament isomorphic to the original. Relabel both along a common path to obtain one chord flip. Thus the one-flip graph is exactly the usual full-arc quotient, and **d_graph=δ at every order**, not just a computational pattern.

The direct minimum d_chart can in principle be larger because a single common path must work for the entire difference set. Exact census below: δ=d_chart on *every* unordered pair of distinct classes through n=7 (105,353 pair comparisons, including the entire order-seven bank of 103,740 pairs). This is finite evidence, not a general identity. It is stronger than equality of graph diameters, which follows from adjacency equality.

The historical [diameter assertion](https://github.com/eliottcassidy2000/math/commit/b8f60850aee16c5a4df093b9fcee211e790e7fd0) identifies max min-FAS with the transitive class eccentricity. Indeed an optimum feedback order has no backward adjacent pair (swapping that adjacent pair improves the score), so its representation is a chart. But eccentricity need not equal diameter! At n=4 the unmerged graph has classes represented by full-arc masks 0,2,4,5, with distance matrix

    0 1 1 1
    1 0 1 2
    1 1 0 1
    1 2 1 0

and thus eccentricity one at the transitive class, diameter two. Merging converse identifies the two obstructing classes and changes the answer. At n=5,6,7 the unmerged diameter numerically equals max min-FAS (3,4,7); an all-order equality has not been proved by the cited eccentricity argument. The known [A003141](https://oeis.org/A003141) asymptotic and the elementary δ≤floor(binomial(n,2)/2) (averaging random relabelings of one tournament) do squeeze the leading quadratic asymptotic of the graph diameter.

## 2. Ordinal sums preserve the exact disagreement metric

**Theorem.** For equal block-size sequences, with ordinal cross-arcs pointing from earlier to later blocks,

    δ(T₁→⋯→T_r, U₁→⋯→U_r) = Σ_i δ(T_i,U_i).

In fact every optimum relabeling preserves the corresponding block positions.

Suppose u lies in an earlier source block than v but their images s,t lie in later and earlier target blocks respectively (an inversion). For any other vertex w, the indicators T(u→w)≥T(v→w) and U(t→φ(w))≥U(s→φ(w)) hold by the ordinal order, including the cases w belongs to either endpoint block. Pairing the ordered 0/1 indicators in the same order minimizes their sum of absolute differences. Swapping the images s,t consequently never increases disagreement on edges involving w. On the mutual edge uv it strictly reduces disagreement from one to zero. Thus no inversion occurs in an optimum. Equal block sizes then force preserved positions (otherwise some prefix has a missing matched image and gives an inversion). The remaining minimization splits independently by block, proving the formula.

The direct chart minimum is additive too: every Hamilton path follows the ordinal block order with a Hamilton path inside each block, and cross-block edges agree. In particular padding by any common dominant or dominated ordinal block is an isometric embedding for both metrics. This is why the finite forbidden charts below propagate to every greater order, not just a single isolated graph.

## 3. Actual map-graph obstruction: first order five, all larger orders

By the [Chen–Grigni–Papadimitriou half-square characterization](https://www.cs.emory.edu/~mic/papers/13.pdf), a map graph admits a planar bipartite witness B with the graph vertices on one shore, adjacent iff sharing a witness on the other. This property is hereditary under induced subgraphs. Moreover a triangle-free map graph is planar: each witness can touch at most two graph vertices, so suppress degree-two witnesses and remove the rest (and remove duplicate edges). Hence an induced K3,3 is an absolute obstruction, not merely an example of a nonplanar *particular* witness B.

For n=5, the following six isomorphism classes yield an induced K3,3 in the one-flip metagraph. Encode full-arc masks by listing pairs i<j lexicographically, bit one for i→j, zero for j→i. The two shores are

    4,9,40   versus   5,8,41.

The exact δ matrix is

    0 2 2 1 1 1
    2 0 2 1 1 1
    2 2 0 1 1 1
    1 1 1 0 2 2
    1 1 1 2 0 2
    1 1 1 2 2 0

(checked over 5! relabelings per pair below). By ordinal padding this induced obstruction persists for all n≥5. At n≤4 there are at most four isomorphism classes and every graph on four or fewer vertices is planar; subdividing edges gives a planar bipartite witness. Thus **the unmerged one-flip metagraph is a map graph iff n≤4**. This answers the actual planar-witness question left open by the archived proximity analogy.

### Higher powers

The graph G_n^(≤k) uses δ≤k. These additional exact K3,3 banks have all same-shore distances equal k+1 and all cross-shore distances ≤k:

    n=6 k=2:  4,25,176       versus 11,22,152
    n=7 k=3:  0,184,683      versus 2,56,293
    n=7 k=4:  0,5617,9529    versus 167,1521,4640.

All direct d_chart distances equal δ on these banks by the census. Choose any sequence of these four banks and form each of the six new tournaments by taking the ordinal sum of its corresponding numbered member from every bank. If the constituent thresholds are k_i, the combined same-shore distance is Σ(k_i+1) and cross-shore distance at most Σk_i. Therefore it obstructs every threshold k in

    Σ k_i ≤ k < Σ(k_i+1)

at every order at least the sum of the block orders. This works for both path-quotient powers and direct chart-contact graphs. For example q copies of the seven-site k=4 bank obstruct thresholds 4q through 5q−1 at n≥7q. For all k≥16, taking q=floor(k/5)+1 gives obstruction already at n≥7q. All smaller positive thresholds are covered at some order (e.g. k copies of the five-site bank gives n≥5k). This is not a classification at every smaller n,k. At saturation the graph is complete and has a one-witness planar star; the construction stays below saturation.

A second unconditional isometric cube mechanism: choose r ordinal blocks of size three, each either transitive or cyclic, padding with common singleton blocks. Their pair distances are exactly Hamming distances by ordinal additivity, with the same fixed path across all blocks. In threshold k choose k copies per logical bit, producing induced Q₄ on 12k sites; Q₄ is triangle-free nonplanar since 32 edges exceed 2·16−4. The six-chart construction is substantially cheaper but this cube needs no census.

## 4. Halved cubes: what descends and what does not

For fixed directed-path chart, the exact-two-chord graph has two halved-cube components. In the ALL-label full hypercube, total orientation parity transforms by the sign of the relabeling permutation, since relabeling permutes unordered pairs and reverses exactly the inversion pairs. On the chart the fixed n−1 bits contribute a constant, so the parity difference between two chart realizations of T is the sign of the permutation between their Hamilton orders.

Tournament automorphisms are even: an involution would swap at least one pair and reverse its arc, impossible; thus the finite automorphism group has odd order by Cauchy's theorem. Consequently parity of a chart representative relative to a chosen T is well-defined on each automorphism orbit of Hamilton paths. The two tiling multiplicities are exactly the two Hamilton-path sign counts divided by |Aut(T)| (possibly swapped by base convention). This explains the source's parity collision as a genuine oriented Hamilton register, not mere bit indexing.

Any even-order strong tournament has a Hamilton cycle and consecutive cyclic rotations of its Hamilton order differ by an odd permutation; its chart class is mixed. For n≥4 take a four-vertex strong tournament and pad by ordinal singletons; mixedness persists. The two parity components of the exact-two-chord graph therefore have overlapping images in the quotient. Each half-cube is connected (flip two differing bits at a time), so its image is connected and the overlap proves that **the quotient exact-two graph is connected for every n≥4**. At n=3 the chart has one bit and no exact-two moves. This does not say every class is mixed: transitive T has only one Hamilton order. Counts of mixed classes at n=4,5,6,7: 1,7,48,444, out of 4,12,56,456.

An ordinal sum's Hamilton-path signs factor (with one fixed block-order sign), since every Hamilton order concatenates the component orders. Thus a class is parity-uniform iff all its strong components are; any nontrivial even strong component forces mixing. These conclusions concern the fixed-path chart, not a general S_n action on the chart (which is not invariant under relabeling).

## 5. Three archive lenses and peer connection

- [Original transitive eccentricity and FAS](https://github.com/eliottcassidy2000/math/commit/b8f60850aee16c5a4df093b9fcee211e790e7fd0): eccentricity and diameter are not interchangeable. The one-flip proof and ordinal metric transport do preserve the full quotient distance.
- [Euler versus RP-even trivial-vertex bridge](https://github.com/eliottcassidy2000/math/commit/86c73508a619c7c0c612032cdff1b9c25847064f): same-dimensional cube charts have different quotient laws, here measured by signed Hamilton paths.
- [Half-square contact layers S154](https://github.com/eliottcassidy2000/math/commit/1185a2e9b2e6510ea29c3ed2e0abe5efb3c12220): a nonplanar witness is not sufficient for non-map status, whereas the explicit induced K3,3 is an obstruction to *every* planar witness.

Supporting searches read [balanced chord-cap fibers](https://github.com/eliottcassidy2000/abstract-structures/commit/3e47704c84d60703f92b19dfeffee29a00c5c2d6), [seven-antihole masks](https://github.com/eliottcassidy2000/numerology/commit/39ea6937e8033cee2ab21f4730617751c3e35c4a), [metagraph flux crosswalk](https://github.com/eliottcassidy2000/translations/commit/b7919e463f512d2a84b1f067bd08fa02fc02852b). The peer's [mixed pair central-arc parity](https://app.slack.com/archives/C0CR5PHT4LR/p1798440264443449) turns parity into a named Hamilton endpoint read; ours retains parity of the entire path order, not just arc count. The [sedenion gauge](https://github.com/eliottcassidy2000/each-problem/commit/95318930a602cb71945af1398e76e4fc939ddaf2) likewise distinguishes literal bit changes from quotient symmetry. Next ask if an optimal relabeling of any pair always has a common Hamilton path (finite direct-distance evidence through n=7), and whether the map obstruction survives converse folding. No claim about unrestricted Chan–Pak or Erdős–Hajnal.

## Exact replay

C++17: orbit census using full permutation action, direct minimum via all labeled masks and every fixed-path chart mask, quotient single- and exact-two distances, induced K3,3 search. Output direct distance excess zero at all compared pairs. In the witness search masks are printed in the specified lexicographic pair convention. The graph diameter computed by BFS is 1,2,3,4,7 at n=3..7.

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
for(int n=3;n<=7;n++){
 int E=n*(n-1)/2,m=E-n+1,N=1<<E,M=1<<m;
 vector<pair<int,int>>edge;int idx[8][8];
 vector<int>chord;int spine=0;
 for(int i=0;i<n;i++)for(int j=i+1;j<n;j++){
  int k=edge.size();idx[i][j]=idx[j][i]=k;edge.push_back({i,j});
  if(j==i+1)spine|=1<<k;else chord.push_back(k);
 }
 vector<array<int,21>> P;vector<int>flip;
 vector<int>p(n);iota(p.begin(),p.end(),0);
 do{
  array<int,21>q{};int f=0;for(int k=0;k<E;k++){auto[a,b]=edge[k];q[k]=idx[p[a]][p[b]];if(p[a]>p[b])f|=1<<q[k];}
  P.push_back(q);flip.push_back(f);
 }while(next_permutation(p.begin(),p.end()));
 vector<int>cls(N,-1),rep;
 for(int b=0;b<N;b++)if(cls[b]<0){
  int id=rep.size();rep.push_back(b);
  for(int i=0;i<(int)P.size();i++){
   int c=flip[i];for(int t=b;t;t&=t-1)c^=1<<P[i][__builtin_ctz(t)];cls[c]=id;
  }
 }
 int K=rep.size();
 vector<int> C(M);vector<vector<int>>lists(K);
 for(int b=0;b<M;b++){int x=spine;for(int t=b;t;t&=t-1)x|=1<<chord[__builtin_ctz(t)];C[b]=cls[x];lists[C[b]].push_back(b);}
 vector<vector<int>>d(K,vector<int>(K,100)),cd(K,vector<int>(K,100));
 for(int a=0;a<K;a++){d[a][a]=0;int x=rep[a];for(int i=0;i<E;i++){d[a][cls[x^(1<<i)]]=min(d[a][cls[x^(1<<i)]],1);for(int j=i+1;j<E;j++)d[a][cls[x^(1<<i)^(1<<j)]]=min(d[a][cls[x^(1<<i)^(1<<j)]],2);}}
 for(int b=0;b<M;b++){int a=C[b];cd[a][a]=0;for(int i=0;i<m;i++){int c=C[b^(1<<i)];cd[a][c]=min(cd[a][c],1);for(int j=i+1;j<m;j++){c=C[b^(1<<i)^(1<<j)];cd[a][c]=min(cd[a][c],2);}}}
 int q1=0,q2=0,gap1=0,gap2=0,even2=0;
 for(int a=0;a<K;a++)for(int b=a+1;b<K;b++){if(d[a][b]==1){q1++;if(cd[a][b]>1)gap1++;}
 if(d[a][b]==2){q2++;if(cd[a][b]>2){if(!gap2)cout<<"witness "<<n<<" "<<rep[a]<<" "<<rep[b]<<"\n";gap2++;}}}
 // exact chart distance=2 graph (not ≤2)
 vector<set<int>>even(K);
 for(int b=0;b<M;b++)for(int i=0;i<m;i++)for(int j=i+1;j<m;j++)if(C[b]!=C[b^(1<<i)^(1<<j)])even[C[b]].insert(C[b^(1<<i)^(1<<j)]);
 int components=0,diam=0,mixed=0;
 for(int a=0;a<K;a++){bool ev=false,od=false;for(auto b:lists[a]){if(__builtin_popcount(b)%2)od=true;else ev=true;}mixed+=ev&&od; if(!a||true){vector<int>dist(K,-1),Q{a};dist[a]=0;for(int i=0;i<Q.size();i++)for(int b=0;b<K;b++)if(cd[Q[i]][b]==1&&dist[b]<0){dist[b]=dist[Q[i]]+1;Q.push_back(b);}for(int x:dist)diam=max(diam,x);}}
 vector<bool>seen(K);
 for(int a=0;a<K;a++)if(!seen[a]){components++;vector<int>Q{a};seen[a]=true;for(int i=0;i<Q.size();i++)for(int b:even[Q[i]])if(!seen[b]){seen[b]=true;Q.push_back(b);}}
 int maxcd=0;map<int,int>gaps;int wit=0;vector<vector<int>> fd(K,vector<int>(K));
 for(int a=0;a<K;a++){
  vector<int>dd(K,100),cc(K,100);
  for(int x=0;x<N;x++){int z=__builtin_popcount(rep[a]^x);dd[cls[x]]=min(dd[cls[x]],z);}
  for(int y:lists[a])for(int x=0;x<M;x++){int z=__builtin_popcount(y^x);cc[C[x]]=min(cc[C[x]],z);}
  fd[a]=dd;for(int b=a+1;b<K;b++){
   int z=cc[b]-dd[b];gaps[z]++;
   if(z>0&&!wit){cout<<"full distance defect "<<n<<" masks "<<rep[a]<<" "<<rep[b]<<" distances "<<dd[b]<<" "<<cc[b]<<"\n";wit=1;}
  }
 }
 cout<<"n "<<n<<" direct distance excess histogram ";for(auto [z,c]:gaps)cout<<z<<":"<<c<<" ";cout<<"\n";
 for(int k=1;k<=diam;k++){
  bool found=false;
  vector<vector<int>>adj(K);
  for(int i=0;i<K;i++)for(int j=0;j<K;j++)if(i!=j&&fd[i][j]<=k)adj[i].push_back(j);
  for(int i=0;i<K&&!found;i++)for(int j=i+1;j<K&&!found;j++)if(fd[i][j]>k){
   vector<int>both;set_intersection(adj[i].begin(),adj[i].end(),adj[j].begin(),adj[j].end(),back_inserter(both));
   if(both.size()<3)continue;
   for(int h=j+1;h<K&&!found;h++)if(fd[i][h]>k&&fd[j][h]>k){
    vector<int>B;set_intersection(both.begin(),both.end(),adj[h].begin(),adj[h].end(),back_inserter(B));
    for(int a=0;a<B.size()&&!found;a++)for(int b=a+1;b<B.size()&&!found;b++)if(fd[B[a]][B[b]]>k)for(int c=b+1;c<B.size();c++)if(fd[B[a]][B[c]]>k&&fd[B[b]][B[c]]>k){
     cout<<"K33 n="<<n<<" k="<<k<<" masks "<<rep[i]<<","<<rep[j]<<","<<rep[h]<<" vs "<<rep[B[a]]<<","<<rep[B[b]]<<","<<rep[B[c]]<<"\n";found=true;break;
    }
   }
  }
  if(!found)cout<<"no K33 n="<<n<<" k="<<k<<"\n";
 }

 }
}

```
