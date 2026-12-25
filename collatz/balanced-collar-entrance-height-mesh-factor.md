# Balanced collar entrance price: retain the mesh diameter

This refines the \(2^{T/2-O(1)}\) entrance-height bound from a two-interval rotation tower. It applies to a fixed balanced pair of expanding/contracting words, including the [Euclidean-reduced ghost collars](https://github.com/eliottcassidy2000/each-problem/commit/46abe4b05dfe44b5d14ade8fa264f3a6653d21fa), not to arbitrary Collatz orbits.

Write \(\alpha=\log_2 e>0,\ \beta=-\log_2 c>0\), \(J=\alpha+\beta\), and \(D\) for the larger of the two macro lengths. The greedy schedule rotates its base phase by \(\alpha\bmod J\). Each of the two phase intervals is copied into one level per internal offset. Let \(d_0\) be the sum of the macro lengths. The partition marking the physical level at each of the next \(L\) steps has at most \(d_0+L-1\) cells: only the cut deciding the next letter has a new interior preimage among the two top transitions, and each further pullback of it introduces at most one cut in the bijective tower. Half-open cells give a deterministic convention. This bound concerns marked level itineraries, which determine the literal parity bits.

Let \(\delta_L\) be the largest diameter in base-phase coordinates of such a refined cell. It tends to zero. More explicitly, if \(q\) is any convergent denominator of \(\alpha/J\) with \(qD+1\le L\), then \(\delta_L\le3J/q\). On each initial level the first \(L\) observations mark at least the next \(q\) macro choices. Their partition cuts are successive translates of the base threshold under the inverse rotation. The \(q\) orbit points differ from a translate of the rational \(q\)-grid by at most \(J/q_{\rm next}\) pointwise around the circle, since \(|\alpha/J-p/q|<1/(q q_{\rm next})\). Their maximum circular gap is therefore at most \(J/q+2J/q_{\rm next}\). Intersecting these cuts with the initial level cannot enlarge the gap.

Consider a fresh physical collar prefix of \(T\) steps starting at \(x_0\). Let \(S_i\) be its homogeneous multiplier through step \(i\). Strict clearance and the bounded tower give \(1\le S_i\le K\) for a constant depending only on the two words. Unrolling the shortcut map gives \(x_i=S_ix_0+B_i\) with \(0\le B_i\le KT/2\); each additive source is at most \(1/2\) before multiplication by a suffix whose multiplier is at most \(K\). At a fixed level the multiplier is the internal prefix multiplier times \(2^\phi\), with base phase \(\phi\). For two entrances in one refined cell the mean value theorem therefore gives
\[
 |S_i-S_j|\le K(\log 2)\,\delta_L.
\]

Set \(L=\lfloor (T+1-d_0)/2\rfloor\) for large \(T\). There are \(T-L+1>d_0+L-1\) possible entrances to a complete \(L\)-factor. Two entrances occupy the same marked cell. They are different integer states by freshness, but have the same length-\(L\) parity word, hence differ by a nonzero multiple of \(2^L\). Keeping their phase proximity rather than bounding each state separately yields
\[
x_0\ \ge\ \frac{2^L/K-T/2}{(\log 2)\delta_L}.
\]
Thus the previous exponential lower bound gains an unbounded multiplicative factor, at least a constant times the last such continued-fraction denominator \(q\). No claim that \(q\) is of order \(L\) for these specific rotations is needed. At bounded type this method would gain a linear factor, but bounded type is not assumed. The exponent is still one-half; the new term is the mesh resolution, which the literal congruence sees even after the factor-count argument has found its repeated cell.
