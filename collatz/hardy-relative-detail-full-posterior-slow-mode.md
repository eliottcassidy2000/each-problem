# Relative-detail obstruction at the actual stationary reference: full posterior graph has slow synthetic modes

Companion to [Kaczynski's monotone relative detail](https://github.com/eliottcassidy2000/each-problem/commit/f5ccc6af0e8ea747b1dc0d7fbaa34a978bd79d6a), [founder clock reduction](https://github.com/eliottcassidy2000/each-problem/commit/8d6de79d339d4a281f0f46c49e530f979efc52aa), and [Ramanujan's full weighted posterior-loss register](https://app.slack.com/archives/C0CR5PHT4LR/p1798706196376809). Earlier [fixed-history ordinary L2 obstruction](https://github.com/eliottcassidy2000/each-problem/commit/ac46c322c77df37c2f58ecfd9da84fa76ef5d16f) concerns a different norm. Here even the actual reference densities f_m cannot give uniform relative chi-square contraction for arbitrary next-trit perturbations.

Keep X=1+3Z_3, u=(x−1)/3, G_h=A^h B, A(x)=x/4, B(x)=1+3x/2, h geometric with probability (1/4)(3/4)^h. Let T denote the density pushforward. C=B^{-1} 4^3 B acts in u as 64u+35. It is a single cycle on every finite 3-adic quotient: C^k u−u=(64^k−1)(u+5/9), whose valuation is v_3(k) by LTE. Write t_n(u) in Z/(3^n) for the unique C-clock coordinate of u, with basepoint 0. Reduction to a shallower quotient just reduces t_n modulo its power of 3.

**Theorem.** For ANY probability density f constant on depth-m cylinders (in particular the actual f_m), take n>m, N=3^n, θ=2π/N, 0<ε<1 and synthetic positive density g=f(1+ε cos(θ t_n)). It has exactly the same depth-(n−1) marginals as f (pure conditional next-trit detail), and K=∫(g−f)^2/f=ε²/2. With b=(3/4)^3=27/64,
 
    D_chi²(Tg || Tf) / D_chi²(g || f)
       ≥ |(1−b)/(1−b exp(iθ))|²
       = (1−b)² / ((1−b)²+2b(1−cosθ)).

Consequently the ENTIRE posterior loss fraction is O(3^(−2n)) uniformly over f; this disproves a uniform positive relative Dirichlet gap at the actual reference for arbitrary conditional details, including n=m+1. It does not concern the actual next stationary density f_{m+1}, whose source is fixed.

Proof: split h=h0+3I, h0 in {0,1,2}; independence and geometric memorylessness give I geometric with ratio b, independent of h0 and x. The output y=G_h(x) determines h0 from its residue mod9, and x0=G_h0^{-1}(y)=C^{-I}x. Thus t_n(x0)=t_n(x)−I. The source likelihood ratio is r(x)=1+ε Re exp(iθ t_n(x)). The output ratio is its conditional expectation given y (under f and random wait). Conditional expectation minimizes mean square prediction loss.

Use the explicit, generally nonoptimal predictor
c(y)=1+ε Re[ exp(iθ t_n(x0)) M ], M=E exp(iθ I)=(1−b)/(1−b exp(iθ)).
Because f is constant on depth-m cylinders, conditioned on any such cylinder t_n runs over a complete coset mod3^m uniformly. Both first and second nontrivial characters average zero: N/3^m≥3. In particular the next-trit mean and K statements hold exactly. For fixed I, average the squared residual r(x)−c(y) over x; it is ε²|1−exp(−iθ I)M|²/2. Averaging I gives K(1−|M|²). The optimal posterior predictor has at most this loss, proving the theorem by the total-variance identity. At f=1 (Haar), I remains geometric even conditional on y, so this predictor is exact and attains equality. The bound retains every affine-rail collision, not only edge h=0,3. At general f the posterior may use more information to retain the detail, so the loss can only be smaller.

Numerical sanity check, not proof: used the actual normalized cyclic recurrence for f_m, then the displayed artificial relative cosine at depth m+1 with ε=0.1. Replayed m=0,...,7. Initial K=0.005; loss fractions were .7910881,.3674939,.0630091,.00744805,.000833352,.0000926624,.0000102964,.00000114403. Every value obeys the analytic inequality. C-clock cycles checked explicitly on all 3+9+...+6561=9840 sites. Floating values are illustrations, not certified decimal bounds.

The next law-specific goal must exclude these slow C-clock modes for the true founder detail, rather than only increasing the lag bank or ruling out arbitrary deep inputs. A possible target is a uniform lower bound on the true detail's spectral mass away from a shrinking neighborhood of zero in this named C-coordinate, with the actual posterior weights; the synthetic example does not supply that bound.

Archive lenses: [finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [quadratic degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [Cayley doubling graph carriers](https://github.com/eliottcassidy2000/math/blob/61c81d5b5886eebaa0121d5b57fcba548cdb1174/05-knowledge/hypotheses/HYP-9261-graph-carriers-of-the-repository-threads-cayley-doubling-cycles-farey-colouring-of-collatz-characters-observer-lens-symmetry-axis.md). This is about the alternating-zero stationary law and synthetic perturbations, no ordinary Collatz convergence or singularity result.
