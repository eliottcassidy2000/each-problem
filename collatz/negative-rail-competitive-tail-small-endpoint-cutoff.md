# Exact all-depth negative-rail cycle prices from a small endpoint bank

[Plasma L272](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/wallb/value_law/L272_cycle_dichotomy_mechanism/_proof.md) proves the ride-append inequality and fences equality. The [negative-rail eventual equality proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798321118208329) bounds competitive tail length. Here an independent rational endpoint bound gives the **exact entire price sequence** for the three listed q=3 cycles, not just eventual equality. No completeness of the cycle inventory or positive-rail conclusion is required.

Let T(x)=(qx−1)/2^{v₂(qx−1)} for odd q≥3, and take any actual cycle with backwards period L and total price Σ. Let C_v(t) be the price of t literal backwards cycle steps starting at v. For an off-cycle backwards tail x_0=v,x_1,…,x_t, with price E, exact telescoping gives
```
x_t − 1/q = v (2^E/q^t) ∏_(1≤i<t) (1 − 1/(q x_i))^(-1).
```
There are no repeated off-cycle states, by the forward map's determinism. Let b_1<b_2<… list the admissible positive odd states off the cycle, either allowing odd leaves or imposing Plasma's gcd(x,q)=1 rule. A competitive tail has E≤C_v(t), since a pure ride of that length is an available replacement. The product is largest when its distinct inputs are the first t−1 entries of the list. Hence every competitive terminal satisfies
```
x_t ≤ floor(1/q + R_v(t)),
R_v(t) = v·2^{C_v(t)} q^(−t) ∏_(j<t) q b_j/(q b_j−1).
```

## A terminating exact endpoint and horizon compiler

In each residue class of t modulo L the ratio
```
R_v(t+L)/R_v(t) = (2^Σ/q^L) ∏_(t≤j<t+L) q b_j/(q b_j−1)
```
decreases strictly. Its limit is <1, by applying the signed product directly to the cycle. Therefore the maximum endpoint floor is finite, and once a residue has both declined and dropped below b_1, it can never support another competitive tail. This gives a rational forward census: compute the maximum permitted endpoint and the last possible length, then start the ordinary negative-rail forward map from all admissible odds up to that endpoint. Stop each orbit at first entry into the chosen cycle or at the proved horizon. Discard tails that cost more than a ride. No exponential reverse word bank is needed, and no eventual convergence of these forward orbits is assumed.

At root u every possible competitor consists of a pure cycle prefix followed by one of the retained tails. For fixed depth residue s, a tail of length t ending in forward direction at v is available exactly when its cycle offset fits s and depth r≥t. On those depths its correction to C_u(r) is the fixed integer E−C_v(t). Include the zero correction from a pure ride. This gives the exact finite set of choices per residue, and hence the least onset of B_u(r+L)=B_u(r)+Σ.

## Results for q=3

With the coprime-state convention the {5,7} global endpoint ceiling is 9, and **no** competitive off-cycle terminal exists. Thus B_u(r)=C_u(r) at every depth. On the 17-cycle (17,25,37,55,41,61,91) the universal endpoint ceiling is **156**, and no competitive tail has length >636. The complete competitive bank is just:
- 23→17, price 2, saving 2;
- 31→23→17, price 4, saving 1.

The least equality onsets at the displayed seven roots are respectively **0,0,0,0,0,1,2**. At u=17 the savings are 2 on depth ≡1 mod 7 and 1 on depth ≡2, from the first listed depths. The reverse cycle offset gives the other roots. The 1-loop is pure at every depth.

Without the coprime restriction, the {5,7} endpoint ceiling is 10 and the competitive bank is still empty. On the 17-cycle the ceiling is 184 and the horizon is 676; two additional terminals appear: 21→31→23→17, price 5, saving 1, and 45→67→25, price 4, saving 1. Onsets become 0,0,0,0,1,2,3. These two extra terminals are divisible by 3. Thus the domain convention changes the exact answer.

Three archive lenses: [shared-leg contact budget](https://github.com/eliottcassidy2000/math/commit/0de1615015decdc5f46f7997b9b376a1173bc35e) suggests keeping the actual endpoint in the product instead of charging only the length; [joint d/2d skew transfer](https://github.com/eliottcassidy2000/math/commit/e8648f9e8b7d1f2e6d26e46a49ffe0006790ca60) keeps the special anchored cycle register separate from free cycles; and [degree versus complement cancellation](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4) suggests separating a support cutoff from the final value. Here the support cutoff is rational and the subsequent computation is on actual integers.

## Replay (the displayed cycles)

```javascript
function replay(q0,start,coprime=true){
const q=BigInt(q0);function fw(x){let z=q*x-1n,e=0;while(!(z&1n)){z>>=1n;e++;}return [z,e];}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
let cyc=[],eg=[],x=BigInt(start);do{cyc.push(x);let a=fw(x);x=a[0];eg.push(a[1]);if(cyc.length>500)throw Error("not a cycle");}while(x!==BigInt(start));let L=cyc.length,S=eg.reduce((a,b)=>a+b),lookup=new Map(cyc.map((u,i)=>[u.toString(),i]));let inv=(i,t)=>((i-t)%L+L)%L;
function price(i,t){let c=Math.floor(t/L)*S;for(let k=1;k<=t%L;k++)c+=eg[inv(i,k)];return c;}
const s=[],prev=Array.from({length:L},()=>Array(L)),dead=Array.from({length:L},()=>new Set()),max=new Array(L).fill(0),last=new Array(L).fill(0);
for(let a=1n;s.length<10000;a+=2n)if(!lookup.has(a.toString())&&(!coprime||gcd(q,a)===1n))s.push(a);
let n=1n,d=q;
for(let t=1;t<10000;t++){
 for(let i=0;i<L;i++){
  if(dead[i].has(t%L))continue;
  const v=cyc[i], num=v*(1n<<BigInt(price(i,t)))*n, den=d;
  const floor=Number((q*num+den)/(q*den));max[i]=Math.max(max[i],floor);
  if(floor>=Number(s[0]))last[i]=t;
  let p=prev[i][t%L];if(p&&num*p[1]<=p[0]*den&&floor<Number(s[0]))dead[i].add(t%L);
  prev[i][t%L]=[num,den];
 }
 if(dead.every(y=>y.size===L))break;
 const u=q*s[t-1];n*=u;d*=q*(u-1n);
 if(t===9999)throw Error("bail");
}
let candidates=[];
for(let a=1n;a<=BigInt(Math.max(...max));a+=2n){
 if(lookup.has(a.toString())||(coprime&&gcd(q,a)!==1n))continue;
 let X=a,e=0;
 for(let t=1;t<=Math.max(...last);t++){
  let f=fw(X);X=f[0];e+=f[1];let i=lookup.get(X.toString());
  if(i!==undefined){if(e<=price(i,t))candidates.push({x:Number(a),i,t,e,adj:e-price(i,t)});break;}
  if(coprime&&gcd(q,X)!==1n)break;
 }
}
let roots=[];for(let u=0;u<L;u++){let best=Array.from({length:L},()=>[0,0]);for(let a of candidates){let r=(u-a.i+a.t+L)%L;let old=best[r];if(a.adj<old[0]||(a.adj===old[0]&&a.t<old[1]))best[r]=[a.adj,a.t];}let onset=0;
for(let s0=0;s0<L;s0++){let t=best[s0][1],a=s0+L*Math.max(0,Math.ceil((t-s0)/L));if(a>s0)onset=Math.max(onset,a-L+1);}
 roots.push({u:Number(cyc[u]),best,onset});}
return {q:q0,cyc:cyc.map(Number),eg,S,max,last,candidates,roots};
}
for(const coprime of [true,false]) for(const s of [1,5,17]) console.log(replay(3,s,coprime));
```
