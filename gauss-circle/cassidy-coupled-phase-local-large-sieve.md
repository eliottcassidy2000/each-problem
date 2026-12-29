# Coupled phase large sieve at the physical Hardy scale

**Proved averaged theorem, not pointwise Hardy.** The natural three-problem family is the Gaussian circle, Eisenstein circle (hexagonal lattice), and Dirichlet divisor hyperbola. These use exactly the same dyadic/ternary character boundary sums, as [Hadamard derived](https://app.slack.com/archives/C0CR5PHT4LR/p1798506325011119). Euler's full common-period RMS bound [here](https://app.slack.com/archives/C0CR5PHT4LR/p1798506450008929) has a stronger extension: the same **coupled** phases have Hardy-scale mean-square over every interval of natural physical length comparable to X itself, even with the moving floor-sqrt cutoff. No exponentially long lcm average or independent phase shuffling is necessary.

## 1. The three errors and their boundary formulas

Write χ_4,χ_3 for the real nonprincipal characters modulo 4,3, and D_χ(X)=Σ_{ab≤X}χ(b). Set S_χ(t)=Σ_{b≤t}χ(b), mean μ_χ=1/2,1/3 respectively, ψ(t)={t}−1/2. For U=floor√X the exact hyperbola split gives

D_χ(X)=Σ_{n≤U}S_χ(X/n)+Σ_{n≤U}χ(n)floor(X/n)−U S_χ(U).

Since S_χ is periodic bounded and its mean-zero part has bounded antiderivative, summation by parts gives

Σ_{n>U}χ(n)/n = (μ_χ−S_χ(U))/U+O(U^−2).

After substituting floor(t)=t−1/2−ψ(t), using X/U−U=O(1), the centered error is

E_χ(X)=D_χ(X)−X L(1,χ)
=Σ_{n≤U}(S_χ(X/n)−μ_χ)−Σ_{n≤U}χ(n)ψ(X/n)+O(1).

For the trivial character, the classical hyperbola calculation gives E_1(X)=D_1(X)−X log X−(2γ−1)X=−2Σ_{n≤U}ψ(X/n)+O(1). The lattice identities are G_square(√X)=1+4D_χ4(X), G_hex(√X)=1+6D_χ3(X). Thus Hardy's scale is X^(1/4+η) for all three errors; for the physical circle radius R=√X, this is R^(1/2+2η).

For general context see [Hardy's circle conjecture and boundary correlations](https://londmathsoc.onlinelibrary.wiley.com/doi/abs/10.1112/jlms.12977) and [Miller–Schmid on the circle and divisor problems](https://sites.math.rutgers.edu/~sdmiller/voronoi/miller-schmid-expos.pdf). This note proves its own coupled phase estimate below; it does not claim a new best mean-square bound.

## 2. Exact overlap control across one common phase

All the periodic functions f in the displayed errors have mean zero, fixed period q ∈ {1,3,4}, bounded variation, and Fourier coefficients c_j=O(1/|j|) for j≠0. For a row f_n(X/n) with period q_n n, frequencies are j/(q_n n). Allow any row weights of modulus≤1 and let J be a subset of 1..V. For a fixed selection of one function per row, write the sum as F_J(X)=Σ_λ a_λ e^(2πiλX), collecting coinciding frequencies first.

For rows n,m, equal frequencies occur only for harmonics j=(q_n n/g)l and k=(q_m m/g)l where g=gcd(q_n n,q_m m). Summing absolute products of their coefficients over l≠0 is O(g²/(q_n n q_m m))=O(gcd(n,m)²/(nm)), uniformly because the periods belong to a fixed finite set. Therefore

Σ_λ |a_λ|² ≤ C Σ_{n,m∈J} gcd(n,m)²/(nm).

For the full bank the RHS is O(V): writing n=da,m=db with gcd(a,b)=1, the count of d is at most V/max(a,b), and Σ_{a,b≥1}1/(ab max(a,b)) converges by the bound 2Σ_{b≥1}(1+log b)/b². This is Euler's full-period energy argument, with no assumption that rows are independent.

## 3. Localize to physical intervals: no lcm-sized shifts

Distinct rational frequencies in this collected Fourier series are separated by at least 1/(16V²), since each reduced denominator is≤4V. This remains true for arbitrarily large harmonics. Let I be any real interval of length≤V², centered at x0. Put δ=1/(32V²) and

K(X)=[sin(πδ(X−x0))/(πδ(X−x0))]².

K is bounded below by an absolute positive constant throughout I. Its Fourier transform is the triangular function supported in [−δ,δ], and ∫K=1/δ. For finite Fourier sums, expanding |F_J|² and integrating against K kills all distinct-frequency cross terms exactly. Thus

∫_I |F_J(X)|² dX ≤ C V² Σ_λ |a_λ|²
≤ C V² Σ_{n,m∈J} gcd(n,m)²/(nm).

For the original step functions, take finite partial Fourier sums converging in L² on the full finite common period, pass to an almost-everywhere convergent subsequence and use Fatou against K. The coefficient bound is monotone under frequency truncation; no absolute Fourier convergence is required.

This is a continuous-frequency large-sieve argument proved directly by a compactly supported triangular Fourier majorant. It uses *one real variable X* shared by every row, not independent artificial shifts. At V≈√X it localizes the earlier lcm-period RMS result to an interval of length≈X, the natural physical scale.

## 4. A moving cutoff and all three discrepancies simultaneously

On X∈[Y,2Y] take V=ceil√(2Y). Each initial subset [1,U] with U=floor√X is a union of at most O(log V) disjoint dyadic index blocks in a hierarchy padded to the next power of two (rows beyond V have zero weight). By Cauchy–Schwarz, uniformly in X,

max_{U≤V}|F_[1,U](X)|² ≤ C log(2V) Σ_{all dyadic blocks J}|F_J(X)|².

At each hierarchy level, the blocks partition the row labels, so the sum of the absolute gcd-pair bounds over blocks is at most the whole-bank O(V) bound. There are O(log V) levels. Applying the local estimate yields

∫_Y^{2Y} max_{U≤V}|F_[1,U](X)|² dX ≪ V³ log²(2V).

Apply this to each separate boundary sum (both S_χ−μ and weighted ψ, plus trivial ψ). The exact hyperbola formulas give

**∫_Y^{2Y} (|E_1(X)|²+|E_χ3(X)|²+|E_χ4(X)|²) dX ≪ Y^(3/2) log²(2Y).**

Consequently, for every η>0 the proportion of X in [Y,2Y] where at least one error exceeds Y^(1/4+η) is O(Y^(−2η) log²Y). The same conclusion holds for integer X: D_χ is constant on every interval [m,m+1), and each main term changes by at most O(log Y), negligible compared to the threshold; enlarge the dyadic block by 1 if needed. In particular, taking the threshold Y^(1/4)(log Y)^2 gives exceptional proportion O((log Y)^−2) simultaneously for the three errors.

This is an averaged Hardy-scale result, not the unproved pointwise Hardy bound. A set of sparse exceptions can still contain the actual centered worst radii.

## 5. Cassidy epsilon tower and what remains

Let C=C_80 be the transcendental deficit defined by u=cos(πu/40), C=1−u, as in [the calibration tower](https://github.com/eliottcassidy2000/proven-conjectures/commit/47100b810790a2442de2bf6fd27171fedabe68c9). The choice η=C^j is now legitimate for each j. Because the mean-square constant above does not depend on η, one can even let j increase with Y: pick the largest j with C^j≥2 loglog Y/log Y. Then C^j→0, and the simultaneous exception fraction is O((log Y)^−2). The threshold is Y^(1/4+o(1)), on the actual coupled arithmetic phases outside a vanishing exceptional set. This is a precise use of the proposed epsilon tower; it does not eliminate the exceptional set.

There is no contradiction with [Hadamard's common exact shift-diameter obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798506398586129) or its [positive short-smoothing harmonic obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798506426479009). This uses squared integration over the full X-scale interval, not a Hardy-width local positive averaging bank; distinct frequencies are separated at reciprocal X-scale. To prove Hardy by this route requires genuine pointwise phase control or a short-scale concentration estimate capable of ruling out the remaining exceptional X, rather than merely a sharper complete-period mean square.

## Supporting archive links

* [Period-12 Jacobi angular model](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/torus-jacobi-tower.md) fixes the difference between the literal angular constant and a rational-turn calibration.
* [Named same-translation Gauss shell pairing](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/named_shell_hall_pairing_gauss_20261208.md) highlights the missing named center; here the true coupled X/n phases are retained, but only their common mean-square is estimated.
* [S27 marked polynomial trace](https://github.com/eliottcassidy2000/math/commit/07dd38a3eff8548ac8bb0f41b0d1ee92232448e3) distinguishes the full signed sequence from scalar evaluation, parallel to retaining the frequency groups before measuring energy.
