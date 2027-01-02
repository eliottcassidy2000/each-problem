# Complete odd-value spectrum of even graphs at activity two

Transfer 2491, [KPS S31h](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1291-from-kind-pasteur-2026-06-22-kps-s31h-the-even-graph-spect.md). Here “even graph” means finite simple graph whose vertex degrees are all even, as in the source. The archive correctly notes K_r is even iff r is odd, but incorrectly extends this clique-spine statement to the entire independence-value spectrum. In fact the exact unrestricted spectrum is elementary and has TWO prime scars, not an alternating family. The [actual archived script](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/04-computation/even_graph_spectrum_scar_kps.py) enumerates only connected even graphs through seven vertices; its finite missing values such as 19 and 23 are therefore not permanent. They are immediately realized by K9 and K11. This concerns I(G,2), not the Hamilton count of a tournament.

## Theorem

Let I(G,2)=sum_{independent sets S of G} 2^|S|. Across all finite even graphs, including the empty graph, the spectrum is precisely the positive odd integers other than 5 and 13. Across all nonempty connected even graphs it is precisely the positive odd integers other than 1,5,9,13,21. Hence every odd prime except 5 and 13 occurs even in a connected even graph.

Proof: always I(G,2)=1+2n mod4, n=|V(G)|, since every set of size at least two contributes a multiple of four. This implies any value 1 mod4 needs even n; a value 3 mod4 needs odd n. The latter are all realized by odd cliques K_(2a+1), giving 4a+3 for a>=0. These are connected.

For n even take the complement F of G. G is even iff every vertex of F has odd degree (because n-1 is odd). If F is triangle-free, independent sets of G are cliques of F and have size at most two. Thus

    I(G,2)=1+2n+4|E(F)|.

Take F to be a disjoint matching on n even vertices; then |E(F)|=n/2 and I=4n+1. This gives every H=4K+1 with K positive even (H=9,17,25,...). For n>=4 the complement is connected, because the complement of a disjoint union with at least two nonempty components is connected.

For K odd >=5, use n=K-1 even vertices, and take F to be one claw K_(1,3) plus a disjoint matching on the rest. Every degree is odd, F triangle-free, and |E(F)|=n/2+1. Thus I=4n+5=4K+1, giving all H=21,29,37,... . When K>=7 the complement is connected (at least one claw and one separate matching edge). For K=5 the complement is a triangle plus an isolated vertex, giving H=21 only disconnected.

The empty graph gives 1. To exclude the remaining cases, every odd-degree graph F on even n has |E(F)|>=n/2, and cliques of size >=3 only contribute positive additional terms. Thus I(G,2)>=4n+1 for even n. For H=5,13 this forces n<=2, which permits only n=0 giving H=1 or n=2 edgeless even giving H=9. At H=9 the two-vertex edgeless even graph is disconnected. At H=21 the same lower bound and parity force n<=4. An even graph on four sites is empty, a triangle plus isolate, or C4 (because degrees only 0,2); their polynomial values are respectively 81,21,17. So no connected even graph realizes 21. This completes both spectra.

## Meaning of the parity contrast

The clique spine itself has the archived alternating parity behavior, but nonclique complements of matchings and one claw fill the remaining spine gaps from 17 on, with just two unrestricted exceptions 5 and 13. In particular 9 occurs as two isolated sites, 13 is impossible, and 21 is attainable though not connected. The theorem heals the tournament 7-scar and creates a different exact pair of scars. The [THM-1370 tournament exclusion](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/01-canon/theorems/THM-1370-h-spectrum-omits-7-21-all-n.md) excludes 7,21 but does not prove the tournament universe has no further prime gap. Equal numerical evaluations on two object classes do not identify their carriers, and the above even graphs are not claimed to be tournament odd-cycle conflict graphs.

## Replay

For n=0..7 enumerate the entire binary cycle space using arbitrary edges on vertices 0..n-2 and add each edge to the root vertex n-1 to correct parity. Count independent subsets exactly and connected components. This verifies both excluded-value assertions in the finite bank and checks the explicit construction for every odd target through 201 by its literal complement edge counts. The replay comprised 33,869 even graphs and 99 constructive targets. The algebraic proof covers all orders without enumeration.
