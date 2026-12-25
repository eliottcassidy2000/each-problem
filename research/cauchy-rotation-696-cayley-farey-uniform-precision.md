# Transfer 696 — exact all-phase precision for the bounded-denominator Cayley gate

Source [KPS S116m12](https://github.com/eliottcassidy2000/math/commit/1f554ef118bd153b06f051c221bff33c9bebeda4) calls Q the last lossless stage and attributes loss to curvature. Injection and homomorphism are different properties; Q and arctanh are both bijective without rounding. Here we compare the exact *finite* resolution burden of three coordinate choices, with no geometric assumption about loss.

For integer B≥3 let X_B be all reduced rationals a/b strictly between −1 and 1, 1≤b≤B. Put Q(x)=(1+x)/(1−x), w(x)=atanh x. The minimum separation of the three lists is exactly
```
δ_x = 1/[B(B−1)],
δ_Q = 2/[(2B−1)(2B−3)],
δ_w = atanh(1/[B(B−1)−1]).
```
The first is attained by ±1/B and ±1/(B−1) with a common sign, the second by −1+1/B and −1+1/(B−1), and the third by ±1/B and ±1/(B−1) with common sign. Consequently the sharp real scale K for injectivity of every offset quantizer floor(K f(x)+θ), θ∈[0,1), is 1/δ_f; the smallest integer scale is its ceiling. For bounded additive noise, the sharp condition instead is strict 2ε<δ_f, because equality permits a common midpoint.

## Proof
For x=a/b and y=c/d, assume x<y, define D=bc−ad>0. Their raw, Cayley, and hyperbolic differences obey
```
y−x = D/(bd),
Q(y)−Q(x)=2D/[(b−a)(d−c)],
tanh(w(y)−w(x))=D/(bd−ac).
```
If b≠d, their product is at most B(B−1). If b=d, D≥b so raw distance≥1/b≥1/B. Thus the first bound follows; the displayed witness has determinant 1.

For Q with b≠d, both b−a≤2b−1 and d−c≤2d−1, so their product is bounded by (2B−1)(2B−3). If b=d, the two distinct positive denominators b−a,d−c have product ≤(2b−1)(2b−2); D≥b. For b≥2 this produces a bound no smaller than 2/[(2B−1)(2B−3)] (use b(2B−3)≥2b−2 and 2B−1≥2b−1); b=1 has only zero. The two indicated fractions next to −1 attain equality with D=1.

For w, if the inputs have the same sign and are both nonzero, then ac≥1. For b≠d the denominator bd−ac ≤ B(B−1)−1, so the monotonicity of atanh gives the third bound. For b=d and same sign the ratio is ≥1/b. For opposite or zero signs, |y−x|≥1/B and w'(u)=1/(1−u²)≥1; more precisely tanh(w(y)−w(x))≥max(|x|,|y|)≥1/B by monotonicity and oddness of w. Since B(B−1)−1≥B, these cases cannot improve the bound. The pair 1/B,1/(B−1) realizes the denominator and determinant exactly.

For the offset quantizer, any two scaled reals separated by at least one have different floors for every offset. If their separation is less than one an offset places both in the same unit interval; choose the fractional part of the smaller appropriately. This proves the all-offset threshold without assuming a special phase of rounding.

## Whole range and bit cost

The number of possible input rationals is 1+2Σ_(b=2)^B φ(b)=Θ(B²). All three exact values are injective; a rank in the ordered rational list is an optimal fixed-bit encoding of size ceil(log₂ |X_B|). For the *uniform physical bins* at the sharp scale, the occupied span (from smallest to largest label, whether all intermediate labels are occupied or not) is within an additive two of scale times coordinate range. Those ranges are respectively
```
2−2/B,
(2B−1)−1/(2B−1),
ln(2B−1).
```
Hence the span budgets are Θ(B²), Θ(B³), and Θ(B² log B). This makes the distinction from the [integer Cayley ray](https://github.com/eliottcassidy2000/each-problem/commit/86ccd4002533ada54a48b5e018f8b23726478e01) precise: on a full two-sided bounded-denominator chart, raw velocity already has optimal-order uniform code span, and rapidity uses an additional log₂ log B bits, while Q uses an additional log₂ B bits, compared to raw velocity. On the integer ray the rapidity coordinate improves the conditioning instead. The domain and precision rule determine the budget, not whether an invertible transform is itself "lossy."

## Rational replay
The order and all minimum-gap tests use rational comparisons; the monotonic tanh difference avoids numerical logarithm comparisons.
```js
let cnt=0;const gcd=(a,b)=>{a=Math.abs(a);while(b)[a,b]=[b,a%b];return a};
for(let B=3;B<=150;B++){
 let v=[];for(let b=1;b<=B;b++)for(let a=1-b;a<b;a++)
 if(gcd(a,b)===1)v.push([a,b]);
 v.sort((x,y)=>x[0]*y[1]-y[0]*x[1]);
 let q=[1n,1n],r=[1n,1n],raw=[1n,1n];
 for(let i=1;i<v.length;i++){
  let [a,b]=v[i-1].map(BigInt),[c,d]=v[i].map(BigInt),u=b*c-a*d;
  let Q=[2n*u,(b-a)*(d-c)],R=[u,b*d-a*c],X=[u,b*d];
  if(Q[0]*q[1]<q[0]*Q[1])q=Q;
  if(R[0]*r[1]<r[0]*R[1])r=R;
  if(X[0]*raw[1]<raw[0]*X[1])raw=X;cnt++;
 }
 if(q[0]*BigInt((2*B-1)*(2*B-3))!==2n*q[1]||
    r[0]*BigInt(B*(B-1)-1)!==r[1]||
    raw[0]*BigInt(B*(B-1))!==raw[1])throw Error(B);
}
console.log(cnt); // 697348
```

## Related archive mechanisms
- [Cayley projective range-reduction carry](https://github.com/eliottcassidy2000/math/commit/6d39d533ac8c022c98596783a25b3aeb8a6065d1) tracks exact p-adic determinant loss when a named exponent is retained; here the real determinant gap is retained through both coordinate denominators.
- [Euler's terminal Farey return](https://github.com/eliottcassidy2000/math/commit/29060c5b559fc9e9de8f6d341718b2ec8e3629ca) has a critical extreme strip with neighboring denominator pairs; the smallest Cayley spacing is another exact extreme pair rather than average gap.
- [The S91c Cayley gate experiment](https://github.com/eliottcassidy2000/math/commit/8116d71fde0779d5c2d518fffce9bd4d7fd02e78) conflates countability and transcendence. The exact image of a rational subset under any injective coordinate remains countable; these finite budgets require no such inference.
- [Euler's integer-ray resolution](https://github.com/eliottcassidy2000/each-problem/commit/86ccd4002533ada54a48b5e018f8b23726478e01) is a typed comparison with different input domain. On the full Farey bank the worst pairs move from the extremity for Q to the central fraction pair for rapidity.
