# Double-protected Collatz gaps: uniform mixing in a growing strip

A [thin double corridor can contain a single mechanical gap word](https://github.com/eliottcassidy2000/math/commit/25ca6ed5f3882940ddf261c21e1b6136df261cf2). A [deterministic bounded-width bridge](https://app.slack.com/archives/C0CR5PHT4LR/p1798280334965769) handles fixed widths at least three, with constants depending on an upper bound on the width. This note handles width growing with the word length, with uniform constants. It uses the [17/47 joint numerator switch](https://github.com/eliottcassidy2000/each-problem/commit/9bb465fa96c03208f88dcfac33435ea1b434755d), not a claim that every protected word is an actual cycle.

Let lambda=log2 3, k be the gap count, n their exact sum, delta=lambda k-n, and B_j=lambda j-G_j for cumulative gaps G_j. Impose both full slope walls, equivalently 0<=B_j<=delta at every j; B_0=0 and B_k=delta. There are absolute constants D, epsilon>0, c,C>0 such that uniformly over D<=delta<=epsilon k, a uniform positive word in this doubly protected slice satisfies, for M>=5 coprime to 6,
```
|Pr(F=a,R=b) - 1/M²| <= C exp(-c k/M²).
```
Here z_i=2^G_i/3^i, F=sum z_i, R=sum z_i^(-1), with i=0,...,k-1, including z_0=1. In particular this applies to every growing width delta→infinity with delta=o(k). This establishes joint mixing at useful finite moduli, not full-denominator integrality.

## A lower-cost exact-time carrier away from the walls

Take independent geometric gaps of fixed mean lambda and write p=1/lambda. Given a total n, their distribution is uniform on compositions. We lower-bound the probability of the **joint** exact-total and two-wall event, before any conditioning.

Set a=floor(delta/(2(lambda-1))). Force the first and last a gaps to be one, at probability p^(2a). Their buffer increments are a(lambda-1) on each end. The middle length m=k-2a is at least k/2 for epsilon sufficiently small. Its required total h=n-2a obeys
```
0 <= lambda m-h = delta-2a(lambda-1) < 2(lambda-1).
```
Take ell=floor(D/32) and partition the middle into blocks of lengths between ell and 2ell. At middle block endpoints t prescribe cumulative middle gaps floor(ht/m), including the final total h. At every such boundary the buffer is within a constant (say 4) of delta/2. Each block of length l has a prescribed sum within three of lambda*l; every positive filling of that block then changes the buffer at intermediate times by at most max(lambda*l, prescribed sum)<=4ell+3 from its entrance. For large D this stays strictly in [0,delta]. The forced all-one end blocks are monotone and have legal endpoints.

A block of length l has probability at least c0/sqrt(l) of its particular prescribed sum, by the exact negative-binomial formula and Stirling near its mean. The disjoint block totals and the two end events are independent. Hence the carrier probability is at least
```
exp(-C0 delta - C1 k log(ell)/ell).
```
This uniform lower bound is obtained with no ballot estimate assuming just one wall. In the growing sublinear regime it could also be made exp(-o(k)) by choosing ell to grow with delta.

## Conditioning does not remove the active switches

Before conditioning, the two four-gap group types (3,3) and (3,4) (their two consecutive pair totals) each occur linearly often with exponentially small probability of failure. The number of visits to the two boundary strips [0,2) and (delta-2,delta] is at most eta*k, except with exponentially small probability, for every fixed eta>0. To see uniformity in delta and the initial buffer, in any block of L0 slots the maximal atom of a j-step geometric sum is O(1/sqrt(j)), e.g. by its negative-binomial formula. Both strips together contain at most six attainable integer-shifted values, so conditional expected visits in a block are O(sqrt(L0)). Markov bounds the conditional probability of a block with more than (eta/2)L0 visits by O(1/(eta sqrt(L0))), independently of its starting position and of delta. Choose fixed L0 large and apply conditional exponential Markov to the count of bad blocks (at each step its conditional success probability is bounded by the same small constant). This gives a uniform exponential upper bound for eta*k visits, up to an immaterial last incomplete block.

Choose eta below both type frequencies. The exceptional probabilities have a fixed exponential rate independent of delta. Choose D large and epsilon small so that the previous exact-total carrier lower bound has less than half that exponent loss. The failure probabilities therefore stay exponentially small **after** conditioning on the double wall and n. Freeze all pair totals; the buffer at each four-group start is now fixed, and protection restricts pair orders within each group independently of other groups. At any start in [2,delta-2], all orders of either active type remain legal: their intermediate buffer changes have absolute value less than 2. Thus there are still linearly many fully free groups of each determinant type except on the exponentially small exceptional set. For every nonzero character at least one type supplies a unit-scale contraction 1-c0/M² per occurrence, by the relatively prime determinant argument. Fourier inversion finishes.

This separates the genuinely thin strip, a bounded-strip bridge, and uniform mixing at growing widths. It doesn't assert a positive orbit is sampled uniformly, or mix with an error useful at exponentially large moduli.
