# Wheel 255 has bounded tent defects; wheel 285 grows at a doubled period

For the normalized unit-scale sharp tent, let D_M(q) be the smallest number of marked labels not coprime to M, minimizing over both entrance and translation but keeping a **single signed tent**. The two nearby wheels give different exact laws:

| M | prime factors | least eventual step | D increase | sharp onset | D(100000) |
|---:|---|---:|---:|---:|---:|
| 255 | 3,5,17 | 255 | 0 | 286 | 2 |
| 285 | 3,5,19 | 570 | 2 | 946 | 351 |

Here a step P means D(q+P)=D(q)+increase for all q starting at the onset. On 285 the minimum defects eventually grow at 1/285 per unit of q, but **285 itself is not an affine period**. With K=0,…,7 allowed misses, the last possible integer widths are respectively 565, 577, 1135, 1144, 1705, 1714, 2275, 2284. If an actual packet starts above all wheel primes, any nonunit marked label is genuinely composite.

In contrast, on 255 the eventual distribution over 255 parameter classes is 48 with 0 defects, 21 with 1, 166 with 2, and 20 with 3. Exactly 25 of the 128 unit classes have zero defects. Thus among large **prime width parameters** the relative density surviving this particular wheel is 25/128 by the prime number theorem in fixed arithmetic progressions. That is a proportion of width parameters with an abstract wheel witness, not a density of prime packets.

This extends the [exact smaller-wheel table](https://github.com/eliottcassidy2000/each-problem/commit/51bcd1154778d9fd217353d80824ee73a62198d3) and is complementary to the [disjoint-block lower bound for larger pair wheels](https://github.com/eliottcassidy2000/each-problem/blob/991f9ff51805250451c8968f6c1eec526a27c6da/gilbreath/seven-prime-wheel-disjoint-end-eight-defect-certificate.md). It does not force survival on any other wheel. In the seven-prime setting with scale coprime to 15, the 285 law applies whenever 19 is omitted, regardless of which other factors are omitted.

## Exact min-plus recurrence

Let I(t) be 1 at a nonunit residue, 0 otherwise. Store the minimum number of missed labels in a rising half at state (v,t), the current normalized half-gap and last label. Start with two equal gaps so the cost is I(t)+I(t−2v)+I(t−4v). Appending signed increment h gives the cell update min(F(v−h,t−2v),F(v+h,t−2v))+I(t). It neither drops failed paths nor duplicates sign words across wheels.

For the reflected second half, the shared center gap has endpoint labels t−2v and t. Negating both half-gap and label changes no unit indicator, so the needed partner is the state (−v,t−2v) in the same rising table. Subtract I(t)+I(t−2v) from the sum of the two costs. Taking the least such value gives exactly D_M(q); both half-optima lift over the integers with their common residue seam because the chosen signs determine height differences, and a sufficiently large multiple of M added to the initial half-gap ensures positivity. The first label can then be lifted above every wheel prime.

At 255 the rising state vector is identical at q=510 and 765; at 285 it increases by one in every named cell between q=1140 and 1710. Since the driving phase agrees, the affine min-plus recurrence propagates this equality indefinitely, and the full costs increase by twice the half-vector increase. For smaller q the replay finds the last mismatch with each eventual law. To check least periods, subtract the rational slope. The resulting periodic sequence can only shorten to a divisor of the witnessed period. At 285 slope 1/285 requires an integer shift of a multiple of 285; the attained 285-step differences in the tail include both 0 and 2, excluding 285. At 255 every proper divisor fails the finite period check.

## Replay

```js
function minplus(ps,L){
 const P=ps.reduce((a,b)=>a*b,1),S=P*P,mod=x=>(x%P+P)%P;
 const I=Uint8Array.from({length:P},(_,t)=>+ps.some(p=>t%p===0));let F=new Int16Array(S),G=F.slice(),V=[],Q=[];
 for(let v=0;v<P;v++)for(let t=0;t<P;t++)F[v*P+t]=I[t]+I[mod(t-2*v)]+I[mod(t-4*v)];
 for(let q=0;q<=L;q++){
  let best=2*q+4;
  for(let v=0;v<P;v++){const v0=v*P,y0=mod(-v)*P;let l=mod(-2*v);for(let t=0;t<P;t++){let f=F[v0+t]+F[y0+l]-I[t]-I[l];if(f<best)best=f;l++;if(l===P)l=0;}}
  V.push(best);
  if(q%P===0){for(const [t,Z] of Q){const d=F[0]-Z[0];if(F.every((f,i)=>f-Z[i]===d))return {q,t,d,V};}Q.push([q,F.slice()]);}
  let h=(q+1)%P;
  for(let v=0;v<P;v++){const a=mod(v-h)*P,b=mod(v+h)*P,v0=v*P;let l=mod(-2*v);for(let t=0;t<P;t++){G[v0+t]=Math.min(F[a+l],F[b+l])+I[t];l++;if(l===P)l=0;}}
  [F,G]=[G,F];
 }return {V};
}
for(const [ps,T,B,D,onset] of [
 [[3,5,17],510,765,0,286],[[3,5,19],1140,1710,1,946]
]){
 const z=minplus(ps,B),P=B-T;
 if(z.t!==T||z.q!==B||z.d!==D)throw Error("frontier repeat");
 const f=q=>q<T?z.V[q]:z.V[T+(q-T)%P]+2*D*Math.floor((q-T)/P);
 let last=-1;for(let i=0;i<T;i++)if(f(i+P)!==f(i)+2*D)last=i;
 if(last+1!==onset)throw Error("onset");
 for(let h=1;h<P;h++)if(P%h===0&&2*D*h%P===0&&
   Array.from({length:P},(_,i)=>f(T+i+h)-f(T+i)).every(x=>x===2*D*h/P))
    throw Error("shorter eventual period");
 if(P===255){
  const H=[0,0,0,0];let zc=0;
  for(let i=T;i<B;i++){const d=f(i);H[d]++;if(!d&&ps.every(p=>i%p))zc++;}
  if(String(H)!=="48,21,166,20"||zc!==25||f(100000)!==2)throw Error("255 stats");
 }else{
  const K=Array(8).fill(0);
  for(let q=2;q<T+8*P;q++)for(let k=f(q);k<8;k++)K[k]=q;
  if(String(K)!=="565,577,1135,1144,1705,1714,2275,2284"||f(100000)!==351)throw Error("285 stats");
 }
}
```
