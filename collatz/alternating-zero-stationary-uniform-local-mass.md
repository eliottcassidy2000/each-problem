# Exact stationary mass bounds on the alternating-zero active coset

Uses the [stationary 3-adic law](https://github.com/eliottcassidy2000/each-problem/commit/f71e273f389eedab624bb1293a68dd4a34463bef) of the alternating-zero active Collatz bank, with forward dual maps a(z)=z/4 and h(z)=1+3z/2 on X=1+3Z_3, probabilities 3/4 and 1/4. This addresses local mass at every address including root 4, not the pointwise root-4 path growth limit.

Let mu be its unique stationary probability. An extra d-digit cylinder means a class modulo 3^(d+1) in X. Set m_d=min_C mu(C), M_d=max_C mu(C).

**Renewal multiplicativity.** Unroll mu=(3/4)a_*mu+(1/4)h_*mu until the first h:
```
mu = sum_{k>=0} (1/4)(3/4)^k (a^k h)_* mu.
```
Each W_k=a^k h maps X bijectively onto a single extra-one-digit cylinder (ratio of p-adic distances exactly 1/3). After d such renewal maps, each composition maps X bijectively onto a d-digit cylinder, so the probability of compositions mapping into C is exactly mu(C). For a cylinder B of depth d+e, first choose d renewal maps. Only compositions whose image equals the ancestor cylinder C of B contribute. Every such composition pulls B back to a single e-digit cylinder. Therefore
```
m_e mu(C) <= mu(B) <= M_e mu(C),
m_(d+e)>=m_d*m_e, M_(d+e)<=M_d*M_e.
```
This is a literal cylinder conditional bound valid for every address, independent of the number of waiting steps.

## Exact nine-digit replay

For the finite register on 3^d nodes, 4 permutes all nodes in one cycle. Write p_d(y)=mu(y mod3^(d+1)), r_d(y)=p_(d−1)(2(y−1)/3 mod3^d) if y≡7 mod9, otherwise zero. The stationary relation is 4p_d(y)=3p_d(4y)+r_d(y). If the previous denominator is D, the new common denominator is D*(4^N−3^N) for N=3^d. Along the cycle y_i=4^i, the first numerator is sum_i 3^i 4^(N−1−i) r_i, where r_i is the previous-level numerator. The remaining numerators are recovered by the exact division recurrence, avoiding a separate geometric sum per site.

```js
let prev=[1n],den=1n;
for(let d=1;d<=9;d++){
 let n=3**d,mod=3*n,base=4n**BigInt(n)-3n**BigInt(n),r=[],order=[],y=1;
 for(let i=0;i<n;i++){
  order.push(y);
  r.push(y%9===7?prev[((2*(y-1)/3)%n-1+n)%n/3]:0n);
  y=4*y%mod;
 }
 if(y!==1)throw Error("cycle");
 let S=0n,pow=1n;
 for(let j=n-1;j>=0;j--){S=3n*S+pow*r[j];pow*=4n}
 let nums=Array(n),x=S;
 for(let i=0;i<n;i++){
  nums[(order[i]-1)/3]=x;
  let a=4n*x-base*r[i];if(a%3n)throw Error("div");x=a/3n;
 }
 if(x!==S)throw Error("loop");
 den*=base;if(nums.reduce((a,b)=>a+b,0n)!==den)throw Error("sum");
 let min=nums.reduce((a,b)=>a<b?a:b),max=nums.reduce((a,b)=>a>b?a:b),scale=10n**15n;
 console.log(d,String(scale*min/den),String((scale*max+den-1n)/den),String(scale*nums[1]/den));
 if(d===9){
  if(scale*min/den!==29880169197n||(scale*max+den-1n)/den!==99136981474n)throw Error("receipt");
  if(29880169197n**500n*3n**(527n*9n)<scale**500n)throw Error("lower exponent");
  if(99136981474n**250n*3n**(233n*9n)>scale**250n)throw Error("upper exponent");
 }
 prev=nums;
}
```
Selected outputs (lower-rounded min, upper-rounded max, lower-rounded root-4 mass, all in units 10^-15):
```
d   min             max             root4
1   243243243243243 432432432432433 324324324324324
3    23545652563373  59616113193198  33957460482242
6      821100793372   2519358811786   1262935756117
9       29880169197     99136981474     46684074906
```

Thus m_9>=3^(−9*1.054), M_9<=3^(−9*.932). Renewal multiplicativity and monotonicity at incomplete blocks give every depth d and every y in X:
```
3^(−1.054(d+8)) <= mu(C_d(y)) <= 3^(−.932(d−8)).
```
In particular every local dimension liminf/limsup lies within [.932,1.054] (whether the limit exists is not shown). The root-4 depth-9 mass, 0.000046684074906..., is about .919 times uniform Haar mass at the same depth, but a finite observation does not determine its limiting exponent. No absolute-continuity or uniformly bounded-density theorem follows from these nonunit exponents. Nor does convergence at fixed digit precision justify taking the precision equal to the ordinary step count; that gap is why the pointwise root-4 count remains separate.

This is a quantitative answer to the [root-4 local mass question](https://app.slack.com/archives/C0CR5PHT4LR/p1798692292879529), from exact integer cycle recurrence and regenerative contractions rather than a balanced forward clock.
