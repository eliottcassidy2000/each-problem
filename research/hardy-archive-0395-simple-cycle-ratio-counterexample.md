# Simple-cycle ratios do not form a monotone spectral crossover

Source https://github.com/eliottcassidy2000/math/commit/09b4031f367f1691e2a7ef321fed903351ec61f1 . The archived statement c_k(Int)/c_k(Pal) is increasing at p19 is false even when restricted to odd k. The IPR→H causal chain also cannot be used as a proof: p7 and p11 already favor Paley in actual H although interval has greater energy.

An independent exact rooted subset DP counts simple directed cycles of every length (root 0, never revisit any vertex). If D(U,v) counts paths starting at 0 with visited set U and last v, add to the rooted l-cycle count precisely when v→0; a vertex-transitive board gives total c_l = p/l times rooted count. No closed-walk repeats. All counts in the present bank are exact safe integers.

Tables (indices 0..p; zeros at 0,1,2):
```json
{"7":{"I":[0,0,0,14,28,28,28,17],"P":[0,0,0,14,21,42,35,24]},"11":{"I":[0,0,0,55,220,484,1232,3399,6644,9350,9592,5109],"P":[0,0,0,55,165,594,1595,3960,7425,11055,10681,5505]},"19":{"I":[0,0,0,285,2280,10488,57456,391362,2228472,10807884,50725744,224515210,872895188,2961329208,8769545304,21901889133,43921097148,66503305202,67779537672,34841356485],"P":[0,0,0,285,1710,11628,71250,424080,2349540,12156390,57717972,249208902,963390801,3280900392,9628689375,23662379790,46708372638,69401425077,68960492818,34358763933]}}
```
At p19, c7 ratio 391362/424080≈0.922849, then c9 ratio 10807884/12156390≈0.889070; c11≈0.900912, c13≈0.902596. Thus even odd-cycle ratios are nonmonotone. The Hamilton cycle count itself crosses: 34841356485 vs 34358763933, gap 482592552. The other odd lengths below 19 favor Paley except equal triangles. At p7 and p11 the Hamilton cycle count favors Paley. The even 4-cycle ratio is always 4/3 for these two families, another separate read. For p19 the Hamilton closing probability p*c_p/H equals about 0.559 versus 0.557 (computed using H=1184212824763,1172695746915), not a consequence of raw cycle trace monotonicity. The 4→5 transition is governed by distinct-vertex counts, not by the sign of one Fourier mode.

```js
const cycles=(n,S)=>{let m=n-1,N=1<<m,out=Array.from({length:n},(_,i)=>S.reduce((x,s)=>x|1<<((i+s)%n),0)),dp=new Float64Array(N*m),pop=new Uint8Array(N),c=Array(n+1).fill(0);for(let i=1;i<N;i++)pop[i]=pop[i>>1]+(i&1);for(let j=0;j<m;j++)if(out[0]>>(j+1)&1)dp[(1<<j)*m+j]=1;for(let mask=1;mask<N;mask++){for(let b=mask;b;b&=b-1){let j=31-Math.clz32(b&-b),v=dp[mask*m+j];if(!v)continue;if(out[j+1]&1)c[pop[mask]+1]+=v;for(let a=(out[j+1]>>>1)&~mask;a;a&=a-1){let bit=a&-a,i=31-Math.clz32(bit);dp[(mask|bit)*m+i]+=v}}}return c.map((v,k)=>k?v*n/k:0)};
for(let p of[7,11,19]){let m=(p-1)/2;console.log(p,cycles(p,Array.from({length:m},(_,i)=>i+1)),cycles(p,[...new Set(Array.from({length:m},(_,i)=>(i+1)**2%p))]))}
```

Three lenses: https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a Fibonacci product vs H ranking, https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179 mixed-sign quartic Walsh mass, https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de lattice gas dictionary. Earlier exact pack shell results https://github.com/eliottcassidy2000/each-problem/commit/f1078797be015ba221e1a772a4cc19345d60ddb3 show the much later support-shell crossover, whereas the present count is each individual cycle length. Neither proves global H maximality.
