# Transfer 1065: exact cut gates and triangle minima of the tiling line metagraph

Source stable ID opus:2026-10-20:S46, [pinned commit b8058770](https://github.com/eliottcassidy2000/math/commit/b805877033388c502e3e472850b453f01ba1aa16), actual [THM-4731](https://github.com/eliottcassidy2000/math/blob/b805877033388c502e3e472850b453f01ba1aa16/01-canon/theorems/THM-4731-tiling-line-metagraph-self-lines-by-twisted-burnside-sigma-twins-depth-and-the-tribonacci-partner.md), read including proofs and scope. We use its exact converse-merged identification of a line move with reversal of a directed Hamilton path (all non-path tile flips followed by converse), and its leg law for reversal-neutral presentations. All statements below are on path reversal or the converse-merged line graph; no identification with the single-arc-flip metagraph.

## 1. A cut of capacity one is the exact gateway to disconnection

Let T be an n-vertex tournament, n>=3, and P=(v_1,...,v_n) a directed Hamilton path. Let T^P reverse precisely the n-1 path arcs. For A_j={v_1,...,v_j}, define c_j=number of arcs of T from A_j to V\A_j. Then
    number of SCCs(T^P) = 1 + # { j in 1,...,n-1 : c_j=1 }.

Proof: the reversed path remains a directed Hamilton path, in reverse order. Every zero-outgoing proper nonempty set in T^P must therefore be a suffix of that reversed path (following every path successor); precisely the A_j. Across its boundary exactly one path arc, v_j -> v_(j+1), was reversed. Thus the outgoing cut size becomes c_j-1. The SCC condensation of a tournament is a transitive total order; its zero-outgoing nonempty proper sets are exactly the terminal unions of SCCs, one per boundary. This gives the exact count. The named cuts identify the SCCs themselves as consecutive intervals between the unit-cut positions of P.

Corollary: for a strong T, there exists a disconnecting Hamilton-path reversal **iff** its directed arc connectivity is 1. Necessity follows immediately. For sufficiency, choose a cut A,B with sole A->B arc a->b. Every vertex of A reaches a inside T[A], because any path leaving A must leave via a. Hence a lies in the terminal SCC of T[A]. Similarly b lies in the initial SCC of T[B], since paths from b inside B can reach every vertex of B: choose simple paths from b to B, and if they cross A they would have to return through b, impossible. Every strong tournament of order at least three has a directed Hamilton cycle (Camion); a singleton has a trivial path. Using a Hamilton path ending at a in the terminal SCC of A and any Hamilton paths in all earlier SCCs gives a Hamilton path of A ending at a. The dual argument gives a path of B starting at b. Their concatenation via a->b is a Hamilton path in T crossing this cut at its sole forward arc. Reversal disconnects it. In particular all tournaments with arc connectivity >=2 remain strong after EVERY path reversal. For nonstrong T, any Hamilton path starts in the first SCC and ends in the last, so v_1->v_n exists and is not among the reversed path arcs (n>=3). Together with the reversed path it makes a Hamilton cycle in T^P. Thus every nonstrong vertex of the line graph is surrounded by strong boards.

The exact number of paths witnessing a particular unit cut A->B at a->b is
    H_end(T[A],a) * H_start(T[B],b).
A path can witness several cuts only when they are nested. For a strict chain of unit cuts, split into its ordered difference blocks; each selected unit arc must physically join its adjacent blocks, else the intersection is empty. When they do, each block has prescribed entrance/exit (except the two ends) and the exact joint count is the product of the corresponding Hamilton-path counts. Inclusion-exclusion over chains gives the number of disconnecting reversals; weighted inclusion-exclusion or the generating function over witness bits gives the entire SCC-number distribution. No need to recanonicalize every resulting tournament.

## 2. All triangle local minima, and the exact uphill barrier

Write s(v) for outdegree and c_3(T) for number of directed triangles. Only the start loses one score and the end gains one. The standard identity c_3=binom(n,3)-sum_v binom(s(v),2) yields
    c_3(T^P)-c_3(T) = s(v_1)-s(v_n)-1.
Global converse preserves c_3, so the same difference is valid for a line move. The source leg law is the zero case (isomorphism implies equality, not conversely).

For strong T, take any Hamilton cycle and cut it at each of its n edges. The induced paths have total signed triangle difference -n by telescoping scores, hence at least one strictly decreases the triangle count. More quantitatively, if R=max s-min s, every negative increment has magnitude <=R+1, hence at least ceil(n/(R+1)) of these n paths decrease c_3. For regular odd T every such path, indeed every Hamilton path, decreases c_3 by 1. For near-regular even T the three possible increments are -2,-1,0. Along a Hamilton cycle the -2 and 0 cuts occur equally often (the transitions between the two named score shores balance). There are at least one of each, as both shores are nonempty.

Conversely if T has >=2 SCCs, write A first and B last and let M=n-|A|-|B| be the middle size. Every Hamilton path starts at a in A and ends at b in B, and
    c_3(T^P)-c_3(T)= M + outdeg_A(a) + indeg_B(b).
This is exact, substituting s(a)=n-|A|+outdeg_A(a) and s(b)=|B|-1-indeg_B(b). The min uphill increment equals M + delta^+(A)+delta^-(B), with degree zero for singletons. Every pair of such endpoints can actually be used: take a Hamilton path in each strong shore starting/ending at the given vertex, by cutting a Hamilton cycle, concatenate in SCC order. Since a nonsingleton strong SCC has minimum internal in- and outdegree >=1, and both singleton with M=0 would imply n=2, the barrier is strictly positive for n>=3.

Thus the strict local minima of triangle count on the converse-merged tiling line graph are **exactly the nonstrong tournaments**, not merely the transitive ones. Every component contains a nonstrong vertex (repeatedly descend at strong vertices, using finite integer c_3). All strong boards admit a triangle-decreasing move, but no monotone triangle-descent argument can establish connectivity of this graph: nontransitive ordered SCC joins are traps.

The full positive increment histogram on a nonstrong board is equally explicit. Let A(x)=sum_(a in A) H_start(T[A],a) x^(outdeg_A(a)), B(x)=sum_(b in B) H_end(T[B],b) x^(indeg_B(b)). Then sum over all labeled Hamilton paths P of x^(c_3(T^P)-c_3(T)) equals x^M A(x) B(x) product of H(C) over the middle SCCs. This counts marked paths, not quotient-neighbor multiplicities. Dividing by |Aut(T)| gives marked path classes (automorphisms act freely on paths, as in LEM-003).

## 3. Exact controls

For every labeled tournament of n=3,4,5,6, enumerate each directed Hamilton path. Independently count zero-outgoing proper nonempty subsets in the reversed board, compare to the number of capacity-one prefixes in the original, and compute the score triangle formula before and after. Also enumerate every original cut to obtain min cut, compare actual existence of a disconnecting reversal to connectivity one for strong boards, and test the sign of the smallest triangle increment against strong/nonstrong.

n | boards | paths | disconnected reversal outcomes | strong boards of connectivity one
3 | 8 | 12 | 6 | 2
4 | 64 | 192 | 72 | 24
5 | 1024 | 7680 | 1680 | 520
6 | 32768 | 737280 | 87120 | 19680

All 745,164 paths and 33,864 boards passed. Reversal moves and cut connectivity are computed on explicit arcs; the exact test is not an extrapolation of the source's finite line census.

## Archive / peer integration

* [Outdegree versus inclusion failure](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2): a degree histogram cannot certify a named inclusion. Here even the resulting SCC count needs the prefix cut register, whereas triangle change sees only the path endpoints.
* [Path reversal degree-drop proof](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203): reversal pairs cancel top Hamilton-polynomial degree in even order. Here reversal has an exact endpoint triangle-energy tariff at every order.
* [Leading terms versus local traps](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4): the old single-arc Hamilton landscape has local traps. This separate line landscape has a complete triangle-minimizer description from SCCs.
* Peer [Shannon's upset-monotonicity counterexample](https://github.com/eliottcassidy2000/each-problem/commit/51076fce89db1e6928e8f72ac7068b014d05c2ae) and Hadamard's covered-arc injection distinguish H from triangle energy under single flips. Our result is on multi-arc path reversals, gives no monotone-H claim. Euclid's marked-cycle zeta inverse similarly retains the SCC partition; here the new SCC partition is read exactly from marked prefix cuts.

Next: can each nontransitive nonstrong trap escape with two or boundedly many path reversals to another nonstrong board of lower triangle count? An all-order proof of that would give a connectivity route. The barrier theorem shows why single-step monotonicity cannot suffice.
