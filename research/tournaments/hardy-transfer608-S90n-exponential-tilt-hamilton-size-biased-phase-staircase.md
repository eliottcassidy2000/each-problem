# S90n: exponential tilt creates a discrete Hamilton-size-biased staircase

Source: [S90n full information-theoretic recast](https://github.com/eliottcassidy2000/math/commit/caf1b90f1a7a294fa99141617eb734d15faab9bf). The source conflates logarithmic magnitude, fluctuation and Shannon entropy. Its bit-width sqrt(CV²)*log2(EH) is not a standard deviation of log H: the delta method uses sqrt(CV²)/ln2 at a concentrated positive mean (a distributional statement is not automatically variance convergence). Arc entropy equals binom(n,2) bits only for uniformly independent fair labelled arcs. In the independent biased model P(s_e)=exp(θ_e s_e)/(2cosh θ_e), log partition is Σ log(2cosh θ_e), not Σ θ_e; the fair-coin KL is x atanh(x)+0.5 log(1−x²), with the plus sign on the log. Odd H fixes the last bit but not freedom of all others; Hamming weight three is not the reason for the two known forbidden numbers (H=11 already has weight three). None of these facts is an information-theoretic proof of Chan–Pak.

The Eulerian mean and its strict tilt monotonicity were already proved in [THM-5127](https://github.com/eliottcassidy2000/math/blob/67fa8409d4577068dd3f1e084210e0590d30ac7a/01-canon/theorems/THM-5127-heat-flow-reading-of-the-w-polynomial-tilted-ensemble-mean-and-the-mod-four-quadratic-form-law-of-a-vertex-cube.md). The [Dec27 near-transitive score envelope](https://github.com/eliottcassidy2000/math/blob/67fa8409d4577068dd3f1e084210e0590d30ac7a/research/hamilton-near-transitive-score-sharp-span-tilt-20261227.md) uses this mean at polynomial reversal probabilities. Here extend into a different exponential regime and track the actual Hamilton-size-biased physical board, including its strong-component boundary.

## Theorem

Fix c>0 and λ>0. Let a labelled n-tournament be generated from the increasing transitive order by reversing each unordered pair independently with probability q_n, where odds t_n=q_n/(1−q_n)=λ exp(−cn). Write p_n=1−q_n. The original board is transitive with probability 1−O(n² exp(−cn)). Size-bias the original law by H(T), equivalently draw a pair (T,P) weighted by P_original(T) with P a named directed Hamilton path. Let j be the number of increasing runs in P. Put

    F_c(j)=log j−c(j−1), j>=1.

The maximum is attained by one integer j, except at c=log((j+1)/j) where exactly j,j+1 tie.

* E H(T) = exp(n max F_c) [Σ_{j maximizes F_c} λ^(j−1) + o(1)].
* Under the H-size-biased law the increasing-run count converges to this maximizer; at its two-point boundary, the odds of the larger run count over the smaller are exactly λ in the limit.
* Conditional on any fixed j, with probability 1−o(1) the board has exactly j−1 backward arcs (the marked path's descents) and no others. For j>=2 its giant strong component has n−O_P(1) sites. Its two ordinal tails converge jointly to independent nonnegative geometric failure counts L,R with P(L>=r)=P(R>=r)=j^(−r), r>=0. In particular the probability the entire board is strongly connected tends to (1−1/j)^2. At j=1 the board instead tends to the transitive board.
* At a phase boundary the strong probability is the corresponding convex mixture of these two values (define the transitive component's strong probability to be 0).
 
Thus the bare board is overwhelmingly transitive, while the weighted observer can find a giant strong block. These are distinct laws, not a random-board extremality result.

## Proof

Let A(n,d) count permutations with d descents. A fixed path with d descents succeeds with probability p_n^(n−1)t_n^d. Hence E H=p_n^(n−1) Σ_d A(n,d)t_n^d; under the size-biased joint law, the path's descent marginal is exactly proportional to A(n,d)t_n^d, and conditional on it all such permutations are equally likely. Conditional on the whole path, all remaining (non-path) arcs still have the original independent reversal probabilities. In particular the probability of even one extra backward arc is at most binom(n,2)q_n=o(1), independently of which path was selected.

For each fixed j, take a word of n independent uniform labels in {1,...,j}, assigning each integer site to a run, and concatenate the run classes in order, each internally increasing. This gives j increasing runs iff every class is present and max(class i)>min(class i+1) for i<j. When these conditions hold, the mapping is bijective onto permutations with exactly j−1 descents: split the permutation at its actual descents to recover the word.

The probability a class is missing is ≤j(1−1/j)^n. Failure of a boundary with both classes present means there is a cut in the n-site word having no label i+1 before it and no label i after it, an event with probability at most (n+1)(1−1/j)^n. Thus for fixed j,

    A(n,j−1)=j^n [1+O_j(n(1−1/j)^n)],

with j=1 exact. For arbitrary j, A(n,j−1)≤j^n by the same injection. Now F_c(j+1)−F_c(j)=log((j+1)/j)−c decreases strictly to −c. Beyond a fixed index J(c), successive weights j^n t_n^(j−1) have ratio ≤ λ exp(−cn/2), so their entire tail is exponentially small relative to the maximum. The finitely many nonmaximal j have strict exponential gaps. Since p_n^(n−1)→1, these observations establish the stated asymptotic and the complete phase law. At c=log((j+1)/j), the two weights are λ^(j−1) and λ^j times the same exponential, giving the explicit mixture. In particular at the first cutoff c=log 2 the mean tends to 1+λ, the tilted board has 0 or 1 reversals, and its strong probability tends to λ/[4(1+λ)]. This is not a typical-original-board probability.

## The named geometry behind a phase

Conditional on j increasing runs, its recovered coloring has exactly the law of iid uniform colors subject to the good event above. Uniformly it differs from iid in total variation by O_j(n(1−1/j)^n). For an infinite iid j-color word let U_s be the first positive position containing color s; let V_s be the independent counterpart read from the high end. In finite size, if the first and last R positions both contain all j colors, the respective position vectors use disjoint sets when 2R<n. The probability of failure is ≤2j(1−1/j)^R. Taking R→∞ (or R=floor(n/3)) proves convergence in distribution of all low/high endpoints to these independent coupon-collector vectors.

The i-th backward arc of the marked path is from the last integer of run i to the first integer of run i+1. Therefore its endpoints, measured from the two shores, converge jointly to (V_i, U_(i+1)), i=1,...,j−1. The endpoint pairs are *not independently geometric* within a shore, since their colors come from one coupon collector. With probability→1 these are the only reversals and all join sites in the outer O_P(1) portions. Thus consecutive integer edges are all forward, and each reversed arc gives a directed cycle containing every site of its own interval. All these intervals overlap one central interval with probability→1. Their union is exactly the interval from the smallest backward-edge head to the largest backward-edge tail, is strongly connected, and every outside vertex is a singleton SCC (all cross edges forward). On this event the ordinal tail lengths are

    L=min(U_2,...,U_j)−1;
    R=min(V_1,...,V_(j−1))−1.

First r low-end colors must all be 1 for L>=r; first r high-end colors must all be j for R>=r. Their corresponding law in the limit is j^−r and the two ends are independent. Strong connectivity requires L=R=0, yielding (1−1/j)^2. This uses the physical longest return marks and is distinct from any unmarked tournament deck or scalar counts alone.

## Additional exact spectral read of the annealed mean

For fixed odds bias x=p−q in (0,1) (a separate regime from exponential tilt), Worpitzky gives E H=p^(n−1)(1−t)^(n+1) Σ_{m>=1} m^n t^(m−1), t=q/p. Write L=log(p/q)=2atanh x. Periodizing the continuous function f(u)=1_(u≥0) u^n exp(−Lu) gives Σ_{m>=1}m^n exp(−Lm)=n!Σ_{k∈Z}(L+2πik)^(−n−1); its Fourier coefficients are the indicated gamma integrals and the series converges absolutely for n>=1. Consequently

    E H / (n! /2^(n−1))
      = 1/(1−x²) Σ_{k∈Z} [x/(atanh x+iπk)]^(n+1).

The nearest pole yields (1−x²)^−1 (x/atanh x)^(n+1) times (1+O_x(ρ_x^n)), ρ_x<1, by comparing the absolutely summable remaining terms. At x=u/√n, fixed u, the limit is exp(−u²/3), uniformly for u on bounded real intervals (continuous extension at x=0, by symmetry for negative u). This separates the true Cayley analytic loss of the mean from the bit-width claimed in S90n. It is a biased expected count, not entropy or typical H.

## Exact finite replay and cross-read

46,232 labelled permutations on n=2..8; independent assignment enumeration 97,639 words for j=1..min(4,n), checking the actual condition max(class i)>min(class i+1) and nonempty classes against the descent census, all exact. The exponential phase and endpoint law are analytic proofs, not inferred from this finite census.

Three niche prior roots: [variable Euler–Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b), [named score lattice and tree volume](https://github.com/eliottcassidy2000/math/commit/6a4a9ea47127649f61d51db62a153e73e72f27ee), [no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9). Compare [Weil's exact singleton-SCC resistance result](https://github.com/eliottcassidy2000/each-problem/commit/3c1d7a090507e0040526f2ad62d13cba900f8278): the two geometric tails here are a literal random size-biased carrier of the bridge-only regime. Next: compute H on a fixed finite set of long-return arcs via the endpoint-colored run constraints, rather than averaging over the selected path. The phase law does not decide unrestricted Chan–Pak or the Hamilton maximum.
