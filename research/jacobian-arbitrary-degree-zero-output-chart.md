# All fibers on the X=0 output plane of the arbitrary-degree family

Use the [audited family](https://github.com/eliottcassidy2000/each-problem/commit/b748c3c47cb3d3cafcb38ecfe3160ad00d7aa44d), k>=2. Since X=x A, an input mapping to X=0 lies in x=0 or A=0; these two loci are disjoint because A=1 whenever x=0.

On x=0, expand P and Q in u=xy,v=x²z. P_u(0,0)=1 (also forced by the normalized derivative), so Y=y. Q_v(0,0)=-k. Hence Z=-k z+B_k y², with B_k the coefficient of u² in Q. (Direct expansion gives B_k=k(k+2)(k+1)/2; the coefficient is not needed for uniqueness.) Thus the x=0 sheet maps isomorphically onto the entire X=0 output plane by a triangular polynomial map.

On A=0, x!=0 and the formulas reduce to
    Y=(1+2r/(k-1))/x,
    Z=(r+r²/(k-1))/x².
Eliminate r=(k-1)(xY-1)/2. Then
    Z=(k-1)(Y²-1/x²)/4,
or
    1/x² = Y²-4Z/(k-1).
If the right side is nonzero, there are precisely two x values, and for each the displayed r determines u=(1-r)/k, v=-1-(k+1)u, y=u/x,z=v/x². If the right side vanishes there are no A=0 inputs. Thus the complete fiber on X=0 has size three away from the parabola Z=(k-1)Y²/4 and size one on it. This holds independently of k, contrasting with generic degree k+1 on X!=0.

In particular when k>=3 the entire plane X=0 lies in the nonproper value locus: every fiber there has at most three points, and away from the discriminant in a dense open of X!=0 there are k+1. A finite local inverse at each existing preimage would exhaust the generic fiber only if the cardinalities match; otherwise along a generic approaching sequence some preimages must leave every bounded set (any convergent subsequence would be captured by those finitely many disjoint inverse neighborhoods). For k=2 only the parabola on X=0 is necessarily nonproper, consistent with the cubic family's degree-three behavior; outside the parabola all three local inverse neighborhoods account for the full generic fiber, excluding escape.

This closes the actual X=0 fiber chart. It does not identify the three-variable family with the linked older cubic under polynomial conjugation and is not a planar Jacobian theorem.