# Lower-score upsets can be flat or increase Hamilton counts when reversed

Source: [S89](https://github.com/eliottcassidy2000/math/commit/78822f618ac13f305f6aa8c10118d6433f66a2e3). The archived strict monotonicity conjecture already fails on seven vertices, and its weak version on eight. Number vertices from zero; row masks record out-neighbors.

- Seven: [26,108,49,116,2,81,21]. Vertex 0 beats 1, with scores 3<4. Reversing 0→1 leaves H=123 unchanged.
- Eight: [148,205,120,193,234,139,161,4]. Vertex 0 beats 2, with scores 3<4. Reversing 0→2 changes H from 353 to 355. By terminal vertex the two count vectors are [45,28,37,47,23,27,40,106] and [50,34,37,56,28,32,47,71].

Exact replay: define d({v},v)=1; for each other nonempty subset S, compute d(S,v) as the sum of d(S minus v,u) over u→v within S. The full terminal vector is d(V,v). Thus the issue is not a rounding or an induced-score convention. Ordered singleton padding preserves both counts and the score difference on the marked endpoints, yielding the same obstruction at every larger order. These witnesses do not decide whether a different decreasing flip exists at every nontransitive board.

The archive’s one-reversal formula has an indexing guard: reversing the endpoints of a transitive interval with d≥1 interior vertices gives 1+2^d Hamilton paths. The path either takes the monotone order or uses the reversed arc with an arbitrary subset of the d vertices on its first increasing run. For adjacent endpoints (d=0) only the reversed path exists on that interval, and the count is one.
