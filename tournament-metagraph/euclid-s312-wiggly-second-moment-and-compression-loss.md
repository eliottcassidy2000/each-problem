# Opus S312: exact path-fixed second moment and quantitative class-resampling information loss

Archive pass 83 (record3794), [S312 overnight](https://github.com/eliottcassidy2000/math/blob/5fe1e489eab92595b1fe6f06fba6d23554b1937f/agents/broadcast/MSG-2283-from-opus-2026-07-15-opus-2026-07-15-s312-overnight.md). Credit THM-855 F6 for the exact FULL uniform-arc second moment and THM-854 for witness parity. We already strengthened the refuted SC/2 law in S310. Here the new extension concerns the actual path-fixed wiggly chain and the exact quantitative effect of quotient resampling. No radius-seven LRC closure claimed; source's Hunter route remains conditional on its named bounds.

Let D_i be signed centered scores, E=ΣD_i², m=C(n−1,2) free path-nonconsecutive arcs, g=D_0−D_(n−1), and Q=Σ_(i=0)^(n−2)(D_i−D_(i+1))² the marked path roughness. A uniformly chosen FREE arc flips one cube coordinate.

## Exact second moment — one more marked register

  E[ΔE | T] = 8−4(E−g)/m,
  E[(ΔE)^2 | T] = 64 + [16(n−4)E+64g−16Q]/m.

First identity is prior S308 (or full margin identity minus the telescoping path g). For second identity, for winner w and loser l use ΔE=8−4(D_w−D_l). The full arc linear sum of margins is E, the full quadratic margin sum is nE. Subtract the path linear sum g and path quadratic sum Q; divide by m. This retains the exact path roughness rather than importing the all-arc F6 as if it were wiggly.

The extra register is genuinely necessary even at n4. In lex free-edge order (02,03,13), masks2 and5 give E=4,g=2 but Q=4 vs12 (direct literal scores). Thus identical E and first drift need not even have equal pointwise second moment. The class-level moment requires conditional means of both g and Q, not just E. The named roughness is also a degree≤2 Walsh observable, so its own mean evolution can be handled by a path Laplacian expansion; it is not a claim of exact closed class process.

## Named two-exponential autocovariance

For stationary uniform named tilings, D=p+Bε, p=e_0−e_(n−1), B free arc incidence, independent symmetric signs. Write centered f=E−(2m+2)=f_1+f_2, where f_1=2(g−2) is pure Walsh degree1, f_2 pure degree2. Their exact variances from coefficient counting are
  V_1=4(2n−2),
  V_2=4[2 C(n−2,2)+(n−2) C(n−3,2)].
For the literal walk P flipping one free bit without any relabeling, Walsh degrees have eigenvalues λ_j=1−2j/m; consequently at lag t,
  Cov_lit(E_0,E_t)=V_1 λ_1^t+V_2 λ_2^t.
This is exact at every n/t, not OU moment rhetoric. Most stationary energy variance lies in the degree-two sector (V_2~2n³, V_1~8n).

## Class resampling: first exact loss and scaling limit

Let Π be conditional expectation onto class-invariant functions under uniform tilings. Native weighted wiggly class walk is represented by the self-adjoint compression P_C=Π P Π on invariant functions; equivalently resample uniformly inside current presentation fiber, then flip one free bit. Do not assume the original projected process without that resampling is Markov. Since f is class invariant, lag 0 and lag 1 covariance agree exactly. At lag2,

  Cov_lit(2)−Cov_class(2) = ||(I−Π)P f||²
                        = (λ_1−λ_2)² ||(I−Π)f_1||²
                        = (16/m²) E_stationary Var(g|class).

This missing endpoint variance is a precise quantitative information loss, always nonnegative. Through n=3,4,5,6 direct isomorphism partition gives conditional variance averages respectively 0,1.4,3.6740870241,6.1470061038; hence strict loss already n4. It is not a claimed loss for the uniform-isotype class measure (which differs from the stationary fiber weight).

Despite the exact loss, the bulk class energy time scale is asymptotically unchanged. Uniformly for 0<=t<=T m at fixed T, write C_C(t)=Cov_class(E_0,E_t)/(V_1+V_2). Then
  C_C(t)=(1−4/m)^t+O_T(n^−2).
Proof: normalize f to unit norm, use the finite spectral probability measure of self-adjoint P_C, supported on [−1,1]. Its first moment about λ_2 is (λ_1−λ_2)V_1/(V_1+V_2), since <f,f_1>=V_1. Its second moment about λ_2 is <=(λ_1−λ_2)^2 V_1/(V_1+V_2), since Π is orthogonal contraction. For integer t>=2, Taylor's formula on [−1,1] bounds the error of averaging x^t around λ_2 by t times the first displacement plus t(t−1)/2 times its second moment. Since V_1/(V_1+V_2)=O(n^−2), the estimate follows; t=0,1 immediate. In particular t/m→τ gives e^(−4τ), while at finite t the exact class-vs-literal distinction remains. No general voltage rank monotonicity is inferred from this stationary covariance law.

## Validation / structure

For every one of 33,866 literal tilings n3..7, summing all actual squared energy increments agrees with the second-moment expression; the first E,g alias for Q occurs at n4. Independently canonicalized all 1,098 tilings through n6 to evaluate within-class endpoint variance. THM-855 full-arc F6, THM-790 path defect, S308 marked drift, and S310 witness multiplicity distinguish the exact observer. Peer S258 centered slice blindness and S20aq endpoint-star observer are analogous conditional variance losses; peer S251 safe triangle-capacity compiler concerns H not this score-energy walk. No unrestricted LRC, Chan–Pak, or Collatz proof.
