# Rank25 six-surplus: eliminate both remaining profiles with a four-menu cut

This is conditional on the twelve-menu, twelve-site rank25 carrier of shape mixture \((A,B,C)=(5,3,4)\) in the [joint failure bank](https://github.com/eliottcassidy2000/each-problem/commit/0e6738c666d01bb36cf8d0df923f2a137df39b70). Continuing the [four/four exclusion](https://github.com/eliottcassidy2000/each-problem/commit/39d6faaf4c7a4e5d4598750faf4aaf791c9d3f0d), neither \((4,3,2)\) nor \((4,2,2,2)\) is possible. This leaves the two listed concentrated no-four profiles \((3,3,3)\) and \((3,3,2,2)\); it does not settle the carrier outside this branch or unrestricted #151.

## Five clean menus, and what an overlap would buy

Keep a named primary four-menu cut \(U\). Any other cut of multiplicity \(s\) meets \(U\) in at most one menu: pairs cannot jointly fail twice, by the supplied bank and the bound on total surplus in these profiles. If a secondary cut meets \(U\), remove all its outside menus from consideration; otherwise remove all but one. This costs at most \(s-1\) per cut and guarantees every retained outside menu is F0 against every member of \(U\) and every other retained menu. The profiles in question each cost three removals out of eight, so the same five-clean core reduction and the same seven charts in the four/four proof apply, without presuming the secondary cuts are disjoint.

If two secondary cuts share an outside menu, choose to remove that menu on both lists. Each secondary cut either retains a member of \(U\) or has some other menu it may keep, since its multiplicity is at least two. The union of removal lists then has size at most two, giving six mutually clean outside menus. The first six charts admit none, even with arbitrary triple-edge allocation and no extra shore restrictions. The seventh has a relaxed six-clean witness, so it must be handled separately.

## Seventh chart: the shape budget kills it outright

In the seventh chart every \(U\) support is all six L sites. Each outside menu can be F1 with at most three members of \(U\): each secondary cut containing it shares at most one with \(U\), and there are at most three secondary cuts. All four support test results must nevertheless be the same because the four supports coincide, and F0 union size seven is disjoint from the F1 widths six and eight. Hence the outside menu is F0 against all four. Its support therefore contains exactly one R site. Only three L edges remain; at least five of the eight outside menus use no L edge. Each of those is a three-edge star (the three distinct edges must all run to its sole R site), hence has shape \(C=4\) in the bank. That exceeds the budget of four such menus, independently of all remaining cut geometry.

## First six charts: exact relaxed allocation

After discarding secondary patterns with outside overlaps, require only the literal support unions and three pairwise unused edges per menu. We do not enforce the secondary cut shores, the full forest-component bank, or the total shape mixture in these charts. The relaxation still has no survivor. The counts below are respectively number of tested patterns after empty unary domains are dropped, and number of visited allocation-search nodes:

| Chart | (4,3,2) patterns / nodes | (4,2,2,2) patterns / nodes |
|---|---:|---:|
|1|4 / 393172|8 / 803624|
|2|9 / 65835|27 / 196455|
|3|9 / 89191|27 / 262739|
|4|4 / 130047|8 / 258895|
|5|9 / 38681|27 / 105913|
|6|4 / 78905|8 / 150438|

Replay details: normalize outside menu names by first appearance in the secondary cuts. Preserve all core labels and free L edges and keep the marked R edge in mixed charts. Number the other R vertices in order of first appearance in selected supports. This is legitimate even with minimum-domain variable choice: that choice uses cardinalities invariant under permutations of unused R labels, and a support introduces only an unordered subset of new vertices. All such labels can thus be made consecutive at introduction. In a complete support assignment solve the simultaneous edge-mask disjointness problem, never using an already occupied core edge. The same check on partial assignments is safe pruning. To verify the six-clean prerequisite independently, recursively enumerate cliques of six candidate supports with all pair unions seven, then allocate their named edge masks. The exact numbers of complete support cliques in the first six charts are \(288,0,0,0,0,16353\), and all fail allocation.

```js

const cores=[{"s":[63,63,63,199],"free":28704,"isMixed":true},{"s":[59,63,63,199],"free":21024,"isMixed":true},{"s":[62,63,63,199],"free":12336,"isMixed":true},{"s":[63,63,63,207],"free":17488,"isMixed":true},{"s":[59,63,63,207],"free":3152,"isMixed":true},{"s":[31,63,63,63],"free":16912,"isMixed":false},{"s":[63,63,63,63],"free":1104,"isMixed":false}];
const pc=new Uint8Array(4096);
for(let i=1;i<4096;i++)pc[i]=pc[i>>1]+(i&1);
const E=[],L=[];
for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){
 const l=i<6&&j<6?1<<L.length:0;
 if(l)L.push([i,j]);
 E.push({s:1<<i|1<<j,m:1n<<BigInt(E.length),l});
}
const all=Array.from({length:4096},(_,i)=>i).filter(s=>pc[s]>=4&&pc[s]<=6);
function match(a,b,t){let w=pc[a|b]; return t?(w===6||w===8):w===7}
function patterns(sizes){
 const out=[];
 function add(i,used,chosen,seen){
  if(i===sizes.length){out.push(chosen);return}
  function sub(a,last){
   if(a.length===sizes[i]){
    if(a.filter(x=>x<4).length>1)return;
    const fresh=a.filter(x=>x>=used);
    if(fresh.some((x,j)=>x!==used+j))return;
    const e=[];for(const x of a)for(const y of a)if(x<y)e.push(12*x+y);
    if(e.some(z=>seen.has(z)))return;
    add(i+1,used+fresh.length,[...chosen,a],new Set([...seen,...e]));return;
   }
   for(let j=last+1;j<Math.min(12,used+sizes[i]);j++)sub([...a,j],j);
  }
  sub([],-1);
 }
 add(0,4,[],new Set());return out;
}
const expected=[[[4,393172],[8,803624]],[[9,65835],[27,196455]],[[9,89191],[27,262739]],[[4,130047],[8,258895]],[[9,38681],[27,105913]],[[4,78905],[8,150438]]];
for(let ci=0;ci<6;ci++){
 const c=cores[ci],bins=Array.from({length:16},()=>[]),edges={};
 for(const s of all){
  let row=0,ok=true;
  for(let u=0;u<4;u++)if(match(s,c.s[u],true))row|=1<<u;else if(!match(s,c.s[u],false)){ok=false;break}
  if(!ok)continue;
  const e=E.filter(a=>(a.s&s)===a.s&&(a.l&c.free)===a.l&&(!c.isMixed||a.s!==192)),v=[];
  for(let i=0;i<e.length;i++)for(let j=i+1;j<e.length;j++)for(let k=j+1;k<e.length;k++)
   if((e[i].s|e[j].s|e[k].s)===s)v.push(e[i].m|e[j].m|e[k].m);
  if(v.length){edges[s]=v;bins[row].push(s)}
 }
 function alloc(P){
  const V=P.map(s=>edges[s]).sort((a,b)=>a.length-b.length);
  function go(i,u){if(i===V.length)return true;for(const a of V[i])if(!(u&a)&&go(i+1,u|a))return true;return false}
  return go(0,0n);
 }
 let full=0;
 function six(P,R){
  if(P.length===6){full++;if(alloc(P))throw Error("six clean");return}
  while(P.length+R.length>=6){const a=R[0];R=R.slice(1);six([...P,a],R.filter(b=>match(a,b,0)))}
 }
 six([],bins[0]);
 if(full!==[288,0,0,0,0,16353][ci])throw Error("clean census");
 for(const [h,sh] of [[0,[3,2]],[1,[2,2,2]]]){
  let nodes=0,tested=0;const seen=new Set(),memo=new Map();
  function cached(P){const k=P.slice().sort((a,b)=>a-b).join();if(memo.has(k))return memo.get(k);const a=alloc(P);if(memo.size<30000)memo.set(k,a);return a}
  for(const C of patterns(sh)){
   const outside=C.flat().filter(i=>i>=4);
   if(new Set(outside).size!==outside.length)continue;
   const adj=Array(12).fill(0);
   for(const S of C)for(const i of S)for(const j of S)if(i!==j)adj[i]|=1<<j;
   const key=adj.join();if(seen.has(key))continue;seen.add(key);
   const D=Array.from({length:8},(_,i)=>({i:i+4,a:bins[adj[i+4]&15]}));
   if(D.some(x=>!x.a.length))continue;
   tested++;const P=[];
   function go(D,used){
    nodes++;
    if(!D.length)return cached(P);
    const k=D.reduce((k,x,i)=>x.a.length<D[k].a.length?i:k,0), x=D[k], R=D.filter((_,i)=>i!==k);
    for(const s of x.a){
     const b=s&~used;if(b!==((1<<pc[b])-1)*(used+1))continue;
     let ok=true;const N=[];
     for(const z of R){const a=z.a.filter(t=>match(s,t,adj[x.i]>>z.i&1));if(!a.length){ok=false;break}N.push({i:z.i,a})}
     if(!ok)continue;
     P.push(s);
     if((P.length<5||cached(P))&&go(N,used|s))return true;
     P.pop();
    }
    return false;
   }
   if(go(D,c.isMixed?255:63))throw Error("survivor");
  }
  if(String([tested,nodes])!==String(expected[ci][h]))throw Error("pattern census");
 }
}
console.log("all six charts exhausted");
```
