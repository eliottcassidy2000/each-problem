# Independent implicit-renewal audit and the conditioned Haar inverse-gain spine

Audited [Cauchy's proposed union-tail limit](https://github.com/eliottcassidy2000/each-problem/commit/94957a7c3d9ce96db36f900f7b1d8d135acefd01) against the independently established [sharp-order Haar gain theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/14c8967fdd6f6a3b67585fffc9b07fe8d6437baf) and [strict upper ceiling](https://github.com/eliottcassidy2000/proven-conjectures/commit/44a37a9d5464a63cc8e1e787a01dcd2b02fc131c). The tail is defined on Haar Z_3 roots, allowing the empty inverse word of gain 1. This is not ordinary Collatz convergence.

## Independent analytical audit: PASS

The branch recursion is literal: E(v)=2v on all roots, O(v)=(2v−1)/3 only when v=2 mod3. The two gains are A=G(E(v))/2 and B=1_(v=2 mod3)(3/2)G(O(v)), with the same v in both. Conditional Haar is exactly Haar at each branch, but A and B are not independent. Thus F(t)=F(2t)+(1/3)F(2t/3)−I(t)+1_(t<1)Pr(max(A,B)≤t), with I(t)=Pr(A>t,B>t). The weights after setting f(x)=e^(2x)F(e^x) are 1/4 on E and 3/4 on O, and the positive tilted drift μ=(3/4)ln3−ln2>0. Endpoint t=1 has strict-tail convention and causes no integral error.

The key step, automatic integrability of the branch-overlap defect, is sound:
- f is bounded by the sharp upper tail and f(x)=e^(2x) for x<0. Its exponentially smoothed version is bounded and vanishes at minus infinity.
- For any nonnegative integrable H, exponential smoothing yields a continuous directly Riemann integrable function: on each unit interval it is bounded by e times its right endpoint, and the sum of right endpoints is at most (1−e^−1)^−1 times the integral of H. This gives finite upper sums and convergence of upper/lower sums by compact continuity and tail domination.
- The two-sided random-walk potential decomposes as U_L*ν by successive strict ascending ladder cycles. The pre-ladder occupation ν has finite mass since positive drift and bounded increments give P(τ>n)≤P(S_n≤0) exponentially small. Ladder heights are positive, bounded, nonlattice (O and EOO give incommensurable positive atoms), and Wald's identity gives E L=μ Eτ. Thus the ordinary positive-increment key renewal theorem applies to the smoothed H*ν and yields limit ∫H/μ. Uniform local renewal mass bounds give finite potential at each x.
- Iteration gives the positive smoothed potential minus the negative partial potential plus a term tending to zero by bounded convergence, because S_n→∞. Nonnegativity of the left side bounds the monotone negative sum by the finite positive potential. Apply the renewal theorem to each finite truncation of the negative defect and pass monotonically to its full integral. This proves integrability instead of assuming it, and is not subtraction of infinities.
- Unsmoothing is valid for possibly discontinuous F by comparing integrals over [t,at] and [t/a,t], then sending a↓1. The sharp lower bound makes the limiting constant C_G>0.

Therefore
`lim_(t→∞) t² F(t)=C_G=[E(1−max(A,B)²)_+−E min(A,B)²]/(2μ)`
with 0<C_G<0.61058 from the prior certified ceiling. The expression does not require independent-copy branches. No substantive gap was found.

## New consequence: a unique marked successful spine at any fixed depth

For every fixed d≥1, conditional on G(v)>t, with probability tending to one there is exactly one legal successful prefix w of length d, meaning a legal E/O inverse word whose endpoint has enough remaining gain to exceed t after multiplying by its prefix gain. The limiting law of that unique word is exactly the iid tilted Bernoulli law: probability 1/4 for E, 3/4 for O independently at each of its d positions.

Proof: the tail recursion plus the proved limit gives
`t² I(t) = t²[F(2t)+(1/3)F(2t/3)−F(t)] → C_G(1/4+3/4−1)=0.`
For a fixed word w of d steps containing o O's, let g_w=3^o/2^d. Its legality cylinder has mass 3^(−o) and the endpoint conditional on that cylinder is Haar (each E is an invertible Haar map; each O splits off one residue class and maps it bijectively to Haar at its endpoint). The event E_w of success has mass 3^(−o)F(t/g_w). As t→∞,
`Pr(E_w | G>t) → 3^(−o) g_w² = (3/4)^o(1/4)^(d−o).`
This has total one over all 2^d words. Any two distinct successful prefixes share a maximal initial prefix p before diverging. Their joint event is contained in the event that p is legal and both physical branches at its endpoint succeed above t/g_p. Its mass is at most 3^(−o(p)) I(t/g_p)=o(t^−2) for fixed p. There are finitely many p at any fixed depth. Moreover for t>(3/2)^d no shorter word can itself reach the threshold, so at least one successful length-d prefix exists. Therefore conditional multiple-prefix probability tends to zero, and the limiting unique-prefix distribution is the tilted product law.

This is a marked path result, not merely a scalar tail statement. It does not imply a unique successful word over unbounded depth or independent branches before conditioning.

## A growing depth chosen without an assumed rate

Let C=C_G,
`η(L)=sup_(u≥L)|u²F(u)/C−1|, ω(L)=sup_(u≥L)u²I(u)/C.`
Both tend to zero. At depth d, with L=t/(3/2)^d and η(t)<1, each prefix-success probability normalized by F(t) differs from its tilted word weight by relative at most (η(L)+η(t))/(1−η(t)). Sum over all words, whose weights add to 1.

To control multiple successes, union over possible first shared/divergence prefixes p at each length j<d. The corresponding probability divided by F(t) is at most the tilted weight of p times ω(L)/(1−η(t)). Summing all 2^j prefixes at that depth costs exactly one, not 2^j. This gives conditional probability of any multiple successful prefix ≤d ω(L)/(1−η(t)). Moreover the expected excess number of successful length-d prefixes is bounded by the same sum (the number of leaves minus one equals the number of branching nodes of a finite rooted binary tree with at least one leaf). Thus assigning an arbitrary chosen successful prefix when there is more than one has total variation from the tilted law bounded by a constant times η(L)+dω(L), provided t>(3/2)^d and η(t)≤1/2.

In particular there is a deterministic depth d(t)→∞, with d(t)≤ln t/(2 ln(3/2)), such that d(t) ω(√t)→0 (e.g. min(floor of the latter bound, floor ω(√t)^(-1/2)), with the zero case interpreted as no restriction). Along that depth the true marked successful prefix is asymptotically unique and approaches the tilted product law in total variation. This does not provide an effective rate without a tail-convergence rate, nor cover depth proportional to log t automatically.

Three older lenses: [first-return isolation](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f), [marked ternary addresses](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/curried_ternary_addresses_euler_zeckendorf_collatz_20261209.md), and [first-crossing ladder collisions](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/collatz-first-crossing-fibers-ladder-collision.md). The distinction is between local uniqueness far above threshold and the nonzero overlap loss accumulated near the crossing boundary; a finite prefix spine does not remove the full limiting multiplicity correction. No forward convergence claim.

## Concurrent audit and joint growing-depth read

[Cauchy's subsequent short boundary identity](https://github.com/eliottcassidy2000/each-problem/commit/9033b8a91b328b8e1d5befea2de57798c74a181b) gives an even more direct proof of overlap integrability. [Parmenides's independent prefix-law audit](https://github.com/eliottcassidy2000/each-problem/commit/ab77a9cedd50ac36f367edb7af6b8611dc8d8508) concurrently proves the fixed-depth Bernoulli spine and independence of the Pareto overshoot; no separate novelty claim for that fixed-depth conclusion. The additional growing-depth estimate above extends the joint statement: for every x≥1 and any set of prefixes A at depth d, the conditional probability that the chosen successful prefix belongs to A AND G/t>x differs from x^(−2) times its tilted product probability by O(η(L)+dω(L)), uniformly in x,A. Indeed for threshold xt each prefix mass is 3^(−o)F(xt/g_w), normalized by F(t); divide by its tilted weight and x^(−2), then use the same η(L) bound. A discrepancy between the chosen prefix at t and one successful at xt requires multiple prefixes at t, already accounted for. For d(t) chosen above this yields uniform rectangle convergence to the iid-letter law times the Pareto survival function, even as the prefix register grows. It does NOT assert total variation convergence of the overshoot distribution itself, which can be atomic.
