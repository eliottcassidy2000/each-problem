# Carrier §34: multi-label wall blow-up by a nested scalar sum

Source pass: OpenAI, [Carrier section, pinned source](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/carrier.tex), read through EOF. The section establishes the fixed proper projection, tapered collars and corner disks, the ordinary wheel-center map with opposite spokes n places apart, the wall blow-up for a two-color blocker, closed presence, and the dust conflict rule. The dust rule retains only the actual exceptional pair on a fiber, not every preimage of its physical position. The following is an abstract extension of the wall lemma under a stronger simultaneous separation hypothesis; it does not assert this hypothesis for an actual HN palette or replay the verifier.

## Multi-label wall theorem

Let P be a bounded open planar patch. Let B_1,...,B_m be nonempty compact marked sets in a neighborhood of its closure, m>=2. Assume that whenever points of TWO DIFFERENT labels occur on the same vertical line they coincide. Then there is a proper (relative to P) projection of a plane patch homeomorphic to P onto P, uniformly approximable by homeomorphisms fixed at the frontier, replacing each point carrying at least two labels by a closed vertical interval. The m lifted labeled sets are relatively closed and pairwise disjoint. Every one may be represented at a fixed distinct scalar level, using a single completed scalar graph. Thus the number of different labels does not force higher-dimensional fibers.

For k=1,...,m-1 let D_k=union of B_i for i<=k and C_k=union for i>k. Define U_k=C_k+[0,infinity)e and V_k=D_k-[0,infinity)e, with e upward. The separation hypothesis implies U_k intersect V_k=C_k intersect D_k: if p is in both, a point of each group occurs on its vertical line above/below as appropriate, and must coincide with p. These are closed sets since the initial marked sets are compact. Use the source's ratio

    s_k(p)=(dist(p,V_k)-dist(p,U_k))/(dist(p,V_k)+dist(p,U_k))

where denominator is nonzero, and the interval [-1,1] otherwise. Each completed graph is relatively closed over P. Along any vertical line it is nondecreasing (in the order of the filled graph); if there is a jump, the two neighboring values are exactly -1 and +1. At a shared vertical line the sets carrying opposite labels are single points by the hypothesis, so each cut's jump is at most one point. The non-jump parts of the ratio are continuous.

Use the scalar average s=(s_1+...+s_(m-1))/(m-1), with an interval of all possible sums at a jump. Closedness follows from compactness of the product of the finite intervals and the closedness of each cut graph. At a point p whose label set I is nonempty, write i0=min I, i1=max I. For cuts k<i0, p is in U_k but not V_k, giving +1; for k>=i1, p is in V_k but not U_k, giving -1; for i0<=k<i1 both contain p and the cut spans [-1,1]. The fiber is exactly [l_i0,l_i1] where

    l_i = (2i-m-1)/(m-1).

A singleton label therefore gives its rank level, and over a point carrying multiple labels keep each B_i only at its own l_i. These lifts are simply the intersections of the graph with B_i times the singleton {l_i}, hence relatively closed and pairwise disjoint. The remaining unmarked entries of a palette can be kept over the whole interval if desired; actual admissible palette constraints must be verified separately.

## Topology and approximation

As in the source let h(p)=dist(p,P^c)/2. For any 0<t<=1 use F_t(p,s)=p+t h(p)s e on the completed graph. For two sites at distinct heights on a vertical slice, the monotonicity inequality gives increasing image heights separated by at least (1-t/2) times their base height gap. Fiber interiors are strictly ordered because h>0. Each vertical component interval of P is covered once: at endpoints displacement vanishes and completed jumps leave no gaps. The inverse is continuous because the graph is relatively closed with scalar coordinate compact; approaching the frontier forces displacement to zero. Identify the graph via F_1. Then F_t F_1^{-1} are frontier-fixed homeomorphisms of P with uniform error <=t sup h from the projection. The projection is proper on P: any compact set of base points has compact inverse graph over it, carried by F_1. The argument uses no global Lipschitz bound on the inverse across different vertical lines.

## Quantitative separation on compact subpatches

Suppose two marked lifts have base positions in a compact K subset P with h_min=inf_K h>0. By compactness and the same-line condition, the modulus

    omega(delta)=max{|b_y-d_y| : b in B_i intersect K, d in B_j intersect K,
                                  i!=j, |b_x-d_x|<=delta}

(take zero for an empty bank) tends to zero as delta goes to zero. For distance estimates, if the two base x-coordinates differ by at most delta, then

    |(b+h(b) l_i e)_y-(d+h(d) l_j e)_y|
        >= 2 h_min/(m-1) - omega(delta) - (delta+omega(delta))/2.

Indeed isolate h(b)(l_i-l_j) and use |h(b)-h(d)|<=|b-d|/2 with |b-d|<=delta+omega(delta). If the horizontal gap exceeds delta, the distance is already at least delta. Any delta making the lower bound positive therefore yields a named uniform separation of the compact marked lifts. The label count costs 1/(m-1) in the available vertical separation for this scalar encoding; for m labels within [-1,1] no larger minimum gap than 2/(m-1) exists, so the scalar-level tariff is sharp.

## Scope and structural comparison

The case m=2 is exactly the source's top/bottom blocker split. The m>=3 theorem is not a claim that the source can insert a third blocker regardless of actual geometry: simultaneous vertical separation, correct post-edges and the surviving palette on every inserted interval are indispensable. The same scalar operation separates all marked sets, but preserving allowable contact graphs requires further constraints. This is pertinent to the user's 2->3 branching and 3->5 transition: one scalar coordinate can handle arbitrarily many ordered labels only because their same-line incidences are rigid, not by an unmarked identification of tree or polyhedral carriers.

In the section's corner-disk operation the two junctions and diagonal segment are the dual tree of the triangulated quadrilateral. The separate wall operation is one-dimensional; a single extra label under simultaneous vertical separation does not force a two-dimensional fiber. This distinguishes the true local combinatorial diagonal choice from the continuous projection coordinate. The dust condition still has to be tested on the retained named conflict pair.
