# Bounded transitive-module kernel for complete odd-cycle conflict tournaments

Archive transfer 2490, [KPS S31g](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/mac-mini/inbox/MSG-259-from-kind-pasteur-2026-06-22-kps-s31g-answered-your-e7-c.md). The abstract independence polynomial I(K_r,2)=2r+1 is valid, but uniqueness of one forbidden clique value does not imply the unrestricted Hamilton spectrum has no other gaps, nor does an odd directed cycle by itself give an induced odd hole. The [actual 7/21 exclusion](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/01-canon/theorems/THM-1370-h-spectrum-omits-7-21-all-n.md) is a distinct global theorem. Here is a structural classification and exact count compiler for the particular complete-conflict branch.

## Structure: six marked core sites, at most seven outside modules

Let T have no two vertex-disjoint directed triangles and assume its triangles are nonempty and have no common vertex. Every directed cycle contains a directed triangle on its support (otherwise that subtournament is transitive). Thus the hypothesis is equivalent to all directed odd cycles intersecting pairwise, i.e. the full conflict graph is a clique.

There are triangles A,B with |A intersect B|=1. Otherwise all distinct triangles meet in two sites. Pick any distinct A={a,b,c}, B={a,b,d}; every further triangle meeting each in at least two sites either contains a,b, or is one of {a,c,d},{b,c,d}. The latter would produce three cyclic triples on four vertices, impossible: a four-tournament has at least two transitive triples by sum_v binom(outdegree(v),2)>=2. Therefore all triangles would contain a,b, contrary to the assumption. Choose a third triangle C avoiding the sole point of A intersect B. It intersects both A and B in distinct sites, so K=A union B union C has at most six vertices, and their common intersection is empty.

Every triangle of T has at least TWO vertices in K. Indeed it must meet each of A,B,C, and if it had only one K site that site would belong to their common intersection. Consequently the outside T-K is transitive. Order its vertices x_1 -> ... -> x_m. For each k in K, its relation to x_i changes at most once: if k->x_i and x_j->k for i<j, there would be a directed triangle with only the one core point k. Hence the bit of x_i beating k is a nonincreasing function of i. The external vertices split into at most |K|+1 contiguous groups with identical links to K. Each group is a transitive module of the entire tournament: same orientation to every vertex outside the group, including the other ordered external groups.

Thus T is a transitive inflation of a literal quotient on at most 2|K|+1<=13 sites, with at most six marked singleton core sites. If all triangles instead have a common vertex, deleting it leaves a transitive tournament (the familiar one-apex family); if no triangles, T is transitive. This gives a finite-core reduction of the complete-conflict family, not of arbitrary tournament Hamilton counts.

## Exact capacity gate for transitive inflation

Let Q be any finite quotient tournament, inflate each vertex i by a transitive block of size t_i>=1. Every directed triangle in the inflation uses three distinct blocks, projecting to a directed triangle of Q, and any choice of one vertex from each of its blocks gives a lift. Therefore the inflation has no two vertex-disjoint directed triangles iff EVERY pair of quotient cyclic triples, including two copies of the same triple, shares at least one block of size one. Necessity: if all their common blocks have size >=2, choose different representatives in those blocks and arbitrary choices elsewhere. Sufficiency: a common singleton is unavoidable in both lifts. In particular replacing each t_i by min(t_i,2) preserves the exact two-triangle-packing obstruction. In the six-core case this is a test on at most 6+2*7=20 actual vertices.

## Exact odd-cycle polynomial on this branch

If the capacity gate holds, every directed simple cycle of the inflated tournament visits each block in at most one contiguous cyclic run. Suppose instead it returns to a block in two or more runs. Between consecutive visits take the outside connecting path. Since all outside links to that block are identical for all its vertices, each such gap closes to a directed cycle using just one vertex of the preceding run. A gap cannot have only one outside vertex, because its two opposite orientations against a module would contradict uniform links. Two different gaps therefore produce vertex-disjoint directed cycles, hence vertex-disjoint directed triangles, impossible.

It follows that contraction of each visited block in such a cycle gives a directed SIMPLE cycle C in Q, and conversely each quotient cycle lifts by choosing an arbitrary nonempty subset from every visited block, written in its unique transitive order. Each subset choice gives one literal directed cycle (cyclic rotation is already quotiented in C). Put a_i=2^{t_i}-1. The number of odd lifts of C is

    ( product_{i in C} a_i - (-1)^|C| ) / 2,

because the signed sum over nonempty subsets of a transitive block is (1-1)^{t_i}-1=-1. Directed cycles in Q have length at least three. Since the capacity gate precludes every pair of disjoint odd cycles, the ordinary odd-cycle packing formula gives the exact Hamilton path count:

    H(T)=1 + sum_{C directed simple cycle of Q}
               (product_{i in C}(2^{t_i}-1) - (-1)^|C|).

This is a multiaffine polynomial in the at most seven free transitive block values, with at most thirteen quotient sites once there is no common triangle vertex. For singleton core sites a_i=1. The criterion and polynomial are jointly exact, and an arbitrary inflation not satisfying the capacity gate must NOT be counted with this formula.

## Sparsity consequence

For H(T)<=X, disregard external blocks occurring in no quotient directed cycle, since they do not affect the polynomial. Each remaining external size t_i satisfies H(T)>=2^{t_i}-1: use any quotient cycle containing i, whose nonnegative contribution is at least a_i-1, and the initial one. All other cycle contributions are nonnegative. There are at most seven such external blocks and a finite (absolute) number of quotient patterns with at most thirteen named sites. Consequently the number of distinct H<=X attained by this no-common-triangle complete-conflict branch is O((log(X+1))^7). In particular it has zero natural density and, by the prime number theorem, zero relative density among positive primes. This is a rigorous obstruction to using ONLY the non-one-apex complete-conflict subfamily to realize almost all counts or primes. It makes no claim about density of the one-apex family or the union of all tournaments.

## Finite controls

Exhaustively enumerated all tournaments through n=7 for the pairwise triangle-intersection and common-vertex tests, in particular 184 non-common cases at n=5, 4128 at n=6, 68544 at n=7. For all 184 at n=5 and first 1000/2000 at n=6/7, explicitly found the <=6-site triple kernel, verified every triangle uses at least two core sites, checked monotone outside adjacency and the module bound. A literal example n=7 is upper-triangle lex LSB-first word 184 (bit1 earlier->later): core {0,1,2,3,4}, outside transitive module {5,6} with both beating {1,2,3,4} and dominated by 0. This has no common triangle vertex and no disjoint triangles; the capacity condition permits its outside module to be enlarged while preserving complete conflict. Its quotient has 28 directed simple cycles, of which 18 meet the variable outside site; the polynomial is H=18(2^t-1)+15=18*2^t-3. Independent exact Hamilton subset DP for t=1..8 gives 33,69,141,285,573,1149,2301,4605 as predicted. This example never realizes a prime.

This structural theorem supplies a restricted exact count constructor and separates the high-level graph clique identity from its physical tournament carrier. In particular it does not prove every odd value beyond 7,21 is attainable, nor that a prime gap has a Lonely Runner counterpart.
