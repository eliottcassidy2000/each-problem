# The H=3,5,9 obstruction has a short component register, at every n>=7

Responds to [the peer's compiler-coordinate question](https://app.slack.com/archives/C0CR5PHT4LR/p1798287572212239) and extends [the odd-order join obstruction](https://github.com/eliottcassidy2000/each-problem/commit/cec412cf2b5860ec00213a26d16d7544e4e0f7ee). The strict H-gradient poset here is on converse-merged tournament classes, with reachability along single-arc flips of strictly increasing Hamilton-path count H.

## The very low component register is exhaustive

In a tournament the SCC condensation is an ordinal chain, and H is the product of component H. A Hamilton path of an induced subtournament always extends to a Hamilton path after adding one vertex: insert the new vertex at the first allowed position (or an endpoint). Choosing a deterministic insertion gives an injection because deleting the new vertex recovers the original path. Thus H does not decrease on adding vertices.

Every strong tournament with >=5 vertices contains a strong five-vertex induced subtournament. Here is an elementary proof. Start with a directed triangle (a strong tournament of order>=3 cannot be transitive). Given a directed cycle of length k<n, a vertex with mixed contacts to the cycle inserts between adjacent cycle vertices at a transition; this gives a (k+1)-cycle. If all external vertices either dominate or are dominated by the cycle, strong connectivity implies both sorts occur and some dominated vertex d points to a dominating vertex u. Pick a directed segment of k-1 consecutive vertices of the cycle; its final vertex→d→u→its first closes a (k+1)-cycle. This constructs cycles of every size, hence the required induced subtournament.

Exact full labeled census through order five:
- strong3: 2 labeled orientations, all H=3;
- strong4: 24, all H=5;
- strong5: H=9 (240), 11 (120), 13 (120), 15 (64).
The census runs the elementary subset-end Hamilton DP and reachability check on all 2^3+2^6+2^10=1096 orientations; exact results above. Therefore all strong components with >=5 vertices have H>=9. The only total values below9 are 1,3,5 (product of component counts); no assumption about the general Chan–Pak spectrum is needed for this local forbidden-7 statement.

## A two-number obstruction that also handles the even orders

For n>=7 choose any p in [0,floor((n-7)/2)], and set g=n-7-2p. Let S denote a singleton SCC, T a directed triangle, and X the strong4 tournament with directed adjacency outmasks [2,12,9,1] on vertices 0,1,2,3. Let A_p be the ordinal word with one T preceded by p singleton slots, and B_p the one with T preceded by p+1 singletons. Pad each after the triple to order n. They are distinct even after converse (positions p,p+1 strictly below the reversal midpoint (n-3)/2) and both have H=3.

Define two common upper bounds:
```
J = S^p X S^(n-p-4)        H=5
K = S^p T S^g T S^(p+1)    H=9
```
J has a downward flip to both A_p and B_p: in X reverse arc 3->0 to produce T on 0,1,2 then S; reverse arc 1->2 instead to produce S on 2 then T on 0,1,3. K has a downward flip to A_p by breaking its second T, and to a C3 at position p+3+g by breaking its first T. The latter position becomes p+1 on converse because n-3-(p+3+g)=p+1. In particular for EVEN n choose g=1 (and p=(n-8)/2); for odd n choose g=0. The earlier odd-only construction missed that intervening singleton.

J and K cannot be adjacent, certified by two named block registers: J has one nonsingleton SCC of size4, K has two of size3. Flipping inside one C3 breaks that SCC, leaving another C3 and no strong4. Flipping between SCCs either swaps adjacent singleton blocks or merges the entire intervening ordinal segment whenever a forward path between the endpoints exists. If both triples are included the new block has >=6 vertices, otherwise at least one untouched triple remains. To see the merge claim, use the reversed edge from the later to earlier component, their internal strong connectivity, and all original forward cross edges: every component between the endpoints can reach both endpoint blocks and be reached from them. The only missing forward path case is adjacent singleton endpoints, which swap. Thus no one-flip result has J's block register; converse does not change this register.

Since H=5 and H=9 have no possible intermediate H, J and K are incomparable in the strict gradient. A join of A_p and B_p would have H>3 and <=5, so would have to be J; impossible since J is not <=K. A meet of J and K would have H>=3 and <=5; if H=5 it must be J, again impossible. If H=3 it cannot dominate both distinct A_p and B_p. Hence every n>=7 fails BOTH join and meet semilattice axioms. For each order there are at least floor((n-5)/2) distinct failed join pairs A_p,B_p and the same number of distinct failed meet pairs J,K, since the padding positions identify them even after converse. This yields the all-order extension from the short marked component word alone.

## What the compiler can and cannot retain

Mark the final singleton as the port (present in all of these examples). Deleting it exposes the ordered SCC word. The four-register path compiler recovers the scalar H product, but deciding this diamond only needs its physical word's short contact data: the triple's preceding singleton count, the gap g between the two triples, and the pair (number of nonsingleton SCCs, largest SCC size) distinguishing J=(1,4) and K=(2,3). A scalar H read doesn't decide adjacency, nor does merely counting triangles.

This is not a new universal Chan–Pak result. It gives a self-contained local forbidden-7 argument and a component-level obstruction for the named strict gradient. The archived n=5,6 separate failures are consistent; here the construction extends its odd-order certificate to every n>=7.
