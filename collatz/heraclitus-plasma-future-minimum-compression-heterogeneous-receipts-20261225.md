# Sparse-values future-minimum compression: arbitrary gaps and sharper projection price

Source sparse_values.tex L1101–1630, plasma-ai/collatz@356812b5f350b4c518d42897b2b8d17495ff7754; extends the actual Steps 2–6. Peer Hadamard 1798200726.635359 and 1798200747.037159 (exponential coefficient and rounded increment budgets), Lagrange 1798200748.779059 and 1798200807.960499 (short residue and suffix lift moment). No improvement to the limiting distinct-image exponent is claimed.

## A. Direct future-minimum bound, even at an arbitrarily long observation gap

For each original observation index i, F_i−h_i≤epsilon and F(t)≥h_i for all t≥tau_i, by definition of the future infimum. The exact increment identity W_(l+1)−W_l=e_l/(3L_l), with log2 L_l/m=F(l/m)+o(1) uniformly on the fixed horizon, gives for *any* j>i, even if i is not observed,

  |Xi_j−Xi_i| ≤ 2^{(−h_i+delta+o(1))m}

for an integer combination of l1 norm ≤2^{delta m}. This needs no rounded increment register at i. If an observed terminal site's exact signed sum is zero, then every earlier omitted site satisfies
  |xi_i|≤2^{(F_i−h_i+delta+o(1))m} ≤2^{(epsilon+delta+o(1))m}.
After specifying all omitted xi_i as exact integers, each omitted V_i is confined by the source symbol equation to an interval of exponent epsilon+delta around the known scaled difference of the two successive exact Xi's. Therefore the completion tariff is at most
  2^{ [sum_(omitted i)(F_i−h_i+epsilon+2delta)+o(1)]m}
  ≤ 2^{[(2epsilon+2delta)·#holes+o(1)]m}.
This improves the source/Hadamard/Lagrange uniform 3epsilon+2delta per-hole charge to 2epsilon+2delta and removes the adjacent-observed-neighbor hypothesis for the completion count. It works for full or compressed symbol sums (compressing the marks only decreases the number of possible values). Constants remain ineffective.

## B. Heterogeneous observations and arbitrary gaps

Choose I subset of indices including 1 and n+1, and retain floor(beta_i m) residue bits at each, 0≤beta_i≤b. For i<n+1 keep increments rounded down by 2^floor(kappa_i m), kappa_i≥0. A vanishing combination of rounded marks (l1 size ≤2^{delta m}) gives for every later j
  |Xi_j−Xi_i|≤2^{(−h_(i+1)+epsilon+delta+kappa_i+o(1))m}.
A sufficient set of exact separation conditions is:

(1) 1 + delta + Σ_(i∈I)(F_i−beta_i)
       + Σ_(i∈I, i≤n)(−h_(i+1)+epsilon+delta+kappa_i) < 0.
(2) For each nonterminal i∈I, beta_i>F_i−h_(i+1)+epsilon+delta+kappa_i.
(3) For each successive pair i<j in I, beta_j>F_j−h_(i+1)+epsilon+delta+kappa_i.

The first is the initial product bound, including the terminal real factor. As in the source, clear denominators, apply the fixed-place Subspace Theorem and merge the predecessor i into j of the last nonzero coefficient of each nontrivial fixed relation. The change in the bound is
r_i+floor(beta_i m)−theta a'_j +m(h_(i+1)−epsilon−delta−kappa_i)
≤ −m(b−beta_i+epsilon+delta+kappa_i)+o(m),
because the next surviving group's first index is at least i+1. Thus all peels preserve strict saving. Dimension one contradicts the product inequality, so a zero exists at some observed site. Conditions (2) and (3) propagate the zero backwards and forwards by strict integral divisibility. In fact (2) may be replaced by the simpler universal beta_i>F_i−h_i+delta, since the unmarked future-minimum bound in A applies backwards from any later zero. Likewise if beta_j>F_j−h_j+delta, propagation from a later observed zero to j needs no increment at j. Forward propagation across large gaps remains possible when actual future-rise cost F_j−h_(i+1) is small. This is not an assumption of flatness or a uniform limit as K grows.

For a fixed I and rounded precision bank, once its observed sums vanish the completion result in A applies independently of gaps. This gives an explicit finite resource test (linear initial budget and local inequalities) for uneven bit precision, potentially very long flat-chamber gaps, and exact low-dimensional relations.

## C. The low-rise moment bank is smaller than the suffix-only bound

For a single original window i, for every actual member each odd increment has size ≤2^{(-h_i+o(1))m}. Thus the unrounded integer v_i lies in [0,2^{(d_i+o(1))m}], independently of the erased suffix length, because d_i=h_(i+1)−h_i. In particular d_i=0 suffices for *subexponentially many possible exact increments*, even if the height profile rises inside the interval and returns to the old future minimum later. Literal flatness of F throughout the window is unnecessary.

Erase h bits from the B-bit residue and keep the increment; refine the family by fixing the odd count of each retained prefix, losing only polynomial factor for fixed profile. For each fixed low prefix the number of possible increments is D≤2^{(d_i+o(1))m}. Independently Lagrange's suffix estimate gives D≤2^{[(theta−1)a+epsilon+o(1)]m}, where a is suffix odd count divided by m (or use the actual integer suffix count in the exponent). Indeed backward from the fixed end multiplier, each contribution from the jth odd step is ≤(3/2)^j/(3L_end); h_(i+1)−F(end)≤epsilon. Hence the two bounds may be intersected. Rounding the increment by 2^{kappa_i m} reduces the global range bound to exponent max(d_i−kappa_i,0).

For a residue-difference fiber with P ordered prefix pairs, any one marked increment difference has ≤DP pairs, and their total is ≤D²P. Consequently for moment order j≥1 the sum of marked representation counts to power j is ≤D^(j+1) P^j. This is the exact proof of the peer's lift bound; use the improved D above. In the j=12 source projection exponent the charge is mu log2 D, mu=13/24. Writing f, varsigma, z as in source, the amount saved over the complete B-bit moment is at least
  f h − (suffix odd count) log2 z − mu log2 D
  ≥ (f−log2 z)h − mu(d_i+o(1))m.
At a zero-rise chamber d_i=0 the loss is only o(m) for the increment even with nonlinear intermediate excursions. If F itself is flat on the window, suffix odd count=h/theta+o(m), so the saving is (f−varsigma)h−o(m), strictly sharper than paying the positive suffix-only exponent. With nonzero rise use the minimum of the two D bounds. These are per-window finite-profile savings; the separation slack still has to pay for all removed bits, so the limiting K→∞ exponent is not improved by this argument alone.
