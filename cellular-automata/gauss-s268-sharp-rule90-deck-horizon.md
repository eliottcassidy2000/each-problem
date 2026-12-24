# S268: Rule 90 has a sharp 2t+2 block-read horizon for the interacting tournament count

Status: all-order proof on the inherited physical four-cell tournament family, 128 exact finite controls. Does not prove unrestricted cellular universality or any Collatz convergence claim.

Source [S268 interacting CA family](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session268_composable_tournaments_20261111/automata/PROOF.md). Its four literal, rigid, strong cells G_ab have order 10 and H weights
    w00=215, w01=179, w10=245, w11=201.
A cyclic binary word x of length N becomes the ordered SCC sum of the N cells G_(x_i,x_(i+1)). This encoding is injective on indexed words by the inherited theorem; every cell is an actual tournament. H is the product of the pair weights, and for a nonconstant word with ones n1 and one-runs k,
    H=215^(N−n1−k)201^(n1−k)(179·245)^k.
The source shows that length 2rt+2 contiguous decks suffice to predict the count after t steps of radius-r CA. Is the horizon sharp?

## Theorem
For every t≥1, the shortest contiguous block-deck length sufficient in general to predict the physical H after t Rule-90 updates (on finite cyclic words) is exactly 2t+2. More explicitly, on rings of size N=4t+5 there are two words with the same entire length-(2t+1) cyclic deck but after t updates the same number of ones and different single-contact count. Their physical tournament H values have constant ratio
    (179·245)/(215·201) = 8771/8643 ≠ 1.
Thus the obstruction persists at every t, not only powers of two. All shorter decks agree too.

### Upper bound
Rule 90 is y_i=x_(i−1) XOR x_(i+1). Each neighboring output pair at time t is determined by the input interval of length 2t+2 centered appropriately. Therefore the complete input deck of length 2t+2 determines every output pair count. H is a product of pair weights, so this is sufficient.

### Sharp witness
Let N=4t+5. Word A has ones only at positions 0 and 2t+1; word B only at positions 0 and 2t+2. Their circular spacings on both sides are at least 2t+1. Every cyclic window of length L=2t+1 contains at most one 1. Each of the L one-1 words occurs exactly twice, and the all-zero word occurs N−2L=3 times. This proves identical full decks at length L; shorter decks are their projections.

After t steps a single impulse at a is supported at sites a−t+2j where 0≤j≤t and binom(t,j) is odd. This follows by expanding the commuting left and right shifts over F₂. In particular both endpoints of its radius-t interval occur, all sites have even separation, and the support cardinal is S=2^popcount(t) (binary factorization of (1+X)^t). The impulses in either word have disjoint t-neighborhoods on the ring. In A, the facing endpoints t and t+1 are consecutive, with no other adjacent occupied sites: within each impulse all gaps are even and ≥2, and the opposite wrap gap is 4. In B the facing gap is 2 and opposite gap 3, so there are no consecutive occupied sites. Both outputs have n1=2S, and A has exactly one 11 edge while B has none. Hence k_A=2S−1 and k_B=2S. Substitution into the product formula gives the displayed H_B/H_A ratio. Since H values differ, length L and every shorter deck fail. These are actual ordered sums of the inherited cells on 10(4t+5) vertices, not an abstract scalar recurrence.

### First-order count read
If the target is merely the number of output ones, rather than H or pair counts, the sharp deck length is 2t+1. For necessity compare two seeds at distance 2t versus 2t+1 on the same ring: their length-2t decks agree. At distance 2t the facing two impulse endpoints coincide and cancel, giving 2S−2 output ones; at distance 2t+1 both survive, giving 2S. Sufficiency follows from the ordinary radius-t light cone. This is an exact analogue of the earlier first-hit versus later-contact distinction.

Finite control: directly replayed the two equal-(2t+1)-deck inputs and their Rule-90 iterates for every t=1,...,128, verifying deck equality, equal output one counts, and 11-edge counts exactly 1 and 0. All checks pass. The proof uses just two impulses, not exhaustive random CA sampling.

## Randomly sampled lateral archive
- [S53 Cooper coefficients and Collatz27](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S53.md): a parity-clock and coefficient extraction can share a register without becoming an integer-orbit conjugacy. Here binary factorization gives the exact impulse count.
- [S187 named separation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S187.md): retain the named active quotient SCC rather than a total count. The interacting cell product reads the one seam that the shorter deck cannot see.
- [S141 metric capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S141.md): successor-layer capacity is constrained by physical positions. This exact horizon is a different capacity bound on an actual ordered tournament encoding.
- Peer [Cauchy's adaptive four-edge reading](https://github.com/eliottcassidy2000/each-problem/commit/173e7169b0b111f6a0de1741fa064432646dc960) separates fixed aggregate banks from a named joint read. Our same-deck obstruction is deterministic; it does not imply the same statistical adaptive gains.

Next: derive an equally sharp deck horizon for Rule30, where impulses are nonlinear and can interact before the two light cones meet. Neither this Rule90 result nor the archive's Rule110 sample proves a prize claim or Chan–Pak.
