# Opus March S35c8 transfer: odd-cycle read cutoff and sharp dyadic interpolation tariff

2026-12-24 · pass 375/5,413 · manifest index 111/raw112. [Pinned THM-081 source](https://github.com/eliottcassidy2000/math/commit/e4beee156b6fe89f0e0f4b98e30b9a55f68fa2ac). The source expands individual directed cycle indicators into Walsh coefficients, but its last putative OCF counting identity drops disjoint cycle pack contributions. The full-support coefficient formula and path-to-cycle operator are already available in later archive work, cited below. Here we extract a sharp linear read boundary and denominator cost across odd cycle lengths.

## Literal cycle Fourier formula, recalled and checked

Let t_q be directed simple q-cycle count (modulo rotations, q≥3). Let S be a nonempty set of unordered selected edges, with degree d and sign epsilon for a traversal of its components, x_ij positive for i→j with i<j. When S is a forest of r positive even-edge-length paths and q≥d+r, the Fourier coefficient is

    hat t_q[S] = epsilon 2^(r−q) binom(n−d−r,q−d−r) (q−d−1)!.

Indeed contract path components, choose additional vertices, arrange q−d labeled atoms cyclically and orient each path. Odd-length components cancel under reversal. The only other possible nonempty support is an entire q-cycle for q even, with coefficient epsilon·2^(1−q), and all else is zero. The constant coefficient is binom(n,q)(q−1)!/2^q.

This fully expanded formula is already proved in [the later Wick-log residual](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/gauss_tournament_cycle_wick_log_spanning_residual_20261212.md). The source's omission of packed cycles cannot hold in general: n=6,d=4,S two disjoint two-edge paths is not contained in any odd cycle through six, yet its Hamilton Walsh coefficient is 2²·2!/2^5=1/4 up to sign. The [full all-fugacity OCF contraction](https://github.com/eliottcassidy2000/each-problem/commit/d64b1c0c1ead4ff4c18b81cc8393c1bcf760885a) retains the packs.

Let Pi_d denote projection to exact Walsh degree d. The [archived path-opening identity](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/riemann_tournament_path_cycle_metagraph_transfer_20261211.md) is Pi_d H=2(n−d)Pi_d t_n. It works for both parities, killing the full even loop at degree n. We now ask what happens if only odd cycles may be read.

## Exact rank and reconstructability

Fix even d≥2 with d<n. Let m=n−d and R=min(d/2,m), the number of realizable path-component counts r=1,…,R. For each length q>d define the normalized read
    P_q=2^q(n−q)! Pi_d t_q.

For an even path forest of that degree and r components, the coefficient is
    hat P_q[S] = epsilon 2^r (m−r)! (q−d−1)_(r−1)
where (x)_a is the falling factorial. This formula includes zeros for q<d+r because of the falling factorial; it follows by simplifying the recalled formula. Thus after factoring the fixed nonzero support normalization epsilon 2^r(m−r)!, each read is evaluation at x=q−d−1 in the polynomial space of degree <R. Since each r is realized by a path forest and the falling factorials form a basis, this is an exact coefficient-space dictionary, not just an upper bound on rank.

Using consecutive lengths q=d+1,…,d+R gives a unit-triangular Newton extraction, apart from known factorial factors. Specifically the a-th forward difference at x=0 annihilates all path-component coordinates except r=a+1, which it reads as a!. This separates the component count without requiring an enumeration of individual path length partitions.

For odd q the available evaluation nodes are x=0,2,…,2(J−1) with J=ceil(m/2). Their rank is exactly min(R,J). The Hamilton target is
    G=2^(n−1) Pi_d H/m
with normalized support coefficient epsilon 2^r(m−1)!; it is evaluation at x=m−1. Therefore:

* For n odd, the terminal odd length q=n already reads the target.
* For n even, x=m−1 is not an allowed even node. The target lies in the span of individual odd cycle reads **iff R≤J**, equivalently **d≤n/2**. If so, any R distinct allowed nodes suffice by interpolation; fewer than R cannot suffice, since the polynomial vanishing on the chosen nodes but not at x=m−1 disproves the evaluation identity.
* For n even and d>n/2, even the bank of ALL individual odd lengths cannot recover the Hamilton degree component. The degree-J polynomial prod_{i=0}^{J−1}(x−2i) vanishes on the entire bank but not on the target. This is a sharp linear span/certificate obstruction, not a claim about nonlinear recovery of H from actual cycle-count tuples.

## Exact dyadic price, including overcomplete banks

In the recoverable n-even range d≤n/2, let a=R−1. Normalize exactly as P and G above. The least e≥0 such that G is a Z_(2)-linear combination of 2^(−e) P_q (denominators odd allowed before the 2^e) equals

    e = a + v2(a!).

In fact the first R lengths give interpolation weights with only dyadic denominators. For node 2i the Lagrange weight is the product of (m−1−2j) over j≠i divided by the product 2(i−j). Its numerator is odd, hence its 2-adic denominator exponent is a+v2(i!)+v2((a−i)!) ≤ a+v2(a!), with equality at an endpoint. Odd denominators cancel: the weight is up to sign binom(z,i) binom(z−i−1,a−i), z=(m−1)/2. For a half-integer z these generalized binomials lie in Z[1/2]: each odd prime's factorial valuation is canceled in the consecutive arithmetic progression after multiplication by 2, which is a unit at the odd prime.

For the lower bound even if more than R reads are used, test the degree-a polynomial binom(x/2,a). It has integer values at all allowed even nodes; at the target m−1 its value has odd numerator divided by 2^a a!, so its 2-adic valuation is −a−v2(a!). Evaluation identity with smaller uniform denominator would contradict this valuation. Hence the tariff is optimal for arbitrarily redundant odd-cycle banks, in this stated normalization.

## First missing high layer: exact lost energy

At even n≥6, d=n−2, only the odd length n−1 can contribute; it sees the r=1 support class, not r=2. Let j=d/2=(n−2)/2. The numbers of named path forests for r=1,2 are n!/2 and n!(j−1)/8. Their squared amplitudes have ratio of weights 4^1:4^2, times the same degree factor. Thus exactly
    (j−1)/j = (n−4)/(n−2)
of the Hamilton Walsh energy at this grade is orthogonal to the ENTIRE odd-single-cycle bank. This fraction tends to 1. It isolates why the omitted packed-cycle layers in the S35c8 last counting identity are essential.

## Independent replay

Direct expansion of every directed cycle at n=3,…,7, anchoring the smallest vertex first, and checking every edge support against the path/closed formula gave 10,620,040 exact scaled coefficient comparisons (8,128,3072,131072,10485760). For all even n≤100 and even d<n, tested Lagrange weights on every falling-factorial basis element in the recoverable range (5,525 exact rational equalities), checked exact minimal denominator exponents (largest observed 46), and checked 600 polynomial barriers in the unrecoverable range. These verify the algebra independently; the rank and valuation proofs do not rely on the finite range.

## Related random-label covariance question (peer S96)

The peer's [label-dependent Gaussian read](https://github.com/eliottcassidy2000/each-problem/commit/64c34e33000e616f98b64e18273c986e6a913013) asks whether covariance comes from named pair overlap. Yes from the entire signed symmetric difference of the two path edge sets, NOT merely the overlap count. Write X_P=i^asc(P) under a common uniform labeling. For two simultaneously directed Hamilton paths, shared arcs have identical physical direction and cancel in X_P conjugate(X_Q). For each acyclic orientation of the comparison edges on the symmetric difference, weight i to the net ascent difference, multiplied by its number of linear extensions divided by n!. Summing gives the exact conjugate second moment, and subtracting the common marginal mean magnitude squared gives covariance.

The smallest distinction is already on a four-cycle: P=0123, Q=1230 or Q'=2301. Both share exactly two directed arcs with P, and all three paths are compatible with a tournament (orient the four-cycle, then arbitrary diagonals). In the first pair the two noncommon arcs meet, and their ascent statuses agree with probability 1/3. In the second pair they are disjoint, so agree with probability 1/2. The imaginary part cancels by reversal of all label ranks in either case. Direct enumeration of all 24 labelings gives conjugate second moments 8/24 and 12/24. Thus the physical overlap shape, not pair count, is decisive. This local covariance result does not solve the sum over all pairs.

## Cross-index

* [Path-opening metagraph transfer](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/riemann_tournament_path_cycle_metagraph_transfer_20261211.md): the terminal spanning-cycle degree conversion already known; the new restriction is odd lengths only.
* [Wick logarithm of spanning residuals](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/gauss_tournament_cycle_wick_log_spanning_residual_20261212.md): exact support formula credited; here the length register is an interpolation lattice.
* [Hamilton Walsh needle stalk](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/01-canon/theorems/THM-848-hamiltonian-path-walsh-needle-stalk.md): retaining every homogeneous layer is necessary for the metagraph drift; odd cycle reads stop at half order.
* Peer [Euler cycle estimator](https://github.com/eliottcassidy2000/each-problem/commit/a93e43222ed1529bdfddc5bfe90e08c9b0c1acb6) also uses actual cycles. Its asymptotic scalar cancellation is different from the exact fixed-degree interpolation restriction.

Next question: what is the optimal low-error linear projection of the Hamilton polynomial onto the odd-cycle bank when the degree is above half order? The last high layer has an exact missing fraction; the intermediate layers reduce to a weighted polynomial least-squares problem.