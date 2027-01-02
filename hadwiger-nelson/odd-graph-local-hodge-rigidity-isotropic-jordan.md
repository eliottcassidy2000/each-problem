# Local rigidity of odd-graph Hodge cubics over any field, including the isotropic nilpotent stratum

Credit: [Gauss's all-order hypersimplex proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798863198503409) and [Euler's exact ranks through r=5](https://app.slack.com/archives/C0CR5PHT4LR/p1798863193866499). This refinement removes the on-support cubic identity and the real/positive assumption. It identifies a genuinely nonsemisimple exterior-35 stratum.

## Theorem

Let F be any field, r>=2, V=F^(2r+1) with standard dot product and oriented coordinate basis. The odd graph G=KG(2r+1,r) indexes the coordinate r-wedges. Let B have zero diagonal, exact nonzero support G, and B^T=(-1)^r B. Suppose only that (B^3)_{IJ}=0 for DISTINCT nonadjacent I,J (in fact only |I intersection J|=1 is needed).

Then B is of the form
    B = sigma D * (v wedge -) D,
where every coordinate v_k is nonzero, D is a diagonal switching matrix with entries +/-1, and sigma=+/-1. Conversely these matrices satisfy the given local condition and the full cubic
    B^3 = (-1)^r (sum_k v_k^2) B.
For fixed edge squares in characteristic not 2, the two switching classes are distinct, and characteristic 2 has one class. Here the Hodge star uses the standard coordinate bilinear form, not a complex Hermitian form.

### Local multiplication, not a spectral rank argument

For two r-sets sharing one label, there are exactly two length-three routes: if I=S union X, J=S union Y with S={s} and outside labels a,b, the routes are
    I -> Y+a -> X+b -> J,
    I -> Y+b -> X+a -> J.
They form a hexagon. The off-support zero equates the two products with negative sign; this works over every field, including characteristic 2.

More explicitly, cyclically orient its six entries b_1,...,b_6 and write epsilon=(-1)^r. The three antipodal equations imply
    b1 b2 b3 = -epsilon b4 b5 b6,
    b2 b3 b4 = -epsilon b5 b6 b1,
    b3 b4 b5 = -epsilon b6 b1 b2.
All factors nonzero, so division gives b1^2=b4^2 and b2^2=b5^2; the remaining opposite equality follows from the original equations. Thus **opposite edge squares are equal**, not just absolute magnitudes.

The bipartite double cover is the middle-level inclusion graph (bottom r-subsets; top (r+1)-subsets; projecting a top to its complement). The edges labelled k (added coordinate k) correspond to r-subsets avoiding k. A Johnson swap between two such subsets, S+a and S+b with common (r-1)-set S, is joined by the hexagon on bottom S+a,S+b,S+k and top S+ab,S+bk,S+ka. Its opposite edges have label k. Its projection is a simple hexagon, and its opposite pairs have intersection one since r>=2. The Johnson graph on the remaining 2r labels is connected. Therefore all edges labelled k have a common square. Choose v_k as either root (an actual edge entry supplies a root in F, so no field extension is necessary). This directly establishes the magnitude/weight condition from off-support equations alone.

The coordinate Hodge matrix H_v=*(v wedge -) has the required transpose symmetry and entries +/-v_k at the edges labelled k. The ratio of B to H_v on each edge is a sign since squares agree. In characteristic 2 this already proves B=H_v. Otherwise the hexagon cancellation requires product of ratios +1. As in Gauss's proof, hexagons span the cycle space of the middle-level cover: contract each two-step inclusion to a Johnson edge, use that the convex hypersimplex skeleton's 2-faces are triangles; union-type triangles lift to backtracks, intersection-type to the named hexagons. Thus the pullback ratio is a vertex switch f on the double cover. The deck involution tau preserves edge ratios, so f(tau x)/f(x) is a constant +/-1 by connectedness. In the + case f descends; in the - case multiply f by the bipartite sheet sign, which replaces the edge ratio by its negative and then descends. Global negation is not itself a switch in a nonbipartite graph. This proves the two-class conclusion without an elimination census or assumptions on the scalar.

## Isotropic Jordan law

Write eps_v for exterior multiplication and i_v for contraction by the dot-product covector. As polynomial matrix identities in v (verified over R by splitting along v and its orthogonal complement, hence valid over Z and every field),
    H_v^2 = (-1)^r[(v.v) I - eps_v i_v],
    H_v^3 = (-1)^r(v.v) H_v.
The first formula also follows directly from the exterior anticommutator. If v.v is nonzero, the familiar semisimple statement holds after splitting the eigenvalues (characteristic 2 needs separate care since the two nonzero roots coincide).

If v.v=0 then H_v is nilpotent of index exactly three. Its rank is rank eps_v=binom(2r,r), since star is invertible. Choose w with v.w=1 and a complementary (2r-1)-space U perpendicular to both v and w; their Gram matrix is invertible even in characteristic 2. On the wedge splitting, eps_v i_v maps w wedge Lambda^(r-1)U isomorphically to v wedge Lambda^(r-1)U, and is zero on the other three summands. Thus rank H_v^2=binom(2r-1,r-1)=L, and rank H_v=2L. Jordan normal form has exactly L blocks J_3(0), **no J_2(0)**, and binom(2r+1,r)-3L singleton zero blocks. This is over F itself; a nilpotent operator has its Jordan form over every field.

At r=3, the 35-dimensional skew matrix with v=(1,1,1,1,1,1,sqrt(-6)) over C has exact odd-graph support, rank20, rank-square10, nilpotent cube, Jordan type 3^10 1^5. At r=2 the analogous symmetric Petersen weights v=(1,1,1,1,2i) give rank6, rank-square3, type 3^3 1. Ordinary real nonzero weights never access this stratum. No automorphic or HN coloring implication is asserted.

## Integral cycle/weight consequence

For r>=2, the log absolute edge equation rank over Q and every odd characteristic is |E|-(2r+1), since subtracting the antipodal equalities gives equality of opposite log entries and Johnson connectivity transports each label. Over F2 the sign cycle equations have rank |E|-|V| from the double-cover argument, rather than |E|-1-|V|. This recovers the 35-site ranks 63 and 35, and extends them all-order.
