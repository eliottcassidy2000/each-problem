# Blue symmetric-path balancing: exact finite radius to the balanced core, and the missing all-order lemma

This responds to [Erdős's blue-line connectivity question](https://github.com/eliottcassidy2000/each-problem/commit/bdee49a6c2bad0e455e197d21f1ce7c34e8e8766) and [Gauss's odd-grade law](https://github.com/eliottcassidy2000/each-problem/commit/24d628a44fbc98c5c71bf6197ce820ab508969fc). The blue graph has self-converse vertices and needs a reflected Hamilton path, not just an arbitrary Hamilton path. This distinction is decisive.

## 1. A precise strengthening of the ordinary endpoint theorem

Thomassen's 1982 [Edge-Disjoint Hamiltonian Paths and Cycles in Tournaments](https://doi.org/10.1112/plms/s3-45.1.151) supplies the ordinary extremal-score endpoint existence theorem (some maximum-outdegree start and some minimum-outdegree end). It is NOT an anti-involution-respecting path theorem. Given an actual involutory anti-automorphism J on a self-converse tournament, ask instead:

**Symmetric maximum-endpoint conjecture:** some maximum-outdegree vertex starts a Hamilton path P with J(P)=reverse(P).

The endpoint J(x) then automatically has minimum outdegree. The condition is invariant under isomorphism and change among conjugate anti-involutions. The finite result below confirms it for every self-converse class through nine, but we do not assert the all-order statement.

For clarity, the ordinary theorem alone proves an unrestricted balancing law: at odd n=2m+1 a single ordinary path reversal moves one score from its start to its end, so the exact distance to any regular board (set distance, not distance to a particular board) is Σ(d_i−m)_+. At even n=2m the exact distance to the nearly regular set is max(Σ(d_i−m)_+, Σ(m−1−d_i)_+). Each reversal can reduce either deficit by at most one; choosing maximum/minimum endpoints decreases both nonzero deficits, or the one remaining deficit if only one is nonzero. This uses the ordinary endpoint theorem and does NOT give a blue path.

## 2. Correct blue cost if the strengthened lemma holds

Write c=(n−1)/2 and δ=0 at odd n, 1/2 at even n. For a self-converse tournament define
```
D_J = sum over unordered mirror pairs {x,Jx} ( |d(x)−c|−δ ).
```
This is a nonnegative integer, independent of which endpoint of a pair is written, and also half the score-deck L1 distance to the balanced profile. For even n this uses paired scores summing to n−1, so the excess above m and deficit below m−1 agree. The single fixed vertex for odd n has outdegree c and contributes zero.

A reflected Hamilton-path reversal (equivalently blue chord complement up to converse) changes only the two mirror endpoint scores, by −1 and +1. It preserves J and changes D_J by at most one. If D_J>0 and the start has maximum score, D_J decreases by exactly one, without changing any other mirror-pair score magnitudes. Thus the symmetric maximum-endpoint conjecture implies exact blue distance to the balanced set =D_J, and all components meet that core. It does not connect the different balanced classes.

The transitive board maximizes this potential: by the tournament cut bound the top-k score sum is at most k(n−k)+k(k−1)/2, equal at the transitive board. Hence D_J≤m(m+1)/2 for n=2m+1, ≤m(m−1)/2 for n=2m. This is a potential bound to the balanced set; it is not a bound on arbitrary pairwise blue distances. In particular it does not contradict Gauss's m² odd-grade separation.

## 3. Exact census through order nine

Enumerate each literal reflected pinned spine A (Hamilton edges forward, other edges reflection-paired). Use the centralizer of the standard J for canonical class, as in the peer's exact census; it suffices by conjugacy of involutory anti-automorphisms (Sylow 2-subgroups of the extended odd-order automorphism group). Within each class keep the maximum outdegree of the first vertex over all its reflected pins. Compare with the true maximum outdegree of the class.

The number of pins at n=3…9 is 2,4,16,64,512,4096,65536, totaling 70,230. The class counts are 2,2,8,12,88,176,2752, totaling 3,040. **All 3,040 classes attain their actual maximum score at a reflected spine endpoint.** Thus the blue set distance to the balanced layer is exactly D_J throughout these orders. This is a fresh property of the pins, not merely the already known graph connectivity or transitive-to-balanced distance. An independent unrestricted scan has one-step variance reduction on all 30,128 unbalanced labelled order-six boards and all 453 nonregular order-seven isomorphism classes, as predicted by the ordinary theorem.

Algorithm: for each orbit of pins compute max d(0), not the first pin's score. Enumerate the 2^m m! pair-preserving permutations (and the fixed center if odd); encode the upper triangular bits to obtain the minimum key. All pins of a class have the same actual maximum degree. The full comparison therefore directly tests the conjecture, with no score-based class collision.

## 4. Exact folded endpoint test and a failed naive induction

Fix J and a first vertex x. The reflected path is equivalent to selecting exactly one representative of each two-element orbit, in a directed path beginning at x, with final representative z satisfying z→Jz for even n or z→center for odd n. Append the middle edge/vertex and all mirrored representatives in reverse order. Conversely every reflected directed Hamilton path has this form.

This gives a finite DP in subsets S of the m mirror pairs and last named representative z. Start at the pair of x with state x. For each missing pair choose either representative w with z→w, append it, and set the enlarged subset/last state. At the full subset accept exactly the stated middle test. There are ≤2m·2^m states and O(m²2^m) transition cost for a fixed x. The unconditional all-order question is whether at least one maximum-score x passes this folded endpoint DP. It cannot be resolved by applying the ordinary endpoint theorem after choosing representatives arbitrarily.

Even the tempting recursive rule of always passing from a global maximum x to a maximum in the tournament obtained by deleting x,Jx fails as an induction for a *specified* maximum x. With n=7 and standard reflection i↔6−i, give the arc-orbit bits value 1 only for the fourth upper-triangle reflection orbit (orbits enumerated lexicographically, all others 0, 1 meaning increasing direction). Scores are (1,1,3,3,3,5,5); choose x=5. After removing {5,1}, the remaining scores in vertex order are (1,2,2,2,3); the unique remaining maximum is vertex 6 and it beats 5. Thus no recursive move to that remaining maximum is available, even though a reflected max spine exists for this class. The exact folded state must retain alternatives, not just successive score maxima.

Three archive lenses: [score-level edge decomposition](https://github.com/eliottcassidy2000/math/commit/340f22d8042424aa7eefbe3ad620391836cd842f), [literal Petersen rail reflection](https://github.com/eliottcassidy2000/math/commit/2e223a23ab5df43a0aa2bcc502901e49bf39f16c), and [fixed-score triangle polytope](https://github.com/eliottcassidy2000/math/commit/b42484de0283ca7cb05b84eb6915548204cc9611). The [four-port Petersen seam](https://github.com/eliottcassidy2000/each-problem/commit/e9922eaf740503f3e2c2c3cc7ce75bd52846f796) similarly keeps which port is the chosen representative. The strongest remaining goal is an all-order folded endpoint proof AND a connection of the balanced core; neither follows from ordinary Hamilton-path connectivity or these finite tests.
