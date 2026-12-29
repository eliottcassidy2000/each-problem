# Fixed-spine cell cut: uniform blue limit one and a sharp averaged black asymptotic

Transfer 1242 audits [Opus S230](https://github.com/eliottcassidy2000/math/commit/eb31eff2b2a8605bc3076015f7c21afb8179e44b). The claimed limiting blue fraction 3/4 is false for physical cell flips that preserve or change *self-converse status*. Other color conventions (e.g. grid reflection or complement tiling adjacency) must not be identified with this one.

Fix the directed path 0→1→...→n−1. Its D=binom(n−1,2) off-path bits form a Boolean cube. Write S for the subset of tilings whose tournament is self-converse and p=|S|/2^D. For an off-path unordered edge e, let A_e be the event that flipping it changes SC status. Translation of the cube gives exactly
`P(A_e)=2p[1−|S∩(S+e)|/|S|]`.
By [Transfer 1220](https://github.com/eliottcassidy2000/each-problem/commit/e605b35be02962b7b6e6b720c1b200d61f34cf19),
`log₂ p=−n²/4+(n/2)log₂ n+O(n)`.
Thus every one of the D cells is blue with probability at least 1−2p, uniformly tending to one, not 3/4. We prove the sharper averaged statement below.

## Theorem: rare black mass is asymptotically fully exposed

Let W count physically marked pairs (α,T), where T has the fixed directed path and α is a reversing involution of T. Let W_e count the subpairs for which α swaps the endpoints of e. Then, uniformly over off-path e,
`|S|=(1+o(1))W,`
`|S∩(S+e)|/|S|=W_e/W+o(1),`
and therefore
`P(A_e)=2p(1−W_e/W+o(1)).`
In particular, averaged over all D free cells, P(A_e)=(2+o(1))p. The average error is multiplicative relative to the rare SC mass, not just an absolute o(1). This gives a precise uniform cell formula in terms of the actual involution register; no assumption is made that W_e/W is uniformly identical across cells.

### Proof under the fixed-path conditioning
For any compatible α, the path constraints only fix some of the α edge-orbit bits; all other bits remain independent fair signs. Suppose a distinct reversing involution β appears either on T or after one edit. Put g=αβ and K=support(g) with k=|K|. This support is invariant under α and β: outside K the involutions agree as maps and their common pairs (or common fixed site) stay outside K. Since α,β have the same number of transposed pairs, g is even, nonidentity and k≥3.

For a prescribed edit set E, empty or a single edge, the two anti-involution identities imply gT=T^(gE△αE) (ordinary relabeling; the edit is deterministic). There are L=k(2n−k−1)/2 unordered edges touched by K. Among those, at most k/2 are fixed setwise by g, and at most k/2 satisfy g(edge)=α(edge), because then β fixes that edge setwise, with both endpoints swapped in K. Every remaining touched edge forces a constraint between two distinct old α-orbit bits. These give at least (L−k)/4 independent constraints: at least half as many distinct old orbit variables participate, and a connected cluster of q≥2 old variables loses at least q−1≥q/2 bits. If a signed relation is inconsistent the board count is zero. Every such participating orbit lies on a touched unordered edge, and its α-partner also touches K. At most 2k old orbit bits participating in this constraint graph are fixed by the directed base path, since the path has at most 2k edges incident to K. Conditioning on those bits can save at most 2k of the independent constraints. All other prescribed path bits are outside the touched orbit bank and cannot save any constraints. Consequently the conditional fraction of the α-chart satisfying the relation is at most
`2^(-(L−k)/4+2k) ≤ 2^(-k(n−1)/8+9k/4).`

There are at most n^k choices of support-k permutations g, each determining β, and at most 1+D choices of E. Summing for k≥3 gives o(1) exponentially, uniformly over every compatible α chart. Hence among the marked pairs, all but o(W) have no other reversing involution, on T or after ANY one physical cell edit. This proves |S|~W directly: every SC board has at least one involution, the good pairs each represent a distinct board, and the bad pairs account for at most o(W) additional boards.

For a good marked board, the e-edited tournament is SC exactly when α swaps e's endpoints. In the two-element orbit case the edit breaks α invariance and no other involution works. In the singleton case it preserves α. Only o(W) bad pairs can alter the numerator for any e, so the intersection formula follows, uniformly. Summing W_e over free cells counts at most floor(n/2) per marked pair, giving average W_e/W≤floor(n/2)/D=o(1). This proves the sharp averaged exposure result. It extends the earlier generic marked-cube argument [Transfer 1221](https://github.com/eliottcassidy2000/each-problem/commit/969d3d4295763b978af75d124364d7efb7513cf3) under the actual fixed Hamilton-path conditioning: the essential new bound is that only O(k) of the forced path bits touch the moved support, not O(n).

## Exact cell census
| n | SC tilings | all tilings | min blue | mean blue | max blue |
|---:|---:|---:|---:|---:|---:|
| 3 | 2 | 2 | 1.000000 | 1.000000 | 1.000000 |
| 4 | 6 | 8 | 0.500000 | 0.500000 | 0.500000 |
| 5 | 52 | 64 | 0.625000 | 0.770833 | 1.000000 |
| 6 | 240 | 1024 | 0.652344 | 0.692969 | 0.742188 |
| 7 | 7308 | 32768 | 0.689209 | 0.705078 | 0.722168 |
| 8 | 58712 | 2097152 | 0.951660 | 0.954017 | 0.956589 |

At n=8 the entire cell range is already 0.951660–0.956589. At n=5 the unique pure-blue free cell is (1,3) in zero-based path labels, NOT the extreme source–sink arc (0,4); that extreme arc has blue fraction 0.625. Different cell conventions may relabel the physical coordinates but cannot remove the actual boundary sizes.

Exact enumeration compiles every reversing involution's compatible bit orbits into a union of masks and counts its symmetric difference under each cell flip. The same script also tracks W_e. This is exhaustive through n=8, not a simulation.
```js
function cut(n){
 let es=[],idx={};for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i+","+j]=es.length;es.push([i,j])}
 let N=es.length,S=new Set(),I=0,ok=0,pairs=0,fixed=Array(N).fill(0);
 function process(a){
  I++;let seen=new Set(),base=0,free=[];
  for(let k=0;k<N;k++)if(!seen.has(k)){
   let [i,j]=es[k],u=a[i],v=a[j],l=idx[Math.min(u,v)+","+Math.max(u,v)],flip=(u<v)?1:0;
   seen.add(k);seen.add(l);let req=null;
   if(j===i+1)req=1;
   if(Math.abs(v-u)===1){let r=1^flip;if(req!==null&&req!==r)return;req=r}
   if(k===l&&flip)return;
   function bits(t){return (t<<k)|((t^flip)<<l)}
   if(req!==null)base|=bits(req);else free.push([bits(0),bits(1)])
  }
  ok++;pairs+=2**free.length;for(let k=0;k<N;k++){let [i,j]=es[k];if(j!==i+1&&a[i]===j&&a[j]===i)fixed[k]+=2**free.length;}
  function add(i,b){if(i===free.length){S.add(b);return}add(i+1,b|free[i][0]);add(i+1,b|free[i][1])}add(0,base)
 }
 function gen(a,left){if(!left.length){process(a);return}let i=left[0];for(let j of left.slice(1)){let b=[...a];b[i]=j;b[j]=i;gen(b,left.filter(x=>x!==i&&x!==j))}}
 let v=Array.from({length:n},(_,i)=>i);if(n%2){for(let f of v)gen([...v],v.filter(x=>x!==f))}else gen([...v],v);
 let cells=[];for(let k=0;k<N;k++){let [i,j]=es[k];if(j===i+1)continue;let cross=0;for(let t of S)if(!S.has(t^(1<<k)))cross++;cells.push({i,j,cross,intersection:S.size-cross,fixedMarked:fixed[k]})}
 let D=(n-1)*(n-2)/2,M=2**D;return {n,D,M,S:S.size,cells,marked:pairs,minBlack:Math.min(...cells.map(x=>2*x.cross/M)),maxBlack:Math.max(...cells.map(x=>2*x.cross/M)),meanBlack:cells.reduce((s,x)=>s+2*x.cross/M,0)/D};
}
for(let n=3;n<=8;n++)console.log(cut(n));
```

The black boundary here is rare because self-converse tilings are rare on the fixed-spine chart. It does not follow that all named black lines under another convention are rare, or that every two SC classes can be joined.
