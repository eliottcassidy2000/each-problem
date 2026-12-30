# Transfer 478 — S56 Paley Hamilton conjecture fails first at p=19 among tested Paley primes; full circulant census 15,17,19

Archived session [kind-pasteur S56](https://github.com/eliottcassidy2000/math/commit/b4e760461c372bb41fb3ee5bf84c9b46ac78dfdc) had already found the 13-vertex Satake counterexample independently replayed in transfer 477. Credit the historical S56 result, not a new discovery. Its remaining conjecture was that Paley maximizes Hamilton paths for p=3 mod4. We close that extension negatively at 19, before needing order 29.

For a circulant, translation acts freely on the initial vertex of a Hamilton path. Fix the initial vertex 0, run the endpoint subset recurrence with only the n-1 other vertices, then multiply by n. A multiplier u in (Z/n)^× transports the entire step set and preserves the count. Enumerate one from every pair ±i, then quotient by the multiplier action. This is a complete circulant census, not a claim about all tournaments.

| n | connection sets | multiplier orbits | distinct H | largest H | second H | maximizer type |
|---:|---:|---:|---:|---:|---:|---|
|15|128|16|16|198464295|197728485|interval, 8 sets|
|17|256|16|16|13689269499|13627838945|interval, 16 sets|
|19|512|30|30|1184212824763|1178609421219|interval, 18 sets|

At 19 Paley has H=1,172,695,746,915, the *third* multiplier-orbit value, with two connection sets. The interval wins by 11,517,077,848. Since the earlier complete small-prime census gives Paley maxima at p=3,7,11, this is the first Paley prime failure. At 15 the maximal multiplier orbit has only 8 members (the unit group size is 8); at 17 and19 it has 16 and18 respectively. All tested orbit counts are different within each fixed order; this is a finite observation.

Exact replay: counts of paths with fixed start are at most (n-1)!≤18!<2^53. DP uses exact integer double additions, and the final products are explicitly checked safe. Sum of orbit sizes recovers all raw masks. Code executed for all n=3,5,7,9,11,13,15,17,19.

```js
function rootH(n,S){const m=n-1,N=1<<m,A=Array.from({length:n},(_,i)=>S.reduce((s,d)=>{let v=(i+d)%n;return v?s|(1<<(v-1)):s},0)),dp=new Float64Array(N*m);
for(let v=1;v<n;v++)if(A[0]>>(v-1)&1)dp[(1<<(v-1))*m+v-1]=1;
for(let mask=1;mask<N;mask++){let ends=mask;while(ends){let b=ends&-ends,i=31-Math.clz32(b),v=dp[mask*m+i];ends-=b;if(!v)continue;let g=A[i+1]&~mask;while(g){let c=g&-g,j=31-Math.clz32(c);dp[(mask|c)*m+j]+=v;g-=c}}}
let h=n*dp.slice((N-1)*m).reduce((a,b)=>a+b,0);if(!Number.isSafeInteger(h))throw Error("unsafe");return h}
function census(n){let M=(n-1)/2,seen=new Set(),rows=[];let setOf=mask=>Array.from({length:M},(_,i)=>mask>>i&1?n-i-1:i+1),maskOf=S=>S.reduce((a,v)=>v>M?a|1<<(n-v-1):a,0);
for(let mask=0;mask<1<<M;mask++)if(!seen.has(mask)){let S=setOf(mask),orb=new Set(Array.from({length:n-1},(_,i)=>i+1).filter(u=>{for(let d=2;d<=Math.min(u,n);d++)if(u%d===0&&n%d===0)return false;return true}).map(u=>maskOf(S.map(v=>v*u%n))));for(let z of orb)seen.add(z);rows.push({S,H:rootH(n,S),orbit:orb.size})}return rows.sort((a,b)=>b.H-a.H)}
for(let n of [3,5,7,9,11,13,15,17,19]){
 let a=census(n),inter=rootH(n,Array.from({length:(n-1)/2},(_,i)=>i+1));
 if(a.reduce((s,r)=>s+r.orbit,0)!==(1<<((n-1)/2)))throw Error("coverage");
 console.log(n,a.length,a[0],a[1],inter);
 if([3,7,11,19].includes(n)){
  let QR=[...new Set(Array.from({length:n-1},(_,i)=>(i+1)**2%n))];
  console.log("Paley",rootH(n,QR))
 }
}
```

The difference is compatible with [Divoux–Wang's asymptotic extremal result](https://arxiv.org/html/2610.23755v1), and with the named determinant-vs-Hamilton distinctions previously established. It shows concretely why high spectral flatness need not optimize the simple path count. This does not decide full extremality for any order beyond the restricted circulant census, nor general Chan–Pak.
