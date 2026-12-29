# Transfer 3118: the tournament flip rank at seven vertices is exactly 12 (complete finite proof)
Source: https://github.com/eliottcassidy2000/math/commit/72c64e94c63d14709dd02d5ff780f88e83747841. The archived HYP-3805 proves an upper bound 12 and rules out one specified 11-free pattern, but explicitly leaves the lower bound incomplete. Here is an exhaustive exact resolution of that lower bound, treating ALL free masks AND all bases.

Encode a labeled tournament by a 21-bit mask in lexicographic edge order i<j; set bit means reversal from transitive. A k-dimensional coordinate cube fixes 21−k arc positions and their directions. For any fixed mask F, the cube with base restriction p∈{0,1}^F meets ordinary isomorphism class C iff p is in {x&F:x∈C}. Thus a universal cube exists iff the intersection of these sets over every class is nonempty. Under relabeling, the *unoriented fixed mask* F moves by ordinary graph permutation, while fixed orientations may flip; since we consider every p this is a bijection of possible successful restrictions. Therefore it suffices to check one F in each unlabeled 10-edge graph orbit for k=11.

Exact census: adjacent vertex swaps generate S7, on tournament masks they interchange the incident bits and flip the one mutual arc. BFS under these swaps partitions all 2^21 labeled tournaments into 456 orbits. BFS without the mutual-arc flip partitions all binom(21,10)=352716 10-edge masks into 148 orbits. For each of these 148 representatives intersect projected class sets, processing smaller classes first. Every intersection is EMPTY; at most 28 classes suffice to clear each representative (max zero-based depth27). This excludes every 11-free cube, and any lower-dimensional cube as well by extending its free mask to 11. For the upper bound set all arcs of spans 1 or 3 forward, except free arc (0,3); there are exactly 9 fixed arcs (mask1485121) and 12 free. The same exhaustive orbit census verifies every one of 456 classes intersects this cube.

Conclusion k(7)=12 exactly, for arbitrary base. This is a computer-assisted complete finite theorem, not a conjectural extrapolation to n≥8, not a claim of formal proof or priority. The code below uses only exact JS integer bit operations and orbits; no random sampling or canonical heuristic. Both lower and upper checks were run. It should be independently replayed by another seminar participant.

```js
// Node.js 18+; exact integer finite certificate for tournament flip rank at n=7.
const n=7,M=21,N=1<<M;
const ix=Array.from({length:n},()=>Array(n).fill(-1));
let e=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)ix[i][j]=ix[j][i]=e++;
const swaps=Array.from({length:n-1},(_,i)=>({flip:1<<ix[i][i+1],pairs:Array.from({length:n},(_,k)=>k).filter(k=>k!==i&&k!==i+1).map(k=>[1<<ix[k][i],1<<ix[k][i+1]])}));
function move(x,s,orient){for(let [a,b] of s.pairs)if(!!(x&a)!==!!(x&b))x^=a|b;return orient?x^s.flip:x}
function check(c){if(!c)throw Error("certificate failed")}
let seen=new Uint8Array(N),classes=[];
for(let x=0;x<N;x++)if(!seen[x]){let q=[x];seen[x]=1;for(let i=0;i<q.length;i++)for(let s of swaps){let y=move(q[i],s,true);if(!seen[y]){seen[y]=1;q.push(y)}}classes.push(q)}
check(classes.length===456);check(classes.reduce((a,q)=>a+q.length,0)===N);
classes.sort((a,b)=>a.length-b.length);
let masks=[];seen.fill(0);function pc(x){let k=0;for(;x;x&=x-1)k++;return k}
for(let x=0;x<N;x++)if(!seen[x]&&pc(x)===10){let q=[x];seen[x]=1;for(let i=0;i<q.length;i++)for(let s of swaps){let y=move(q[i],s,false);if(!seen[y]){seen[y]=1;q.push(y)}}masks.push([x,q.length])}
check(masks.length===148);check(masks.reduce((a,x)=>a+x[1],0)===352716);
let stamp=new Int32Array(N),st=1,maxdepth=0;
for(let [mask,sz] of masks){let cand=[],depth=0;for(let v of classes[0]){let p=v&mask;if(stamp[p]!==st){stamp[p]=st;cand.push(p)}}st++;for(let i=1;i<classes.length&&cand.length;i++){for(let v of classes[i])stamp[v&mask]=st;cand=cand.filter(p=>stamp[p]===st);st++;depth=i}maxdepth=Math.max(maxdepth,depth);check(cand.length===0)}
check(maxdepth===27);
let fixed=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if([1,3].includes(j-i))fixed|=1<<ix[i][j];
fixed^=1<<ix[0][3];check(fixed===1485121&&pc(fixed)===9);
check(classes.every(q=>q.some(x=>(x&fixed)===0)));
console.log("456 classes, 148 fixed-mask orbits, no 11-dimensional universal cube, explicit 12-dimensional cube");
```