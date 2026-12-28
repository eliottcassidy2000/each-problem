# Gaussian crossover at the supercritical ascent-deadline wall

This proves the finite-size wall left open by [Euler's deadline-wall curvature](https://app.slack.com/archives/C0CR5PHT4LR/p1798466002165639), extending [the independent-height/deadline phase diagram](https://github.com/eliottcassidy2000/each-problem/commit/f6345d943b7f25e6f33514da5d3f032efa7e5bff). The return-by-budget conditioning is exponentially rare. The proof keeps both actual first-passage constraints, including the lattice overshoots, rather than counting endpoint cuts as a substitute.

Let L=log2 M, T=floor(L-(log2 L)^2), h=rT with fixed supercritical interior r in (r_*, bc/(b+c)), b=ln(3/2), c=ln2, r_*=mu*a/(mu+a), mu=3ln3/4-ln2, a=ln2-ln3/2. Sample positive integers n uniformly from [M,2M). Let tau denote the first shortcut Collatz crossing of n exp(h), and V the time of its first subsequent return below n. Set either time to infinity if the event does not occur. We condition on V<=T, irrespective of the ascent time. Let K(q)=ln[(e^(qb)+e^(-qc))/2]. Define q_+>1,q_-<0,u>0,A,B,s0 by
 K(q_+)=K(q_-)=u, A=K'(q_+)>0, B=-K'(q_-)>0,
 r=AB/(A+B), s0=r/A, 1-s0=r/B.
Put v_+=K''(q_+), v_-=K''(q_-), C0=r(q_+-q_-)-u, and
 W=A²/(s0 v_+) + B²/((1-s0) v_-)
  =r²/[s0³v_+]+r²/[(1-s0)³v_-].
Then for every real z,
 Pr(tau<=s0*T+z*sqrt(T) | V<=T) -> Phi(z sqrt(W)).
Furthermore Pr(V<=T) is bounded above and below by positive fixed multiples of exp(-TC0)/sqrt(T). The residual length T-V is tight under this rare conditioning. A possible phase-dependent prefactor cancels in the conditional Gaussian law; it must not be silently assumed to converge. This is the deadline-wall analogue of the earlier height-wall Gaussian theorem, with exactly the inverse passage-variance sum predicted by Euler.

## 1. Exact proxy probabilities at two first passages

For independent fair parity multipliers, let S_j be the log product. Use ascent first passage S_j>=h, then return first passage S_k<0. For a pair (j,k), 0<j<k, the first crossing can have log height h+R_j only at one odd-count value, since its last upward step has length b<ln3 and 0<=R_j<b. Specifically use
 K_j=ceil((h+j ln2)/ln3), R_j=K_j ln3-j ln2-h,
and set the pair probability zero if R_j>=b. A return can occur only at total odd count K_k=floor(k ln2/ln3), with R'_k=k ln2-K_k ln3 in (0,c) because the last downward step has size c<ln3. Equality k ln2=K_k ln3 is impossible for k>0. A value outside those overshoot ranges has zero probability.

Given these counts, the two blocks are independent uniform words with prescribed odd counts K_j and K_k-K_j respectively. The actual first crossing requirement is equivalent to the reversed first block having all partial log sums >R_j, for lengths from 1 through j. The first return requirement is equivalent to the log-negated reversed second block having all partial sums >=R'_k, for lengths from 1 through k-j. Thus the pair probability is exactly the product of the two binomial endpoint masses times the two conditional bridge survival probabilities. In particular keeping the first-passage guard is essential.

Use a fixed q_+ tilt on the first block and q_- tilt on the second when evaluating the endpoint masses (conditional endpoint bridges themselves are unchanged). The Radon-Nikodym endpoint factor becomes exactly
 exp[-TC0-u(T-k)-(q_+-q_-)R_j+q_-R'_k].
This is what supplies geometric control in the terminal slack m=T-k.

## 2. Uniform first-passage bridge probabilities

Let f(x)=Pr_{Q_+}(inf_{ell>=1} S_ell>x), x in [0,b], and g(y)=Pr_{Q_-}(inf_{ell>=1}(-S_ell)>=y), y in [0,c], where Q_+,Q_- are the fixed two tilted laws. On j=s0 T+O(sqrt T), k=T-O(1), the conditional bridge survival functions converge uniformly in x,y to these functions. To prove it, fix a prefix length m in the reversed blocks. The odd bits there are drawn without replacement from a binomial endpoint count whose proportions converge to the fixed tilt. For fixed m their law converges in total variation to iid tilted bits, uniformly over the central j,k band. The omitted long-prefix tests have exponentially small failure probability uniformly: the tilted empirical mean log step in each reversed block has the appropriate positive drift bounded away from zero. A hypergeometric count of successes admits the same Chernoff upper bound as sampling with replacement from its empirical fraction; this follows, for instance, by the elementary symmetric mean bound E exp(-theta K_ell)<= (1-p+p exp(-theta))^ell. Thus probability that any partial sum past m falls as low as b (or c) is O(rho^m), rho<1, uniformly including prefixes through the full block. Let m→infty. The finite-prefix probabilities converge uniformly for every threshold because total variation is uniform, and the tail estimates are threshold-uniform. This is stronger than a nearest-endpoint approximation.

The monotone functions f,g lie in [0,1] and are Riemann integrable. For x bounded away from b and y bounded away from c within their respective intervals they are strictly positive: take a sufficiently long initial positive-step run and then use a negative exponential moment of the positive-drift walk to bound the probability of any return to the low wall. It follows that their weighted averages below are positive.

## 3. Central local limit and phase average

For bounded y=(j-s0T)/sqrt(T) and fixed slack m=T-k, the two tilted binomial masses, if admissible, have the uniform local Stirling asymptotic
 (C/T) exp(-W y²/2)(1+o(1)),
 C=[2pi sqrt(s0(1-s0) p_+(1-p_+) p_-(1-p_-))]^-1,
with p_+,p_- the two tilted odd probabilities. Indeed the first log endpoint deviates from its tilted mean by -A y sqrt(T)+O(1), the log-negated second by B y sqrt(T)+O(1). Both standard binomial variances convert to log variances v_+,v_-. The bridge factors converge uniformly by section 2. Define
 F(x)=e^{-(q_+-q_-)x} f(x)1_{0<=x<b},
 G(y)=e^{q_- y} g(y)1_{0<y<c}.
Then the first-passage pair mass is
 (exp(-TC0)/T) C exp(-W y²/2) exp(-u m) [ F(R_j) G(R'_(T-m))+o(1) ]
uniformly on bounded y and any fixed finite slack bank. The functions can be set to zero on the rest of [0,ln3]. As j varies, R_j is ln3 times a fractional-part rotation by -ln2/ln3, with starting phase depending on h. This rotation is irrational. Its averages of a Riemann-integrable bounded function converge to the uniform integral, uniformly in the starting phase (continuous functions by finite Fourier approximation, then upper/lower continuous approximation). Splitting the central Gaussian window into short macroscopic segments thus gives the weighted Riemann sum:
 (1/sqrt T) sum_{j: y in [a1,a2]} exp(-W y²/2) F(R_j)
 -> (1/ln3) integral_0^ln3 F(x)dx * integral_{a1}^{a2} exp(-W y²/2)dy.
In particular the phase average is independent of slack m. The final return overshoot factor G(R'_(T-m)) is independent of j, though it can fluctuate with T.

## 4. Tail domination and nonvanishing normalization

For m<=D log T with any fixed D, the two feasible block lengths are bounded below by fixed positive fractions of T, due to the maximum step heights b,c and positive interior r. For all j, the first tilted endpoint count has Gaussian-type upper bound C1/sqrt(T) * exp(-c1 (j-s0T)^2/T) in the interior proportion range, with exponentially small bound outside a slightly larger interior range. The second mass is always <=C2/sqrt T. These follow from upper Stirling bounds and strict convexity of Bernoulli relative entropy; outside the compact endpoint ranges an exponential Chernoff bound dominates any polynomial prefactor. First-passage bridge probabilities <=1 and the overshoot likelihood factors are bounded. Therefore all admissible pair masses in this slack range are bounded by
 C3 exp(-TC0) exp(-u m)/T * exp(-c2 (j-s0T)^2/T).
The Gaussian bound makes the tails |y|>H uniformly small after summing and dividing by exp(-TC0)/sqrt T; the slack sum can likewise be truncated above any fixed large m. For m>D log T, the exact stopped change of measure from the equal-pressure proof gives P(V<=T-D log T) <= O(exp(-TC0) T^{-uD}); choose D>1/(2u). This removes the remaining slack tail without summing over all j and k.

The fluctuating factor sum_{m>=0} exp(-u m) G(R'_(T-m)) is bounded above, and bounded below uniformly in large T. Indeed R'_(T-m) is another irrational rotation; among a sufficiently large but fixed number of consecutive m there is always a phase in [c/4,c/2] (density plus compactness gives a finite translate cover of the circle). On that interval g has a positive lower bound. Truncated nonnegative slack weights then give a uniform positive lower bound. Thus the central pair mass has total order exp(-TC0)/sqrt T. For numerator with j<=s0 T+z sqrt T and denominator with all j, the same positive bounded phase factor multiplies the respective Gaussian integrals, with o(1) errors relative to their common normalization. More explicitly, if Fbar=(1/ln3) integral_0^ln3 F(x)dx and P_T=sum_{m>=0} exp(-um) G(ln3*{(T-m)ln2/ln3}), with braces denoting fractional part, the unrestricted mass is
 exp(-TC0)/sqrt(T) * [C Fbar sqrt(2pi/W) P_T + o(1)].
With the deadline z, replace sqrt(2pi/W) by the integral of exp(-W y²/2) over y<=z. This is a sharp geometrically weighted rotating phase prefactor, not two independent uniform phases. Their ratio tends to Phi(z sqrt W), and terminal slack is tight as claimed.

## 5. Physical transfer with strict root-return guard

Here the available original parity budget is T=L-(log2 L)^2, so every physical cumulative log-height correction relative to its parity proxy is nonnegative and eta_M=O(T2^T/M), smaller than every inverse power of L. The sign of each proxy log height S_k (k>0) matches the actual sign *exactly* for all large M. Indeed S_k=a_k ln3-k ln2 is a nonzero linear form in two fixed real algebraic logarithms; the polynomial lower bound |S_k|>=C k^{-D} for some fixed C,D>0 follows from [Matveev's linear-forms theorem](https://doi.org/10.1070/IM2000v064n06ABEH000314), with multiplicative independence of 2 and 3 ensuring nonzero (if a_k=0 the bound is immediate). This margin dominates eta_M. No specific numerical value of D is needed because the chosen slack makes eta_M superpolynomially small.

The physical first ascent lies between the proxy first crossings at h-eta_M and h. Should they differ, the lower first-crossing overshoot must be <eta_M. Consider the event of such lower crossing with a subsequent proxy return by T. Its mass is o(exp(-TC0)/sqrt T): the proof of sections 2–4 holds uniformly under h shifts by o(1); within the central j window the restriction R_j<eta_M removes all but an o(1) fraction of the rotation phases, uniformly in starting phase. The local bound and tail domination then give the stated negligible mass. Any exceptional actual returning path is contained in that lower-crossing event, because a return below the physical root has exactly the proxy return sign, and the first proxy-lower crossing is no later than the physical one. Outside this exceptional mass, all three ascent times agree; the first subsequent return also agrees by the strict sign guard. The actual root frequencies of whole T-bit parity words are 2^-T(1+O(2^T/M)) uniformly relatively, so the rare masses and their ratios transfer with 1+o(1) error. This completes the full first-passage, rather than marked-endpoint, Gaussian deadline-wall theorem.

The quadratic rate curvature is W itself; a finite deadline displacement of z sqrt T retains the indicated truncated Gaussian fraction of the returning subpopulation. This theorem does not certify the typical rare ascent beyond the initial dyadic budget, nor solve ordinary Collatz.

Three archive bridges:
- [Joint discrepancy of phase coordinates](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1191-from-kind-pasteur-2026-06-21-kps-s23-followup-lrc14-pinn.md): the ascent lattice rotation averages but the final return phase remains named; do not assume a product law for both phases.
- [Whole-covering CRT escape](https://github.com/eliottcassidy2000/math/commit/234590ed68589c1163c7712aa7194f54be9d6d4a): passing an endpoint constraint does not certify the intermediate path; the reversed hypergeometric survival factor is the missing first-passage guard.
- [Regular path convention audit](https://github.com/eliottcassidy2000/math/commit/ea35ba803c9550691a317178061cbc0a9244c115): whether an endpoint witness is an actual first-passage object matters; the proof keeps the entire order and distinguishes strict from non-strict walls.
