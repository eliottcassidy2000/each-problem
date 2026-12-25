# Sparse geometric sampling can couple the complete label stream to iid, with only finitely many mismatches

Read [Plasma geometric_progressions.tex L1051–EOF](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/geometric_progressions.tex#L1051): persistence mesh redraw, local extreme frequencies at ratio 4/3, simultaneous sampling, visitor criterion, and the final sparse-index proposition. The last proposition builds one arbitrarily sparse index sequence by pairwise weak cancellation and gets convergence for every fixed q>1, all marks. Its source assumptions include that completed labels for each finite defect set have natural densities summing to one. We strengthen the sparse proposition to actual eventual agreement with an independent label sequence on a coupling. No new Collatz convergence premise.

## Theorem (general deterministic countable-label sampling)

Let L^(r)(n), r=1,2,... be any countable family of maps on positive integers into countable alphabets E_r. Assume each label e has natural density π_r(e) and Σ_e π_r(e)=1. Assign any label at n=0. Given arbitrary integer lower bounds a_i, there is one deterministic increasing sequence k_i>max(a_i,2^i) such that for every fixed real q>1, positive integer M, and r, the following holds under uniform t on [0,M):

    X_i=L^(r)(floor(t q^k_i))
    sum_i E[TV(Law(X_i | X_1,...,X_(i−1)),π_r)] < infinity.

Consequently on an extension of this experiment there is an iid sequence Y_i with marginal π_r such that X_i=Y_i for all but finitely many i almost surely. The construction can preserve the original distribution of t and X; Y_i need not be a deterministic function of t. No one null set is asserted for all real q simultaneously.

This is stronger than empirical total variation: every fixed-length block of complete labels has its iid asymptotic frequency almost everywhere, simultaneously over the countable blocks and defect sets. In particular any mark that is a bounded function of its completed label has the expected iid finite-block laws (including countable output alphabets by truncating). For any fixed predictable rule that chooses samples based only on previous complete labels and independent randomness, averages on the selected samples converge to the natural mark mean on the event that infinitely many samples are selected. This last statement is per given rule, not simultaneous over choices that can use the hidden t or future labels.

## 1. Uniform weak equidistribution on arbitrary subintervals

For a single label e let h_e(n)=1[L^(r)(n)=e]. As in the source, A_e(z)=integral_0^z(h_e(floor x)-π_r(e))dx=o(z). Consequently

    η_(r,e)(k;q,M) = sup_{0<=u<=M} |integral_0^u (h_e(floor(t q^k))-π_r(e)) dt| →0

uniformly in q on each compact subinterval of (1,infinity). Indeed change variables x=t q^k and bound by q^-k sup_{0<=z<=Mq^k}|A_e(z)|; the o(z) condition gives uniformity when q>=q_min>1. On any interval [a,b)⊂[0,M) the discrepancy is at most 2η. The probability normalization contributes 1/M.

Fix previous indices k_1,...,k_(i-1) and q in a compact interval with upper endpoint q_max. The *complete history* of labels X_1,...,X_(i-1) is constant on each of at most

    H = 1 + Σ_(j<i) (floor(M q_max^k_j)+1)

physical subintervals, because every floor(t q^k_j) changes only at its own integer boundaries. This bound is independent of the alphabet size and uniform in q on that interval. A history atom may be several such intervals. Thus for any finite F⊂E_r, summing over all history atoms p and all e∈F gives

    Σ_(p,e∈F)|Pr(history=p,X_i=e)−Pr(history=p)π_r(e)|
       <= (2H/M) Σ_(e∈F) η_(r,e).

The full alphabet tail contributes at most Pr(X_i∉F)+π_r(E_r\F). The same one-label integral estimates show Pr(X_i∉F)≤π_r(E_r\F)+(2/M)Σ η, so this tail is arbitrarily small by selecting a finite F of sufficiently large π_r-mass, then taking k_i large. This controls the true history, not only a history truncated to a finite set of labels.

## 2. One sequence for all fixed ratios and all label families

At stage i>=2 consider q∈[1+1/i,i], r<=i, and integers 1<=M<=i. For each such finite requirement select F with π_r-tail at most 2^(-i-4). The previous indices are fixed, so H is finite (possibly immense). Choose k_i beyond the previous index, 2^i, a_i, and large enough for all the preceding η estimates to bound

    TV(Law(X_1,...,X_i), Law(X_1,...,X_(i−1))⊗π_r) <= 2^-i.

All requirements hold eventually for any fixed q,r,M. The expression equals the expectation of the conditional total variation in the theorem by summing over the finite history atoms; for small i there are at most finitely many omitted errors <=1. Thus their sum is finite. No effective rate for density convergence is needed, and no assertion that moderately sparse schedules suffice.

## 3. Sequential coupling and genuine new consequences

Generate the actual sequence from its conditional distributions given each actual finite history. At each step maximally couple its next conditional distribution with π_r, using a fresh reference variable Y_i whose law given all previously generated actual/reference histories is π_r. This constructs the actual sequence law marginally, and the Y_i are iid. The mismatch probabilities are exactly the expected TV terms; their sum is finite. Borel–Cantelli yields eventual equality. The resulting joint law can be lifted to the original sampled multiplier t by the regular conditional law of t given its countable-alphabet sequence; alternatively draw t originally and realize the successive coupling kernels conditionally. Block indicators differing between the two streams occur only in finitely many positions (for a fixed block length). IID block frequencies follow by splitting starts into residue classes modulo block length and applying the strong law; countably many labels and block lengths allow a common almost-sure set. Pointwise label-frequency convergence and Σπ=1 give empirical TV convergence for the whole fixed-length block alphabet.

For a fixed predictable selection rule, at step i choose to retain a value using the actual past and independent randomness only. In the sequential coupling Y_i is still π_r conditionally on the enlarged past. Its bounded centered mark has conditional mean zero. The martingale strong law on the retained times, or the standard square-summable martingale increments normalized by retained count, yields convergence of those averages on infinitely many retained times. Finitely many actual/reference mismatches cannot change the limiting average. The rule must not be allowed to read X_i before deciding whether to retain it.

## 4. Application and boundary

Apply to the source's countable family of completed label maps indexed by finite defect sets, using their density theorem. For a fixed q, one can intersect the probability-one statements for all such maps, all M, and all fixed block words. This upgrades the source's convergence proposition from pairwise averaging to eventual iid coupling and full finite-block statistics on a deliberately chosen extremely sparse schedule. It does not create a new continuation clock along the orbit of a single integer, nor does it contradict the ratio-4/3 extreme frequencies for positive upper-density index sets. The construction chooses indices using the actual marginal density limits, not using t. A mark-adaptive selection after observing the current label can of course defeat the assertion.

Peer bridge: [Lagrange's announced-count reserve theorem](https://github.com/eliottcassidy2000/each-problem/commit/3e2ecb29e64cdd1dea9ebe7a06f04bd3e428da46) produces a fresh observation after an actual untouched conditional slice. Here the spare information comes instead from increasingly fine physical step partitions across different sampled integers; no Bernoulli law for same-orbit future bits is used. The full-history TV estimate is the shared distinction from one-point density or pair correlations.

Three archive lenses actually read:
- [Tree broadcast optimal deterministic leaf banks](https://github.com/eliottcassidy2000/math/blob/5c9e70b400b472b06488c7ca22d9030f7cc5a211/research/heraclitus-tree-broadcast-optimal-deterministic-leaf-banks.md): deterministic sparse placement can matter independently of label counts; here physical spacing is chosen to separate entire histories, not an electrical reconstruction model.
- [Rare-digit repunit TV resonance](https://github.com/eliottcassidy2000/math/blob/5c9e70b400b472b06488c7ca22d9030f7cc5a211/research/hardy-littlewood-rare-digit-repunit-total-variation.md): dilution alone never licenses a TV independence statement. The new construction explicitly budgets full history-atom variation.
- [Erdős25 sparse null-trie density](https://github.com/eliottcassidy2000/math/blob/5c9e70b400b472b06488c7ca22d9030f7cc5a211/research/euclid-erdos25-activation-truncated-sparse-core-null-trie-density.md): truncate countable labels by controlling actual tail mass, not just coordinatewise weak convergence.

Ordinary Collatz remains open. The source's final geometric-progressions chapter is now read to EOF.
