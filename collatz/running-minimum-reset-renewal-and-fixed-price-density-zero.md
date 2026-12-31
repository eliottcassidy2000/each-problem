# Successive Syracuse record words renew, and every fixed price family has density zero

The [first-reset price computation](https://github.com/eliottcassidy2000/each-problem/commit/8c704e8c2e6783d0b2d1d8bf62666d8244c46e11) gives a weak first-reset probability B(q)>0. The [original F_q source](https://github.com/eliottcassidy2000/math/blob/6f1e7ac0d46459fe0db81a3059ec7a54e7e2f43a/05-knowledge/results/collatz_weak_reset_family_20261005.md) requires every successive strict odd running-minimum segment down to ROOT to have excess rate at least 1/q. In fact **F_q has natural density zero for every fixed finite q**, among odds or primes individually. This does not say that the union over q has density zero; that union is exactly the rooted set.

## Growing renewal transfer

Let α=log₂3. On a Haar-odd 2-adic input, the parity address of the shortcut map T (even n/2, odd (3n+1)/2) consists of an initial 1 and independent fair bits thereafter. Every length-L parity prefix uses just one residue mod 2^L, seen by successively extending each residue to its two possible lifts. Thus the gaps A_i between ones are iid with Pr(A_i=a)=2^(-a), a≥1. On this gap tape define the symbolic first drop by
```
τ = min{j≥1: S_j>αj},          S_j=A_1+…+A_j.
```
Restart the same definition after this stopping time. The finite words are iid by the strong Markov property of an iid sequence, with shortcut durations H=S_τ.

In fact H=floor(ατ)+G where G is geometric of parameter 1/2 on the positive integers and independent of τ (also independent of the preterminal word conditional on τ). Given a surviving word of length j−1, the last gap is conditioned to be at least floor(αj)−S_(j−1)+1, so this is exactly geometric memorylessness. Since Pr(τ>j)≤Pr(S_j≤αj) decays exponentially, H has a finite exponential moment M=E exp(λH) for some λ>0. The chance that the first m words use more than L shortcut steps is ≤M^m exp(−λL), at most exp(−λL/2) for m≤λL/(2 log M).

For actual x∈[X,2X), all partial heights through L shortcuts are at least X/2^L. A segment of h≤L shortcuts from height z has endpoint (3^j z+C)/2^h with 0≤C≤3^h−2^h, by bounding all odd/even branches by (3z+1)/2. If X>6^L, at every possible segment start the sign of the affine height change equals that of 3^j−2^h, whenever h>0; in particular this holds at each candidate odd endpoint of each record word. This proves the same record cuts simultaneously, not an independence assumption about physical iterates. A good tape that finishes m words by time L has the same first m actual words, and none can have reached ROOT during the checked horizon because the height stays >3^L.

Among odds, empirical parities through position L (i.e. L+1 parity letters including the first) differ from uniform by O(2^L/X) in total variation. Take L=floor(log X/(2 log 6)). For some absolute c,η>0 the first m≤c log X actual record words are within O(X^(-η)) in total variation of the iid word law; missing words may carry a cemetery label. Among primes take L=ceil(C log log X) for a sufficiently large fixed C and apply Siegel–Walfisz to all reduced classes mod 2^(L+1). The same argument gives m≤c_A log log X with O_A(log^(-A) X) total variation for every fixed A.

## Consequences for inherited prices

For any q≥1, B(q) is the measure of words satisfying 0<S_τ−ατ<τ/q. It is positive: take j=q, with the first q−1 gaps all 1 and terminal sum floor(αq)+1. The earlier prefixes are above their start in the symbolic multiplier, and the terminal excess lies strictly in (0,1). The count of weak words among the first m records thus has the binomial (m,B(q)) law up to the indicated total variation error. The statement is uniform in the price threshold q, including q depending on X, because the full word vector was transferred before testing prices.

Every member of F_q has no weak word among these first m records on the checked event. Hence on dyadic shells the relative F_q density among odds is at most
```
(1−B(q))^(floor(c log X)) + O(X^(−η)),
```
and analogously with m of order log log X and log-power error for primes. This gives a power saving for each fixed q among odds, and any chosen logarithmic saving among primes by enlarging C (dependent on q and the desired bound). Dyadic summation gives the asserted density zero. For varying q, it in particular gives density zero on the shell whenever B(q) log X tends to infinity among odds. It supplies no upper bound for the maximum price after the checked high-height window and no convergence theorem for all integers.

## Archive bridges

- [Palindromic defect landscape](https://github.com/eliottcassidy2000/math/commit/375e1df7071c6e41c8be7dd0b218616d12a47d7e) asks whether a sequence of local improvements reaches a global terminal state. Our tail estimate concerns only the first many actual decreasing segments, not the terminal state.
- [Endpoint-offset stopping audit](https://github.com/eliottcassidy2000/math/commit/7f5a39cfb4e830e66111b8b5324f898eeba35423) keeps offset responses distinct from endpoint convolution. Here the affine offset is retained until a uniform lower height makes its sign effect irrelevant.
- [Finite-clock scope correction](https://github.com/eliottcassidy2000/math/commit/8e4e46d671f6704797edb5abe445ec449556d406) explicitly separates a checked finite-address bank from an all-source conclusion. The logarithmic horizon makes this separation quantitative.
