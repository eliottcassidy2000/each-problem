# Uniform physical ancestor exponent 67/100 with only 18 inverse gaps
2026-12-30. Improves the 0.65, 2/3 and 0.64 finite worst-case potentials, while keeping the smaller alphabet 1..18. The proof is the stopped inverse tree argument of https://github.com/eliottcassidy2000/each-problem/commit/74a29fcbe511f488a10f67d849a99fa42c12bfe4 (virtual growth >=4/3, bounded overshoot, off-cycle injection).

Set Q=3^9=19683, P=3Q, integer scale D=10^12, potential scale L=10^9. s=67/100. Let K_a be the integer lower bound below to D*(3/2^max(a,2))^s. Initialize all unit states to L, then apply 40 iterations of the exact min-over-lifts weighted operator, normalized to max L, rounding down in integers. Resulting potential has minimum 144831079 (units only). Every one of 39366 physical lift rows satisfies weighted sum >=1.0002 D times its state weight. The minimum slack of *10000·sum−10002·D·weight* is 92331985639551160000. This is a short deterministic all-integer certificate, rather than a fitted numeric vector.

```js
const D=10n**12n,L=10n**9n,Q=19683,P=Q*3,m=18;
const K=[0n,824690603916n,824690603916n,518323559482n,325769823299n,204748512451n,128685809282n,80879891689n,50833552791n,31949227866n,20080303367n,12620604948n,7932134607n,4985399645n,3133357015n,1969335837n,1237740743n,777928334n,488933160n];
for(let a=1;a<=m;a++)if(K[a]**100n*2n**BigInt(67*Math.max(a,2))>D**100n*3n**67n)throw Error("power");
let pow=[1];for(let j=1;j<=m;j++)pow.push(2*pow[j-1]%P);
let h=Array.from({length:Q},(_,i)=>i%3?L:0n);
function step(h){
 let v=Array(Q).fill(0n),M=0n;
 for(let r=1;r<Q;r++)if(r%3){
  let best=null;
  for(let j=0;j<3;j++){
   let total=0n;
   for(let a=r%3===2?1:2;a<=m;a+=2){
    let w=(pow[a]*(r+j*Q)%P-1)/3;
    if(w%3)total+=K[a]*h[w];
   }
   if(best===null||total<best)best=total;
  }
  v[r]=best;if(best>M)M=best;
 }
 return {v,M};
}
for(let i=0;i<40;i++){let {v,M}=step(h);h=v.map(x=>L*x/M)}
let {v}=step(h),min=null;
for(let i=1;i<Q;i++)if(i%3){
 if(h[i]<=0n)throw Error("positive");
 let slack=10000n*v[i]-10002n*D*h[i];
 if(min===null||slack<min)min=slack;
}
if(min!==92331985639551160000n)throw Error("certificate");
console.log(String(min));
```

Since the min covers all three physical lifts, the proof uses no distribution or independence hypothesis. Every positive odd unit u has >=cR^.67 actual distinct odd unit ancestors <Ru after O(log R) odd steps. The marked initially-novel root bank carries this exponent unchanged. This improves only that uniform lower bound, not its optimality or global convergence.
