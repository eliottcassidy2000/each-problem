# Arbitrary matching-fiber charts of Moore graphs: two remaining degree-57 quotients and a fifth-root design

Archive pass 5877. Source [Fano-cap returns and Moore two-bank obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_fano_returns_moore_two_bank_20261208/README.md) ruled out scaling the clean two-bank layout beyond Hoffman–Singleton. We remove the two-bank hypothesis and use an arbitrary quotient graph. Adjacent sessions [marked cut calculus](../chan-pak/hadamard-archive-5876-two-apex-circulation-reader.md) and [natural number bucket ledger](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_natural_number_bucket_ledger_20261208/README.md) motivate keeping the named transport labels. The Hoffman–Singleton degree theorem is used as given in the pinned archive and [original paper](https://people.orie.cornell.edu/dpw/orie6334/HoffmanS60.pdf). Scope: restricted matching-fiber partitions, not arbitrary degree-57 Moore graphs.

## Every such chart has a forced strongly regular quotient

Let G be diameter-two d-regular Moore (girth five, order d^2+1), and partition G into at least two nonempty fibers of size at least two with the requirement that every pair of distinct fibers is either completely nonadjacent or joined by exactly a perfect matching. Denote the quotient graph by Q. It is connected, hence all fibers have the same size q since every quotient edge equates sizes. At each fiber induced degree k_i=d-deg_Q(i) is constant inside that fiber. No pair of distinct vertices in one fiber has an external common neighbor by the perfect matchings. Therefore the inner graph obeys the same adjacent/nonadjacent common-neighbor rule, and q=k_i^2+1 by counting distances at most two. All k_i equal k>=1, and Q is t=d-k regular on F=(d^2+1)/q vertices.

If quotient fibers i and j are nonadjacent, exactly q two-step transports connect each source to all q targets, one per common neighboring fiber. Hence mu=q=k^2+1 (when Q is noncomplete). If i,j are adjacent, the unique matched target is directly adjacent. There are k targets reached through an internal move in i then the matching, k through matching then an internal move in j, and lambda from two external matchings. All these targets must be distinct by girth and together exhaust the other q-1 targets by diameter. Consequently lambda=q-1-2k=k(k-2), so k>=2. Q has strongly regular parameters

 (F,t,lambda,mu)=((d^2+1)/(k^2+1), d-k, k(k-2), k^2+1),

or is complete with F-2=lambda, the mu condition then vacuous. This proof requires neither vertex transitivity nor any specified within-fiber coordinate system. In particular q=2 is impossible.

## Apply to degree 57

Internal fibers must themselves be diameter-two Moore graphs; the degree list leaves k=2,3,7 (k=57 would make the connected quotient trivial). The first two give necessary quotient parameters

 k=2, q=5: Q=(650,55,0,5), spectra 55^1,5^429,(-10)^220.
 k=3, q=10: Q=(325,54,3,10), spectra 54^1,4^234,(-11)^90.

The third k=7 gives (65,50,35,50), which is impossible. Nonadjacent vertices with mu=t have identical neighborhoods, so the graph would be complete multipartite with all parts size 65-50=15, not dividing 65. Equitable quotient eigenvalues shifted by k agree with those of the original hypothesized graph; the two other parameter lists pass this elementary spectral test. This proves a stronger architecture restriction than the clean two-bank no-go. It does NOT show all degree-57 graphs admit matching-fiber partitions or that either remaining quotient exists.

The old two-bank no-go also extends to arbitrary complete multipartite quotients: mu=t=q forces d=q+k, lambda=t-f where f is the common part size, and lambda=k(k-2) gives f=2k+1. Therefore q/f=(k^2+1)/(2k+1) is a positive integer; 2k+1 divides 5 because 4(k^2+1)=(2k+1)(2k-1)+5. Thus k=2 and exactly two parts, giving d=7. (Complete quotients instead have t=(k-1)^2, by Fq=(t+k)^2+1 with F=t+1. Their degree list allows Petersen with two pentagons, Hoffman–Singleton with five Petersen fibers, but not degree 57.)

## Exact construction test for the pentagon route

If k=2, each fiber is a pentagon with Z/5 address. A cross matching must send every internal adjacent pair to a nonadjacent pair (otherwise a four-cycle). Since the complement of C5 is C5, the bijection is an anti-isomorphism, necessarily affine z->mz+b with m=+2 or -2 in F5. Conversely take ANY SRG(650,55,0,5) and label every quotient edge by such a matching map with inverse on the opposite orientation. There is an exact necessary-and-sufficient condition for the lift to have the diameter-two Moore property: at each nonadjacent pair the five two-step affine transports must be sharply transitive (every source has all five target slots).

This reduces to two simple physical checks: the five transports have a common multiplier (+1 or -1) and their five translations are all distinct. Indeed opposite multipliers of affine maps meet at exactly one source, which would be a doubled two-step route. Same multiplier and distinct translations guarantee the required property. For adjacent pairs the direct target plus the two internal two-step targets on each side already exhaust the five; there are no quotient triangles. For an inner fiber the pentagon handles every pair. Thus this is a complete certificate within this architecture, not just a list of numerical necessary tests.

A quotient square then has nonzero translation holonomy (comparison of its two two-step routes), producing one 20-cycle in the lift. A quotient simple pentagon has multiplier +2 or -2 because it composes five anti-isomorphisms; each has one fixed address and cycles the remaining four. It lifts to one pentagon and one 20-cycle. Count checks: Q would have 17,875 edges, 965,250 squares and 48,262,500 pentagons (the last from tr Q^5/10 since Q is triangle-free). A Moore lift has exactly 58,094,400 pentagons. These split as 650 internal, 10 per quotient edge (one internal edge matched to a two-step internal path, or vice versa), 10 per quotient square (one internal seam, since the square translation is a neighbor-step in exactly two of its four rotated fibers), and one per quotient pentagon. The totals agree exactly. Five-cycle numerology alone thus cannot exclude this architecture.

## The root chart forces a 55 by 594 fifth-root frame

Fix a quotient vertex o. Its 55 neighbors are independent. Each of 594 distance-two vertices y has five neighbors among those 55. Every pair u,v of named root neighbors occurs together in exactly four of these blocks (its five common neighbors include o). This is a literal 2-(55,5,4) design with 594 blocks.

Transfer the root address into each u via its root-edge matching. For a given y the five transports o->u->y have common slope +/-1; reflect the y address if needed. Now they are simultaneously translations by labels t_(u,y) in F5, one each of 0..4. For every pair u,v the four blocks containing both have translation differences t_(u,y)-t_(v,y) running over all four nonzero residues: the fifth transport through o is the identity, and all five common-neighbor transports must be sharply transitive. Let M_(u,y)=zeta^t_(u,y) on incidence and zero otherwise, where zeta is a primitive fifth root. Every column sums to zero. Each row has exactly 54 nonzero entries; off-diagonal inner products equal sum_(j=1)^4 zeta^j=-1. Thus

             M M* = 55 I_55 - J_55.

So a hypothetical pentagon-fiber Moore graph requires not just the 2-design but this marked complex tight frame at EVERY root, with compatible edge matching labels. The old Fano-cap two-overlap distinction, [prime-power sine clock fibers](../a000568/hadamard-archive-5874-prime-power-sine-clock-fibers.md), and [two-apex physical signed circulation](../chan-pak/hadamard-archive-5876-two-apex-circulation-reader.md) all give exact reasons to retain the particular chart transports. The frame is a local criterion, and one such frame is not enough to create the global quotient with compatible labels.

## Realized check at degree 7

Use Hoffman–Singleton coordinates L_(m,y),R_(x,b) in F5^2. L-fiber edges are y differences +/-1, R-fiber edges b differences +/-2, with cross incidence y=mx+b. The ten pentagon-fiber quotient is K_(5,5), with all 20 nonedge pairs having five routes, and zero common neighbors across its 25 edges. Merge L_m with R_m for each m: each pair is Petersen, and the five ten-site fibers now have quotient K5 with three common-neighbor fibers per adjacent pair. Checked all 1225 actual vertex-pair Moore conditions, all 45 and 10 quotient fiber pairs, and all ten pairs of neighbors in the five-by-four root model with phase t= -yx mod 5. This reproduces the exact same two chart types at the known lower degree, not evidence that either lifts at degree 57.

Next target: determine existence of either required quotient with the compatibility/voltage constraints, or find a geometric reason any Moore graph must realize such a chart. Without the latter, even eliminating both charts will not settle the unrestricted problem.
