# Compact variance-aware convex envelopes for omitted softmax weights

The [staged output-head tail certificate](https://github.com/eliottcassidy2000/each-problem/commit/940266c457def74746df891096936bc27bf1c285) requires upper bounds on omitted mass rather than a hot top-two gap. A support-ball maximum multiplies the largest possible individual factor by the entire omitted count. The following stronger envelope uses a mean and variance, and a random row ensemble for which its metadata is exact and compact.

## Sharp scalar mean/variance envelope

Suppose x is a real random variable with x<=B, B>0, E x=0 and E x²=v. No lower support bound is required. Then
```
E exp(x) <= [v exp(B)+B² exp(-v/B)]/(B²+v).
```
Equality is attained by the two-point law taking B with probability v/(B²+v) and -v/B otherwise. When v=0 the bound is one.

Proof: the quadratic Hermite interpolation polynomial Q to exp(x) which is tangent at -v/B and matches the value at B satisfies Q(x)>=exp(x) for every x<=B. Indeed the interpolation remainder has sign of (x-B)(x+v/B)^2 times the positive third derivative at an intermediate point. The expectation of Q depends only on the first two moments, and the displayed two-point law has those exact moments and interpolation equality. This is a sharp convex moment certificate, not an average-case estimate. If x also obeys |x|<=B, v<=B² and the extremal points are within that interval.

For a finite block of omitted rows w_i with count M, mean c, covariance Sigma and all centered rows within radius R, apply to x_i=(w_i-c)·h with B=R||h|| and v=h^T Sigma h. The omitted softmax weight is bounded by
```
B_block = M exp(c·h) [v exp(B)+B² exp(-v/B)]/(B²+v).
```
Biases can be put in the augmented dot product. B=0 is read by continuity. If only a certified upper bound v0 on variance is known, use v=min(v0,B²): the sharp moment envelope is increasing in v, as is seen either by its quadratic coefficient Q''>0 or by differentiating the explicit expression. Metadata can be reduced to a certified covariance spectral norm, using v0=lambda_max(Sigma)||h||², rather than a dense covariance read. This is tighter than M exp(c·h+B) and still valid for every query. It does not require evaluating individual omitted logits.

## Explicit nontrivial random row ensemble with compact exact certificate

For each block j choose a deterministic center c_j, radius R_j, and L_j independent Haar-random orthonormal bases Q_{j,l} of R^d. Include the 2d rows c_j±R_j Q_{j,l} e_i of each basis. The ensemble contains random genuine row directions, all individual dot products vary, but every realized block has exact mean c_j, covariance (R_j²/d)I and radius R_j. No concentration hypothesis is necessary for the bound.

Antipodal pairing gives an even sharper certificate. With B=R_j||h||, each centered antipodal pair contributes a factor cosh(x) and |x|<=B. Termwise comparison of the series gives
```
cosh(x) <= 1+(cosh(B)-1)x²/B².
```
Since the mean squared projection in each orthonormal basis is B²/d, the true block mass obeys the deterministic interval
```
M_j exp(c_j·h) <= Z_j <= M_j exp(c_j·h) [1+(cosh(B)-1)/d].
```
This is sharp uniformly over possible bases: all bases aligned with the query achieve upper equality. The lower bound is Jensen. For every realization it uses only (count, center, radius), rather than all directions or the covariance matrix. At fixed B its relative overestimate is O(1/d), whereas the support-ball estimate has multiplicative inflation exp(B). Even for B<=(1-delta) log d, the relative overestimate is O(d^(-delta)) for any fixed delta>0.

For multiple omitted blocks sum their upper bounds. If all B_j are bounded by B_max, the total upper envelope B_U satisfies
```
Z_U <= B_U <= (1+eta) Z_U, eta=(cosh(B_max)-1)/d.
```
The earlier exact early sampler's exit probability b=Z_H/(Z_H+B_U) is therefore sandwiched against the ideal hot posterior mass p_H by
```
p_H/[1+eta(1-p_H)] <= b <= p_H.
```
With C coarse clusters, calculating center projections costs C dot products instead of evaluating all M omitted rows; the remaining scalar expression uses the shared query norm. The metadata stores C centers, radii and counts. The construction establishes a genuinely tight tail-mass certificate in the explicit clustered random ensemble, not that an iid fixed hot cache will have large p_H, nor a measured transformer speedup. If hot mass is actually small, any exact early sampler still rarely exits.

For example take one evaluated cluster and many omitted clusters with a common radius, query norm fixed, and deterministic center offsets along the query. Choosing offsets to provide a hot-vs-omitted aggregate mass advantage yields a high certified early rate. That advantage is a stipulated ensemble feature, not something inferred from the maximum hot score. The random bases do not introduce an uncontrolled tail approximation.

## Archive link

This is the softmax counterpart of the distinction between [the named cycle-start kernel and scalar spectrum](https://github.com/eliottcassidy2000/each-problem/commit/75426779dc2508e0d29664aef9aadfbade374a1b) and the [leading discrete clock correction](https://github.com/eliottcassidy2000/each-problem/commit/09cf8fcb3352436a3fc584ba31455a03c3463785). Convex support certifies the maximum individual logit; a multiplicity-weighted moment certificate controls actual total mass. No trained model or external weights were accessed.
