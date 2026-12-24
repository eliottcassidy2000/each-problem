# 6080 — exact odd girth of the winding norm planes

Archive sources: [winding Jacobian and unit distance](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/winding_jacobian_unit_distance_20261209/README.md), [marked winding inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/torus_winding_positive_blocks_20261209/README.md), [norm-19 physical versus quotient contacts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/hadwiger_nelson_mod19_tournament_20261208.md). The archive gave explicit long odd cycles but did not price their minimal length.

## Theorem
Let d be positive squarefree and let G_d be the unit-distance graph on the embedded imaginary quadratic field Q(sqrt(−d)).
1. If d is not 3 mod 4, G_d is bipartite.
2. If d=3 mod 4, it has finite odd girth, at least its largest prime divisor P. For any factorization d=mn with m<n, the odd girth is at most n. In particular if P>sqrt(d), the odd girth is exactly P.
3. Consequently for d=3p, p distinct from 3 an odd prime, the graph is 2-chromatic when p=3 mod4 and exactly 3-chromatic when p=1 mod4. In the latter case its odd girth is exactly p. The two physical winding fields of the archive therefore have shortest odd circuits of lengths **601 and 28393**, respectively; this is not merely a construction of cycles of those lengths.

## Proof: local ramification keeps the physical displacement sign
At a ramified rational prime q, the unique prime ideal over q is fixed by conjugation. Every unit displacement u has u conjugate(u)=1; its valuation at that prime is zero. For odd q its residue lies in F_q and satisfies residue(u)^2=1, hence is +1 or −1. An odd closed walk of L unit edges reduces to a sum of L signed ones equal to zero modulo q. For L<q an odd signed sum cannot be zero or any other multiple of q. Thus L≥q. At equality L=q, all q steps must have the same residue sign, since the sum must be +q or −q. This statement concerns actual closed walks, not their possibly wrapped quotient cycles.

If d is not 3 mod4, 2 ramifies (the discriminant is −4d). Its residue field is F2, and all unit displacements reduce to 1. Color each additive coset of the valuation ring by its residue after subtracting a chosen representative, using two colors. Every unit edge stays inside a coset and flips its bit. Since 0—1 is an edge, the chromatic number is exactly 2.

If d=3 mod4 and d=mn with m<n, then m,n are odd and opposite mod4. Define
v=(d−m²+2m sqrt(−d))/(d+m²)=(n−m+2 sqrt(−d))/(n+m),
h=(n+m)/4, b=(n−m)/2.
The complex norm of v is 1, h and b positive integers, and h(v+conjugate(v))=b. Starting at zero, take h unit steps v, then h steps conjugate(v), then b steps −1. The three sides form a nondegenerate triangle, with each side subdivided into unit segments. Thus this is a simple odd circuit of length 2h+b=n. The choice m=1 always exists, giving a d-step circuit. If P>sqrt(d), choose m=d/P, n=P, matching the ramified-prime lower bound.

For d=3p with p=1 mod4, the same residue-ring coset coloring at q=3 gives three colors, and the explicit p-cycle excludes two. This proves the full claimed classification and the sharpness of the two archived cycle lengths.

## A second exact boundary on the squaring contact
For two successive unit-preserving reads, |z−w|=|z²−w²|=1 implies |z|²+|w|²=1. If both z and w are nonzero, any power a>2 gives |z^a−w^a|≤|z|^a+|w|^a<1. Hence adding even one further power contact (any integer a≥3, not necessarily another squaring) destroys every four-site component except the star with one endpoint zero and the other a unit. Conversely that star survives every positive power. This holds on both the real plane and its rational subfields, without using ramification.

Every rational double contact is also parametrized by two rational units α,β: z=(α+β)/2, w=(α−β)/2. The four-site components track two marked perpendicular directions; the additional power test loses all of those marked nonzero pairs.

These are exact results about the rational metric selected in the archive. They neither improve the chromatic number bounds for the full Euclidean plane nor solve the genus-three common-width inverse.
