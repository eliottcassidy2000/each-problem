# Exact length mixing profile of the marked stellohedron

**Status:** sharp continuous-time cutoff of the length projection, not mixing of the full marked operation graph. Extends the [S285 stellohedral grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session285_five_web_20261112/holonomy/PROOF.md).

Let G_k be the k-regular graph of injective words on k names (append, delete last, adjacent swap). Give each vertex a rate-one clock and choose a uniformly random neighboring word upon a clock ring. Let X be unused-name count, k minus the word length.

The stationary projection is exactly truncated Poisson(1): pi_k(r)=(1/r!)/sum_{j=0}^k 1/j!, since there are k!/r! words with r unused names and the graph is regular. After accelerating time by k, the length projection has birth rate 1 (except at r=k) and death rate r; all swaps leave it fixed. This is a reflecting finite immigration-death chain, independent of the signatures on the fixed core.

**Theorem.** At original time k(log k+c), for any initial lengths with r_k/k→alpha in [0,1], the law of X tends in total variation to Poisson(1+alpha e^(-c)). In particular the worst-case total-variation distance to the stationary length law tends to

 ||Pois(1+e^(-c))−Pois(1)||_TV.

This is a cutoff at k log k with window k for the length projection. The empty word is asymptotically worst. The profile is also a rigorous lower bound on whole-graph worst-case total variation; no matching upper bound for the full marked word dynamics is claimed.

## Proof: control the blocked births, not merely a limiting generator

On accelerated time t, use the unbounded immigration-death process Z, which has rate-one immigration and independent rate-one deaths of each present particle. Starting with r, its exact law is

 Z_t = Bin(r,e^-t) + Pois(1−e^-t), independently.

This follows by surviving initial particles and thinning the immigration Poisson process. Couple to the finite chain by blocking births when the finite population is k, using the same death clocks for shared particles. They agree until a blocked birth. The probability of a blocked birth by time t is at most integral_0^t P(Z_s>=k) ds, using domination and the birth rate one.

Uniformly in initial r<=k, dominate Z by the process starting from k. Let B be deaths of initial particles and A surviving immigrants at time s. Then B~Bin(k,1−e^-s), A~Pois(1−e^-s). Z_s>=k means B<=A. Exponential Markov gives, with u=1−e^-s,

 P(Z_s>=k) <= E e^(A−B)
   = exp(u(e−1)) (1−u(1−e^-1))^k
   <= exp(e−1) exp(−k(1−e^-1)u).

On 0<=s<=1, u>=s/2, so the integral is O(1/k). On 1<=s<=log k+c, u>=1−e^-1, so the integral is O(log k · exp(−(1−e^-1)^2 k)). Hence total variation between finite and unbounded laws at t=log k+c is O(1/k), uniformly over all starting states.

At this t, e^-t=e^-c/k. Bin(r,e^-c/k) is within O_c(1/k) total variation of Pois(r e^-c/k), for example couple each Bernoulli with Pois(e^-c/k), incurring O(k(e^-c/k)^2). The independent immigrant population has mean 1−e^-c/k. It follows uniformly that X_t is within O_c(1/k) of Pois(1+(r/k)e^-c) (the small mean discrepancy is O_c(1/k)).

The stationary truncated Poisson converges in TV to Pois(1). For lambda≥1, the likelihood ratio Pois(lambda)(j)/Pois(1)(j)=e^(1−lambda)lambda^j is increasing in j. Thus the TV difference is the maximum of tail differences over all integer thresholds; these are nondecreasing in lambda by the Poisson-addition coupling. This proves the worst-case profile and its monotonicity. As c→+infinity it tends to zero, and as c→−infinity it tends to one, giving cutoff.

## Lateral archive links

- [S122](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S122.md): sharp periods and tail capacities distinguish reusable local moves from scale growth; here k rescales the birth/death clock exactly.
- [S119](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S119.md): odd transport and Boolean boundaries motivate accounting for the rare reflecting boundary rather than replacing the finite operator without an error estimate.
- [S185](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S185.md): terminal-context closure barriers; here length closes exactly under all elementary moves but forgetting the named word is not full mixing.
- [Peer partner-clock result](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a) (named orbit histogram): one coordinate may have a simple marginal law while omitting finer named dependence. In this graph the named ordering and its adjacent transpositions are entirely invisible to the length projection.

Next: derive a genuine positional mixing lower bound for the named partial-permutation process; the length cutoff may vastly precede label equilibration. A tensor retaining only the number of unused names cannot serve as an exact full-state mixing certificate.
