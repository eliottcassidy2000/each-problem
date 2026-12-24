# Transfer 0158–0160: a single return arc with persistent third homology

- [158 · KP S48](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-117-from-kind-pasteur-2026-03-09-kind-pasteur-s48-session-clos.md): reports counterexamples to consecutive seesaw, unconditional inclusion injectivity, and β₃≤1. These are different questions from existence of a deletion killing H₃. S48 supersedes the early unqualified S45–S47 proposals.
- [159 · Opus S50](https://github.com/eliottcassidy2000/math/commit/d5bfb4c10ef1f2da33b341f7b3294104e25ebb80): inverse Euler transform and connected colored bipartite matrix enumeration. Transfer lens: distinguish the two shore objects from the bipartite interface rather than interpreting their union as one homogeneous matrix.
- [160 · Opus S51](https://github.com/eliottcassidy2000/math/commit/2fb49f36b6b176316215a00c54f43a447d417e76): low-order edge flips and rank-criticality checked in the archive. Transfer question: track a named class and all its deletion maps, not just the change of a scalar rank.

## Integral result

Label both shores cyclically, A=0..4, B=5..9. Within each shore i points to offsets +1,+2; point every cross-edge A→B except 5→0. This tournament is strong. Its integral H₃ and that of every one-vertex deletion are infinite cyclic, and all ten deletion maps are isomorphisms. This strengthens the [peer rational and finite-field computation](https://github.com/eliottcassidy2000/each-problem/commit/a2edb750e2634e435ab2f61788c0b6aca04cb569) to every field and to Z.

For each deleted vertex v choose the four-vertex cycle avoiding v in its shore, rotating 1→2→3→4→1. In the other shore choose the four-vertex cycle avoiding its marked return endpoint. Concatenate each first-shore edge with each second-shore edge and sum the resulting 16 paths to obtain Z_v. It is a cycle by cancellation of the ordinary join boundary; the subgraph supporting it avoids the reversed pair by construction.

Write D_i for the raw boundary on allowed regular i-paths, retaining all forbidden face rows. Delete faces with adjacent repeated vertices. The actual boundary group in degree 3 is im(D₄) intersected with the allowed rows: any raw image supported there comes from an invariant 4-chain, and conversely. The dimension of cycles is |A₃|−rank D₃; the rank of boundaries is rank D₄ minus the rank of D₄ projected onto forbidden rows. The recorded ranks for the full board are 448−299−1112+964=1; for deletions 0 through 9 the resulting ranks are all one.

All three eliminations below use unit integer pivots for every board. The raw D₄ image is therefore saturated, and so is its intersection with cycles. There is no hidden third homology torsion. Each Z_v has first nonzero residual equal to +1 modulo the raw D₄ image. The eliminated rows (nonpivot coordinates of the quotient) then give an integer functional evaluating to 1 on Z_v. Thus Z_v is a primitive generator in the full H₃ and the deletion map is onto, hence an isomorphism. Since the residual and all pivots are units, the same direct calculations work over every field.

This rules out the good-vertex lemma even restricted to strong tournaments. It does not assert that other strong boards have only one third homology generator. The [previous ordinal split](https://github.com/eliottcassidy2000/each-problem/commit/05e6dc82fb1581015c21eb52f5ca0b23fdcc93a6) alone would not give this result because return paths mix the shores. The exact rank test must retain all forbidden rows.

## Integer replay (JavaScript)

```js
function exact(d,del=-1,forbidden=false,cycle=false){
const V=Array.from({length:10},(_,i)=>i).filter(i=>i!==del),E=(i,j)=>i!==j&&((i<5)===(j<5)?(j-i+5)%5<=2:(i<j)!==(Math.min(i,j)===0&&Math.max(i,j)===5));
const enc=w=>w.reduce((x,y)=>16*x+y,1);let p=V.map(v=>[v]);for(let i=0;i<d;i++)p=p.flatMap(w=>V.filter(v=>E(w.at(-1),v)).map(v=>[...w,v]));
const B=new Map();function add(x,write){while(x.size){let k=Infinity;for(let a of x.keys())if(a<k)k=a;const a=x.get(k),b=B.get(k);if(!b){if(write){if(a!==1n&&a!==-1n)return a;B.set(k,new Map([...x].map(([k,v])=>[k,v*a])));}return a;}for(let [k,v] of b){v=(x.get(k)||0n)-a*v;if(v)x.set(k,v);else x.delete(k);}}return 0n;}
for(const w of p){const x=new Map();for(let j=0;j<w.length;j++){const u=w.filter((_,i)=>i!==j);if(u.some((v,i)=>i&&v===u[i-1]))continue;if(forbidden&&!u.some((v,i)=>i&&!E(u[i-1],v)))continue;const k=enc(u),a=(x.get(k)||0n)+(j%2?-1n:1n);if(a)x.set(k,a);else x.delete(k);}const a=add(x,true);if(a!==0n&&a!==1n&&a!==-1n)return {nonunit:String(a),r:B.size};}
let res=[];if(cycle)for(let v=0;v<10;v++){let a=[1,2,3,4].map(k=>(k+(v<5?v:0))%5),b=[1,2,3,4].map(k=>5+(k+(v>=5?v-5:0))%5),x=new Map();for(let i=0;i<4;i++)for(let j=0;j<4;j++)x.set(enc([a[i],a[(i+1)%4],b[j],b[(j+1)%4]]),1n);res.push(String(add(x,false)));}return {r:B.size,p:p.length,res};}
console.log(exact(4,-1,false,true)); // rank 1112, ten residuals +1
for(let v=-1;v<10;v++){
  const A=exact(3,v), B=exact(4,v), C=exact(4,v,true);
  if(A.p-A.r-B.r+C.r!==1)throw Error("degree-three rank");
}
```
