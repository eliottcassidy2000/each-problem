# The simple tournament metagraph edge deficit is asymptotically a named twin effect

Transfer 1177. [S212](https://github.com/eliottcassidy2000/math/commit/c1c3e32debda39f7a8d02ef391c898d1a88c54ac) counted 4086 edges at order seven and conjectured that the simple quotient almost preserves all physical neighbors. Previous [marked Burnside deficit](https://github.com/eliottcassidy2000/each-problem/commit/a7856dcccf99d1b73df0737b1ebcde5e54940f88) prices nontrivial orbit stabilizers. That does not count simple-edge collisions or loops. Here the first-order simple-edge deficit is a different exponential scale.

Let G_n be the undirected simple graph on unmarked tournament isomorphism classes, one edge if a single physical arc flip can move between distinct classes. Ignore loops and repeated edges. Write V_n=|V|, M=binom(n,2), d(T) simple degree, D(T)=M−d(T).

## Theorem
As n→∞, uniformly sampled over isomorphism classes,
E D=M 2^{-(n−2)}+O(n^10 4^{-n}).
Consequently
    2|E(G_n)|/V_n = M − M 2^{-(n−2)}+O(n^10 4^{-n}).
In fact P(D=1)=M 2^{-(n−2)}+O(n^8 4^{-n}), P(D≥2)=O(n^8 4^{-n}), and the typical single deficit comes from a pair of twin vertices (identical orientation to every other vertex). This is the simple-edge loss, distinct from the marked transition-orbit Burnside loss, which has a different scale.

### 1. What does a collapsed arc actually imply?
For a labeled tournament T and a permutation π, Hamming distance d_H(T,πT) has parity equal to the sign parity of π. In lexicographic orientation bits the relabeling permutes coordinates and flips precisely the inversion coordinates; permutation of coordinates preserves bit-sum, and the number of toggles mod 2 is the inversion parity. If reversing a named arc e produces an isomorphic tournament, some π satisfies d_H(T,πT)=1. If two distinct physical arcs e,f produce isomorphic tournaments, π(T^e)=T^f implies d_H(T,πT)≤2. Distance zero with π nontrivial is included.

For π a transposition of u,v, the connecting arc necessarily changes. Each other vertex contributes either zero or two disagreements according to whether u,v have equal or opposite orientation to it. Thus distance 1 occurs exactly for a twin pair, and flips only the pair's mutual arc. A transposition cannot have distance 0 or 2 (odd parity). In the second case, if π is a transposition with distance 1, then |{πe} XOR {f}| is even, contradiction. Identity cannot map different flips to the same labeled orientation. Hence outside the bad event that some permutation with support ≥3 has distance ≤2, all physical collapses are simply the twin loops, with no collision between distinct physical flips.

### 2. A quantitative almost-symmetry union bound
For uniform labeled T, let k be the support size of π. The number of moved unordered edge positions is at least k(n−k)+binom(k,2)−k/2 = k(n−(k+2)/2). In each nontrivial edge orbit of size l, prescribing the disagreement bits around the orbit constrains at least l−1 of the independent orientation bits, irrespective of the edge reversal signs. Fixed positions require no additional constraints for this upper bound. Thus any specified discrepancy vector has probability ≤2^{-c(π)}, c(π) at least half the number of moved positions. The number of possible discrepancy vectors of weight at most 2 is ≤1+M+binom(M,2)=O(n^4).

For k=3 the permutation is a 3-cycle, and c(π)=2(n−2) exactly: n−3 external three-edge orbits and one internal. For k=4 the half-moved bound gives c≥2n−6. There are at most n^k permutations of support k. For 5≤k≤n/5 the bound gives c≥k(0.45n−0.5), a geometric tail of order o(n^4 4^{-n}) after summing n^k. For k>n/5 the bound is quadratic in n, dominating even n! possibilities. Consequently the sum of near-symmetry probabilities over all π of support≥3 is O(n^8 4^{-n}). The same reasoning with no discrepancy choice gives Σ_(π≠id) P(πT=T)=O(n^4 4^{-n}), since transpositions cannot fix a tournament.

### 3. Single twin, class sampling and the edge count
There are M pairs; each is twin with probability 2^{-(n−2)}. Two distinct twin events have probability O(4^{-n}), including overlapping pairs: for the three or four selected vertices, their external relations impose two independent equality constraints at every external site. Sum over at most M² pairs. Hence the probability of exactly one twin pair is M2^{-(n−2)}+O(n^4 4^{-n}), and multiple twins cost O(n^4 4^{-n}). On the complement of the near-symmetry bad event, D is exactly the twin count. Always D≤M. This gives the claimed bounds first under uniform labeled sampling.

For uniform isomorphism classes, the density relative to uniform labeled sampling on class functions is |Aut(T)| / E_lab|Aut(T)|: class size=n!/|Aut|. From the fixed-point sum just proved, E_lab|Aut|−1=O(n^4 4^{-n}). For any bounded class function g the change in its mean is at most 2||g||∞ (E_lab|Aut|−1). Apply to D and the two probability indicators. Finally the degree-sum identity gives the edge asymptotic. This is unconditional for all n tending to infinity; the polynomial error is deliberately crude, not asserted optimal.

## Literal small-order control
Using the project's complete order-seven class inventory and adjacency, sum simple deficit is 456·21−2·4086=1404, twin pair total over classes is 300. Weighted by labeled orbit sizes these totals are 4515008 and 1376256 respectively (the latter equals 2^21·21/32 by the direct twin expectation). So at n=7 non-twin near-symmetries remain substantial; the asymptotic is not a substitute for the exact small-size count.

## Three new archive connections
- [Succession variance leading term](https://github.com/eliottcassidy2000/math/commit/849ebd1dc35d97118796a04959fdac7afea4281c): isolate the dominant short overlap and bound higher orders; here the leading rare event is one literal twin, not a generic mean-degree fit.
- [Cross-N band law and explicit falsifiers](https://github.com/eliottcassidy2000/math/commit/048fd945d6633c0cc9bcaa7f46851d579f6bb58a): distinguishing finite bands from global laws motivates the explicit n=7 mismatch and quantitative tail.
- [Binding complement-pair equioscillation](https://github.com/eliottcassidy2000/math/commit/88bc7eb9163ed0289bdfb7c54114aea9cf15c13c): named pairs explain which coordinates collide without forcing the entire unmarked pattern.
- Weil's [strong equal-H family](https://github.com/eliottcassidy2000/each-problem/commit/34d01ee9bcb6cc7e415b877c2e5d7cd5e815b837) gives a complementary approach: large rare collision fibers are physically realizable despite a typical class having almost no local mergers. No assertion about that family's density or a Hamilton spectrum conjecture.
