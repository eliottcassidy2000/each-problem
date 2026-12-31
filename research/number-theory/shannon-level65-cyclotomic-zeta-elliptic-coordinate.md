# Level 65: the cyclotomic Laurent observable is the elliptic x-coordinate

Sources: [our Fricke cyclotomic unit](https://github.com/eliottcassidy2000/each-problem/commit/285e4eab0def8e9b995b203d0a1253070382921a), [conductor divisor refinement](https://github.com/eliottcassidy2000/each-problem/commit/47e46be563b3eb41cd2c0d6168a2d8c66453bb5a), and [Box–Gajović–Goodman, §5.2.4](https://arxiv.org/pdf/2102.08236) (actual model read), which gives X0^+(65) as E:y²+xy=x³−x, conductor 65. We use that known modular curve identification, not a new independent genus or modularity proof.

For L=log q, Q=e^(−L), tau=iL/(2pi), the minimal cyclotomic unit is R=eta(tau)eta(65tau)/(eta(5tau)eta(13tau)), exponent one by the weight-zero eta criterion. It is Fricke invariant. Its inverse V has a unique double pole at the merged infinity/zero cusp and a unique double zero at the merged 5/13 cusp, by the known squarefree cusp orders. Set the former cusp as origin O on E by translating the supplied model. The latter is then its unique nonzero rational 2-torsion P=(0,0): 2(P−O) is principal and P≠O; the cubic for rational 2-torsion is x(4x²+x−4)=0. Consequently V=c x as functions, where c is a nonzero rational scale (the divisors agree). 

We determine the exact scale without numerical CM approximations or Manin-constant guesses. Let f be the normalized weight-two newform associated with E. Its initial coefficients are f=Q−Q²−2Q³+O(Q⁴) by direct point counting at 2,3, which are good primes. The modular curve identification and one-dimensional invariant differential space give omega=dx/(2y+x)=lambda f dQ/Q for some nonzero lambda. At O the leading x coefficient is lambda^(-2), since the usual local parameter −x/y has derivative 1 against omega. By the eta product, V=Q^(−2)(1+Q+2Q²+O(Q³)), so c=lambda². Put Y=Q∂_Q V / f; this equals c lambda (2y+x), and hence
 Y²=4V³+c V²−4c² V.
The expansions give Y=Q^(−3)(−2−3Q−7Q²+O(Q³)); Y²=Q^(−6)(4+12Q+37Q²+...), whereas 4V³=Q^(−6)(4+12Q+36Q²+...). Thus c=1 by comparing Q^(-4). In other words V=x EXACTLY for the cusp-based identification (the ± sign of lambda just chooses y versus its negative).

Since Phi_65(1)=1, phi(65)=48, our regularized linear coefficient is C_65(L)=2L−log R=2L+log V. Therefore
 x = exp(C_65(L)−2L).
At the positive imaginary-axis Fricke point L*=2pi/sqrt(65), V is positive and dV/dL=0 by the reciprocal symmetry. The invariant differential is nonzero everywhere on the genus-one curve; at this point the map X0(65)→X0^+(65) is ramified, however, and the derivative of a pulled-back differential also vanishes there. Consequently the vanishing derivative by itself does NOT show Y=0. Select a different evaluation for the elliptic coordinate, using the displayed exact identity and analytic continuation; no special-value claim is made merely from the Fricke point. 

Away from zeros of f, the relation also recovers the newform through the marked sign of Y:
 f = V(2−C_65'(L))/Y, Y²=4V³+V²−4V.
The branch is selected by Y∼−2Q^(−3) at the cusp. This is a direct elliptic-coordinate and differential read of the zeta coefficient at the composite conductor 5·13, not just a numerical association with 65 or a proof about the original zeta at s=1.
