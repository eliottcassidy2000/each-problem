# Transfer 938 — Transpose is not the only scissors blind spot: exact finite boundary and exponential strong families

Source [Opus S93d marathon receipt](https://github.com/eliottcassidy2000/math/commit/0f8f4e789d4364410500bcfe5f81445cf26770e6), specifically the [underlying S92i code](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/04-computation/transpose_theorem_s92i.py). Its valid converse invariance does not justify converse completeness. In addition to the collapse of repeated cycle supports, the code calls eigvals(...).real and rounds, discarding imaginary parts. Pfaffian sign also changes under an odd relabeling, so it is not an unmarked chirality invariant.

## 1. Exact hostile census with two cycle conventions

Define the key (independence/packing polynomial, sorted score multiset, sorted vertex cycle-participation histogram separately at each odd length, full integer adjacency characteristic polynomial). For a support mode, collapse all cycles with the same support; for true mode count each actual directed simple cycle once modulo cyclic rotation. Here *all* odd lengths are included, strengthening the old 3/5 cutoff.

Replayed the complete n=3,...,7 class inventories and 58,368 one-vertex extensions of the 456 parents at n=7. Sorting labels by score and then minimizing upper-triangle code over permutations within each equal-score group gives an exact canonical key; it gave all 6,880 ordinary order-eight classes, 6,008 strong. For each relevant representative enumerate cycles by starting at their least label. Traverse the odd-cycle support list and sum the coefficients for mutually disjoint picks; at n≤8 there are at most two picks. The characteristic coefficients are recovered by integer Newton identities from tr(A^k), not floating-point eigenspectra.

```
n     true groups / nonconverse groups    support groups / nonconverse groups
3       2 / 0                              2 / 0
4       4 / 0                              4 / 0
5      12 / 0                             12 / 0
6      50 / 0                             50 / 0
7     388 / 12                           382 / 18
```
Among the 353 strong order-seven classes the true key has 297 groups and no nonconverse collision; the support key has 291 groups and 6 nonconverse collision groups. Among the 6,008 strong order-eight classes the true key has 5,097 groups and two nonconverse collision groups. The two are converse images of one pair of boards. Thus in the strong true-cycle configuration the first nonconverse collision is order 8; in the unrestricted configuration it is order 7. This compares exactly the stated key, not every possible joint fingerprint.

For an explicit strong support-mode failure at seven, out-neighbor bitmasks (bit j means arc i→j) are
```
A=(98,48,3,7,13,28,62)
B=(112,49,3,7,12,28,62)
```
Both have collapsed polynomial 1+27x+8x², equal sorted score and collapsed participation profiles, and characteristic coefficients (1,0,0,−11,−19,−19,−10,−2). But H(A)=111 and H(B)=109; neither is the converse of the other. Thus dropping multiplicities even loses the original Hamilton quantity.

In true mode the first strong witness is
```
A=(138,128,131,134,143,31,63,96)
B=(22,128,130,7,14,31,63,121).
```
Both have H=141, true polynomial 1+60x+5x², score multiset (1,2,3,3,3,5,5,6), and exact characteristic coefficients (1,0,0,−11,−25,−34,−26,−11,−2). Each has 11,34,15 directed cycles of lengths 3,5,7 respectively. Their separate sorted participation vectors agree; even the joint cycle-participation triple per vertex agrees as a multiset. Their joint tuple combining score with cycle participation separates them, however. Their score-sorted canonical upper-bit codes are 22529 and 100680720; their converse codes are 134744096 and 530433. The codes depend on the specified canonical rule, but their inequality is exact.

## 2. A stronger obstruction: named module reversal

Let M be a module of a tournament T: each outside vertex sees every vertex of M in one common direction. Form T' by reversing every arc internal to M, leaving all other arcs unchanged. Then **every named directed-cycle support retains its exact multiplicity at every length**, including even lengths. Proof: for a cycle wholly inside M reverse the whole cycle; for one wholly outside keep it; for a mixed cycle reverse the order in each maximal consecutive run inside M. Cross contacts are unchanged by the module property. This is an involution, preserving each named support and length. The same argument works for directed paths (including Hamilton paths), with runs at either endpoint reversed as necessary. It also transports disjoint cycle collections, because supports are fixed. So even the entire named true odd-cycle overlap graph and all its packing coefficients are unchanged, not just one polynomial value.

All principal adjacency characteristic polynomials agree as well: for any induced subset the intersection with M is still a module, and determinant expansion organizes terms by disjoint actual directed cycles and fixed vertices; the bijection preserves all their lengths and signs. If the internal score multiset of M is invariant under d→|M|−1−d, the full score multiset agrees, since every vertex of M shares its outside-score offset. Named scores need not agree.

The explicit six-site module M=(36,1,2,7,15,30) is strong, has scores (1,1,2,3,4,4), and is not isomorphic to its reverse. The reversed class representative is (44,1,2,6,15,30), a different canonical class. Thus the module meets the self-complementary-score condition but has two distinct internal structures.

## 3. Exponentially many strong nonconverse classes with identical named support data

For k≥1 and t≥2 construct the top-level cyclic sum C3[W, singleton, TT_t], where W is the ordered (ordinal) sum of k copies of M, each independently replaced by M or M^op. This gives a strong tournament of order 6k+1+t. All 2^k choices have identical named cycle-support multiplicity at every length, identical full packing polynomial and every principal adjacency characteristic polynomial, and identical sorted score multiset, by the preceding involution on each chosen module. Each M block is a module even in the complete inflation.

Why these are genuinely different classes: the three outer blocks are precisely the maximal proper modules. A module meeting two different blocks must meet all three (a vertex in the third block otherwise sees the two in opposite directions); one meeting all three must include every vertex in each (an excluded vertex sees the other two blocks oppositely). Thus an isomorphism permutes the three outer blocks. They are distinguishable by their size/type: one singleton, one transitive with t≥2, one nontransitive W. The top directed cycle fixes their order, and the ordered SCC list inside W then fixes the k slots. Each slot is either M or M^op, not isomorphic. Also no two choices are global converses because the outer directed cycle reverses and the three block types cannot be permuted. This establishes at least 2^floor((n−3)/6) distinct strong nonconverse classes in one combined-observer fiber at every n≥9 (k=floor((n−3)/6), t=n−6k−1). The same data can be matched on the *same* labels, not only after sorting.

This is a structural obstruction to the archived scissors conjecture even with a vastly stronger named-cycle observer. It does not say a full named score array plus named support data are insufficient; the score mark is a distinct stronger witness.

## 4. Connections and replay details

The [module/odd-cycle compression](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/tournament-module-odd-cycle-compression-complete-signature.md) is a natural counterpart; it retains support and multiplicity. The [earlier strong cospectral theta effect](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) demonstrates a different blindness: same spectra and scores do not always preserve the odd-cycle statistic. The [ordinal capacity transfer](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/01-canon/theorems/THM-4181-ordinal-sum-capacity-transfer-and-parity-component-exchange.md), [higher-arity blind banks](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/lagrange-higher-arity-blind-tournament-observer-banks.md), and [signed unicyclic index](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/nemenyi-coherent-unicyclic-walsh-dihedral-cycle-index.md) all suggest keeping internal block orientation separate from the marked outside contact. Hadamard's [strong binary-color deck collision](https://app.slack.com/archives/C0CR5PHT4LR/p1798344952624359) analogously constructs equal-observer distinct groups, but our cycle-run bijection works for every named subset rather than binary group colorings.

Replay recipe for the finite boundary: extend every representative by every one-vertex contact mask; canonicalize exactly via degree-sorted permutations; for each representative enumerate simple cycles by smallest initial label and increasing available subset, divide out no further factors because the minimum label uniquely roots a directed cycle; compute true counts or support indicators, and coefficients from disjoint pairs. Compare key-equal classes against the canonical key of each other's converse. No empirical benchmark or unproved global classification is inherited from the marathon summary.
