# Quantitative shell sampling for the two signed power errors

Use the [dossier's signed-power errors](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5), with fixed d>=0,B, E_p(n)=f(n^(p²))-f(n^p)^2/f(n), p=2,3, and A_p(N) their prefix arithmetic means starting at a fixed n0 where f is positive. For the actual interval r3, uniformly on dyadic bands,

    (1/J) sum_(J<=j<2J) max_(2^j<=N<2^(j+1))
      ( |E_p(N)-E_p(2^j)| + |A_p(N)-E_p(2^j)| )
    = O_(d,B)(log J/sqrt J).

Both p can use the same exceptional set: for a threshold eta>0 there are O(sqrt J log J/eta) shells where either error exceeds eta. In particular signed arithmetic averaging cannot wash out a persistent pointwise dyadic defect that occurs on a positive proportion of logarithmic shells. This does not imply convergence of the dyadic samples or control the exceptional shells needed by the original problem. A density statement in j is not a density statement in N.

## Proof

Put D_j=log(2^j/r3(2^j)); it is nondecreasing by partitioning into equal blocks, and D_j=O(sqrt j) by Behrend (also see the [mesoscopic partition note](https://github.com/eliottcassidy2000/each-problem/blob/79da22e28aff8d69513162c87d147251a088d2b2/erdos-142/mesoscopic-partition-stability-and-oscillatory-control.md)). For an integer y in dyadic shell l, partition [y] into lengths at most 2^(l-h) for the upper density bound; partition [2^(l+h)] into lengths at most y for the lower density bound. Taking logs gives

    D_(l-h)-O(2^-h) <= log(y/r3(y)) <= D_(l+h)+O(2^-h),

for h>=2 with l>h. Thus near a shell index m, whenever |l-m|<=C h, the shifted log loss differs from f(2^m) by at most D_(m+(C+1)h)-D_(m-(C+1)h)+O(2^-h+h/J), for m comparable to J. The log-log shift changes by O(h/J).

The dossier's [carry-free product and continuity argument](https://github.com/0thernes/erdos-142-frontier-dossier/blob/00367a48d6211b84b3e6426dfd981bae69f175b1/lab/order_criterion/Smooth.lean) yields a uniform upper bound for f(n^p)/f(n), on a tail, and hence E_p(n)=O(sqrt(log n)). The ratio bound also follows from r3(n)^p<=2^(p-1)r3(n^p) and f(n)->infinity. The map (a,b,c)↦c-b²/a is uniformly Lipschitz on the convex cone a>0, 0<=b<=K a for fixed K, by direct differentiation. Apply this to the three log losses at n,n^p,n^(p²).

Choose h=ceil(log2 J). In shell j, for N/2^h<=n<=N, the three shell indices of those arguments are within 9(h+1) of j,pj,p²j. Therefore |E_p(n)-E_p(2^j)| is bounded by a constant times the sum of the three D-increments D_(qj+12h)-D_(qj-12h), q=1,p,p², plus O(2^-h+h/J). This includes n=N. Averaging gives the same bound for A_p(N), with additional O(2^-h sqrt J) from earlier n. Each unit increment of the monotone D occurs in at most O(h) of these windows as j ranges from J through 2J, since the center qj is increasing with spacing at least one. Thus their total is O(h sqrt J) by the Behrend bound. Division by J proves the estimate, and Markov gives the shell count.

## Scope

This adds a quantitative error for sampling all points of a shell by one dyadic curvature value. The [dossier's Tauberian equivalence](https://github.com/0thernes/erdos-142-frontier-dossier/blob/00367a48d6211b84b3e6426dfd981bae69f175b1/lab/order_criterion/Signed.lean) already relates convergence of the signed means to pointwise convergence; the result here does not replace or strengthen that equivalence to a typical-shell criterion. It separates the outstanding dyadic curvature values and exceptional shell control. Neither signed limit is established.

Three archive lenses: [shadow-charge conservation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L40301-L40306) suggests charging each increment only by window overlap; [split branch margin budgets](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50317-L50322) separates the short-window and early-tail errors; [flat circle versus arithmetic lift](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L12331-L12336) motivates keeping the exceptional-shell question explicit rather than inferring an all-scale theorem from a quotient. Atlas A02.
