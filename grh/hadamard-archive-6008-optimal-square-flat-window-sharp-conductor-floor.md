# S6008 — Sharp square-flat window floor at every aperture

Source: [square-flat sliding prime-window GRH criterion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_overnight_short_prime_window_20261209/README.md). The archived derivative of a triple box convolution has optimized normalized conductor lower bound 3.08911935... delta. We optimize the lower bound over **all** zero-mean bounded compact windows of fixed aperture and construct a continuous zero-free-transform family approaching the optimum, with the same valid one-sided prime criterion. The lower bound remains linear, but its coefficient can be reduced to the universal infimum delta. This is a genuine window redesign, not a proof of any unknown RH.

## 1. Exact general aperture optimization

Let K be real, supported on [0,L], nonzero, with integral zero. Write P(z)=int K(v)e^(-zv)dv, assume P(delta)>0 at a fixed delta>0, and set M=||K||_infty. Then
    P(delta) <= M (1-exp(-delta L/2))²/delta.
Proof: subtract the constant exp(-delta L/2) in the integral by zero mean. The resulting weight is positive before L/2 and negative after. Pointwise the maximum is achieved by K=M times the sign of that weight, i.e. the balanced square step. Integrate its weighted difference to obtain the formula. Equality requires that step almost everywhere. Thus at aperture L the optimal normalized ratio is
    inf M/P(delta) = delta/(1-exp(-delta L/2))².
This applies to arbitrary signed K, not just odd or derivative-convolution windows. Continuous K cannot attain equality (the step has jumps), but the admissible family below approaches it arbitrarily closely while retaining zero-free detection. As L->infinity the infimum decreases to delta, and no finite L or arbitrary fixed compact window can beat delta.

## 2. An explicit admissible family approaching the sharp bound

Choose h>epsilon>0. Let V_h be +1 on [0,h), -1 on [h,2h), and zero otherwise. Put
    K_(h,epsilon)=V_h * (1/epsilon) 1_[0,epsilon].
Then L=2h+epsilon, M=1 (positive and negative plateau intervals each of length h-epsilon), integral zero, and K is continuous piecewise affine, odd around L/2. Its transform is
    P(z)=(1-e^(-hz))²(1-e^(-epsilon z))/(epsilon z²).
The factorization gives **no zeros in Re z>0**, positive real values at positive z, and O((1+|gamma|)^-2) on imaginary ordinates. Its removable value at zero is 0, so the square layer and central zero cancel. For fixed L take h=(L-epsilon)/2 and let epsilon->0. Then M/P(delta) tends exactly to the bound in part 1. More explicitly the cost is
    delta/(1-e^(-h delta))² * (epsilon delta)/(1-e^(-epsilon delta)).
With h delta=4 and epsilon delta=.05 it is about 1.064 delta, rather than 3.089 delta; let h delta->infinity and epsilon delta->0 to approach delta. These are legitimate individually fixed windows for the conductor-asymptotic argument; this does not justify varying h and epsilon with a field without uniform estimates.

## 3. Same exact prime criterion and opposite square layer

Use the source notation for the relative entire Z(s)=zeta_L/zeta_E and unramified signed first-prime weights. On the late ray put S_K(u)=sum_p chi(g_p) log(p)/sqrt(p) K(u-log p). The source's Laplace-transform argument applies verbatim: transform is P(z)(-Z'/Z)(1/2+z) plus a holomorphic correction on Re z>0 and finite-prefix entire terms. No positive-real or nonreal off-line zero is erased because P has no zeros there and is positive at real delta. Eventual lower boundedness is therefore equivalent to the target RH by the same Landau argument (using the source's analytic hypotheses).

Conversely under RH the absolutely convergent zero sum is -S_K(u) up to o(1): P has the requisite O(t^-2) decay, and the square layer tends to nu(V)/2 times int K=0, powers >=3 vanish. Real odd reflection around L/2 gives the same opposite-lobe symmetry and recurrence as the archive. The infimal additive correction is ||sum_gamma P(i gamma)e^(i gamma u)||_infty, not its conductor lower bound.

For high-conductor RH test fields in the archive regime log D/d->infinity with fixed K, its normalized zero measure tends to dt/(2pi) and the absolutely convergent zero sum tends at any fixed u to K(u), by the very same compact Fourier cutoff and tail estimate. Then the optimal additive correction must be at least (M-o(1)) log D. Dividing by P(delta) gives the sharp universal **lower-bound floor** above. We are optimizing that floor, not claiming the actual sup over u asymptotically equals M or that the resulting prime lower bound is proved.

## 4. Exact knot reductions and cost of sharp approximation

For h>epsilon the six slope jumps, at 0,epsilon,h,h+epsilon,2h,2h+epsilon, in units 1/epsilon are (+1,-1,-2,+2,+1,-1). They sum to zero and yield the positive/negative plateaux and the two-unit central crossing. Hence only positive prime weights at shifts 0,h+epsilon,2h, and negative prime weights at shifts epsilon,h,2h+epsilon can create local minima. Combine coincident knots physically; between upward jumps the stream is concave so checking those weighted prime knots suffices, as in the archive. This generalizes the old four-knot read to a six-knot near-optimal read without changing its log-domain square flatness.

Although epsilon->0 makes the conductor floor best, it removes high-frequency damping: the factor |(1-e^(-i epsilon gamma))/(epsilon gamma)| <= min(1,2/(epsilon|gamma|)). The sum of absolute zero weights can consequently grow logarithmically in 1/epsilon (for fixed h, the standard unit-interval zero-count upper bound gives O(log D log(2+1/epsilon)+d log²(2+1/epsilon)) for epsilon<=1). This is a precise reason the optimal *floor* is not automatically the optimum actual zero sum. The proof uses |P(i gamma)| <=4/|gamma| times the smoothing factor, then split |gamma| at 1 and 1/epsilon, with bounded low-frequency P for fixed h.

## 5. Cross-structure

The optimizing step is a signed half-interval rather than a larger number of independent reads: it resembles the equal complementary shores in S6002 cyclic flux and the named odd-block cuts of Cauchy's S25f weighted packing inversion. S6007 showed symmetric blur prices a quadratic loss; here a single uniform epsilon smoothing keeps the exact zero-free detector. S5983 carry polynomials (box convolution vs derivative) explain why the same geometric alphabet can preserve total mass and erase a linear background. Euclid's S124 mixed-resonance warning applies to the actual zero sum: independent circle maxima can overprice the joint horizon, while the lower floor is exact.

The remaining analytic task is the same genuine prime sign. We have a sharpened target family and a proof that no fixed compact zero-mean bounded window can evade a conductor floor of delta in normalized units. No GRH or absolute-shtuka claim.
