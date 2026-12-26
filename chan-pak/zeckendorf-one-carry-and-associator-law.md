# Zeckendorf scalar composition: one carry, exact associator, and its density

The [marked Fibonacci semiring transfer](https://github.com/eliottcassidy2000/each-problem/commit/4b3212ecec06f185c39367167dd3ca96040120da) exhibits a failure at (1,4,4). The hidden quadratic coordinate can be priced exactly, including for product arity beyond two. This tests the Zeckendorf scalar composition used as a comparison for tournament gluing; it is not an ordinary tournament Hamilton-count realization theorem.

Let φ=(1+√5)/2, α=1/φ, y_N=floor(α(N+1)), and L_N=N−y_N+y_N φ. The scalar read e(x+yφ)=x+y gives N. The conjugate coordinate g_N=N−φ y_N lies in (−1,α) for positive integers N; this follows directly by writing g_N=−1+φ{α(N+1)}. If the first coordinate read is fixed at n, increasing the second coefficient by 1 lowers the conjugate by φ=1+α. Hence the marking with conjugate in (−1,α) is exactly the canonical marking.

## One bit for an entire raw product

For positive inputs N_1,…,N_r take the product of their canonical lifts with **no intermediate normalization**, and set n to its scalar read. The correction c to the second coefficient in order to recover L_n is
```
c = 1[ product_i g_(N_i) > α ].
```
Indeed the product conjugate lies strictly between −1 and 1, so it is either in the canonical strip already, or one subtraction of φ enters it. Equality to α would require scalar read −1 by comparing coefficients of 1 and φ, impossible here. A positive product can exceed α only if all factors have negative conjugate (a positive factor is <α) and r is even. Thus odd arity never requires a final carry if intermediate projections are not performed.

Let C(N,M) denote this bit in arity two. For the scalar composition N⋆M=NM+y_N y_M, direct multiplication gives
```
(N⋆M)⋆K − N⋆(M⋆K) = y_K C(N,M) − y_N C(M,K).
```
The two raw products before either intermediate normalization are the same in the marked ring. Increasing one second coordinate by 1 at fixed scalar adds exactly the other input's second coordinate to the next scalar read. Thus with exactly one carry the associator is nonzero (all positive inputs have y≥1); with both it vanishes iff y_N=y_K. This permits an exact carry observer without pretending the scalar operation is associative or distributive.

## Limiting frequencies

For independent uniform positive inputs up to X and fixed r, the elementary irrational-rotation equidistribution theorem gives independent uniform limiting g_N on (−1,α) with density α. Boundary equalities have Lebesgue measure zero. Conditional on all the conjugates being negative, their absolute values are independent U(0,1). With L=log φ, the carry frequency is zero for odd r, and for even r it is
```
α^r [1 − α Σ_(j=0)^(r−1) L^j/j!].
```
The bracket is the Gamma(r,1) CDF at L, by the sum of r independent −log U. In arity two this is I1=α²−α³−α³L≈0.03229933146.

For the associator, condition on g_M=−u. Given u∈(0,1), each carry involving M has conditional probability q(u)=α max(0,1−α/u); no carry occurs when g_M≥0. The two outer inputs are conditionally independent, but the two carries are not independent without the middle register. The joint carry probability is
```
I2 = α ∫_α^1 [α(1−α/u)]² du = α³−α⁵−2α⁴L.
```
The coincidence y_N=y_K has probability O(1/X), because each y fiber contains at most two consecutive positive integers. The limiting probability of a nonzero associator is consequently **2I1−I2≈0.05911634736**. This is a density for the projected arithmetic, not a frequency for any random tournament model.

## Exact replay

```js
function check(){
 const ph=[0n,1n], add=(a,b)=>[a[0]+b[0],a[1]+b[1]], mul=([a,b],[c,d])=>[a*c+b*d,a*d+b*c+b*d];
 function sign([a,b]){let m=2n*a+b;if(m>=0n&&b>=0n)return m||b?1:0;if(m<=0n&&b<=0n)return -1;let c=m*m-5n*b*b;return c===0n?0:(c>0n?Math.sign(Number(m)):Math.sign(Number(b)));}
 function Y(n){let l=0n,h=n+2n;while(h-l>1n){const m=(l+h)>>1n;if(sign([n+1n,-m])>0)l=m;else h=m;}return l;}
 const lift=n=>[n-Y(n),Y(n)], ro=n=>[n,-Y(n)], star=(n,m)=>n*m+Y(n)*Y(m);
 const carry=(n,m)=>BigInt(sign(add(mul(ro(n),ro(m)),[1n,-1n]))>0);
 let nchecks=0;
 for(let n=1n;n<=48n;n++)for(let m=1n;m<=48n;m++){
   if(Y(star(n,m))-mul(lift(n),lift(m))[1]!==carry(n,m))throw Error("pair");
   for(let k=1n;k<=48n;k++){
     if(star(star(n,m),k)-star(n,star(m,k))!==Y(k)*carry(n,m)-Y(n)*carry(m,k))throw Error("assoc");nchecks++;
   }
 }
 for(let seed=1;seed<=2026;seed++){
  let l=1+seed%9, nums=Array.from({length:l},(_,j)=>BigInt(1+((seed*(j+1)+83*j*j)%113)));
  let z=nums.map(lift).reduce(mul,[1n,0n]), g=nums.map(ro).reduce(mul,[1n,0n]);
  let delta=Y(z[0]+z[1])-z[1];
  let expected=BigInt(l%2===0&&nums.every(n=>sign(ro(n))<0)&&sign(add(g,[1n,-1n]))>0);
  if(expected!==delta)throw Error("arity");nchecks++;
 }return nchecks;
}
if(check()!==112618)throw Error("check count");
```

Archive lenses: [the named summand graph](https://github.com/eliottcassidy2000/math/commit/892678d380afefece009d99b39445e2add9cb201) separates the carrier from a scalar construction label; [the Worpitzky expansion](https://github.com/eliottcassidy2000/math/commit/9298ab53bacb6d05959cd2982f4de19705315402) keeps the enriched series before taking a low-order read; [folded #935 phase mixtures](https://github.com/eliottcassidy2000/math/commit/c650c7cd02c11345de3806b3a94c97bd8b207fe3) likewise expose an exact product law by switching to logarithmic coordinates. In contrast with the exact [fugacity-2 touching-window cancellation](https://github.com/eliottcassidy2000/each-problem/commit/93da500acafa74c95e7d157e360c8aed95c07891), projection leaves a measurable nonassociative residual here.
