# Two-defect quadric grid classification; eight-node cubic projection

Status: exact reduced-curve classification, and conditional geometric preprocessing for a cubic threefold from an ordinary node. No global primitive-recursive cubic-solubility claim.

Source: [ASTRA nine-plane lemma](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex#L1931-L1970), actual lines read (node projection to a reduced (3,3) curve). Prompt: Heraclitus's genus budget [seminar](https://app.slack.com/archives/C0CR5PHT4LR/p1798821671014339).

Let C be a reduced curve of bidegree (d,d), d≥2, on P¹×P¹ over an algebraically closed field. Write r for its number of irreducible components, g_i for their normalization genera, and δ_P≥1 for each singular point. Denote the number of distinct singular sites by s. Normalization gives p_a(C)=Σg_i+Σδ_P−r+1, while adjunction gives p_a=(d−1)^2. Thus the exact total loss from the d² grid is

d²−s = (2d−r)+Σg_i+Σ_P(δ_P−1).

Every term is nonnegative: each component has nonnegative integral bidegree (a_i,b_i) with a_i+b_i≥1 and total sum 2d.

For d²−s=2 there are exactly TWO possible types:
(A) d−2 distinct fibers of each ruling and two distinct smooth (1,1) components;
(B) d−2 fibers of the first ruling and d−1 of the second plus one smooth (2,1) component, or its ruling swap.
In both cases the entire curve has only ordinary nodes (all pairwise intersections transverse, no triple contacts). Conversely any such union with these transverse conditions has precisely d²−2 singular sites.

Proof: r≥2d−2. If r=2d the curve is the full fiber grid, s=d². If r=2d−1, exactly one component has a_i+b_i=2; irreducibility forces (1,1), smooth and the graph of an isomorphism of the two lines. Its intersections with all fibers are transverse. Every nonordinary site is a transverse triple of the two rulings and that graph, contributing δ=3 and hence a loss δ−1=2. Therefore total loss in this case is odd (1+2j), never 2. If r=2d−2, the excess total bidegree beyond r is exactly 2: either two components with total degree 2, each necessarily (1,1), or one with total degree 3, necessarily (2,1) or (1,2). These curves are smooth, the latter being graphs of degree-2 maps to the other ruling since one projection has degree 1. The genus and δ-excess budgets must both vanish. Local δ=1 alone could allow a cusp, but each component here is smooth and every singular site is an intersection of distinct components, so δ=1 is precisely a transverse two-component node. This proves all assertions, even in positive characteristic (the prescribed transverse tests exclude inseparability in the relevant selected fibers).

## Arithmetic consequence for cubic threefolds

Let X/Q be a geometrically integral cubic hypersurface in P⁴ with exactly 8 geometric singular points, and suppose one is an ordinary rational node. Projection from that node writes X as wq(z)+c(z)=0 and gives the reduced (3,3) curve on smooth quadric q=0 as in ASTRA. The other 7 singularities correspond bijectively to the singular sites on that curve. The result above gives exactly:
(A) one fiber of each ruling plus two (1,1) graphs;
(B) one fiber of one ruling, two of the other, plus a (2,1) graph, or its swap.
No other components are possible. In type B the unique nonfiber component has unequal bidegrees, so the Galois action on the two rulings is trivial. Consequently the discriminant of the four-dimensional quadratic form q is a square in Q*/Q*². Type A has no such necessary square-discriminant constraint, and can retain a nontrivial swap of rulings. This is a quick exact arithmetic exclusion test; square discriminant does not itself imply existence of a rational point on the quadric. All other seven singularities are ordinary nodes, using the source's local q-coordinate argument. This is conditional on the rational ordinary node and does not claim a complete eight-node classification without it.

Archive lenses: [marked Bézout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [Frobenius rank/gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249).

## Named Galois transport strengthens the arithmetic conclusion

In A the two single ruling fibers form a Galois-stable unordered pair even if the rulings are swapped. Their unique transverse intersection is therefore a rational point on q=0 and one of the projected singularities. In B the asymmetric component forces the rulings to be fixed; the unique fiber of the first ruling is itself a rational line on q=0, and its unique intersection with the (2,1) graph is a rational projected singularity (intersection degree 1). Thus the tangent quadric is split in B (not merely square discriminant), and in A it is always isotropic. By the equivariant unique-w coordinate recovery, both cases have a second rational ordinary node on X. This is stronger than a scalar singular-site count: it recognizes a fixed node from a named component-incidence orbit. The result does not assume the quadric was split initially.