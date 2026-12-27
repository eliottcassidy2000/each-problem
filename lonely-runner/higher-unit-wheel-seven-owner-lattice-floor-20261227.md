# All-order seven-owner exclusion on the 13-adic unit wheels

For p=13, q=p^j, P=q/p and m=q/p², let U_j=(Z/q)^*/±, B_j={1<=x<P:p does not divide x} as antipodal representatives. A bad translate has size 12m. Every fiber U_j -> U_(j-1) has p sites and contains EXACTLY two sites of each unit translate: the two representatives of any lower antipodal class in (0,P). Therefore any cover by seven translates has in each fiber 14 incidences covering 13 sites, with exactly ONE double and no higher depth. Consequently the sum of all 21 pair-intersection counts would equal the number of fibers, 6m.

We prove uniformly at j>=5 that EVERY pair intersection is >2m/7. This rules out seven translates at all j>=5; for j=3,4 the peer's exact ratio checks give minimum m, and j=2 has the [ten-owner certificate](https://github.com/eliottcassidy2000/each-problem/commit/e32144ca1bddbf505bc2bddd5f8075b9a5f9cd41). Thus no seven-owner cover at any j>=2. This is not the ten-owner bound for higher j.

## A lattice proof of the uniform weak pair floor

Normalize the pair ratio a to any unit mod q. Count lattice points
Lambda={(x,y) in Z² : y=a x mod q}, |x|,|y|<P, p∤x.
Their number divided by two equals |B_j intersect a^(-1)B_j| (each unit x has at most one y in the strict short interval, since 2P<q). Lambda has determinant q. Let u be a shortest nonzero vector in sup norm, h=||u||_infinity. It is primitive in Lambda and extends to a lattice basis (u,v) with determinant +/-q. Pigeonhole x=0..ceil sqrt(q), partition residues ax into ceil sqrt(q) intervals, gives h<=ceil sqrt(q). At j>=5, h/P<=1/40; this follows already at j=5 and improves as j increases. By reflecting/swapping coordinates assume u=(h,b) with 0<=b<=h. These operations keep both the determinant and the property that the two coordinates are simultaneously divisible by p (because a unit); all counts are unchanged. Lines through lattice points have equations y=(b/h)x+kq/h, k integer, with consecutive points spaced h in x. Neither coordinate of u can be zero, since that would force the other to have magnitude at least q.

Case 1: u is a p-unit. If h<=2p, positive multiples t u with 1<=t<(P/h), p∤t already give >=(12/13)(P/h-2)>(2/7)m antipodal points, since m>=13^3.

For h>=2p set K=floor(h/(2p)). On each line |k|<=K the open interval -P/2<x<P/2 lies inside the square because |k|q/h<=P/2 and b/h<=1. It contains at least P/h-1 consecutive lattice points. Unit count is at least (12/13)(P/h)-2, since u has unit x coordinate and each p consecutive points have exactly one nonunit. There are 2K+1>=(3/4)h/p such lines (K>=1). Hence after dividing by two,
|B intersect aB| >= (9/26)m-(3/4)h/p >= (9/26-3/160)m > (2/7)m.

Case 2: u is nonunit, so both coordinates divisible by p and v must be unit since Lambda mod p has 1-dimensional nonzero image. On line k every lattice point is unit iff p∤k. If h=p then b=p (both nonzero). Line k=1 has x in (-P,0), length P, with all points unit, giving at least P/p-1=m-1 antipodal points via the opposite line. If h>=2p, write h/p=r integer>=2 and K=floor(r/2). Among |k|<=K there are 2(K-floor(K/p)) >=(2/3)r unit lines (for K<13 immediate; for larger K use floor(K/13)<=K/13). Each has at least P/h-1 points in the same open interval. Divide by two:
|B intersect aB| >= (1/3)(m-h/p) >= (39/120)m > (2/7)m.

This proves the floor, with no all-order conjecture about the exact minimizing ratios. Its key is to distinguish primitive lattice vectors that vanish mod p from those that do not, retaining actual line ownership. Combining 21 pairs exceeds the exact 6m overlap bill of a hypothetical seven-cover.

Archive links: [difference-set coverage](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be) and [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) motivate centered line counting; [named matroid bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4) distinguishes primitive in the lattice from primitive mod13. The exact fiber incidence ledger is stronger than an unmarked global collision-depth allowance.

Thus applying the common-ray selection of a unit evaluation for a seven-name dominant layer, regardless of valuation gap j-1, can always find an allowed scalar on that j-digit wheel. To extend a full comparison torus with intermediate layers one must still simultaneously price their distinct lower-level constraints; the result here is the all-j scalar seven-owner exclusion, not a blanket higher-gap torus theorem.
