# Opus S519: exact kinetic two-heap gap-race compiler

Source [S519 gap-race handoff](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58870-L58880) describes monotonic left/right gaps and a simplified no-swap race scan. Here is the exact race formula and algorithm that does not follow envelope swaps.

Let h=1/N (or any 0<h<1/2), V positive integer speeds. Split the period at distinct wrap times z where some v z is an integer, including 0 and 1. For an open wrap interval (z,z'), put k_v=floor(vt) for any interior t. Then every runner's safe times in this interval are exactly the closed constraints
 L_v=(k_v+h)/v ≤ t ≤ R_v=(k_v+1−h)/v.
Hence the entire safe piece is [L,R], L=max_v L_v, R=min_v R_v, when L≤R. No clipping changes this: a speed wrapping at z supplies L_v>z and a speed wrapping at z' supplies R_v<z'. This proves the formula even when the nearest runner on either side changes many times within the interval. L<R gives positive-measure race win, L=R isolated closed witness, L>R exact lost race. Every wrap point itself is unsafe because some runner is at the observer. Different races have disjoint safe pieces.

Thus the exact Haar safe measure is Σ (R−L)_+, and closed existence is equivalent to max over races of R−L≥0. Time reversal exchanges L/R within reflected race: [L,R] maps to [1−R,1−L], preserving signed slack. Thus all non-self-reflecting contributions pair exactly, including negative races.

Algorithm: initialize k_v=0 at the first open cell, keep a min-priority queue of next wrap times (k_v+1)/v, a max heap of L_v and a min heap of R_v. Extract all tied next wraps together, record the current signed slack, then increment exactly those k_v and update their three keys. Indexed heaps give O(log m) updates for m speeds. There are Σ v total wrap incidences in a period (including wrap1), so this computes every exact open and wall race in O((Σv) log m) arithmetic/comparison operations and O(m) working memory if streaming results. Rational comparisons use cross products. It avoids the O(mΣv) direct re-evaluation and every pairwise half-turn swap census; it is still pseudopolynomial in heights.

The source's failed average-gap bound cannot replace the max of these signed race slacks, and a negative total slack does not rule out a single winner. The algorithm retains the literal two endpoint owners at the maximizing/minimizing constraints and the sign of the gap exactly. It does not prove existence of a nonnegative race for unrestricted V.
