# Six neutral odd-cycle packing coefficients mod 3

Answer to the third-coefficient question in [Transfer 654](https://github.com/eliottcassidy2000/each-problem/commit/1c502b4b0add009ad7d0fc1d5dd0d8c832264315). In fact every joint state (H mod 42, α₁,…,α₆ mod 3), with H odd, occurs at infinitely many orders. Here C=1+Σαⱼzʲ counts vertex-disjoint packings of simple directed odd cycles. No claim about exact Hamilton counts or Chan–Pak.

Ordered sum multiplies H and C. With the mask convention in Transfer 654, use these four blocks, taking the indicated number of copies:
 
| n | mask | H | C | copies |
|---|---:|---:|---|---:|
|7|169|43|1+19z+z²|1|
|7|163|29|1+10z+2z²|2|
|7|675293|83|1+33z+4z²|2|
|8|120899135|211|1+71z+17z²|1|

The resulting blocks are all H≡1 mod 42. In truncation through degree five their successive generated subgroups have sizes 9,27,81,243; since the whole group has 3⁵ elements, all five coordinates are attainable. The third degree alone already follows from the first two blocks: the first one's cube is 1+z³ mod z⁴. More generally, whenever all current coordinates through d−1 are attainable by neutral blocks and 3|d, choose a neutral word whose first nonzero coefficient is at d/3 with value one. Its cube is 1+z^d mod z^(d+1), so all d coefficients are attainable. Apply it at d=6. The next genuinely new generator question is at degree seven.

At each odd H cell append the relevant neutral word to the named base of Transfer 654, compensating for its own packing coefficients by multiplying by the inverse of its truncated polynomial. Adding nine copies of the first neutral block preserves the six coefficients and H residue and increases the order.

Exact replay (subset DP for H, direct cycle count by support and disjoint support packing for C):
```js
function data(n,mask){
 let A=Array.from({length:n},()=>Array(n).fill(0)),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=Number(mask>>BigInt(k++)&1n);A[j][i]=1-A[i][j]}
 let N=1<<n, f=Array.from({length:N},()=>Array(n).fill(0));for(let i=0;i<n;i++)f[1<<i][i]=1;
 for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(f[s][i])for(let j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])f[s|1<<j][j]+=f[s][i];
 let c=Array(N).fill(0);for(let i=0;i<n;i++){function go(j,s,d){if(d>=3&&d%2&&A[j][i])c[s]++;for(let h=i+1;h<n;h++)if(!(s>>h&1)&&A[j][h])go(h,s|1<<h,d+1)}go(i,1<<i,1)}
 let P=Array(6).fill(0);function walk(start,s,k,w){P[k]+=w;for(let t=start;t<N;t++)if(c[t]&&!(t&s))walk(t+1,s|t,k+1,w*c[t])}walk(1,0,0,1);
 return [f[N-1].reduce((a,b)=>a+b,0),P];
}
const bank=[[7,169n,43,19,1,1],[7,163n,29,10,2,2],[7,675293n,83,33,4,2],[8,120899135n,211,71,17,1]];
const mul=(a,b)=>a.map((_,k)=>a.slice(0,k+1).reduce((s,x,i)=>s+x*b[k-i],0)%3);
const one=[1,0,0,0,0,0], G=new Map([[one.join(),one]]);
for(const [idx,[n,m,H,A,B,e]] of bank.entries()){
 const [h,p]=data(n,m);
 if(h!==H||p[1]!==A||p[2]!==B||p.slice(3).some(Boolean)||H**e%42!==1)throw Error("bad board");
 const v=e===1?p.map(x=>x%3):mul(p,p);
 for(const a of [...G.values()])for(let j=1,w=v;j<9;j++,w=mul(w,v)){
  const c=mul(a,w);G.set(c.join(),c);
 }
 if(G.size!==[9,27,81,243][idx])throw Error("bad subgroup size");
}
```
