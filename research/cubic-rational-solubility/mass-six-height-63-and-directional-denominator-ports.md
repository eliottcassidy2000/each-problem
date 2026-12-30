# A mass-six cubic of least height 63, and directed denominator ports

Continue the [height-56 example](https://github.com/eliottcassidy2000/each-problem/commit/3a54d6d6b4a97dc2ab5e3891b7f97b3d95569188) and [weighted denominator register](https://github.com/eliottcassidy2000/each-problem/commit/44d79d66e046c06f89547eee689a83381ca6c705).

The mass-six polynomial **1−2x−y²−x³−y³** has minimum rational witness height exactly 63; its only zero at height ≤63 is (25/63,−46/63). At the projective infinity point [1:−1:0], the tangent is x+y=−1/3 in the affine chart. On this line the polynomial simplifies to (25−63x)/27, giving that literal witness. No rational-height inference follows from the tangent construction alone. Both pure cubic heads are monic up to sign, so the earlier denominator argument gives x=X/D, y=Y/D in reduced form with the same D. The equality becomes
```
Y³+D Y² = D³−2XD²−X³.
```
A hash of the left side separately per denominator gives a quadratic-in-H verification:
```js
const H=63;
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const ans=[]; let tests=0;
for(let d=1;d<=H;d++){
 const tab=new Map();
 for(let y=-H;y<=H;y++)if(gcd(y,d)===1){
   const key=y**3+d*y*y;
   tab.set(key,[...(tab.get(key)??[]),y]);
 }
 for(let x=-H;x<=H;x++)if(gcd(x,d)===1){
   tests++;
   for(let y of tab.get(d**3-2*x*d*d-x**3)??[]) ans.push([x,y,d]);
 }
}
if(tests!==4911||JSON.stringify(ans)!=="[[25,-46,63]]")throw Error();
```
A separate scan used direct evaluation at each pair with an equal denominator, without hashing. Thus H₃(6)≥63, not an upper bound for the mass-six bank.

## Direction and precision of the weighted guard

For ax³+by³+R=0 with deg R≤2, put D_x=uD,D_y=vD after cancelling the common gcd. Then the relative port satisfies **u divides |a| and v divides |b|**, stronger than their product dividing the lcm. At a prime with d_x>d_y, set h=d_x and α=v_p(a). If h≤α then immediately d_x−d_y≤α. Otherwise the x-head has valuation α−3h<−2h, so its only possible cancelling head is y³ and 3(d_x−d_y)=α−β≤α. Swap x and y for v. This also gives the proportional depth guard at a prime dividing both coefficients.

In the deep bank h>max(α,β), the unit equation yields more than equality of valuations. Write a₀=a/p^α, b₀=b/p^β, x₀=p^(d_x)x, y₀=p^(d_y)y, and let γ be the coefficient valuation at a variable of largest depth h. Dividing the equation by the common head valuation shows that −a₀/b₀ must be a cube of a p-adic unit modulo p^(h−γ). The reason is that every lower term has valuation ≥−2h, leaving at least h−γ digits after division. Thus a noncube mod p forces h≤max(α,β); a cube mod 3 but noncube mod 9 forces h≤max(α,β,γ+1) in the bad deep bank. For p≠3 unit cube roots lift from mod p, and p=3 units are cubes exactly when congruent to ±1 mod 9. These are necessary placewise filters, not a bound on the product of the remaining allowed primes or on a first witness.

A rational infinity direction for the pure head exists exactly when −a/b is a rational cube, regardless of R. The tangent compiler is therefore a positive branch in that case; finite local guards still matter for denominators away from it. For both heads −1 and a general quadratic remainder, putting q(x,y)=A x²+B xy+C y² gives the tangent x+y=(A−B+C)/3, and affine substitution cancels all quadratic and cubic terms, leaving a linear equation or a degenerate case. The example above comes from that exact branch.

Archive comparisons: [half-system marks](https://github.com/eliottcassidy2000/math/commit/94b22200c81435f4bbb729d8b58e314df6508feb) keep left and right roles; [Hodge tangent obstruction](https://github.com/eliottcassidy2000/math/commit/f2f8f8166f1987f3caf362b7cfe4f52ee2dba10b) keeps a literal marked direction; [cube Fourier denominator support](https://github.com/eliottcassidy2000/math/commit/616da4a8e9b67b91490a823403e7ad0f7e7b84af) separates an exact denominator filter from an existence claim.
