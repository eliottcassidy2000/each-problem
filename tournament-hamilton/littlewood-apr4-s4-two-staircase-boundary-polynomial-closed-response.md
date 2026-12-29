# April 4 S4: universal two-leg cap, exact quartic coefficients and boundary response

Source [Opus April 4 S4](https://github.com/eliottcassidy2000/math/commit/3caa3c6cf42f1386ae2d668d8b5fad95d4607255), the two staircases and question of the closed boundary correction. Total order n below, outer sites x=0 and y=n−1, inner tournament T of order n−2. Free variables retain the adjacent Hamilton spine, boundary variables are all other arcs incident to x or y. The apex is xy. Inner polynomial can be arbitrary; pure-boundary means all inner free variables are zero, so inner tournament transitive.

## Exact degree cap even for arbitrary inner orientation

As every Hamilton path uses at most two arcs incident to x and at most two incident to y, its boundary polynomial term has degree at most four. If a marked support includes apex xy, that arc consumes one adjacency at both endpoints, so support degree at most three. This is true even with arbitrary fixed inner tournament, or with formal polynomials in the inner variables as coefficients. If degree four is reached, the marked arcs consist of two at each endpoint, no apex. In any contributing path each outer vertex must have one incoming and one outgoing marked contact; relative to baseline source x and sink y, precisely one of its two marked arcs is forward. The two signs multiply to +1. Hence the degree-four boundary coefficients are nonnegative counts of compatible paths for arbitrary fixed inner board, although some may vanish.

## Exact pure-boundary quartic law

With transitive inner, nonzero quartic supports are exactly two free nonapex edges at each endpoint whose pairs of inner endpoints intersect in at most one vertex. If both share two vertices the support is a four-cycle, which cannot be a subgraph of a Hamilton path. If one shared vertex, the marks form a path a–x–b–y–c (or exchanged outer vertices). Both traversal orientations have sign +. Let u count singleton sites strictly between its two outer path endpoints a,c, omitting its marked internal sites. The orientation from higher endpoint to lower allows every such singleton independently before or after the terminal block; the reverse requires u=0. Thus coefficient

    2^u + [u=0].

For no shared endpoint, write their four inner labels in order a<b<c<d, and A=b−a−1, B=c−b−1, C=d−c−1 (all singleton gaps). Then

- Pairing {a,b}|{c,d}: (2^A+[A=0])(2^C+[C=0]).
- Pairing {a,c}|{b,d}: [A=0]2^C + 2^A[C=0] + 2^(A+C+1)3^B.
- Pairing {a,d}|{b,c}: 2^(A+C+1)(1+3^B).

Proof by oriented block contraction: orders of the two length-two marked paths and their two possible orientations give eight possibilities. For order (s,t) then (u,v), the between-block increasing seam requires t<u; each singleton may be placed before s, strictly between t and u, or after v. All internal segment orderings are then forced and all signs positive. The vectors of numbers of eligible segments for the gaps A,B,C are, with multiplicities:

    separated: (0,1,0),(0,1,2),(2,1,0),(2,1,2)
    crossed: (0,1,2),(2,1,0), twice (2,3,2)
    nested: twice (2,1,2), twice (2,3,2).

Use 0^0=1. All formulas are strictly positive. Thus the pure-boundary polynomial has exact degree four at every n>=5, and exactly

    binom(n−3,2)^2 − binom(n−4,2)

nonzero quartic supports: choose two lower-inner contacts from n−3 available and two upper-inner contacts from n−3 available, exclude identical pairs from their common n−4 internal labels. The formulas apply to named labels, not just endpoint distances or aggregate counts.

Full exact DP/Möbius replay over every pure-boundary mask at n5..9, checking every degree-four support and maximum degree:
[{"n":5,"degree":4,"quarticNonzero":1,"tests":5},{"n":6,"degree":4,"quarticNonzero":8,"tests":35},{"n":7,"degree":4,"quarticNonzero":33,"tests":126},{"n":8,"degree":4,"quarticNonzero":94,"tests":330},{"n":9,"degree":4,"quarticNonzero":215,"tests":715}]

## Explicit arbitrary-inner response

For each of the two orders (u,v) of the outer vertices, partition V(T) into three labeled disjoint subsets P,Q,R (empty allowed). On each subset sum over its directed Hamilton paths, regarded as chunks before u, between u,v, and after v. For fixed chunk path orders multiply the following arc indicators:

    if P nonempty: end(P)→u
    if Q empty: u→v
    if Q nonempty: u→start(Q) and end(Q)→v
    if R nonempty: v→start(R).

Then sum over both outer orders, ordered partitions, and all chunk Hamilton paths. This is an exact formula for H_extended, as every full Hamilton path has a unique split at its two outer vertices. When Q is empty, the apex supplies the sole connection between the outer sites. This term has at most three boundary contacts. The formula computes the whole boundary correction relative to H(T) by subtraction, using endpoint-marked Hamilton path matrices of inner subsets; it does not claim polynomial-time computation in n. Setting all boundary variables zero leaves just x at start and y at end, with all inner sites in Q, proving H_extended(inner,0)=H(T).

The reflection/converse action exchanges the pure bottom and top polynomials. For arbitrary inner board the corresponding statement also reflects/converses that board; it is not automatic equality of both legs on an asymmetric fixed inner board.

Three archive lenses: [the two staircases](https://github.com/eliottcassidy2000/math/blob/3caa3c6cf42f1386ae2d668d8b5fad95d4607255/07-reflections/the-two-staircases.md), [near-extreme marked port](https://github.com/eliottcassidy2000/each-problem/commit/38e350bd3952a613fe480c923fe1996e6ab42999), [literal signed path-block formula](https://github.com/eliottcassidy2000/each-problem/commit/6713c2391d00200424227aef61bcf207f33ef6fb). This is an exact two-boundary response, not a general recursive scalar Hamilton realization theorem.
