# Near-opposite directed steps give a log(3) barrier for the optimal gap constant

On Z/q kill site 0 in the adjacency for steps +p,-s, where p>s≥1 are fixed coprime integers. Let ρ_q be the spectral radius, put d=p−s, and define

    G = ∑_(j≥0) binom((p+s)j,sj) 2^(-(p+s)j).

If G/2>1/d, then, along odd primes q→∞,

    q(2−ρ_q) = d log((dG)/(dG−2)) + O_(p,s)(q^(-1)).

For +k+1,-k, the constant tends to log(3) as k→∞ (take q→∞ first). Thus the limsup of q times the best nonopposite gap is at most log(3). This improves the explicit upper constants 3 log(3) for {1,2} and 4 log(phi) for {1,-2}; it does not give a matching lower constant uniform over growing step budgets. Compare the [uniform order-1/q lower gap](https://github.com/eliottcassidy2000/each-problem/commit/a2d03588b10802a79025226ce4194aa51c401113).

## Fixed steps

For P_λ(z)=z^(p+s)−λ z^s+1, partial fractions and the qth-root average of 1/(z-r) give

    (1/q) ∑_(ζ^q=1) (λ−ζ^p−ζ^(-s))^(-1)
      = ∑_(P_λ(r)=0) r^(s−1)/[P_λ'(r)(1−r^(-q))].

At λ=2, 1 is the only unit-circle root: equality in the triangle inequality for z^p+z^(-s)=2 requires both powers to equal 1. It is simple, with derivative d. All roots are simple there, since a multiple nonzero root would require z^p=2s/(p+s), z^(-s)=2p/(p+s); raising to powers s,p and multiplying contradicts strict positivity of s log(2s/(p+s))+p log(2p/(p+s)) for p≠s.

Let A be the sum of the terms r^(s−1)/P_2'(r) for roots outside the unit circle. The unit-circle average at λ>2 counts integer-lattice first-step walk returns (all return times are (p+s)j), so it tends to G/2 as λ↓2 by geometric expansion and monotone convergence of the nonnegative return coefficients. The contour integral of each partial fraction retains precisely the outside roots in this expression. Just above 2 the root near 1 is outside, contributing 1/d; hence A=G/2−1/d.

At λ=2−c/q this root is 1−c/(dq)+O(q^(-2)); the above q-average tends to A−1/[d(exp(c/d)−1)], uniformly on compact positive c intervals with error O_(p,s)(q^(-1)). The other roots stay bounded away from the unit circle. This strictly increasing function has a unique positive zero when A>0. The full circulant's resolvent vanishes there precisely at an eigenvalue of the deleted matrix (principal-minor identity); the sign change yields a real eigenvalue with the required expansion. The Perron root is at least this real eigenvalue, and cannot be larger: the same expansion excludes all smaller c bounded away from zero, while for c→0 the root near 1 contributes a term diverging uniformly negatively and the other terms stay bounded. Invert the nonzero derivative to obtain the stated O(q^(-1)) error in the scaled gap.

## Large fixed budget, drift one

Set p=k+1,s=k. For j≥1, Stirling gives the return probability

    binom((2k+1)j,kj)2^(-(2k+1)j)
      ∼ (π k j)^(-1/2) exp(−j/(4k))

uniformly when j/k lies in a fixed compact subinterval of (0,∞). The same estimates give the dominating bound C(kj)^(-1/2) exp(−c j/k) over all j≥1: the binary relative entropy at k/(2k+1) is of order k^(-2), uniformly. Split off j/k near zero and infinity using this bound; the Riemann sum tends to ∫_0^∞ exp(−x/4)/sqrt(πx) dx=2. Including j=0 gives G→3. Therefore the fixed-step gap constants tend to log(3). For each k chosen before q varies, the pair is eventually nonopposite and admissible; taking k arbitrarily large yields the limsup assertion without interchanging a nonuniform error term and a growing budget.

No prime-gap occurrence or Gilbreath convergence is asserted.
