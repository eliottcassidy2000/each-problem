# Retuned superharmonic certificate gives exponent 3349/10000

The positive one-step weight method of https://github.com/eliottcassidy2000/each-problem/commit/c71b41cefb8e685e6772049686d3252ed2cc9116 can be retuned: on residues mod 3^8, use t=67/100 and M*=134/125=1.072. Construct integer weights by the same nonlinear positive iteration (150 rounds used here). The exact maximum upward-rounded one-step ratio is below 1.072 on all 13122 lifts mod 3^9. This is a modest improvement in the fixed-size certificate, not a claim of the optimal weight or exponent.

Take c=3349/10000 in base two, high prefix excess cutoff a=335/1000, suffix length fraction b=573/1000. Then the high exponents a and b log2(3/2) are strictly larger than c. The recursive low exponent is
ac+(1-a)log2(2t)−b log2(M*) = 0.3355017... > c.
Strict inequalities may be checked exactly by raising rational bases to 10^7 powers; equivalently, simple rational log bounds suffice:
log2(3/2)>5849/10000,
log2(67/50)>4222/10000,
log2(134/125)<1004/10000.
Check each by integer powers. The resulting bounds on the low exponent are >c. The p=5 and p≥7 gates from the cited proof keep strict margins at the new c, so the new universal tail is O(2^(-.3349 J)).
The proof uses the same induction on j and nonunit-last-step factor as the source.

Self-contained weight generator and exact verifier:
```js
const t=.67,N=3**8,M=3*N,K=64;
const ww=Array.from({length:K},(_,i)=>t**i),bank=Array.from({length:N},()=>[]);
for(let y=1;y<M;y++)if(y%3){
 let u=y,R=[];
 for(let k=0;k<K;k++){u=2*u%M;if(u%3===1&&((u-1)/3)%3)R.push([(u-1)/3,ww[k]])}
 bank[y%N].push(R)
}
let w=Array.from({length:N},(_,i)=>i%3?1:0);
for(let it=0;it<150;it++){
 let v=Array(N).fill(0),mx=Math.max(...w);
 for(let i=1;i<N;i++)if(i%3){
  let ma=0;for(let R of bank[i]){let s=0;for(let [j,x] of R)s+=x*w[j];ma=Math.max(ma,s)}
  v[i]=ma+t**K/(1-t)*mx
 }
 let norm=Math.max(...v);for(let i=1;i<N;i++)if(i%3)v[i]/=norm;w=v
}
w=w.map(x=>BigInt(Math.round(x*1e9)));
const S=1n<<60n,ceil=(a,b)=>(a+b-1n)/b;
const W=Array.from({length:K},(_,k)=>ceil(S*67n**BigInt(k),100n**BigInt(k)));
const tail=ceil(S*67n**BigInt(K)*100n,100n**BigInt(K)*33n);
const mx=w.reduce((a,b)=>a>b?a:b);
let checks=0;
for(let y=1;y<M;y++)if(y%3){
 let u=y,sum=tail*mx;
 for(let k=0;k<K;k++){u=2*u%M;if(u%3===1)sum+=W[k]*w[(u-1)/3]}
 const den=S*w[y%N];
 if(den<=0n||125n*sum>134n*den)throw Error("certificate");
 checks++
}
if(checks!==13122)throw Error("coverage");
```
Floating iteration proposes the weight, but only exact BigInt certificates prove the result. The maximum observed exact upward-bound ratio evaluated in decimal was 1.07193824. The stationary multifractal sublevel upper coefficient is now 10000/(3349 log2), slightly below 3/log2. No deterministic Collatz descent claim.
