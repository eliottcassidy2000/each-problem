# Transfer 2556 — residue-class span discount on resonant Farey widths

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50754. The S30 witness floor uses resonant gap intervals. At x0=a/b reduced, 0<=e<=S for offsets E (translate to min0 without changing gap lengths), partition E by residues mod b. Let r occupied classes, with class minima l_j and maxima u_j ordered by their phase residues at x0, and T=sum_j(u_j-l_j). For |delta|<1/(bS), the occupied groups retain their cyclic order: every between-group nearest-end gap initially >=1/b and can shrink by at most S|delta|. Each group is ordered by offsets for delta>0, reversed for delta<0. On positive side the named between-group gaps are
g_j(x0+delta)=g_j(x0)+(l_(j+1)-u_j)delta,
including wrap by an integer; on negative side exchange l and u. Therefore sum of these r between-group gaps =1-T|delta|. Largest gap >=(1-T|delta|)/r. For r<q, a certified symmetric GOOD neighborhood has radius
min(1/(bS),(q-r)/(qT)),
with second term infinite when T=0. This supplements the classical radius (q-b)/(bqS). When all b classes are occupied, since T<=bS the new radius is never smaller; it is strictly larger unless saturation T=bS (impossible for multiple distinct classes at same extrema) or the first term binds, which is itself strictly greater than the old radius. More generally use the maximum of old and new certificates. No independence or assumption that every residue group is large. The gain is due to the exact *sum of residue spans*, not just the global span.

Example E={0,1,...,q} and b=q-1: occupied r=b and only residues0,1 repeat, each span b, T=2b, while S=q. The new radius is min(1/[q(q-1)],1/[2q(q-1)])=1/[2q(q-1)] (q>=3), compared to 1/[q²(q-1)], factor q/2. With q=7 this gives 1/84 rather than 1/294. Whether the extra mass survives the G_P holes requires marked interval subtraction; the larger radius does not itself prove a uniform wide floor. This can be integrated with 2555 precisely where the conservative denominator certificate first dies.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a389367c34888892a78aefc06003bc1e57de58f0 — Landscape of an equation suggests tracking the actual group spans rather than one scale.
- https://github.com/eliottcassidy2000/math/commit/ebc67074aaa77825bf6f889df908a411f95ab8d5 — Fiber PGF correction keeps a named coimage.
- https://github.com/eliottcassidy2000/math/commit/47febced9c3dca6a6b98df7b1b24a5ee02d30e0e — Exact sum-H orbit computation distinguishes within-fiber multiplicity from total.
Peer Weil's constant-exponent inverse fuse keeps the exact remaining local width; likewise the sum of spans is a finer certificate than the worst possible individual step.
