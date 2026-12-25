# Transfer 575 — the noisy information threshold of the Hamilton observable

Source [S107j](https://github.com/eliottcassidy2000/math/commit/a7bb8732b42ee1cfc5f9f667e5de3ca840b10a32) considers information and concentration among thirteen views of a tournament. We separate exact-count information from what a physical finite-precision observer can actually retain.

Let T be uniform labelled, H=Hamilton count, h=EH=n!/2^(n−1), X=H/h. The [random-board CLT and energy tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) give Y_n=sqrt(n)(X−1)⇒N(0,2) and E Y_n²→2. Let G be an independent standard real Gaussian. Observe X+σ_n G with σ_n>0. Then, in natural information units,
- if sqrt(n)σ_n→c∈(0,∞), the mutual information I(T;X+σ_n G)→(1/2)log(1+2/c²);
- if sqrt(n)σ_n→∞, this information tends to zero, at most (1/2)log(1+Var(X)/σ_n²);
- if sqrt(n)σ_n→0, this information diverges, though the fine-resolution rate is not specified.

This gives an exact information threshold at the physical fluctuation scale n^−1/2, not merely a statement that the relative variance decreases.

## Proof including entropy convergence
Because X is determined by T and the Gaussian noise is independent, I(T;X+σG)=I(X;X+σG). Subtracting 1 and scaling by sqrt(n) does not change the information. Write c_n=sqrt(n)σ_n, W_n=Y_n+c_n G. Its differential entropy h_diff satisfies
I(X;X+σ_nG)=h_diff(W_n)−h_diff(c_n G).
When c_n→c>0, the densities of W_n converge pointwise to the density of N(0,2+c²): for each fixed w, this follows from weak convergence of Y_n against the bounded continuous Gaussian kernel, and the kernels with variances c_n² converge uniformly to the fixed one. The densities are uniformly bounded because c_n is bounded below. On every compact interval, dominated convergence applies to f_n log f_n (with 0 log0=0).

For the unbounded part, choose a strictly positive probability density g(w)=1/[π(1+w²)]. The inequality −f log f≤−f log g+g/e follows from −r log r≤1/e. Its upper bound controls the negative part of f log f wherever f≤1. The positive part is bounded by a fixed constant times f by the uniform density bound. Since sup E W_n²<∞, the tail integral of f_n log(1+w²) vanishes uniformly as the cutoff grows (bound log(1+w²)/w² on the tail); so do the g tail and the f_n tail. Hence the differential entropy converges, with no assumption of uniform pointwise tail bounds. The Gaussian entropy formula proves the critical limit.

For c_n→∞, the Gaussian maximum-entropy bound on the output gives I≤(1/2)log(1+Var Y_n/c_n²)→0. For c_n→0, fix any c>0 and eventually c_n<c. Adding independent Gaussian noise of variance c²−c_n² turns the finer observation into the critical observation with noise c. Data processing gives the corresponding lower bound on information. Let n grow then c↓0: the bound tends to infinity. This proves all three regimes.

## The exact integer count still encodes only a small fraction of the board
Since H is an odd integer, add independent U uniform on [−1,1]. The translated intervals associated to distinct odd values are disjoint except endpoints of zero measure. Hence its discrete entropy is exactly h_diff(H+U)−log 2. Gaussian maximum entropy gives
H_disc(H)≤(1/2)log(2πe(Var H+1/3))−log2.
Using Var H=h²(2/n+O(n^−3)) and Stirling,
H_disc(H)≤n log n−(1+log2)n + (1/2)log(8π²e)+o(1).
This is an upper bound, not an equality or a lower anti-concentration theorem. Dividing by the full tournament entropy binom(n,2)log2 makes the fraction at most O(log n/n). The exact real-noise threshold and this integer lattice entropy bound refer to different observer models.

## Connections
[Self-complementary Burnside engine](https://github.com/eliottcassidy2000/math/commit/430e71f3f371a411573769a9d1914189cf04195c) distinguishes a compressed invariant from the entire named object; [root packet formalization](https://github.com/eliottcassidy2000/math/commit/fb207a8f9e65b2604ac491d9a100f17c6ec8fb30) motivates retaining the actual observable scale; [polygon inside/outside observer richness](https://github.com/eliottcassidy2000/math/commit/371387b7beb25a9946cae4cf06f49b65e4b2b7dc) separates the observer threshold from the underlying set. Peer [regular-conditioned log variance](https://github.com/eliottcassidy2000/each-problem/commit/4694964bb3e4c5b031eab2da0f981574c3fa1948) has a much smaller fluctuation scale and therefore calls for a distinct noise threshold; none of the uniform independent-arc statements transfers automatically to that ensemble.
