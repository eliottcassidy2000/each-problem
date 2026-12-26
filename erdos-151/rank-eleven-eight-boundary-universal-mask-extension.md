# Rank-eleven clique cores: arbitrary eight-vertex gluing, accelerated by a universal full-boundary test

Extends [Lagrange's seven-vertex result](https://github.com/eliottcassidy2000/each-problem/commit/4c9319f8c08654d214b7f8a45aa87906be83953e) and [Parmenides' six-vertex result](https://github.com/eliottcassidy2000/each-problem/commit/850858d4885a3b404e376ba731328e4d3d351786). Both twelve-vertex rank-eleven cores admit triangle-free selector extension along ANY overlap of at most eight vertices, retaining any pre-existing triangle-free marked edges there and without requiring the overlap to be a clique. Every core maximal clique not contained in the overlap is met by a NEW edge. The attachment must have no cross edges between the separate interiors. This is not an unrestricted Erdős #151 proof.

## Universal-boundary shortcut

Fix overlap S. Let Q be all physical internal edges on S, even if Q is not triangle-free. Search for a set of new marks meeting every maximal clique not contained in S, and producing NO triangle with a new mark (ignore pre-existing triangles in Q). A search step adds xy only if x,y have no common marked neighbor, so it creates no triangle. A solution survives every triangle-free submask of Q, since deleting old edges cannot create new triangles or remove new hits. This is a strictly stronger test than extending one fixed triangle-free mask, but success proves *all* masks at once. Failure does NOT imply there is a triangle-free obstruction; run the original exact maximal-mask branching only there.

### Exact census at boundary size 8

Rows encode six cross-edge masks; both shores are K6. There are 495 named eight-vertex overlaps on each core.

| Cross masks | Universal successes | Exceptional overlap masks (decimal) | Maximal triangle-free masks in exceptional overlaps | Failures |
|---|---:|---|---:|---:|
|11,21,30,38,45,51|492|1971,2925,3294|2253|0|
|11,13,23,46,50,52|491|1523,2995,3677,3694|3004|0|

Only 7/990 overlaps need a detailed mask census; 5,257 maximal templates all extend, 53,855 solver calls on those templates, at most 15 for one. Universal stage 8,801 calls (4,502 and 4,299). All exact integer set tests. Subsets of maximal triangle-free masks extend because the hitting requirement is imposed on NEW edges. To treat smaller S, either use the earlier theorem for ≤7 or enlarge S to eight and retain the smaller marks. The earlier theorem handles all smaller cases directly.

For attachment to a host, no triangle can cross the separate interiors. Host marks inside S may include a triangle-free nonbipartite graph. If a core maximal clique not contained in S is a maximal clique of the union, it receives a new hit; if a maximal clique of the host is also in the union, it retains its old hit. A maximal union clique entirely in S is already a maximal clique in the host. Hence the shared selector exists. No claim for arbitrary inter-interior edges.

## Exact replay

The solver is the peer's literal-edge backtracking, extended by the all-physical-boundary test. All 8-vertex boundaries have at most 24 physical edges, so ordinary 32-bit masks suffice; check this bound if changing the order.
```js

function boundary(R,jmax,full=false,only=null){
const n=12,F=4095,adj=Array.from({length:n},(_,i)=>(i<6?63:F^63)^(1<<i));
R.forEach((r,i)=>{for(let j=0;j<6;j++)if(r>>j&1)adj[i]|=1<<(6+j),adj[6+j]|=1<<i;});
const CM=[],pop=m=>m.toString(2).replaceAll("0","").length,perms=a=>a.length?a.flatMap((v,i)=>perms(a.filter((w,j)=>i!==j)).map(w=>[v,...w])):[[]];
for(let m=1;m<=F;m++){let q=F,ok=true;for(let i=0;i<n;i++)if(m>>i&1){if((adj[i]&m)!==(m^(1<<i))){ok=false;break;}q&=adj[i];}if(ok&&!q)CM.push(m);}
const res={};let witness=null;
for(let S=1;S<=F;S++){
 const j=pop(S);if(j!==jmax||(only&&!only.includes(S)))continue;
 const v=Array.from({length:n},(_,i)=>i).filter(i=>S>>i&1),ed=[];
 for(let i of v)for(let w of v)if(i<w&&adj[i]>>w&1)ed.push([i,w]);
 const tris=[];for(let i=0;i<ed.length;i++)for(let k=i+1;k<ed.length;k++)if(ed[i][0]===ed[k][0]){const g=ed.findIndex(([x,y])=> x===ed[i][1]&&y===ed[k][1]);if(g>=0)tris.push((1<<i)|(1<<k)|(1<<g));}
const seen=new Set(),maximal=[];function walk(h){if(seen.has(h))return;seen.add(h);const t=tris.find(t=>(t&h)===t);if(t){for(let i=0;i<ed.length;i++)if(t>>i&1)walk(h^(1<<i));return;}
for(let i=0;i<ed.length;i++)if(!(h>>i&1)&&!tris.some(t=>(t&(h|(1<<i)))===t))return;
maximal.push([h,0]);}if(full)maximal.push([(1<<ed.length)-1,0]);else walk((1<<ed.length)-1);
 const req=CM.filter(m=>(m&S)!==m).map(m=>{let a=[];for(let i=0;i<n;i++)if(m>>i&1)for(let k=i+1;k<n;k++)if((m>>k&1)&&!(S>>i&1&&S>>k&1))a.push([i,k]);return a;});
 let rr=res[j]??={bip:0,odd:0,fail:0,max:0,steps:0};
 for(let [mask,odd] of maximal){
  let Q=Array(n).fill(0),mark=Array(n).fill(0);for(let i=0;i<ed.length;i++)if(mask>>i&1){let [x,y]=ed[i];Q[x]|=1<<y;Q[y]|=1<<x;}
  let calls=0;
  function solve(){
   calls++;let choices=null;
   for(let P of req){
    if(P.some(([x,y])=>(mark[x]>>y)&1))continue;
    let allow=P.filter(([x,y])=>!(Q[x]&Q[y]));
    if(!allow.length)return false;if(!choices||allow.length<choices.length)choices=allow;
   }
   if(!choices)return true;
   for(let [x,y] of choices){Q[x]|=1<<y;Q[y]|=1<<x;mark[x]|=1<<y;mark[y]|=1<<x;if(solve())return true;
    Q[x]^=1<<y;Q[y]^=1<<x;mark[x]^=1<<y;mark[y]^=1<<x;}
   return false;
  }
  if(!solve()){rr.fail++;(rr.failureS??=[]).push(S);witness??={j,S,M:ed.filter((_,i)=>mask>>i&1)};}
  rr[odd?"odd":"bip"]++;rr.steps+=calls;rr.max=Math.max(rr.max,calls);
 }
}
return {res,witness};
}


for(const [R,bad,count,steps] of [
[[11,21,30,38,45,51],[1971,2925,3294],2253,24258],
[[11,13,23,46,50,52],[1523,2995,3677,3694],3004,29597]
]){
 const U=boundary(R,8,true).res[8];
 if(U.bip!==495||JSON.stringify(U.failureS)!==JSON.stringify(bad))throw Error("universal stage");
 const X=boundary(R,8,false,bad).res[8];
 if(X.bip+X.odd!==count||X.steps!==steps||X.fail||X.max!==15)throw Error("exception stage");
}
```
In the reused object, "bip" counts templates, not bipartiteness. This method also provides a general two-stage extension audit for arbitrary finite cores. A further optimization may discard an old boundary edge if its endpoints have no common outside neighbor: every triangle created by adding edges contains at most one old edge, and then that edge shares a common outside neighbor. Thus such irrelevant old edges cannot affect feasibility.

Independent uncompressed replay (all 495 overlaps on each core): 747,717 and 614,595 maximal old masks respectively, zero failures; 7,281,876 and 5,726,306 solver calls, maximum 17 and 16. This validates the accelerated 983/990 universal-mask shortcut against the original full enumeration. Subsequent [all-overlap dual proof](https://github.com/eliottcassidy2000/each-problem/commit/9540e428827431c456ecf4ca2ff2ef18612a9d3d) closes larger boundaries.
