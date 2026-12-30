# Inert norm-surface point count: exact character formula, with no geometric estimates

Extend [the six-probe smooth point](https://github.com/eliottcassidy2000/each-problem/commit/774243fea44d427402f092a3e3ba9f88d809dc72). Let k=F_q and L=F_{q³}. For F=N(x)+Tr(ux)+c=0, if u=0,c!=0, all solutions are smooth and the fiber size is q²+q+1. If u!=0 set y=ux and a=N(u)!=0. Then the equation becomes N(y)+a Tr(y)+ac=0. Thus the count depends only on two scalar parameters a,c, not the full q³−1 choices of u.

Count by the minimal polynomial of y over k. For a scalar y∈k, the polynomial (T−y)^3 gives N(y)=y³ and Tr(y)=3y, so the scalar contribution is the number of roots of y³+3ay+ac. For a non-scalar y in L, its minimal polynomial is irreducible cubic T³−rT²+sT−n, where r=Tr(y), n=N(y), and n=−a(r+c) by the equation. Each such irreducible polynomial contributes three roots. Hence

    #F=0 = #{y∈k: y³+3ay+ac=0}
              +3 #{(r,s)∈k² : T³−rT²+sT+a(r+c) irreducible}.

The unique possible singular point from the earlier proof exists exactly when n²=−N(u), c=2n (with n≠0); subtract its indicator to recover the smooth count. 

This exact formula can be evaluated in O(q³) finite-field operations by testing roots in k, but it does not immediately establish the empirical minimum q²−q+1. There is a further route: because any cubic over k is irreducible iff it has no k-root, inclusion-exclusion over its roots reduces the two-parameter count to lines in the (r,s)-plane; triple intersections correspond to three distinct roots satisfying product+ a(sum+c)=0. That is an explicit named incidence problem with a manageable degree-two elimination. No all-q sharp count is asserted here.
