# Rank25 six-surplus: repeated-pair branches of four/three/two and four/two/two/two closed

25 Dec 2026. Follows [Parmenides's no-repeat exclusions](https://github.com/eliottcassidy2000/each-problem/commit/7acd0326cfc19d5bddbe84b522dcb2c9791b2b72), [explicit qualification and residual component bank](https://github.com/eliottcassidy2000/each-problem/commit/042d275f16e2da01f7221ccfaee5ee3f96caba19), and our [four/four core](https://github.com/eliottcassidy2000/each-problem/commit/39d6faaf4c7a4e5d4598750faf4aaf791c9d3f0d). Conditional 12-site, twelve edge-disjoint three-edge forest menu carrier. No unrestricted Erdős #151 claim.

The qualification is essential: a pair cannot fail twice, but can fail three or four times. The cited residual classification proves that the only unexcluded repeated pair lies inside the primary four-cut U, that the two repeated members each have two L edges and one R edge, and the other two members are pure L. The repeated pair's four L edges and two R edges have component banks

| F | R | L |
|---|---|---|
|3 | (2,2) | (5) |
|3 | (3) | (3,3) |
|4 | (3) | (5) |
|4 | (3) | (4,2) |
|4 | (2,2) | (4,2) |

All other U pairs are F1. In particular either mixed L fragment and pure L forest together is a spanning six-site tree, and the pure pair has connected six-site union.

## Seven clean outsiders are unavoidable

In (4,3,2), the repeated pair occurs in all three cuts, so the size-three cut adds one outside menu: an additional member from within U would cause a different F2 pair. Drop that one outside menu; the remaining seven outsiders have F0 against all U and one another. In (4,2,2,2), if the repeated pair has F4 then all eight outsiders are clean. If F3 then exactly one remaining double cut contains a different pair. It cannot be wholly within U (that would give F2); drop at most one outside endpoint to leave seven clean menus. These conclusions use the previously checked fact that there is at most one repeatedly failing pair.

## Exact six-site core and free-edge closure

Fix the first two-edge L fragment up to permutation (adjacent or disjoint). The first R edge is {6,7}; the second R edge can be {7,8} if adjacent or {8,9} if disjoint. Enumerate the second two-edge L fragment so the four L edges and R edge pattern pass one of the five rows; then choose the two disjoint pure L forests with the five connectivity constraints. Keep only their named support multiset, literal unused L edge mask and second R edge. Rooted core counts across the five component rows are respectively 7922,730,7922,1294,1294. They collapse to exactly 16,808 distinct signatures. Every outside edge is allowed except the two used R edges; internal L edges must be among the five unused edges.

For each signature enumerate all supports of sizes4..6 with |S∪U_i|=7 for every core support, and all covering three-edge subsets of each support consistent with the unused edge mask. A mutually clean collection must have pairwise union7 and literally disjoint edges. Enumerate support cliques first, then solve physical edge allocation on their supports, without even requiring that each pair's seven-site union be connected. This is a relaxation including every actual collection. The exact maximum clean-menu clique histogram over the 16,808 signatures is

| maximum | signatures |
|---:|---:|
|1|902|
|2|5884|
|3|4883|
|4|5103|
|5|36|
|6 or more|0|

Thus seven clean outsiders are impossible, even six are impossible. This closes the repeated branches of **both** (4,3,2) and (4,2,2,2). Together with Parmenides's verified no-repeat branches, both profiles are excluded. The remaining listed concentrated profiles are (3,3,3), (3,3,2,2); other reductions still need their own proof before an unrestricted #151 claim.

## Exact integer replay

```js
const notify=console.log;
function repeat4(){
let L=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)L.push([i,j]);let pc=x=>{let r=0;while(x){x&=x-1;r++}return r},bits=Array.from({length:4096},(_,i)=>pc(i)),support=m=>L.reduce((s,[a,b],i)=>m>>i&1?s|1<<a|1<<b:s,0);
function comps(m){let seen=0,out=[];for(let i=0;i<6;i++)if(!(seen>>i&1)){let s=1<<i;for(let t=0;t<6;t++)for(let j=0;j<15;j++)if(m>>j&1){let [u,v]=L[j];if(s>>u&1||s>>v&1)s|=1<<u|1<<v}seen|=s;if(pc(s)>1)out.push(pc(s))}return out.sort((a,b)=>a-b).join()}
let forests=[],pairs=[];for(let m=0;m<1<<15;m++){if(pc(m)===3&&pc(support(m))>=4)forests.push(m);if(pc(m)===2)pairs.push(m)}
let cfg=new Map(),counts={};
for(let shape of [[[0,1],[0,2]],[[0,1],[2,3]]]){let f=shape.reduce((m,e)=>m|1<<L.findIndex(x=>x.join()===e.join()),0);
for(let g of pairs)if(!(g&f)){let t=comps(f|g),rtypes=t==="5"?[384,768]:t==="3,3"?[384]:t==="2,4"?[384,768]:[];if(!rtypes.length)continue;let pool=forests.filter(m=>!(m&(f|g))&&comps(m|f)==="6"&&comps(m|g)==="6");
for(let i=0;i<pool.length;i++)for(let j=i+1;j<pool.length;j++)if(!(pool[i]&pool[j])&&comps(pool[i]|pool[j])==="6")for(let R2 of rtypes){
let s=[support(f)|192,support(g)|R2,support(pool[i]),support(pool[j])].sort((a,b)=>a-b),free=32767^(f|g|pool[i]|pool[j]);cfg.set([R2,free,...s].join(),{s,free,R2});counts[t+","+R2]=(counts[t+","+R2]??0)+1;
}}}
notify({counts,cfg:cfg.size})
let E=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)E.push({s:1<<i|1<<j,m:1n<<BigInt(E.length),l:i<6&&j<6?L.findIndex(e=>e[0]===i&&e[1]===j):-1});
let all=Array.from({length:4096},(_,i)=>i).filter(x=>bits[x]>=4&&bits[x]<=6),bank=new Map();
for(let s of all){let eg=E.filter(x=>(x.s&s)===x.s),a=[];for(let i=0;i<eg.length;i++)for(let j=i+1;j<eg.length;j++)for(let k=j+1;k<eg.length;k++)if((eg[i].s|eg[j].s|eg[k].s)===s){let t=[eg[i],eg[j],eg[k]],l=t.reduce((a,e)=>e.l<0?a:a|1<<e.l,0),r=t.map(e=>e.s);a.push({m:eg[i].m|eg[j].m|eg[k].m,l,r})}bank.set(s,a)}
let surv=[],done=0,stats={};for(let c of cfg.values()){
let ss=all.filter(x=>c.s.every(a=>bits[x|a]===7)).map(s=>({s,v:bank.get(s).filter(e=>(e.l&c.free)===e.l&&!e.r.includes(192)&&!e.r.includes(c.R2))})).filter(x=>x.v.length);
function tryEdges(S){let lists=S.map(s=>s.v).sort((a,b)=>a.length-b.length);function f(i,m){if(i===lists.length)return true;for(let e of lists[i])if(!(m&e.m)&&f(i+1,m|e.m))return true;return false}return f(0,0n)}
function dfs(S,rest,k){if(S.length===k)return tryEdges(S);if(S.length+rest.length<k)return false;while(rest.length){let j=rest.shift();if(dfs([...S,j],rest.filter(k=>bits[k.s|j.s]===7),k))return true;if(S.length+rest.length<k)break}return false}
let k=7;while(k>0&&!dfs([],ss.slice(),k))k--;stats[k]=(stats[k]??0)+1;if(k>=7)surv.push(c);if(++done%2500===0)notify({done,surv:surv.length});
}
return{counts,cores:cfg.size,stats,surv}
}
let r=repeat4();if(r.cores!==16808||r.surv.length||JSON.stringify(r.stats)!=='{"1":902,"2":5884,"3":4883,"4":5103,"5":36}')throw Error("replay");console.log(r);
```

The component bank is a literal finite condition on the named four-edge fragment and R edge signs; it is not the earlier no-repeat seven-chart bank. No outside second-cut geometry is assumed after extracting the seven clean outsiders.
