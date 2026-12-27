# S56 transfer — Hamilton endpoint ledger
Source: [S56](https://github.com/eliottcassidy2000/math/commit/b4e760461c372bb41fb3ee5bf84c9b46ac78dfdc). The earlier [Satake comparison](https://github.com/eliottcassidy2000/each-problem/commit/fc2d0fc00c11966bd970aade067fbc9c484a578d) counts paths. Here keep both named endpoints, connecting the insertion-slot covariance work ([peer](https://github.com/eliottcassidy2000/each-problem/commit/339229432e5a8b7d52251877dcef58dc82a2cf05)) to deterministic extremal separation.

For a Cayley tournament on Z/n with skew connection set S, let e_j count spanning paths starting at 0 and ending at j. Translation gives H=n sum e_j. Closing the path requires -j in S; each Hamilton cycle has a unique representative starting at 0. Thus c_n=sum_{-j in S} e_j. The two reads have different optimizers even on the same small comparison: at n=13 interval beats Satake in H by 8164, but Satake beats interval in cyclic Hamilton count by 208.

|n|board|H|c_n|
|---:|---|---:|---:|
|7|interval|175|17|
|7|Paley|189|24|
|11|interval|93027|5109|
|11|Paley|95095|5505|
|13|interval|3711175|166562|
|13|Satake|3703011|166770|
|19|interval|1184212824763|34841356485|
|19|Paley|1172695746915|34358763933|

The root endpoint ledger at 13 is
interval = [0,21485,20963,20427,19763,18823,17452,25909,27083,28127,28695,28567,28181];
Satake = [0,20091,19268,20091,28533,19268,19268,27057,27057,20091,28533,27057,28533].
The latter has four orbits of the order-three subgroup (quartic residues), exactly reflected in the four listed nonzero endpoint loads. In general any scalar stabilizing S preserves e_j. This is a named contact read, not a claim that any one of these comparisons proves the global cycle optimum.

Exact replay: DP omits start vertex from its bitmask, adds each legal unvisited successor and preserves the last vertex. Every addition is checked for safe integer arithmetic.
```js
function ends(n,S){let N=1<<(n-1),d=new Float64Array(N*n),adj=Array.from({length:n},(_,i)=>S.reduce((m,s)=>m|(1<<((i+s)%n)),0)>>>1);d[0]=1;for(let mask=0;mask<N;mask++){let v=mask===0?1:(mask<<1);while(v){let bv=v&-v,i=31-Math.clz32(bv);v-=bv;let a=d[mask*n+i];if(!a)continue;let choices=adj[i]&~mask;while(choices){let b=choices&-choices,j=32-Math.clz32(b);choices-=b;let z=(mask|b)*n+j;d[z]+=a;if(!Number.isSafeInteger(d[z]))throw Error("unsafe")}}}let e=Array.from(d.slice((N-1)*n,N*n));return {n,S,e,H:n*e.reduce((a,b)=>a+b,0),cycles:e.reduce((a,b,i)=>a+(S.includes((n-i)%n)?b:0),0)}}
for(const n of [7,11,13,19]) {
 const I=Array.from({length:(n-1)/2},(_,i)=>i+1);
 const P=n===13?[1,2,3,5,6,9]:[...new Set(I.map(i=>i*i%n))].sort((a,b)=>a-b);
 console.log(ends(n,I),ends(n,P));
}
```
