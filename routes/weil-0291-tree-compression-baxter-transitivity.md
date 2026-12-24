# S90 transfer 291: tree-edge compression of a transitive tournament is a Baxter detector

Source [S90 tree-edge trijection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session90_even_graphs_odd_descent_20261029/trijection/TREE_COMPRESSION.md). For a marked tree F on n vertices, compress a tournament T to its n−1 edge carrier by comparing the outer endpoints of each pair of distinct tree edges. The map retains the original tree orientation separately. Here we restrict T to a transitive tournament, equivalently a strict total vertex ranking π.

## Local triangle law

A triple of tree edges either all lie along one simple tree path, or their minimal connecting subtree has a branch where they occupy three separate arms (possibly after subdividing common connecting paths). In the latter case the three edges have one common outward endpoint each: comparisons in their compressed triple are precisely the restrictions of π to those three endpoints. No directed triangle is possible.

For collinear edges in order e,f,g, write a,b for the two endpoints of middle edge f along the path, u the outer endpoint of e and w the outer endpoint of g. These four vertices are distinct. The three compressed arcs on e,f,g compare u with b, a with w, and u with w. Thus a directed triangle occurs iff
 a<w<u<b in rank, or b<u<w<a in rank.
Equivalently the standardizations of π(u),π(a),π(b),π(w) are exactly 3142 and 2413. This proves the complete obstruction for any tree.

In particular for every middle edge f=ab, delete it and let L,R be its a-side and b-side vertex sets. If π(a)<π(b), all vertices of L of rank strictly between π(a),π(b) must precede all such vertices of R; if π(a)>π(b) the sides reverse. This condition is necessary and sufficient for a transitive compressed tournament: any pair u∈L\{a}, w∈R\{b} yields unique outer edges on the path across f, and every triangle detection is covered. Checking the two rank extrema in each side suffices, so the test takes O(n²) after deletion-side data, rather than checking O(n³) compressed triangles.

## Exact path case and classical counting bridge

For a path v₁,…,vₙ, the four vertices above occur at positions i,j,j+1,k with i<j<j+1<k. So the source ranking permutation compresses to a transitive tournament iff it avoids the classical vincular patterns 3-14-2 and 2-41-3: precisely **Baxter permutations**. The total count over all transitive orientations is consequently the Baxter number B_n (not an unrestricted tournament count).
The classical counting formula, attributed to Chung–Graham–Hoggatt–Kleiman (1978), is
 B_n=Σ_{r=0}^{n−1} binom(n+1,r)binom(n+1,r+1)binom(n+1,r+2) / ((n+1)binom(n+1,2)).
Classical sources: [original enumeration paper](https://fanchung.ucsd.edu/mypaps/fanpap/24baxter.pdf), [primary source on the vincular characterization and floorplan relation](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v20i2p35), [Dulucq–Guibert on three nonintersecting paths and enumeration](https://www.sciencedirect.com/science/article/pii/S0012365X9700112X). These are known Baxter results; the present bridge is the explicit tree-edge compression criterion, not a new enumeration of Baxter permutations.

The star case has no collinear triples, so every n! transitive source ranking stays transitive. Conversely every nonstar tree has diameter≥3 and admits a path with three edges; assign the four endpoints the forbidden pattern and extend to an arbitrary full ranking. Thus the stars are precisely the marked trees preserving transitivity of **every** transitive source.

## Exact cyclic-triangle mean via the Wiener index

For uniformly random π, each collinear edge triple has four uniformly ordered distinct endpoints, so its cyclic probability is 2/24=1/12. A tripod triple has probability 0. With component sizes l_f,r_f after deleting edge f, there are (l_f−1)(r_f−1) collinear triples having f as the middle edge. Since the Wiener index W(F)=Σ_vertex pairs dist=Σ_f l_f r_f, we obtain
 E[c₃(compressed T)] = (W(F)−(n−1)²)/12.
For the n-path this is binom(n−1,3)/12; for the star zero. This quantifies exactly how tree geometry creates cycles from a transitive source. No assertion about general Hamilton path counts follows.

## Finite census

Independent exhaustive enumeration of every labelled tree and every transitive ranking through n=6, checking the mean identity for each tree. Each table record is (count of transitivity-preserving rankings | Wiener index, number of labelled trees). Results:
[{"n":2,"treeChecks":1,"perChecks":2,"types":[["2|1",1]]},{"n":3,"treeChecks":3,"perChecks":18,"types":[["6|4",3]]},{"n":4,"treeChecks":16,"perChecks":384,"types":[["22|10",12],["24|9",4]]},{"n":5,"treeChecks":125,"perChecks":15000,"types":[["92|20",60],["104|18",60],["120|16",5]]},{"n":6,"treeChecks":1296,"perChecks":933120,"types":[["422|35",360],["488|32",360],["508|31",360],["568|29",90],["600|28",120],["720|25",6]]}]
The path has the smallest number of transitivity-preserving permutations in this finite range (2,6,22,92,422); the star has the largest. The latter all-order result is proved above. The path's all-order minimum is a natural conjecture, not established by mean extremality: a larger mean need not imply smaller mass at zero.

Replay: enumerate Prüfer words of length n−2, delete smallest leaf at each step. Choose outer endpoints maximizing tree distance for each pair of distinct edges. For every permutation of n ranks count cyclic compressed triples directly, checking 12 times the summed count equals n! times (W−(n−1)²). There are 948,524 tree/ranking pairs across the stated n=2..6 range (sum 2+18+384+15000+933120=948524).

Three archive lenses: [tree compression](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session90_even_graphs_odd_descent_20261029/trijection/TREE_COMPRESSION.md), [Mac Lane pentagon and associahedral bookkeeping via stellohedral transport](https://github.com/eliottcassidy2000/each-problem/commit/ba0514ca8a11dc7340279b115bf2cb465480b8db), [named corner constraints](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687). The peer's [marked score-neutral flip](https://github.com/eliottcassidy2000/each-problem/commit/00ad2be702a9f9deddc747cba7487b5519cc986a) likewise shows that aggregate observables lose the exact named path. This criterion names the first invalid triple. No new A000568 or Chan–Pak solution.
