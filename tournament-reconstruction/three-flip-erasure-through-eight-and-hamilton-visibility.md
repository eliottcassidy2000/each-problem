# Three-flip erasure test: no obstruction through eight sites, and the Hamilton support barrier

Follow-up to the [physical matching-erasure question](https://github.com/eliottcassidy2000/each-problem/commit/44e1fe27b4300fb340df38147315580500ac7870). On every tournament of order at most eight, if three disjoint bit flips each preserve the isomorphism class and all three pair flips preserve it, then the triple flip does too. This is a complete *finite census*, not an all-order theorem.

## Complete finite test

Represent each unordered pair by one bit in lexicographic order, 1 indicating the increasing arc. Generate representatives of order n by adding one vertex in every way to one representative of each class of order n−1, then deduplicate with this canonical form: sort the vertices by outdegree; within each equal-score block enumerate every permutation and keep the smallest resulting bit mask. This is an exact canonical form because any isomorphism preserves named outdegrees. Conversely any accepted equality is certified by an actual vertex permutation, not only a score match. The canonical masks use at most 28 bits here.

For every representative T, retain each edge e with endpoint outdegree difference one in its oriented direction and with canonical(T^e)=canonical(T). Enumerate triples of disjoint such edges. Reject the candidate if any pair of flips is nonisomorphic. Test the full triple on the survivors. The score prefilter is necessary by the cited erasure theorem; checking each representative suffices since an isomorphism transports the physical edges of a candidate.

Counts (order, tournament classes, disjoint pairs whose singles and double all preserve the class, bad proper-three-face corners):
```
2 1 0 0
3 2 0 0
4 4 2 0
5 12 6 0
6 56 26 0
7 456 120 0
8 6880 846 0
```
Order eight used actual Boolean 0/1 labeled masks and exhaustive canonicalization of all 456·128 extensions from order seven, not a random search. There is no minimal order claim beyond the exclusion through eight.

## General visibility barrier for a k-fold proper-face obstruction

Let M be k disjoint physical marks, and suppose that all proper-subset completions are isomorphic to T. The full mixed difference of any isomorphism invariant is then its value at the all-flipped corner minus its value at T: sum the constant values on all proper corners with alternating signs. For any invariant that counts induced types on at most 2k−1 vertices, every summand misses a marked edge, since M is a matching. Pairing the two assignments of that invisible mark makes the mixed difference zero. In particular a three-mark obstruction, if it exists, preserves the whole labeled-by-type induced deck through order five, not just scores.

For the Hamilton path invariant there is a distinct all-order support statement. Its multilinear expansion in signs is obtained by expanding the product of the n−1 factors (1±x_e)/2 for each permutation of the vertices. A monomial's support must be a disjoint union of unoriented paths. Every nonempty component must have even length, because reversing an odd component within the total ordering preserves its consecutive block and its monomial support but changes the coefficient's sign. This is an involutive cancellation in the expansion, not an assumption of independent path choices.

Any support containing r matching marks in the same path component has length at least 2r−1; if even, the length is at least 2r. A support containing all k marks therefore has degree at least 2k. In particular no such mixed Hamilton read is possible on n≤2k vertices. If all proper corners are isomorphic, H at the final corner must equal H(T) in that range. The visibility threshold is algebraically sharp: on 2k+1 vertices take the alternating matching along a spanning path of length 2k. The full path monomial has nonzero coefficient, since only the two directions of that path contribute and its length is even. The mixed polynomial in the remaining signs is therefore nonzero. This is not a realization of an actual proper-face obstruction: nonzero mixed interaction alone does not guarantee that every proper corner is isomorphic.

Atlas comparison: [exact versus noisy traces](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md) separates the actual object from the observer. The [three-move class census](https://github.com/eliottcassidy2000/each-problem/commit/8ea03f075e36711cf085a395b1d53f4d670ec1e7) similarly keeps the specific flipped names rather than just a scalar Hamilton or score count.
