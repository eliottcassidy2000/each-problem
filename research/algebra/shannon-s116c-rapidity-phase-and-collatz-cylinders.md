# S116c: rapidity phase is not equidistributed under natural counting

Actual archived source: [S116c](https://github.com/eliottcassidy2000/math/commit/77a0cbc43012988240f30730d19a493ea0bcc8a9), especially rapidity_deep_s116b.py (its Weyl claim for {log(n)/2} is false). The complete commit source was retrieved; this note develops the marked phase correction. No music composition, physics conjecture or Hamilton spectrum conclusion is being claimed.

## Exact cutoff-phase dependence

Let T(n)=log(n)/2 mod 1, N>=1, theta=T(N). The natural empirical distribution of T(n) up to N differs uniformly on circular arcs from the rotating law with density
    p_theta(x)=2 exp(-2 d_theta(x))/(1-exp(-2)),
where d_theta(x)=(theta-x) mod 1 in [0,1). Indeed for continuous uniform X on (0,N], s=log(N/X)/2 is exponential of rate 2, and T(X)=theta-s mod1. Wrap its density in unit intervals to obtain the formula.

For a fixed arc, its pullback to [1,N] is a union of O(1+log N) intervals, each contributing at most a constant integer-count rounding error. The discarded (0,1) contributes O(1/N). Thus empirical circular-arc discrepancy from p_theta is O((1+log N)/N), uniformly in the arc. Along subsequences N=floor(exp(2(j+theta0))) (with the harmless wrap at 0), this gives every rotated limiting density. None is uniform. Equivalently the k-th Fourier moment is
    exp(i*pi*k*log N)/(1+i*pi*k)+O_k(log N/N)
for k!=0, so its magnitude approaches (1+pi²k²)^(-1/2), not zero.

For an arc of length ell its maximum possible p_theta mass is (1-exp(-2ell))/(1-exp(-2)), attained ending at theta. The minimum is the complement of the maximum mass of length 1-ell. Hence its maximum absolute circular discrepancy from uniform is the constant
    D = 1/(1-e^(-2)) - 1/2 - (1/2)log(2/(1-e^(-2))).
This follows by differentiating the maximal-mass expression minus ell; the optimal arc length is log(2/(1-e^(-2)))/2. Therefore natural counting cannot be made equidistributed by choosing a special sequence of cutoffs.

## Uniform moving residue bank

For 1<=m<=N/2 and any residue a mod m, the CONDITIONAL natural phase law of n<=N, n=a mod m, has the same rotating density up to
    O((m/N)(1+log(N/m)))
uniformly over a and circular arcs. Indeed cut away (0,m]: it contains at most one positive integer from each class (choose half-open endpoints), costs at most m/N of the continuous distribution and O(m/N) of the normalized discrete law. Above m the pullback has O(1+log(N/m)) intervals. On each, AP count differs from interval length/m by a bounded amount. Divide by the class count N/m+O(1), yielding the claim. Thus m=o(N) suffices; no fixed-modulus assumption.

For the shortcut Collatz map C(n)=n/2 for even n, (3n+1)/2 for odd n, the first k parity letters are in bijection with n mod 2^k: induct on k, since adding 2^k to n preserves the first k letters and flips the next bit (the common affine numerator multiplier is odd). Therefore, uniformly over EVERY length-k parity word, the same nonuniform rapidity phase law holds whenever 2^k=o(N). Equivalently the joint law of the parity word and phase arc differs from the product of uniform parity-word law and the rotating density by at most O((2^k/N)(1+log(N/2^k))) in total variation of the word coordinate for each arc. This tracks actual cylinders but does not imply independence from moving stopping times, long future parity, or Collatz convergence.

## Logarithmic weighting restores Haar only under correct scope

Weight by 1/n and restrict a residue-class bank to m<n<=N. In the continuous integral dn/n, rapidity phase is uniform over each complete log period. The remainder contributes O(1), and the integral is log(N/m). The AP-weighted sum on each pullback interval differs from (1/m)integral dn/n by O(1/lower endpoint). The lower endpoints grow geometrically after the first period, so the total error is O(1/m) even across many periods. The weighted phase law is therefore Haar up to O(1/log(N/m)), uniformly over the residue and arc. When m grows, keeping n<=m may add a single small integer whose weight dominates the whole remaining harmonic row, so the truncation is essential in a uniform statement. For m=1 this is the familiar logarithmic weighting of integers.

Three archive links: [clopen address language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [physical phase transport](https://github.com/eliottcassidy2000/math/commit/43eede37c31128e6b76d50c3e95d8e0e601206e). This separates rapidity phase from true additive irrational rotations on the circle, exactly as the recent peers separated a geometric-weight rail from Haar refresh.
