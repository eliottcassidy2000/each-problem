# Opus March S35c transfer: exact all-fugacity Walsh contraction

2026-12-24 · pass 370 / 5,413 · manifest index 106 (raw 107). Source: [S35c](https://github.com/eliottcassidy2000/math/commit/3d72ca09cf120fafa1a9e2ad58cc6727ef5e689e), archived THM-076 (broadcast calls it THM-075). The archive verifies several covering types but leaves the general-r algebraic sum unresolved. The following gives the complete sum, including even n and an arbitrary fugacity, without assuming the odd-cycle formula for Hamilton paths.

## Exact formula

Let I_T(y) count vertex-disjoint packs of directed simple odd cycles (length ≥3), each cycle weighted by y. Each unordered edge has independent fair sign x_ij, with +1 for i→j if i<j. Write chi_S for the product of signs on selected edges. Fourier coefficients mean E[I_T(y) chi_S].

The only possibly nonzero supports S are vertex-disjoint paths of positive even edge lengths, including the empty union. For such a support write 2k=|S|, r=number of paths, f=n−2k−r the number of unmarked vertices, m=f+r=n−2k. Let epsilon_S be the product of the signs of all edges traversed along individually chosen orientations of the paths relative to increasing labels. This is independent of the orientation choice because lengths are even.

Define the formal power series K_y(u)=exp(y atanh u)=((1+u)/(1−u))^(y/2). Then

    hat I_T(y)[S] = epsilon_S 2^(r−n) f! r! [x^f z^r] exp((2−y)x) K_y(x+z).

Equivalently the coefficient after the signed power of 2 is

    W_y(m,r) = sum_{j=0}^f binom(f,j)(2−y)^j (m−j)! [u^(m−j)] K_y(u).

For y=2, K_2=(1+u)/(1−u). If n≥1, m≥1 and W_2=2m!, so this recovers the archived signed amplitude epsilon_S 2^r (n−2k)!/2^(n−1), all r, all n. The empty n=0 case has coefficient 1.

## Combinatorial proof

Expand over literal packs in the bidirected complete graph. A selected sign appearing outside the edges of the pack kills its expectation. A support of maximum degree >2 cannot be contained in a vertex-disjoint cycle pack. A selected cycle must itself be a whole odd cycle of the pack; reversal of that cycle changes the sign of its character and cancels. Otherwise S is a disjoint path union. Reversing any individual path block of odd edge length while keeping the cyclic order of all other blocks is a sign-reversing involution on the directed packs containing it. This remains true when the collapsed cycle contains that block alone: the reversal of the original path plus its closing arc is legal because the original cycle has length at least 3. Thus only even paths remain.

Collapse each selected path to a labeled marked atom. For each of the r paths there are 2 independent orientations, all with the same character epsilon_S. In the contracted vertex set of size m, a pack corresponds to a permutation of the atoms with only odd cycles, since expanding a path adds an even number of vertices. A cycle of length ≥3 is always a physical original cycle. A marked singleton represents the directed original path closed by the edge from its last to its first vertex. An unmarked singleton is exactly an unused vertex. The collapsed permutation retains all vertex names and disjointness; conversely every such permutation and path orientation expands uniquely. No independent-mode approximation occurs.

If u ordinary singleton atoms are unused, the original pack uses n−u edges, hence occurs with probability 2^(−n+u). Multiply each actual cycle by y. Factoring 2^(r−n) leaves an exact weighted permutation model: an unmarked singleton gets 2, a marked singleton gets y, and every nonsingleton odd cycle gets y. The two-color labeled exponential formula is exp(2x+yz+y sum_{q odd≥3}(x+z)^q/q)=exp((2−y)x)K_y(x+z). Coefficient extraction yields the stated formula. Expand exp((2−y)x) to obtain the one-dimensional binomial sum. No analytic convergence is needed.

## Consequences

1. The full weighted Walsh spectrum, not merely the y=2 amplitude, depends only on n, total path length, number of components and the path orientation sign. It is independent of the individual even lengths. The coefficient of y^g computes the exact covering count contribution from g packed cycles. This resolves the archived multi-component telescoping directly.
2. At y=2 the weighted singleton distinction disappears. In fact y=0 (trivial empty pack) and y=2 are the only fixed fugacities for which the normalized amplitude 2^(n−r) epsilon_S hat I is component-count independent at every n and fixed degree. At n=6, degree 4, one P4 has W_y(2,1)=2y while two P2 have W_y(2,2)=y². Equality forces y(y−2)=0.
3. For an individual odd directed q-cycle count t_q and a nonempty even-path support, its coefficient is epsilon_S 2^(r−q) binom(f,q−2k−r)(q−2k−1)! if q≥2k+r, otherwise zero. Indeed choose unused ordinary vertices, then cyclically arrange the q−2k blocks and orient the marked paths. In particular the degree-2 coefficient ratio t_q/t_3 is (n−3)_{q−3}/2^(q−3) for every odd q≥3. The archived n=5,q=5 ratio 1/2 is the first example, not a size-independent mixing constant.
4. The path Hamilton Walsh expansion itself follows by contracting even paths into blocks (odd blocks cancel), yielding the same y=2 coefficients. This supplies a fully elementary coefficientwise proof of I_T(2)=H(T), not a new historical priority claim.

## Independent exact replay

Exhausted every orientation at n=1,…,6 for y=−1,0,1,2,3. For each orientation enumerate all directed odd simple cycles (by fixing minimum vertex first), then sum 1+y*c+y²*d with d the number of vertex-disjoint unordered pairs; no triple fits these orders. Apply the full Boolean fast Walsh-Hadamard transform, with x_e=+1 for bit 1, −1 for bit 0. Separately inspect each edge support for disjoint even paths and compute W_y by enumerating all permutations of m atoms (reject even cycles; count each free singleton by 2 and each other cycle by y). Compare each scaled integer coefficient to epsilon_S 2^(E+r−n) W_y, E=binom(n,2), or zero if forbidden. All 169,335 equalities passed: 5, 10, 40, 320, 5,120, 163,840 per order. No floating rounding is involved at these bounds (integer values within exact binary64 range).

## Cross-index and next test

* [S67g no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9): the permutation model accounts for disjointness by literal atoms rather than spectral independence.
* [S60 complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0): removing the named paths distinguishes marked versus unused singleton cycles.
* [S62 shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64): arbitrary fugacity isolates exactly why evaluation at 2 makes the singleton types coincide.
* Peer [rooted cycle-bouquet polynomial](https://github.com/eliottcassidy2000/each-problem/commit/aab1a3ef16d9d3287b57200f4ff33b081705921c) uses a single shared root with nonroot disjointness; this contraction handles completely disjoint path atoms and does not imply the rooted minimization result.

Open next test: keep one common root and derive an analogous marked-permutation transform for overlapping funnels, with the root's repeated visits explicitly weighted. This would bridge the bouquet formula and the odd-cycle packing factorization without replacing physical support by independent variables.