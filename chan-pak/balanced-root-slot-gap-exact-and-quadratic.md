# Balanced root returns have a quadratic adjacent-slot gap

Assume the hypotheses of the [inshore score law](https://github.com/eliottcassidy2000/each-problem/commit/6cddc9ca2e8f253d55db9d4410ff75a77274a0a2) and let m=r. Let X denote the O→I crossing board and M_r its number of perfect matchings. With the notation B_w there, the exact answer is
\[
 {a_r\over a_{r+1}}
 =2+r-\frac{|X|}{r}
  +\frac{\sum_{w\in I}(1+d^-_I(w))B_w}{r M_r}.
\]
In particular,
\[
 a_r\ \ge\left(2+\frac{(r+1)(r+2)}6\right)a_{r+1}.
\]
No nesting assumption is required.

With r−1 ordinary excursions a matching has just one unused outshore site p and one spare inshore site w. The prefix-with-O and suffix-with-O cases both occur exactly when p→w, closing the perfect matching. Equivalently delete the first or last root slot from a top word; its prefix and suffix were empty because all outshore sites are matched at the top. So these two disjoint sectors each count \(a_{r+1}=P r!M_r\). The singleton prefix and adjacent-I sectors together count P(r−1)!Σ_w(1+d⁻(w))B_w by the inshore score law. The sole remaining possibility is a split double-I excursion of the form q→v→p→w, with p alone in its second outshore run. This requires p→w and v→p; it is again indexed by an exact perfect matching (restoring p→w), a choice of row p, and a choice of a matched inshore label v other than w that beats p. There are r−deg_X(p) such labels, so the count is P(r−1)!M_r(r²−|X|). Division proves the formula.

For a fixed perfect matching, delete each of its r edges in turn. These r partial matchings are independent witnesses in the B weights: on any fixed deleted column, the unique leftover outshore site determines the full matching. If the deleted row is i in the transitive order, its assignment weight is 1 plus the number of later matched endpoints, hence r+1−i. As i ranges, the new weights run from r down to 1. The singleton prefix plus direct double-inshore contribution for that full matching is therefore at least
\[
 \sum_{i=1}^r i(r+1-i)=r(r+1)(r+2)/6.
\]
Indeed the singleton terms add all weights, and for every unordered inshore pair the directed arc contributes the weight of its head, at least the lesser of its two weights. Orienting into the smaller weight realizes this per-matching minimum; different matchings need not agree on which orientation is minimal. Any noncompletable partial matching only adds. Add the two full top sectors and drop the nonnegative split-double term to obtain the bound. In particular the sought factor 3 is automatic even at r=1, with factor ≥4 at r=2 and ≥16/3 at r=3.

For a complete crossing board the exact ratio is \(2+(r+1)^2/4\): all partial matchings complete, each B_w/M_r=(r+1)/2 by symmetry, and there is no split-double sector. For comparison, a unique permutation crossing board gives minimum \(r+1+(r+1)(r+2)/6\) by the transitive inshore ordering into lower weights. These examples leave the sharp unconditional quadratic coefficient as a finite optimization question, not an exact Hamilton-count or Chan–Pak solution.
