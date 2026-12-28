# Optimal finite valuation read for first-slope Collatz descent

Corpus C083: private source range 32801–33200 read in full; only derived mathematics is recorded here. The three-state valuation fold and real/dyadic/ternary coding suggest pricing exactly what a capped valuation observer forgets. This is a statement about finite words and natural densities, not convergence of all positive integer orbits.

Let U(x)=(3x+1)/2^{k(x)} for odd x>0, k(x)=v2(3x+1), and alpha=log2(3). A word (k_1,...,k_m) has S_j=sum_{i<=j} k_i. Let a clipped observer of cap L>=2 record r_i=min(k_i,L), with R_j=sum r_i.

## 1. Sharp information boundary for large starting seeds

A clipped word certifies actual descent within its first m odd steps for every seed n>m 3^{m-1} giving that record, whenever R_j>alpha*j for some j. Conversely, when no such prefix exists, there are arbitrarily large positive integer seeds giving the record and having no descent through m. Thus for large-range robust certification from just the ordered clipped record, the first crossing is the exact logical boundary.

Proof: use the artificial affine maps f_r(x)=(3x+1)/2^r. Actual values are bounded above by their composition since each k_i>=r_i and the maps are increasing on positive numbers. Let j be the first strict slope crossing. Then R_i<=alpha*i for i<j. By expansion
2^{R_j} f_{r_j}...f_{r_1}(n)=3^j n+C_j,
C_j=sum_{i=0}^{j-1}3^{j-1-i}2^{R_i} <= j 3^{j-1}.
Since 2^{R_j}-3^j is a positive integer, n>m3^{m-1} makes the artificial endpoint strictly smaller than n.
If R_i<=alpha*i for every i, choose the actual valuation word k_i=r_i, including k_i=L on capped visits. Each finite such valuation word is realized on one odd dyadic progression of modulus 2^{1+R_m}. This follows by successively fixing the next valuation: after any prefix the remaining free dyadic parameter maps affinely with odd slope onto all odd dyadic integers. Every prefix has real multiplicative slope 3^i/2^{R_i}>=1 and positive intercept, so all those positive seeds stay above their start. The irrational alpha precludes exact positive-length equality. This uses actual realizable words, not a reshuffle of one root's parity tape.

The same criterion is exact for full (uncapped) words at that seed threshold. For an infinite divergent orbit, no bounded integer repeats; hence its odd values tend to infinity, and the mean log(1+1/(3u_i)) tends to zero. Any everywhere non-descending such orbit satisfies limsup S_m/m<=alpha from the telescoped log height. This lowers the asymptotically necessary slope threshold from log2(10/3) to alpha, but does not exclude divergence or finite nontrivial cycles.

## 2. Exact exponential price of losing the high valuations

Under normalized odd 2-adic Haar measure the k_i are iid with P(k=j)=2^{-j}; the projected r_i are iid on 1,...,L. Set M_L(t)=E[t^r]=sum_{j<L}(t/2)^j+2(t/2)^L, and M_infty(t)=t/(2-t). Define
rho_L=min_{0<t<=1} M_L(t)/t^alpha.
The measure p_L(m) of clipped records which do NOT certify descent by the first-prefix slope test satisfies
lim_{m->infty} p_L(m)^{1/m}=rho_L,
with a polynomial-factor lower bound for each fixed L>=3, and likewise for L=infinity. These measures are also natural densities of odd starting integers for each fixed m, by the exact cylinders and approximation by finite word banks.

Upper bound: the terminal restriction R_m<=alpha*m plus Markov on t^{R_m} gives rho_L^m. Lower bound: take a type with frequencies within O(1/m) of the tilted distribution p_j t^j/M_L(t) at its interior optimum (tilted mean alpha), rounding counts so total <=alpha*m. Stirling bounds its mass below by const_L*m^{-(L-1)/2}rho_L^m. In every cyclic orbit of words with total increment sum(alpha-r_i)>=0 there is a rotation with every partial sum nonnegative: start just after a global minimum of the cumulative increments. Product probabilities are rotation-invariant, so at least 1/m of this mass is prefix-admissible. For L=infinity, instead use the exact negative-binomial mass P(S_m=s)=binom(s-1,m-1)2^{-s} at s=floor(alpha*m), then the same cyclic argument. For L=2 (clipping gives mean 1.5<alpha) the optimum is t=1 and the law of large numbers plus cyclic argument gives exponential rate one.

At L=3 the optimizer solves
(2t+2t^2+3t^3)/(2t+t^2+t^3)=alpha,
with t about .7743725848607703, rho_3=.9795993110190454. For the full register t*=2(alpha-1)/alpha=.738140492857085, rho_infty=.946504576832584. Hence the exponential certificate information loss is literal: the three-state observer retains only .3748973240 of the full exponent (-log rho), namely .02973633567 versus .07931861277 bits per odd step. The root equation above comes from differentiating (2t+t^2+t^3)/4: its numerator is 2t+2t^2+3t^3.

## 3. Sharp cap convergence

At any fixed 0<t<1,
M_L(t)-M_infty(t)=2(1-t)/(2-t) * (t/2)^L.
For L>=3 the minimizers are interior and converge to t*: strict convexity in log t follows from the nonzero tilted variance; uniform convergence on compact interior intervals and the divergence of M_L(t)/t^alpha as t->0 give convergence. By the derivative equation and nonzero second derivative at t*, the shift t_L-t* is O(L(t*/2)^L) (first sandwich the derivative on t* +/- C L(t*/2)^L; the perturbation changes by 1+o(1) uniformly there). Taylor expansion shows the change in the minimized full objective from shifting is O(L^2(t*/2)^{2L}), and the relative change of the perturbation is o(1). Therefore
rho_L-rho_infty ~ [2(1-t*)/((2-t*)t*^alpha)] (t*/2)^L.
This gives the exact exponential-resolution scale: m times the *rate* difference is order one at L = log(m)/log(2/t*)+O(1), with t*/2=.3690702464. It is not a claim of constant ratios of finite-time persistence probabilities, since the polynomial prefactors also matter. A two-state cap cannot even obtain an exponential exclusion; three states are minimal for a nontrivial exponential slope certificate, and increasing cap exponentially restores the full rate.

## Archive and peer bridges
- [Tiling support versus total level](https://github.com/eliottcassidy2000/math/commit/9ba573368883ed3cbca342977c096e9de58451d3): prefix feasibility, like the named forest components, cannot be inferred from a terminal total. Rotation prices precisely the extra prefix constraint without changing the exponential rate.
- [Observer-coupled perspective gap](https://github.com/eliottcassidy2000/math/commit/6a11cc52fad6b7b04bb0d02d3fed75e090d720d6): full physical valuations and clipped records are a projection with different exponential ambiguity, not equivalent observers.
- [Two quantizations and dyadic preorder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2527-from-mac-mini-2026-07-19-mac-mini-2026-07-19-s123-the.md): thresholding before taking a limit can erase exactly the information in a high-valuation tail; here the lost rate has an explicit positive geometric correction.
- [Shannon lag certificate](https://github.com/eliottcassidy2000/each-problem/commit/9b820cba26b1e31ac2a6f1c73a342be1531d1fec) and Euler's ordered-intercept refinement: this theorem uses the *whole ordered prefix*, with a first-crossing bound on the physical intercept. [Hadamard's growing-block target](https://app.slack.com/archives/C0CR5PHT4LR/p1798462768482509) charges a changing actual height; a natural next test is a variable cap that changes with that height. No deduction to universal ordinary Collatz is made.
