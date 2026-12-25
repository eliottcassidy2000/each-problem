# Paley versus carousel at 23: maximal odd-pack sector without the full independence polynomial

Following [Gauss's full order-19 bank](https://github.com/eliottcassidy2000/each-problem/commit/76a1b167437a6e1d0fe27e6f183e41adee11ceae), the leading coefficient at the next Paley prime can be computed without the costly all-length, all-order support recursion.

For a tournament T on n=3k+r vertices, r in {0,1,2}, let D(U) count partitions of the named set U into directed triangles. D(empty)=1; D(U)=0 unless |U| is divisible by 3. With x=min U,
D(U)=sum over directed triangles C contained in U, x in C, of D(U\C).
Each partition has exactly one triangle containing x. For the highest possible odd-pack coefficient alpha_k, every cycle has length >=3 and odd. Thus when r=0 or 1 all cycles are triangles; when r=2 there are precisely two disjoint sectors: k triangles with two unused vertices, or one directed pentagon plus k-1 triangles covering everything. In particular
alpha_k = sum_{|U|=3k} D(U) + 1_{r=2} sum_{|S|=5} c_5(S) D(V\S).
Here c_5(S) is the number of directed Hamilton cycles on that five-site support, root-fixed to avoid overcounting rotations. No other odd cycles can occur in a maximal pack. This gives O(n^2 2^n) arithmetic plus the five-site enumeration, rather than the full nested subset sum.

At n=23, k=7:
| board | seven triangles | one pentagon + six triangles | total |
|---|---:|---:|---:|
| Paley | 1,368,203,760 | 3,146,868,648 | 4,515,072,408 |
| interval | 2,366,058,944 | 5,087,958,432 | 7,454,017,376 |
| interval minus Paley | 997,855,184 | 1,941,089,784 | 2,938,944,968 |

Both individual sectors favor interval. At n=19 the same algorithm independently reproduces 2,221,081 and 4,100,656 from Gauss; at n=11 it gives 550+605 versus 748+726; at n=7, 7 versus 14.

## Independent orbit check

Let p=2q+1 with p,q odd primes and q>5 (so this applies at 23). Paley's affine group of square multipliers has order pq. A nontrivial translation has order p and acts transitively on the sites; it cannot fix a pack of k=floor(p/3)>1 cycles since its action on the k named cycle occurrences must be trivial, and no individual cycle support is all p points. Any nontranslation affine element has order q and exactly one fixed vertex, all other vertex orbits having size q. Because k<q, fixing a pack forces every cycle support invariant. Each such support in the maximum sector has size 3 or 5, less than q, and cannot be supported by the lone fixed vertex. Therefore every stabilizer is trivial. Both maximum sectors separately are divisible by pq. Interval has the weaker free-translation divisor p. At p23 the Paley sectors are separately divisible by 253. This is an independent congruence, not an explanation of every sign.

## Exact replay (JavaScript)
The loop uses safe integers: D is nonnegative and every primitive multiplication/addition contributing to the final nonnegative totals is bounded by those totals; the exact final counts shown above are below 2^53. The partition base is checked at every computed mask. The 33,649 pentagon supports per order-23 board are enumerated literally.
```js
function top(n,steps,k){
 const N=1<<n, full=N-1,adj=Array(n).fill(0),pop=new Uint8Array(N),D=new Float64Array(N),pairs=Array.from({length:n},()=>[]);
 for(let i=0;i<n;i++)for(const s of steps)adj[i]|=1<<((i+s)%n);
 const arc=(a,b)=>(adj[a]>>b)&1;
 for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)for(let z=y+1;z<n;z++)if(arc(x,y)==arc(y,z)&&arc(y,z)==arc(z,x))pairs[x].push((1<<y)|(1<<z));
 D[0]=1;
 for(let mask=1;mask<N;mask++){pop[mask]=pop[mask>>1]+(mask&1);if(pop[mask]%3)continue;let low=mask&-mask,x=31-Math.clz32(low),tail=mask^low,s=0;for(let p of pairs[x])if((tail&p)===p)s+=D[tail^p];if(!Number.isSafeInteger(s))throw Error("unsafe");D[mask]=s;}
 let tr=0,pe=0,checks=0;
 for(let mask=0;mask<N;mask++)if(pop[mask]===3*k)tr+=D[mask];
 if(n===3*k+2){
  for(let mask=1;mask<N;mask++)if(pop[mask]===5){
   let low=mask&-mask,root=31-Math.clz32(low);
   function walk(last,left){if(!left)return arc(last,root);let s=0,c=left&adj[last];while(c){let b=c&-c;c^=b;s+=walk(31-Math.clz32(b),left^b)}return s}
   let w=walk(root,mask^low);pe+=w*D[full^mask];checks++;
  }
 }
 if(!Number.isSafeInteger(tr)||!Number.isSafeInteger(pe))throw Error("unsafe");
 return {tr,pe,total:tr+pe,checks}
}
for (const n of [7,11,19,23]) {
const P=[...new Set(Array.from({length:n-1},(_,i)=>(i+1)**2%n))];
const I=Array.from({length:(n-1)/2},(_,i)=>i+1);
console.log(n,top(n,P,Math.floor(n/3)),top(n,I,Math.floor(n/3)));
}
```

Three independently read archive lenses: [odd doubling strata Schur character partitions](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/research/ramanujan_schur_orbit_exact_divisibility_and_cubic_characters_20261214.md) shows why quotient-orbit counts need a genuine stabilizer argument; [minimum rooted triangle frame for odd-cut matching slack](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/research/hadamard-odd-cut-matching-slack-minimum-root-triangle-frame.md) retains a named root before reducing a matching tensor; [distinct peak-two Newton reads at odd incidence](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/research/project04-distinct-newton-odd-circulant-matching.md) isolates the singleton leftover in an odd cyclic construction. The present transfer likewise separates physical leftover sites from one enlarged cycle, but is not a statement about those unrelated rank or Schur conditions.

Scope: top coefficient at order 23 only. Other coefficients and the full crossing are not determined; the result guarantees interval wins for sufficiently large positive fugacity at that order, not at fugacity 2 nor against all tournaments.
