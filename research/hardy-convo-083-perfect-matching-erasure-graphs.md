# C083 — exact arbitrary measurement graph and optimal single-erasure matching-register decoders

Personal source pass: convo.md lines 41,001–41,500, SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. This passage develops odd/even blue dimensions, atoms of the admissible Chan–Pak monoid, the pentagon-plus-isolated-point matcher, Mac Lane versus switching coherence, and the 4+5+6 forest root census. Extend the named matching register from one fixed cycle to every measurement graph, including erasures. No Hamilton-path count is computed.

## 1. The complete matching-sign kernel

For n=2m≥4, two labeled tournaments with the same signed perfect-matching terms differ on bits x_ij=s_i+s_j+c in F₂, with Σs_i+mc=0. The common complement of all s_i is redundant. This is the [archived complete kernel](https://github.com/eliottcassidy2000/math/commit/cfd6f45e5460625ba6a91d9cb596d047a2699b36). For completeness compare the three pairings of any four vertices using one fixed matching on the remaining sites. Fix root 0; the adjusted differences x_ij+x_0i+x_0j on nonroot pairs are all equal to c since all four-cycle sums vanish. Choose s_0=0 and s_i=x_0i+c. Conversely any such bits give the same matching sums exactly under the displayed parity constraint. Hence the kernel is a binary linear space of dimension n−1.

## 2. Any named measurement graph

Let G on all n vertices have k connected components (isolated sites count). Define δ=1 if any component has odd order and 0 otherwise. Define η=1 if G is bipartite and either δ=1 or the total size b of one chosen bipartition shore in each component satisfies b≡m mod2; otherwise η=0. When δ=0 the parity b is independent of each component's coloring choice.

**Exact residual dimension: k−1−δ+η.** For c=0, spins are constant in each component; the global parity equation is nontrivial exactly when δ=1, and common complementation costs a further dimension. For c=1, spins must form a proper two-coloring. Arbitrary component inversion changes Σs_i by its order. Thus the c=1 affine coset exists iff η=1, in which case it has exactly as many elements as the c=0 subgroup. The reported dimension follows.

Consequently a clean decoder is exactly one of:
- connected nonbipartite, or connected bipartite with shore parity b≠m mod2;
- exactly two components, both odd, at least one nonbipartite.

The odd (n−1)-cycle plus isolated site is only one option. All remaining component patterns fail.

For any measurement support E(G), the minimum Hamming distance between the restricted matching-fiber readings is the smaller of
  min_{S nonempty proper, |S| even} |δ_G(S)|,
  min_{|S|≡m mod2} (|E(G)|−|δ_G(S)|).
These are respectively the c=0 even-cut codewords and the c=1 same-shore codewords. In the complete graph n=2m this distance is min(2(n−2),m(m−1)). A zero minimum indicates a noninjective bank. This also reduces adversarial bit error correction to two specific graph optimization tasks rather than all tournaments. A measurement graph survives e erasures iff every deletion of e measured edges remains a clean decoder, equivalently the displayed minimum distance exceeds e.

## 3. Optimal one-erasure banks, classified

Every one-erasure bank has at least n edges by rank n−1. For n≥6 even this lower bound is attained by two disjoint odd cycles partitioning the labels, for example C₃ ∪ C_(n−3). After deleting any one edge the components remain odd and the untouched cycle is odd. At n=4 the exact minimum is six: every edge belongs to one of the c=1 balanced-shore matching codewords of weight two, so omitting even one edge leaves distance at most one. The full K₄ has distance two.

Here is the complete shape classification of banks with n edges for even n≥6:

(A) Two odd cycles (both lengths≥3), or two odd cycles joined at exactly one vertex with one isolated site elsewhere. Both withstand deletion of any edge. Conversely, if the clean bank has two odd components, no bridge is allowed (deleting it gives three components). If both components are nontrivial, bridgelessness and n edges force each to be unicyclic, hence a cycle. If one is isolated, the other is bridgeless bicyclic: suppress degree-two paths, obtaining either a figure-eight or a theta. The theta always has an edge whose deletion leaves no odd cycle: either all cycles are even, or the two odd cycles share an arm whose deletion leaves the even cycle. Thus only a figure-eight of odd cycles works.

(B) A connected odd unicyclic graph: every branch attached to a cycle vertex, including that cycle vertex itself, has EVEN total size; every bridge separates an ODD subtree from the cycle; and n≡0 mod4. To prove necessity, a connected graph with n edges is unicyclic. If its unique cycle is even, any bridge deletion either leaves a bipartite pair or too many parity freedoms, so cannot work (an even cycle with no bridges already fails). For an odd cycle, every bridge deletion must leave two odd components, so every detached subtree is odd. Deleting a cycle edge yields a tree whose two-coloring must have shore parity different from m. For consecutive cycle-edge deletions the tree colorings differ (up to common complement) precisely on the one branch between those edges. Thus the shore parity is constant iff every branch size is even; all must be even to decode every tree. With odd detached subtrees, each nonroot branch vertex has an even number of children, and the root has an odd number (because the full branch size is even). Every level after the first has even size, so each of the two color classes of every branch has odd size. The global shore parity is therefore odd, as there are an odd number of cycle vertices. It differs from m iff n≡0 mod4. All these conditions are also sufficient by the clean-decoder rule.

No n-edge connected optimum at n=6; the labeled census is 100 = 10 disjoint-triangle pairs + 90 two-triangle figure-eights with one isolated site. At n=8 both shape categories occur: the connected example uses C₃ with 1,1,3 leaves on its vertices. This is an odd-component parity law, not a Mac Lane bracketing equality.

## 4. Exact replay

Enumerate all graphs on 4 and 6 labels, and 5000 seeded masks at each of 8,10,12; compare the dimension formula against direct enumeration of every matching-kernel word (47,832 graphs). The exhaustive one-erasure count at order 4 is {6:1}; at order 6 it is {6:100,7:1620,8:4065,9:4455,10:2943,11:1365,12:455,13:105,14:15,15:1}. Exact sample tests are checks, while the above argument proves the arbitrary-order law.

```python
from itertools import combinations
from collections import Counter
def kernel(n):
 E=list(combinations(range(n),2));m=n//2
 return [sum(((s>>i&1)^(s>>j&1)^c)<<k for k,(i,j) in enumerate(E)) for s in range(0,1<<n,2) for c in range(2) if (s.bit_count()+m*c)%2==0]
def law(n,E,H):
 adj=[[] for _ in range(n)]
 for k,(i,j) in enumerate(E):
  if H>>k&1:adj[i].append(j);adj[j].append(i)
 color=[-1]*n;k=o=b=0;bp=True
 for i in range(n):
  if color[i]>=0:continue
  k+=1;color[i]=0;q=[i]
  for v in q:
   for w in adj[v]:
    if color[w]<0:color[w]=1-color[v];q.append(w)
    elif color[w]==color[v]:bp=False
  o+=len(q)%2;b+=sum(color[v] for v in q)
 delta=int(o>0);eta=int(bp and (delta or (b+n//2)%2==0))
 return k-1-delta+eta
import random
rng=random.Random(83)
for n in (4,6,8,10,12):
 E=list(combinations(range(n),2));B=kernel(n);cnt=Counter();checks=0
 Hs=range(1<<len(E)) if n<=6 else [rng.getrandbits(len(E)) for _ in range(5000)]
 for H in Hs:
  s=sum(x&H==0 for x in B);assert s==1<<law(n,E,H)
  checks+=1
  if n<=6 and min((x&H).bit_count() for x in B if x)>=2:cnt[H.bit_count()]+=1
 print(n,checks,dict(sorted(cnt.items())))

```

Three archive lenses: [signed Pfaffian pentagon kernel](https://github.com/eliottcassidy2000/math/commit/cfd6f45e5460625ba6a91d9cb596d047a2699b36) supplies the literal register, [Moore-57 pentagon return decoded by one tree count](https://github.com/eliottcassidy2000/math/commit/00c0bce843ebbcd53ea44ac3d01ac573da81ba40) is a contrast in scalar versus physical measurements, [Petersen's five matching address bits](https://github.com/eliottcassidy2000/math/commit/0a87dbfb06a26c68485baac7db2a32efb9856fd8) separates matching addresses from the graph of actual edges. Gauss's [slow Walsh parity optimizer](https://github.com/eliottcassidy2000/each-problem/commit/2ff7588ec290106af3f08b7edd35fbd50aa3570d) is a stochastic analog: this exact fiber has two genuinely different obstruction sectors, cut and same-shore, and a marked walk would need to retain both. The next sharp question is minimum graph size to correct one wrong measured bit (distance≥3), or to survive two erasures. No unrestricted Chan–Pak or Moore conclusion.
