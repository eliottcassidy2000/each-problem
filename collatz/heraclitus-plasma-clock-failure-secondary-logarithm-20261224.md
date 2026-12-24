# Plasma clock nonidentification survives a stronger critical moment by a log-log-log correction

24 Dec 2026. Actual reading [clock_mixtures.tex lines 1001–1200](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/clock_mixtures.tex#L1001-L1200): primitive-vector retention, first and second averaged families, Möbius cancellation at each height, three harmonic sums, iteration and start of final signed-mixture pushforward. Also read the overlap L840–1000 and L1191–1230 to pin the theorem hypotheses and its weight conversion. This is a refinement of the source counterexample construction, not a counterexample to Collatz.

Put c=ln(3/2), delta_c=3/(2c). For every fixed 0<=eta<1/c, there exist two different countably supported clock probabilities, with the disjoint slope sides a/P<1/2 and a/P>1/2 and identical laws at every target y prime to three, satisfying the original moment with a *stronger* weight:
```
  G(P)=exp(delta_c (ln ln(3+P))^2
           - eta ln ln(3+P) ln ln ln(3+P)).
```
Here define a harmless positive extension on a bounded low-P interval if necessary. The moment is the source's sum of probability weights times 2^P/[P G(P)] (equivalently the final-proof 2^P g(P) moment up to bounded changes). For eta>0 this strictly increases the moment multiplier asymptotically. This is a sufficient nonidentification construction, not a sharp critical coefficient, and the leading delta_c is unchanged.

## Only reprice the tail

Use exactly the periods, signs, primitive constraining sieve, T,H,N,Y and two averages from the actual proof; set A=ln t, B=ln A,
```
g(t)=t^(-1) exp(-delta_c B^2 + eta B ln B),
W(t)=A^3 g(t).
```
All quantities are eventually positive and g,W decrease; the source construction t is arbitrarily large. For x>=1 let u=ln(1+ln x/A)>=0. Then
```
ln[x W(xt)/W(t)]
 = -(2 delta_c B-3)u - delta_c u^2
   + eta[(B+u)ln(B+u)-B ln B].
```
Convexity with decreasing second derivative of v ln v gives the upper bound on the last bracket (ln B+1)u+u²/(2B). For large B the combined quadratic term is nonpositive. Consequently
```
W(xt)/W(t) <= psi(x)/x,
psi(x)=(1+ln x/A)^(-p),
p=2 delta_c B-3-eta(ln B+1).
```
We have exactly the same bound for g(xt)/g(t) since A increases. With the paper's cutoff ln Y=A/2+O(sqrt A), 
```
psi(Y) = O(A^(-3) B^(eta c)).
```
Its integral tail estimate, by the same decreasing summand comparison, is now
```
sum_(ell>Y/a) psi(a ell)/ell
 <= psi(Y) [1+(A+ln Y)/(p-1)]
 = O(A^(-2) B^(eta c-1)),  1<=a<=Y.
```
The first tail is this bound; the second is multiplied by the two harmonic sums over m,k, jointly O(A²), yielding O(B^(eta c-1))=o(1) exactly for eta c<1. This uses the retained actual cutoff, not a guessed number of independent progressions. The below-cutoff error remains O((A^-4+H^-1) A³)=o(1), since W(xt)/W(t)<=1/x and original points have the same marked lower height. Full progression sum is even O(A/B) by starting the integral comparison at 1 instead of Y; the two outer harmonic sums cost A², so total absolute g-cost is O(W(t)/B), hence certainly O(W(t)). No sieve, lattice selection or cancellation identity changes.

Thus the actual one-step construction has remainder W-norm o(W(t)) supported at heights at least 2t, and total absolute g-cost O(W(t)). Iterate e=+1 and -1 separately, combining coincident remainder masses, as the source does. Retain its original sign/slope relation (opposite scores cannot share periods). The summable W-norm sequence yields an absolutely g-summable signed family cancelling pointwise.

The final pushforward delta_t->beta_t is identical, with 2^-t << g(t) and g monotone for sufficiently large t. Because P-s is bounded, sum |A_i|g(P_i)<=sum |A_i|g(s_i)<infinity; the coefficients A_i2^-s_i/(1-2^-P_i) therefore have finite absolute 2^P g(P)-moment. Replacing P by 3+P in the logarithmic expression produces a bounded ratio asymptotic to one. Positive and negative probability parts normalize to distinct distributions on opposite slope sides, agreeing at every admissible target by the original beta identity.

At the secondary cutoff eta=1/c the displayed majorant only yields O(1), not contraction. One can approach this endpoint with a further correction: replace eta B ln B by (B ln B)/c - zeta B ln ln B for fixed zeta>0. Its derivative at B is (ln B+1)/c - zeta(ln ln B+1/ln B). Taylor with curvature O(1/B) again gives the same psi bound, and now psi(Y)=O(A^-3 B (ln B)^(-zeta c)); hence the second tail is O((ln B)^(-zeta c))=o(1). Thus the construction also reaches this weakened secondary endpoint with every positive zeta. We do not assert the exact endpoint zeta=0.

This complements [the previous sufficient uniqueness coefficient 1/(2 ln 55)](https://github.com/eliottcassidy2000/each-problem/commit/073411420d0aef86007769b07e6b8d9f4697326e); the vast interval between sufficient uniqueness and failure remains. The linked clock-mixture theorem and the exact peer finite alias constructions are distributional statements and are not ordinary Collatz convergence.

Three archive lenses: [centered-spike harmonic critical window](https://github.com/eliottcassidy2000/math/commit/14eeaf4f74ee9514612b9e58195f0046756ed6f1), [Hausdorff critical gauge endpoint logarithms](https://github.com/eliottcassidy2000/math/commit/f813c3277c882d1352490c9816f33ab10efa0c05), [weak-contact critical diamond logarithm](https://github.com/eliottcassidy2000/math/commit/5eb51b3a12b2a59620edc93832627ad7513d2609). The common technique is to retain the last logarithmic factor at an endpoint rather than discard it as lower order. The proof here uses the pinned actual cancellation construction, not these analogies.
