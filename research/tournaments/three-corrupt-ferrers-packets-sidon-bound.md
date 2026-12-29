# Three corrupt Ferrers packets: a sharp logarithmic overhead

Extend the [paired Ferrers packet model and two-error optimum](https://github.com/eliottcassidy2000/each-problem/commit/6f2d5f6923be8d5227dbfa8a5b39430f08069e81). For three arbitrary corrupt vector packets, the optimal number at order n is n+2 log₂ n+O(1), compared with n+log₂ n+O(1) for two. The exact small optima are 7,9,10 at n=3,4,5. The additive constant for general n is not determined here.

Write d=n−1, and let A be the bank of m masks viewed as columns in the d-dimensional quotient modulo the all-ones mask. The trusted deck leaves alternating forms. Distance at least seven is equivalent to rank at least d−1 after deleting any six columns: any surviving invisible alternating form needs a quotient of dimension at least two. With r=m−d, a full-rank bank has dual matrix H whose rowspace is ker A of dimension r. On deleting positions E, rank of the retained bank is d−|E|+rank H_E. Thus every six dual columns must have rank at least five.

## Lower bound

A pair of independent relations supported on six positions is forbidden. There cannot be two different relations supported on at most two positions; after discarding at most one column, H therefore has distinct nonzero columns. Three distinct unordered pairs with one common sum in a simple bank are disjoint, producing two independent relations on six positions. Consequently binom(m−1,2) ≤ 2(2^r−1), giving r≥2 log₂ m−2+o(1).

If rank A=d−1 then its row code has minimum ordinary Hamming distance seven: no nonzero row combination can be supported on an erased six-set. Disjoint radius-three balls give Σ_{j=0}^3 binom(m,j) ≤ 2^(r+1). This branch requires r≥3 log₂ m−O(1), so it cannot beat the lower bound's leading coefficient. Smaller ranks cannot recover even without noise.

## Construction

In an affine binary hyperplane, a simple column bank has every six of rank at least five iff no pair sum occurs more than twice. To prove sufficiency, all relations have even weight, and nonzero relations have weight at least four. Two independent relations on six places would both have weight four (weight six plus any other permissible weight gives a forbidden weight two). Their symmetric difference also has weight four; their two shared sites and their two disjoint pairs of remaining sites give three pair representations of the same sum. Necessity is the reverse observation.

For q=2^s take the 2q columns

    (1, ell, x, x^3 + ell*x),   ell in F₂, x in F_q,

in binary dimension 2s+2. In the same layer ell, a prescribed nonzero x-difference a makes the sum of last entries a quadratic equation in x. It is nonzero with leading coefficient a, and its solutions come in paired orders x and x+a, so there is at most one unordered representation per layer. The two layers combined give at most two. Between layers, the layer fixes which endpoint is first, and the equation is x³+(x+a)³+x+a=target. It is quadratic when a≠0, with nonzero leading coefficient a, and linear when a=0. So it also gives at most two. The leading coordinate is fixed, ensuring the affine parity condition.

Choose the least s with 2^(s+1)≥n+2s+1, keep m=n+2s+1 columns, and take the quotient by the dual rowspace. If these columns have rank below 2s+2, extend the dual rowspace to that dimension before taking the quotient; this can only increase ranks of restricted dual matrices. This proves m≤n+2 log₂ n+O(1) using actual binary subset masks.

## Exact first three orders

At d=2 every nonzero mask detects the unique nonzero alternating form, so seven identical detecting packets are necessary and sufficient. At d=3, the possible nonzero radicals are all lines. With seven nonzero mask types, any eight packets have some line carrying at least two packets (zeros count on every line), so distance seven is impossible. Nine packets with each type used at most twice suffice. At d=4, the rank-two radicals are all planes, so with nine packets each plane could contain at most two. This prohibits zeros, duplicate types, and triples summing to zero. A sum-free subset of F₂⁴ has size at most eight: translating by any one of its points gives a disjoint set of equal size. Ten distinct nonzero masks work, since a plane has just three nonzero sites. Lower budgets are also excluded by padding them to one below the proposed optimum.

Archive lenses: [Sidon/cauldron relation ladder](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/agents/broadcast/MSG-1062-from-opus-2026-06-08-opus-s710-sidon-x-cauldron-x.md) organizes by support length; [additive-energy majorization](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/07-reflections/lrc-additive-energy-majorization-codex-s103.md) warns that an average hides the problematic repeated sum; [energy versus diameter](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/07-reflections/additive-energy-is-the-spread-axis-klein-S175.md) gives a different extremal read on spread. The atlas's [exact versus noisy trace card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) anticipates the distinction between noiseless invertibility and actual packet distance.
