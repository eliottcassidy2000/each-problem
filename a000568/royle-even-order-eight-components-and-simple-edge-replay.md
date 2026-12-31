# Royle sign-even quotient: order eight and adjacency replay

The [S259 quotient work](https://github.com/eliottcassidy2000/each-problem/commit/6ef0f4cb3395e70441a7c9ca5e9bdeb1e1c2e025) leaves open whether any smaller nonsingleton component exists. Exact canonical augmentation gives at n=8 just one nonsingleton component: 6,872 vertices plus eight isolates, out of 6,880 even classes. The isolated canonical masks in the convention of the code below are

    0, 841824, 873568, 2022000, 4185720, 48675320, 48675698, 130015230.

For the simple edge-toggle quotient I get the following counts. The second algorithm below independently confirms orders five through seven by labeled adjacent-transposition orbits, rather than canonical augmentation.

    n   all graphs   even   simple edges    component sizes
    4      11          4        1            2,1,1
    5      34         12        9            10,1,1
    6     156         56      128            53,1,1,1
    7    1044        456     2363            453,1,1,1
    8   12346       6880    66515            6872,1,1,1,1,1,1,1,1

The component sizes through seven reproduce S259. Its printed edge totals at five through seven differ from both replays here. The convention in both codes is exactly one edge per distinct adjacent pair of even isomorphism classes, no multiplicity from several toggles, and divide the summed degrees by two. This is a finite result, not an all-order connectivity theorem.

## Replays

Canonical augmentation adds a last vertex with each possible neighborhood to every graph representative at the preceding order (even or odd). Every graph has a vertex deletion, so this is exhaustive. Equivariant neighbor-color refinement partitions each graph into ordered color classes. Enumerating all permutations within those classes gives a canonical minimum mask; a sign disagreement among the permutations giving this same mask is precisely an odd automorphism, because their differences exhaust the stabilizer. Reversing an existing edge means the order of its endpoints is inverted, not that its index is permuted. Legal toggles in the canonical quotient are deduplicated.

```js
const canonicalReplay=(limit)=>{let reps=[0],res=[];for(let n=2;n<=limit;n++){const edges=[],ix=Array.from({length:n},()=>new Int32Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ix[i][j]=ix[j][i]=edges.length;edges.push([i,j])}const shift=[];for(let i=0,k=0;i<n-1;i++)for(let j=i+1;j<n-1;j++)shift[k++]=ix[i][j];const cache=new Map();function canon(mask){if(cache.has(mask))return cache.get(mask);const adj=Array.from({length:n},()=>[]),M=Array.from({length:n},()=>new Uint8Array(n));for(let k=0;k<edges.length;k++)if(mask>>>k&1){const [i,j]=edges[k];adj[i].push(j);adj[j].push(i);M[i][j]=M[j][i]=1}let colors=adj.map(x=>x.length);for(let h=0;h<n;h++){const keys=adj.map((A,i)=>colors[i]+':'+A.map(j=>colors[j]).sort((a,b)=>a-b).join(',')),uniq=[...new Set(keys)].sort(),c=keys.map(k=>uniq.indexOf(k));if(new Set(colors).size===uniq.length){colors=c;break}colors=c}const blocks=[];for(let i=0;i<n;i++)(blocks[colors[i]]??=[]).push(i);const order=[],best={mask:2**edges.length,odd:0,sg:0};function rec(k,g){if(k===n){let v=0,s=0;for(let b=0;b<edges.length;b++){const [i,j]=edges[b],x=order[i],y=order[j];if(M[x][y]){v+=2**b;s^=+(x>y)}}if(v<best.mask){best.mask=v;best.odd=0;best.sg=s}else if(v===best.mask&&s!==best.sg)best.odd=1;return}while(g>=0&&blocks[g].every(i=>used[i]))g++;for(const i of blocks[g])if(!used[i]){used[i]=1;order[k]=i;rec(k+1,g);used[i]=0}}const used=new Uint8Array(n);rec(0,0);cache.set(mask,best);return best}const now=new Set();for(const old of reps){let start=0;for(let k=0;k<shift.length;k++)if(old>>>k&1)start+=2**shift[k];for(let v=0;v<2**(n-1);v++){let m=start;for(let i=0;i<n-1;i++)if(v>>>i&1)m+=2**ix[i][n-1];now.add(canon(m).mask)}}reps=[...now];const E=reps.filter(x=>!canon(x).odd),OK=new Set(E),seen=new Set(),components=[];let ec=0;for(const x of E){if(seen.has(x))continue;const q=[x];seen.add(x);for(let j=0;j<q.length;j++){let X=q[j],t=new Set();for(let k=0;k<edges.length;k++){const y=canon(X^(1<<k));if(!y.odd){if(!OK.has(y.mask))throw Error('canon');t.add(y.mask);if(!seen.has(y.mask)){seen.add(y.mask);q.push(y.mask)}}}ec+=t.size}components.push(q)}components.sort((a,b)=>b.length-a.length);res.push({n,tot:reps.length,even:E.length,edges:ec/2,sizes:components.map(c=>c.length),small:components.slice(1)})}return res};
console.log(canonicalReplay(8));
```

Independent small-order replay: adjacent transpositions generate all vertex relabelings. The sign contribution of one adjacent swap is just the presence of the swapped pair. Traverse each labeled orbit once and mark it odd if two paths to a single labeled graph give opposite accumulated signs. Then toggle every pair at a representative and deduplicate target orbit IDs.

```js
const labeledReplay=(n)=>{let es=[],ix=Array.from({length:n},()=>[]);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ix[i][j]=ix[j][i]=es.length;es.push([i,j]);}let maps=Array.from({length:n-1},(_,s)=>es.map(([a,b])=>{let f=x=>x===s?s+1:x===s+1?s:x;return ix[f(a)][f(b)]}));const t=maps.map(M=>[0,7,14].map(u=>Array.from({length:128},(_,v)=>{let y=0;for(let j=0;j<7&&j+u<M.length;j++)if(v>>j&1)y|=1<<M[j+u];return y})));const D=1<<es.length,id=new Int32Array(D),sign=new Uint8Array(D), reps=[0],even=[0];for(let v=0;v<D;v++)if(!id[v]){let K=reps.length;reps.push(v);even.push(1);id[v]=K;let Q=[v];for(let i=0;i<Q.length;i++){let x=Q[i];for(let s=0;s<n-1;s++){const a=t[s];let y=a[0][x&127]|a[1][x>>7&127]|a[2][x>>14&127];let z=sign[x]^(x>>ix[s][s+1]&1);if(!id[y]){id[y]=K;sign[y]=z;Q.push(y)}else if(sign[y]!==z)even[K]=0}}}let ec=0,deg=[];for(let K=1;K<reps.length;K++)if(even[K]){const s=new Set;for(let i=0;i<es.length;i++){const w=id[reps[K]^(1<<i)];if(even[w])s.add(w)}ec+=s.size;deg.push(s.size)}return {n,ec:ec/2,even:deg.length}};
for (const n of [5,6,7]) console.log(labeledReplay(n));
```
