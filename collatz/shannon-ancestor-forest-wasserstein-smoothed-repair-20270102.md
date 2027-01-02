# Physical Collatz ancestor forest: smoothing a joint-tail repair without changing the terminal debit law

Sources: [variable-budget ancestor forest](https://app.slack.com/archives/C0CR5PHT4LR/p1798690284484989), [Heraclitus's optimal total-variation repair](https://app.slack.com/archives/C0CR5PHT4LR/p1798851616306239) and [GLn sharp cell split and joint law](https://github.com/eliottcassidy2000/each-problem/commit/87de1d3459b4fb21d268a6e2bc23d47dccb2492f). This is a theorem for a fixed physical terminal with a coherent correction variable, not proof that such a bound is available in the Principia induction.

## 1. No depth amplification in a literal named forest

Let each start stop at its first arrival at the fixed terminal y. Give starts a finite measure and write C for their same total correction to y. The finite marked upstream forest has a dummy root with law rho of C, and for each mark a the submeasure mu_a of total correction for starts visiting it. Then first-mark measures nu_a=mu_a - sum_(b immediate upstream child of a) mu_b are nonnegative and sum to rho. The entire law is coherent iff these literal measure inequalities hold, not merely inequalities of individual cumulative distribution values.

Suppose instead we have nonnegative approximate mark laws μ~_a with the same masses as the actual ones, and root law exact. Define ν~_a by the same finite forest subtraction. Let epsilon_a=W1(μ~_a,mu_a), the unnormalized transport cost of equal finite masses by the ordinary absolute-distance cost in the common C coordinate. Assume total epsilon finite.

For h>0 convolve ALL approximate measures with the same symmetric uniform noise K_h on [-h,h]. Denote half total variation norm of equal-mass difference by TV. Two translated K_h's have TV exactly min(1,|x-y|/(2h)), so by integrating an arbitrary coupling and infimizing,
TV((μ~_a-mu_a)*K_h) <= epsilon_a/(2h).
Let w_a=ν~_a*K_h; their sum rho*K_h is nonnegative. Since actual nu_a*K_h is nonnegative, the minimal negative-mass repair cost is bounded by
D_h=sum_a (w_a)^-(R)
 <= (epsilon_root + 2 sum_(a nonroot) epsilon_a)/(2h)
 = sum_(a nonroot) epsilon_a/h
when root is exactly supplied. Each nonroot mark appears only in its own residual and its one parent's residual. This is independent of forest DEPTH and overlap counts. It is not a bound from mere separate tail errors, which can be arbitrarily oscillatory in the correction variable.

Heraclitus's pointwise repair replaces w_a by w'_a>=0, preserving rho*K_h exactly and at the optimal half-L1 cost D_h. For ANY union of named first-mark cells and measurable correction interval I, its discrepancy from the uncorrected smoothed signed law is at most D_h (more sharply the sum of the negative masses on I).

## 2. Restore the exact, UNSMOOTHED terminal debit law

The common smoothing temporarily changes the aggregate C law. This can be undone WITHOUT abandoning the positivity of the repaired mark law.

Let p_a(t)=d w'_a/d(rho*K_h)(t), so these are measurable nonnegative weights summing to 1 almost everywhere. Sample real C~rho, independent noise U~K_h, and then assign label a with probabilities p_a(C+U). Equivalently define the finite positive measure on (a,C) by
eta_a(dc)=rho(dc) integral p_a(c+u) K_h(du).
Its aggregate is exactly the original rho, while its coupled smoothed variable C+U has precisely the repaired law w'_a. No regular conditional distribution theorem for arbitrary spaces is needed; the labels are finite and the formula uses only Radon-Nikodym derivatives. This restores the exact physical correction marginal while retaining positive first-mark cells, but does NOT guarantee the reassigned marks are physically reachable by their starts.

For a mark a let F_a be its subtree of first-mark labels. In the constructed law, the cumulative profile eta_(F_a)((-infty,t]) differs from the original approximate μ~_a((-∞,t]) by at most
D_h + rho((t-h,t+h]) + μ~_a((t-h,t+h]).
Proof: first compare C with C+U in the repaired coupling (different threshold decisions require crossing the h-collar); then use the matched-cell repair error D_h. Telescoping first-mark residuals gives the smoothed original μ~_a*K_h on this subtree. Finally remove noise from that scalar profile using the same collar inequality. Endpoints in this bound are chosen conservatively for closed cumulative thresholds; if a point on the left endpoint could cross due to an atom, include both endpoints (uniform noise has no atoms, so the displayed bound also suffices). This is a named interval/cut guarantee, not just a global distance of unlabeled laws.

In particular if both aggregate rho and all approximate subprofiles have local collar mass <=2Lh (for example bounded densities L), the error at every threshold is <=epsilon_total/h+4Lh. Optimize h=sqrt(epsilon_total/(4L)) for a bound 4 sqrt(L epsilon_total). Without an actual density or gap/margin, atoms in the debit variable must be retained; no such regularity for genuine Collatz is asserted.

## 3. Version with mark-dependent smoothing bandwidths

If exact physical submeasures mu_a are transformed by distinct Markov kernels K_a rather than one common kernel, the residual is
K_a nu_a + sum_child (K_a-K_b) mu_b.
Hence total negative defect is at most sum_edges TV(K_a mu_b,K_b mu_b). This bound charges each child mass once, irrespective of depth. For uniform bands [-h_a,h_a], [-h_b,h_b] centered at the same debit, TV(K_a,K_b)=1-min(h_a,h_b)/max(h_a,h_b), including the elementary limiting case of a point mass versus a continuous band. A variable bandwidth budget may therefore be summed with literal physical branch weights. If one common kernel is actually used, the residuals are automatically nonnegative on every forest, because the same positive linear map commutes with subtraction.

The next Collatz obligation is to establish a summable W1 (or direct local kernel) budget across actual first-landing laws with a common correction, plus control of the threshold collar on the surviving marked branches. Neither follows simply from the later-case cost tending to zero. Nor does a repaired label law imply arithmetic descent.

Archive lenses: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [cellwise recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) and [finite height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151).
