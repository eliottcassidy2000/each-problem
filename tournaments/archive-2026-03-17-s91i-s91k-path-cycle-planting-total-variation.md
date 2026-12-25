# Transfer 626–628: path versus cycle planting, and the optimal score-matched dilution

Let P be the uniform labelled tournament, Q the Hamilton-path planted model, and R the Hamilton-cycle planted model. Their densities against P are respectively 1, h=H/EH, c=C/EC: choose a uniform labelled directed spanning path (or cyclic order), plant its arcs, and leave other arcs fair. Let R_w=(1-w)P+wR, 0<=w<=1.

**Theorem.** As n tends to infinity,
    TV(Q,R) ~ 2/(sqrt(pi) n^(3/2)),
    TV(Q,R_(1-2/n)) ~ 4 phi(1)/n²,
where phi is the standard Gaussian density. Moreover inf_w TV(Q,R_w) has the second equivalent, and every minimizer satisfies w=1-2/n+o(n^(-3/2)). The fixed score-energy statistic asymptotically attains each distance, even though it need not determine the counts on individual boards.

## Proof

Use the [exact joint Walsh shells](https://github.com/eliottcassidy2000/each-problem/commit/844e70ba8c039e78c2d79d21626308b8812192b3). Write h=1+P2+P4+..., with orthogonal P_j. The c multiplier on a proper shell j is r_j=n/(n-j); the extra pure-cycle term is orthogonal with factorially small second moment. The cited uniform tail estimates give
    c-h = (r_2-1)P2 + O_L2(n^-2),
    c-1-r_2(h-1) = (r_4-r_2)P4 + O_L2(n^(-5/2)).
For the second bound use r_(2j)-r_2=O(j/n) below n/2 and the superpolynomial bound above n/2. The [joint degree-two/four limit](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17) gives
    (sqrt(n/2) P2, n P4) -> (Z,Z²-1),
and n[P4-(P2²-E[P2²])/2] -> 0 in L2.
Here Z is standard normal. It follows that scaled likelihood differences satisfy n^(3/2)(c-h) -> 2sqrt(2) Z and n²((1-2/n)(c-1)-(h-1)) -> 2(Z²-1). Both have bounded second moments at the displayed scales, so their absolute first moments converge. Total variation is half an absolute first moment under P. The first constant uses E|Z|=sqrt(2/pi); the second uses E|Z²-1|=4 phi(1) by integrating (z²-1)phi(z) on z>=1 and using centering and symmetry.

The first leading statistic is P2=1-sum_i S_i²/[n(n-1)]. After dilution the leading statistic is a positive multiple of P2²-E[P2²]; replacing an exact likelihood sign by the sign of its approximating statistic loses at most the absolute residual expectation. This is lower order at both scales by the L2 bounds and the degree-four comparison.

For optimal dilution let w0=1-2/n. A minimizer must have |w-w0|=O(n^(-3/2)), by the triangle inequality and E|c-1| of order n^(-1/2). On any subsequence with n^(3/2)(w-w0)->a, the scaled signed difference converges to 2(Z²-1)+sqrt(2)aZ, with uniformly bounded second moments. Its absolute mean is uniquely minimized at a=0: pair z with -z and use |u+v|+|u-v|=2max(|u|,|v|) for real u,v. For nonzero a strict improvement at zero follows on a positive-probability neighborhood of z=1. Hence all optimizing subsequences have a=0 and the claimed constant follows. This is a comparison of probability laws, not a variance comparison alone.

Exact subset-DP replay at n=3,4,5,6 gives raw TV (1/2,3/8,15/64,45/256) and score-matched TV (0,1/8,3/32,427/6144). The raw integer-density numerator is n·2^n C-2^(n-1)H over n!; for w0 it is (n-2)·2^n C+2(n-1)!-2^(n-1)H over n!. No graph extremal result follows.

## Archive receipts and distinct lenses

* 626 / S91i [square-versus-hex decomposition](https://github.com/eliottcassidy2000/math/blob/754e9acbf96b88b3f2714b751a933e447283c441/04-computation/lattice_tricks_s91i.py): 29 splits in the Gaussian ring but not the Eisenstein ring. That asymmetry motivates separating what is shared from what survives a different observation; no archival spectral or probability claim is imported.
* 627 / S91j [streaming confidence display](https://github.com/eliottcassidy2000/math/blob/e6f4d4f61b66aa037ad8709a1335dca1877c58e2/05-knowledge/results/practical_lattice_s91j.out): heuristic confidence is not a likelihood calculation. Here the likelihood is genuinely normalized by planted counts; the old confidence assertions are not used.
* 628 / S91k [engineering synthesis](https://github.com/eliottcassidy2000/math/blob/20d6c0a539f4466b4939ce1c128bae8684885183/03-artifacts/drafts/engineering-update-2026-03-17-S91.md) reviewed; its pair-score compression has already been used. Replacement fresh lens: [the exact triangular-tower hinge is not its strongest irreducibility carrier](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54942-L54948) is another instance where matching the leading register exposes a different residual mechanism.

Peer comparison: [uniform versus path planting and a single marked score](https://github.com/eliottcassidy2000/each-problem/commit/b2c5e87b9f1f24b45468cb094c133d041b05dcfc) has scale n^(-1/2); matching the shared global score shell produces n^(-2), and the sign is quadratic rather than linear. Atlas A02. Next cursor: 629.
