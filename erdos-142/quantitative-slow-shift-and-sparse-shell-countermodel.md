# Erdős #142: quantitative slow shift and an obstruction to typical-shell closure

Use g(N)=log(N/r_3(N)), f=g+d log log N−B, E_p(N)=f(N^(p²))−f(N^p)^2/f(N), and M_p the arithmetic prefix mean, as in [dossier issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5). Two distinct statements:

1. The actual 3-AP maximum has an explicit almost-Lipschitz multiplicative shift modulus. It quantifies the [dossier's qualitative slow-shift Tauberian step](https://github.com/0thernes/erdos-142-frontier-dossier/blob/00367a48d6211b84b3e6426dfd981bae69f175b1/lab/order_criterion/Smooth.lean).
2. Even **exact vanishing** of both signed errors off O(sqrt J) dyadic shells does not imply arithmetic mean convergence from scalar product, splitting, and slow-shift constraints alone. A monotone scalar control below has that sparsity and positive arithmetic subsequential means for both p.

## Actual near-shift estimate

Let 1≤h≤N/4, delta=h/N. The rectangular no-carry product gives r(N)≥r(h)r(floor(N/(2h))): use r(h) as low digit and radix 2h. This is a 3-AP-free product because the low digit discrepancy has absolute value less than the radix. Splitting also gives 0≤r(N+h)−r(N)≤r(h). Thus, by Behrend in the upper digit,
 
    |g(N+h)−g(N)| ≤ log(1+delta)+1/r(floor(1/(2delta)))
                  ≤ C delta exp(C sqrt(log(2/delta))).

The same estimate holds for f (large N, fixed d,B) after changing C. The bounded power ratios and reciprocal Lipschitz estimate in the dossier then give the same modulus omega(delta) for E_p, for p=2,3: applying the modulus at the qth powers changes the relative displacement by at most a fixed factor q·2^q for q≤9. In particular, if |M_p(x)|≤eta throughout [N/2,2N], compare two prefix sums at N and N+floor(delta N) for N delta≥2. Their difference divided by the window length gives a local arithmetic average with magnitude O(eta/delta), so
 
    |E_p(N)| ≤ C [eta/delta + delta exp(C sqrt(log(2/delta)))].

This is a quantitative conversion **if** a uniform signed mean estimate is supplied. It does not supply such an estimate.

## Sparse-shell scalar control

For u≥0 let G_0(u)=u on [0,1] and sqrt(u) thereafter. Choose U_j=100^(2^j), W_j=sqrt(U_j), and epsilon=1/10. Set G=G_0+epsilon times the sum of the disjoint unit-height triangular bumps supported on [U_j−W_j,U_j+W_j], centered at U_j. Put R(x)=x exp(−G(log x)), x≥1. This is a real-valued model, not an actual interval maximum. It obeys:
 
* G is nonnegative, nondecreasing and 1-Lipschitz. On the bumps, the magnitude of their slope is epsilon/W_j, less than the base derivative there. Thus R is nondecreasing and R(x)/x nonincreasing, so R(x+y)≤R(x)+R(y).
* G is subadditive. For v≤1 use G(v)=v and the 1-Lipschitz bound. For u,v≥1, their base slack sqrt(u)+sqrt(v)−sqrt(u+v) is at least (2−sqrt2)sqrt(min(u,v)), larger than epsilon. A positive perturbation of magnitude at most epsilon preserves this inequality. Thus R(xy)≥R(x)R(y), even without digit padding.
* G(u) has the square-root envelope and a uniform linear modulus in log-size. In particular it meets the weaker quantitative near-shift bound above and its loss grows polynomially in log-size.

Use d=B=0 and replace the actual g(N) by G(log N) in the signed errors. For large N, the baseline sqrt(log N) makes both curvature values exactly zero. In the bumped model a nonzero value requires at least one of log N, p log N, p² log N to hit a bump. Only O(sqrt J) of the dyadic shells with J≤floor(log_2 N)<2J can do so, simultaneously for both powers: at most a bounded number of centers U_j/q occur in the scale block, q∈{1,2,3,4,9}, and all contributing widths are O(sqrt J). Uniform boundedness of both model errors follows from the bounded perturbation and bounded power ratios. In particular their absolute average over dyadic shell indices tends to zero.

Nevertheless at N_(j,p)=floor(exp(U_j/p²)), the arithmetic prefix average of E_p tends to epsilon, for each p. Indeed log n lies within O(W_j^(1/2)) of U_j/p² over the top (1−o(1)) proportion of that prefix, after discarding only an exp(−W_j^(1/2)) fraction. The p² argument is then within O(W_j^(1/2)) of the bump center, so contributes epsilon+o(1); the two lower arguments miss every bump. The remaining fraction is negligible by uniform boundedness. This also illustrates why the [log-free shell localization](https://github.com/eliottcassidy2000/each-problem/commit/29d5f27f674639c0ebd5f129595350f77c6b3a6c) cannot be closed merely by controlling typical endpoint values. The unresolved step is to rule out such exceptional shells by a property of actual extremizers that the scalar constraints do not encode.

Three archive lenses: [pair-resonance screening](https://github.com/eliottcassidy2000/math/commit/a204b5da02f9918beb40424a559392ccd2b9c43b) distinguishes a leading contribution from a residual; [Bernoulli divisor chains](https://github.com/eliottcassidy2000/math/commit/91ba8fcc5ac6609c0af42f92eb82c890cbf38a50) illustrate that compatibility at named rungs does not assert behavior between them; [shadow-or-loose escapees](https://github.com/eliottcassidy2000/math/commit/9fa4a94ab9a22f92b8b7f3082ed73699bd1c7d83) motivate measuring rare scales in the averaging measure actually used. Neither signed mean nor the fixed-length equivalent is proved.
