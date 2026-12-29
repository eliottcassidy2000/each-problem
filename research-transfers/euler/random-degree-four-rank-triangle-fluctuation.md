# The fourth forbidden rank is exactly affine in the triangle count

On the high-probability event of the [degree-four rank formula](https://github.com/eliottcassidy2000/each-problem/commit/c9c10c221c3be6ba9ed76c55cb889311e24bb64a), write R for the distinct-vertex forbidden rank and c for the cyclic triple count. Then
```
R = 3(n)_4/8 − (n)_3/4 − 2(n−2)[c − binom(n,3)/4].
```
In particular Var(R) = (3/4)(n−2)^2 binom(n,3)+o(1), and on the same event the degree-three and degree-four distinct ranks are affine in one another, with slope (n−2)/2. No assertion about the fluctuation of homology follows.

For an ordered quadruple let x,y,z∈{−1,1} be the signs of its three consecutive steps, with +1 forward. Reversing the quadruple swaps exactly one backward step with exactly two. Thus their total count with one backward step is
```
F = [3(n)_4 − sum(xy+xz+yz)]/8.
```
This is because (3−xy−xz−yz)/4 indicates that the three signs are not all equal. The xz sum vanishes by swapping the first two labels; the other two sums are each (n−3) times the signed wedge sum on ordered triples. Each transitive triple contributes −2 to that sum and a cyclic triple contributes +6, so its value is 8c−2 binom(n,3). The block subtraction in the cited rank theorem is the number of directed ordered two-step paths, binom(n,3)+2c. Combine these two counts to obtain the identity. Finally cyclic-triple indicators on distinct supports are uncorrelated and each has variance 3/16, as in the [degree-three formula](https://github.com/eliottcassidy2000/each-problem/commit/efde1fef2468d845bf821d3f3af875c40a40a7ef). The exponentially small rank failure event has negligible contribution to all fixed moments.
