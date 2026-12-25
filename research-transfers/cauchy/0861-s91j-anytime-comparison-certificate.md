# Transfer 861 — S91j: exact anytime comparison certificates
Source: [S91j](https://github.com/eliottcassidy2000/math/commit/e6f4d4f61b66aa037ad8709a1335dca1877c58e2), `04-computation/practical_lattice_s91j.py`. The archived throughput figure is not a calibration check. The score update is constant time, but its reported confidence is not a confidence level.

## Failure and exact lower bound
For a single A-over-B observation of default weight, the archive sets the two scores to ±atanh(.999). Its reported confidence is tanh(2 atanh(.999)) = 2*.999/(1+.999²) = 1998000/1998001. Under a fair comparison, either named winner is observed with probability 1/2, and the reported unsigned confidence always exceeds 95%. A draw also increments the named pair-win counter for whichever argument sorts first, although it contributes zero to the score.

More generally any deterministic level-alpha one-sided decision that rejects on the all-win prefix of length t must have 2^(-t) <= alpha under fair independent comparisons. This is sharp for that prefix: stop and reject exactly when the first t are all wins. At alpha=.05 the earliest possible such prefix has length five. The score difference alone cannot provide a general confidence level without retaining exposure and a sampling model.

## Replacement: one named edge has an exact anytime certificate
Assume each observed decisive outcome on a chosen pair, given the past and the choice of pair, has conditional A-win probability <= 1/2 under the null. Choices of which pair to observe may be adaptive, but known before the outcome. Ignore draws only when the conditional decisive probability satisfies this assumption; one cannot silently use an outcome-dependent selection rule.

Write w,l for decisive wins/losses for A. Set
[
 E(w,l)=\int_0^1(1+x)^w(1-x)^l\,dx.
]
For any fixed x in [0,1] the multiplicative factor on the next named comparison has conditional mean 1+x(2p-1)<=1. Unobserved pairs multiply by 1. Integration preserves the conditional inequality, so E starts at 1 and is a nonnegative supermartingale. For any finite horizon, stop at the first E>=1/alpha or the horizon; iterated conditional expectation bounds its expected value by 1, hence crossing probability <=alpha. Monotone convergence gives the same bound over the infinite stream. This is not a claim about the probability of a particular ranking being true.

The exact rational recurrence is E(w+1,l)+E(w,l+1)=2E(w,l); monotonicity E(w+1,l)>=E(w,l+1). Binomial expansion gives the literal rational sum
[
 E(w,l)=\sum_{i=0}^w\sum_{j=0}^l(-1)^j\binom wi\binom lj/(i+j+1).
]
On all wins E(t,0)=(2^(t+1)-1)/(t+1); at 95% the mixture first crosses after seven wins (127/7<20<255/8). The five-win sharp prefix test and seven-win mixture have different scope: the former sacrifices all recovery after a loss, the latter does not. For example, as w grows with l fixed, integrating over x in [1/2,3/4] gives E >= (3/2)^w(1/4)^(l+1).

For a family of directed comparisons choose positive alpha_e with sum <=alpha before data; each certificate can run at its own adaptive frequency, and the union bound protects every reported direction simultaneously. If a Bradley–Terry ordering is assumed, these edge decisions imply every path comparison by transitivity; without that model, a directed path does not identify an unobserved pair. This composes statistical guarantees rather than raw score differences.

Exact replay: test positivity, monotonicity, and the recurrence by rational arithmetic for every w,l in 0..24 (625 cases), and compute all-win values 1, 3/2, 7/3, 15/4, 31/5, 21/2, 127/7, 255/8. Reproduce by the displayed finite binomial sum. The original floating score is not an exact statistical method.

## Crosswalk
- [Time repair with Pascal-constrained phase twists](https://github.com/eliottcassidy2000/math/blob/23be2e19bade5399a0aaef37378010524bacd598/research/gilbreath_exact_temporal_pascal_twist_decoder_20261214.md): the physical observation channel matters before pooling.
- [Quadratic apex mixed error/erasure budget](https://github.com/eliottcassidy2000/math/blob/a7bd7223546973abdbd718ac4308ab5942e45678/research/gilbreath_quadratic_apex_mixed_error_erasure_exact_budget_20261214.md): distinguishing fixed faults from marked erasure is analogous to keeping decisive outcomes separate from draws.
- [Pool compatibility and early feedback](https://github.com/eliottcassidy2000/math/blob/7b1fb113290d4ac45cbfef01adb8641c3d236e0/research/ramanujan-gilbreath-cap30-minimum-pool-compatibility-and-early-feedback.md): adaptive choice is legitimate only with the timing condition.
- Peer [shared-middle multiplicity](https://app.slack.com/archives/C0CR5PHT4LR/p1798228232342119): many literal tapes are not many distinct absolute heights; multiple observed wins likewise are not independent evidence unless the conditional null holds. No new unrestricted conjecture conclusion.
