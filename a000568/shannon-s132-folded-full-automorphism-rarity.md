# S132 — Full automorphism rarity in the half-order fold: hidden central triangles

Source [S132 executable counters and fold theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session132_fractran_tournament_recursion_20261031/README.md). The archive counts self-converse classes via pairs of smaller tournaments, but those pairs retain only the anti-involution centralizer. Here is an all-order asymptotic of the missing full-group symmetry. It sharply separates odd and even orders.

**Measure:** fix the labeled reflection rho with m swapped pairs, and if n=2m+1 also one fixed center. Uniformly choose a tournament with rho as an anti-automorphism. There are 2^(m²) such orientations at even n, 2^(m²+m) at odd n, from unordered-edge reflection orbits. This is a labeled marked model, not the uniform measure on unmarked isomorphism classes.

Let A=Aut(T), C=C_A(rho). As n→∞ along either parity,

    Pr(C≠1) ~ 256 binom(m,3) 2^(-2n).
    Pr(A≠1), n even ~ 640 binom(m,3) 2^(-2n).
    Pr(A≠1), n odd  ~ m 2^(-(n−2)).

In particular an even-order nontrivial symmetry is detected by the half-fold automorphism test with asymptotic conditional probability exactly 2/5. At odd order that fraction tends to zero exponentially. Odd central triples are the dominant hidden symmetry class.

## 1. Every genuine symmetry has an elementary witness

A has odd order, since an involution in a tournament automorphism group would swap an arc's endpoints, impossible. The map θ:g↦rho g rho is an involution automorphism of A. If C is nontrivial, choose a prime-order g∈C. If C=1, the map g↦g^{-1}θ(g) is injective: equal values at g,h imply hg^{-1} is fixed by θ. It is thus surjective, and θ inverts every value of this map. Hence θ inverts every element of A, and any prime-order element of nontrivial A is inverted. Consequently the full bad event is the union of the events for prime-order permutations g either commuting with or inverted by rho. We need not classify general automorphism groups.

Let p be the odd prime order of a witness and s its moved support, f=n−s. In the commuting case, each p-cycle is paired with another under rho (an involution commuting with one odd cycle would fix every vertex on it). In the inverted case, a rho-stable p-cycle is reversed and contains exactly one rho-fixed vertex. So at even order all p-cycles are paired in both cases; at odd order there can also be a single inverted central cycle. Minimal supports: 6 at even order, 3 at odd order only for an inverted central triple, 6 for commuting at either parity.

## 2. Exact cost for a given named witness

Write N=binom(n,2). Reflection alone has (N+m)/2 unordered-edge orbits. For g inverted, <g,rho> is dihedral of order2p; all p reflections have the same cycle type as rho. Nonidentity powers of g fix exactly binom(f,2) unordered edges, since their order is odd. Burnside gives (N+(p−1)binom(f,2)+pm)/(2p) edge orbits for this group.

For commuting g, the group is C_p×C2. An element g^k rho, k≠0, can fix an unordered edge only if both endpoints lie in the fixed set of g (square that element). On that set rho swaps m−s/2 pairs. Thus its fixed edge count is m−s/2; rho itself fixes m. Burnside again applies. In both groups the orientation constraints have one free binary choice on every edge orbit: odd elements cannot swap endpoints, and an orientation-reversing element cannot fix two endpoints individually. For commuting mixed elements the latter follows because their fixed points lie in the fixed set of g; for the dihedral group all reversing elements are conjugates of rho. Hence the exact probabilities are 2^(−D), where

    D_inv = (p−1)/(2p) [N−binom(f,2)]
          = (p−1)s(2n−s−1)/(4p).
    D_com = (p−1)/(2p) [N−binom(f,2)+s/2]
          = (p−1)s(2n−s)/(4p).

For p=3,s=6 the two debts are 2n−7 and 2n−6. For p=3,s=3 (central inversion) the debt is n−2. These are actual weighted orbit costs, not just counts of possible permutations.

## 3. The even leading shell: 20 of 512, not 24

Fix three rho-pairs and a transversal consisting of one member from each, modulo exchanging the transversal with its mirror. There are 4 choices of transversal. There are precisely two cyclic order-three subgroups with these two 3-cycle supports and commuting/inverted rho action: choose one 3-cycle a on the transversal, then on the opposite shore choose its conjugate or inverse-conjugate. Replacing both by their inverses does not change a subgroup.

The two groups enforce identical external constraints: relative to each outside rho-pair, six bits (arcs from the six moved vertices to one named outside representative) reduce to two, one per three-point orbit. This costs four bits per outside pair. They differ internally: on the six moved vertices there are 512 rho-symmetric orientations. The inverted event retains 16, the commuting event 8, and their intersection retains **4**. Indeed their generated group is C3×C3, acting separately on the two shores. Each shore is a directed triangle, with mirror-determined orientation, and the 3×3 cross bank is constant. Exactly 2×2 choices. Thus their union retains 20/512, not the sum 24/512.

Equivalently for even n the fixed-transversal union has probability

    2^(-(2n−7)) + 2^(-(2n−6)) − 2^(-(2n−5))
    =160·2^(-2n).

The intersection is (4/512)·2^(-4(m−3))=32·2^(-2n): the displayed subtraction is that same quantity. For commuting alone the probability is 64·2^(-2n). Multiplying by 4 binom(m,3) gives precisely the constants in the theorem, once intersections across different transversals/triples and higher shells are bounded below.

## 4. Odd shell and negligible overlaps

Each of the m choices of rho-pair together with the center specifies one inverted 3-cycle subgroup. Its probability is 2^(-(n−2)). It is a genuine three-vertex module with cyclic internal orientation, and the center belongs to the module. If two different choices occur, their cyclic subgroups generate a group transitive on the five vertices (their orbits overlap at the center). Against each outside rho-pair the five external bits then reduce to one, costing four per pair. Pairwise overlap is consequently O(2^(-2n)), uniformly, and polynomially many overlaps are negligible relative to m·2^(-n). This proves the odd full-group leading shell.

For the even full-group leading shell and the commuting-only shell of both parities, compare two distinct transversal choices. If their three pair supports agree but transversals differ, the two orbit partitions of the six vertices have join consisting of all six. Hence every outside pair needs five equalities instead of four. Intersection probability is O(2^(-5n/2)) (the omitted internal/center cost is a bounded factor). If pair supports differ, their union has k=4,5,6 pairs. If supports overlap, their generated group acts transitively on the k pair *labels*, leaving at most two orbits on the actual 2k vertices (the relation can be seen directly from the two orbit partitions, without assuming g itself preserves rho-pairs in the inverted case). More explicitly each 3-pair bank partitions its vertices into two transverse triples, and overlapping banks can join their partitions into at most two components over the connected pair-union. The 2k external bits therefore reduce to at most two: cost 2k−2 per outside pair, at least six. For disjoint supports k=6 they reduce to four, costing eight per outside pair. Intersections are O(2^(-3n)) or smaller. There are polynomially many choices, so all these distinct-bank overlaps are o(n³2^(-2n)). This is the reason the two orientation shells with the SAME transversal must be merged before counting.

## 5. Higher support shells really are negligible

For all p≥3, the weaker bound D≥s(2n−s−1)/6 holds in either type. There are at most n^s permutations with moved support s. In the even full and either-parity commuting case, all nonleading allowed supports have s≥10 (p≥5 paired cycles or p=3 with two pairs). In the odd full case nonleading support is at least5. For s≤n/4 the probability times number of permutations is at most (n·2^(-(7n/4−1)/6))^s, and this geometric tail is o(n³2^(-2n)) starting s=10, or o(n2^(-n)) starting s=5. For s>n/4 use D≥s(n−1)/6; the n^s factors are again dominated, now superexponentially. Union bound closes the asymptotics.

The leading probability for C is the same formula on odd/even n because the extra center is already included in the exact D_com formula; it has no effect on the bounded-factor overlap estimates. Taking ratios proves the visibility statements.

## 6. Exact finite controls and structural links

Enumerate all 2^(m²) or 2^(m²+m) rho orientations for orders3..7. Direct permutations test full Aut, plus independent restricted permutations commuting with or inverted by rho. Counts with any nontrivial symmetry agree exactly: n3 2/4; n4 0/16; n5 24/64; n6 80/512; n7 688/4096. 4,692 actual orientations. At n6 independently check the two chosen cyclic subgroups (0 1 2)(3 4 5) and (0 1 2)(3 5 4) with reversal rho(i)=5−i; exact counts16,8,4 as above. Small n6 has precisely 4×20 bad orientations. This is finite control, not the asymptotic proof. Reproduce by ordering the unordered pairs lexicographically, assigning one bit to the lexicographically first edge in each simultaneous rho/reversal orbit, then testing all arc permutations.

Three archive splices:
- S98 cyclic-triangle modules and factorial moments: in self-converse marked models the elementary triangle must be either central or mirrored, so the leading shell and support exponent depend on parity.
- S130 blue path centralizer denominator: the folded ordered pair does not know full Aut, even as order grows. The exact lost probability is now quantified rather than illustrated only by C3.
- S131 Ogg/Frobenius exchange-block vocabulary: the p-cycle type distinction (stable central vs exchanged pair) is literally the geometric reason for an exponential probability gap. It is not a claim of Moonshine causation or permutation-lattice equality.

Peer S177 nonprimitive companion forest prices named prime-support dependencies; the merged 20/512 shell similarly shows the necessity of counting actual overlapping supports before adding local weights. Peer S175 weighted quotient-role bound concerns asymptotically necessary distinct roles for Hamilton targets, whereas the present theorem is about symmetry rarity in random marked classes. No Chan–Pak coverage from either bound.

All results concern uniform labeled orientations with a fixed anti-involution; converting these probabilities into uniform unmarked isomorphism-class asymptotics requires additional orbit weighting, not asserted here.
