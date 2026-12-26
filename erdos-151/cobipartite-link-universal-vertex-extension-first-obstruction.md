# First obstruction to universal vertex extension in cobipartite links: two K4s with a matching

This is a new local reduction beyond [both rank-eleven core gluing](https://github.com/eliottcassidy2000/each-problem/commit/9540e428827431c456ecf4ca2ff2ef18612a9d3d), independently confirmed by [Lagrange](https://github.com/eliottcassidy2000/each-problem/commit/a6f92138611499286a3dd00a1fa8fcfba1e4610d).

**Local theorem (exact finite census).** For a vertex x with cobipartite neighborhood graph L (a union of two cliques with arbitrary cross edges), if deg(x)≤7, every triangle-free selector on the ambient graph minus x can be extended preserving it and hitting all maximal cliques through x. At degree eight the same holds unless L is two K4s joined by a perfect matching. That unique exceptional link admits a triangle-free prescribed mask for which extension is impossible. This does NOT show its ambient cone lacks some selector; only this arbitrary-precolor extension premise fails.

Proof of reduction: new marks are exactly x-v for v in a set W⊂V(L); they meet all maximal cliques through x iff W meets every maximal clique of L; no new triangle iff W is independent in the old marked graph Q on L. For any W meeting the clique bank, write C(W)=E(L[W]); independence is precisely Q∩C(W)=∅. A failure is a triangle-free Q hitting every inclusion-minimal C(W). Enumerate all W (≤256), retain minimal C, then dual search each unhit clause, adding a marked edge only if it creates no triangle. A witness survives this recursion; conversely every successful dual assignment is a physical triangle-free obstruction. A zero C certifies all Q immediately.

Every cobipartite graph with a chosen partition into cliques of sizes a,b is represented by an arbitrary a×b binary matrix. Use 1≤a≤b, a+b=n. Complete graphs also appear in this enumeration; n=0,1 trivial (no required new edge if isolated, forced single edge if degree one). Exact counts:

| n | Named partitions/matrices tested | Universal without using triangle-freeness | Failed triangle-free dual cases |
|---:|---:|---:|---:|
|2|2|2|0|
|3|4|4|0|
|4|24|24|0|
|5|80|80|0|
|6|800|794|0|
|7|5184|5124|0|
|8|102528|100482|24|

At n=8, exactly 24 cross masks fail, ALL 4×4 permutation matrices. This is one isomorphism type. An independent second pass explicitly checked the cross degrees of each failure and the 24 count establishes all permutations. The maximum minimal-blocker bank size at n=8 is only 14.

**Explicit obstruction**: label shores A={a0,a1,a2,a3}, B={b0,b1,b2,b3}, with matching a_i–b_i. Mark on A the C4 with opposite pairs {a0,a3},{a1,a2}; on B mark the two edges b0b3,b1b2; mark no cross edges. Q is triangle-free. Every maximal clique transversal W must choose one endpoint of each matching edge, hence covers the four labels. Independence on A allows at most two vertices (if two, one of the opposite pairs); independence on B allows at most two. Therefore W must choose exactly two A vertices, and the other two labels on B. In either case those two B vertices form a marked edge. Impossible. Conversely all other degree-eight cross matrices are certified by the exact dual search.

**Consequence for #151 minimal-counterexample strategy.** For the sufficient criterion of a spanning triangle-free edge selector meeting every nontrivial maximal clique, a vertex-minimal counterexample cannot have a cobipartite link of degree at most seven, or one of degree eight except the matching prism. This is a local structural restriction only; equality of β(G) and the bound might also hold when the stronger selector fails. A chosen prescribed mask can fail on the prism even though another selector extends; arbitrary-boundary failure is not a disproof of Erdős #151.

## Replay
```js
function linkTest(adj){const n=adj.length,F=(1<<n)-1,cl=[];for(let m=1;m<=F;m++){let q=F,ok=true;for(let i=0;i<n;i++)if(m>>i&1){if((adj[i]&m)!==(m^(1<<i))){ok=false;break;}q&=adj[i]}if(ok&&!q)cl.push(m)}
let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(adj[i]>>j&1)E.push([i,j]);let bank=[],univ=false;
for(let S=1;S<=F;S++){if(!cl.every(m=>m&S))continue;let mask=0n;for(let i=0;i<E.length;i++)if((S>>E[i][0]&1)&&(S>>E[i][1]&1))mask|=1n<<BigInt(i);if(!mask){univ=true;break}if(bank.some(b=>(b&mask)===b))continue;bank=bank.filter(b=>(b&mask)!==mask);bank.push(mask)}if(univ)return {univ};
let Q=Array(n).fill(0),seen=new Set(),calls=0;function counter(M){if(seen.has(M))return null;seen.add(M);calls++;let best=null;for(let b of bank){if(b&M)continue;let allow=[];for(let i=0;i<E.length;i++)if((b>>BigInt(i))&1n){let[x,y]=E[i];if(!(Q[x]&Q[y]))allow.push(i)}if(!allow.length)return null;if(best===null||allow.length<best.length)best=allow}if(best===null)return M;
for(let i of best){let [x,y]=E[i];Q[x]|=1<<y;Q[y]|=1<<x;let r=counter(M|(1n<<BigInt(i)));Q[x]^=1<<y;Q[y]^=1<<x;if(r!==null)return r}return null}
let M=counter(0n);return {univ:false,calls,bank:bank.length,fail:M!==null?E.filter((_,i)=>(M>>BigInt(i))&1n):null,cl}}

const expected=[null,null,[2,2,0],[4,4,0],[24,24,0],[80,80,0],[800,794,0],[5184,5124,0],[102528,100482,24]];
for(let n=2;n<=8;n++){let cnt=0,bad=0,uni=0;for(let a=1;a<=Math.floor(n/2);a++){let b=n-a;for(let mask=0;mask<2**(a*b);mask++){let adj=Array.from({length:n},(_,i)=>(i<a?(1<<a)-1:((1<<n)-1)^((1<<a)-1))^(1<<i));for(let i=0;i<a;i++)for(let j=0;j<b;j++)if(mask>>(i*b+j)&1)adj[i]|=1<<(a+j),adj[a+j]|=1<<i;let r=linkTest(adj);cnt++;if(r.univ)uni++;if(r.fail){bad++;if(n!==8||a!==4||!adj.every((x,i)=>(x&(i<a?240:15)).toString(2).replaceAll("0","").length===1))throw Error("unexpected failure")}}}if([cnt,uni,bad].join()!==expected[n].join())throw Error("census "+n);console.log(n,cnt,uni,bad)}
```
