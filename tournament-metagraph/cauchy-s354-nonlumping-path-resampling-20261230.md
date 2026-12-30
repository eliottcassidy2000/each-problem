# S354: the fixed-path tiling quotient is not an association-scheme lumping
2026-12-30 — chronological transfer 1411. Source: [unified paper, sections 2, 6, 15](https://github.com/eliottcassidy2000/math/blob/866fe560d1a9af167247c48891a5badc47684ffb/03-artifacts/paper.html).

## Exact obstruction in every order n≥4
Use a fixed directed Hamilton path 0→1→…→n−1. The m=(n−1)(n−2)/2 nonpath arcs are bits, with zero meaning forward. The cube itself is the standard Hamming association scheme, but its partition by unlabeled tournament isomorphism is NOT equitable even for its distance-one adjacency.

For n=4 use bit coordinates (02,03,13). Let X reverse 03 and Y reverse 02 and 03. They are isomorphic: the map from X to Y is (0,1,2,3)↦(1,2,3,0). Yet X has exactly one neighbor in the transitive class and Y has none: the only transitive chart is the all-zero chart, because the transitive tournament has a unique Hamilton path. Their respective distances to that chart are one and two. For all n≥4 append an identical transitive sink block on vertices 4,…,n−1. The same isomorphism extends, and the distances stay one and two. This also disproves equitability for the quotient merging converse classes, since the transitive class is self-converse. In n=3 the two charts form singleton classes. This resolves the literal distance-one quotient interpretation of the archived association-scheme question negatively, not every conceivable scheme on isomorphism classes.

## Exact repair: resample the path before flipping
For an unlabeled class T let H(T) be its Hamilton path count and a(T)=|Aut(T)|. Every fixed-path chart in T is uniquely an Aut(T)-orbit of Hamilton paths of a representative, and the action on paths is free. Hence the chart multiplicity is H(T)/a(T). In particular ∑_T H(T)/a(T)=2^m. Uniform charts are NOT uniform unlabeled classes, nor uniform labeled tournaments followed by forgetting labels.

Write h_e(T) for the number of Hamilton paths using the underlying edge e, in its actual direction, and T^e for the reversed-edge tournament. Define a Markov walk on classes by uniformly selecting a Hamilton path in T, uniformly selecting a nonpath edge, reversing it, then forgetting the path. For m>0,
P(T,U) = [∑_{e:T^e≅U}(H(T)−h_e(T))]/[m H(T)].
This includes self loops. The list of Hamilton paths avoiding e is literally unchanged by flipping e. Thus the edge weights on the labeled space are symmetric. Equivalently the class chain is the compression of the symmetric cube walk by conditional averaging on each class fiber. It is reversible with stationary probability π(T)=H(T)/(2^m a(T)). The transition row is exactly the class-average of the original chart rows, not a claim that each row within the fiber agrees.

### Quantitative mixing
Let J be the isometric pullback of class functions to the uniformly weighted chart cube. Let K be its simple one-bit walk. Then P=J* K J. For each π-centered f, Jf is cube-centered, so the Hamming Walsh spectrum gives
〈f,(I−P)f〉_π = 〈Jf,(I−K)Jf〉 ≥ (2/m)‖f‖²_π.
The lazy chain (I+P)/2 has spectral gap ≥1/m and therefore
‖P_lazy^t f‖₂ ≤ (1−1/m)^t ‖f‖₂
for every centered f (m≥1). This is a spectral guarantee for the resampling walk, not the original projected process. It survives merging converse pairs by a further orthogonal compression. For n=4 the fiber sizes are 1,1,1,5, as is independently checked by the eight charts; these are stationary masses divided by eight, not equal class weights. Transitive class has no loop; the five-chart class has a loop, so the nonlazy walk there is aperiodic.

## Other audit notes
The paper's displayed OCF product over cycles is not correct: for a directed triangle its product gives 7, but H=3. The correct packing polynomial sums 2^k over vertex-disjoint collections of k simple odd directed cycles (including empty collection); the cited [2412.10572](https://arxiv.org/abs/2412.10572) is Irving–Omar, not a Grinberg–Stanley paper. Section 13's scheduling equality fails whenever a task order has exactly two linear extensions, because tournament Hamilton counts are odd. The all-order A² profile claim was already negatively resolved in transfer 1392, not re-proved here. The regular path relative-group result in transfer 1409 changes the status of the claimed LES last step; no assertion of universal adjacent-odd seesaw in the distinct-vertex convention.

## Reproducible check
Enumerate masks 0..7 in the stated bit order. Lexicographically minimize the upper-triangular adjacency word over all 24 permutations. The resulting keys are
000000,000010,001000,001000,001001,001000,001000,001000.
Mask 2 connects to mask 0; mask 3 does not. For n=5 repeat on all 64 masks and 120 permutations; 231 unordered same-class pairs have different neighbor-class multisets, versus 10 at n=4. The all-order obstruction is the explicit extension above, not a finite extrapolation.

## Connections and boundary
The archived named staircase, Wallis path-fiber weighting, and Krawtchouk bandwidth are three distinct ingredients of the same compression identity. The earlier peer marked-deck distinction [87e1d76d](https://github.com/eliottcassidy2000/each-problem/commit/87e1d76d63184ec569f3fb64df562c1f679b9151) likewise separates named information from unmarked statistics; here the literal HP mark can be resampled, giving a controlled reversible average instead of an unjustified exact quotient. Next: characterize sharp Rayleigh equality and the smallest marked state that makes the non-resampling projection Markov. This is not a proof of the chromatic conjecture or Chan–Pak.
