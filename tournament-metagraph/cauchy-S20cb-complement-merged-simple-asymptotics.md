# S20cb: exact complement-merged edge decomposition and asymptotic blue dominance

Source [S20cb complement merge](https://github.com/eliottcassidy2000/math/commit/b3fa1f17509aa9754683b58a1d26e91967008c3e), transfer 1082. Let G_n be simple tournament flip metagraph, a_n vertices, E edges, S self-converse vertices, and bar G its simple quotient by converse (discard loops and parallel edges). The archive correctly gives bar V=(a_n+S)/2 but its edge/color assertions obscure merging of separate edge orbits.

Define A=number of original SC–SC edges (both endpoints individually fixed), B=number of edges joining two distinct mutually converse classes (swapped-end edges), P=number of distinct pairs of different free converse vertex-orbits where both relative orientations of the edge occur (four original edge lifts). All other edges have orbit size two under converse, except A,B individually fixed. A free-free pair can support zero, one or two edge orbits; all other distinct quotient pairs support at most one. Therefore exactly
[
\boxed{\bar E=(E+A-B)/2-P.}
]
The original black SC-status-changing edge count K satisfies bar K=K/2, since SC-to-free-pair adjacency comes in exactly two original edges and cannot produce double relative edge orbits. Thus the two notions of blue merged endpoints retain their original SC/free labels. Every vertex of the merged graph being converse-fixed as a quotient does NOT make all original classes self-converse.

Exact class/orbit replay n3..7 (permutation mark all labeled masks, then all distinct flip edges; complement by all-bit reversal, classify endpoint types):
n | V | E | SC | A | B | P | merged E | K | merged K
3 | 2 | 1 | 2 | 1 | 0 | 0 | 1 | 0 | 0
4 | 4 | 5 | 2 | 1 | 0 | 0 | 3 | 4 | 2
5 | 12 | 30 | 8 | 12 | 0 | 0 | 21 | 16 | 8
6 | 56 | 290 | 12 | 13 | 5 | 6 | 143 | 90 | 45
7 | 456 | 4086 | 88 | 174 | 0 | 7 | 2123 | 1100 | 550
The small n6 overshoot/undershoot of colors has no monotonicity implication. At n7 swapped-end edges disappear again but double relative-orientation aliases remain.

## Superexponentially small error in halving the simple edge count

Let N=binom(n,2). Define Y_n(z) by summing over classes all physical arc sets B such that T^B is isomorphic to the converse of T, graded by |B|. It is the reciprocal of the [ordinary all-radius shell](https://github.com/eliottcassidy2000/each-problem/commit/112b3c68d04adcbcb1926f9edb4968a8a4b0fa0f) and has exact permutation sum
[
Y_n(z)=\frac1{n!}\sum_\sigma\prod_O[(1+z)^{|O|}+(-1)^{|O|}s_O(1-z)^{|O|}],
]
by changing the return sign for the complement action. This is a physical mark count rather than edge-class count. Let R_n=sum_{k=0}^2[z^k]Y_n. It bounds the number of classes within reversal distance <=2 of their own converse (including distance0).

A term contributing to R_n can have at most two negative return-sign orbits in the *twisted* action. In particular sigma has at most two fixed vertices: three fixed vertices would contribute three length-one nonswapped pair orbits, each negative after twisting. The number of fixed unordered pairs is at most binom(2,2)+n/2 (the latter from transpositions). All remaining pair orbits have length>=2. Thus o<=N/2+n/4+1/2; each specified discrepancy mask with <=2 arcs has <=2^o solutions. After summing over n! permutations and dividing by n! this gives
R_n <= (1+N+binom(N,2))2^(N/2+n/4+1/2).

Now A<=NS/2, B<=R_n/2. For any free-free double-relative-orientation alias, choose one of its free endpoint classes C. There is a two-step path from C to its converse through a common adjacent class (the two relative orientations create a lift). Lift it to literal physical arc flips on a representative of C, using relabeling at the middle if needed. Therefore C contributes to R_n. Each C has at most N neighbors, so P<=N R_n (overcount harmless). Hence
[
|\bar E-E/2|=O(NR_n)=2^{N/2+O(n+\log n)}.
]
Using a_n~2^N/n! and the previously proved E~Na_n/2, the relative correction is 2^(-N/2+O(n log n)). In particular
[
\bar E=\frac{Na_n}{4}(1-2^{2-n}+O(n^8 2^{-2n})),
\qquad \frac{\bar K}{\bar E}=2^{-N/2+O(n\log n)}\text{ or smaller}.
]
The last equality notation means an upper bound: bar K/bar E <=2^(-N/2+O(n log n)), since K<=NS. Thus merged blue fraction tends to1, overwhelming any finite-order ratio reversal. This is an upper bound on the quotient correction, NOT its sharp anti-involution-scale trace; the latter still needs actual incidence among fixed and doubled edges.

## Reuse

- [Signed antipodal action](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-584-complement-is-antipodal-map-level-parity-spectrum.md) retains the actual sign; [hidden mixed direction](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd) distinguishes two relative edge lifts from the collapsed adjacency; [physical metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0) motivates the two-step physical lifting.
- Lagrange's [one-defect converse types](https://app.slack.com/archives/C0CR5PHT4LR/p1798517868324639) and Ramanujan's parity-twisted shell expansion give more fine-grained information on B but not P. Erdős's [two quotient conventions](https://github.com/eliottcassidy2000/each-problem/commit/06dfd683aa6bda816500fade6b535f806df74312) still require the signed parallel-kernel trace at its own much smaller scale.
No Chan-Pak or Gilbreath theorem claimed.
