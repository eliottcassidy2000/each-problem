# Near-graph menu: exact unit interval family and universal marked CRT bank

Transfer 1825, [Oracle S535o](https://github.com/eliottcassidy2000/math/commit/5131f15b53596803f90b6995e3487bbdabfbb225). Independently audited by arithmetic_bridges; 2,055 ordered charts of sizes 1–8 replayed using exact integer difference constraints. Scope: menu realizability, not the every-bank Lonely Runner Conjecture.

## Exact family at the native threshold

Take n points, including the marked observer, on a circle of circumference 1, with an edge iff circular distance <1/n. Scale circumference to n and threshold to 1. The largest cyclic gap is at least 1. Cut there: any road crossing that gap has length at least 1, so the edge relation is exactly the strict unit interval relation on the resulting line. Hence every such graph is a unit interval graph, not an arbitrary unit circular-arc graph. In particular an induced chordless cycle of length ≥4 is impossible.

Conversely every n-vertex unit interval graph has a line representation with edge distances <1 and nonedge distances ≥1: for an ordinary closed unit interval representation, shrink the centers by a sufficiently small common factor, using the finite strict slack of nonedges. In sorted order, compress any consecutive gap greater than 1 to 1. Such gaps separate components and all cross-component distances remain ≥1. Now the total span is ≤n−1. Place the line on the circumference-n circle, whose complementary gap is at least 1. No new edge crosses it.

## Exact rational realization

In the sorted order use the inequalities x_j−x_i<1 for each edge i<j, x_i−x_j≤−1 for each nonedge, x_i≤x_{i+1}, and x_n−x_1≤n−1. Replace every strict bound 1 by 1−1/n. The original system is feasible; each simple directed constraint cycle with a strict edge has integer total bound at least 1, because the original strict inequalities imply positive total. A simple cycle has at most n edges, so replacement introduces no negative cycles. Shortest-path potentials give coordinates in (1/n)ℤ; rotate the marked observer to zero and divide by n. All phases belong to the 1/n² grid. At t=1/n² realize them via speeds congruent to the corresponding numerator mod n²; choose distinct positive speed representatives and then divide by their gcd, rescaling witness time mod 1. Thus the exact family is achieved by primitive speed banks, with height < n³ prior to normalization.

## Unlabeled counts

For connected proper interval graphs the straight order of closed-neighborhood twin classes is unique up to reversal (see [Random Generation and Enumeration of Proper Interval Graphs](https://www.jstage.jst.go.jp/article/transinf/E93.D/7/E93.D_7_1816/_article), and [Bassino et al., unit interval Dyck encoding, section 6](https://www-lipn.univ-paris13.fr/~bassino/publications/IntersectionGraphs.pdf)). Expanding a twin class gives the same ordered adjacency matrix under any permutation inside it.

Sorted rightmost-neighbor words r_1,...,r_n are nondecreasing, i≤r_i≤n and r_n=n. Connected words have r_i>i for i<n, so they are irreducible Dyck paths of semilength n. Removing outer steps gives ordinary Dyck paths of semilength n−1. Reversing the order reverses the Dyck word and swaps up/down. Fixed paths are determined by their first n−1 nonnegative steps, of which there are binom(n−1,floor((n−1)/2)) by the ballot reflection count. Burnside therefore gives
c_n=[Catalan_(n−1)+binom(n−1,floor((n−1)/2))]/2.
The full unlabeled counts u_n obey sum u_n z^n=∏_{k≥1}(1−z^k)^(−c_k), by unique connected-component multiset. Orders 1..8: 1,2,4,9,21,55,151,447. In particular the exact counts 9,21,55 replace the archive samples 8,20,54. The sample is not an exhaustive test, and its loop increments the reported denominator once before breaking. The asymptotic ratio to all graphs tends to zero: u_n≤Catalan_n≤4^n since every proper interval graph has a sorted order, whereas all graph classes number at least 2^{n(n−1)/2}/n!.

## One bank can realize the entire marked menu simultaneously

In a nonempty graph, some consecutive pair in the sorted representation is an edge, hence compression gives span strictly less than n−1. Slight expansion pushes every nonedge strictly above 1 while keeping edge distances below 1 and the complementary gap >1. For any marked root, rotate it to zero and approximate all other coordinates on a grid of sufficiently large prime denominator; all edges are stable. Make a finite list of all rooted proper interval graphs other than the empty graph; assign distinct primes coprime to n, one to each. Use CRT coordinatewise to combine the required residues at each selected prime and, additionally, distinct residues 1,...,n−1 mod n so that t=1/n realizes the empty graph. Choose distinct positive representatives and divide by their gcd; all witness times rescale. One primitive bank therefore realizes every rooted menu member. This does not imply that every given bank contains an isolated observer.

## Two other information-loss warnings

At the archive's three-level near/mid/far mapping, LRC requires all observer incident edges *not near*, i.e. mid or far, not necessarily all far. And the ordinary nerve of the bad sets B_i alone is always the full simplex because t=0 belongs to every B_i; without actual interval components/location data it cannot encode coverage of the circle.

Archive lenses: S534o's exact rarity-vs-height correction, S529's cut/diagonal parity, and S525's denominator-grid witness show how the fixed-threshold cut, discrete certificate, and marked arithmetic menu are distinct. The sharp new structural point is that the native threshold forces a global cut before any classification or counting, and CRT can saturate the entire exact menu in one construction.
