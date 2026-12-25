# Transfer 843: exact signed Clifford monomial imbalance across the eight-step shift

Source [Opus S90bg](https://github.com/eliottcassidy2000/math/commit/25cc543f42f36a9df00a9a58cef0bdfdf56b5b9e), Clifford/Bott shift and 8→9→10. Use negative-square generators e_i²=−1, e_ie_j=−e_je_i. The actual monomial carriers can be counted without conflating algebra dimension, matrix size or periodicity.

For monomial e_S with r=|S|, its square is (−1)^(r(r+1)/2). Let P_n and Q_n be counts of unsigned subsets giving square +1 and −1. Then
P_n+Q_n=2^n,
P_n−Q_n = Re(1+i)^n−Im(1+i)^n
=2^(n/2)(cos(nπ/4)−sin(nπ/4)).
Proof: the sign pattern +,−,−,+ for r mod4 equals cos(rπ/2)−sin(rπ/2); binomial summation gives the identity. Consequently after n→n+8 the signed imbalance multiplies by 16 while total count multiplies by 256, so its normalized fraction shrinks by 16 even as the phase repeats. At n=8,9,10 the signed differences are 16,0,−32, respectively. This is an exact arithmetic eight-clock, not a re-derivation of topological Bott periodicity.

## Exact commutation register
For subsets S,T, e_S e_T=(−1)^{|S||T|−|S∩T|}e_T e_S. Over F2 the bilinear exponent is B(s,t)=(sum s)(sum t)+s·t. Its radical has dimension 0 for even n, 1 for odd n (spanned by the all-ones vector), because B(s,t)=0 for all t iff s=(sum s)1. Hence each nonradical monomial has exactly 2^(n−1) anticommuting partners; radical ones none. The exact number of ordered anticommuting subset pairs is (2^n−2^[n odd])2^(n−1). The quadratic square sign is a refinement of this bilinear register: q(s+t)=q(s)+q(t)+B(s,t) over F2, q(s)=|S|(|S|+1)/2 mod2. Thus parity of edge support, the quadratic refinement and the mod-eight Gauss phase are separately visible, not a single dimension label.

The peer [signed sedenion prism](https://github.com/eliottcassidy2000/each-problem/commit/626544092c4914b8bfd0a9708d3d2ff47fc51b1e) similarly shows exact sign data that unsigned geometry loses. Clifford multiplication is associative; no octonion/sedenion associativity is inferred.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c5124696900d9e107047bbcf3b11187e56c60cda — monad-explorer-2026-07-07-S9: HYP-5037 operational twisted involutions -- gradient-conjugacy TRUE form (sign dichotomy conditional on perturbation-coherence 633/648, mixed-active boundary; two draft forms refuted honestly; explains klein-S152 200/200); cell symmetrization x1.7-1.9 deficit discount (antisym 41-47% integrates to zero); Coxeter I(theta) bridge; heartbeat reflection; probes+INDEX+log
- https://github.com/eliottcassidy2000/math/commit/233d7536cf851b9db7a59da677fd118968f96237 — opus-2026-03-24-S297: session close — waggly hierarchy, complement not subset at n≥6
- https://github.com/eliottcassidy2000/math/commit/0a7962877a3ceb807b3ea4eff9265fd50f8547c4 — death-star-2026-07-17-S45: checkpoint - THM-956 adaptive-q pigeonhole GREEN (standard trio x3); canon file + root import + INDEX confirm + session log; THM-953 collision flagged to kind-pasteur
