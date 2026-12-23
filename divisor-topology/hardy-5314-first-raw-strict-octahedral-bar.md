# S259 rotation 88: raw strict-factor persistence has an octahedral extra bar

Source [S259 arithmetic growth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session259_arithmetic_graph_growth_20261111/SYNTHESIS.md), section 4 and 7. The reachability barcode is inherited; the raw strict clique problem was explicitly left open.

Let K_N be flag complex on 2,...,N, joining a<b when a|b and b!=a². Let L_N be the flag complex after transitive closure (all deleted square edges restored except p--p² for prime p). Work over any field.

## Prime-power repairs are homotopy-neutral, at every cutoff

Restore p^e--p^(2e) for e>=2 in descending order of smaller endpoint, retaining all mixed-prime missing edges. For a=p^e choose b=p^t with e<t<2e and t odd (e=2 allows t=3). b is a common neighbor. Every common neighbor v of a,a² divides a², or is divisible by a²: all lower/intermediate vertices are pure p powers, and all upper ones are multiples of b. The sole possible lost edge between v and b is v=b² (already restored as its smaller endpoint exceeds a) or b=v² (impossible since t odd). Thus the old common-neighbor clique complex is a cone on b. Adding a missing edge with conical common-neighbor complex is a homotopy equivalence: every new simplex containing the edge but not b pairs with its union with b, collapsed in decreasing dimension. This proves all pure-power repairs induce isomorphisms on homology through the whole filtration, via natural inclusions, even though the collapsing choices may vary with N.

## First genuinely mixed square 6²=36

Below 100 the only mixed-prime deleted square edge is 6--36. After pure-power repair, its common neighbors are exactly {2,3,12,18} for 36<=N<72; they induce K_(2,2). For 72<=N<100 add the universal common neighbor 72. The missing edge is restored by attaching edge * link along boundary(edge) * link. In the first interval the latter is the suspension of a circle, namely the literal six-vertex octahedron boundary with opposite pairs (6,36),(2,3),(12,18). In the second interval the link is conical, so restoration again is harmless.

For 36<=N<72 relative homology H_j(L_N,K'_N) (K' denotes pure-power repairs only) equals field in degree 3 and zero otherwise. The inherited L barcode has no H3 below 100: a weak degree-3 bar first requires four distinct odd primes, an extra degree-3 bar at least p² times three distinct odd primes. Thus the LES gives a natural one-dimensional kernel of H2(K_N)->H2(L_N), no cokernel; every other degree agrees. Relative generator is unchanged throughout [36,72) and vanishes at 72. In particular this kernel is precisely interval [36,72) in degree two, and is zero elsewhere below 100. The absolute octahedral sphere class gives a splitting of this kernel over the finite filtration: choose it at 36, it persists until 72 where the cone on 72 fills it. This does not classify mixed-square interactions at N>=100.

446 exact adjacency checks: all pure-power common links conical for N<=180, and the entire 6--36 neighbor list for each 36<=N<100. Proof is independent of range except final mixed-square classification. Reproduction: enumerate a from 4 to floor(sqrt(N)) with prime-power exponent>=2 descending; for every vertex adjacent to both endpoints assert adjacency to chosen b; then add edge. For 36..99 compare common neighbors with listed sets.

## Cross-archive structural dictionary
- S257 glued matching seams: three independent missing pairs make a cross-polytope sphere; the pair labels here are concrete divisibility ports, not abstract gluing.
- S240's gcd-stripe matching sectors: pure power repairs lose no homology by cone cone contraction, while mixed prime factors supply distinct incomparable choices.
- S247's simultaneous slice kernel: the exact kernel is a two-dimensional topological class not detectable from the reachability quotient alone.
- Heraclitus's #151 local spoke-link completion (peer claim, 23 Dec) suggests distinguishing harmless cone completions from genuine noncontractible link repairs. This example is a precise countermodel to indiscriminate edge completion, not a #151 counterexample.
