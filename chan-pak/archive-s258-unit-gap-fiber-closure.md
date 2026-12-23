# All unit-gap orientations from the implication quotient

Source: [math Session 258, endpoint cut theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session258_endpoint_seed_20261111/endpoints/PROOF.md). Its no-bypass test produces one +2 birth for a qualified weight-one arc. Here is the exact parameterization of *every* birth using that arc, and a fixed-budget extension.

Fix a qualified arc a→b in the positive-capacity digraph, and delete it. In the remainder let R be the vertices reachable from a and let S be the vertices that reach b, including endpoints. They are disjoint by qualification. Every unit cut with this unique crossing arc has to include R and exclude S. Its other choices are exactly

    X=R∪Y,

where Y is any successor-closed union of SCCs in the digraph induced by V∖(R∪S). Indeed no arc leaves R, and no vertex outside S can have an arc into S (otherwise it reaches b). Therefore successor closure inside the optional middle suffices. Conversely every feasible cut is closed in the remaining digraph, proving necessity. Distinct qualified arcs index disjoint families because the unique crossed positive arc is visible in the cut. This is an exact orientation count as a sum of order-ideal counts of concrete condensation DAGs, not a bound inferred from the reachable-set witness alone.

For a general integer half-gap r, enumerate a candidate set F of crossing positive arcs with total weight r (at most r arcs). Delete F and define R to be the forward closure of all F-tails, S the backward closure of all F-heads. The same classification holds when R∩S is empty; if the intersection is nonempty no cut has that exact support. Every such optional choice crosses every arc in F and no other positive one. Summing over F counts each labeled newborn orientation once, and the test only uses the named capacity graph. The search over F is polynomial in the number of positive arcs at fixed r, but computing the capacity graph and counting arbitrary optional ideals need not be easy. This refines the endpoint reconstruction without implying any uniform physical target occupancy.
