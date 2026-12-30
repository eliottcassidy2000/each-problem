# Cubic interface: local cone cliques cap at four, and four descend by trace inversion

Follow-up to [shared-contact pair](https://github.com/eliottcassidy2000/each-problem/commit/9ee5cbaccd077f06875d1103a333454e5870d089) and its binary restriction. This is different from the five disjoint cone stars of the K5 circulation frame; it applies to cones sharing ONE physical contact. Characteristic zero.

Suppose r distinct actual cone charts through a fixed contact h are pairwise good, meaning the two rank-three Hessian images intersect exactly in the covector line h. Normalize their vertices v_i by h(v_i)=1. The pair lemma gives F(v_i)=A nonzero, common to every vertex, and Hess F(v_i)v_j=-2A h for i!=j. (For r=1 the conclusions below about pair coefficients are read only when r>=2.) Cubic polarization then gives

    F(sum t_i v_i) = (A/3)(4 sum t_i^3 - (sum t_i)^3).

A relation among the v_i has sum of coefficients zero by h. Applying Hess F(v_j) shows c_j(Hess F(v_j)v_j+2A h)=0. Evaluate on v_j: the factor is 8A. Hence the vertices are independent.

Let W be their span, S=sum t_i, and let e_i denote the ith coordinate covector on W. The restriction of Hess F(v_i) to W is precisely 8A e_i^2 - 2A S^2, of rank two. Its radical is W intersect ker S intersect ker e_i. This radical lies in the full Hessian kernel: in a basis splitting off the nondegenerate rank-two restriction, a nonzero cross entry on its radical forces an extra rank of at least two (a nonzero 2x2 minor of the residual symmetric block). The full rank is only three. Consequently the full Hessian image U_i restricts to span(e_i,S), and U_i cap W^perp is a line. These lines must be distinct for different i since U_i cap U_j=<h> and h does not vanish on W. If r=5, W^perp has dimension one, contradiction. If r=6, W^perp is zero, also impossible. Thus **r<=4**.

## Exact four-clique descent

For r=4 use coordinates y_i=S/2-t_i, an invertible linear transformation (the sum of the y_i is still S). Expanding the cubic gives

    F = -4A e_3(y_1,y_2,y_3,y_4).

This is the four-node Cayley cubic surface, without any assertion that its four singularities are singularities of the parent. Suppose the unordered good four-clique of actual charts descends to a field E. The common h-line descends; choose h over E and normalize each vertex there. The four normalized vertices are permuted by Galois, and A is fixed. Their coordinate algebra is thus the degree-four etale E-algebra D of the four marked vertices. On D the equation is

    e_3(y) = Norm_D/E(y) Tr_D/E(y^{-1})=0

for invertible y. Choose any invertible z in the trace-zero vector space and set y=z^{-1}. Such z exists: after splitting D, the trace-zero hyperplane is not contained in any coordinate hyperplane, so their product is a nonzero polynomial of degree four there. Over E a 5x5x5 coefficient grid in a basis of the three-dimensional trace-zero space must hit a nonzero norm (successive univariate degree bounds). Inverting z and applying the inverse linear transformation gives a nonzero E-point of the actual parent. This is a bounded PR witness decoder once the clique field and chart data are given; no cubic-solubility oracle is used.

## Consequences and scope

If five or more local cones are actual, at least one pair has concurrent chords by the cap. If seven cones were actual and there were just one concurrent binary direction, the bad-pair graph would be one triangle, with a good 5-clique, contradiction. The possible number of nonzero concurrent directions is 0,1,3; hence such a seven-cone contact requires three. With six cones and exactly one concurrent direction, remove all but one vertex of the bad triangle to obtain a good four-clique. (If only two of that triangle occur, one can remove one; the cap then rules out the resulting five-clique.) Arithmetic still requires a suitable descended clique field, or a further descent. No conclusion for arbitrary Galois orbit degrees or the five disjoint stars; the independent multiplicative K5 frame census addresses another branch.

Archive lenses: [fixed-rank halting clock obstruction](https://github.com/eliottcassidy2000/math/commit/9e80312c30bb64f25f8c0108daa33231fe6fd7cc) keeps the actual rank rather than a projected read; [Fano det-extremal selector](https://github.com/eliottcassidy2000/math/commit/96c90237a604ebd875d9570f9c980a1c19e62928) distinguishes realizable incidences from abstract Fano diagrams; [Mondrian common five-dimensional residual direction](https://github.com/eliottcassidy2000/math/commit/97c102245b37a1cd00740a4996aa69b79c6732de) keeps a literal kernel rather than its mass. The [K5 star-square calculation](https://github.com/eliottcassidy2000/each-problem/commit/9ba1f59f84a7871214eae67df450cd8d49fccbb3) gives a complementary independence bound for disjoint chart stars.
