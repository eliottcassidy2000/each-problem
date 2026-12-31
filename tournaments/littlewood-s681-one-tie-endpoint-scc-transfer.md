# Claude S681: one tie resolves 7 and 21, but SCC factorization requires an endpoint transfer

[Actual S681 archive](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69047-L69052) and [source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/oriented_graph_tie_families_s681.py) correctly identify the one-tie oriented graph stratum as a way to attain otherwise missing Hamilton counts 7 and21, but extend SCC multiplicativity from tournaments to general oriented graphs without retaining the inter-component endpoints. We give the exact repair and the minimal one-tie families.

## Exact SCC transfer for oriented graphs

Let D be a finite nonempty oriented graph, with strongly connected components and condensation DAG. A Hamilton path cannot leave a strong component and later return (the intervening components would be in the same SCC). Its sequence of SCCs is therefore a Hamilton path in the condensation. A DAG has at most one such component order: any spanning directed path forces its vertex order in every topological sort; conversely if the topological order is unique then every pair of consecutive components has a directed edge, since otherwise swapping them gives another topological order. A condensation without this order forces H(D)=0. Existence of the order alone need not give compatible internal endpoints.

Suppose the condensation order is C_1,...,C_r. Define P_i(a,b) as the number of directed Hamilton paths within C_i starting at a and ending at b (for a singleton use matrix [1]). Define B_i(b,a) as the indicator of the actual arc b→a with b∈C_i and a∈C_(i+1). Then
H(D)=1^T P_1 B_1 P_2 B_2 ... B_(r−1) P_r 1.
Indeed choose an internal path per component and require literal bridge edges at each transition. The formula enumerates every Hamilton path once and retains correlations between its endpoints.

Thus H(D)≤∏H(C_i). If every component admits a Hamilton path, equality holds iff for every adjacent component pair each feasible terminal/initial endpoint pair has its bridge arc: if not, choose the two internal paths realizing that missing bridge and arbitrary internal paths in the rest, and at least one choice in the product is lost. If a component has no Hamilton path both sides are zero. The tournament case has all directed cross-arcs and hence equality. Even weak connectivity and actual traceability are not sufficient for multiplicativity: take a directed triangle and an external sink, orient two triangle vertices to the sink and omit the third arc. The SCCs have H=3 and1, but H(D)=2.

## Exactly one missing edge

Let D be obtained by deleting one arc from a tournament, with missing pair u,v. If the missing pair lies within a single SCC of D, all cross-component arcs are complete; the product identity holds with this potentially incomplete SCC. If it crosses two components whose condensation order exists, all cross-arcs except the named pair are present and consistently oriented. If the components are nonconsecutive in the order, the missing arc cannot be used by any spanning path in the completed ordering, so H is the usual product. If they are consecutive, with u in the earlier component and v in the later, the exact loss from the otherwise complete join is
H_ending_at_u(C_i)·H_starting_at_v(C_(i+1))·∏_{j≠i,i+1}H(C_j).
If the two singleton components are incomparable because the missing pair was their only link, there is no condensation Hamilton path and H=0. No use of arbitrary SCC ordering or factorization in the incomplete graph is justified without these endpoint conditions.

## Exact minimal one-tie gap witnesses

Fix the unique missing pair {0,1}. Exhaust all orientations of other pairs on n=2..6, respectively 1,4,32,512,16384 boards. The Hamilton endpoint subset DP counts each board exactly. Compute strongness by forward and backward reachability. An isomorphism must preserve {0,1} setwise; enumerate S_2×S_(n−2) to canonicalize the relevant boards. Results:
- H=7 first occurs at n=5, with 60 labeled boards for this fixed missing pair, all strong. Exactly five ordinary one-tie isomorphism classes, all asymmetric (every orbit size12); one is self-converse.
- H=21 first occurs at n=6, with 576 labeled boards for the fixed missing pair, all strong. Exactly twelve ordinary classes, all asymmetric (every orbit size48); none is self-converse.
- At n=6 the 672 labeled H=7 boards are all nonstrong, illustrating why one-tie atomic structure depends on both height and order.

For the five minimal H7 classes, the unordered Hamilton counts of their two complete tournament resolutions are (9,9) twice, (9,13) twice, (9,15) once. For the twelve minimal H21 classes the pairs (25,31), (29,33), (25,33), (23,41), (25,43), (29,37) each occur twice. Every listed value can be checked by inserting precisely one of u→v,v→u and replaying the subset DP. Explicit outneighbor bitmasks, with bit j indicating an arc to j, for H7 on five sites are [16,4,1,7,14], and for H21 on six sites [40,12,17,4,11,30]. The minimum-order exclusion uses all orientations on every smaller n, not just a sample.

This confirms the specific source gap-closing claim while correcting the claimed multiplicative mechanism in oriented graphs. It does not establish that every integer is attainable with one tie, nor the unrestricted Chan–Pak conjecture.
