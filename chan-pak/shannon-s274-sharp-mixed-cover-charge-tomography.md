# S274 continuation — sharp small-support mixed-cover tomography of framed seam sectors

2026-12-24. Exact labelled cut-sector reconstruction and birth update. Not unmarked isomorphism classification, not a small universal H-state or Chan–Pak proof.

## Source

[Session274](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session274_rooted_seams_20261111/SYNTHESIS.md), [moment proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session274_rooted_seams_20261111/moments/PROOF.md) shows all sectors have identical first moment and that at order six the variance only gives 19 distinct readings for 32 sectors. [Question 3](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session274_rooted_seams_20261111/OPEN_QUESTIONS.md) asks which mixed path observables retain the missing charge.

Fix the Hamiltonian frame 1→2→...→n. Let G_n have free edges ij with |i−j|>=2 and orientation bit 1 for backward arc. Parent frame arcs are fixed. For n>=4 this free graph is connected, so cut orbits have 2^(n−1) labeled tilings, and the binary cycle rank is

    d_n = |E(G_n)|−n+1 = (n−1)(n−4)/2.

The n<4 graphs have no cycle charges. A sector is specified exactly by its parity character on the cycle space.

## Theorem 1: a two-cover test for a named cycle

For any simple cycle C=(c_1,...,c_l) of G_n, use a specified ordered directed path cover P whose nontrivial path is c_1→c_2→...→c_l, all other vertices singleton, and Q whose only nontrivial path is c_1→c_l (closing edge reversed relative to the cyclic orientation), all other vertices singleton. The individual covers are forests and thus each is physically possible in every sector.

Their joint occurrence probability under uniform sector switches is exactly

    2^(1−l) if the cycle charge agrees with the specified orientation pattern,
    0 otherwise.

Indeed the union prescribes precisely the l free cycle edges, of which l−1 independent switch equations determine all orientation constraints. The last equation is exactly the cycle parity. This is the S274 mixed moment formula restricted to one literal named pair of covers; no division by an unknown scalar H is needed. Either alternative prescribed closing orientation gives the opposite charge. In particular triangles give a fixed probability 1/4 or zero; four-cycles give 1/8 or zero. These are cover-indicator products, not products of scalar Hamilton counts and not necessarily full single Hamilton paths.

## Theorem 2: triangles suffice at all n>=7; one extra square is necessary at n=5,6

For n=4 the free graph is a tree. At n=5 a cycle basis comprises triangle (1,3,5) and square (1,4,2,5). At n=6 a basis is triangles (1,3,5),(1,3,6),(1,4,6),(2,4,6) and the same square. These independent vectors have ranks 2 and 5 respectively; the entire triangle banks have sizes 1 and 4, so the extra nontriangular read is necessary.

At n=7 the following nine triangles are independent:

    135,136,137,146,147,157,246,247,257.

For a compact exact row-reduction receipt, order edges lexicographically and take highest nonzero bit as pivot, adding triangles in the displayed order. The pivot edges are 35,36,37,46,47,57,26,27,25, respectively. They are distinct, hence rank nine, equal to d_7. The length-5 and length-6 bases above similarly have pivot edges respectively 35,25 and 35,36,46,26,25.

Induction: from G_n to G_(n+1), the new vertex is adjacent exactly to 1,...,n−1, whose induced graph G_(n−1) is connected for n>=5. A cycle through the new vertex with neighbors u,v can replace u−(n+1)−v by a u-v path through that connected link. Over F₂ their difference is the sum of consecutive triangles obtained by coning each path edge to the new vertex. The remaining old closed walk is a sum of cycles of G_n. Thus if triangles generate the old cycle space, triangles generate the child space. This proves the exact all-order assertion.

Consequently d_n named two-cover probability tests, supported on three sites each at every n>=7, recover the *entire labelled seam sector*. For n=5,6 use one four-site test instead. This meets the information-theoretic lower bound d_n for any (even adaptive) exact binary cycle-consistency query bank: there are 2^d_n sectors and each such test has at most two outputs. This is not a lower bound for arbitrary rational moment queries that can encode more than a bit.

## Theorem 3: birth-local charge updates and complete reconstruction sidecar

For every rooted birth from framed order n>=4 to n+1, all old free arcs persist. The child adds n−1 new free arcs: either the n−1 new chords at first-root birth, or n−2 new-site chords plus the freed old predecessor→root arc at other positions. The free graph stays connected; cycle rank increases by n−2. The subsequent permitted cut gauge changes no old cycle charge.

For child order >=7, select n−2 child triangles whose cycle vectors extend the old cycle basis. Such a selection exists since triangles span the child cycle space; every selected triangle must use at least one newly free edge, since any triangle entirely in the old free graph is an old cycle. An explicit greedy binary elimination starting with the embedded parent basis constructs the bank. For the two small charged child orders the analogous mixed triangle/square basis works by linear algebra. Hence at every birth the new sector is recovered from the old sector using exactly n−2 additional binary tests, all on new-contact triangles once the child has at least seven sites. These are exact conditional coordinates for the frame-growth theorem, not a reconstruction from H alone.

To reconstruct a particular tiling within its sector, fix any spanning tree of G_n and also read its n−1 literal orientation bits. Every remaining free edge is recovered using its fundamental cycle parity (linear combination of the named basis). This is an exact representation with d_n+(n−1)=|E(G_n)| bits. It is optimal as a full framed orientation encoding because the number of distinct tilings is 2^|E|. Under a cut gauge the basis charges remain unchanged and tree bits are updated by endpoint XOR; under a rooted birth old charges are retained and the new bank is appended. The rooted path-cover response can be recomputed from this complete physical sidecar, but we have not compressed its cost below the full framed tiling information. This supplies a small *local charge* observer, not a fixed-size rooted arithmetic state.

If the probabilities are estimated by independent uniform sector samples rather than exact querying, a true positive triangle test is missed in L samples with probability (3/4)^L, square with (7/8)^L, and a charge with zero test probability never creates a false positive. The union bound yields O(log(d_n/δ)) sampled full tilings to identify all charges with confidence 1−δ (each relevant pair-cover event evaluated on each sampled tiling). Full tiling observation itself of course can directly determine all charge parities, so this is only a simulated probability-observer guarantee.

## Controls and connections

Enumerated all framed tilings and cut sectors at n=4,5,6,7, yielding 1+4+32+512=549 sectors. Verified 4,776 exact joint-event counts in the stated basis and separation of every sector. Exact GF(2) eliminations of triangle vectors through n=12 agree with the induction; all-order proof is above.

Three archive lenses:
- [S17 adaptive codec](https://github.com/eliottcassidy2000/math/commit/45c906494153c34e440aae67b91118469fb9d949): a named conditional chooses the right local observation rather than averaging it; the charge basis is exact, not a codec performance guarantee.
- [S92 near-resonance correction](https://github.com/eliottcassidy2000/math/blob/38c5381b3074b78fe225f057b8bf0d212f13d5e2/agents/broadcast/MSG-1946-from-kind-pasteur-2026-07-09-kps-s92-capstone----the-a-pri.md): absolute versus signed sums lose a crucial register; our orientation parity is a literal signed loop test, not a Fourier bound for LRC.
- [S126 multi-peel plateau ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L983-L995): each extension can be priced by a fixed local increment without claiming a universal boundary theorem; the child basis has exactly n−2 genuinely new charges.
- [Peer strong-only typed lattice](https://github.com/eliottcassidy2000/each-problem/commit/64017bc947d67c7b21ccbf866f03276d205393b0) retains disjoint packs rather than merely scalar gcd. Here two covers with shared endpoints retain the actual loop compatibility. The [two-spine joint-test coset result](https://github.com/eliottcassidy2000/each-problem/commit/515871494a17252660355a7a25023d1e69edfde0) similarly uses physical compatible pairs, with a different orientation carrier.

Next: can the small-support mixed-cover test be enforced by actual pairs of whole Hamilton paths within the fixed frame, without a large number of outside constraints? Full marked geometric state is now exactly recoverable, not scalar target-bearing.
