# Optimizing the exact-depth Collatz word-budget bound

This extends [Parmenides's word count](https://github.com/eliottcassidy2000/each-problem/commit/79b11a5c28f73b2b359a788f23a88f0241afaba9) and [Shannon's exact minimum-cost compiler](https://github.com/eliottcassidy2000/each-problem/commit/823a79857b5c00333446684595fab673b435117a). At each odd modulus M and prescribed exact depth R>=1, a uniform height factor A on sufficiently large positive odd 3-unit targets requires
[
{B\choose R}\ge 2M3^{R-1},\qquad B=\lfloor\log_2(A3^R)\rfloor.
]
We optimize this necessary condition over all depths, not just fixed R.

**Theorem.** Let L(M) be the infimum of 2^B/3^R over positive integers B,R satisfying the displayed binomial inequality. Then
[
L(M)=\Theta(M\sqrt{\log M}).
]
More explicitly every actual exact-depth height compiler has
[
A\ge \frac{2M}{3}\sqrt{1+\log_2(2M)}.
]
If a feasible budget is within O(1) times M sqrt(log M), then necessarily
[
R\sim\frac{\log M}{\log(4/3)},\qquad B\sim 2R,
]
and its normalized height factor has liminf at least
[
\frac{2}{3}\sqrt{\frac{\pi}{\log(4/3)}}.
]
The asymptotic order is sharp for the **counting relaxation**, not established for actual ancestors at arbitrary M.

## Proof
Set p(B,R)=binom(B,R)/2^B. Then 2^B/3^R >= (2M/3)/p(B,R). The central binomial probability is at most 1/sqrt(B+1): for even B=2r induct using p(2r,r)=p(2r-2,r-1)(2r-1)/(2r), squaring the bound. For odd B=2r+1, the maximum probability equals p(2r+2,r+1). Also 2^B>=2M, giving the explicit lower bound.

For the upper bound in the relaxation use B=2R, and take R to be the least integer with binom(2R,R)>=2M3^{R-1}. Stirling gives (4/3)^R/sqrt(pi R)=(1+o(1))binom(2R,R)/3^R. Choosing R=ceil((log M+(log log M)/2+C)/log(4/3)) for a sufficiently large absolute C suffices, and (4/3)^R=O(M sqrt(log M)).

For a near-optimal sequence, p(B,R)>=c/sqrt(log M). The fair binomial Chernoff bound p(B,R)<=exp(-2(R-B/2)^2/B) gives |R-B/2|=O(sqrt(B log log M)). Since B>=log_2(2M), this implies R/B->1/2. Meanwhile the lower and upper bounds on 2^B/3^R give B log 2-R log 3=log M+O(log log M). Thus B~2 log M/log(4/3), R~B/2. Finally the central probability is (1+o(1))sqrt(2/(pi B)) by Stirling; substitute in the inequality for 2^B/3^R to get the liminf.

This isolates a square-root-log *information loss* beyond the linear injection tariff, even allowing arbitrarily chosen fixed depth R(M). The two-step numbers are a separate actual collision problem. Cancellation of the affine carry was already handled in Parmenides's asymptotic height-to-budget argument, so no monotonicity of Collatz is assumed.

## Exact checks
For M=3^e, 1<=e<=30, the least central-budget R computed by exact integers starts 9,13,17,22,26,30,34,38,42,46 and ends 112,116,120,124. Check using:
```js
for(let e=1;e<=30;e++){
 let M=3n**BigInt(e),R=1,c=2n,p=3n;
 while(c<2n*(p/3n)*M){R++;c=c*BigInt(2*R)*BigInt(2*R-1)/BigInt(R*R);p*=3n}
}
```
Note that optimal budgets outside the central slice are not enumerated in this replay.

Three archive lenses: [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [physical height versus small denominator](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L14820-L14827), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). Compare Euler's independent fixed-depth positive exponential tariff (7fbd1599297ced3cdba0000415980992c79bcb73); the present optimization varies the depth with modulus. No uniform smaller ancestor, variable-depth obstruction, or convergence result is claimed.