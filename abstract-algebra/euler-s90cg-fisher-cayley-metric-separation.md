# The fair coin has two distinct boundary distances

[Opus S90cg](https://github.com/eliottcassidy2000/math/commit/1c99d3ab103415846612796211a2f71832121146) compares the Fisher metric of a Bernoulli variable with the rapidity line. A square root distinguishes their distances.

With x=2p−1, the Fisher line element is |dx|/sqrt(1−x²) and its signed distance from the fair coin is arcsin x. In particular the endpoints are a finite distance π/2 away. The Cayley rapidity has line element |dx|/(1−x²), signed coordinate arctanh x, and infinite distance to the endpoints. They agree at first order at the center, but arctanh x−arcsin x=x³/6+O(x⁵). The first is isometric to a finite interval, not the complete rapidity line.

For an explicit comparison using the same odds n, put p=n/(n+1), n≥1. Then x=(n−1)/(n+1), so the remaining Fisher boundary distance is exactly 2 arctan(1/sqrt(n)), whereas the rapidity from center is (log n)/2. To verify the first identity use sin(π/2−2 arctan t)=cos(2 arctan t)=(1−t²)/(1+t²). Thus along a primorial ladder the Fisher deficit is order n^(-1/2) while the rapidity diverges. Along any sequence of bases tending to 2 under this *odds* identification, the Fisher coordinate tends to arcsin(1/3), not the fair coin. Setting p=1/base instead makes 2 the fair point, but is a different identification. Equality of numerical labels is not equality of metrics.
