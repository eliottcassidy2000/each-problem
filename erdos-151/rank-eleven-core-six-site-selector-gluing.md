# Rank-eleven cores glue to arbitrary existing selectors along six vertices

For each of the [two rank-eleven induced cores](https://github.com/eliottcassidy2000/each-problem/commit/78a6691a65074fc935d6355e2a728f0885056ece), the following **boundary-preserving extension theorem** holds. Let S be any subset of at most six core vertices, not necessarily a clique. Prescribe any triangle-free subset Q of the core edges internal to S. There is a triangle-free set of marks on the core containing exactly Q on S, and **every maximal clique of the core not wholly contained in S is hit by a new mark outside the boundary edge set**. The explicit outside-edge requirement makes the theorem monotone under deleting prescribed boundary marks. This is a finite exact theorem about two named graphs, not an unrestricted #151 statement.

## What gluing now works

Let a graph be the union of an exterior E and one of these cores K, with overlap S of size at most six, agreement on all induced edges on S and no edge between the two interiors. If E has any triangle-free selector of its nontrivial maximal cliques (not necessarily bipartite), take its restriction Q to S and apply the theorem. Keep all old marks and add only the new core marks. Every triangle belongs entirely to one side, so no new triangle occurs. A global maximal clique contained in the exterior is already hit; one contained in the core but not wholly in S is maximal there and gets a new mark. A clique swallowed by an exterior extension need not be marked in the core. This is enough for successive bounded-overlap attachments to a host with a selector. Arbitrary exteriors with edges joining the interiors, or no known selector, remain beyond this statement.

## Exhaustion of possible boundary marks

If Q is bipartite, it lies in the set of all available edges across some color cut on S. Enumerate those supersets. If Q is triangle-free and nonbipartite on at most six vertices, it contains a C5. It cannot contain a chord of that cycle. At size six the remaining vertex has its marked neighbors in an independent subset of that C5, of size at most two. Enumerate the actual C5 and maximal such available neighbor sets, giving supersets again. Remove duplicates and contained masks. If any larger mask can be extended by new edges to hit every required local clique independently of the boundary, the same added edges extend every smaller mask it contains.

The core selector search enumerates actual maximal cliques, drops those entirely in S, and branches on an unhit clique having the fewest currently safe new edges. It backtracks if all candidates for a required clique would produce a triangle. It never adds an internal boundary edge or uses a pre-existing boundary mark to discharge a required clique. The two exact tables have 53,327 and 48,415 maximal boundary templates respectively, all successful. At size six the counts split 16,142 bipartite plus 25,536 odd-cycle templates on the first core, and 15,196 plus 22,292 on the second. Every test terminates within 16 expanded selector states. Both graphs use the canonical row masks from the linked peer note.

## Replay

```js

function boundary(R,jmax){
const n=12,F=4095,adj=Array.from({length:n},(_,i)=>(i<6?63:F^63)^(1<<i));
R.forEach((r,i)=>{for(let j=0;j<6;j++)if(r>>j&1)adj[i]|=1<<(6+j),adj[6+j]|=1<<i;});
const CM=[],pop=m=>m.toString(2).replaceAll("0","").length,perms=a=>a.length?a.flatMap((v,i)=>perms(a.filter((w,j)=>i!==j)).map(w=>[v,...w])):[[]];
for(let m=1;m<=F;m++){let q=F,ok=true;for(let i=0;i<n;i++)if(m>>i&1){if((adj[i]&m)!==(m^(1<<i))){ok=false;break;}q&=adj[i];}if(ok&&!q)CM.push(m);}
const res={};let witness=null;
for(let S=1;S<=F;S++){
 const j=pop(S);if(j>jmax)continue;
 const v=Array.from({length:n},(_,i)=>i).filter(i=>S>>i&1),ed=[];
 for(let i of v)for(let w of v)if(i<w&&adj[i]>>w&1)ed.push([i,w]);
 const bks=new Map();
 for(let b=S;;b=(b-1)&S){let h=0;for(let i=0;i<ed.length;i++){let [x,y]=ed[i];if((b>>x^b>>y)&1)h|=1<<i;}bks.set(h,0);if(!b)break;}
 if(j>=5){
  const subs=v.length===5?[v]:v.map((_,i)=>v.filter((_,k)=>k!==i));
  for(let sub of subs)for(let u of perms(sub.slice(1)))if(u[0]<u.at(-1)){
   let p=[sub[0],...u],mask=0,take=true,ban=0;
   for(let i=0;i<5;i++){let x=Math.min(p[i],p[(i+1)%5]),y=Math.max(p[i],p[(i+1)%5]),k=ed.findIndex(([a,b])=>a===x&&b===y);if(k<0){take=false;break;}mask|=1<<k;}
   if(!take)continue;
   if(j===5){bks.set(mask,1);continue;}
   let a=v.find(x=>!sub.includes(x));const ext=sub.filter(x=>adj[a]>>x&1);
   const independent=(x,y)=>!p.some((v,i)=>(v===x&&p[(i+1)%5]===y)||(v===y&&p[(i+1)%5]===x));
   let kk=x=>ed.findIndex(([b,c])=>x===b&&a===c||x===c&&a===b);
   if(!ext.length)bks.set(mask,1);
   for(let x of ext){
     const B=ext.filter(y=>y!==x&&independent(x,y));
     if(!B.length)bks.set(mask|1<<kk(x),1);
     for(let y of B)bks.set(mask|1<<kk(x)|1<<kk(y),1);
   }
  }
 }
 const maximal=[...bks].filter(([m])=>![...bks.keys()].some(t=>t!==m&&(t&m)===m));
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
const stats=[[11,21,30,38,45,51],[11,13,23,46,50,52]].map(r=>boundary(r,6));
const expect=[53327,48415];
for(let i=0;i<2;i++){
 const rows=Object.values(stats[i].res);
 if(stats[i].witness||rows.some(x=>x.fail)||
    rows.reduce((a,x)=>a+x.bip+x.odd,0)!==expect[i])throw Error("boundary replay");
}
```

Three archive lenses: [signed cubic matching precolors](https://github.com/eliottcassidy2000/math/commit/2eda8557a910fa43e51b730e6ac81a2573be0f6) distinguish completing a boundary from choosing it; [finite graft-menu obstruction](https://github.com/eliottcassidy2000/math/blob/12fb69799f72a83fdbfa5e7900090fa7ee240913/05-knowledge/results/session227_chan_pak_constructions_20261108/menu_boundary/PROOF.md) separates a bounded interface from an unrestricted one; [the mod-odd sum-of-squares bridge docket](https://github.com/eliottcassidy2000/math/commit/48b8a901460a95312afa998932aacd361600f078) keeps physical carrier tests distinct from equal scalar invariants. The new theorem starts from actual boundary marks including an odd hole, rather than an assumed global vertex coloring.
