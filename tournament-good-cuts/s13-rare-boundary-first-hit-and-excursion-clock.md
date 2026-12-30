# S13 transfer: good-cut rare-boundary entrance time and excursion law

The archived [S13](https://github.com/eliottcassidy2000/math/commit/f837bd1f8b736359872c8f09b3247bc28df10684) formalized good-cut buckets. The peer [exact transition gas and Walsh clock](https://github.com/eliottcassidy2000/each-problem/commit/2e2870a233f36421e807078407b4601d53e119c4) already proved the SCC-composition transition and covariance limit. We extend from a second-moment clock to the actual first-entrance and excursion distributions, without claiming a Gaussian process limit or a Markov quotient on tournament classes.

Fix a Hamilton spine with M=binom(n−1,2) independent nonconsecutive chord bits. Let D be the number of bad cuts, so D=number of SCCs−1. Each cut k is bad precisely when its crossing set A_k is all down. Its size is a_k=k(n−k)−1. Both endpoint sets have size a=n−2 and intersect in exactly one chord. Start the physical uniform one-chord-flip walk in its uniform stationary measure.

## 1. Conditional excursion clock on the linear scale

**Theorem.** Conditional on D(X_0)>0, the process D(X_floor(nt)), for t in any fixed compact interval, converges in law in the Skorokhod topology to a single particle which dies at an exponential time of rate 2 and never returns. The initially bad endpoint is asymptotically uniform.

Proof. The event D>0 is dominated by one bad endpoint: the intersection of both endpoint events has probability 2^{−(2a−1)}; every interior event has probability at most 2^{−(2n−5)}. Hence conditioning on D>0 differs by o(1) in total variation from the equal mixture of conditioning on either bad endpoint.

Fix such an endpoint at time zero. Conditional on the entire chosen flip-coordinate sequence, every bit outside its a-element set is independent and fair at every individual time, because those bits start independently fair. Every other cut requires at least n−3 such outside bits to be down. (Use |A_j|−|A_j∩A_1| and the rectangle overlap formula in the peer result.) A union bound over n−2 other cuts and O(n) steps gives probability O(n²2^{−n}) that any other cut is bad during the window.

The number K of chosen endpoint coordinates in floor(nT) steps is Bin(floor(nT),a/M), with bounded first and second factorial moments for fixed T. Given K, these indices are uniform independent among the a coordinates. The chance of a repeated endpoint coordinate is at most E[K(K−1)]/(2a)=O_T(1/n). On the complementary event, the first endpoint flip kills the endpoint bad event and no further endpoint flip can resurrect it. The exact first-flip waiting time is geometric with parameter a/M=2/(n−1), so divided by n it tends to Exp(2). This establishes the pathwise limit after negligible exceptions. The initial left/right symmetry gives the uniform mark.

Notice that the stationary second-moment e^(−2t) clock is the survival probability of a rare occupied boundary, rather than a statement of typical Gaussian fluctuations.

## 2. Exponentially long first-entrance time

**Theorem.** From uniform stationarity, let T_n be the first time any cut is bad (zero allowed). Then
```
λ_n T_n ⇒ Exp(1),    λ_n = 2a·2^(−a)/M = 2^(4−n)/(n−1).
```
With probability tending to one the first hit is at a unique endpoint, and its left/right label is asymptotically uniform. In particular the scale is (n−1)·2^(n−4) ordinary physical flips, in contrast to the O(n) occupied excursion clock.

We prove this first for the rate-one Poissonized walk. Each chord independently flips at rate 1/M, preserving uniform stationarity. Count entrances into endpoint all-down subcubes, separately for each endpoint. The exact stationary entrance intensity of one is (a/M)2^(−a), since each of its a one-up predecessor configurations has stationary probability 2^(−a) and the up coordinate flips at rate 1/M. Thus their combined counting intensity is λ_n. Simultaneous entries through the common chord have intensity at most 2^{−(2a−1)}/M, negligible relative to λ_n.

### Return-clump estimate

Given an entrance to endpoint A, its a bits start at zero. After leaving, their number of up bits is 1. At its own flip epochs this count is the usual birth-death chain, up with p_i=(a−i)/a, down with q_i=i/a. Let b0=floor(a/4), considering n large enough that b0≥2. The probability from 1 of visiting zero before b0 is
```
1−1/[Σ_(j=0)^(b0−1) R_j],  R_0=1,
R_j=∏_(i=1)^j q_i/p_i.
```
This standard finite formula follows by solving the two-boundary harmonic equation using successive differences h(i+1)−h(i). Since R_1=1/(a−1) and q_i/p_i≤1/3 for i≤b0, that probability is ≤3/[2(a−1)]. Likewise the probability of hitting zero before b0 starting at b0−1 is R_(b0−1)/ΣR_j≤3^(−b0+1). After reaching b0, any descent to zero must begin a downward attempt from b0 to b0−1. During a time window of length B, at most its number of flips can initiate such attempts; their expected number is at most B (even the entire walk has rate one). The strong Markov property and the last bound give a return probability from b0 no larger than B·3^(−b0+1). Thus after an entrance, the chance of an additional same-endpoint entrance in a polynomial time window B is ε_n=O(1/n)+B·3^(−b0+1)=o(1). Conditional on each repeated entrance, the same bound holds by strong Markov, so the expected number of additional same-endpoint entrances is ≤ε_n/(1−ε_n).

For the other endpoint, condition on the first endpoint's entire trajectory after its entrance. Outside its coordinate set the bits are independent stationary fair flips. The other endpoint requires its a−1 unshared bits all down. Its future entrance count is bounded by the number of global flip times when all those outside bits are down (with pre- or post-flip read, probabilities unchanged). More rigorously, apply the rate-one Poisson jump compensator, conditional on the first-endpoint Palm entrance: at any future jump the state of these outside bits is still fair conditional on the jump-coordinate sequence, so the expected number of hits in length B is at most B·2^{−(a−1)}. A simultaneous second endpoint entrance at the initial event has probability at most 2^{−(a−1)}. These estimates show that the mean number of additional entrances of either kind within B of a stationary marked entrance is o(1).

### Stationary blocks and mixing

Take B=n^5 and a separating gap G=Mn. In a stationary B-window the expected number N of endpoint entrances is λ_n B. Counting ordered pairs of distinct arrivals by their earlier entrance and using the preceding conditional estimate gives E[N(N−1)]=o(λ_n B); simultaneous pairs have negligible contribution by the exact shared-chord intensity. By the first two inclusion-exclusion terms,
```
P(N≥1) = λ_n B(1+o(1)).
```
Endpoint occupancy at the start of a window is O(2^{-a})=o(λ_n B).

The rate-one Poissonized hypercube has a simple mixing bound after time G: one coordinate has total variation at most e^(−2G/M)/2 from fair, and the independent coordinate coupling gives distance ≤(M/2)e^(−2n), uniformly in the starting state. Therefore after each separating gap the next B-window has conditional hit probability q_n=λ_n B(1+o(1)), with uniform additive mixing error o(q_n). Multiplying the survival probabilities of the windows gives, for floor(t/(λ_n(B+G))) windows, limit e^(−t), since G/B→0. This product bound is valid conditional on *any* earlier window history.

Omitted gap hits do not affect the limit: by stationarity their probability is at most the total gap length times λ_n, plus the probability of bad occupancy at a gap start; these bounds over O(1/(λ_n B)) gaps are O(G/B)+O(M/(aB))=o(1). The final partial block is similarly negligible. Thus the first Poissonized endpoint entrance, scaled by λ_n, converges to Exp(1).

Every interior cut has stationary probability at most 2^{−(2n−5)} and entrance rate (a_k/M)2^{−a_k}≤2^{−(2n−5)}. Over time O(1/λ_n) the sum of all interior entrance probabilities is O(n²2^{−n}), and initial interior occupancy is negligible. Thus the same limit holds for first entrance into any bad-cut event. Simultaneous endpoint hits have negligible chance on the limit scale. Reflection gives equal label probabilities even jointly with the hit time.

Finally the Poisson waiting times are independent of the discrete flip sequence, and their partial sums obey the law of large numbers. Since the limiting entrance scale diverges, Poissonized and ordinary flip counts have the same normalized limit (uniform LLN for large indices, or sandwich by Poisson counts at fixed positive multiples of 1/λ_n). This proves the stated ordinary-walk theorem. No assumption that the scalar bucket walk is lumpable is used.

## Cross-lenses

- [S13 good-cut cut-set source](https://github.com/eliottcassidy2000/math/commit/f837bd1f8b736359872c8f09b3247bc28df10684) and [peer Walsh gas](https://github.com/eliottcassidy2000/each-problem/commit/2e2870a233f36421e807078407b4601d53e119c4) give the exact observable and second-moment limit. The new proof distinguishes entry time from occupied lifetime.
- [S7 exact cut-change renewal](https://github.com/eliottcassidy2000/each-problem/commit/bfc340bdc06bc924ac01c1c5f4314747ed15eb75) keeps named crossing sets, which is essential in the near-clump bound.
- [Marked time transfer atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) suggests conditioning on actual cut fibers rather than asserting a scalar Markov law.

This is a rare-event theorem solely for uniform labeled fixed-spine chord flips, not the simple metagraph random walk or the actual prime difference array. It also does not claim an independent Poisson law for arbitrary nonendpoint observables: their shared-bit hit structure can be different.
