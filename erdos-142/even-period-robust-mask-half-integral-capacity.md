# Every even upper period has the same normalized robust carry capacity

The [two-state even-seam gain](https://github.com/eliottcassidy2000/each-problem/commit/b60a304d81a33aa23d07ecad9a1c4fe47dc0ec4d) extends exactly to *every* even upper period, at every lower modulus. Let \(A\subseteq[0,m)\) be linearly 3-AP-free. For \(D\subseteq A\), form the endpoint graph of wrapped triples \(x+z-2y=\pm m\) wholly inside \(D\). Its edge is \(\{x,z\}\); loops are included for repeated lower endpoints. Let \(E(D)\) be the set of sites incident to at least one edge. Write \(F_A(Q)\) for the largest total size of upper residue masks modulo \(Q\) that work on **every** linearly AP-free upper carrier. Then for even \(Q\),
\[
 F_A(Q)=\frac Q2\,\max_{D\subseteq A}\big(2|D|-|E(D)|\big).
\]
For odd \(Q\) the right hand side remains an upper bound but the proof of attainment does not carry over. At an odd lower seam the previous [all-period cyclic maximum](https://github.com/eliottcassidy2000/each-problem/commit/02a1d3817a036d2b4f331fe211a4401353eebfe0) already closes that separate case.

## Only the supported endpoint graph is needed for the bound

Start with any robust masks, let \(D\) be their positive support, and set \(w_x=|S_x|/Q\). If \(x,y,z\in D\) is a wrapped triple, pick any permitted upper middle residue \(b\in S_y\). The endpoint sets \(S_x\) and \(2b\mp1-S_z\) must be disjoint. Otherwise there is a modular witness, realizable on three distinct nonnegative upper integers with the literal discrepancy \(\mp1\): fix a sufficiently large middle lift, choose one endpoint lift a bounded distance away avoiding coincidences, and solve for the other endpoint. These three actual upper integers form no AP, including with another point serving as center (that would require a nonzero multiple of 3 to equal \(1\) or \(-1\)). Thus
\[
  w_x+w_z\le1
\]
on every edge, including \(2w_x\le1\) on each loop.

On this fixed graph maximize \(\sum_{x\in D}v_x\) subject to \(0\le v_x\le1\), \(v_x+v_z\le1\) on edges, and \(2v_x\le1\) on loops. An optimal vertex has coordinates in \(\{0,1/2,1\}\). Here is a direct proof. The strict-fractional vertices and their tight edges form a graph. A component with a tight loop or tight odd cycle forces value \(1/2\) everywhere in that component. A bipartite component without a tight loop can be perturbed in opposite directions on its shores; this preserves all tight equations and, for a sufficiently small perturbation of either sign, all inequalities. A tight edge cannot join a fractional vertex to a 0 or 1 vertex, so the perturbation violates no other tight equation. This contradicts extremality.

Let \(D'\subseteq D\) be the nonzero support of this optimal vertex. A label on a wrapped endpoint edge of \(D'\) cannot have weight 1, since the opposite endpoint has positive weight. Every wrapped edge on \(D'\) is an edge of the original graph on \(D\). Thus the original mask weight is at most the optimal graph weight, which is at most \(|D'|-|E(D')|/2\). Taking the maximum over supports gives the upper bound for all \(Q\).

For even \(Q\), attain it by allowing *every even upper residue* on every endpoint in \(E(D)\), all upper residues on \(D\setminus E(D)\), and none outside \(D\). A wrap would require an odd endpoint sum, impossible for two even upper endpoints. A nonwrap would force an ordinary AP in the lower digits, or a nontrivial AP in one upper fiber. This construction is literal for every AP-free upper carrier.

Consequently the \(9:8\) witness at lower modulus 16 is sharp for **all even upper periods** on that carrier: exactly \(9Q/2\), not just a lower bound. In particular no additional binary digits or odd factors in an even mask period improve its normalized capacity. What the argument does not control is a mask tailored to the actual upper AP-free set, or whether this support optimization yields a gain on actual near-maximizers. Neither signed mean nor the fixed-length equivalent is established.

Archive comparisons: [tiling-level correspondence versus class-functional flips](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L24200-L24207) motivates retaining membership of a named endpoint when the scalar mask mass is reduced; [pinch templates with named endpoint owners](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47944-L47951) likewise keeps the pair responsible for each local inequality; [exact fiber-mixing stress test rather than a shadow classifier](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70320-L70327) distinguishes the all-period robust result from a test of literal upper-carrier occupancy.
