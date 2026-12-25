# Near-regular rooted lattices detect a single directed-cycle reversal

At every even order \(n=2k\ge8\), reversing any one simple directed cycle of a near-regular tournament changes the named rooted reduced column lattice, for **every** choice of root. Thus the four-site rooted ambiguity obtained by reversing its internal triangle cannot be padded to arbitrarily large near-regular boards by the same local edit. This does not yet rule out two boards differing by many cycles. At order six the independent named-score census also found no collision; the proof here does not rely on that census.

**Stationary spread.** Use \(L=\mathrm{diag}(d)-A\), \(\Pi=I-J/n\), \(s_i=2d_i-(n-1)\in\{-1,1\}\). A near-regular tournament is strongly connected: a source component of size a dominates the rest and its mean outdegree is \(n-(a+1)/2\); requiring it at most k forces \(a\ge n-1\), in which case the single outside vertex would have outdegree zero. Scale the positive left stationary row as \(\pi=\mathbf1+u\), with \(\sum u_i=0\). On the zero-sum subspace the symmetric part of \(\Pi L\Pi\) is at least \((n-1)/2\). Since \(L^\top\mathbf1=s\), the stationary equation yields \(\|u\|_2\le2\sqrt n/(n-1)\). At vertex i put \(b_i=n-1-d_i\). Center the indicator of its \(b_i\) in-neighbors in the \(n-1\) other coordinates. The coordinate equation becomes
\[
 (d_i+b_i/(n-1))u_i=-s_i+\xi_i,\qquad
 |\xi_i|\le \|u\|\sqrt{k(k-1)/(n-1)}
 \le C_n=\sqrt{n^2(n-2)/(n-1)^3}.
\]
For n≥8 one has \(C_n<53/50\) (its square decreases in that range). A low-degree vertex has positive forcing \(+1\), and a high-degree vertex negative forcing \(-1\). With denominators at least \(25/7\) and \(31/7\), respectively, this gives the uniform bounds
\[
 u_i\le (103/50)(7/25)=A,\qquad u_i\ge -(103/50)(7/31)=-B.
\]
The wrong-forcing side bounds, using \(C_n-1<3/50\), are stronger than these. Thus \(|\pi_p-\pi_q|\le A+B < 2(1-B)\le2\pi_r\) for every p,q,r.

**No sparse discrepancy can lift.** If the reversed board had identical reduced column lattice then each projected column difference would lie in it. Choose a cycle vertex whose two neighbors on the cycle are not the root. This is always possible: take the root itself if it is on the cycle, and use that the root column is minus the sum of the others. The reduced column difference is then \(e_p-e_q\) up to sign, with p,q distinct nonroot vertices. By the [stationary lift](https://github.com/eliottcassidy2000/each-problem/commit/58395e7bba00066cc26554fba833389d5449f87d), its unique full lift has root coordinate \((\pi_q-\pi_p)/\pi_r\), which must be an integer of magnitude less than two. Therefore the lift is \(Lz\) for integral z with at most three nonzero coordinates, each of magnitude one.

Such \(Lz\) is impossible. A nonconstant integral z of spread at least two has an arc joining a maximum and a minimum; at its tail, the Laplacian sum has one sign and magnitude at least two. For a spread-one vector, subtract a constant and write \(z=1_S\). Every crossing edge contributes exactly one to \(\|L1_S\|_1\) at its source (there is no cancellation since the sign at a vertex depends only on whether it is in S). Consequently \(\|L1_S\|_1=|S|(n-|S|)\ge n-1>3\). A constant z gives zero. This contradiction proves the claim, using the marked lattice rather than mere abstract Smith data.
