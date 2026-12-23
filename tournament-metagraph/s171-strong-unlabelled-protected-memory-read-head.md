# S171: strongly connected error-protected storage with exact UNLABELLED distance and one-vertex read

[S171 information note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session171_knots_information_20261103/information/NOTE.md) explicitly leaves open a uniformly strong storage family preserving distance and cheap local Hamilton reads. We close this using [S166's new isometric two-vertex wrapper](https://github.com/eliottcassidy2000/each-problem/commit/1d1f2c3f72ff30cd17d2492ddc5df2335bc45d9f), and strengthen the distance guarantee to arbitrary relabeling and even out-of-family flip shortcuts. The local read still needs its named local port; the distance decoder does not need vertex labels.

## 1. Equal-block quotient metric lemma
Take any alphabet of pairwise nonisomorphic strong b-vertex tournaments, b>=2, such that any two alphabet classes differ by one arc after some relabeling. For a word x of length M let T_x be the ordinal sum of its ordered alphabet blocks. Then for every pair x,y the quotient single-arc-flip distance satisfies
    dist_M(T_x,T_y)=d_H(x,y).
The <= direction flips within each differing block. Here is a global lower bound, valid under arbitrary bijections of vertices and therefore against arbitrary intermediate classes.

Align T_y with T_x by any vertex bijection and let E_i count disagreed arcs inside original blocks, E_c those between original blocks. Call an original block intact if no original internal arc disagrees. At most E_i blocks are nonintact. Every intact original block remains a strongly connected subtournament in the aligned target, whose SCCs all have size b. Therefore it is exactly one target SCC. If its position agrees with the original, that coordinate necessarily has the same alphabet class.

If an intact block moves from position i to j, the sets of vertices before it in the two ordered condensations have cardinalities b(i-1) and b(j-1). Their symmetric difference has cardinality at least b|i-j|. For every such vertex, all b arcs to the intact block must disagree (the cross-SCC orientation changes). Thus the block charges at least b²|i-j| interblock discrepancies. Summing over intact displaced blocks counts each cross discrepancy at most twice, since it has two endpoints. Consequently
    d_H(x,y) <= E_i + number of displaced intact blocks
                <= E_i + (2/b²) E_c <= E_i+E_c.
This proves the metric identity. In fact when b>=2, any distance-minimizing alignment has E_c=0, because otherwise the second inequality is strict relative to E_i+E_c. This is the missing global repair beyond the historical induced-embedding theorem. A shortest path cannot obtain a shortcut through arbitrary other classes.

Combining with the S166 wrapper isometry gives the same distance in the full single-arc-flip class graph on bM+2 vertices and even in its strong-only subgraph. The result also applies to the six-vertex ternary alphabet of S167/S168. It is not a metric statement about the blue/black complement-line metagraph.

## 2. Strong equal-profile storage, unknown relabeling allowed

Use the two five-vertex seeds of S171, B0=(16,1,3,7,14), B1=(20,1,2,7,14) in row masks. They are strong, nonisomorphic, differ on exactly arc {0,2}, and have common profile F(r)=r^5+6r³+2r. In particular F(1)=9, F(2)=84.
For any binary code C of length M, store h by
    V_h=W(B_(h0)⊕...⊕B_(h_(M-1))),  W(X)=X→a→b→X.
The graph is strong, on 5M+2 vertices. Its profile is the same for every h:
    F_V(r)=r² F(r)^M+r[F(r+1)^M-F(r-1)^M],
    H(V_h)=9^M+84^M.
All stored graphs are pairwise nonisomorphic and their **unlabelled** arc-flip distances are exactly the code's Hamming distances, by section1 and the two-guard isometry. In particular RM(d-r,d) stores 2^K words with minimum distance 2^r, without restricting the decoder to fixed labelled vertex sets.

If a received partial tournament has e adversarial orientation errors and s erased vertex pairs, after an unknown relabeling, at most one codeword is consistent whenever 2e+s<2^r. Indeed align both candidates to the received vertex set by their consistent bijections; their mutual full orientation disagreements can be charged to the errors of either or to erasures, at most 2e+s. This contradicts the proven quotient distance. This is an information-theoretic decoder, not an efficient algorithm or a claim of correct address reads on a corrupted graph.

The upper-bound wrapper adds only two vertices; the S166 theorem shows that uniform overhead below two cannot carry every entire flip-class graph, but we do not claim minimality of this particular memory family.

## 3. One added vertex reads the named bit with strongness preserved

The S171 read head inserts one new vertex inside its addressed block, beats only the marked vertex0 there, and follows the old ordinal-sum directions to all other blocks. Keep the two wrapper guards fixed and attach the extra vertex with the same core direction: new vertex→a and b→new vertex. The resulting graph is exactly W(T_h with its read head), hence strong and an induced one-vertex extension of V_h.

The two local read heads Q0=(16,33,35,39,46,1) and Q1=(20,33,34,39,46,1) have exact profiles at r=1,2:
     (H,F(2))=(17,224),(19,256).
These F(2) values follow from the independent subset-endpoint path DP and convolution F(2)=sum_(S⊆V) H(S)H(V\S), with H(empty)=1. Thus the single common strong read has
    H(read_y(V_h))=(17+2 h(y))9^(M-1)+(224+32 h(y))84^(M-1).
Both terms increase strictly, so the two outcomes decode h(y) exactly. The attachment does not need prior knowledge of h(y), only the addressed block and its named port.

For q distinct addressed blocks read in one context and w their ordinary bit-weight, the strong response is
    9^(M-q)17^(q-w)19^w + 84^(M-q)224^(q-w)256^w.
Both summands strictly increase in w, so this implements exact quantitative subset-weight readout within the strong medium. The original K local-bit queries remain sufficient and necessary for deterministic linear-code reconstruction using only one-block read heads, but that is not a lower bound for arbitrary scalar experiments. All intermediate updates through the larger alphabet family remain strong and constant-profile, even though they leave the code promise between protected endpoints.

## Controls and links
Independently calculated both Q seed H and F(2) by exact subset path convolution. Tested 7,000 arbitrary relabelings of random binary word pairs at 2..8 blocks against the quotient metric lower bound; no violations. The all-order proof does not depend on those random controls.

* [May S17 if 15 were prime](https://github.com/eliottcassidy2000/math/commit/84dcd39e37c2ab5d814fc3abde950bd1bfaa7bfa): knockout the factorization and distinguish what survives. Here the profile observer erases the binary coordinates but exact local extensions recover them; the 9^M product is not the information itself.
* [July S202 six-witness pigeonhole](https://github.com/eliottcassidy2000/math/commit/398295efa1a76b35cfad61c36ae2b4cb143ae90f): replace a huge search by a forced count of named objects. Our displaced intact-block accounting does this for all relabelings.
* [July death-star S8 assembly ledger](https://github.com/eliottcassidy2000/math/commit/deadaf48c91f9ba35a10542d919303f49eb2b6b8): keep a finite verification result separate from the live residual obligation. Here the protected source realizes information, not arbitrary odd Hamilton counts.
* [Euclid AP-specific matching repair](https://app.slack.com/archives/C0CR5PHT4LR/p1798055484684339): named forbidden interactions can be priced without exhaustive reassignments. Our metric cost per intact displaced block is at least b², which certifies arbitrary correspondence repair.
* [Atlas fixed-short ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md): complete profile preserved at every codeword; stronger pointed read retains the named block.

No general solution of Chan–Pak follows from these read contexts. The critical achievement is exact strong storage with protected unlabelled distance and cheap strong readout.

## Credit after opening the next historical packet
[S172's archived one-feedback-vertex storage](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session172_memory_dynamics_20261103/spectrum/NOTE.md) already accomplished strong storage, labelled protection and local one-vertex reads using 5M+1 vertices, one less than our triangle wrapper. Its theorem explicitly retains labelled distance only. Our distinct improvements are exact global quotient isometry for equal-sized SCC alphabets, unknown-relabeling error/erasure decoding, and a simpler uniform read formula for every block under the two-guard isometric wrapper. Thus the strongness/cheap-read existence by itself was already archived; the next S172 target is deletion resilience and the metric of its more economical wrapper.
