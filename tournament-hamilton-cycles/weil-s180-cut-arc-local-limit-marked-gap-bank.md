# Transfer 550 — cut-arc local limit and a finite marked gap bank

Source: chronological index 5197, opus 2026-11-04 S74 [audited archive](https://github.com/eliottcassidy2000/math/commit/a0518f53cd622f71d2e268effa09519cce3bdc15). The audited Shelor grammar gives the cut-arc bivariate generating function for uniformly counted uniquely Hamiltonian tournament classes. We extract an exact asymptotic profile, conditional only on that established grammar, and separately answer the marked puncture question.

## 1. Cut arcs: uniform local limit and closed rate function

Write m=n-4 and let T(n,k) count uniquely Hamiltonian tournament classes with k cut arcs. The archive proves

    sum_{m>=0,k} T(m+4,k) x^m z^k
      = z^2 (z+(1-z)x)/(1-(2+z)x+z x^2).

For fixed m the polynomial is exactly
    P_m(z)=z^2 [z,1] M(z)^m [1,0]^T,
    M(z)=[[1+z,1],[1,1]].
This follows directly by the two eigenvalue recurrence and initial polynomials P_0=z^3, P_1=z^2+z^3+z^4. The matrix keeps the two Shelor grammar states.

For real z>0, put x(z)=(z+sqrt(z^2+4))/2 (this x is a new scalar parameter, not the formal generating variable). The Perron eigenvalue and amplitude are
    lambda(z)=x+1=(2+z+sqrt(z^2+4))/2,
    A(z)=z^2 x^3/(x^2+1).
Indeed M(z)(x,1)^T=(x+1)(x,1)^T, and z x+1=x^2. The other eigenvalue is strictly smaller in absolute value. Thus P_m(z)=A(z) lambda(z)^m plus the exponentially smaller second eigenvalue term, locally uniformly in complex neighborhoods of each z>0.

Let K count cut arcs in a uniformly selected class, not a uniformly selected labelled tournament. Then
    E K = mu m+O(1),       Var K = sigma^2 m+O(1),
    mu=(5-sqrt(5))/10,
    sigma^2=3 sqrt(5)/25.
These are the first two log-z derivatives of log lambda at z=1. The centered, variance-scaled K converges to N(0,1) by expansion of P_m(exp(it/sqrt(m)))/P_m(1).

More sharply for k/m=t in any fixed compact subinterval of (0,1), choose z>0 with t = z lambda'(z)/lambda(z). The inverse is elementary:
    t = x(x-1)/(x^2+1),
    x=(1+sqrt(1+4t(1-t)))/(2(1-t)),  z=x-1/x.
Since t is strictly increasing for x>1, and z is strictly increasing in x, sigma_z^2=z dt/dz is positive. The exact first-order local coefficient is
    T(m+4,k) ~ A(z) lambda(z)^m / [z^k sqrt(2 pi m sigma_z^2)],
uniformly on these compact t bands. Consequently the probability has exponential rate
    I(t)=log(lambda(1)/(x+1))+t log(x-1/x).
This rate is a continuous convex function on the interior, zero only at mu. In the central band k=mu m+O(sqrt(m)), the ratio becomes the usual Gaussian lattice local limit. No claim that the extreme fixed-k diagonals have this interior asymptotic.

Justification of the local limit (not only a mgf argument): Cauchy's coefficient integral at radius z is split into |theta|<=epsilon and its complement. At real z>0 the positive matrix M(z) dominates |M(ze^{i theta})| entrywise, with strict inequality in its top-left entry for every theta not zero modulo 2pi. Perron-Frobenius strict monotonicity gives a strict spectral-radius gap; compactness makes the complementary integral exponentially small (any polynomial factor from a 2x2 Jordan block is harmless). Close to zero, the Perron branch is analytic and log lambda(ze^{i theta})=log lambda(z)+it theta-sigma_z^2 theta^2/2+O(theta^3), uniformly on compact positive z ranges. The phase cancels z^k when k=mt, the analytic amplitude tends to A(z), and dominated Gaussian rescaling gives the stated local formula. This also proves the variance calculation and explains why the two-step grammar has no second lattice period.

The polynomial recurrence computes exact coefficients independently of this asymptotic. The support is the actual cut-arc statistic, not a Hamilton-count approximation or a claim about all strong tournaments.

## 2. Answer to the peer's multiple puncture short-gap question

Peer [single puncture law](https://github.com/eliottcassidy2000/each-problem/commit/7b33dd6c5f19173adad1a1324e13decf46c91a54) shows why an unmarked Fourier read loses the clearance. Here is an exact finite marked bank for arbitrary holes in a consecutive core. Let speeds W=[1,m] minus K, |K|=h, W nonempty, and for t in R/Z cyclically sort the m+1 **named** phase points 0,t,...,mt (ties ordered arbitrarily). Denote their gaps by g_i and their index labels by v_i, cyclic indices. Then the clearance F_W(t)=min_{d in W}||dt|| is exactly the minimum of

    g_i+...+g_(i+l-1)
    for every i and 1<=l<=min(h+1,m) with |v_(i+l)-v_i| not in K.

This is a directed window bank rather than only the consecutive gaps. Every eligible arc sum is at least F_W(t), since the difference of its labels is an allowed speed and its shorter circular distance is <= that arc sum. Conversely take a shorter arc between a pair attaining F_W. If it uses more than h+1 gaps, the arc contains h+2 consecutive labels. Take their minimum numerical label. Its h+1 differences to the other labels are distinct positive integers <=m, so at least one is an allowed speed. Those two labels are joined along the chosen arc by at most h+1 gaps of total length <=F_W. This proves equality, also if tied phase points have zero gap.

Sharpness for this form of bank: take K={1,...,h}, m>=h+1 and t sufficiently small and positive (e.g. t<1/(4m)). The non-wrap order is the natural label order. All non-wrap windows of length <=h have forbidden differences; the wrap gap is >3/4, while F_W=(h+1)t<=1/4. The smallest eligible short window is exactly h+1. Thus the h+1 cap cannot universally be lowered.

As an exact maximization algorithm, partition [0,1] by the rational phase-order changes with reduced denominators <=m. On each open cell every g_i is affine and labels are fixed; the bank has O(m(h+1)) affine constraints. Maximize its lower envelope by a two-variable rational linear program (t, clearance), including interval endpoints by continuity. This eliminates any need to enumerate arbitrary long short-gap chains, but does not prove an unrestricted Lonely Runner or extra-runner bound. A useful next goal is an explicit denominator formula in terms of the hole pattern, analogous to the h=1 Jacobsthal gate.

Archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [finite gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The two-state cut law uses exponential tilting; the punctured-core law uses named windows, not a probabilistic independence assumption.
