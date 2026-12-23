# S208: exact minimum odd-capacity forest census and UST probability

Sources: [odd-capacity parity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session208/native-capacity-parity/PROOF.md), [two cubes and six squares](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session208/core-geometry/PROOF.md). The old sharp minimum is 40 odd fundamental-cut capacities on the labelled order-four native metagraph. We count every minimizing forest and every tree attaining that minimum.

**General identity.** In any connected loopless graph G on an even number of vertices all of odd degree, let J_T be the odd-capacity edges of a spanning tree T, canonical capacities being unit fundamental-cut sizes. If J is a spanning forest with odd degree at every vertex, then J_T=J iff T contains J. Consequently the uniform spanning tree probability is
```
Pr(J_T=J)=tau(G/J)/tau(G),
sum_T z^|J_T| = sum_(odd spanning forests J) tau(G/J) z^|J|.
```
Here tau counts spanning trees of a multigraph, quotient loops dropped and parallel edges retained. Indeed the source's parity law makes J_T the unique V-join contained in T. Thus containing any fixed odd spanning forest forces it to be that unique V-join. Contracting J gives a bijection between trees containing J and trees of the quotient, with actual edge identities preserved. For a positively weighted random spanning tree, replace tau by the weighted tree sum and multiply each quotient term by the product of weights of J. This partitions tree mass by actual odd transport geometry, not by tree count or degree alone.

**Order four.** The exact number of minimizing odd forests is 81=9². Each of the 24 H=1 leaf edges is compulsory. Each of the 16 H=3 vertices requires at least one other edge, and the H=3 vertices are independent. To attain 40 one must choose exactly one A-edge at each H=3 vertex, no B-edges. Each H=5 midpoint has one compulsory leaf edge and exactly two A neighbors; its extra chosen degree has to be even. Thus either both A edges at that midpoint are selected or neither, precisely a perfect matching of each suppressed cube. Each cube has nine perfect matchings (three coordinate-parallel and six others, or count by the permanent of the 4-by-4 matrix J-I). Hence 81 forests, each consisting of stars or pairs and therefore acyclic.

The exact quotient tree-count histogram (all 81 forests) is:
```
tau(G/J)          number of forests
22649241600000     3
23914060185600    24
23924496960000    12
24571330560000    24
25165824000000     6
25195364352000    12
```
Their total is 1,972,030,382,438,400; the total number of spanning trees of the labelled 64-vertex graph is 547,187,354,725,515,264. The exact probability a uniform tree attains the sharp parity minimum is
106989495575 / 29686813949952 = 0.003603939976697... .
Thus symmetry-agnostic sampling typically misses the optimum: only about 0.36% of trees attain it. Even among the minimizing forests the tree multiplicities differ; uniform odd-forest sampling and uniform-tree conditioning are distinct laws.

Independent exact replay algorithm (all integer operations):
1. Enumerate the 64 lexicographic six-bit tournament masks and all 24 vertex permutations. For each directed spanning path keep its three arcs and flip the other three; deduplicate unordered edges. Degrees give 24 leaves, 16 degree-three, 24 degree-five vertices.
2. Include all leaf edges; for every degree-five vertex record its pair of degree-three neighbors. Recursively take the least remaining degree-three vertex and branch on every recorded pair containing it and another remaining vertex, removing both. Each terminal list of eight pairs gives one of the 81 forests by adding the two literal A edges at their named midpoint.
3. For each forest, union-find its connected components; build the quotient Laplacian by traversing the 96 original edges, incrementing diagonal and decrementing offdiagonal for each intercomponent edge. Delete one row and column; evaluate its determinant by fraction-free Bareiss elimination. Sum exact integers. Repeat with just the compulsory leaves contracted to get the total number of trees. The same routine gave all six multiplicities in the histogram (no floating eigenvalue computations).

Historical roots: S145 shared-source matching factor, S152 orthogonal ear-cut variance, S192 interval-cycle counting law. The two-cube equivalence is special to native order four; the forest-contraction mass identity holds at all orders and helps quantify uniform sampling versus minimum parity repair. No general connectivity, distortion optimum, or Chan–Pak coverage claim.
