# Marked simple paths versus regular GLMY walks through length five

Source: [kind-pasteur S41](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-095-from-kind-pasteur-2026-03-08-kind-pasteur-s41-thm-100-arc.md), actual broadcast and THM-100/285 read. Its arc-flip identity describes vertex-distinct paths, not the allowed regular GLMY basis. This distinction is important independently of the [relative-H2 gap audit](https://github.com/eliottcassidy2000/each-problem/commit/c6ee89a370a65845be09824738fe56f76b05348b).

## Theorem: exact path/packing transform

Let P_j count directed paths of j edges on distinct vertices, W_j count all directed walks of j edges (adjacent repeats are impossible), and c_l count unrooted simple directed l-cycles. Set P_{-1}=1. Let a_s be the sum of 2^{#cycles} over collections of pairwise vertex-disjoint nontrivial odd directed cycles whose union has s vertices; a_0=1. By the Grinberg–Stanley [Redei–Berge expansion](https://arxiv.org/abs/2307.05569), specializing to one color and summing over all induced k-cards gives
 P_{k-1}=sum_{s<=k} binom(n-s,k-s) a_s.
Indeed a fixed packing is supported on exactly binom(n-s,k-s) such cards. Consequently if F(z)=sum_{k=0}^n P_{k-1}z^k and A(z)=sum_{s=0}^n a_s z^s, then F(z)=(1+z)^n A(z/(1+z)), and A(x)=(1-x)^n F(x/(1-x)). This is exact over Z; it recovers the aggregate weighted packing coefficient by triangular inversion, not the partition by individual cycle lengths. In particular
 P2=binom(n,3)+2c3;
 P3=binom(n,4)+2(n-3)c3;
 P4=binom(n,5)+2binom(n-3,2)c3+2c5;
 P5=binom(n,6)+2binom(n-3,3)c3+2(n-5)c5+4d_2,
where d_2 counts unordered disjoint pairs of directed triangles. Binomial coefficients outside range are zero, and terms with nonexistent cycles vanish.

For the reversal of u->v with original scores d_u,d_v, the score formula c3=binom(n,3)-sum binom(d_i,2) yields delta c3=d_u-d_v-1. Thus S41's identity delta P3=(n-3)delta P2 is correct for simple paths; the next difference is delta P4=binom(n-3,2)delta P2+2delta c5.

## Theorem: regular walks

Let B be the zero/one adjacency matrix, d_u=outdegree, i_u=n-1-d_u. For any u->v define tau_uv=(B^2)_{vu}, pi_uv=(B^2)_{uv}. Let t_u count directed triangles through u, and r_u^+=sum_v (B^2)_{uv}, r_u^-=sum_v (B^2)_{vu}. Then
 W2=P2,
 W3=P3+3c3,
 W4=P4+3(n-2)c3+4c4,
 W5=P5+sum_u t_u(r_u^++r_u^-+i_u d_u)-3(n-2)c3
          +4(n-2)c4+5c5-sum_{u->v}(tau_uv^2+2tau_uv pi_uv).

Proof: repeated visits must be separated by at least three clocks. For three edges the sole possibility is a closed triangle. For four edges the two possible triangle repeats are (0,3),(1,4), with union count 3(n-1)c3-3c3; the closed quadrangle (0,4) is disjoint. For five edges call the six equality events A=(0,3), B'=(1,4), C=(2,5), D=(0,4), E=(1,5), F'=(0,5). The first three singles sum to the displayed vertex term, D+E to 4(n-1)c4, F' to 5c5 (all positive-length closed walks of length 4 or 5 are simple closed cycles). Nonempty pair intersections:
 - A B', B' C: forced repeated triangle and free outgoing/incoming leg, total 3(n-1)c3.
 - A C: two triangles on the same oriented arc, independent choices of their third sites, sum tau_uv^2, includes equal triangles.
 - A E, C D: triangle and two-step path on the same named arc, each sum tau_uv pi_uv. This is a genuine shared-endpoint theta, not a product of global cycle counts.
 - D E: forced repeated quadrangle plus its first edge, 4c4.
All other pairs force a loop or directed two-cycle. The only nonempty triple intersection is A B' C, 3c3. Inclusion-exclusion proves W5. Hence the GLMY arc-flip relation is delta W3=(n-3/2)delta W2 (not n-3). Already the directed triangle and one reversed arc give delta W2=-2, delta W3=-3.

The exact chain-space dimension at degree two can also be read: Omega_2 is the kernel of the forbidden shortcut rows of the full boundary. For every u->v with tau_uv>0 there is exactly one forbidden ordered pair (v,u), with disjoint column support consisting of all length-two paths v->w->u. Each such row has rank one regardless of its length; all remaining missing pairs have zero rows. Thus dim Omega_2=P2-#{arcs e:tau_e>0}, over every field and integrally a free direct-summand kernel. Counts W_j or P_j alone do not establish surjectivity of boundary_3. In particular no beta2 conclusion follows from the arc-flip count.

## Exact replay
Independent literal DFS of vertex-distinct paths, closed cycles, and adjacency-power walk counts over every labeled tournament n=3,4,5,6 (33,864 boards) checked W3,W4,W5 above with no discrepancy. The DFS accumulates P_j by extending a path only to sites outside its bitmask, accumulates rooted c_l by closing to its origin at length l-1, divides by l, then computes W_j by successively applying B to the all-ones vector. The sums use literal B^2, t_u=sum_v B_uv(B^2)_vu, and row/column sums. No homology rank or general H2 assertion is claimed. The peer's mixed-boundary derivative and DRT named triangle/quad incidence studies retain actual endpoints in precisely the same way; grouping by simple support cannot substitute for the GLMY regular allowed complex.
