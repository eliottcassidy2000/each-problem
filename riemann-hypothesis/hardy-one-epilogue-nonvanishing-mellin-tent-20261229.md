# ONE epilogue: unequal centered-contact windows have a zero-free Mellin kernel

Source: Stephanie L. Onweller, ONE ~ Millennium, forwarded manuscript DOI [10.5281/zenodo.25580159](https://doi.org/10.5281/zenodo.25580159), epilogue E.1–E.6, printed pp.87–90 and references pp.91–92, read in full. This completes the read of the 96 physical-page supplied manuscript, including its front matter and all six chapters. The following elementary analytic extension is separate from the author's six conditional translations.

## Exact zero-free asymmetric tent family
Fix 0<a<c, 0<lambda<1, b=(1-lambda)a+lambda c. Let w(x)=(1-lambda)(x-a) on [a,b] and lambda(c-x) on [b,c], zero elsewhere; the two slopes give the same height at b. Then
K(s)=integral_a^c w(x)x^(s-2) dx
=((1-lambda)a^s-b^s+lambda c^s)/(s(s-1))
with removable values at 0 and 1. This follows by integrating by parts twice, including the three derivative jumps (1-lambda,-1,lambda).

For every s=sigma+it with 0<sigma<1, strict concavity of x^sigma gives
|numerator| >= b^sigma - ((1-lambda)a^sigma+lambda c^sigma) > 0.
Indeed modulus of the central monomial is b^sigma and triangle inequality bounds the other two. A uniform quantitative version is
|K(s)| >= [sigma(1-sigma)c^(sigma-2) lambda(1-lambda)(c-a)^2]/[2|s(s-1)|].
This is strong Jensen concavity: subtract the quadratic with second derivative -sigma(1-sigma)c^(sigma-2), apply ordinary Jensen, and use the weighted variance lambda(1-lambda)(c-a)^2. Hence on any compact real strip [delta,1-delta], each such geometric window has an explicit inverse-polynomial lower bound for all imaginary heights.

For the equal window a=1,c=3,lambda=1/2, twice K(s) is the numerator 1-2*2^s+3^s divided by s(s-1), exactly the kernel in E.1. Unequal windows need not have an arithmetic or symmetric center. If all a,b,c scale by u>0, K(s) scales by u^s, so nonvanishing persists at every radius. This supplies an exact flexible kernel family for comparing divisor and circle discrepancy transforms. Combining kernels with arbitrary complex phase weights is not covered; positivity of each physical tent does not make arbitrary superpositions zero-free.

## What the six classical bridges actually assert
E.1: The nested-disk positive lower-distance test on every compact off-critical rectangle is equivalent to no off-line zero once the enclosure/convergence hypotheses hold. On a compact set where the enclosed limit is everywhere nonzero, continuity plus monotone convergence (or a finite subcover of the positivity sets) supplies one uniform finite stage. The Mellin tent has no interior zero by the proof above. This removes a possible cancellation obstruction in the transform, not the missing global ray estimate. The finite prime-center table does not establish the eventual bound for all centers.

E.2: Rank equality, finite Tate–Shafarevich group and the exact leading-term formula for every curve are the required premises; one certified curve and native regulator positivity do not prove those universal premises.

E.3: The proposed target terminal lift is equivalent to the Hodge cycle-map surjectivity (a rational-linear right inverse can be chosen if surjectivity holds). The native carrier realization and an abstract linear surjection onto Hodge classes do not construct that terminal lift.

E.4: The stated Yang–Mills transfer conditions include existence of a continuum scaling limit with restored covariance, uniform temperedness and persistent positive physical gap. The lattice and native geometries do not by themselves provide such a limit.

E.5: The Galerkin conclusion is conditional on the uniform cutoff-independent full 3D enstrophy bound. This bound is sufficient, not established by the native throat decay or restricted perturbation estimates alone.

E.6: The exact-counting bridge assumes polynomial-time evaluation on arbitrary ledgers; the decision bridge assumes a polynomial-time constructible logarithmic active separator for every 3-SAT instance. Neither follows from finite-state/shell computations. The sharp rectangular interface rank from the preceding independent [Chapter 6 note](https://github.com/eliottcassidy2000/each-problem/commit/fdaa86c508e957b4c3060a767a999caa261b450d) supplies counterpressure against general width assumptions.

Thus none of the six classical problems has been shown solved by the present audit. The independent tent theorem is unconditional but is a kernel result, not RH, Hardy's discrepancy conjecture, or a simultaneous proof of the six problems.

Three archive lenses: [rooted gap transport](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1); [signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md); [moderate-band robustness](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e). Riemann's separate critical Gaussian-face argument also uses complex noncancellation to preserve an actual mode; the present triangle-inequality proof is explicitly restricted to a three-monomial Jensen window over the strip.
