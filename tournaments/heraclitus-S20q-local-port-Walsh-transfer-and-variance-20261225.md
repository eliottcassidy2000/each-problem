# S20q: exact marked quadratic strip transfer and variance correction

Chronological pass 72, index 873, raw 874. Actual pinned [S20q source script, output and broadcast](https://github.com/eliottcassidy2000/math/commit/c6ffc9f53d4bcb2928aa6665f51bbe5545f7429b). It enumerates the 8 inner states and 8 apex strips at n=5 and tabulates the seven H values. The raw table is correct; its verbal claim that the inner state explains about 60% of the variance is false. Moreover, the table is a histogram of full inner boards, not a closed transfer on the last strip.

## Exact marked transfer for every tournament

Let T have n vertices, H directed Hamilton paths, S_i paths starting at i, E_i ending there. Let C_ij count ordered pairs of nonempty directed paths partitioning all vertices, the first ending at i and the second starting at j. Put P=sum_ij C_ij. Let x_i=+1 if a new apex beats i and -1 otherwise. Define integer coordinates

    L_i = 2(S_i-E_i)+sum_j C_ji-sum_j C_ij,
    Q_ij = -(C_ij+C_ji)  (i<j).

Then the exact Hamilton count after appending the apex is

    4 H(T+x) = 4H+P+ sum_i L_i x_i + sum_(i<j) Q_ij x_i x_j.

Proof: split a new path at the apex. With the apex first the contribution is sum_i S_i(1+x_i)/2; with it last sum_i E_i(1-x_i)/2. For an interior apex, the two resulting nonempty directed paths are an ordered cover and contribute C_ij(1-x_i)(1+x_j)/4. Expanding proves the identity, with no multiplicity. Thus the sufficient and necessary named register for the unrestricted extension function is the constant, all L and Q (uniqueness of Boolean Fourier coefficients). For a pinned path, fixed x_n=1, the minimal linear-coordinate register is instead

    K=4H+P+L_n, M_i=L_i+Q_in, R_ij=Q_ij for i,j<n.

It is necessary and sufficient for equality of the full *named* one-step extension function, not for equality of anonymous histograms, and not a claim that this register renews from itself after another insertion. For fair independent remaining contacts, mean=K/4 and variance=(sum M_i²+sum R_ij²)/16 by exact orthogonality. Full named extension can be evaluated with a quadratic-size port bank after the interior counts are known; computing those interior counts is a separate cost. This does not validate the source's proposed strip-only complexity.

## Exact n=5 ANOVA

In the source row order the independently checked sums are 52,68,88,80,84,92,92,76 and squared sums 424,728,1032,864,984,1136,1136,760. Inner states are uniformly distributed under the pinned chart. Total E H=79/8, total variance=823/64. The between-row variance is 163/64; mean within-row variance is 660/64. Inner fraction is therefore 163/823=0.19805589..., not 60%; the outer random strip supplies 660/823. This is variation in H, not a claim about mutual information.

The identical histogram of (1,1),(1,2) has a concrete marked-root proof. Both old 3-vertex interiors are directed cycles; the map of old zero-based labels [2,0,1,3] is an isomorphism fixing 3, hence permutes the three free apex contact labels. They do not have identical named functions in the unchanged coordinates. No simple global complement of the inner bits preserves the pinned base path: the source's own symmetry check fails at all eight rows.

## Independent replay

Checked 33,866 pinned extension boards (all inner path-fixed boards of orders 2–6, every new contact except the required apex→last old vertex). Generate permutations of old names; for H, S, E increment iff every consecutive arc is present. For C, cut at each consecutive pair and increment iff every *other* consecutive arc is present. Independently compute full Hamilton counts by ordinary subset/last DP on the actual appended board. Compare pointwise 4H to the displayed integer polynomial; sum and squared-sum variance also checked at every inner board. At n=4 inner mask enumerating arcs in descending second-label order gives (mean4,var16) = (26,172),(42,204),(34,300),(46,156),(44,128),(46,156),(40,128),(38,76); translating masks to the source row order gives its actual table. All replay checks passed.

## Fresh archive lenses

* [Endpoint reciprocity in the squarefree path kernel](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/session197/path-polynomials/ENDPOINT_RECIPROCITY.md) retains the physical endpoints before summing.
* [Cartesian interaction variance and allocation](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/research/shannon-crypto-notes-122-cartesian-sample-anova-exact-variance-allocation.md) supplies the precise distinction of first and second interaction modes; transfer here is only the statistical identity.
* [Three-cover cyclic gate](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/session197/path-polynomials/THREE_COVER_CYCLIC_GATE.md) retains named cut fragments and factorial assignment; this apex uses at most two fragments.
* Peer [Fermat's multi-run stock boundary](https://github.com/eliottcassidy2000/each-problem/commit/6a4d956a884182541783a1a63638b33affe886e2) shows a scalar single-visit difference is not a renewable nontransitive substitution. Here the necessary port sum is degree two, but updating it can demand a third path fragment. No unrestricted Chan–Pak coverage or full renewable transfer asserted.
