# Total-variation profile from signed carry dipoles

For q=4^p +/- 3^p, consider the law P of kp consecutive geometric weights 4/3 modulo q selected independently with probability 1/2. Let D be the absolute cosine product for the isolated adjacent opposite carry dipole, as in the [chi-square profile](https://github.com/eliottcassidy2000/each-problem/commit/1bec4ec8d7e28201d3abc1db1ef245e18ac8c5a2). In the window p D^(2k) -> u in (0,infinity), write sigma=sqrt(2u). Then the likelihood L=dP/dU under uniform U converges in distribution to exp(sigma Z-sigma^2/2), Z standard normal, and
    TV(P,U) -> 2 Phi(sqrt(u/2))-1.
This is an independent-bit law, not an empirical claim about ordinary Collatz.

## Finite signed moments

Let D_p be the one-period absolute coefficient of a single signed dipole and alpha=D_p^k. The response of a single dipole is a peak of absolute size 1/4+O(rho^p), with backward tail of size at most 1/16+O(rho^p) at other sites and geometrically decaying in cyclic distance. There are p positive translates, and the other p are their negatives; they are distinct from the positive ones by their carries. For the twisted seam all statements use the correct twisted lift. Let W_j be the single positive Fourier character with the phase assigned by the likelihood expansion, so the exact single-dipole terms are alpha W_j and alpha conjugate(W_j). In particular |W_j|=1. Define
    S_p = (sum_j [W_j + conjugate(W_j)]) / sqrt(2p).

At any fixed moment order m, group its signed sites by successive cyclic gaps <=R=C_m log p, counting repeats as separate occurrences. If the product character is trivial its combined phases are integers everywhere. A singleton cluster cannot occur in such a product: at its own peak the contribution from all other clusters is o(1), while its peak is near +/-1/4. A two-occurrence cluster must be exactly opposite signs at one site. Indeed, at a peak with two distinct centers the other term has absolute size <=1/16+o(1) (and all outside terms are o(1)), so the combined value is nonintegral. At one center two equal signs give a value near +/-1/2, again nonintegral. Opposite signs at one center cancel including their phase factors.

Hence a tuple involving a cluster of size >=3 has O_m(p^floor((m-1)/2) (log p)^m) placements (choose a start per cluster, then short gaps), and contributes o(1) to the mth moment. Pairings with distinct well-separated sites give the Gaussian moments; for m=2h their count after normalization tends to (2h-1)!!, from the ordered pairing positions, p^h center choices, and 2^h choices of which sign is first. Thus S_p converges in distribution and moments to Z.

## Exact projection of every fixed likelihood degree

For fixed r let F_(p,r) be alpha^r times the sum of products of r signed W factors on unordered distinct sites with pairwise gaps >C'_r log p, and omit sites within that margin of the seam. Choose C'_r larger than 2r times the separation scale in the moment argument at orders through 2r. There are (1+o(1))(2p)^r/r! summands. They have distinct Fourier characters: the separated sum stays centered, so its carry word reads these placements and signs exactly. Consequently
    E_U F_(p,r)^2 -> sigma^(2r)/r!.
The actual likelihood projection onto these characters differs from F_(p,r) by o(1) in L^2. Its coefficient magnitudes equal alpha^r(1+o(1)) uniformly for fixed r by the separated-tail potential estimate and k=O(log p). Its phases are exactly products of the individual phases: the combined centered fractions are the sums of the individual centered fractions (no wrap), and the one-bit factor is exp(pi i e) cos(pi e) in a consistent Fourier convention. All those cosines are positive. Reversing a character gives the conjugate convention, which does not change the claim.

For ell<r, E_U F_(p,r) S_p^ell=0 for sufficiently large p: in the mixed signed tuple no cluster can contain two F sites (separation exceeds the longest possible chain of short gaps), and every F site needs at least one S occurrence to avoid a singleton. When ell=r, each F site pairs with one exact conjugate S occurrence, with r! matchings. Hence
    E_U F_(p,r) S_p^r -> sigma^r.
No independence assumption for nearby characters is needed. The monic probabilists' Hermite polynomial H_r has squared Gaussian norm r!. The previous identities and the moment convergence of S_p imply
    ||F_(p,r) - (sigma^r/r!) H_r(S_p)||_2 -> 0
by expanding the squared norm.

## Sum the projections and take total variation

The exact chi-square limit gives E_U L^2 -> exp(sigma^2). The union of the separated sectors 0<=r<=R0 is disjoint in Fourier space (their carry counts are distinct). Their squared norms tend to the partial sum of sigma^(2r)/r!. Orthogonal projection therefore leaves a squared L^2 error tending to the corresponding exponential tail. For fixed R0 the sector sum converges in distribution to sum_{r<=R0} sigma^r H_r(Z)/r!, and the Gaussian series converges in L^2 to exp(sigma Z-sigma^2/2) as R0->infinity. This proves the distributional limit without using moments to identify a lognormal law. Bounded second moments give uniform integrability of |L-1|; evaluating half its Gaussian-limit expectation gives 2 Phi(sigma/2)-1.
