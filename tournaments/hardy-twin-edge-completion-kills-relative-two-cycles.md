# Twin-edge completion: a literal filling of the old degree-two defect

Source [Opus S41](https://github.com/eliottcassidy2000/math/commit/5a09423815a97f398110c71a325848809370fad9): the archived oriented-graph degree-two failures at order five had nonadjacent twins, and completing them killed the old classes empirically. Here is a general integral image theorem, without assuming the resulting tournament is H2-free.

Let D be a finite oriented graph with distinct nonadjacent twins a,b, meaning identical in- and out-neighbors outside the pair. Let D' be obtained by adding the arc a→b, and D0=D−b. Then in the distinct-vertex path-chain convention,

    image[H2(D;Z)→H2(D';Z)]
      = image[H2(D0;Z)→H2(D';Z)].

In particular, if H2(D0)=0, every old degree-two class dies upon adding just this one arc. No further edge completion is necessary for this *image* claim; new classes in D' have not been excluded.

Proof. No directed allowed path of length two in D contains both twins: adjacent occurrence would require an arc, and a→x→b or b→x→a would contradict identical in/out-neighborhoods. A path with b can therefore replace b by a without a repeated vertex. Denote this replacement by f on paths and their faces of length at most two. It maps allowed paths to allowed paths, commutes with the formal boundary, and maps an old 2-cycle z to an allowed 2-cycle f(z) supported entirely in D0.

Use the elementary prism h on a tuple that contains b: replace its single b by the adjacent pair (a,b), with sign (−1)^i if b occurs in position i numbered from zero. On tuples without b use zero. The replacement creates an allowed path in D' because the twins have identical contacts and the new arc a→b. All its vertices remain distinct. In the formal path chain group the identity holds on tuples with at most one twin:

    ∂h+h∂ = id−f.

The two faces omitting one of a,b give the original and replacement tuples with opposite signs; every other omission cancels with h∂. In particular for z an Ω2 cycle, ∂h(z)=z−f(z) is a sum of allowed paths. Hence h(z) belongs to Ω3(D'), integrally, with no hidden forbidden-row issue. Thus each old cycle is homologous in D' to one in D0. The reverse inclusion of images is immediate since D0 is a subgraph of D. This proves the claim.

For a pair of opposite-directed twin completion b→a, exchange a and b. The same construction works over any coefficient ring. It also works for a single transitive clone fiber in degree two when its initial copies are pairwise nonadjacent: collapse each extra twin by adding the required comparisons in sequence, but do not infer a distinct-vertex chain retraction in higher degrees. In degree 3 and above an old path may contain both twins at nonconsecutive sites; collapsing can yield nonconsecutive repeats, and the above proof does not apply. Even in degree two this result identifies an image subgroup rather than claiming that f induces a retraction of the distinct-vertex H2 complex on arbitrary boundaries.

This is a local analogue of the prior [cyclic-apex primitive relative filling](https://github.com/eliottcassidy2000/each-problem/commit/0e02a26918893e535f2e18403dd4edc86b222695): the actual 3-paths have integral coefficients and their boundary is known to be allowed. Compare the independent [twin-free skew-double defect](https://github.com/eliottcassidy2000/each-problem/commit/08598fb8b8a650b413d465b873b5d9c8761016f7), which retains the two marked interfaces in a different enumeration. No general claim that all 2-cycles in arbitrary tournaments arise from missing twin edges follows.
