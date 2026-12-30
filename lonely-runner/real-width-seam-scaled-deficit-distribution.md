# Limit law of the real-width common-center seam

Let D(M) be the largest normalized downward Bernoulli correction for p=1/M, maximizing over positive coprime integer gaps. Use the [full real-width envelope](https://github.com/eliottcassidy2000/each-problem/commit/9eb169bc0d7661f61bd4a51c1cee4c500f3b00dd). Choose M uniformly in [10j,10j+10] as j→∞. The scaled deficit loss
```
Y_M = (1944/125) M² (2/27−D(M))
```
has a nondegenerate limiting law on [1,16], with mean 24/5 and distribution function
```
F(z) = min(2/5, sqrt((z−4)_+/15))/2
     + [min(3/5, sqrt((z−1)_+/15)) + min(1, sqrt((z−1)_+/15))]/2.
```
The Kolmogorov error is O(j^(-1/2)), and the mean error is O(1/j). In this continuum sampling the leading statistic comes from the two integral offset penalties. The [period-fifty runner-up](https://github.com/eliottcassidy2000/each-problem/commit/79547566fab4a0522765cdae0c60fdb4864fb10c) is a different, finer ordering statistic.

Proof. For a candidate with q=a+b and gap h=b−a, put e=5q−6M. The exact identity
```
2/27−D_{a,b}(M) = e²(3M−q)/(27q³) + 4M(q−M)²h²/[q³(q²−h²)]
```
follows by subtracting the balanced value with h=0, then factoring its continuous deficit. All maximizing candidates have |q−6M/5|<sqrt(432)/5 by the real-width bound, and h is 1,2,4 for q odd, 0 mod4, 2 mod4. Thus the scaled loss equals 15(q−6M/5)²+h²+O(1/M), uniformly for all these candidates. The minimum of this quadratic-score envelope also has bounded offsets (as the explicit cells below show), and its minimizers have valid balanced gaps for sufficiently large M. Comparing both minima gives uniform O(1/M) error.

Put t=6M/5 modulo 4. Uniform M over a decade gives uniform t on [0,4) because the decade traverses three full periods. For the quadratic scores the cells of q≡0,1,3 mod4 can be represented on [−2/5,18/5] by [−2/5,2/5], [2/5,2], [2,18/5] respectively. This follows by comparing adjacent parabolas: subtracting cancels the quadratic term. The q≡2 score can only tie at t=2 and never owns an interval. At q=0 the displacement has magnitude at most 2/5. On the other cells the signed displacement runs from −3/5 to 1 or −1 to 3/5. Divide the lengths of their intersections with 15(t−q)^2+h²≤z by 4 to get the displayed CDF. The integral of the score over the central cell is 96/25; over either odd cell it is 192/25. Their sum divided by 4 is 24/5. This CDF has a uniform square-root modulus of continuity, so a uniform O(1/M) displacement of the variable gives the claimed Kolmogorov rate; the same coupling directly controls its mean. It also yields all fixed polynomial moments by elementary integrals.

Three archive lenses: [Farey-cell moment integration](https://github.com/eliottcassidy2000/math/commit/18eb5c6a07b75029ec95f89120380ff7c9cd3a50) computes a probability law by cutting a phase interval; [balanced split distance](https://github.com/eliottcassidy2000/math/commit/78efc32753df6bbaae9e59285c112e9f785d89f9) preserves the distance to the balanced configuration; [regular determinant envelopes](https://github.com/eliottcassidy2000/math/commit/e7b85df9d7e39c3689ccb361a913ec4cc129d767) keep the ideal objective and discrete deficit separate. This theorem is common-center averaging only; arbitrary fixed phases and unrestricted Lonely Runner are outside its scope.