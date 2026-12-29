# S313 transfer: an independently certified 50-class 5-vertex-critical metagraph obstruction

Source [S313](https://github.com/eliottcassidy2000/math/commit/69b79cc69f2fab2109b2c4c870b77586f793826d) verified the proposed chi=n−1 at n=5,6 and left n=7 to future computation. Later [S59x](https://github.com/eliottcassidy2000/math/commit/dfef346e4edd5a2042977abf5d0b9c7020976792) records chi=6, clique number4, and much larger Hadwiger number of the seven-site merged metagraph. Here is an independent, smaller obstruction and a literal all-order transfer. We do not reprove the no-five-color global certificate.

On all 2^21 labeled orientations on 7 vertices, identify by adjacent vertex transpositions and global converse; index the resulting orbits by their least integer mask in lexicographic edge order (i,j), i<j. Join distinct orbit classes iff one arc flips. The exact orbit BFS gives 272 classes, 2123 undirected edges, degree range 1..21. Clique search finds maximum4, e.g. masks 9393,9392,9321,9320. The following six-color vector, indexed by orbit, is independently verified on every edge:
`32015014221452343531021341031250350103143035015132032542511004243241001205251403545531325105013204052305120413123032101401055043103142213102522105324002052032144314310443502010220132540315104225432350510452234121022212301041550021230142052155033231020102523111055425340030`

## A 50-class induced vertex-critical obstruction
The named representative masks are
```
548,552,554,556,564,565,568,572,609,612,616,620,624,673,680,681,688,689,692,696,697,804,812,813,816,817,820,821,828,1193,1200,1201,1209,4646,4659,4712,4716,4720,4725,4728,4729,5170,5232,5240,5360,5749,9320,9321,9392,9393
```
Their induced subgraph has 200 edges and degree multiset 5:2, 6:9, 7:8, 8:12, 9:9, 10:7, 11:3. The full subgraph has no 4-coloring (1707 DSATUR recursive calls with dynamic uncolored-degree tie break, no fixed vertices). It has an explicit 5-coloring in this representative order:
`10130321121030212330201040340002440311323420313210`
Every single vertex deletion is 4-colorable, independently verified by the same exact search (at most 2016 calls on any deletion). Hence it is induced 5-vertex-critical. This is not claimed to have minimum order or to be edge-critical. The entire seven-site quotient still has the recorded higher chromatic number, so the certificate is an intentionally weaker compact obstruction, useful for transfer.

## Every larger odd order has this exact critical core, even inside the strong slice
The archived [two-apex frame](https://github.com/eliottcassidy2000/math/commit/a91c26f4dd480ec308c29c3e9290513410cf89a7) embeds the entire flip metagraph into the strong slice two sites higher. There is a short independent degree-based decoder. For T→x→y→T, uniquely xy is an arc whose tail has outdegree1 and head has indegree1: original sinks point only to x, whose indegree is n≥3; original sources only receive from y, whose outdegree is n. Every internal arc has head indegree≥2 due to y. A flip of xy destroys strong connectivity. A flip of v→x makes x outdegree2 and indegree n−1≥2; no arc to y can then satisfy the 1/1 condition, and other internal heads retain indegree≥2 if reached by an internal arc. The converse case y→v is dual. Thus no port flip yields another framed board. An internal flip simply changes T, and reversal of the full framed tournament swaps the ports and replaces T by its converse. This proves an induced, injective embedding for converse-merged classes as well. Repeating it sends the named 50-vertex 5-critical core into every odd order ≥9, all classes strong, preserving every adjacency and deletion color obstruction. This is an explicit bounded-chromatic obstruction in arbitrarily large strong tournaments, not a proof of chi=n−1.

## Reproducible JS (no external graph library)
```js
function graph(n){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 let S=1<<E.length,idx=Array.from({length:n},()=>Array(n).fill(-1));
 E.forEach(([i,j],e)=>idx[i][j]=idx[j][i]=e);
 let swaps=[];for(let s=0;s<n-1;s++){
  let p=[];for(let k=0;k<n;k++)if(k!==s&&k!==s+1)p.push([idx[k][s],idx[k][s+1]]);
  swaps.push([1<<idx[s][s+1],p]);
 }
 let label=new Int32Array(S).fill(-1),q=new Uint32Array(S),rep=[];
 for(let x=0;x<S;x++)if(label[x]<0){
  let c=rep.length;rep.push(x);let a=0,b=1;q[0]=x;label[x]=c;
  while(a<b){let u=q[a++];for(let [f,p] of swaps){
   let v=u^f;for(let [i,j] of p)if(((u>>>i)^(u>>>j))&1)v^=(1<<i)|(1<<j);
   if(label[v]<0){label[v]=c;q[b++]=v}
  }let v=u^(S-1);if(label[v]<0){label[v]=c;q[b++]=v}}
 }
 return {rep,adj:rep.map((x,i)=>[...new Set(E.map((_,k)=>label[x^(1<<k)]).filter(y=>y!==i))])};
}
let {rep,adj:A}=graph(7),N=A.length;
if(N!==272||A.reduce((s,a)=>s+a.length,0)!==4246)throw Error('graph');
const six="32015014221452343531021341031250350103143035015132032542511004243241001205251403545531325105013204052305120413123032101401055043103142213102522105324002052032144314310443502010220132540315104225432350510452234121022212301041550021230142052155033231020102523111055425340030".split("").map(Number);
if(!A.every((a,i)=>a.every(j=>six[i]!==six[j])))throw Error('six');
let masks=[548,552,554,556,564,565,568,572,609,612,616,620,624,673,680,681,688,689,692,696,697,804,812,813,816,817,820,821,828,1193,1200,1201,1209,4646,4659,4712,4716,4720,4725,4728,4729,5170,5232,5240,5360,5749,9320,9321,9392,9393],V=masks.map(x=>rep.indexOf(x));
let five="10130321121030212330201040340002440311323420313210".split("").map(Number);
if(!V.every((v,i)=>A[v].filter(w=>V.includes(w)).every(w=>five[i]!==five[V.indexOf(w)])))throw Error('five core');
// Exact feasibility using only color symmetry and unequivocal local exclusions.
function solver(V,k){
 let B=A.map(a=>a.filter(w=>V.includes(w))),C=new Int8Array(N).fill(-1),
 use=new Uint8Array(N),ct=Array.from({length:N},()=>new Uint8Array(k)),
 deg=Uint8Array.from(B.map(a=>a.length)),num=0,steps=0,
 pc=Array.from({length:1<<k},(_,x)=>x.toString(2).replace(/0/g,"").length);
 function set(v,c){C[v]=c;num++;for(let w of B[v]){ct[w][c]++;use[w]|=1<<c;deg[w]--}}
 function unset(v,c){C[v]=-1;num--;for(let w of B[v]){if(!--ct[w][c])use[w]&=~(1<<c);deg[w]++}}
 function rec(mx){steps++;if(num===V.length)return true;let v=-1,s=-1,best=-1;
  for(let w of V)if(C[w]<0){let p=pc[use[w]];if(p===k)return false;
   if(p>s||p===s&&deg[w]>best){v=w;s=p;best=deg[w]}}
  for(let c=0;c<=Math.min(k-1,mx+1);c++)if(!(use[v]>>c&1)){
   set(v,c);if(rec(Math.max(mx,c)))return true;unset(v,c)}
  return false
 }
 let ok=rec(-1);return {ok,steps}
}
let lower=solver(V,4),deletions=V.map(v=>solver(V.filter(w=>w!==v),4));
if(lower.ok||!deletions.every(r=>r.ok))throw Error('critical');
console.log(lower,Math.max(...deletions.map(r=>r.steps)));
```

Three historical lenses: [Pell torus actual edge classification](https://github.com/eliottcassidy2000/math/commit/d2927dc4e1253fac0392c97fe092dcfb49218a35) shows when a modular color is sufficient; [quasiperiodic norm-center obstruction](https://github.com/eliottcassidy2000/math/commit/640ed3ef0f6bf25f943fb778456e3619572bb934) separates restricted color rules from arbitrary graph colorability; [aligned metagraph cliques](https://github.com/eliottcassidy2000/math/commit/d8ed2d19b80062920c042b0408908e5e28e5fb06) distinguishes one common frame from pairwise quotients. Gauss's [optimal cube classification](https://github.com/eliottcassidy2000/each-problem/commit/21736a21e86500203e3d781ca01b201f0fd7097a) is an analogous named finite certificate at seven sites, not a coloring assertion.
