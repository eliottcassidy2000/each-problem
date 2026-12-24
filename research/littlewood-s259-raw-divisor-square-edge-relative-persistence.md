# S259: raw strict divisor topology detects composite squares beyond reachability

Pass 165/5413, 2026-12-24. Source [S259 multiplicand proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session259_arithmetic_graph_growth_20261111/multiplicand/RESEARCH.md), especially Sections5,8–9. It solves weak and strict-reachability persistence and expressly leaves the raw strict-edge flag complex open. We determine an exact relative barcode at every squarefree composite square for an initial multiplicative time window, and the first actual new absolute bar. The whole raw barcode remains open.

## 1. The edge-restoration detector

Let R_N be the clique complex on integers 2,...,N with an edge x<y iff x divides y and y!=x². This is the raw strict nonunit factor shadow. Let Y_N denote the archived strict-reachability order complex: there only the edges p→p² for primes p are absent among divisibility comparable pairs.

For a fixed squarefree composite a with r=omega(a)>=2 distinct primes and least prime p, let R_N^{+a} denote the same raw graph with ONLY the missing edge a,a² restored for N>=a². This means taking its flag complex after that single restoration, not taking transitive closure. Denote the induced common-neighbor link of both endpoints in the raw graph by L_N. The new simplices contain both endpoints and any simplex of L_N. Thus at the relative chain level,

    C_k(R_N^{+a},R_N) = augmented C_(k-2)(L_N).

Deleting either endpoint gives zero in the relative complex; deleting a link vertex gives its augmented boundary, up to fixed orientation sign. Hence

    H_k(R_N^{+a},R_N) = reduced H_(k-2)(L_N)

naturally in the cutoff. The empty link is handled by reduced degree -1. This is an exact observation of the effect of one composite square diagonal, not the homology of the raw complex alone.

## 2. Exact relative barcode on a full initial multiplicative window

For a²<=N<p²a², the common-neighbor link is exactly

    L_N = D(a) * D(a) * X_floor(N/a²),

where D(a) is the order complex of proper nonunit divisors of a and X is the archived weak unit-deleted divisibility complex. The star denotes simplicial join, including the augmented empty upper complex until the first integer multiple2a².

Proof. A common neighbor is either below a, strictly between a and a², or above a². The first two types are respectively proper nonunit divisors d of a and a*d for such d. All relations within each group are proper divisibility, with no deleted square edge: the lower vertices are squarefree, and an intermediate vertex has all primes of a, with square at least a². All cross-comparisons from lower to intermediate are allowed because an intermediate vertex contains the full prime support of a, whereas the square of a proper divisor does not. Each of the two induced complexes is D(a). Since a is squarefree, D(a) is the barycentric subdivision of the boundary of the (r−1)-simplex, a sphere S^(r−2).

The upper group consists of a²k with 2<=k<=floor(N/a²). No allowed upper vertex equals a^4 because N<p²a²<=a^4; hence the upper edges to a² and a exist. Internal upper square exclusions would require l=a²k², impossible in the window. A square exclusion from an intermediate vertex a*d to an upper vertex requires k=d²>=p², likewise impossible. From a lower vertex it cannot occur, since its square misses a prime factor of a. All cross-comparisons from lower and middle to upper are present. This proves the join identification naturally, without using the full transitive closure.

The first two factors together form S^(2r−3). Joining this sphere shifts reduced homology degree by 2r−2; restoring the edge shifts a further two. Consequently

    H_k(R_N^{+a},R_N) = reduced H_(k-2r)(X_floor(N/a²))

throughout the window, including the augmented relative degree2r−1 at the start.

Insert the archived weak barcode. In the window the complete RELATIVE persistence module, over Z and every field, is:

- [a²,2a²) in degree 2r−1 (the empty upper link).
- [a²m,2a²m) in degree 2r+omega(m)−1 for every odd squarefree m>1 with m<p², truncated at the open endpoint p²a² of our window.

All intervals and their time scaling are exact in this range. At the boundary p²a², the previously excluded cross-square relation (a*p)->(a*p)² can first break the product description; do not extrapolate the relative formula beyond that cutoff.

For example a=6, r=2, p=2 gives relative degree3 interval [36,72), then a degree4 start at108 persisting to the open window endpoint144. For a=15, r=2,p=3, the first relative interval [225,450) lies in degree3; odd m=3,5,7 supply degree4 intervals starting675,1125,1575, truncated if needed at2025. This is an explicit squarefree-square suspension distinct from the source's prime-square suspension for reachability.

## 3. The first actual raw-only bar is [36,72) in degree two

For cutoffs through80, raw and strict reachability differ by at most three edges, 4→16,6→36,8→64. Delete them in this order from Y_N (when present), taking the flag complex after each deletion.

At e=4,16 in Y_N the common-neighbor link is a cone with apex8: there is no lower neighbor of4 because 2→4 is absent, the only proper intermediate is8, and every upper multiple of16 is comparable to8 in Y_N. Thus deleting the edge induces a homology isomorphism at every cutoff. At e=8,64 after the first two deletions, for 64<=N<=80 the common-neighbor link has vertices below8 (2,4) and between8 and64 (16,32). It is a cone at32: 2→32,4→32 and16→32 remain present. There are no upper multiples in this range; removing 6→36 does not affect this link. Thus this deletion too induces a homology isomorphism naturally through80.

For e=6,36 in the intermediate complex (missing 4→16), the link from36 to71 consists of lower pair {2,3} and middle pair {12,18}, giving S^0*S^0=S^1. The previously removed 4→16 is not incident to this link. From72 to80 the upper vertex72 cones the link. The relative module of this deletion is thus Z in degree3 on [36,72), with all other degrees zero through80.

By the strict-reachability barcode Y_N has no H_3 through80, and its only H_2 bar in this range starts at60 (p=2,m=15) and is still live. The exact sequence of the comparison pair therefore gives a natural short exact sequence in degree2, with kernel the relative degree3 interval [36,72) and quotient H_2(Y_N). For other degrees the map is an isomorphism. Lift the generator of the sole quotient H_2 bar at60 (surjectivity), and propagate it to80; its quotient remains a nonzero generator, so together with the earlier kernel generator this splits persistence on the stated window. The natural homology equivalences from deleting the other two edges leave these facts unchanged.

Thus the raw strict complex through80 has exactly the archived reachability barcode PLUS one degree2 bar [36,72). It first changes topology at composite square36, not at16. The old reachability theorem's statement that a missing composite-square relation can be bypassed by directed reachability is true, but that bypass does not fill the required flag simplex. The new bar is actual raw homology, not a relative artifact.

At cutoffs beyond80 further missing edges may interact. The single-restoration relative theorem above does not by itself prove that all such relative classes become independent absolute bars globally. This is the next genuine open question.

## 4. Exact controls and structural dictionary

An independent F2 flag-complex persistence reduction through80 enumerated 524 raw simplices and 564 strict-reachability simplices. Sort simplices by birth=max arithmetic label, then increasing dimension; reduce each boundary column over F2 by its highest pivot. The two interval multisets differ in exactly [36,72) in degree2. Raw H_2 bars through80 are [36,72) and [60,live); strict reachability only [60,live). This finite control independently confirms the exact sequence proof in Section3. No larger census is claimed.

Three source roots: THM-362 arithmetic graph shadows (closure versus raw), S259 radical/prime-square persistence, S257 weighted permutohedron and physical seam connectivity (a missing relation is not repaired by a mere large-scale reachability connection). The double sphere D(a)*D(a) is the topological counterpart of S256's two independent other-module factors: here two marked divisor intervals genuinely join and shift degree, rather than just sharing a number. The result concerns filtered flag homology; no new Mertens bound, RH implication, or Chan–Pak proof follows.

Next: understand interactions when an upper square hits the window boundary, and decide whether an explicit multi-edge spectral sequence yields a complete raw barcode. A single-edge restoration calculation cannot simply be added across all missing diagonals.
