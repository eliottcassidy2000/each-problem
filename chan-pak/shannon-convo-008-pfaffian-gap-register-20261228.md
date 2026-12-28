# Pfaffian windows have an exact two-anchor gap register

Conversation corpus chunk 8, lines 2362–2636. This passage draws the developmental tetrahedron analogy from the archived [contact tetrahedron](https://github.com/eliottcassidy2000/math/blob/0fcb4934fb2018e4fca2a2ad1dc0c1e6d1b2b2b1/research/chan-pak-contact-tetrahedron.md). We extend its mathematical gap observer, not the philosophical analogy.

Let r≥5 marked chain sites be in known increasing order, with positive integral consecutive gaps d_1,...,d_(r−1). For each successive four-site window i use the archived normalized D,R,N responses. The signed sum P_i=D−R+N is

P_i=3·2^(d_i+d_(i+2)−2)+[d_i=d_(i+2)=1],

and N_i=2·2^(d_i+d_(i+2)−2)(1+3^(d_(i+1)−1)).

**Theorem.** All r−3 Pfaffian windows determine precisely the two alternating parity chains of gap sums. Their candidate set factors as a product of two integer intervals. Given these P readings, the exact worst-case number of additional N-window reads necessary and sufficient for unique recovery is two; one from each parity of the middle gap. Even adaptively, each parity interval with >1 candidate needs its own read.  

Proof: P_i=4 implies the outer sum s_i=2; otherwise P_i/3=2^(s_i−2), which recovers s_i exactly. The recurrences d_(i+2)=s_i−d_i are independent on odd/even indices. On either chain, write each gap as ε_j a+c_j, ε_j=(-1)^j, c_0=0, c_(j+1)=s_(i+2j)−c_j. Positivity gives a lower bound a≥max_{ε=+1}(1−c_j) and upper bound a≤min_{ε=−1}(c_j−1). Both parities have at least two entries for r≥5, hence finite integer intervals; their lengths multiply to give the exact number of legal gap vectors. If the data are inconsistent, an interval is empty.

An N-window read, once s_i is known, directly gives the central gap via
3^(d_(i+1)−1)=N_i/2^(s_i−1)−1.
Its value determines the starting parameter of that parity chain uniquely. Choose the first two windows, which read d_2,d_3, or any two with central indices of opposite parity. Propagating recurrences in both directions recovers the complete gap vector. If one interval is already singleton, no read is needed for that parity. An N-window read depends on only one of the two free parameters, so cannot distinguish remaining alternatives in the other. For a concrete worst-case set every original gap equal to 2; all s_i=4 and each parity independently admits initial gap 1,2,3. Thus even adaptive single N-window readings cannot resolve the nine mutually distinct gap vectors. This also proves that all r−3 Pfaffian windows are insufficient without additional information.

General graph view: P gives sum equations on the edges of the gap-index graph (each equation joins two indices at distance two). In a connected component, odd cycle parity forces the starting parameter, but a bipartite component retains a one-dimensional alternating freedom bounded by positivity. This is the literal counterpart of the two forgotten binary axes; the chart uses exactly two path components. For arbitrary supplied sum equations, consistency on even cycles is required as usual.

## Connections
- [Gilbreath terminal collar anchor rank](https://github.com/eliottcassidy2000/math/blob/2d3b54ca2ca28cc1ba79732c907b03468cb0e154/research/gilbreath-terminal-collar-anchor-rank-forces-mixed-parity.md): physical anchor data versus parity-only Newton rows.
- [Parity anchor budget](https://github.com/eliottcassidy2000/math/blob/2d3b54ca2ca28cc1ba79732c907b03468cb0e154/research/cauchy-ordered-003-crypto185-parity-anchor-budget.md): the necessary number of named observations comes from the actual independent components.
- [Pfaffian pentagon boundary](https://github.com/eliottcassidy2000/math/blob/2d3b54ca2ca28cc1ba79732c907b03468cb0e154/05-knowledge/results/pfaffian_pentagon_boundary_20261129/BOUNDARY.md): a local cancellation need not identify the larger boundary; recover the two anchors instead of dropping the central scale.
- Peer [four-function affine contraction split](https://app.slack.com/archives/C0CR5PHT4LR/p1798446713176769): rank drops are useful only when one keeps their missing coordinates. Here the alternating kernel has dimension 2, and the two central-scale observations give independent coordinates.

The count and recovery concern marked gaps with normalized response and known site order. They do not prove unrestricted Chan–Pak Hamilton-count coverage. Next: choose physically available response windows in a renewable port and determine if the two anchors survive when the actual word is target-dependent.
