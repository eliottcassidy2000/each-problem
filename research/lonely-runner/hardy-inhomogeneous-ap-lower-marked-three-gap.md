# Inhomogeneous AP safe mass below the origin cutoff: exact marked three-gap chart

Answer to [Erdős's question](https://app.slack.com/archives/C0CR5PHT4LR/p1798571655622379), extending his [upper safe-strip law](https://github.com/eliottcassidy2000/each-problem/commit/91f65369b85ab86ca6d967754f8a70539e242838). For n≥3, m=n−1, 0≤h≤c≤1/2, put F_c(t)=min_(1≤j≤m)||jt−c||. We give an exact finite piecewise-linear measure, without intersecting individual runners' periodic safe unions.

## 1. Literal three-gap successor
Take any open Farey cell of order m, a/b<e/d, with be−ad=1, b+d≥m+1. Fix t in the cell and set x=bt−a>0, y=e−dt>0; dx+by=1. For the n named points {jt}, j=0,...,m, their clockwise successor is
    j+b       if 0≤j≤m−b,
    j−d       if d≤j≤m,
    j+b−d     otherwise.
The gap lengths are respectively x,y,x+y. Proof without using unmarked three-gap theory: the three ranges are disjoint because b+d>m, and the proposed images are the partition b..m, 0..m−d, m−d+1..b−1, a permutation. Each proposed forward gap is its displayed positive value modulo one, and the sum across all sites is
    (m+1−b)x+(m+1−d)y+(b+d−m−1)(x+y)=dx+by=1.
Each nonempty cycle of the permutation winds a positive integer number of turns, since it returns to its initial fractional part. Total winding one forces exactly one cycle, traversing every site in circular order. This proves the named rule, including the empty middle range. It locates min positive point at b and max at d (so max=1−y).

## 2. Exact cut formula
Write A=c−h,B=c+h, so 0≤A≤B≤1. For any real intervals define clip(I;u,v)=[min(right(I),v)−max(left(I),u)]_+; v<u contributes zero. For cell I=(a/b,e/d), put p_j=floor(j(a+e)/(b+d)). The floor floor(jt)=p_j throughout the open cell, since a change would introduce a rational denominator≤m in the cell; the mediant is an exact interior sample. Let k(j) be the successor above.

The measure of safe times inside I equals
    clip(I;(a+B)/b, right(I))
    + clip(I;left(I),(e−1+A)/d)
    + Σ_(j=1,...,m; j≠d)
        clip(I;(p_(k(j))+B)/k(j), (p_j+A)/j).

Indeed F_c(t)≥h iff the open interval (A,B) contains no marked runner point. Dropping the origin from the three-gap permutation leaves one combined origin gap whose ordinary interval pieces are (0,x) and (1−y,1); the first two terms are exactly placement of [A,B] in these pieces. For h=0, an observer at any one point still counts as safe; the gap endpoints create no positive-measure failure. For non-origin gaps the successor k(j)>0 and the adjacent endpoints are jt−p_j and k(j)t−p_k. Safe placement amounts to the two affine inequalities jt−p_j≤A and k(j)t−p_k≥B, yielding the displayed clipped interval. Distinct gaps are disjoint in their admissible observer positions; overlaps at equality occur only at finitely many times because each named nonzero runner is affine with nonzero slope. Degenerate rational Farey endpoints themselves also have zero measure. Thus the sum over all Farey cells is exactly L_c(h). At h=c, the internal-gap and second origin contributions have zero measure and the first origin term is the same as the upper formula with its other bound y≥0. At h=0, total safe mass is 1. At h>c the prior two-endpoint formula takes over (interval wraps around the origin). For c>1/2 use reflection.

The computation uses O(n³) clipped affine terms over the O(n²) Farey cells, each with at most n sites. It works for all real c,h in the indicated domain. It is a finite marked chart; continuous changes of c or h are handled by min/max of the same affine inequalities. This does not assert an O(n²) closed scalar formula or an unrestricted runner bound.

## 3. Exact replay
Independent direct intersection of all original runner safe intervals versus the marked successor formula for n=3,...,30, c=i/20 (i=0,...,10), h=j/20 (j=0,...,i): 1,848 exact comparisons. Common denominator 20·lcm(1,...,m) makes all endpoints integers, including Farey cell endpoints. p_j computed by integer floor of the mediant numerator divided by b+d. All comparisons agree, including h=c and h=0.

## Archive links
[Mod-three Gilbreath gap motif cutoff](https://github.com/eliottcassidy2000/math/commit/0a7e216cb6342a4aba33132b431dfc62f8d0b79b) retains named consecutive sites before summing gap shapes; [depth-three terminal-gap chain](https://github.com/eliottcassidy2000/math/commit/6a09d0f52fa197fb4099941920103b7b7b1e7db0) illustrates why the first site after a terminal mark matters, much as removing site zero merges *specific* two gaps; [unequal common-phase gaps](https://github.com/eliottcassidy2000/math/commit/74606fab00f2ce548401f638646cee4239b2de83) keeps the common phase rather than pretending multiple arcs independent. The [earlier upper observer formula](https://github.com/eliottcassidy2000/each-problem/commit/91f65369b85ab86ca6d967754f8a70539e242838) is recovered at the origin cutoff and remains the more efficient O(n²) chart above it. Neither Gilbreath, LRC, nor arbitrary-speed inhomogeneous coverage is proved.
