# Erdős 142 — weighted spectral return by a positive convolution certificate

Follow-up to [symmetric negative bank](https://github.com/eliottcassidy2000/each-problem/commit/5946e9f788eadd63455c935847976d50928cc8ef) and [interval-local Chang rank](https://github.com/eliottcassidy2000/each-problem/commit/b1cce4b330546123c94872081af0b4fe2b7fc57a). The goal is to avoid paying equally for every generator or frequency and to preserve the physical deadline H. This is a sufficient on-time-return criterion; it does not assert that the required mass occurs on all actual extremizers.

In the symmetric shift setup, write P for the odd cyclic embedding, delta=|C|/P, beta=|B|/P, and nu_k=max(0,-Re a_k). Then T(t)+T(-t)<=2P² sum_k nu_k(1-cos(2pi kt/P)). Use any rational upper weights w_k>=nu_k, combining antipodal frequencies if desired (upper bound on the combined weight). Let W=sum w_k>0, E(t)=sum w_k(1-cos(2pi kt/P)). A return E(t)<=b=eta delta beta²/4 suffices: total shifted blocker count <=eta beta²P |C|/2, at least |C| fresh occurrences across the two translations by AP-freeness, and at most |C|/2 can have blocker count greater than eta beta²P. Therefore one side contains at least |C|/4 fresh candidates with that cover bound. Shared cover remains separate. If W=0 every shift passes.

## Weighted finite-time return

For 0<b<2W define eps=(1-b/(2W))^m. Let S_m be the sum mod P of m independent steps: step zero with probability 1/2 and step +k or -k each with probability w_k/(4W). Its distribution p_m is the m-fold convolution of a nonnegative probability table. Its characteristic function at t is

 K_m(t)=(1-E(t)/(2W))^m, in [0,1].

Thus no signed cancellations in computing p_m. Define window J_H={j:2(H+1)|j|_P<=P} and
 kappa_m=p_m(0)+(2/5)sum_{j in J_H,j!=0}p_m(j).
If (H+1) kappa_m > 1+H eps, there is an integer 1<=t<=H with E(t)<=b.

Proof: the exact identity
 sum_{t=-H}^H (1-|t|/(H+1)) K_m(t)
 = sum_j p_m(j) |sum_{a=0}^H exp(2pi i a j/P)|²/(H+1)
follows by finite Fourier expansion. All terms on the right nonnegative. The j=0 term is H+1 times p_m(0); on J_H the sine formula and sin(pi x)>=2x for 0<=x<=1/2 give >=4(H+1)/pi²>(2/5)(H+1). This is the lower bound. If no positive t<=H has E(t)<=b, the sum on the left is <=1+H eps, because E is even and the total weight over all nonzero t is H. Contradiction.

One also gets a lower bound on the number of cheap positive shifts: it is at least ceil(max(0,((H+1)kappa_m-1-H eps)/(2(1-eps)))). Indeed each cheap shift and its negative contribute at most 2(1-eps) above the bad-shift baseline.

All terms in this sufficient test are rational given rational upper weights and b. It is permissible to keep ONLY the return paths included in a finite nonnegative subdistribution: this gives a rigorous lower bound on kappa. Dynamic programming, polynomial multiplication, a weighted relation bank, and local Chang's short signed sums are different ways to accumulate this mass. No separate simultaneous phase tolerance per generator is required. The small-residual window retains the actual buffer H; unlike the zero-only test it credits almost-relations that fit the physical resolution.

## Weighted generator boxes are a second independent certificate

Suppose each retained k has k=sum_j epsilon_kj gamma_j + e_k mod P, epsilon in {-1,0,1}, with |e_k|_P<=R. Define l_k=sum_j |epsilon_kj|, alpha_j=sum_k w_k l_k |epsilon_kj|. If generator phase distances <=r_j then by triangle and Cauchy,
 sqrt(E_retained(t)) <= sqrt(2) pi [sqrt(sum_j alpha_j r_j²)+sqrt(W_retained) RH/P],
where 1-cos(2pi x)<=2pi²x². The discarded weight contributes at most 2 W_discarded to E. Pigeonhole on the generator coordinates guarantees a nonzero t<=H with distance<=1/m_j in coordinate j whenever prod m_j<=H. Thus use r_j=1/m_j, m_j>=2, and the boxed quadratic budget rather than a uniform coordinate accuracy. Continuous allocation under sum alpha_j r_j²<=S and r_j<=1/2 is r_j=min(1/2,sqrt(z/alpha_j)), with z chosen by monotonicity so the budget is used; alpha_j=0 can be omitted. This maximizes the product of radii by concavity of sum log r_j² and the Lagrange multiplier condition. Round 1/r_j upward for integer boxes. Low weighted generators need much less precision; removing a low mass feature is allowed only with its explicit 2W charge. The more general unboxed convolution test can exploit cancellation between representations without this diagonal relaxation.

## Exact strict example of the convolution test

Synthetic spectral bank P=47,H=20, frequencies 1,15,22 and integer weights 3,7,1; W=11, b=W/2, m=13. The integer walk numerator uses transition weights 22 at 0, 3,7,1 at each signed jump, denominator 44 per step. After 13 steps p_0 numerator=100478701183773352332 and p_1=p_{-1} numerator=84475010116497637182 over 2316779994178213904384. Hence kappa numerator=840293546384857310388 over five times that denominator. Exact rational cross multiplication gives
 21*kappa > 1+20*(3/4)^13
(the integer cross-product margin is 37462121010848702917920161792). Thus an on-time weighted return exists by the rational certificate, with no uniform box requirement. Direct numerical check gives minimum E(t)≈2.3112<5.5; the ordinary 3-coordinate uniform Dirichlet bound at chordal tolerance sqrt(b/W)*sqrt(2) is far larger than H. This is a synthetic mode example, not a certified near-extremizer spectrum.

In 59,850 numerical threshold checks (five P, four H, thirty positive-weight three-mode banks, m<=35 and three thresholds) the Fejer lower bound held and all ten successful certificates gave a genuine return. The displayed strict example was additionally checked using BigInt convolution/cross multiplication. For actual A use rigorous outward intervals for the algebraic Fourier weights before the rational recurrence.

Three archive lenses: [detuned quarter-turn Fejer cutoff](https://github.com/eliottcassidy2000/math/commit/453f7936794482c971ff6b5ea426d70e3c19cffa), [weighted lag budget](https://github.com/eliottcassidy2000/math/commit/3379d0002d863330b54187d3dcd61578ad0dc3b2), [weighted three-state Rule 30 return at lag 48](https://github.com/eliottcassidy2000/math/commit/07f3026f0dccb07d5131cfcada118b6ab47e3732). Peer [fixed query CRT bank](https://github.com/eliottcassidy2000/each-problem/commit/e4989bd080089993729218049fb52bf94dd0b348) keeps the actual relation behind low-dimensional read; here a near-zero residue probability is the necessary quantitative receiver.

The unresolved actual-extremizer test is whether the negative-mass walk accumulates adequate near-zero probability at a small m on the physical good-shell buffer. We do not have that bound; neither signed mean nor fixed-length asymptotic follows.
