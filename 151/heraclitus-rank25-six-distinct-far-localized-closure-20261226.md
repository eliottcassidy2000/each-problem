# Rank25 C=3,A=6: if the six named cuts localize, every far pair is impossible

Complements the [291 close-intersection charts](https://github.com/eliottcassidy2000/each-problem/commit/cf6427261896758d471b517ab6697af026342d5) and the earlier [five-support localization theorem](https://github.com/eliottcassidy2000/each-problem/commit/3c02307c8772ef36139bfce6e51a6fced50f4190). The 12-site three-tree carrier has six matchings, all six distinct unordered support cuts. Assume all ordinary (unmarked) cuts fail exactly one menu, i.e. the surplus is localized on these six named cuts. Not all six-support banks are known to satisfy this premise.

If a literal support pair meets in ≤3 sites, it has a joint failure set with at least three other named cuts (excluding its own two). This is verified directly by the following finite alternating path/cycle chart: fix one perfect matching on the first six sites, enumerate the second disjoint perfect matching on all possible six-supports, excluding same unordered support. Require F≤6 shared failures and at most four distinct shared failures outside the two supports. For t≤3 the surviving triples (intersection t, F, other-count) are exactly (3,3,3), (3,4,4), (2,4,3), (1,4,4). There are seven color-preserving path/cycle component types. A type is determined by its multiset of component lengths, two colored edge counts and cycle flag, since every component is an isolated vertex, alternating path (counts specify its endpoint colors up to reversal), or alternating even cycle.

If four other shared cuts are present they give the four remaining matching-support cuts outright. If three are present, they give three of four, leaving a single unknown named support. At each step enumerate both literal orientations and all perfect matchings on a forced support; retain edge disjointness. Every pair overlap on an as-yet unknown cut identifies it, and at most one such cut is allowed through the partial bank. At the last step either the unknown is named (test that support and its complement) or test all possible last matching supports. Any ordinary-cut repeat is forbidden by localization. No residual tree or double bank needs to be tested unless a full six-matching bank survives.

The complete exact chart has partial-bank counts (6,0,0,0,0,0,0), and **zero full six-matching banks**. In combination with the prior close-intersection result, this proves that any remaining (6,3,3) carrier with six distinct cuts must violate perfect localization and must contain a literal intersection ≤3. A proof of localization, or a bound allowing some unmarked surplus, would therefore remove the entire six-matching branch.

## Standalone replay

```js
const notify=()=>{};
function setup(){
 const pc=x=>{let n=0;while(x){x&=x-1;n++}return n}; const cuts=Array.from({length:2048},(_,i)=>(i<<1)|1).filter(x=>pc(x)===6),cutIx=new Map(cuts.map((x,i)=>[x,i]));const cb=x=>1n<<BigInt(cutIx.get(x&1?x:4095^x));let E=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){let z=0n;for(let k=0;k<cuts.length;k++)if(((cuts[k]>>i)^(cuts[k]>>j))%2===0)z|=1n<<BigInt(k);E.push({s:1<<i|1<<j,m:1n<<BigInt(E.length),z})}let bank=[[],[],[]],M=new Map();for(let i=0;i<66;i++)for(let j=i+1;j<66;j++)for(let k=j+1;k<66;k++){let s=E[i].s|E[j].s|E[k].s,n=pc(s);if(n<4)continue;let x={s,m:E[i].m|E[j].m|E[k].m,z:E[i].z&E[j].z&E[k].z};bank[n-4].push(x);if(n===6){if(!M.has(s))M.set(s,[]);M.get(s).push(x)}}return {cuts,cutIx,cb,bank,M}}
function types3(){let pc=x=>{let n=0;while(x){x&=x-1;n++}return n},six=Array.from({length:4096},(_,i)=>i).filter(x=>pc(x)===6);let A=63,map=new Map();for(let B of six)if([4,5].includes(pc(A&B))){for(let C of six)if([4,5].includes(pc(A&C))&&[4,5].includes(pc(B&C))){let count=Array(8).fill(0);for(let i=0;i<12;i++)count[(A>>i&1)|2*(B>>i&1)|4*(C>>i&1)]++;let key=count.join(",");if(!map.has(key))map.set(key,{A,B,C,count})}}return [...map.values()]}
function gettypes4(types){let pc=x=>{let n=0;while(x){x&=x-1;n++}return n},six=Array.from({length:4096},(_,i)=>i).filter(x=>pc(x)===6),map=new Map();for(let t of types)for(let D of six)if([t.A,t.B,t.C].every(x=>[4,5].includes(pc(x&D)))){let s=[t.A,t.B,t.C,D],count=Array(16).fill(0);for(let i=0;i<12;i++)count[s.reduce((a,x,j)=>a|((x>>i&1)<<j),0)]++;let key=count.join(",");if(!map.has(key))map.set(key,{s,count})}return [...map.values()]}
function canonTypes(types,k){let p=[];function rec(a,r){if(!r.length){p.push(a);return}for(let i=0;i<r.length;i++)rec([...a,r[i]],r.filter((_,j)=>i!==j))}rec([],Array.from({length:k},(_,i)=>i));let map=new Map();for(let t of types){let keys=p.map(q=>{let a=Array(1<<k).fill(0);for(let i=0;i<a.length;i++){let j=q.reduce((r,v,k)=>r|((i>>v&1)<<k),0);a[j]=t.count[i]}return a.join(",")});keys.sort();if(!map.has(keys[0]))map.set(keys[0],t)}return [...map.values()]}
function gettypes5(types){let pc=x=>{let n=0;while(x){x&=x-1;n++}return n},six=Array.from({length:4096},(_,i)=>i).filter(x=>pc(x)===6),map=new Map();for(let t of types)for(let D of six)if(t.s.every(x=>[4,5].includes(pc(x&D)))){let s=[...t.s,D],count=Array(32).fill(0);for(let i=0;i<12;i++)count[s.reduce((a,x,j)=>a|((x>>i&1)<<j),0)]++;let key=count.join(",");if(!map.has(key))map.set(key,{s,count})}return [...map.values()]}

let {cuts,cb,bank,M}=setup(),A=M.get(63)[0],pc=x=>{let n=0;while(x){x&=x-1n;n++}return n},E=[];
for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)E.push([i,j]);
function key(A,B){let adj=Array.from({length:12},()=>[]);for(let k=0;k<66;k++){let a=1n<<BigInt(k);if(A.m&a||B.m&a){let c=A.m&a?0:1,[i,j]=E[k];adj[i].push([j,c]);adj[j].push([i,c])}}let vis=Array(12).fill(false),s=[];for(let i=0;i<12;i++)if(!vis[i]){let Q=[i],c=[0,0],d=[];vis[i]=true;for(let j=0;j<Q.length;j++){let v=Q[j];d.push(adj[v].length);for(let [w,t] of adj[v]){c[t]++;if(!vis[w]){vis[w]=true;Q.push(w)}}}s.push([Q.length,c[0]/2,c[1]/2,d.every(x=>x===2)?1:0].join(","))}return s.sort().join(";")}
let map=new Map,tab={};for(let B of bank[2])if(!(A.m&B.m)&&B.s!==A.s&&B.s!==(4095^A.s)){
 let z=A.z&B.z,F=pc(z),S=cb(A.s)|cb(B.s),other=z&~S,t=pc(BigInt(A.s&B.s)),o=pc(other);let kk=t+"/"+F+"/"+o;tab[kk]=(tab[kk]||0)+1;
 if(t<=3&&F<=6&&o>=3&&o<=4){let k=key(A,B);if(!map.has(k)){let C=cuts.filter((_,i)=>other>>BigInt(i)&1n);map.set(k,{A:{s:A.s,m:A.m.toString(),z:A.z.toString()},B:{s:B.s,m:B.m.toString(),z:B.z.toString()},C,key:k,F,t,o})}}}
let out=[...map.values()];if(out.length!==7)throw Error("types"); const pairTypesFound=out; console.log(tab);
{
let T=pairTypesFound, {cuts,cb,bank,M}=setup(),all=(1n<<462n)-1n,bits=cuts.map((_,i)=>1n<<BigInt(i));
let out=[];
for(let t of T){let supports=[t.A.s,t.B.s,...t.C],known=supports.reduce((s,x)=>s|cb(x),0n),fixed=[{s:t.A.s,m:BigInt(t.A.m),z:BigInt(t.A.z)},{s:t.B.s,m:BigInt(t.B.m),z:BigInt(t.B.z)}],stat={type:t.key,named:t.C.length,partial:0,full:0,empty:0,maybe:0,maxcand:0,examples:[]};
function terminal(chosen,used,covered,named){stat.full++;let marks=[...new Set(chosen.map(x=>cb(x.s)))],counts=marks.map(x=>5-chosen.filter(y=>!!(y.z&x)).length);if(counts.some(x=>x<0)){stat.empty++;return}
let union=0n,nc=0,ordinary=all^named;for(let q=0;q<2;q++)for(let x of bank[q])if(!(x.m&used)&&!(x.z&covered&ordinary)&&marks.every((z,i)=>!(x.z&z)||counts[i]>0)){union|=x.z;nc++}
stat.maxcand=Math.max(stat.maxcand,nc);if(((union|covered)&ordinary)!==ordinary){stat.empty++;return}stat.maybe++;if(stat.examples.length<10)stat.examples.push({supports:chosen.map(x=>x.s),edges:chosen.map(x=>x.m.toString()),nc});}
function rec(i,chosen,used,covered,unknown){
 if(i===supports.length){stat.partial++;
  if(supports.length===6){if(unknown)throw Error("unknown");terminal(chosen,used,covered,known);return}
  let opts;if(unknown){let ix=bits.indexOf(unknown);if(ix<0)throw Error("unknown mask");let x=cuts[ix];opts=[...M.get(x),...M.get(4095^x)]}else opts=bank[2];
  for(let x of opts){let b=cb(x.s);if((b&known)||(x.m&used)||((x.z&covered)&~(known|b)))continue;terminal([...chosen,x],used|x.m,covered|x.z,known|b)}return
 }
 let c=supports[i];for(let s of [c,4095^c])for(let x of M.get(s)){if(x.m&used)continue;let u=unknown|((x.z&covered)&~known);
 if(supports.length===6?u!==0n:((u&(u-1n))!==0n))continue;
 rec(i+1,[...chosen,x],used|x.m,covered|x.z,u)}
}
rec(2,fixed,fixed[0].m|fixed[1].m,fixed[0].z|fixed[1].z,0n);out.push(stat);console.log(stat)}
if(out.some(x=>x.full))throw Error("full")
}
```

This is a physical support-and-overlap exclusion under an exact premise, not another unmarked Gram argument and not unrestricted Erdős #151.
