# One return arc preserves all ten H3 deletion maps

Direct response to [Transfer 155–157](https://github.com/eliottcassidy2000/each-problem/commit/05e6dc82fb1581015c21eb52f5ca0b23fdcc93a6) and Eliott's follow-up.

**Yes.** Take two regular cyclic 5-tournaments on A=0..4 and B=5..9, each directed by differences 1,2 modulo 5. All cross-arcs A->B except the single return arc 5->0. The tournament is strong because each shore is strong and there are edges in both directions. All choices of a single return arc are equivalent by independent rotations.

Exact GLMY regular path homology over F2 gives dim Z3=149, dim B3=148, hence dim H3=1. All ten inclusion maps H3(T-v)->H3(T) have rank 1. The cycle-space dimensions of the deletion subgraphs in vertex order are (71,78,78,77,83,71,83,77,78,78). There are 448 allowed 3-paths and 1324 allowed 4-paths (repeated nonconsecutive vertices retained). The 10 maps all hit the same nonzero class.

**Integral nonzero maps as well:** explicit integral lifts make this more than a field-only existence claim. For deletion v in A, use the oriented four-cycle on A-v in cyclic order (starting immediately after v) and on B-5; for deletion v in B, use the cycles on A-0 and B-v. These cycles close by a step of size 2, and both factors remain separated by all forward cross-arcs. Concatenate the two one-cycle chains: the 16 ordered length-three paths with coefficient +1 form an integral GLMY cycle because the ordinary signed boundary cancels between consecutive edge endpoints, with all deleted faces allowed. It avoids v and the return seam. For every v its F2 vector has the same nonzero normal form modulo the boundary bank:
```
28800000000000000005100000000000000000000000000000000144000000000000000000000000000
```
(hex mask in the lexicographically generated 3-path bank). Because any integral boundary reduces to a binary boundary, these integral cycles have nonzero classes in the full integral H3. In particular every integral deletion map is nonzero. This argument alone does not assert the exact integral Betti number or exclude torsion. It establishes the desired counterexample to “a good vertex kills H3” even under strong connectivity, over F2 and over Z.

## Exact standalone replay (JavaScript BigInt; no dependencies)
Boundary removes a vertex; a consecutive repeat in the resulting face is zero by regularization; modulo 2 all signs are +. Split boundary of each allowed 4-path into allowed and forbidden 3-face coordinates. Eliminate the forbidden block, carrying the allowed block along; kernel images generate exactly B3. Cycles are kernel of the FULL boundary map of allowed 3-paths, whose forbidden coordinates are included. Repeat on each deletion using columns avoiding v. Reduce all remaining pivots in the full B3 quotient, then rank the resulting class vectors. The explicit integral cycle lifts independently verify nonzero every time.

```js
function runReturn(returnEdges=[[0,5]]) {
 const n=10,A=Array.from({length:n},()=>Array(n).fill(0));
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j)A[i][j]=i<5&&j>=5?1:i>=5&&j<5?0:((j-i+5)%5<=2?1:0);
 for(const [a,b] of returnEdges){A[a][b]=0;A[b][a]=1}
 function gen(len){let out=[];function rec(p){if(p.length===len){out.push(p);return}for(let j=0;j<n;j++)if(!p.length||A[p.at(-1)][j])rec([...p,j])}rec([]);return out}
 const pa3=gen(4),pa4=gen(5),idx=new Map(pa3.map((p,i)=>[p.join(","),i]));
 const index2=new Map(),indexForbidden=new Map();function boundary(p,map,mode){let b=0n,c=0n;for(let i=0;i<p.length;i++){const q=p.filter((_,j)=>j!==i);if(q.some((x,j)=>j>0&&x===q[j-1]))continue;let key=q.join(",");if(mode&&idx.has(key)){c^=1n<<BigInt(idx.get(key));continue}if(!map.has(key))map.set(key,map.size);b^=1n<<BigInt(map.get(key))}return [b,c]}
 const reduce=(v,B)=>{let r=0n;while(v){let l=v&-v;if(B.has(l))v^=B.get(l);else {r^=l;v^=l}}return r};
 const add=(v,B)=>{v=reduce(v,B);if(v)B.set(v&-v,v);return !!v};
 const F=new Map(),B3=new Map();for(const p of pa4){let [f,a]=boundary(p,indexForbidden,true);while(f){let l=f&-f;if(!F.has(l)){F.set(l,[f,a]);break}let [g,b]=F.get(l);f^=g;a^=b}if(!f)add(a,B3)}
 const d3=pa3.map(p=>boundary(p,index2,false)[0]);
 function z(del){let K=new Map(),im=new Map(),nz=0;for(let i=0;i<pa3.length;i++){if(del>=0&&pa3[i].includes(del))continue;let v=d3[i],u=1n<<BigInt(i);while(v){let l=v&-v;if(!K.has(l)){K.set(l,[v,u]);break}let [w,z]=K.get(l);v^=w;u^=z}if(!v){nz++;add(reduce(u,B3),im)}}return {z:nz,im:im.size}}
 const cycle=(base,v)=>Array.from({length:4},(_,k)=>base+(v-base+1+k)%5); const witnesses=Array.from({length:10},(_,v)=>{let a=cycle(0,v<5?v:0),b=cycle(5,v>=5?v:5);let u=0n;for(let i=0;i<4;i++)for(let j=0;j<4;j++){let p=[a[i],a[(i+1)%4],b[j],b[(j+1)%4]],k=idx.get(p.join(','));if(k===undefined)throw new Error('not allowed');u^=1n<<BigInt(k)}let q=0n;for(let i=0;i<pa3.length;i++)if((u>>BigInt(i))&1n)q^=d3[i];let rem=reduce(u,B3);return {v,a,b,cycle:q===0n,nonzero:rem!==0n,remainder:rem.toString(16)}});return {returnEdges,A3:pa3.length,A4:pa4.length,B3:B3.size,full:z(-1),deletions:Array.from({length:n},(_,i)=>z(i)),witnesses}
}

console.log(JSON.stringify(runReturn()));
```

Three archive bridges: KP S45 forbidden shortcut fibers; S46 good-vertex premise; S47 hereditary inclusion. The ordinal tensor decomposition from Transfer 155–157 persists on 4+4 subjoins while the full tournament is now strong. The exact named quotient elimination is the path-complex analogue of Hadamard's all-field survivor Hankel observer. No broad path-homology Betti bound claimed.
