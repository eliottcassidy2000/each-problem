# Erdős 23: sharp linear stability inside weighted odd-cycle templates

[November 30 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/erdos23_session_synthesis_20261130/README.md) distinguishes the general Petersen stability deficit from equality in the detour budget. On a single odd cycle the true local stability of the deletion cost is linear and its exact slope can be read from the same alternating closure that fails in even cycles.

Normalize total vertex mass to 1 on a cycle of odd length k≥5, with masses w_i. The optimum monochromatic edge mass for its blow-up is β=min_i w_i w_(i+1). Indeed a cut of the template must lose at least one edge and can lose any prescribed single edge. Splitting a class cannot help: independently rounding each whole class to one color according to its split fraction produces the same expected cut cost, so some template cut does at least as well.

Let x_i=w_i−1/k, d=Σ|x_i|, and y_i=x_i+x_(i+1). Then the sharp worst-case local expansion is

    sup_(Σ|w_i−1/k|=d) β = 1/k² − 2d/[k(k²−1)] + O_k(d²).

**Upper bound.** Put t=−min_i y_i. Unless d=0, t>0 because y sums to zero and the odd-cycle map is invertible. The zero-sum vector y belongs to the simplex spanned by t(k e_j−1). Its alternating inverse is x_i=(y_i−y_(i+1)+…+y_(i+k−1))/2. For a simplex vertex, k+1 over 2 coordinates are (k−1)t/2 and k−1 over 2 are −(k+1)t/2. Its L1 norm is (k²−1)t/2, hence convexity bounds d by this quantity on the simplex. At a minimum-y edge the product is 1/k²−t/k+x_i x_(i+1), and the last term is O(d²).

**Sharpness.** Use any simplex vertex and its displayed inverse, choosing t=2d/(k²−1). The masses stay positive for small d, and every adjacent product has first-order loss at most t/k, with equality on k−1 edges. This gives the matching asymptotic. At k=5 the sharp coefficient is 1/60, in contrast to a quadratic estimate intended to handle the entire Petersen simplex. The caveat is substantive: a near-balanced C5 *face* need not be the nearest controlling face after vertices outside that cycle are allowed. The proof does not solve the middle-density case.

This is the weighted odd-cycle analogue of the S331 signed interlacement calculation: the closure around an odd loop makes the adjacent-pair read invertible, while on an even loop the same read misses the alternating direction.
