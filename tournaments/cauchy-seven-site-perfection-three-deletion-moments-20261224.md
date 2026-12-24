# Seven-site perfection is determined by just three deletion-deck power sums

This strengthens the single triangle reversal obstruction https://github.com/eliottcassidy2000/each-problem/commit/7f75d2d396e66d825ff5b81577b5a0e70ea02487 and answers the ongoing Slack discussion. **No two seven-site tournaments with different odd-cycle conflict perfection have the same unmarked Hamilton deletion multiset**, regardless of scores, parent H, or number of reversals. Even the first three power sums of the seven deletion values suffice, and three is sharp for the initial moment bank.

Exact all-class census: 456 isomorphism classes, 23 imperfect. Partition their unmarked seven-deletion H multisets by moment tuples (Σh_i, Σh_i²,...).
- depth1: 67 signatures, 10 containing both perfection types.
- depth2: 236 signatures, one mixed.
- depth3: 246 signatures, NONE mixed.
The unique depth-two mixed group includes perfect colex mask 102464 (parent H137, named deck 37,37,33,43,33,41,23) and imperfect mask 102725 (parent H135, deck 37,31,29,33,43,45,29). Their sums and squared sums agree; third moments separate them. Including parent H also yields a smaller observer: H plus first two moments suffice, whereas H plus the first moment leaves six mixed groups.

This is stronger than checking paths in the fixed-score reversal graph: our independent BFS over the 23 imperfect representatives visited 31,688 labeled endpoints with repetition across source reps, of which 17,852 are perfect, with zero matching named decks even disregarding parent H. But the following much smaller class census proves the global noncollision directly, with no score restrictions. It uses exact bipartiteness of the triangle compatibility graph, which is equivalent to perfection at n7, as proved in the earlier single-reversal note. Compare peer checks https://github.com/eliottcassidy2000/each-problem/commit/8484a8ff02622448af131fbc7a378ec8be1518c2 and https://github.com/eliottcassidy2000/each-problem/commit/a9f80c5b336c566ac70a7347f3672d3a7fe1b446, which certify the one-reversal case but do not assume this global deck characterization.

## Exact replay
```javascript
const L=[0,1024,1025,1096,1027,1090,1089,1088,1035,1034,1033,1032,1026,64,65,72,67,66,8,9,2,1153,3136,1155,3138,3137,1162,1165,1224,1105,1152,1169,1156,1157,1040,1041,1159,3142,3141,1161,1177,1171,1158,1154,1043,3264,3157,3152,3153,1160,1104,1051,81,200,80,3340];
function census7(L){let n=7,p=[[]];for(let k=0;k<n;k++)p=p.flatMap(w=>Array.from({length:n},(_,a)=>a).filter(a=>!w.includes(a)).map(a=>[...w,a]));let marked=new Uint8Array(1<<21),reps=[];for(let m of L)for(let k=0;k<64;k++){let b=m+k*32768;if(marked[b])continue;const arc=(i,j)=>i<j?((b>>>(j*(j-1)/2+i))&1):1-((b>>>(i*(i-1)/2+j))&1);let min=b;for(let w of p){let z=0;for(let j=1;j<n;j++)for(let i=0;i<j;i++)z+=arc(w[i],w[j])*2**(j*(j-1)/2+i);marked[z]=1;min=Math.min(min,z)}reps.push(min)}return reps}
function testDeck(reps){let n=7,arc=(m,i,j)=>i===j?0:i<j?((m>>>(j*(j-1)/2+i))&1):1-((m>>>(i*(i-1)/2+j))&1);function triangles(m){let t=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(arc(m,i,j)*arc(m,j,k)*arc(m,k,i)+arc(m,i,k)*arc(m,k,j)*arc(m,j,i))t.push({v:[i,j,k],s:(1<<i)|(1<<j)|(1<<k),f:(1<<(j*(j-1)/2+i))|(1<<(k*(k-1)/2+i))|(1<<(k*(k-1)/2+j))});return t}
function perf(T){let c=T.map(()=>-1);for(let r=0;r<T.length;r++){if(c[r]>=0)continue;c[r]=0;let q=[r];for(let i of q)for(let j=0;j<T.length;j++)if(!(T[i].s&T[j].s)){if(c[j]<0){c[j]=1-c[i];q.push(j)}else if(c[j]===c[i])return false}}return true}
function deck(m){let f=new Int32Array(128*n),h=new Int32Array(128);for(let i=0;i<n;i++)f[(1<<i)*n+i]=1;for(let s=1;s<128;s++)for(let i=0;i<n;i++)if(f[s*n+i]){let v=f[s*n+i];h[s]+=v;for(let j=0;j<n;j++)if(!(s>>j&1)&&arc(m,i,j))f[(s|1<<j)*n+j]+=v}return [h[127],...Array.from({length:n},(_,i)=>h[127^(1<<i)])]}
return reps.map(m=>({m,d:deck(m),p:perf(triangles(m))}))}
const D=testDeck(census7(L));
for(let k=1;k<=3;k++){let M=new Map;for(let a of D){let v=Array.from({length:k},(_,i)=>a.d.slice(1).reduce((z,x)=>z+BigInt(x)**BigInt(i+1),0n).toString()).join(",");if(!M.has(v))M.set(v,[]);M.get(v).push(a)}let coll=[...M.values()].filter(v=>v.some(x=>x.p)&&v.some(x=>!x.p));console.log(k,M.size,coll.length,coll)}
```
Masks use bit i+j(j−1)/2 for i<j. The class generator is exhaustive by the previous six-card extension argument. Computing H for each induced subset by one DP retains all named cards, then forgetting labels and retaining moments is justified *after* the census, not presumed.

The first three moments are specifically sufficient for *perfection*, not a full reconstruction of the tournament. There remain many classes with equal moments. This is a finite seven-vertex theorem; eight-vertex odd cycles and mixed supports need separate analysis. The exact cutoff parallels the user's prior 64-row observer problem, but makes no claim beyond this class.
