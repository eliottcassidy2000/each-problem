# The negative-pole threshold under two-shore restoration

For the [unique-cut tournament](https://github.com/eliottcassidy2000/each-problem/commit/f64abcad6892b8a0b3fcc8ec7311c4da0b19fea5), give the even and odd shores independent fugacities x,y. The parity recurrence is A(t)=(1+xS(t))/(1−t(1+xS(t))(1+yS(t))), where S=t+...+t^(k−1). The following global statement concerns odd k≥3 and x≥y≥0. It extends the local double-pole derivative at y=0 from the collaboration.

There is a unique threshold x=X_k(y) with a negative real double pole. For y≤x<X_k(y) there are no negative real poles; immediately above threshold there are two simple negative poles. The threshold is smooth, begins at the positive exceptional coupling on y=0, and never reaches the equal-fugacity diagonal. Quantitatively,
```
X_k(y) > (3+2√2)y,
X_k(y) = (3+2√2)y + 2(1+√2)/(k−1) + O_k(1/y)   (y→∞).
```

## Proof

Set t=−s. For s≥1 the geometric sum S(−s) is nonnegative, so the denominator is positive. On 0<s<1 write U(s)=−S(−s)=s(1−s^(k−1))/(1+s). With x≥y, a pole must have 1−xU<0<1−yU, and is equivalent to
```
x = f_y(s) = 1/U(s) + 1/[s U(s)(1−yU(s))].
```
The numerator is nonzero at such a pole. U is strictly concave with zero endpoints: s/(1+s) is strictly concave, and s^k/(1+s) is convex by differentiation. More explicitly the second derivative of the latter is s^(k−2)/(1+s)^3 times k(k−1)+2k(k−2)s+(k−1)(k−2)s². Thus U has one maximum. Use v=U and the two inverse branches s_−(v), s_+(v). The smaller s branch gives larger f at the same v and cannot contain the global minimum. To count *all* roots use s directly: −log s, −log U, and −log(1−yU) need not all be convex in s. On the larger s branch the inverse s_+(v) is strictly concave (its second derivative is −U''/(U')³<0), hence f is strictly convex in v there: each summand is log-convex by the form −log v−log s_+(v)−log(1−yv), and 1/v is strictly convex.

The minimum on the larger-s branch is attained in the interior: at v=0 or v=1/y the expression diverges; if the upper boundary is the maximum of U and 1−yv>0 there, then f'_y(s) at that maximum is negative and moving right decreases f. Strict convexity in v gives a unique nondegenerate minimum, and the inequality between inverse branches makes this the unique global minimizer on the admissible domain. Hence no negative poles below threshold, precisely one (double) at threshold, and exactly two simple negative poles for x sufficiently close above threshold. No global upper count is asserted: the other inverse branch can contribute away from the threshold. The implicit function theorem gives smoothness of the threshold for all y≥0.

For y>0 set u=yv and note s<1. Then f_y(s)>y g(u), where g(u)=(2−u)/(u(1−u)) has unique nondegenerate minimum at u*=2−√2 of value 3+2√2. On the larger branch s=1−2u/[(k−1)y]+O_k(y^−2) uniformly for u in compact subsets of (0,1). Hence
```
f_y(s_+(u/y)) = y g(u) + 2/[(k−1)(1−u)] + O_k(1/y).
```
The lower bound y g and the test point u* confine the minimizer to a compact interior neighborhood of u*. The expansion there holds in C², so the minimizer is u*+O_k(1/y) and evaluation gives the stated constant. At y=0 the threshold is the unique positive exceptional coupling from the one-shore polynomial.
