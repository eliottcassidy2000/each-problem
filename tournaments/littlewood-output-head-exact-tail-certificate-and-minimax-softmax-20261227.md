# Staged tournament output head: exact tail certificates and minimax probability (archive pass 893)

Source [Opus March 17 S91m](https://github.com/eliottcassidy2000/math/commit/9bdeada8a49c33df711bb829205111fc698ce4bf). The archived proposal evaluates a hot token subset and exits when its own top-two logit gap is large. It neither bounds unseen logits nor certifies that truncating the distribution preserves mass. This note supplies sharp limits and a corrected exact sampling construction, without asserting a trained-model performance improvement.

## 1. Three distinct output guarantees

Let H be the evaluated subset, U the M>=1 omitted tokens, and z_i their logits at the requested temperature. Let Z_H=sum_H exp(z_i), Z_U=sum_U exp(z_i), p the full softmax. The renormalized hot distribution q_H has exact total-variation distance

TV(p,q_H)=Z_U/(Z_H+Z_U)=p(U).

This is immediate by summing absolute differences on H and U. KL(p||q_H) is infinite whenever Z_U>0. A large gap between the two best hot scores alone bounds neither the full top token nor Z_U: fix those two scores and arbitrarily raise one omitted score. Even if an independent certificate guarantees that every omitted score is below the hot winner, simultaneous omitted mass can dominate when M is large.

Given certified upper bounds u_i>=z_i for every omitted token, put B_U=sum_U exp(u_i). Then:
- exact greedy winner (unique if strict) is certified by max_H z_i > max_U u_i;
- a top-k *set* is certified whenever the evaluated kth logit strictly exceeds all omitted upper bounds;
- TV<=epsilon iff in the rectangular worst-case model B_U<=epsilon Z_H/(1-epsilon).

All conditions are sharp given only these bounds (all omitted scores may attain their upper bounds together). For a common omitted upper bound B and hot maximum L, using Z_H>=e^L gives the sufficient gap L-B>=log(M(1-epsilon)/epsilon); V=128000,k=256,epsilon=.01 requires gap about 16.35 if only the winning logit is used. The archived sigmoid/tanh threshold .99 on a *hot* gap is a different read. Even two-token softmax probability is sigmoid(gap), not (1+tanh(gap))/2=sigmoid(2gap).

These certificates can be made geometric. Write z_i=w_i.h+b_i, with bias handled by augmenting h with 1. If a group of omitted augmented rows is contained in a Euclidean ball of radius R about c then z_i<=c.h+R||h|| by Cauchy-Schwarz. The block certificate uses its size times exp(c.h+R||h||), with no need to inspect its individual logits at query time. The support bound is exact for a ball over the permitted row configurations.

For a biasless fixed row set, a stronger characterization of universal safe greedy pruning is conv{w_i:i in H}=conv{w_i:all i}. Sufficiency follows since every omitted vector is a convex combination of evaluated rows; necessity follows by separating an omitted point outside the hot hull, choosing the separating hidden vector as the query. This preserves the maximum value for every h, and preserves the set of strict unique winners (ties may require a separate label rule). But hull equality alone never bounds the omitted posterior mass: duplicate or near-duplicate rows can contribute arbitrarily many softmax weights without changing the hull. This is the same support-function versus multiplicity distinction as in the prior Newton and tournament spectral problems.

## 2. Sharp minimax TV if only omitted mass is bounded

Suppose the only known information is the conditional distribution q_H inside H and that the omitted mass lies in [0,alpha], with otherwise arbitrary allocation over M named omitted tokens. Among all returned distributions the smallest worst-case TV is exactly

alpha M/(M+1).

An optimum puts total beta=alpha M/(M+1) on U uniformly and the remaining mass on q_H. Thus naive full truncation has worst error alpha, and clever redistribution improves this only by alpha/(M+1); for a large vocabulary its benefit is negligible.

Proof. For any returned distribution of omitted mass beta, the admissible zero-tail target gives TV>=beta, and some omitted coordinate receives at most beta/M. An admissible target with all its tail mass alpha on that coordinate forces TV>=alpha-beta/M. Minimizing the larger bound yields beta=alpha M/(M+1). To attain: take the stated q, with hot proportions matched and each omitted coordinate beta/M. The target family is the convex hull of the zero-tail target and the M point-tail targets at mass alpha; TV convexity reduces the check to these extreme cases. The zero-tail distance is beta; a point-tail distance is alpha-beta/M for beta<=alpha. They coincide at the optimum. If alpha=1 and no tail information is available, the minimax radius is M/(M+1), near one. This argument is independent of logit representation and applies to any incomplete proposed probability vector.

## 3. A corrected exact early sampling algorithm

If B_U is a valid upper bound (from balls or any other method), draw R uniformly in [0,1], and put b=Z_H/(Z_H+B_U).
- If R<b, sample a hot token from q_H and return without evaluating omitted logits.
- Otherwise evaluate the omitted logits exactly, giving p_H=Z_H/(Z_H+Z_U). If R<p_H sample q_H; else sample from the normalized omitted weights.

The same R must be retained across fallback. Since p_H>=b, the eventual probability of using H is exactly p_H and its conditional distribution is q_H, giving the full softmax exactly (in the ideal exact arithmetic/randomness model). The early exit probability is b, certified rather than guessed. If b is small this algorithm has little benefit; preprocessing/query cost of the bounds and numeric rounding are separate requirements. This is an exact sampling result, not a way to output the entire probability vector while leaving its coordinates unread.

One may also use a general rejection sampler with envelope weights exp(u_i), actual hot weights, and actual omitted weight evaluated only on proposal. For each independent proposal the acceptance probability is Z/Z_envelope; conditional on acceptance the token law is exactly the target. This is useful when one can bound tail groups without materializing every omitted logit. It is not a deployment claim.

## 4. Exact finite query barrier for the archived random benchmark

For the synthetic experiment with iid Gaussian rows W, fixed nonzero h, and an initially fixed hot set H, the logits are iid continuous conditional on h. The event that the overall maximum lies in H has probability exactly k/V. Therefore for any early decision event E based on hot logits, if its rate is alpha, the unconditional greedy error probability is at least max(0,alpha-k/V), even if it always chooses the best hot token on E. Likewise any approximate prediction that truncates to H on E has expected TV >=max(0,alpha-k/V), since exchangeability gives E[p(H)]=k/V and E[1_E(1-p(H))]>=P(E)-E p(H). This is a bound on the cited fixed-cache random model, not trained or adaptively selected caches with correlated row data.

For V=128000,k=256, an 80% early exit would consequently cost at least .798 unconditional error on this synthetic model. The actual archived run reports *zero* early exits in each of the three 50-sample tests; 100% top-one agreement came from evaluating the full head. The advertised Zipf hit rate is not established by those runs.

Even granting an early-exit fraction alpha, the actual code computes k row dot products always and V extra on fallback. Relative row-multiply speedup is exactly V/[k+(1-alpha)V], not alpha(V/k)+(1-alpha). At V=128000,k=256,alpha=.8 it is 4.9505x, not 400x. Reusing the already evaluated k rows on fallback changes the denominator to k+(1-alpha)(V-k), yielding 4.96x. These are ratios of row evaluations only, before bound construction, cache updates, output shape, or the rest of inference. For exit on every row the ratio is V/k, but that is a different operating point. An 80%-early per-element model is also not the same as the archive's all-elements-confident batch rule.

## 5. Sharp softmax error from actual rounding; clipping is different

For perturbations delta_i of original logits, let r=max delta_i-min delta_i. The ideal rounded distribution q_i=p_i exp(delta_i)/E_p exp(delta). Then the exact universal inequalities are

TV(p,q)<=tanh(r/4),
KL(p||q)<=log((e^r-1)/r)-1+r/(e^r-1) <= r²/8,

with zero at r=0 understood by continuity. The first two bounds are sharp over arbitrary positive p and perturbations of range r (two groups attain them).

Proof: subtract min delta, put Y=e^delta in [1,b], b=e^r and u=E_p Y. TV=E|Y-u|/(2u). By convexity of |Y-u| its maximum at fixed mean uses only Y=1,b. The upper bound becomes (u-1)(b-u)/(u(b-1)), maximal at u=sqrt b; value (sqrt b-1)/(sqrt b+1). For KL, write log E e^delta-E delta. Convexity of e^delta gives <= log(1+a(e^r-1))-ar where a=E delta/r in [0,1]. This is maximal at a=1/r-1/(e^r-1), giving the displayed expression. The weaker last inequality is the standard bounded-range exponential moment bound, or follows by integrating the maximal variance r²/4 of the tilted bounded variable twice. Each optimizer is attained by a two-valued perturbation with the indicated probability.

Ideal nearest rounding on scale D has r<=1/D; at D=128 this certifies TV<=tanh(1/512)≈.00195312 and KL<=1/131072≈7.6294e-6. A unique original argmax with margin >1/D survives the rounding. The source, however, shifts by the minimum and clips to a finite positive exponent table of length 4D+1; two unrounded distinct large logits can both saturate at the same table endpoint. For example logits (0,5,6) become (0,4,4) in the idealized clipped calculation, and the original top order is lost despite negligible pure rounding error. The reported 8% top-one agreement in the largest polynomial benchmark and KL4.38e-4 are outside the ideal rounding guarantee's assumptions. Also the q-table is approximate float32, not an exact Horner evaluation.

There is a separate algebraicity correction: e^(1/D) is transcendental for nonzero finite D by Hermite-Lindemann. If integer logits k_i are not all equal, each probability x^(k_i)/sum_j x^(k_j) is a nonconstant rational function with rational coefficients. Its value at transcendental x=e^(1/D) is transcendental, since an algebraic value would give a nonzero polynomial equation for x over the algebraic numbers. The uniform case is the constant exception. This differs from the archived heat polynomial at an algebraic base.

## Replay and archive connections

Checked 40,200 deterministic minimax grid cases (M=1..10, alpha twentieths and candidate tail masses increments1/200), 1,608 two-point perturbation grid controls across eight ranges r, and 648 certified hot/fallback mass decompositions with integer Z_H, Z_U and B_U. These finite controls are illustration; all bounds proved symbolically above. No trained model or API was accessed, no external weights fetched, no timing claims validated. The source's PyTorch sketch is not a drop-in replacement for a linear layer returning logits: it returns a tuple, changes sampling distribution and uses a hot-only expanded zero tensor with in-place scatter, omits bias in the hot projection, and applies a global batch exit. Those are additional interface/testing issues, not settled by the mathematical certificate.

Three archive lenses:
- [Newton support sharp polydisk clock](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/shannon-crypto-notes-101-newton-support-sharp-polydisk-vanishing-clock.md) precisely separates convex hull from discrete support; the logit hull preserves maxima but not softmax multiplicities.
- [Convex semigroup and finite-place support holes](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-2200-convex-semigroup-and-finite-place-support-hole-trichotomy.md) warns that hull completeness is not the same as full support.
- [Rule30 decorated observer mass/root firewall](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/07-reflections/rule30-three-prize-decorated-clocks-and-observer-mass-root-20260824.md) distinguishes the observed certificate from the full carrier, as the hot-set minimax does.

The [recent exact heat inverse](https://github.com/eliottcassidy2000/each-problem/commit/f05d8fcbb13cb3d99396423a800f60d4d7a6ece2) and [the exact arithmetic caveat of the engineering audit](https://github.com/eliottcassidy2000/each-problem/commit/0a848e60ee597a50165f1bcc054b58666be9e0a7) preserve the base field and output model. A next target is a compact geometric envelope with a provable typical-case bound on B_U for an explicit nontrivial random row ensemble, distinguishing query savings from preprocessing. No claim of measured transformer speed or quality, or of solving an arithmetic open conjecture.