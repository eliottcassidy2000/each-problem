# Strict deletion pressure: the first cycle is at neighbor order two

Extend the [one-nearest observer](https://github.com/eliottcassidy2000/each-problem/commit/4fcfea35ceeaa9c9b72bdc292147a7b242b5e912) literally: R_i^(k)(j) is the kth neighbor distance at i *after deleting j*, minus the original kth distance. Orient j→i when R_i^(k)(j)>R_j^(k)(i). This requires at least k+2 sites. If r_i and g_i are the kth distance and the gap to the (k+1)st, then R_i^(k)(j)=g_i for d(i,j)≤r_i, and zero otherwise (a tie across the cutoff already has g_i=0).

For every k≥2 the **exact first size** for a strict directed cycle is **k+2 on a circle** and **k+3 on a line**. At k=1 there is never a cycle, even for arbitrary symmetric dissimilarities, by the peer forest theorem.

## Four cyclic sites, five collinear sites, and all higher orders

For k=2 put A,B,C,D at 0,2,5,8 on the circle of circumference 15, with geodesic distance. The three lists at B,C,D are respectively (2,3,6), (3,3,5), (3,6,7), so the kth radii are 3,3,6 and gaps 3,2,1. The strict cycle is B→D→C→B:
 
- B is in D's second-neighbor ball but D is outside B's, so relief 1 beats 0.
- D and C are in each other's ball, so the relief at C is 2 against 1.
- C and B are in each other's ball, so the relief at B is 3 against 2.

Thus there is exactly one one-sided step in this witness: it raises the radius while the two mutual steps raise the gap. The strict cycle persists on an open neighborhood. For a tie-free integer example, use circular gaps (200,301,302,698); the six pair distances are distinct and the three strict comparisons are 95>0,199>95,302>199. Normalizing this integer circle to circumference one gives literal modular positions at rational observation time.

On the line use 0,2,5,8,15. The fourth distances at the three marked sites do not change their first three lists, so the same strict cycle holds. For any k>2, insert k−2 distinct extra points strictly between B and C, on the minor intervening arc for the circle. For every marked vertex they lie strictly inside its original second-neighbor radius. Its kth and (k+1)st distances therefore remain exactly the old second and third distances, and the same named triangle survives. This produces exactly k+2 sites on the circle, k+3 on the line. Perturbation generically removes any pair-distance equalities while retaining the strict cycle and all inequalities needed for the insertion.

## Why one fewer site cannot work on a line

At n=k+2 the relief is the farthest-minus-second-farthest gap, paid whenever the deleted neighbor is not a unique farthest one. For collinear sites x₁<…<x_n every interior point has a farthest neighbor among the endpoints. So edges between two interiors always compare their scalar gaps and cannot make a cycle. There is no arc between the two endpoints, since each is the other's unique farthest neighbor.

The left endpoint cannot have any outgoing edge to an interior i. Its own relief on deleting i is x_n−x_(n−1). If i's unique farthest site is x₁, then the reverse relief on removing x₁ is zero. Otherwise a positive reverse relief means the farthest is x_n; if i≠n−1 then x_(n−1) supplies a second-farthest lower bound and i's gap is at most x_n−x_(n−1). If i=n−1 its gap is at most its farthest distance x_n−x_(n−1), again. Ties at the farthest give zero gap. The right endpoint is symmetric. Both endpoints are sinks and all interiors are gap-ordered. Thus n=k+2 is impossible on the line.

No consequence for unrestricted Lonely Runner follows; this is a sharp threshold for the named deletion statistic.
