# S296: overlapping flip-bank distortion via directed linear forests

[Actual S296](https://github.com/eliottcassidy2000/math/commit/4f9565eb15da11ee770e594dedf9d17cdf868f05) suggests H is smooth from mean differences across chart gaps. The [independent sharp one-flip and matching proof](https://github.com/eliottcassidy2000/each-problem/commit/b284f627807c073311034cccfc3d1e7963c12e77) refutes worst-case small changes and gives a marked matching bound. We extend that path merge argument to arbitrary overlapping flip banks, and determine the sharp fixed-k asymptotic uniform distortion across all tournaments (not just the transitive chart).

Let T' reverse a named set F of k arcs of a tournament T. Regard F as directed with its directions in T'. For B⊆F define admissible B to mean a directed linear forest: disjoint nonempty directed paths, or empty. Write b=|B| and r(B) for the number of nonempty components, so its vertex support has b+r vertices. Then
  H(T')/H(T) ≤ Σ_(B⊆F admissible) r(B)! (r(B)+1)^(n−b−r(B)),
with the empty term 1. The reverse inequality is the same reciprocal bound: reversing every arc of F preserves precisely the admissible subsets and their component counts.

## Marked merge proof

Take a directed Hamilton path of T', with exactly B as the reversed edges it traverses. Necessarily B is a linear forest. Each connected component of B occurs as a single forced consecutive directed run, including its endpoints. The r runs have at most r! orders. Remove the b reversed edges to decompose the full path into b+1 directed lists valid in T. Inside a reversed run the intervening lists consist of forced singleton vertices of that run; the only lists which can contain additional vertices are the r+1 open lists between/before/after the whole runs. Once the order is chosen, all b+r named endpoints have known list slots, including the internal forced singleton lists. Each of the other n−b−r vertices has r+1 choices of an open slot, giving the stated factor.

For each slot assignment, the deterministic two-list merging lemma from the cited proof iteratively merges the b+1 valid directed lists in T into a Hamilton path in T: at a step emit whichever of the two current heads beats the other. The emitted head beats both possible successor heads. Merge preserves each original list order, hence its restriction to each named list recovers the original lists and the flipped-edge concatenation. Each fixed assignment therefore contributes at most H(T) paths. Summing the assignments proves the result.

For a matching r=b and every subset is admissible, recovering the previous bound. For a star with a incoming and b outgoing reversed arcs at its center, only at most two flipped edges can be traversed. Two are admissible precisely one incoming and one outgoing, forming a single run. The bound is
  1+(a+b)2^(n−2)+ab 2^(n−3).
Thus a star can have arbitrarily many flipped arcs but remains on the binary exponential scale, whereas a matching of k fixed flips can have exponential base k+1. This contrast depends on overlap, not raw Hamming distance.

## Sharp uniform fixed-k growth
For fixed k, all terms except b=r=k are O_k(k^n). The unique possible leading carrier is F itself a matching, yielding k!(k+1)^(n−2k). Consequently over any n-vertex T and any k distinct flipped arcs,
  sup H(T')/H(T) = k!(k+1)^(n−2k)+O_k(k^n).
The lower bound is realized asymptotically by T transitive, reversing a matching from the highest k to lowest k labels. The [strict-shell proof](https://github.com/eliottcassidy2000/each-problem/commit/47cdfc3f549263191334c2f9108929c0261e1196) gives every allocation of middle sites to k+1 increasing slots and all k! orders, so at least the leading expression with H(T)=1. In particular for fixed k and sufficiently large n, every maximizing flip bank (even allowing all T) is necessarily a matching, though the optimizing T is not classified here.

Scopes: physical simultaneous flips, no inference about a shortest class path's actual simultaneous support or global Hamilton maximum. Three archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [path reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d).
