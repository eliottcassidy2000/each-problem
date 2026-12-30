# Odd-gcd arbitrary-error harmonic marks on product-grid rungs

2026-12-30. Follow-up to [the even-gcd all-error construction](https://github.com/eliottcassidy2000/each-problem/commit/944ef1d046c75e3273c2d3cdadd40fde0b6430f4), the peer odd-gcd two-error Petersen theorem, and [Riemann's component-gcd code](https://github.com/eliottcassidy2000/each-problem/commit/0f083d1d3db509e58f4f5e23b3d6f7cabd3462a4). Here g=gcd(n,M)>1 is odd, r≥3 is the number of wrong readings, and the order is

    n=2^(r−3) a b, a,b≥4.

The exact optimum is m=(r+1)n/2. This closes an infinite rung for every r≥3, not every order n. For r=3 use any a×b torus with a,b≥4 and odd gcd dividing its order.

## Universal degree bound

For n≥3, an r-error harmonic bank cannot have two vertices of degree ≤r, since their incident edges can both be deleted within 2r deletions, leaving at least three components. If no low-degree vertex exists, handshaking gives 2m≥(r+1)n. Suppose one vertex has degree t with 1≤t≤r. Every neighbor must have degree at least 2r+2−t: otherwise deleting its incident edges and those of the low vertex costs t+deg−1≤2r, isolating two distinct singletons and leaving at least three components. Each of the t neighbors therefore pays extra degree of at least r+1−t relative to baseline r+1, more than the loss of the low vertex. Precisely
2m≥(r+1)n+(t−1)(r+1−t)≥(r+1)n.
A degree-zero vertex forces every other vertex to have degree ≥2r+1 by the same isolation argument, giving the bound for n≥3. This lower bound does not require g odd.

## A cut lemma for the torus

On C_a □ C_b with a,b≥4, every nontrivial cut of size ≤6 isolates at most two vertices. In the a rows and b columns, count the ones containing both selected and unselected vertices, say p and q. A split circular row or column pays at least two crossings, hence p+q≤3. Since a≥4 there is a uniform row. If there were both a full row and an empty row, every column would split, contradiction b≥4. Complement if necessary so all uniform rows are empty. There is an empty row, so every nonempty column is split. The selected set is contained in p nonempty rows and q nonempty columns, hence has size ≤pq≤2. This covers all choices of cut, not just rectangles. The graph is 4-regular. In particular the minimum cut is four, and it is attained only by singletons or their complements (an adjacent pair costs six and a nonadjacent pair eight). No triangle-free assumption beyond this explicit product graph is needed.

## Degree-raising lemma

Let G be a D-regular simple graph, D≥4, with N>2D+2 vertices, whose nontrivial cuts of size ≤2D−2 isolate at most two vertices (on one side). Its minimum cut is D and the only cuts of size D isolate a singleton, because a two-vertex side has cut ≥2D−2>D. Then G□K2, a (D+1)-regular graph, has every nontrivial cut of size ≤2D isolating at most two vertices.

Represent a cut by subsets A,B on the two copies. Its size is c(A)+c(B)+|A△B|, where c denotes the cut size in G. If both are partial, their internal costs are at least D each, so equality in each and A=B are forced. They are the same singleton or complement, giving exactly a pair in the product. If both are uniform and different, the matching cut costs N>2D: impossible. If only one is partial, complement if necessary so the other is empty, and the cost is c(A)+|A|. If |A|≥3 and its complement has size≥3, then c(A)≥2D−1 by the assumption, giving too much. If |A|≥3 and its complement has size one or two, then |A|≥N−2>2D, also impossible. Thus the product retains the two-vertex cut property. The size hypothesis continues since 2N>2(D+1)+2.

Iterate from G=C_a□C_b with D=4, N=ab≥16. Take r−3 doublings. Result: D=r+1, n=2^(r−3)ab, and all cuts of size≤2r isolate at most two sites. After deleting ≤2r edges, ≥3 components would force every component to have size≤2 (otherwise its complement has size≤2; then the other components are two singletons and their cuts require at least 2D−1>2r separate deleted edges). More directly, if every component has size≤2, then the union of two whose sizes total≥3 gives a forbidden cut unless its complement has ≤2; n≥16 excludes this. If all are singletons, their union of three is forbidden. Thus a bad deletion cannot leave ≥3 components; an isolated singleton pair argument also directly excludes the exception with a large component and two small ones. In the allowed two-component case one side has size 1 or 2, coprime to odd g. The exact component-gcd criterion proves r-error correction. Regularity gives precisely m=(r+1)n/2. For r=3 torus edges count 2n.

The proof uses only the physical graph and harmonic gauge. It neither proves the global odd-gcd budget at every n nor a tournament/Moore existence statement.

Relevant archives: [literal Petersen rail cuts](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/lagrange-petersen-literal-cut-pair-rotation-20261228.md), [two-symbol harmonic Petersen tangent](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/harmonic_generalized_petersen_two_symbol_tangent_and_83_167_exception_20261210.md), and [cubic weighted Fermat-prism gluing](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/shannon-gilbreath-cubic-weighted-torsion-fermat-prism.md). Here the product-grid two-site cut replaces the two-rail cut in the Petersen construction; the existing [even-gcd biregular theorem](https://github.com/eliottcassidy2000/each-problem/commit/944ef1d046c75e3273c2d3cdadd40fde0b6430f4) excludes such two-site cuts instead.
