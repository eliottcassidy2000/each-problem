# Maxwell scaling below the adjusted-companion transition

2026-12-24. Extend the [growing-denominator interval-fiber proof](https://github.com/eliottcassidy2000/each-problem/commit/2438e3c4d1fbd7515bf733d1b5fce39a232b3e5f) to Delta=T/sqrt(h)->0, including a fixed dyadic starting point r. Here T is the order of 3 modulo the reduced denominator (take T=1 for denominator 1), and ln(2+|r|)=o(h). Let N_h be the formal endpoint fiber size seen by a fair reference tape. Then Delta N_h converges in distribution to a variable Z with density
```
f_Z(x) = (4/sqrt(pi)) x^2 exp(-x^2),    x>0.
```
This is a statement about the *size-biased* fiber. If also ln(2+|r|)=O(T^2), then, in natural logarithms,
```
h ln 2 - H(endpoint)
 = ln(sqrt(h)/T) + (1/2) psi(3/2) + o(1)
 = ln(sqrt(h)/T) + 1-ln 2-gamma_Euler/2 + o(1).
```
The assertion is for exact formal affine endpoints. It is not an entropy asymptotic for the stationary geometric-grid law or an integer convergence claim.

## Soft interval filling, with no union bound over all slots

Let A_i be the event the i-th adjusted companion joins by time h (i positive means a higher odd count). The public pair lemma gives P(A_floor(x/Delta)) -> B(x)=erfc(x) for fixed x>=0 (A_0 is automatic). For every fixed A<infinity,
```
sup_(0<=i<=j<=A/Delta) P(A_j minus A_i) -> 0.
```
Indeed the intermediate-count proof of the linked interval theorem works uniformly per pair, not by a union over all pairs: conditional on a stopped reference prefix, the tied intercept is integral and the tied starting site is Haar. For just the three involved tracks the same real half-moment union bound gives logarithmic intercept o(h) with probability 1-o(1), uniformly in i,j since each track alone has the same fair law from r. With delta h time remaining, the conditional balanced-join failure is uniformly o(1). The remaining cost is the marginal probability that j joins by h but not by floor((1-delta)h). Uniformly for j Delta in [0,A] this has limsup bounded by sup_(0<=x<=A) [erfc(x)-erfc(x/sqrt(1-delta))]; compactness and the pair lemma's varying-gap limit justify uniformity. Sending delta to zero proves the display. There is no assertion that no exceptional holes exist among the growing number of slots.

Put R_h=sum_(i>=1) 1(A_i), the number of occupied slots to the right. On [0,A] take a fixed mesh. For slots between two adjacent mesh points the left mesh indicator is an upper bound and the right is a lower bound, apart from events of uniformly o(1) probability for each slot by the preceding display. After weighting each slot by Delta the expected total discrepancy is o(1) for fixed A and mesh. At the mesh points themselves the indicators are asymptotically nested, and their joint law is thus specified by the one-dimensional survival function B. The rescaled right-slot counts on the truncated interval are squeezed between the two Riemann sums for min(L,A), where P(L>x)=erfc(x). The mesh error tends to zero. Also the expected contribution beyond A is bounded by a constant times the Gaussian tail integral beyond A-O(Delta), by the binomial Hoeffding slot bound. Thus Delta R_h converges to L. The same bound on both sides gives sup E[Delta N_h]<infinity.

## Uniform rank fixes the total-fiber law

Given its exact endpoint, the reference tape is uniform among the N_h members, with distinct odd counts. Even if its slots have holes, R_h is exactly uniform on {0,...,N_h-1} conditional on N_h. Therefore for x>0,
```
P(Delta R_h>=x) = E[(1-ceil(x/Delta)/N_h)_+].
```
Take a weakly convergent subsequence of Delta N_h, possible by tightness. If its limit is Z, the last formula gives B(x)=E[(1-x/Z)_+] for every x>0, defining the integrand as zero at Z=0. The rounding error is at most Delta/x because only N_h>=x/Delta contributes. Letting x decrease to zero gives P(Z>0)=1. Differentiating the last identity (with one-sided derivatives, which agree since B is smooth) gives P(Z>x)=B(x)-x B'(x). This uniquely determines every subsequential limit and yields the Maxwell density above.

For the entropy statement, P(reference is minimum)=E[1/N_h] exactly. Absence of companion +1 is necessary for minimum, and the quantitative pair bound gives E[1/N_h]=O(Delta) under the additional logarithmic assumption. Thus P(Delta N_h<=epsilon)<=C epsilon; together with the bounded first moment this makes ln(Delta N_h) uniformly integrable on both tails. Conditional on the endpoint the tape is uniform in its fiber, so the entropy deficit is E ln N_h. Finally Z^2 has the Gamma(3/2,1) law, giving E ln Z=psi(3/2)/2. Weak convergence and these integrability bounds do not by themselves give a limit for E[1/(Delta N_h)]; a sharper small-fiber estimate is needed for the exact coefficient of the minimum mass.
