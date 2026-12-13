# Unbalanced triangle fibres have an exact finite linear allocation rule

**Proved for fixed center size.** The [balanced reciprocal optimum](https://github.com/eliottcassidy2000/math/commit/4614dfd91ff0e60506328134bd90f2de56736c6e) and [type-charge atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/a0fcffc0a30795be5db68edb9da2a663ab4b8a02/abstract-concepts/reciprocal-type-charges-for-triangle-fibres.md) can be combined into an exact description at every shore ratio. The object is the maximum M(a,b,c) in a tripartite chart with a center vertices and other shores of sizes b,c; every present edge must have one or two triangle pages.

Let 1<=p,q<=a be center type sizes. Allow x=1,2 with max(1,p+q-a)<=x<=min(2,p,q). Use nonnegative masses m_p,n_q for the numbers of vertices of each size on the two opposing shores, and e_pqx for the cross edges of those type sizes with x common centers. Impose

    sum_p m_p <= b,       sum_q n_q <= c,
    p m_p <= sum_(q,x) x e_pqx <= 2p m_p    for each p,
    q n_q <= sum_(p,x) x e_pqx <= 2q n_q    for each q.

Maximize sum p m_p + sum q n_q + sum e_pqx. Its value L(a,b,c) is an upper bound by reading any physical chart. The lower inequalities count the first page on each center spoke; the upper count the second. Crucially, *every rational feasible allocation can be realized exactly after a common integer dilation*, without creating spurious pages. In particular
`M(a,b,c)=L(a,b,c)+O_a(1)`
uniformly over positive integers b,c, not just at fixed asymptotic ratio.

## The exact LP: use local menus on each shore

A local menu on S is a multiset of neighbor sets T with 1<=|S intersect T|<=2 in which every i in S occurs in one or two of the intersections. A local menu on a T vertex is defined symmetrically. There are finitely many menus depending only on a; each has at most 2a entries. Give each menu a nonnegative mass. Constrain total masses on the two shores by b and c. For each ordered type pair (S,T) separately, require the same total number of its slots at the two shores. The objective is all spokes plus all cross edges (the slots counted only on the first shore).

This precise LP is necessary. For sufficiency at rational masses, clear denominators and match corresponding slots at each ordered pair of types, temporarily allowing parallel edges. Replace each physical vertex by R copies, R>=2a; replace the j-th parallel edge between a fixed pair by a cyclic permutation matching with shift j. Different shifts prohibit a repeated cross edge. Each old slot is now present once at each copy, and its set of center pages is unchanged. There can be no other triangles in a tripartite chart; all spokes get one or two pages by their local menus. Thus the dilation is exact. Crucially this fixes the coupled two-center slot defect rather than assuming the aggregate incidence constraints always suffice.

Finally, the cone of nonnegative, exactly balanced menu masses is rational polyhedral with finitely many generating rays depending only on a. Materialize each ray once with some integral scale by the previous paragraph. Write any optimum as a nonnegative real combination of these scaled generators and round *each coefficient down*. Because all masses and both usage counts are nonnegative, this stays within b,c and loses at most a constant depending on a. Realize the rounded combination by juxtaposing the B and C copies disjointly, with the same a centers, putting no cross links between blocks. Sharing centers creates no additional pages. This proves the uniform O_a(1) gap for the **menu LP**. It also makes the leading value a finite piecewise-linear function of the ratio b:c.

The formulation is a two-shore gluing theorem, not a solution of the global #600 allocation. At a shared old center across many triangles the choices of physical copies and their page capacities still have to satisfy a simultaneous global constraint.
