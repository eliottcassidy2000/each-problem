# Both rank-eleven clique cores preserve arbitrary marks on seven boundary vertices

The [six-vertex boundary theorem](https://github.com/eliottcassidy2000/each-problem/commit/850858d4885a3b404e376ba731328e4d3d351786) extends to **seven vertices** with the same guarantee. For any seven-vertex subset S of either core, fix any triangle-free set Q of marked edges on S. There are triangle-free added marks outside the internal edges of S such that every maximal clique of the core not contained in S gets at least one added mark. Thus attachment along at most seven vertices preserves the old selector, provided there are no edges joining the two interiors. No claim for eight or more vertices.

## Exhaustion

On each boundary start with all its physical edges. If a triangle survives, branch on deleting one of its three edges; memoize remaining edge masks. Every maximal triangle-free boundary mask has a path through this tree: at every surviving triangle one can choose an edge absent from the target. At a leaf discard any mask to which some missing edge can be returned without making a triangle. It is enough to extend the maximal masks because added marks, not old marks, must hit the relevant cliques. Deleting some old marks preserves both triangle-freeness and this hitting requirement.

The two cores have 184,080 and 158,304 maximal masks, over 792 seven-vertex boundaries each. All **342,384 templates** extend; the deepest backtracking search by node visits uses at most 15 calls. The replay does not use a short list of odd-cycle shapes, so it includes boundaries with a seven-cycle as well as those with a five-cycle.

## Replay

```js

function boundary(R,jmax){
const n=12,F=4095,adj=Array.from({length:n},(_,i)=>(i<6?63:F^63)^(1<<i));
R.forEach((r,i)=>{for(let j=0;j<6;j++)if(r>>j&1)adj[i]|=1<<(6+j),adj[6+j]|=1<<i;});
const CM=[],pop=m=>m.toString(2).replaceAll("0","").length,perms=a=>a.length?a.flatMap((v,i)=>perms(a.filter((w,j)=>i!==j)).map(w=>[v,...w])):[[]];
for(let m=1;m<=F;m++){let q=F,ok=true;for(let i=0;i<n;i++)if(m>>i&1){if((adj[i]&m)!==(m^(1<<i))){ok=false;break;}q&=adj[i];}if(ok&&!q)CM.push(m);}
const res={};let witness=null;
for(let S=1;S<=F;S++){
 const j=pop(S);if(j!==jmax)continue;
 const v=Array.from({length:n},(_,i)=>i).filter(i=>S>>i&1),ed=[];
 for(let i of v)for(let w of v)if(i<w&&adj[i]>>w&1)ed.push([i,w]);
 const tris=[];for(let i=0;i<ed.length;i++)for(let k=i+1;k<ed.length;k++)if(ed[i][0]===ed[k][0]){const g=ed.findIndex(([x,y])=> x===ed[i][1]&&y===ed[k][1]);if(g>=0)tris.push((1<<i)|(1<<k)|(1<<g));}
const seen=new Set(),maximal=[];function walk(h){if(seen.has(h))return;seen.add(h);const t=tris.find(t=>(t&h)===t);if(t){for(let i=0;i<ed.length;i++)if(t>>i&1)walk(h^(1<<i));return;}
for(let i=0;i<ed.length;i++)if(!(h>>i&1)&&!tris.some(t=>(t&(h|(1<<i)))===t))return;
maximal.push([h,0]);}walk((1<<ed.length)-1);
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
  if(!solve()){rr.fail++;witness??={j,S,M:ed.filter((_,i)=>mask>>i&1)};}
  rr[odd?"odd":"bip"]++;rr.steps+=calls;rr.max=Math.max(rr.max,calls);
 }
}
return {res,witness};
}

for (const [rows,count,steps] of [
  [[11,21,30,38,45,51],184080,2003693],
  [[11,13,23,46,50,52],158304,1628178]
]) {
  const {res,witness}=boundary(rows,7), z=res[7];
  // In this reused statistics object every template is counted in 'bip';
  // no assertion of bipartiteness is made.
  if (witness||z.fail||z.bip+z.odd!==count||z.steps!==steps||z.max!==15) throw Error("boundary replay");
}
```

## Archive comparisons

- [Precolored three-page Hall](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/research/erdos151_precolored_three_page_hall_extension.md#L5-L18) distinguishes structural extension from a finite set of starting patterns. Here the maximum masks provide an exhaustive rather than a sufficient Hall test.
- [Thin-component doubling](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/research/erdos151-thin-triangle-components-dual-matching.md#L14-L20) sees boundary edges as distinct choices. Here an allowed new edge is required to hit each nonboundary clique.
- [Folkman local obstructions](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/research/heraclitus-erdos151-folkman-local-obstruction-weighted-repair.md#L8-L19) separate bounded gluing with a selector already in hand from an automatic selector for any large host.
