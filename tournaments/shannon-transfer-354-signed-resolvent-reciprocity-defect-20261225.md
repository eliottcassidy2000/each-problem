# Transfer 354 — Signed squarefree resolvent reciprocity and its exact defect

Source [kind-pasteur S22](https://github.com/eliottcassidy2000/math/commit/032a7fc68559ae62b71b7c8d38d6a4f210935a0f), INV-045: the archived Hopf/detailed-balance route failed because sign-changing subset convolution is not a probability transition. The later [THM-030](https://github.com/eliottcassidy2000/math/blob/584d081c05d267685036dcd1bb86caef6821edda/01-canon/theorems/THM-030-transfer-matrix-symmetry.md) proves constant-pair-sum symmetry inductively. Here is a different short resolvent certificate, with arbitrary terminal weights, a three-point converse and an exact defect formula even outside tournaments. The related ordinary scalar [complement resolvent](https://github.com/eliottcassidy2000/math/blob/584d081c05d267685036dcd1bb86caef6821edda/07-reflections/the-walk-function-is-the-complement-shift-monad-s8.md) is known; the relevant step here is taking all named squarefree coefficients before the roots are forgotten.

## Squarefree connector setup

Work over any field of characteristic zero (or any commutative ring for the polynomial identity). Let A be an off-diagonal directed weight array on V, with diagonal zero, and terminal vector u with entries u_i nonzero for the converse. A path's weight is the product of its directed arc weights. Fix distinct roots a,b. In the squarefree ring R=K[x_i : i∈V\\{a,b}]/(x_i²), use X=diag(x_i) with x_a=x_b=0. Put

    B=(I−AX)^(-1)u, E=(I+A^T X)^(-1)u.

In any monomial involving only nonroot labels, B_b counts directed paths from b weighted by u at the terminal vertex; E_a counts directed paths ending at a weighted by u at the starting vertex and sign (−1) per edge, because it reads backward directions. All inserted variables square to zero, so repeated visited vertices make no contribution. The inverse is finite, since X raises degree; it is a product identity, not an infinite-analytic assumption.

For S⊂V\\{a,b}, the coefficient [x_S]E_a B_b is exactly

    M^u_S(a,b)=Σ_{U⊂S} (−1)^|U| E_a^u(U) B_b^u(S\\U),

the marked signed path-pair statistic. This keeps all unused labels excluded, and includes the empty path at a root with its terminal weight u_root.

## Exact rank-one certificate and converse

Suppose the unordered pair sums are C_ij=A_ij+A_ji=c u_i u_j for every distinct i,j. Replace A^T by c uu^T−A in the resolvent E. Off-diagonal entries agree; the introduced diagonal loop at any nonroot i repeats x_i (the path has already entered i), and a root loop has weight zero. Thus the a,b components in the squarefree ring are unchanged by those diagonal loops.

The rank-one inverse identity gives

    E_a=B_a/(1+c u^T X B),   E_b=B_b/(1+c u^T X B).

The denominator has constant term one and is a unit in R. Consequently

    E_a B_b = E_b B_a = B_a B_b/(1+c u^T X B)

literally as squarefree polynomials. Every M^u_S is symmetric. Ordinary tournament reciprocity is the case u=1,c=1; signed weights and negative path terms are allowed, so there is no detailed-balance positivity gap. This is also a coefficient-level identity with explicit common numerator, stronger than just the full-set symmetry test.

Conversely, over a field, if u_i≠0 for all i and all one-interior-label tests M^u_{ {w} }(a,b)=M^u_{ {w} }(b,a) are symmetric, then

    0 = u_w [u_a(A_bw+A_wb)−u_b(A_aw+A_wa)].

Divide by u_a u_b u_w; for each w the normalized pair sum (A_iw+A_wi)/(u_i u_w) is independent of i≠w. Symmetry in i,w makes these constants identical on all pairs. This proves the **iff** for all principal marked tests (n≥3). For n=2 there is only one pair, so a suitable scalar c always exists. In particular failure of generalized tournament pair-sum reciprocity has a three-site certificate; no full Hamilton count or spectral check is needed.

## Exact defects on arbitrary arrays

For any chosen c, define symmetric offdiagonal defect D_ij=A_ij+A_ji−c u_i u_j, diagonal D_ii=0. Set C=A−D, V=(I−CX)^(-1)u, R_A=(I−AX)^(-1). Then A^T and c uu^T−C agree off diagonal, so the same root-loop argument and rank-one inversion give E_a=V_a/(1+c u^T X V) (and similarly b). The resolvent difference is V=B−R_A D X V. Thus

    (1+c u^T X V)(E_a B_b−E_b B_a)
        = Σ_{i,j} D_ij x_j V_j ( B_a (R_A)_{bi}−B_b (R_A)_{ai} ).

This is an exact defect ledger with signed integer coefficients when A,u,c are integers. It shows why a mere scalar spectrum is insufficient: the defect's named incidence is retained in the complementary endpoint difference. Only defects with at least one end in the measured interior subset can contribute; a defect on the root pair is always irrelevant to this marked statistic. For any S, only defects inside S∪{a,b} matter (a path-resolvent entry R_{ai} has no coefficient unless i=a or is a visited label). One can freeze an arbitrary defective array outside the measured subset. No general necessity of positivity or all-pairs global symmetry is inferred from one large matrix alone.

A next constructive test is to choose physically allowed 0/1 flips to force selected minor defects to vanish while altering the total Hamilton count. The formula conditions only marked reciprocity, not full Chan–Pak attainment.

## Exact checks

160 random integer arrays of orders 3..6, each with positive nonzero integer terminal weights 1..3 and c=2; half had pair sums c u_i u_j and half arbitrary signed arc weights −2..2. Tested the full squarefree defect identity for every root pair and every coefficient (14,000 coefficient panels); all exact BigInt equalities matched, including symmetry in the pair-sum structured cases.

Replay: tabulate R_A(i,j;S) recursively with singleton empty coefficient δ_ij and recurrence R_A(i,j;S)=Σ_{v∈S} A_iv R_A(v,j;S\\{v}); replace terminal δ_ij by u_i for B, A by C for V, A by −A^T for E. Multiply series by subset convolution. Form the displayed numerator sum and compare each coefficient. Nothing in the proof requires the random panels.

## Three archive links

- [S37 typed independence and null-space rank](https://github.com/eliottcassidy2000/math/commit/b1084c4fa99b61f0b14006ad5d669bbd6295c47a): coefficient-level labels reveal what the scalar specialization loses.
- [S33 involution rib parity](https://github.com/eliottcassidy2000/math/commit/b9d29da1ba69a9e1a4cdd9a1b61674146c035ed6): a literal symmetry, not a positivity principle, pairs neighboring contributions.
- [S327 alternating overlap truncation](https://github.com/eliottcassidy2000/math/commit/7ae646f9866383ead8b16ed34c6d5b71c7ab4f6e): signed coefficients must be kept through the overlap operation rather than replaced by unsigned moments.
- [Peer's symmetry rank tax](https://github.com/eliottcassidy2000/each-problem/commit/9ec7810d612b12a39a8956a07c70c4d711dfb832) similarly localizes an obstruction to named pair/triangle data, but softmax detailed balance is a different identity. Here the three-site converse is linear in the symmetrized adjacency, not logarithmic.

The Cayley/shtuka analogy is limited to a marked algebraic defect under base change; this constructs neither a global arithmetic shtuka nor a proof of the unrestricted Hamilton-count spectrum.
