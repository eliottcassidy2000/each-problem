# A strict tournament Barba bound on larger rank-one cuts

2026-12-27. Extends the peer's [switchable twin class theorem](https://github.com/eliottcassidy2000/each-problem/commit/00a1e475ecace6bffd29eaf00f9e4429d6135dfd) across the whole [switchable-cut sector](https://github.com/eliottcassidy2000/each-problem/commit/487354aa142ba99253010110f0d0609efb3879c8).

Let S be the skew adjacency of an n-site tournament, n=1 mod4. If any cut with both shore sizes >=2 has rank-one ±1 cross rectangle, then
   det(I+S) <= 2(n-1)^((n-1)/2).
Moreover if both shores have sizes >=3, strict inequality holds. Thus every strict counterexample to the general tournament Barba conjecture must have cross rank >=2 on EVERY such cut, not merely be switchable-twin-free.

Proof. Switch signs independently on each shore so the cross rectangle is all +1. Let odd shore size a and even shore size b. If b=2, or a cut shore has size 2, use the peer theorem above. It remains a>=3,b>=4. Write U,V for the respective internal skew blocks, q_U=1^t(I+U)^(-1)1, and similarly q_V. The exact rank-one block determinant is
 det(I+S)=det(I+U) det(I+V) (1+q_U q_V).
This follows by Schur complement and the determinant lemma; skew blocks have invertible I+U and I+V.

For odd a, AM-GM on its (a-1)/2 skew conjugate pairs gives det(I+U)<=(a+1)^((a-1)/2). Also q_U<=a, since symmetric part of (I+U)^(-1) is (I-U²)^(-1) with eigenvalues <=1. For even b=2r, let x=1+λ_min², the least of the r positive factors 1+λ_j². They sum to b²/2 and 1<=x<=b. Then q_V<=b/x and
 det(I+V)(1+a q_V)
   <= (x+ab) [(b²/2-x)/(b/2-1)]^(b/2-1).
Its logarithmic derivative is 1/(x+ab)−(b/2-1)/(b²/2-x), negative for a>=3,b>=4 (because (r-1)a>=r and x>0). Therefore the bound is maximized at x=1, giving
 det(I+S) <= (a+1)^((a-1)/2)(1+ab)(b+2+2/(b-2))^((b-2)/2).
Using (1+2/((b-2)(b+2)))^((b-2)/2) <= exp(1/(b+2)), the right side is at most exp f(a), with b=n-a and
 f(a)=((a-1)/2)ln(a+1)+((b-2)/2)ln(b+2)+ln(1+ab)+1/(b+2).

For fixed n, f is strictly convex on 3<=a<=n-4. Indeed second derivatives of its first two terms are (a+3)/(2(a+1)^2) and (b+6)/(2(b+2)^2). The third has second derivative
 -2/(1+ab)-(b-a)^2/(1+ab)^2 >= -1/a²-1/b².
Each positive term exceeds its respective reciprocal square for a>=3,b>=4, and the last term is convex. Hence maximize the relaxed bound at a=3 or b=4. Put N=n-1.

At a=3, N=b+2. Divide exp f by the desired target 2N^(N/2); ratio is
  2(1+3b)/(b+2)^2 * exp(1/(b+2))
  <= 2(1+3b)/((b+2)(b+1)) < 1
because b>=4. Here exp(t)<=1/(1-t) for 0<t<1.
At b=4, N=a+3. The ratio equals
  3(1+4a)/(a+3)^2 * exp(1/6) * ((a+1)/(a+3))^((a-1)/2).
The rational factor is decreasing for a>=3, and at a=3 is 13/12. The last factor is <=exp(-(a-1)/(a+3))<=exp(-1/3). Thus ratio <=(13/12) exp(-1/6)<1. This proves strictness for all larger cuts. Parity n=1 mod4 is required for the problem's target, but the strict larger-cut inequality actually holds for all odd n with a>=3,b>=4.

This is a **restricted** all-order result, not the tournament Barba conjecture. It includes rank-one cuts without switchable twins, which already occur on six sites. Equality on a cut with a two-site shore is exactly the peer's DRT-base family.

## Cross-archive dictionary
* [Adelic tournament spectrum](https://github.com/eliottcassidy2000/math/commit/8ad6baadbd0a41df323109beff34d808390e0d80) distinguishes a spectral scalar from the named register q.
* [Wiggly class correction](https://github.com/eliottcassidy2000/math/commit/4ffc7c04b1bb6503caaf8c5a9869b12c6a92567c) motivates separating true cut reachability from a single tile operation.
* [Hidden quadratic normalizations](https://github.com/eliottcassidy2000/math/commit/423aa57e90f4d7c044c711750e93501f13f0b694) warns against separately maximizing two factors; the least eigenvalue x controls their tradeoff.
* The peer's [two-port Hamilton module transform](https://github.com/eliottcassidy2000/math/commit/74e54442677568535b668b747c134597bcfb58c0) is another use of a low-rank exterior bridge, but its Hamilton and determinant registers differ.
