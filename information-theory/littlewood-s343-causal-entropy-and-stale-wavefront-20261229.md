# S343 transfer: exact entropy accounting for adaptive scans and prediction

Source [Opus S343](https://github.com/eliottcassidy2000/math/commit/07b7981c5be194926375f89e3678f74c936686ee), pinned [wavefront.py](https://github.com/eliottcassidy2000/math/blob/07b7981c5be194926375f89e3678f74c936686ee/04-computation/wavefront.py).

## The entropy invariant and two exact memoryless penalties

Take any joint law of N labeled pixels X over Z/qZ. At step t choose an as-yet-unread site and a modular predictor using only the already decoded prefix (including its site labels). Output its value minus the predictor modulo q. The decoder makes the identical choice and adds back the predictor. The entire residual word E is a bijective transform of X: induction reconstructs its labeled prefix and hence the next choice. Consequently H(E)=H(X) exactly. There is no intrinsic joint-entropy decrease under better prediction, including content-adaptive scanning, provided the choice is reproducible from the decoded prefix.

Let P_t be the marginal residual law at step t, and P=(Σ P_t)/N the pooled residual law. The ideal fixed common memoryless model has expected bit cost N H(P). Its excess over ideal joint entropy is exactly

N H(P)−H(X) = Σ_t D(P_t || P) + Σ_t I(E_t; E_<t).

Proof: Σ_t D(P_t||P)=N H(P)−Σ_t H(E_t). The chain rule gives Σ_t I(E_t;E_<t)=Σ_t H(E_t)−H(E). Both are nonnegative. Thus what a scan can change for this restricted model is the heterogeneity between positions and the sequential dependence left unmodeled. A perfectly matched conditional entropy coder has the same entropy budget for every reversible scan. This does not imply any particular runtime, code redundancy, or zlib length; an empirical model chosen separately for each image also needs a model-description budget.

## Strict cost/entropy separation on a nondeterministic independent source

Let N be even; independently at alternating sites set X=0 with probability 2/3; otherwise X=+1 on type A or X=−1 on type B. Use cyclic absolute cost c(r)=min(r,q−r) for q≥4. Predictor 0 uniquely minimizes expected cost at each site because the atom at 0 is greater than half and cyclic distance obeys the triangle inequality. Its average cost is 1/3, pooled distribution (2/3,1/6,1/6) on (0,+1,−1), and pooled entropy h₂(1/3)+1/3=1.251629... bits/site.

Instead predict 0 at A and −1 at B. Costs are 1/3 and 2/3 respectively, so average 1/2. The two residual distributions now have common support (0,+1), with probabilities reversed, and the pooled distribution is fair: exactly 1 bit/site. The worse predictor wins 0.251629... bits/site in the ideal pooled memoryless model. Under matched conditional coding both have exactly h₂(1/3)=0.9182958... bits/site. An independent reviewer checked the identity, independent counterexample and literal source trace. This is an explicit strict trade-off with independent source pixels; no claim that such a change always helps a practical compressor.

## The source wavefront's stale-priority counterexample

The code enqueues a site only once (in_queue remains true), computing variance minus 100 times the number of decoded neighbors at that moment. It does not update priority when later neighboring pixels are decoded. Therefore it is a causal, reversible priority order, but not necessarily the highest *current* confidence priority.

On a constant 2×3 array, exact reproduction of its heap tuple ordering gives:
seed (1,1); then (0,0); then (0,1).
The next chosen site is (0,2), with insertion priority −100 but live priority −200. The queued site (1,0) also has insertion priority −100 but live priority −300, strictly better. Both variances vanish. This is a minimal small illustrative counterexample, not a claim about all dimensions or optimal compression. Updating the heap on each change could enforce the stated current-priority rule while preserving causality if both encoder and decoder update identically. The undirected neighborhood graph may have cycles; the actual directed prediction dependency always has increasing decode time and is acyclic.

The printed benchmark is compatible with this distinction: on the 14 synthetic rows MED is selected 10 times (including ties), wavefront twice, adaptive lifting twice; all 14 marked OK. At circle128 the wavefront zlib residual stream is actually 26.53% smaller than MED (2202 versus2997 bytes), so that example cannot demonstrate a worse compressed stream than MED, only worse than other reported spiral/quincunx results. The source table doesn't report mean-residual costs, so no ranking of average errors has been independently established from it.

## Links

The earlier [tree-difference entropy](https://github.com/eliottcassidy2000/each-problem/commit/e93e4b46f5eedadb1000180db4a040b7d3b1053f) and [causal mixture switch budget](https://github.com/eliottcassidy2000/each-problem/commit/f45038d97f326142e624f7fbe323aad8335b88ea) separate exact model entropy from a particular factorization. The [Gaussian quincunx detail register](https://github.com/eliottcassidy2000/each-problem/commit/df907c9a8fea076d42fb88ad7a86d047e3ca59e2) likewise preserves the entire information count while changing the representation. This gives a literal information-theoretic obstruction to dropping context, in the same spirit as the arithmetic tensor geometry discussion. It does not give a communication lower bound for an open arithmetic conjecture.
