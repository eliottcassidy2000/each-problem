# Math transfer 410–412: the next-to-top Hamilton derivative is an endpoint test

Archive: [S90b, near-transitive characteristic polynomial](https://github.com/eliottcassidy2000/math/commit/dc318274e8a5c263daf5a09b47364407144b79fa), [S90c, four-state Cayley orbit](https://github.com/eliottcassidy2000/math/commit/a9a67d0adba96d0fc41bb4311b81103e37fb8373), [S90d, resolvent traces versus named operators](https://github.com/eliottcassidy2000/math/commit/217e7fd3aa14b5b4c449f64b063161460c783e8c). The transfer keeps a local obstruction behind a scalar polynomial, uses a four-orientation cancellation rather than a spectral analogy, and distinguishes named endpoint information from an aggregate trace.

Let F be a marked edge set of size one less than the maximal finite-type order in the [derivative-support theorem](https://github.com/eliottcassidy2000/each-problem/commit/a264b1eb8609b57ab89a75c7a4b15dd1cbf21ae4). If F is not a linear forest or has only even-order components, its derivative vanishes identically. Otherwise the following formulas give all pointwise zeros at this order, for every background.

### Odd order n: two paths

Here |F|=n−2. Fix an orientation of the odd-order path A and the even-order path from c to d. Write E(A) for the two endpoints of A, counted once each, or a single endpoint if A is a singleton. Let epsilon be the product of orientation signs along the chosen marked paths relative to increasing labels. Then

    D_F H = epsilon sum_{x in E(A)} (S_xc−S_xd).

To prove it, the Walsh degree is even and at most n−1, so only one additional edge can enter. An admissible extension joins the two paths. Put A first, then the even path. Its forward versus reverse orientation contributes S_xc−S_xd because that block has an odd number of edges; reversing the odd-order block changes only its chosen end. Full reversal doubles the result. The factor 2 from reversal cancels 2^|F|/2^(n−1)=1/2. No other edges of the background matter.

### Even order n: three paths

Here |F|=n−3, with two odd-order paths A,B and one even-order path from c to d. Write t_A=|E(A)|, t_B=|E(B)|. Then

    D_F H = epsilon [ t_B sum_{x in E(A)} (S_xc−S_xd)
                       + t_A sum_{x in E(B)} (S_xc−S_xd) ].

Indeed the even-order path must join A or B, leaving the other path as a free block. Two orders of the resulting blocks and two orientations of the joined block cancel the factor 1/4; the leftover odd block contributes its t choices. These formulas directly classify the zeros; they do not assert a criterion at lower derivative orders.

### Exact regular-fiber census, odd order

Fix distinct endpoints {c,d} of the even path. Among other vertices let z be the number with S_xc=S_xd and u,v count differences +2 and −2. Regularity makes u−v=S_cd, since the two column sums over outside vertices differ by 2S_cd. In particular uv=((n−2−z)^2−1)/4. If the odd path has one vertex, the zero supports for these endpoints number z(n−3)!: choose a zero vertex, and orient the remaining undirected path by fixing the order of its two endpoints for counting. If the odd path has a specified size p≥3, odd, the zero supports for these endpoints number

    (n−4)! [binom(z,2)+((n−2−z)^2−1)/4].

A zero needs either two equaling vertices or a plus/minus pair. Once the two odd-path endpoints are fixed, selecting and ordering its interior and ordering the even-path interior costs exactly (n−4)! independent of p. Thus in each specified size the whole zero count is a scalar read of the named-column disagreement profile, not a full Hamilton census. For a doubly regular tournament z=(n−3)/2 by its skew Gram law, so this count is constant across that class.

Replay: 120 direct alternating reversal sums at n=3..8, 43 zeros; all agree. For each size test consecutive labels in each path, and at even order include one singleton among the odd paths. Use signs on i<j positive if (13i+17j+11s+7ij+sj) mod 23 <11, s=0..9, except at odd n and s=0 use the cyclic interval tournament. Evaluate H by a subset DP for all 2^|F| marked orientations, summing against the product of those signs.

The nearest separate mechanism is the [endpoint-membership bank for homometry](https://github.com/eliottcassidy2000/each-problem/commit/432a1c65aacc18cce69a19a768ac987e10c2828a): a small named contact suffices after the bulk is known. Here the bulk is forced by derivative order, not a finite homometry census.
