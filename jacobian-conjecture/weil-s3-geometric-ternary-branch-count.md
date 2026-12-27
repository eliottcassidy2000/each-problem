# Full ternary branch-count law in the square-root layer

Strengthens the [first ternary branch law](https://github.com/eliottcassidy2000/each-problem/commit/545cadf8715840d3fbdc0b6faa39eb7924edaae3) from a zero-event probability to the full marked count. Remains inside the S3 wreath fixed-child branching model, not uniform finite-field equidistribution at growing depth.

Let B3(m,r) count the genuinely ternary branching vertices of the reduced depth-m surviving tree at depths <m−r, conditioned on survival. Let s_j and p1,p2,p3 denote the probabilities defined in the first-branch note. For 0<=t<=1, the conditional PGF y_m(t)=E[t^B3] is given by y_r(t)=1 and
y_(j+1)=p1(j)y_j+p2(j)y_j²+t p3(j)y_j³.
Write z_j=1/y_j−1. The bracket in y_(j+1)=y_j(1−a_j) is
a_j=p2(j)z_j/(1+z_j)+p3(j)[1−t/(1+z_j)²].
Thus 0<=a_j<=p2+p3=O(1/j), and
z_(j+1)=z_j+[p2(j)z_j+p3(j){1+z_j−t/(1+z_j)}]/(1−a_j).
Rearrange 1+z−t/(1+z)=(1−t)+z[1+t/(1+z)]. Uniformly in z>=0 and t∈[0,1], this gives
z_(j+1)=[1+1/j+O(log j/j²)]z_j+(1−t) 2/(3j²)[1+O(log j/j)].
The same product comparison with telescoping 1+1/j as in the first-branch note yields
z_m=(1−t) (m/(3r²))(1+o(1)) for r→∞, r=o(m); uniform relative error for t<1, exact z=0 at t=1.

At r=ceil(c sqrt m), c>0, it follows that
E[t^B3] -> 1/(1+(1−t)/(3c²)).
This is the PGF of the geometric distribution on 0,1,... with P(B3=k) = [3c²/(1+3c²)] [1/(1+3c²)]^k. Pointwise convergence of PGFs to a proper PGF yields distribution convergence. In particular the expected number of three-child marks tends to 1/(3c²), and the count is not asymptotically Poisson at this scale. The geometric law represents a mixed-Poisson rather than an independent fixed-intensity rare-event carrier. This does not show that a fixed finite-field point follows the independent branching model at growing depth.