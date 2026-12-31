# Exact spectator lengths and repair weights for a random third matching

Extends Weil's [spectator contraction](https://github.com/eliottcassidy2000/each-problem/commit/83d22f2b8fdae2d8b0788beac3a766f7e7755ebd) and our [third-matching quotient](https://github.com/eliottcassidy2000/each-problem/commit/797c484d3304e0cd65a0569dca027950d5ba708b). This is a finite matching law, not a Lean replay.

Keep 2k sites of a nonempty core and inflate by h common pairs of the first two matchings. Generate uniform third matching conditional on its contracted matching as follows. At j-1 matching edges, insert a new common pair u,v by either making uv a closed component (one choice), or selecting an existing third-matching edge ab and replacing it with au,bv or av,bu (two choices per edge). Every matching has unique contraction and hence this uniform preimage rule generates the conditional distribution exactly. Each open path, corresponding to one of the k coarse third edges, initially contains one third edge; each insertion in it increments its length by one. Closed inserted components may also be subdivided.

Write n_i=L_i-1 for extra third edges on open path i, t for all third edges on closed components. At a stage with H spectators already inserted, sum n_i+t=H. The probabilities of the next growth event are

P(n_i -> n_i+1)=(1+n_i)/(k+H+1/2);
P(t -> t+1)=(t+1/2)/(k+H+1/2).

Indeed there are twice L_i insertion choices on open path i, twice t on existing closed components and one new-closing choice. This is exactly a Pólya urn with initial masses 1,...,1,1/2, independent of the actual marked coarse matching. Thus conditional on the coarse matching,

P(n_1,...,n_k,t)
= h!/(prod n_i! t!) * (prod (1)^{overline{n_i}})(1/2)^{overline t}/(k+1/2)^{overline h}
= h! (1/2)^{overline t}/[t! (k+1/2)^{overline h}].

Here all counts are nonnegative and sum to h; overline denotes rising factorial. In particular conditional on t, the vector of open path extras is uniform over all weak compositions of h-t into k parts. The marginal t has beta-binomial parameters (h,1/2,k). Conditional on t, the closed components themselves follow an insertion process with probability 1/(2t+1) of starting a new component and 2s/(2t+1) of joining an existing component of size s, i.e. Chinese restaurant / Ewens parameter 1/2. The conditional open composition law is independent of that internal closed partition by the same transition factorization.

## Marked repair price

If a particular optimal coarse repair deletes r named third edges, each corresponds to an odd open physical path; any one of its L_i third edges can be removed to eliminate the coarse constraint, independently. Its exact number of minimum physical lifts is product_{i in repair} L_i. Conversely any minimum physical repair deletes one third edge on each of a minimum coarse repair's paths and none on closed cycles, because repeated deletion on one path, or a closed-cycle deletion, cannot eliminate a second coarse obstruction. Thus minimal repair multiplicity is the sum of these products over the coarse optimal repair sets.

From the urn law the exact conditional expected multiplicative lift count for every r-element coarse optimal repair is

sum_{j=0}^r binom(r,j) (h)_{j}/(k+1/2)^{overline j},

where (h)_j is falling factorial. Expand the product of 1+n_i and use the usual urn factorial moments, or derive them by the symmetric probability for j nominated distinct insertions to fall in j specified distinct open paths (probability 1/(k+1/2)^{overline j}). Hence the expected number of minimum repairs in the full board equals the coarse number times this universal factor, independent of coarse shape when k,r are fixed. This goes beyond preserving compatibility or cut-code minimum cost alone: it marks the physical multiplicity.

Archive: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [Frobenius gluing distinction](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249).
