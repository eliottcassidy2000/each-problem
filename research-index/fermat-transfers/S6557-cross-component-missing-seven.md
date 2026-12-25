# S6557 — Complete cross-component one-missing-pair classification at height seven

Source: [binary matrix one-defect boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_binary_matrix_one_defect_boundary_20261202/README.md). **Proved for the cross-SCC defect case, with exact finite census.** In a one-missing-pair digraph of positive height, every SCC is a tournament if the missing pair is cross-component. The unique order of SCC blocks is forced by a Hamiltonian path; every allowed cross-edge points forward. If the missing edge is nonconsecutive it has no effect, and height seven is impossible by the ordinary gap. If consecutive, height is the product of the other SCC heights times the local count h₁h₂−E_u S_v. The source proved no two nonsingleton components can yield local count seven. Both singleton components cannot be consecutive with missing edge and positive height. Thus one is singleton. Other components must have height one: if their product were seven, it would contain a strong seven-path tournament, impossible. A non-singleton strong tournament has at least three paths, so these other components are singletons.

For a left nonsingleton followed by a singleton the equation is H(T)−E_u=7. The strong marked-endpoint bound E_u≤(H−1)/2 gives H≤13; the ordinary height gap and oddness leave 9,11,13. Busch's lower bound excludes all orders ≥7, so enumerate orders 3–6. Fix vertex 0 as u. Arc mask uses lexicographic unordered pairs (i,j), i<j, bit one for i→j. Exhaustive enumeration finds exactly two rooted isomorphism types, both order five:

| H | E₀ | canonical root-fixed mask |
|---|---|---|
|9|2|67|
|11|4|72|

No height-13 case occurs. Reverse all arcs for the nonsingleton-on-right case, replacing E by S. Thus the positive-height cross-component side of the missing-pair boundary at seven consists exactly of the two rooted five-site cores with a singleton at the deleted exit, their converses, and arbitrary ordered singleton padding outside that consecutive pair. These two core types are not the source's five strong one-missing-pair examples; a cross-component defect has a different carrier.

Replay pseudocode: for n=3,...,6 loop masks 0≤mask<2^binom(n,2); build adjacency; retain iff DFS from 0 in both graph and converse reaches all vertices. Initialize D[1<<v,v]=1, and for every mask S and last v in S extend to w outside S with v→w by adding D[S,v] to D[S∪{w},w]. Compute H=Σ_v D[all,v], E=D[all,0]. Keep H−E=7; minimize the arc mask over all permutations fixing 0. The resulting two entries are stated above (full range 33,864 masks at orders 3–6). 
