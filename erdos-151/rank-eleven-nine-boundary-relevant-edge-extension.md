# Rank-eleven cores extend arbitrary nine-vertex boundary selectors

Follow-up to [eight-vertex universal-mask extension](https://github.com/eliottcassidy2000/each-problem/commit/06c61f728decd4c3a71ecb18f6802620d676137b), with the [seven-vertex theorem](https://github.com/eliottcassidy2000/each-problem/commit/4c9319f8c08654d214b7f8a45aa87906be83953e) as base. The two twelve-vertex cores attach along ANY overlap of at most nine vertices with no cross-interior edges, preserving all old triangle-free marks and hitting every core maximal clique not confined to the boundary using new marks. No claim for ten or unrestricted #151.

## Further compression

Only one old edge can appear in a triangle with a new edge: if there were two old edges, their three vertices are all in S, so the third edge would also be old. Every such triangle has one vertex outside S. Therefore delete from the OLD boundary constraint graph every edge whose endpoints have no common physical neighbor outside S. It cannot occur in any new triangle; its original presence or absence is irrelevant. This does not delete actual old marks on final output. The restriction of any triangle-free old mask to the relevant graph is triangle-free; extend every maximal triangle-free mask in that graph and restore the projected-out old marks. No new triangle is possible by the argument above.

Stage 1: take full physical boundary as in the eight-vertex theorem, requiring no *new* triangles and new hits. Stage 2: for each failure, enumerate all maximal triangle-free masks of the relevant old-edge graph and solve exactly as before. The full boundary has ≤30 edges at size nine; the relevant graph has ≤28, so bitwise masks remain exact.

| Cross row masks | Universal successes / 220 | Exceptional S masks | Relevant maximal masks | Failures |
|---|---:|---|---:|---:|
| 11,21,30,38,45,51 |208|1975,1979,2035,2927,2941,3053,3295,3326,3550,3806,3949,4019|72252|0|
| 11,13,23,46,50,52 |208|1531,2035,2999,3059,3571,3679,3695,3709,3710,3822,3933,4019|69900|0|

Total 416 universal masks cover all their arbitrary submasks. Only 24 require detailed testing, 142,152 relevant maximal masks in total, all extend. Solver calls 636,407 and 647,749, maxima 16 and 18. The universal stage uses 2,005 and 1,845 calls. The test does not assume bipartiteness. The boundary argument of the earlier theorem then gives gluing.

## Replay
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
 for(let i of v)for(let w of v)if(i<w&&(adj[i]>>w&1)&&(full||(adj[i]&adj[w]&(F^S))))ed.push([i,w]);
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


for(const [R,bad,count,steps,max] of [
[[11,21,30,38,45,51],[1975,1979,2035,2927,2941,3053,3295,3326,3550,3806,3949,4019],72252,636407,16],
[[11,13,23,46,50,52],[1531,2035,2999,3059,3571,3679,3695,3709,3710,3822,3933,4019],69900,647749,18]
]){
 const U=boundary(R,9,true).res[9];
 if(U.bip!==220||JSON.stringify(U.failureS)!==JSON.stringify(bad))throw Error("universal stage");
 const X=boundary(R,9,false,bad).res[9];
 if(X.bip+X.odd!==count||X.steps!==steps||X.fail||X.max!==max)throw Error("exception stage");
}
```
The reused variable 'bip' is only a count, not a bipartiteness assertion. This extends the bounded interface guarantee, not arbitrary marked exterior or a proof of the global Erdős question.
