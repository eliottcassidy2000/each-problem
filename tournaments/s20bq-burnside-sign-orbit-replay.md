# S20bq court case: corrected signed orbit tracing

Actual [court case S20bq](https://github.com/eliottcassidy2000/math/commit/48b961402b09dd960f443e88e2e15739d3aabc90) is open in the historical source because its tracer returns 5,15,66 at n=4,5,6 rather than 4,12,56. The earlier [signed partition proof](https://github.com/eliottcassidy2000/each-problem/commit/9ea113a1d32475611c7d6bb3861480a0aff2c5c1) gives the all-order answer. Here is a literal implementation of the originally proposed orbit tracer, including converse action, independently checked through order eight. The source commit contains only the case note, not the failed script, so this is a replacement algorithm rather than diagnosis of its precise buggy source line.

At every transition from ordered canonical pair (i,j), i<j, read the sign p(i)>p(j) BEFORE re-canonicalizing. Accumulate XOR until the same UNORDERED pair index recurs. The ordinary orientation coefficient is consistent iff the accumulated XOR is zero. The signed converse action is consistent iff the XOR equals orbit-length mod2. Every compatible orbit contributes two choices, every incompatible orbit annihilates the entire fixed count.

```js
function perms(a){if(!a.length)return[[]];return a.flatMap((v,i)=>perms(a.filter((_,j)=>i!==j)).map(s=>[v,...s]))}
for(let n=1;n<=8;n++){
 let E=[],ix=new Map;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ix.set(i*n+j,E.length);E.push([i,j])}
 let plus=0n,minus=0n,checks=0;
 for(let p of perms(Array.from({length:n},(_,i)=>i))){
  let seen=new Uint8Array(E.length),B=0,a=true,b=true;
  for(let e=0;e<E.length;e++)if(!seen[e]){
   let j=e,sg=0,L=0;
   do{seen[j]=1;let [u,v]=E[j],x=p[u],y=p[v];sg^=+(x>y);j=ix.get(Math.min(x,y)*n+Math.max(x,y));L++}while(j!==e);
   B++;if(sg)a=false;if(sg!==(L&1))b=false
  }
  if(a)plus+=1n<<BigInt(B);if(b)minus+=1n<<BigInt(B);checks++
 }
 console.log(n,String(plus/BigInt(checks)),String(minus/BigInt(checks)))
}
```
Exact output ordinary counts (1,1,2,4,12,56,456,6880); self-converse class counts (1,1,2,2,8,12,88,176). Use BigInt fixed counts throughout. The partition formula is substantially faster for larger n; the tracer independently verifies both ordinary and twisted actions at every permutation through n=8. The source's stated final formula on ordered pairs also needs the rule that one incompatible orbit kills the entire product, not merely counting compatible orbits. No new general Hamilton conjecture follows.
