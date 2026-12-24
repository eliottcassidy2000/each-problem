# S315: exact directed grade lattice of odd blue lines

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session315_dyadic_pairing_20261113/PAIRED_SITES.md) gives a genuine paired-site model and a two-state grade polynomial. Its parity rule for odd blue edges strengthens to an exact signed integer transport, and yields a closed directed quotient metric.

Let n=2m+1, m≥2, C=binom(m,2). The canonical paired sites are (a_i,b_i), with a_i→b_i, and fixed center c. Write g=|E(G)| for the independent undirected graph coordinate and u=Σu_i for the center weight. The integers g,u are intrinsic under site permutation and choice of anti-involution up to conjugacy. Every grade in [0,C]×[0,m] occurs since the graph and center bits are independent. Orient a blue line from its closed endpoint to its open endpoint.

## Exact rank transport

Write sign 0 for tail a and sign 1 for head b in a signed half-path word, with first and last signs x and y. Closed means x=1. At odd order the twin orientation is unchanged and the final center bit flips. Equal consecutive signs toggle the A-edge only; a 0→1 switch loses one graph edge, a 1→0 switch gains one graph edge. Consequently
Δg = #{1→0}−#{0→1} = x−y,
Δu = 2y−1.
Thus for a closed-to-open line there are only two possibilities:
I: (g,u)→(g,u+1);
II: (g,u)→(g+1,u−1).

In particular rank r=2g+u is intrinsic and increases by exactly one on every directed blue line at odd order. Equivalently it is the sum of the canonical tails' outdegrees minus m+C, since tails contribute m twin wins, C internal wins, 2g cross wins and u center wins. The rank transport can also be seen directly from reversing a closed Hamilton path: the initial head loses one win and the terminal tail gains one. Therefore the entire class-level odd blue orientation is acyclic, even if the underlying blue graph has multiple components. Every directed path length is bounded by m², regardless of class-level multiplicities. No even-order assertion follows because the middle twin is regauged there.

## All grade edges and their exact instance multiplicities

From the source joint polynomial, with old g,u:
- I (Δg=0, Δu=+1) occurs iff 0≤g≤C, 0≤u<m.
- II (Δg=+1, Δu=−1) occurs iff 0≤g<C, 1≤u≤m.

For sufficiency use an all-head word for I, and a head word followed by a nonempty tail suffix for II, then choose the independent G and center bits to attain the prescribed grade. No construction needs a particular tournament class within that grade.

For completeness, the number of physical closed-dart line instances of type I from grade (g,u) is
binom(m−1,u) · 2^(C−m+1) Σ_(j≥0) binom(m−1,2j) 2^(2j) binom(C−2j,g−j).
For II it is
binom(m−1,u−1) · 2^(C−m+1) Σ_(j≥0) binom(m−1,2j+1) 2^(2j+1) binom(C−2j−1,g−j).
In these sums use only switch counts ≤m−1 and treat illegal binomial entries as zero. A sign word starting head has binom(m−1,s) placements of s switches. For I there are j losing and j gaining switches; for II, j losing and j+1 gaining switches. Hence j old G-bits are forced 1 and the rest of the switch bits are forced 0; the other C−s bits are free. Every switched pair and every nonadjacent pair has free A-orientation; the total number of these choices is 2^(C−m+1+s). At the last site the old center bit is 0 for I and 1 for II, explaining the two binomial center factors. The canonical half-word site order quotients site relabeling exactly as in the source. Each line has one closed dart, so there is no further divide-by-two factor.

## Directed grade reachability and the bounded walk formula

Map grade (g,u) to (g,h), h=g+u. Type I increases h by one, type II increases g by one. The domain is a finite strip g∈[0,C], h−g∈[0,m]. A directed path from (g,u) to (g′,u′) exists iff
g′≥g and h′≥h.
Necessity is immediate. For sufficiency let a=g′−g, b=h′−h. A path consists of a down-steps and b up-steps in the u-coordinate, starting u and ending u′=u+b−a in [0,m]. Whenever at u=0, an available up-step must exist unless done (otherwise the final coordinate would be negative); similarly at u=m a down-step must exist unless done. Choose a step away from a wall when needed, arbitrary allowed available step elsewhere. This preserves the final condition and terminates after a+b steps. Thus directed grade distance is a+b=2(g′−g)+u′−u; the maximum m² is attained on the quotient from (0,0) to (C,m). It is not claimed that an arbitrary successive grade path lifts to a single sequence of class-level edges.

The number of unweighted directed grade paths for these endpoints is the bounded ballot count
Σ_(j∈Z) [ binom(a+b,b+j(m+2)) − binom(a+b,b+u+1+j(m+2)) ].
This is the standard two-wall reflection formula: begin at u+1 on the integer interval 1,…,m+1, kill at 0 and m+2; periodically reflect the unrestricted walk kernel with alternating signs at those two walls. To verify directly, the displayed kernel has the one-step recurrence from Pascal, cancels at the two absorbing walls (reindex j), and gives the correct point mass at time zero. Only finitely many terms are nonzero. This counts grade sequences, not the products of multiplicities of actual line instances or actual class paths.

## Connections
- [S121 branchwise composition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S121.md): exact translation lives in a restricted physical grammar.
- [S150 path-cover transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S150.md): preserving the endpoint data matters before projecting.
- [S254 curvature alias](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S254.md): a parity observation can hide an exact signed increment.
- [Kaczynski's odd-clock allocation](https://github.com/eliottcassidy2000/each-problem/commit/b2b509d408c622ce52eb26d360683d3fd88819cf) keeps the actual alternating sign positions rather than pricing every position identically. Here alternating sign switches telescope to the two boundary signs, turning a parity condition into an exact two-coordinate directed walk. No Chan–Pak coverage, exact black wiring, or class-level directed saturation follows.
