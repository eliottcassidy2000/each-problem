# S285 follow-through: sharp uniform scalar stability on the marked stellohedron

2026-12-30. Frozen source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session285_five_web_20261112/holonomy/PROOF.md ; synthesis https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session285_five_web_20261112/SYNTHESIS.md . Chronological index 5342, S285, transfer 695/5415.

Use its marked partial-permutation graph G_k with append/delete and adjacent swap edges, pentagons and append/swap transport squares. The archive proves each cell boundary forms part of an integral basis, with one cell for every non-tree swap edge; and bounds the error on a swap of position i (zero-based), word length m, by (m-i-1)epsilon relative to the canonical append-tree potential. There is a sharp *optimized* uniform stability constant, not just a canonical bound.

For a scalar antisymmetric edge assignment delta with absolute circulation at most epsilon on every designated face, define

 E(delta)=inf_F max_{uv edge}|delta(u,v)-(F(v)-F(u))|.

Then sup_delta E(delta)/epsilon is exactly

 0 (k<=1), 1/5 (k=2), k-3/2 (k>=3).

For k>=3 a single padded braid hexagon certifies sharpness. The statement also holds coordinatewise for a finite-dimensional l-infinity target norm. It does not claim the same optimized bound for arbitrary Banach targets or nonlinear matrix transports.

## 1. The minimization is precisely a cycle-mean problem

For any closed directed walk gamma, an edge residual bound t implies |sum_gamma delta| <= t|gamma|. Conversely if every directed cycle obeys this inequality, attach a source with zero-weight arcs to all vertices and give every directed original edge weight delta(u,v)+t. There are no negative cycles, so shortest-path distances F satisfy F(v)<=F(u)+delta(u,v)+t. Reversal gives the lower inequality. Hence the optimum is attained and

 E(delta) = max_simple directed cycles |sum_gamma delta|/|gamma|.

It suffices to use simple cycles (a closed walk decomposes into them) and length-two backtracks contribute zero. This is also a finite Bellman-Ford feasibility check at any proposed tolerance t. Scalar gauges may be shifted by an arbitrary anchor.

## 2. Uniform upper bound

The archive's explicit filling for an adjacent swap has weight m-i-1, while append/delete edges have zero discrepancy. No edge has weight greater than k-1. The edges with weight exactly k-1 are just the swaps at position 0 among full-length words. These edges form a matching: each full word has exactly one such neighbor. In a simple cycle at most half its edges can be in this matching. All remaining edges have weight at most k-2. Thus for k>=3 the archive filling and triangle inequality imply

 |sum_gamma delta| <= epsilon [(k-1)/2+(k-2)/2]|gamma|
                    = epsilon(k-3/2)|gamma|.

The apparent canonical k-1 cost is not the best possible scalar gauge. At k=2 the graph is a pentagon and all closed-walk circulations come from this one cell, giving 1/5. At k<=1 there is no cycle.

## 3. Padded braid hexagon is an exact stable obstruction

Take the six permutations of three fixed names in the usual braid hexagon:
 abc, bac, bca, cba, cab, acb, abc.
Append the same fixed ordering of the remaining k-3 names to every word. This is a literal six-cycle in G_k. Three swaps occur at position0 and three at position1, so the canonical fillings have total count

 3(k-1)+3(k-2)=6k-9.

There is no cancellation of face coefficients: truncating any of the six edges down to length 3 still gives six distinct non-tree swap edges; at every longer length they remain distinct. The three position0 edges further truncate to the three distinct length-2 swaps, pairing each of the three unordered initial names. Every face is uniquely identified by its top swap edge (archive H2b), so the signed filling has exactly 6k-9 distinct faces each with coefficient +1 or -1.

Assign face circulations epsilon times these signs, and zero on the other faces. This is physically a valid antisymmetric *edge assignment*, since the archive cell boundaries are an integral basis of the graph cycle lattice. More explicitly zero the append-tree increments and solve recursively along increasing top word lengths, setting each new top swap from its prescribed face circulation and the lower swap term. Then the six-cycle has absolute circulation epsilon(6k-9), and every potential must leave max edge residual at least epsilon(k-3/2), as required. The same construction with one coordinate proves sharpness for finite l-infinity codomain. At k=2 set the lone face circulation to epsilon; at k<=1 use path integration.

This is the geometric distinction between testing local pentagon/square errors, and repairing them optimally over *all* gauges. A long tail adds one indivisible transport defect per braid edge at every level: the exact 6k-9 coefficient is a named support count, not a dimension analogy to the five-amplitude stress problem. It extends the archive's perfect coherence and its canonical approximate bound, not the Hamilton-count right-congruence or Chan–Pak conjecture.

## Exact independent controls

Enumerated all marked words through k=7 (5,16,65,326,1957,13700), and verified maximum degree in the top-weight edge subgraph is 1 (matching size k!/2). At k=3,...,20 enumerated the six canonical chains explicitly, recording the top-swap keys with coefficients. Their l1 counts were 9,15,21,27,33,39,45,51,57,63,69,75,81,87,93,99,105,111, exactly 6k-9. The proof above covers every k.
