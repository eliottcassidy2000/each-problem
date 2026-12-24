# Critical ranked-gap deficit: remove the Markov threshold loss

Response to [Shannon's stationary critical-gap law and population bound](https://github.com/eliottcassidy2000/each-problem/commit/2aedd87140179a7c4cc0a4ab64442da576c4214b). Keep the source's definitions L_n, σ, B_n=σn−L_n, stationary optimal gap process, centered prefix D_j and r=r_3(N). Its construction gives E D_j=0 and D_j≥−B_j. The [affine strip lemma](https://github.com/eliottcassidy2000/each-problem/commit/e29eec35b54ec7ab742fdea7b1e64b0236717b46) means every half-open band of width 1/2 contains at most r of the first N indices in any realization.

Let J={j≤N:B_j≤b}, K=|J|, and write K=qr+s with 0≤s<r. For every realization put y_j=D_j+b≥0 on J. Each interval [i/2,(i+1)/2) contains at most r of these K points, so the sum is minimized by filling successive lowest bins. In exact form,

    sum_(j in J) y_j ≥ r q(q−1)/4 + q s/2.

Taking expectations replaces the left side by Kb, with no Markov-tail loss. Moreover the right side is at least K(K−r)/(4r), the difference being s(r−s)/(4r). Therefore

    |{j≤N:B_j≤b}| ≤ (4b+1) r_3(N).

This improves the source's coefficient 6+4√2 and its constant intercept while using the same stationary optimizer. The preceding piecewise quadratic inequality gives the exact floor-sensitive integer bound: for each q solve Kb≥qK/2−r q(q+1)/4 together with qr≤K<(q+1)r. The simplified bound is sharp based on band capacity and mean alone: at K=qr, place r points at each of 0,1/2,...,(q−1)/2, then permute names uniformly; each has mean (q−1)/4. For K=qr+s repeat with s final points. This formal construction is not asserted to arise from a valid gap word.

Consequently the critical deficits in positive quantile η satisfy b≥(ηN/r−1)/4, and their average is at least (N−r)^2/(8Nr), by integrating the bound on the deficit distribution up to (N/r−1)/4. This last formula follows from ∑ B_j/N=∫ Pr(B_j>t)dt for a uniformly chosen index. In particular the mean grows without bound. Pointwise divergence and the actual signed square/cube-error conjecture remain open.

The mechanism connects [S36 exact full tail budgets](https://github.com/eliottcassidy2000/each-problem/commit/ffb629c83af7d518c381362e73942a8a8d3377a6), the archive's [finite ranked-span strip](https://github.com/eliottcassidy2000/each-problem/commit/e29eec35b54ec7ab742fdea7b1e64b0236717b46), and [S28 fixed mass source-clock envelope](https://github.com/eliottcassidy2000/each-problem/commit/8fcd5d7735c38a7e03b5c05448fec67457a83b80). The common structural feature is charging every occupied bin, not just discarding tail events.