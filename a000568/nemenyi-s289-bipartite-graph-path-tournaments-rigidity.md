# S289: all regular bipartite graph path tournaments are rigid

[Actual S289](https://github.com/eliottcassidy2000/math/commit/b89daa0cc6888137119085c6d0a9bd696db5f077) proposes graph-derived tournaments for the cube, Paley(9), and Petersen and suggests path independence. The path-order chart has a quite different all-order rigidity law on regular bipartite graphs, with exact finite censuses for those next examples.

Let G be an r-regular simple graph with a Hamilton path p_0,…,p_(n−1). On path positions, orient i→j for i<j exactly when {p_i,p_j}∈E(G), else j→i. Write b_i for the number of G-neighbors earlier than p_i. The score is
s_i=i+r−2b_i.
Indeed i earlier sites would all be wins in the all-backward tournament; the graph edges reverse b_i of these and add r−b_i later wins. In particular s_i parity identifies position parity given r.

**Theorem.** For every regular bipartite G with a Hamilton path, every such tournament is rigid, two path charts give the same ordinary tournament class iff their labeled graph edge masks agree, and their tournaments are converses iff their edge masks are reflected by path reversal. Consequently the number of ordinary tournaments produced from G is exactly the number of Hamilton paths of G divided by |Aut(G)| (directed paths counted); the number of merged ones is the number of reversal-orbits of those labeled masks. This holds at every size, not just cubes.

Proof: a Hamilton path alternates bipartition sides. Regularity implies equal side sizes (r>0), so n even. In either parity shore no graph edges occur; the tournament there is transitive in decreasing index order. The score parity criterion intrinsic to the tournament forces any ordinary isomorphism between charts to map each parity shore to itself and preserve its total order. This determines every index, so the map is identity. The tournament edge mask then determines the graph edge mask, proving rigidity and injectivity. Any converse map must exchange score parity (n−1 odd), hence exchange the two shores and reverse their orders; on equal-sized alternating shores that map is exactly i↦n−1−i. Thus the only possible converse is the reflected chart. The graph automorphism action on directed Hamilton paths is free, and two paths yield identical labeled graph masks precisely if they differ by a graph automorphism. This proves the count. No Hamilton-path-transitivity hypothesis is required.

## Exact cube and Paley(9) census
For Q_3 on binary triples (one-bit adjacency), DFS over all directed Hamilton paths gives 144 paths and exactly three distinct labeled masks, each repeated 48 times. All three masks are reflection fixed, so the theorem already gives three ordinary and merged rigid self-converse tournaments. Exact Hamilton-path subset DP gives H=481,485,521. Representatives (integer names 0…7, flip one binary bit for graph adjacency):
- H=485: 0,1,3,2,6,4,5,7;
- H=481: 0,1,3,2,6,7,5,4;
- H=521: 0,1,3,7,5,4,6,2.
Thus the cube is not path-independent despite a large graph automorphism group.

For Paley graph on nine sites use its rook graph realization: vertices pairs in F₃×F₃ represented by 3i+j, distinct vertices adjacent iff one coordinate agrees. (The square directions in F₉=F₃[i] are the two coordinate axes, so this is the undirected Paley(9) graph.) It is regular but not bipartite, so the theorem does not apply. Exact directed Hamilton path DFS gives 1512 paths and 21 distinct masks each repeated 72 times. For every pair of resulting tournament masks, score-filtered permutation backtracking establishes all 21 are ordinary distinct; all are rigid; exactly three are self-converse and the remaining 18 form nine converse pairs. Thus 12 merged classes. Exact H distribution:
| H | number of ordinary charts |
|--:|--:|
|2161|1|
|2191|2|
|2205|1|
|2323|2|
|2361|2|
|2411|2|
|2421|2|
|2429|2|
|2445|2|
|2447|2|
|2465|2|
|2853|1|
The three singleton H values correspond to the three self-converse charts. The graph permutation symmetry is not tournament symmetry.

Replay method: for each graph build all no-repeat paths by adjacency DFS, group by lexicographic upper triangular graph bitstring in path order. Construct orientation matrix with upper entries equal to graph bits and lower entries their complements. Compare ordinary and converse charts only using permutations matching scores, rejecting whenever a mapped arc between already assigned sites differs. Count automorphisms with the same search against itself. Compute H via dp[S,v]=sum of dp[S\{v},u] over u→v, initialized singleton paths to 1. This is a finite exact census, not an asymptotic extrapolation. Cube rigidity is proved independently at every regular bipartite order; Paley(9) rigidity is finite.

Three roots: [Moore/Pythagorean gluing](https://github.com/eliottcassidy2000/math/commit/098fffc807ebc2d7f8c5d31e499bd79d9bbebfb7), [finite score correction](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [Heawood Smith phases](https://github.com/eliottcassidy2000/math/commit/ed481d40dc57358a52904944bdf9135f047c7a03). The regular-bipartite parity shore is an intrinsic orientation mark, which converts graph path orbits into actual tournament class distinctions.
