# Hardy S110 transfer: deletion averages recover the entire even-block component register

Source: [KPS S110](https://github.com/eliottcassidy2000/math/commit/9ba573368883ed3cbca342977c096e9de58451d3), March 14, 2026. This transfer extends the established all-even-path Walsh rule, not the failed high-level scalar partition extrapolation. Motivation: [Parmenides' 63-site regular tradeoff](https://app.slack.com/archives/C0CR5PHT4LR/p1798473290284429), where Hamilton count and the deletion ratio increase together through nine module replacements.

## Exact deletion operator

Let H(T) count directed Hamilton paths and L_n(T)=2^(n-1)H(T)/n! for n>=1. Use independent signs x_ij for i<j. Write W_(k,r) for the sum of its Walsh monomials supported on vertex-disjoint undirected paths with 2k edges, r nontrivial components, each of even length. Every other nonconstant monomial vanishes. Include W_(0,0)=1.

For each such forest F the coefficient is epsilon(F) 2^r/(n)_(2k), where epsilon(F) is the product of its edge orientation signs along arbitrary orientations of the paths and (n)_j is the falling factorial. Proof: contract the paths into n-2k blocks, order them arbitrarily, and orient each; reversing any odd-length path cancels, reversing even length leaves the sign unchanged. The expansion of the mean-normalized Hamilton count is the average over all n! orders of the product of (1+signed arc). This establishes the coefficient with no assumption of regularity.

Let B_b(T) be the mean L_(n-b)(T-D) over all b-element deletion sets D, for 0<=b<=n-1. Set M=n-2k. On degree 2k>0 the exact operator is

    [B_b]_(2k) = sum_(r=1..min(k,M)) binom(M-b,r)/binom(M,r) W_(k,r)

for b<=M; it is zero for b>=M. This also covers the case b=M by all coefficients vanishing. Indeed the support has 2k+r distinct sites, so the survival probability of its named support is binom(n-2k-r,b)/binom(n,b). On a surviving card the Walsh coefficient changes by (n)_(2k)/(n-b)_(2k). Multiplying and simplifying gives the formula. At b=M, a graph on 2k vertices cannot have Walsh degree 2k.

Consequently the single-deletion average has multiplier 1-r/M, not a multiplier depending only on Walsh degree. More strongly, put Q(a)=[B_(M-a)]_(2k), a=0,...,R=min(k,M). Newton interpolation gives

    W_(k,r) = binom(M,r) Delta^r Q(0)

where Delta is the forward finite difference. Thus the r component strata are exactly recovered from R nontrivial deletion averages in that degree; all R are necessary for a universally linear read because the nonempty forest shapes give disjoint, independent Walsh characters. This is a statement about averaged polynomial operators on all labelled tournaments; it does not assert a minimal scalar measurement on an individual promised regular board.

## Connection to the regular deletion-ratio ladder

For every tournament H>0 (by the usual insertion proof), its physical ratio R_T=sum_v H(T-v)/H(T) for n>=2 is 2B_1/L_n. Hence

    R_T = 2 - 2 (sum_(k>=1,r) r/(n-2k) W_(k,r))/L_n.

This is an exact comparison target for the 63-site tradeoff. The ratio is not determined by H or unmarked Walsh degree alone. A monotone family requires an inequality for the *normalized signed* component-weighted sum. Positive cover-polynomial coefficient differences alone cannot justify it.

There is also an exact random-board L2 diagnostic. The number of supports of type (k,r) is

    (n)_(2k+r) binom(k-1,r-1)/(2^r r!).

Count ordered compositions of k into r positive half-lengths; label each path in order, then divide by 2^r r!. Thus its energy E_(k,r) equals this count times 4^r/(n)_(2k)^2. Orthogonality gives

    E[(L_n-B_b)(L_n-B_c)] =
      sum_(k,r) E_(k,r) (1-f_b(k,r))(1-f_c(k,r)),

with f_b the displayed multiplier (zero when b>=M). In particular for b=c=1 the contribution is r^2 E_(k,r)/M^2. Under the single uniform planted Hamilton path law, whose density is L_n, the deletion ratio has expectation exactly 2, since E_uniform[B_1]=1. This is not a proof of monotonicity along deterministic regular ladders.

## Reproducible finite check

For each n=2,...,8, enumerate permutations pi and all nonempty masks of their n-1 consecutive edges. Accumulate the sign product in a dictionary keyed by the sorted set of unordered edges; mark k_edges, r_runs, v=k_edges+r_runs. On each nonzero coefficient check even edge count and absolute numerator factorial(n-k_edges)*2^r. For every b=0,...,n check the binomial/factorial deletion identity within b<=n-k_edges. Compare the census at each (k,r) with the support formula. 408,328 exact coefficient, deletion, and census checks (including no-op out-of-range deletion iterations in the reported count); no floating point. At n=8, the two degree-six strata contain 20,160 single paths and 10,080 double paths; their deletion multipliers are respectively 1/2 and 0. The degree-four two-component and one-component strata are different too. This explicitly isolates where the old scalar partition read loses information.

## Three archive lenses

* [Lemniscate origin-crossing and arc-count pigeonhole](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L21709-L21716): the sign quotient is exact, but quantitative counts need their true support resource. Here contraction loses 2k edges while deletion loses 2k+r sites.
* [Six-carrier SCC handoff and typed fibers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47289-L47298): the polynomial transfer must retain component type before summing; the binomial transform is an exact inverse.
* [x=2-specific Pfaffian comparison](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L64888-L64894): special scalar evaluations do not fix the sign of a quotient. Same distinction in R_T.

Next: combine the signed component operator with the recursive cover polynomial for C3 substitution. Does replacing one interval seven-fiber by Paley decrease the normalized component-weighted sum at every depth? The finite 63-site evidence is compatible, but no uniform inequality is proved here.
