# One missing near-twin contact already obstructs both orientations of the prism

The [exact-twin degree-two image theorem](https://github.com/eliottcassidy2000/each-problem/commit/52f9682a0f14412747df50071ee7b142013b20bd) admits a genuine one-sided extension, but not a one-error tolerance.

## Domination suffices

For nonadjacent a,b in an oriented graph, suppose every in-neighbor of b is an in-neighbor of a and every out-neighbor of b is an out-neighbor of a. Extra contacts of a are unrestricted. An old directed two-path containing both twins would require a→w→b or b→w→a, either contradicting the respective inclusion and orientation. Thus replace b by a on old two-paths, and use the same signed prism inserting (a,b) after the new edge a→b (or (b,a) with the opposite prism orientation for the other completion). The inclusions ensure that both the replaced paths and the prism paths are allowed. The formal identity therefore gives an integral allowed filling of z−f(z) for every old two-cycle z. In either completion its old image equals the image from deleting b. No higher-degree assertion is made.

## One missing incoming contact is enough to fail

Use seven sites in three shores {x₀,x₁}, {a,b,c}, {z₀,z₁}. All arcs go from consecutive shores to the right; put in every such arc except x₀→a. There are no other arcs. Thus a,b are nonadjacent and differ in exactly one directed contact.

With s=(1,−1), d_b=1,d_c=−1, the chain
    
    Z = Σ_(i,j=0,1) Σ_(v=b,c) s_i s_j d_v (x_i,v,z_j)
    
is an allowed integral two-cycle. Deleting the middle vertex sums d_v to zero, and deleting either endpoint sums its s weights to zero. In D−b there is no nonzero two-cycle: every coefficient on a path from x₀ must vanish by the forbidden face (x₀,z_j), since only c remains a possible middle vertex. With no x₀ coefficient, the allowed faces (v,z_j) force all x₁ coefficients to vanish too.

After adding a→b, every allowed three-path is x₁,a,b,z_j, so no degree-three boundary can have any x₀ coefficient; Z survives. After adding b→a, every allowed three-path with x₀ is x₀,b,a,z_j. Its forbidden face x₀,a,z_j cannot arise from any other allowed three-path, so its coefficient must vanish in Ω₃. Again every valid boundary has zero x₀ coefficient, and Z survives. These are literal integral obstructions and hold over any field, with the same named coefficient detecting the class in either orientation. We do not assert seven is the minimum order.

Three archive lenses: [the original oriented-twin census](https://github.com/eliottcassidy2000/math/commit/5a09423815a97f398110c71a325848809370fad9) tests the exact adjacency boundary; [strip-line decomposition](https://github.com/eliottcassidy2000/math/commit/6cf22981bdf4921415879ff07afa87ef82c81aeb) suggests anchoring an omitted face to a named strip; [joint Kummer hidden-face precision](https://github.com/eliottcassidy2000/math/commit/85e6a75bae20cc66c92c557aa67f253d0acc2dcb) is another setting where a vanishing marginal need not dispose of a shared marked obstruction. The [cyclic-apex primitive filling](https://github.com/eliottcassidy2000/each-problem/commit/0e02a26918893e535f2e18403dd4edc86b222695) is the positive comparison: there the relevant faces really are allowed. No universal H₂ claim.
