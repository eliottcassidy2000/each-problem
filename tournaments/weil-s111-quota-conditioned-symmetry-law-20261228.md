# S111: fixed palette quotas change the fibre stabilizer law

Chronological transfer 479. Extend [S111 IID port information](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session111_scale_connections_20261030/PORT_INFORMATION.md). Its physical subgroup C_p^p acts by one independent length-p shift on each of p disjoint fibres. Each fibre has pL vertices, L=p^{2k−2}; N=p²L. The results below concern this specified subgroup, NOT the full graph-aut group.

Fix q palette labels and exact counts c=(c₁,...,c_q), sum c=N. Use a uniformly random labelled assignment with these counts (sampling without replacement). Let W be the number of fibres on which a nonzero shift preserves the labeling. Since p is prime, each such fibre contributes a whole C_p factor, so |Stab|=p^W.

## Exact law with arbitrary quotas

For any marked j of the p fibres, the probability they are all fixed is
F_j(c) = [z^c](Σ_a z_a^p)^{jL}(Σ_a z_a)^{N−jpL} / binom(N;c).
Indeed each length-p cycle must have constant color, while every untouched vertex is free. The coefficients count physical labels, not orbits after quotienting. In particular F₀=1. The factorial-moment and probability generating functions are
E binom(W,j)=binom(p,j)F_j,
E t^W=Σ_{j=0}^p binom(p,j)(t−1)^j F_j.
This gives every moment of |Stab|, and P(W=w)=binom(p,w)Σ_{i=0}^{p−w}(−1)^i binom(p−w,i)F_{w+i}. All p fibres fixed is possible iff each c_a is divisible by p; in that case its numerator is binom(N/p;c/p).

## Balanced-quota asymptotics and the extra primary boundary

Let q,p fixed, L→∞ and c_a=N/q+O(1). For 0≤j<p,
F_j = q^{−j(p−1)L}(1+j(p−1)/p)^{−(q−1)/2}(1+o(1)).
For j=p the probability is zero whenever a quota is not divisible by p; on the divisible subsequence,
F_p=q^{−p(p−1)L}p^{(q−1)/2}(1+o(1)).

Proof: start with iid uniform colors and condition on c. Unconditionally the fixed event has probability q^{−j(p−1)L}. Conditional on that event, the jL cycles have independent uniform colors, each weighted p; the remaining N−jpL independent uniform singleton colors have weight one. The target counts are unchanged in expectation. Drop the last coordinate and let B be the covariance matrix of one uniform q-category draw in R^{q−1}: B=q^{-1}I−q^{-2}11ᵀ, positive definite. The weighted sum has covariance V B, with V=jLp²+N−jpL=N[1+j(p−1)/p]. If j<p, singleton count is a fixed positive fraction of N. Its characteristic function over [−π,π]^{q−1} has modulus <1 except at 0, since the single-trial support includes all unit vectors and zero. Uniform decay away from zero and Gaussian expansion at zero therefore give, by Fourier inversion, count probability (2πV)^{−(q−1)/2}(det B)^{−1/2}(1+o(1)). More explicitly, on shrinking |θ|≤N^{-2/5}, the third-order error in the log centered characteristic function is O(N|θ|³)=o(1), and outside this ball up to a fixed small radius it is bounded by exp(−cN|θ|²). The remaining compact region is exponentially small using the singleton factors. The bounded offset of c from the mean contributes a phase tending to one on the Gaussian scale. Divide by the identical formula for unconditional counts (V=N). For j=p, all blocks have weight p so the support lies in the sublattice pZ^{q−1}; divide counts by p and use the ordinary multinomial local limit on N/p draws. This gives the stated lattice-volume factor, not the extrapolated j<p prefactor.

## Exact finite controls

The formula applies to arbitrary quotas, including impossible full fixation. For example p=3,L=1,q=2,N=9,c=(4,5), the denominator is binom(9,4)=126, and the fixation numerators for j=0,1,2,3 are 126,21,6,0. Consequently the full W numerator counts at w=0,1,2,3 are 81,27,18,0. Quotas (3,6) instead give a nonzero all-fixed numerator 3. These abstract small controls are not claims about a specific p=3 metallic bank (the source's simply ramified metallic primes satisfy p≥5).

Three archive roots: [S111 sign quotient](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session111_scale_connections_20261030/SIGN_QUOTIENT.md) separates signed and unsigned kernels; [S111 cancellation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session111_scale_connections_20261030/CANCELLATION.md) keeps actual regular gap copies; [S111 bank recurrence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session111_scale_connections_20261030/BANK_RECURRENCE.md) retains the shared residue. [Peer's two physical collision scales](https://github.com/eliottcassidy2000/each-problem/commit/b3a398366d63afc3db9a021f0425772f1fbb2228) similarly distinguishes genuine collision counts from the coefficient of a log generating function.

This proves the exact dependent-palette model (global color quotas) and its fixed-p,q asymptotics. It is neither the IID law nor a statement about arbitrary dependent vertex labels, inverse Hamilton realization, or Collatz.
