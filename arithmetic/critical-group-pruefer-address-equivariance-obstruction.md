# Critical-group and Prüfer addresses: exact equivariance obstruction

Conversation-corpus passage 73 (36955–37886). The shared cardinality n^(n-2) of trees and the complete graph's critical group is genuine, as is the marked Prüfer bijection. It does not make the two natural permutation actions equal. We quantify the obstruction even after marking a root, and give an exact CRT count for distinguishable addresses.

Let X have n>=2 vertices, r be a fixed root, and K_n be the complete graph's critical group. Let G=S_(X\{r}) act by relabeling. Trees below are labeled and oriented toward r; orientation is uniquely determined by the undirected tree.

**Critical-group fixed-set theorem.** For sigma in G let l_1,...,l_k be its cycle lengths on X\{r}. Then

    #Fix_K(sigma)=gcd(n,l_1,...,l_k) n^(k-1).

Proof. The usual least-leaf Prüfer construction chooses an order on X and is not equivariant under arbitrary relabeling. The critical-group action is independent of that choice: by the standard sum-zero presentation, reduction modulo n and deletion of the root coordinate gives K_n=(Z/n)^(n-1)/<(1,...,1)>. If a class is fixed then sigma a-a=c 1, and each cycle imposes l_i c=0 in Z/n. There are gcd(n,l_1,...,l_k) allowed values of c; for each c there are n initial values per cycle. Divide by n for the free common-translation action. This proves the fixed-set formula.

**Tree count for a transposition.** For a root-preserving transposition exchanging u,v, the two exchanged vertices must be leaves with a common parent. In the invariant rooted tree, their parents are exchanged, and because no vertex other than u,v moves, a parent equal to the other swapped vertex would make a directed 2-cycle. Thus both have the same fixed parent. No fixed vertex can have a moved parent. Their parent can be any of the n-2 fixed vertices and the remaining graph is an arbitrary tree on those n-2 vertices. There are therefore (n-2)^(n-3) invariant trees for n>=4. For n=3 there is one (root-centered star). The fixed-set discrepancy for n>=4 is

    #Fix_K - #Fix_trees = n^(n-3)-(n-2)^(n-3) > 0.

Consequently no root-preserving relabeling-equivariant bijection between tree addresses and K_n exists at n>=4. Without a root, zero in K_n is fixed by all S_n whereas no tree on n>=3 is fixed by all S_n; hence no fully equivariant bijection there either. The pointed n=3 case does admit an equivariant bijection: one fixed element and one two-element orbit in both sets.

**General rooted tree fixed count.** For each cycle length d of sigma let m_d be its multiplicity on X, including r at length 1. In a sigma-invariant rooted tree, parent maps are equivariant. For an orbit of length d the parent lies in an orbit of length e dividing d; there are e possible alignments. Orbit-parent choices form an actual rooted tree on the orbit set: cycles in the orbit quotient would create a cycle in the original graph. Conversely an acyclic rooted orbit-parent structure lifts for every alignment. Define B_d=sum_{e|d,e<d} e m_e. For d>1 all length-d orbits have a possible exit to lower divisors; the weighted matrix-tree theorem on m_d same-length orbits with a sink of total exit weight B_d gives

    #Fix_trees(sigma) = m_1^(m_1-2) product_{d>1,m_d>0} B_d (B_d+d m_d)^(m_d-1),

with m_1^(m_1-2)=1 at m_1=1. Each block must reach a lower divisor, so the block choices are independent. Its sink-reduced Laplacian is (B_d+d m_d)I-dJ, with eigenvalues B_d once and B_d+d m_d otherwise. The d=1 block has a named root and is an ordinary Cayley tree. This proof also supplies a concrete enumeration without treating the Prüfer word as a natural permutation representation.

**CRT refinement.** In the *chosen* Prüfer coordinates, append the root letter to a path word, so it has n-1 slots. For n=product q_i coprime prime powers and a fixed partition pi_i of the slots according to equality in chart i, the global equality partition is the meet (common refinement) of the pi_i. If the fixed root digit in each chart is prescribed, the number of synchronized words with these exact local partitions is

    product_i (q_i-1)_(|pi_i|-1),

where (a)_b is a falling factorial; the root block gets its prescribed digit, and the remaining blocks receive distinct digits different from it. The word describes a rooted Hamilton path iff the meet is discrete. This is an explicit count, not a canonical identification of natural representations. Summing over such tuples recovers (n-1)!, by CRT bijection to distinct nonroot letters.

Replay: 153 root-preserving permutations at n=2 through 6 and 158,623 permutation/address pairs. Decoded each Prüfer word to its literal edge set (rather than incorrectly permuting its letters), checked edge-set invariance and independently checked the normalized critical-group representatives. Both fixed-count formulas agree in every check.

Archive connections: [three-step boundary walks](https://github.com/eliottcassidy2000/math/blob/e19c12415f1d902392224c9125b2396f275cf5f5/04-computation/lean/TournamentH7/TournamentH7/LRCPairWalk.lean); [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee); [difference-set coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be). The preceding [graded exterior obstruction](https://github.com/eliottcassidy2000/each-problem/commit/bcd63247654a99f04ce103a591d112f67d80ccff) is genuinely equivariant before choosing a coordinate basis. These formulas locate exactly why the passage's marked address model cannot be promoted to an equivariant natural bridge without additional data. They give no automatic theorem about Moore degree 57, Chan–Pak, or absolute shtukas.
