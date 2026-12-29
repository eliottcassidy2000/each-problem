# Sharp asymptotic Hamilton maximum for fixed transitive-deletion size

A Chan–Pak construction-class theorem, linking the [semicomplete reciprocal-star universality](https://github.com/eliottcassidy2000/proven-conjectures/commit/119a0d7f7818791f53ed823c7a57755d973597bb) and [cyclic triple occupancy](https://github.com/eliottcassidy2000/each-problem/commit/4e4609fe8846c26855a0ed4f12d7630578f5bf03). Fix d≥1, let N→∞. Consider tournaments whose deletion of d named vertices leaves a transitive N-vertex board. Let M_d(N) be their maximum Hamilton count. With rho=d/(d+1),

M_d(2r)/(d!(d+1)^(2r)) = 1 − 2d rho^r + o(rho^r),
M_d(2r+1)/(d!(d+1)^(2r+1)) = 1 − d(1+rho)rho^r + o(rho^r).

This holds for arbitrary internal orientation on the d apex vertices. It is sharp up to the displayed first deficit, not a claim of exact optimizer for finite N.

## Named slots and upper construction
For each fixed ordering a_1,...,a_d of the apex vertices, assign every transitive vertex one of d+1 slots (before, between, after). The vertices in each slot have a unique increasing order. Every Hamilton path corresponds to one unique apex order and assignment; some assignments violate endpoint arcs. Under uniform assignments, conditional count is (d+1)^N times success probability. Thus the raw upper bound d!(d+1)^N is immediate.

For the apex at position j and transitive site t∈{1,...,N}, if a_j→t, the assignment fails if t is the last vertex in the slot immediately preceding a_j. That event has probability (1/(d+1))rho^(N−t). If t→a_j, it fails if t is the first in the slot immediately following a_j, probability (1/(d+1))rho^(t−1). These are literal boundary failures; no independence is assumed. Choose ALL apex-to-reservoir arcs outward for t≤(N+1)/2 and inward afterward. This is a cyclic three-block construction (early→late→apices→early). Its expected number of boundary failures is, for each apex,

  U_N = (1/(d+1))Σ_t min(rho^(N−t),rho^(t−1))
      = 2rho^r(1−rho^r) for N=2r,
      = (1+rho)rho^r−2rho^(2r+1) for N=2r+1.

Even if empty slots cause adjacent apex arcs to be wrong, their total probability is at most (d+1)rho^N. Thus by union bound this construction has normalized deficit at most d U_N+(d+1)rho^N, uniformly in the ordering. It is strong for N≥2 and both halves nonempty.

## Matching lower bound: retain only central failures
For ANY orientation and ANY apex order restrict attention to t within floor(sqrt(N)) of the midpoint (rounding harmless). The sum of probabilities of the corresponding boundary failures is at least d times the above minimum restricted to that window, which is d U_N−o(rho^r). To show the union has essentially this mass, apply first two Bonferroni terms. There are O_d(sqrt(N)) events.

Two distinct first-boundary failures in the same slot cannot both occur; similarly two last-boundary failures in one slot. At different slots, two same-direction events forbid both labels on a common prefix or suffix of length at least r−O(sqrt(N)), hence have probability at most ((d−1)/(d+1))^(r−O(sqrt(N))) (zero for d=1 and positive common interval). Two opposite-direction events forbid a specified label on disjoint exterior prefix and suffix intervals of combined length N−O(sqrt(N)), regardless of whether the labels coincide; probability at most rho^(N−O(sqrt(N))). These bounds ignore any further conditions and remain valid if the marked endpoint vertices coincide. Pairwise intersections altogether are o(rho^r) because d fixed and (d−1)/(d+1)<rho<1. Consequently the union of the central failures has probability ≥d U_N−o(rho^r). Every such event really violates a necessary arc; empty slots cannot rescue it. Averaging over all apex orders proves the two asymptotic formulas.

The balanced three-layer construction therefore attains the exact first deficit. In particular every fixed-feedback-size d compiler has a sharp exponential ceiling and unavoidable boundary correction; this measures capacity, not that every smaller odd integer occurs. This does not imply that arbitrary H targets require growing feedback set, since counts can vary widely within the class and d fixed can have exponentially many distinct words.

Three archive lenses: [single-apex leading response](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2), [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). The [named two-mark support](https://github.com/eliottcassidy2000/each-problem/commit/c5a4fc8d36399c6065e8ca5e722f307f1b054dd8) keeps the internal run inventory; here the two outer boundary layers of every slot price the first failure. No unrestricted Chan–Pak result.
