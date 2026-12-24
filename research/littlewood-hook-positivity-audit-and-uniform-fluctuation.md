# Hook positivity audit and a uniform one-switch fluctuation law

Transfer 331: [Opus March S10 (also contains the S9 reading notes)](https://github.com/eliottcassidy2000/math/commit/df40a033254d77228b5d11be044d17e0691559ac). The old claim that hooks first become negative at order seven is incorrect. The rational output −83/28 is itself incompatible with the integral power-sum expansion. We correct the normalization, give a direct path interpretation, and obtain a new quantitative uniform relationship for all the hook counts of a random tournament.

## Correct all-order positivity

For a tournament T let b_j be the number of vertex orders having exactly j initial backward edges followed by n−1−j forward edges, j=0,...,n−1. The conjugate hook coefficient [s_(j+1,1^(n−1−j))] U_T is exactly b_j. By tournament omega-symmetry the hook sequence is palindromic, so either indexing convention gives the same numerical sequence. This is a published general nonnegativity result for arbitrary digraphs: [Irving–Omar, Proposition 26](https://arxiv.org/html/2412.10572v3). It identifies the hook coefficient with a prescribed exact descent set (rather than weighted character averages). Their Corollary 19 and the earlier Grinberg–Stanley theorem give the tournament odd power-sum expansion with integral coefficients.

There is also an elementary tournament-specific normalization. Set D_i=∑_{|S|=i} H(T[S])H(T[V−S]), with H(empty)=1. The odd-cycle expansion and hook character generating formula give
  ∑_{j=0}^{n−1} b_j t^j = (∑_{i=0}^n D_i t^i)/(1+t).
For a direct counting check, concatenate the reversed first directed path on S and the directed second path on V−S. Their joining arc is either backward or forward. Hence D_i=b_{i−1}+b_i with b_{−1}=b_n=0; all signs and factors now have a concrete path interpretation. This proves nonnegativity without character cancellation.

[Havet–Thomassé (2000)](https://www.sciencedirect.com/science/article/pii/S0095895699919457) proves that every orientation of a spanning path exists in every tournament except the antidirected paths in the three exceptional orders 3,5,7. Our single-switch orientations are not antidirected at n≥4, so every hook is strictly positive there. Only the middle hook of the 3-cycle has zero at n=3. This strictness is a deduction from their published theorem, not a new existence result. Modulo two, the odd-cycle expansion gives b_j≡binom(n−1,j), since the nontrivial-cycle terms have even coefficients.

For Paley(7) these counts are exactly (189,126,147,84,147,126,189). No negative middle hook. Exhaustive 32,768 order-seven Hamilton staircase tilings (every class is represented by Rédei) find minimum vector (1,6,15,20,15,6,1), attained by the transitive board, and maximum vector (189,132,147,154,147,132,189). Minima/maxima are coordinatewise, not necessarily simultaneous. The middle-hook maximum is 154, larger than Paley's 84. Complete labeled checks at n=3,...,6 also give no negative count; minima at n=4,5,6 equal the transitive binomial vector. We do not assert that latter minimization at all orders.

## Quantitative new result: every interior hook nearly follows the directed count

Random tournament: all unordered arc signs independent fair Rademachers. Normalize H and b_j by their common mean μ=n!/2^(n−1). Put X_j=b_j/μ and X_0=H/μ, and let V₂ be the degree-two Walsh part of X_0−1.

**Theorem.** Uniformly for all interior hooks 1≤j≤n−2,
  X_j−X_0=−2V₂/(n−2)+R_j,
  ||max_j |R_j|||_4=O(n^(−7/4)).
Thus
  max_{1≤j≤n−2}|n^(3/2)(X_j−X_0)+2√n V₂| → 0 in L⁴.
In particular all interior hook differences share the same limiting centered Gaussian of variance 8 at scale n^(3/2). This is stronger than just saying their leading fluctuations have equal means and variances. The two extreme hooks equal H exactly.

### Coefficient comparison

For an oriented Hamilton sign word ω, expand the normalized count in the independent skew arc variables. A monomial with nonzero coefficient must consist of vertex-disjoint path blocks of even selected edge length (isolated sites allowed); reversing a selected odd block in place is an exact cancellation since the positional ω signs are unchanged. Let k=2h be the number of selected edges, c the number of nontrivial blocks. The coefficient of a surviving block forest for the all-forward word has magnitude 2^c/(n)_k, with reference sign determined by oriented labels. This is because each block has two orientations and the n−k contracted blocks can be arranged in (n−k)! ways.

For an interior hook, the single sign change adds a factor given by the product of ω signs at the selected edge positions. Each even block contained wholly on one side contributes +1. Only a block straddling the cut can change the sign. In a uniformly random contracted-block permutation, condition on the order of the other blocks: the distinguished block of edge length l has n−k possible insertion gaps, and at most l can straddle a fixed cut, since available start positions increase by at least one. Union bound over the blocks gives straddle probability ≤min(1,k/(n−k)), so the coefficient difference relative to its magnitude is at most 2 min(1,k/(n−k)).

For k=2 the sole length-two block has its start uniform across the n−2 positions, and exactly one placement straddles an interior hook cut. Hence the degree-two projection is exactly ((n−4)/(n−2))V₂ for every interior hook. The residual R_j starts at degree four.

### Tail and uniformity

The count of named k-edge forests with c even-length blocks is (n)_(k+c) binom(h−1,c−1)/(2^c c!) (ordered positive compositions of h into c, divide by orientation and block order). Therefore the normalized all-forward Walsh energy at degree k is
  E_k=∑_{c≤min(h,n−k)} 2^c (n)_(k+c) binom(h−1,c−1)/(c! (n)_k²).
We have (n)_k≥(n/e)^k by the decreasing geometric means of n,n−1,... and the elementary factorial bound, and (n−k)_c≤n^c. Since c≤h, summing the binomial factors gives E_(2h)≤(3e²/n)^h uniformly. The bound also covers degrees near n, not merely fixed degree.

For k≤n/2, ||R_(j,k)||₂≤4k√E_k/n; for larger k it is ≤2√E_k. Bonami's standard Rademacher hypercontractive inequality gives ||R_(j,k)||₄≤3^(k/2)||R_(j,k)||₂. Summing geometric bounds for even k≥4, with the high-degree part exponentially small, gives uniform ||R_j||₄=O(n^(−2)). Taking the fourth power maximum bounded by the sum of fourth powers gives the claimed O(n^(−7/4)) norm. No independence among the hook grades is invoked.

The degree-two energy is 2(n−2)/(n(n−1)) and V₂=−(||S1||²−n(n−1))/(n(n−1)), S the skew sign matrix. The known [our triangle/tiling Walsh CLT](https://github.com/eliottcassidy2000/each-problem/commit/7cb022aaa4f0eb3958957c5ca832fd2c10227339) and [peer Hamilton score fluctuation proof](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) give √n V₂→N(0,2). Multiplying the displayed comparison by n^(3/2) gives the common variance 8. The uniform residual result says that even if j is chosen adaptively after seeing the tournament, no interior hook escapes this first difference mode asymptotically.

## Exact replays
Enumerate all labeled tournaments at n=3,...,6 (8+64+1024+32768=33,864). Compute D_i from endpoint subset path DP and b via recurrence. Apply fast Walsh transform to each hook count vector; degree-two ratio checked on 3+30+135+420=588 monomial/grade equations, all exact. No negative hook. Independently all 32,768 n=7 staircase tilings, exact subset DP, gave the extrema and Paley audit above.

Three archive bridges:
- [Support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355): retain selected forest supports, rather than just scalar hook totals.
- [Fourier–Toeplitz dual](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47855-L47865): uniform high-degree control is needed for the joint limit.
- [Mixed Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179): one split changes only straddling blocks, with exact parity.
- [Peer directed-pentagon overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/4cc64512123425e51ca4fcd64791b7e7d46d8f1e) similarly separates lowest-degree Walsh modes from higher overlaps; the random Moore mask is a different probability space.

No arbitrary Schur positivity is claimed; nonhook Schur coefficients may be negative. This addresses the erroneous hook failure claim and gives the precise shared fluctuation of the actual hook bank, not extremal Hamilton counts.
