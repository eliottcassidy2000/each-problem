# Transfer 2108 — The exact deleted-score interval from an unmarked card

Source: https://github.com/eliottcassidy2000/math/commit/3ec691d9263be3c7b9d8a69859ae36a8addfe2f2 (S659 stub deck derivatives). A missing deleted degree is not arbitrary given the global and card score profiles. It obeys an interval law that is independent of all other details of the card.

Let C be an (n−1)-vertex tournament, g_j its outdegree histogram padded to j=0,...,n−1, and h_j an n-vertex target tournament score histogram. Define A_j=Σ_{i<j}(g_i−h_i). Assume the histogram sizes and score sums are those of tournaments. Then a rooted extension of C with target histogram h exists with deleted-root outdegree d iff
A_j in [−1,h_j] for all j,
max({−1} union {j:A_j=h_j}) < d < min({n} union {j:A_j=−1}).
In particular the feasible degrees are a single interval of integers, possibly empty. This is a literal feasibility condition for attaching a new vertex, not a classification of full-deck collisions.

Proof. Let a_j be the number of old vertices of global outdegree j that beat the new root. In C they lose one from their global degree. The others keep their degree. Hence
g_j=h_j−1[j=d]−a_j+a_{j+1}, a_0=a_n=0.
Summing recursively gives a_j=A_j+1[j>d] (also a_n=−1+1=0). The exact nonnegative count constraint is 0<=a_j<=h_j−1[j=d], equivalent to the displayed bounds: if A_j=−1 force d<j; if A_j=h_j force d>j; if −1<A_j<h_j all three relative positions are allowed. If A_j lies outside range no extension possible. For any feasible d, in each old card score class j choose a_{j+1} vertices to beat the new root. This many exist since g_j−a_{j+1}=h_j−1[j=d]−a_j>=0. The resulting global old vertices have exactly the prescribed histogram with one d entry removed. Since total tournament degree sums differ by n−1, the new root's number of out-arcs is exactly d. This proves sufficiency and preserves the entire given C, not just a realizable score histogram.

Replay: exhaustive n=5, all 1024 labelled parents, all five deletions. For each card and target h, enumerate all 16 attachment masks and compare the actual deleted-score set with the interval. All 5120 cases agree; 3960 have more than one feasible degree. The full interval 0,...,4 occurs for the transitive parent and transitive card (different choices correspond to inserting a root in the linear order). Therefore recovering deleted score from unpaired histograms alone can be maximally ambiguous even in a structurally trivial case.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/76321fbd08f2ae51b9695439c2f60e0c8e72dc57 — boxeph-2026-07-16-S53: close-out -- the refined diagonal-dominance law (sign of the cross is frame-stratified: 39/39 negative off-resonance, 6/6 positive on; dipole/coherence mechanism censused; proof targets named) + OEIS draft + HYP-7110
- https://github.com/eliottcassidy2000/math/commit/05f32fa259865b9991b98380059ff933ca1ba8ea — kind-pasteur-2026-03-23-S20db: PROVED c3+score_var identity, n=7 hypotheses tested, bimodal degree pattern, new color labelings proposed
- https://github.com/eliottcassidy2000/math/commit/f7fef84cc2c42db7f10a9bc9e60e2e09cf5c1b66 — opus-2026-03-06-S12: rigorous verification pass, OPEN-Q fixes, Irving-Omar Cayley transform lead
The resonance-sign diagonal dominance, exact score variance, and Paley scalar verification each warn that a global scalar can miss the boundary assignment. Hadamard's minimum rainbow triangle query bank instead fixes relative signs with physical labels. This interval theorem is a first compression of the missing degree, before using full card topology.
