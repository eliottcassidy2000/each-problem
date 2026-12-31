# S312: exact 5-coloring and non-4-colorability at order six

The [actual S312](https://github.com/eliottcassidy2000/math/commit/e9304565bfc868a2629a8f846db18bdeb56bd2cf) reported a failed greedy 6-coloring at n=6, aiming for χ=n−1. Here is the exact result in the specified simple wiggly metagraph, both ordinary and converse-merged: **χ=5 at n=6**. This is a finite certificate, not an all-order chromatic law.

We enumerate the 1024 strict-spine charts, canonicalize each over all 720 relabelings (also comparing whole converse for merged), and add an undirected edge between distinct classes if one chord flip joins them. There are 56 ordinary vertices and 34 merged vertices. For each graph exact color search below proves non-4-colorability (19 and 7 recursive nodes respectively), and constructs a proper coloring at 5. Use distinct ordinary classes for ordinary graph, and full-converse classes for merged; no tile-antipode identification.

There is a short additional merged lower-bound witness: lexicographic chord masks 42 and 46 are adjacent, and each adjacent to every member of the odd 5-cycle with masks (69,44,92,29,10) in that cyclic order. These seven are distinct merged classes. The subgraph contains K_2 joined to C_5, requiring at least five colors even if there are extra edges inside the cycle. Exact adjacency and distinctness follow from the same chart enumeration. We do not claim the analogous induced structure in the ordinary graph.

## Reproducible complete replay
```js
const n=6,E=[];
for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)E.push([i,j]);
const m=E.length,ct=1<<m;
function perms(a){
  if(!a.length)return [[]];
  let out=[];
  for(let i=0;i<a.length;i++)
    for(let p of perms(a.filter((_,j)=>j!==i)))out.push([a[i],...p]);
  return out;
}
const P=perms([...Array(n).keys()]);
for (const merge of [false,true]) {
 let cl=[],mp=new Map(),fs=[];
 for(let x=0;x<ct;x++){
  let A=Array.from({length:n},()=>Array(n).fill(0));
  for(let i=0;i<n-1;i++)A[i][i+1]=1;
  for(let k=0;k<m;k++){let [i,j]=E[k];A[i][j]=!(x>>k&1);}
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)A[j][i]=1-A[i][j];
  let min=Infinity;
  for(let p of P){
   let h=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)h=2*h+Number(A[p[i]][p[j]]);
   min=Math.min(min,h);
   if(merge)min=Math.min(min,(1<<(n*(n-1)/2))-1-h);
  }
  if(!mp.has(min)){mp.set(min,fs.length);fs.push([]);}
  let c=mp.get(min);cl[x]=c;fs[c].push(x);
 }
 let q=fs.length,adj=Array.from({length:q},()=>new Set());
 for(let x=0;x<ct;x++)for(let k=0;k<m;k++){
  let i=cl[x],j=cl[x^(1<<k)];if(i!==j)adj[i].add(j);
 }
 adj=adj.map(x=>[...x]);
 if(merge){
  let w=[42,46,69,44,92,29,10].map(x=>cl[x]);
  if(new Set(w).size!==7||!adj[w[0]].includes(w[1]))throw Error('distinct');
  for(let j=2;j<7;j++){
   if(!adj[w[0]].includes(w[j])||!adj[w[1]].includes(w[j])||
      !adj[w[j]].includes(w[2+(j-2+1)%5]))throw Error('join');
  }
 }
 for(let K of [4,5]){
  let c=new Int16Array(q).fill(-1),nodes=0;
  function go(done,used){
   nodes++;if(done===q)return true;
   let b=-1,h=0,s=-1,d=-1;
   for(let i=0;i<q;i++)if(c[i]<0){
    let z=0;for(let j of adj[i])if(c[j]>=0)z|=1<<c[j];
    let x=z,sat=0;while(x){x&=x-1;sat++;}
    if(sat>s||sat===s&&adj[i].length>d){b=i;h=z;s=sat;d=adj[i].length;}
   }
   if(s>=K)return false;
   for(let k=0;k<Math.min(K,used+1);k++)if(!(h>>k&1)){
    c[b]=k;if(go(done+1,Math.max(used,k+1)))return true;c[b]=-1;
   }
   return false;
  }
  let yes=go(0,0);console.log(merge,q,K,nodes,yes);
  if(yes) for(let i=0;i<q;i++)for(let j of adj[i])if(c[i]===c[j])throw Error('color');
 }
}
```
Exact results: ordinary q=56, k=4 search false after 19 nodes, k=5 true after 762; merged q=34, k=4 false after 7, k=5 true after 56. Recursion selects a maximum-saturation vertex, ties broken deterministically by degree then index. It tries every existing allowed color and the next unused color; all other unused colors are symmetric. Thus no feasible coloring is omitted, and all branches through 4 colors are exhausted without a time or node cap.

Scope: simple quotient graph, loops suppressed; not an all-order χ=n−1 theorem. Compare the [exact order of the actual resampled gaps](https://github.com/eliottcassidy2000/each-problem/commit/6437c84d840444d7014a1407aa720159776c2719), which resolves a different S312 claim. Three source lenses: [Greedy coloring counterexample](https://github.com/eliottcassidy2000/math/commit/e9304565bfc868a2629a8f846db18bdeb56bd2cf), [odd-cycle exchange failure](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68064-L68069), [private pivots](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59718-L59721).
