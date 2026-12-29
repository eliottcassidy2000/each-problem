# Exact Kirchhoff and chromatic audit of the converse metagraph

Transfer 1231 revisits [Opus S219](https://github.com/eliottcassidy2000/math/commit/49f6a0f928b75e5b1342646091aa92647a4968e2). The simple graph has vertices tournament isomorphism classes further identified with their converses; edges are distinct classes joined by one arc reversal. Loops and multiplicity are discarded. This is not the weighted cube quotient in [S218 transfer](https://github.com/eliottcassidy2000/each-problem/commit/21c59c21cb0f455c93eae1228c1f5eebff59365f).

## Exact results
| n | vertices | edges | spanning trees | maximum clique |
|---|---:|---:|---|---:|
| 3 | 2 | 1 | 1 | 2 |
| 4 | 3 | 3 | 3 | 3 |
| 5 | 10 | 21 | 32159 | 4 |
| 6 | 34 | 143 | 1842533057725243267210499481 | 5 |
| 7 | 272 | 2123 | 309-digit integer below | 4 |

At order six the archive's rounded floating determinant is wrong: 1842533057725232607366479872 versus exact 1842533057725243267210499481. At order seven its floating determinant overflowed. The exact value is

```
182517848568774442073617094894683648953645057802503260430254296334278558252628575720548671208407135882769302704046148832407346618865852963292130425946539753586780662982728070953129814238465202597975987885317513406331509431359760257168879069917289812195686699815661428750345291214754329035266188917202659716086
```

Two modular checks (prime, determinant residue) independent of the fraction-free elimination:
{"6":[[1000003,981728],[1000033,2521]],"7":[[1000003,286900],[1000033,360281]]}

The exact clique at seven has size FOUR, not six. Independently 4-colorability is impossible (1,731 nodes of complete canonical DSATUR binary search below), while the literal 272-entry 6-color certificate below was verified on all 2123 edges. Five-color search was stopped, so the exact chromatic number remains 5 or 6. The greedy clique or a timed-out coloring search cannot decide it.

## Order-preserving extension
For every tournament T let E(T)=singleton → T → singleton (ordered join). Converse swaps the two end singletons, so the map descends to the merged metagraph. It is injective: the first and last singleton strong components are intrinsic, and removing them recovers the original. Every internal arc flip remains a flip after extension, even if new external edges also occur. Therefore both clique and chromatic numbers are nondecreasing separately on the even and odd subsequences. No claim of an induced embedding is necessary. In particular the finite clique and chromatic lower bounds propagate to later orders of matching parity.

## Standalone JavaScript replay
The bit layout is in increasing upper endpoint j, then lower i. Canonicalization sorts by score and exhausts the permutations within equal score blocks. Every (n+1)-class is produced by deleting its last labeled vertex and extending some n-class by all possible incident stars; thus no external graph generator is required. The determinant uses Bareiss with exact BigInt division; the principal cofactor is positive definite because the quotient of the connected cube is connected.

```js
function graphs(max){let reps=[0], out={};for(let n=2;n<=max;n++){let pair=[],ix=Array.from({length:n},()=>Array(n).fill(-1));for(let j=1;j<n;j++)for(let i=0;i<j;i++){ix[i][j]=ix[j][i]=pair.length;pair.push([i,j])}let N=pair.length,full=(1<<N)-1;function adj(b,i,j){return i<j?((b>>ix[i][j])&1):1-((b>>ix[i][j])&1)}function canonical(b){let g=Array.from({length:n},()=>[]);for(let i=0;i<n;i++){let d=0;for(let j=0;j<n;j++)if(i!==j)d+=adj(b,i,j);g[d].push(i)}let order=[],best=Infinity;function rec(k){if(k===n){let c=0;for(let a=0;a<N;a++){let [i,j]=pair[a];c|=adj(b,order[i],order[j])<<a}best=Math.min(best,c);return}let d=0,a=k;while(a>=g[d].length){a-=g[d].length;d++}for(let v of g[d])if(!order.includes(v)){order.push(v);rec(k+1);order.pop()}}rec(0);return best}let next=new Set();for(let b of reps)for(let a=0;a<1<<(n-1);a++)next.add(canonical(b|(a<<(N-n+1))));reps=[...next].sort((a,b)=>a-b);let merge=b=>Math.min(canonical(b),canonical(full^b));let merged=[...new Set(reps.map(merge))].sort((a,b)=>a-b), lookup=new Map(merged.map((b,i)=>[b,i]));let edges=merged.map(()=>new Set());for(let i=0;i<merged.length;i++)for(let k=0;k<N;k++){let j=lookup.get(merge(merged[i]^(1<<k)));if(i!==j){edges[i].add(j);edges[j].add(i)}}out[n]={reps:merged,edges:edges.map(s=>[...s]),unmerged:reps.length};}return out}
const graph=graphs(7);
function treeCount(x) {
 const L=x.reps.length-1;
 const M=Array.from({length:L},(_,i)=>Array.from({length:L},(_,j)=>BigInt(i===j?x.edges[i].length:x.edges[i].includes(j)?-1:0)));
 let p=1n;
 for(let k=0;k<L-1;k++){const q=M[k][k];for(let i=k+1;i<L;i++){const a=M[i][k];for(let j=k+1;j<L;j++){const z=q*M[i][j]-a*M[k][j];if(z%p!==0n)throw Error("nonexact division");M[i][j]=z/p;}M[i][k]=0n;}p=q;}
 return M[L-1][L-1];
}
function maxClique(x){let best=[];function clique(c,P){if(c.length+P.length<=best.length)return;if(c.length>best.length)best=c.slice();while(P.length){if(c.length+P.length<=best.length)return;let v=P.pop();clique([...c,v],P.filter(w=>x.edges[v].includes(w)));}}clique([],Array.from({length:x.reps.length},(_,i)=>i));return best.map(i=>x.reps[i]);}
function colorability(x,K){let N=x.reps.length, sat=new Int16Array(N),colors=new Int8Array(N).fill(-1),deg=x.edges.map(a=>a.length),cnt=Array.from({length:N},()=>new Uint16Array(K)),calls=0,pc=Array.from({length:1<<K},(_,i)=>i.toString(2).replaceAll("0","").length);
 function rec(left,used){calls++;if(!left)return true;let v=-1,b=-1,d=-1;for(let j=0;j<N;j++)if(colors[j]<0){let s=pc[sat[j]];if(s===K)return false;if(s>b||s===b&&deg[j]>d){v=j;b=s;d=deg[j];}}let avail=((1<<Math.min(K,used+1))-1)&~sat[v];while(avail){let bit=avail&-avail;avail^=bit;let c=Math.log2(bit);colors[v]=c;for(let j of x.edges[v])if(colors[j]<0){if(!cnt[j][c]++)sat[j]|=bit;deg[j]--;}if(rec(left-1,Math.max(used,c+1)))return true;for(let j of x.edges[v])if(colors[j]<0){if(!--cnt[j][c])sat[j]&=~bit;deg[j]++;}colors[v]=-1;}return false;}
 return {ok:rec(N,0),calls};
}
for(let n=3;n<=7;n++)console.log(n,treeCount(graph[n]).toString(),maxClique(graph[n]));
console.log(colorability(graph[7],4));
const c=[4,0,1,0,2,1,1,0,5,2,2,3,1,2,3,4,5,2,0,3,4,0,0,5,4,1,4,3,1,0,2,5,0,4,2,3,1,1,0,1,3,4,0,2,5,4,3,3,2,5,1,2,0,1,2,1,0,0,1,4,1,3,2,4,0,1,1,2,0,2,3,2,2,1,0,3,0,1,3,5,2,3,4,2,0,2,2,5,5,3,4,0,0,1,5,3,0,1,5,3,2,5,3,0,2,4,4,4,5,1,3,0,3,3,1,4,2,4,0,5,0,3,3,5,1,4,4,2,0,1,4,4,2,3,0,1,3,5,2,0,0,2,1,3,5,0,0,3,0,0,3,2,2,2,5,4,0,3,5,0,5,3,1,4,5,0,0,2,1,1,1,5,1,1,1,4,2,1,0,5,3,0,0,4,1,1,2,0,3,1,0,3,0,2,1,2,0,5,2,1,1,1,1,0,4,0,3,3,3,2,5,1,4,5,4,1,1,4,5,5,4,2,4,2,4,2,2,3,3,3,0,5,0,0,1,3,3,3,1,4,5,2,0,0,1,0,4,4,2,1,0,2,0,0,1,0,1,0,0,4,1,4,5,4,4,5,1,0,5,2,5,3];
if(graph[7].edges.some((row,i)=>row.some(j=>c[i]===c[j])))throw Error("invalid 6-color certificate");
```

DSATUR chooses the most saturated uncolored vertex, ties by residual degree then fixed order. Trying any used color plus at most one new color is exhaustive by color renaming. The clique search is exhaustive by branching through remaining candidates and pruning only by the remaining cardinality. Neither relies on numerical approximations. The all-order n−1 chromatic conjecture remains open.
