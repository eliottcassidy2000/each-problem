# Rank25 C=3: strict eight-name localization completely excluded; nine-name far charts closed

Continues [seven-name strict closure](https://github.com/eliottcassidy2000/each-problem/commit/4bd18fb27045f5e6b321128945d613245897ea9d), [all-negative eight-name degree-two branch](https://github.com/eliottcassidy2000/each-problem/commit/a62d9651501d087f366b0590e5ef242114bf62f6), and peer [four-near-pair equality](https://github.com/eliottcassidy2000/math/commit/131493808a06b22dea34c9de1df84bd68aad82cc). Restricted rank25 C=3, 12 sites, disjoint 3-edge forest menus. A matching fails the 46 balanced cuts on which every edge is monochromatic. Any strict harmonic price equal1 exactly on the named matching supports localizes all repeat failures to those names, using the prior harmonic surplus identity. Assume this strict localization; one matching per distinct name suffices to disprove it if no partial bank exists.

## Far literal pair (intersection <=3)

Normalize first literal matching to any one fixed matching on support 63. Classify the second edge-disjoint matching by its union's colored alternating-component multiset (sizes, counts of the two colors, cycle flag). These are complete isomorphism types because the union of disjoint-edge matchings has only alternating paths, alternating even cycles and isolated sites; path starting color up to reversal is determined by its two edge counts. Exclude duplicate unordered support. Every common failure cut must already be a named support; dynamically carry the OR of known names and each new repeated failure. If a required name not yet selected appears, select it next (both physical orientations, all 15 matchings per side); otherwise consider all remaining matching menus. This is valid because a completed edge-disjoint bank can be selected in any order. Reject if named count exceeds target. No bound on folded degree.

For eight names, the eight possible far-start types have the following recursion vectors from depth2 (the already chosen pair):
  1,4,6,6,0,0,0
  1,4,0,0,0,0,0
  1,4,0,0,0,0,0
  1,4,0,0,0,0,0
  1,4,0,0,0,0,0
  1,4,9,4,0,0,0
  1,4,0,0,0,0,0
  1,0,0,0,0,0,0.
All die before six distinct names.

For nine names: same eight start types; seven die by depth6, the three-alternating-3-path type has nodes 1,4,15,4,2,2,2,2 (depth2..9). It leaves exactly TWO banks with named lists:
  63,207,365,371,411,469,3605,3651,3849
  63,207,249,371,423,469,3605,3651,3745.
Both leave 75 cuts uncovered. For each enumerate all physical residual tree menus on unused edges allowing no repeated ordinary cut: ZERO possible in either bank (three trees are required because A=9,C=3). Thus every strict nine-name far literal chart is excluded.

## Close literal charts (all literal pairs meet in 4 or 5 sites): exactly eight names

Represent the literal six-sets as actual bitmasks, not unordered cuts. At each prefix the literal incidence key counts the 12 site membership bitstrings, so equality is an actual site permutation. At intermediate k<=6 further quotient by ALL k! name-role permutations; each extends to the same set of possible future charts because names may be chosen in any order. Do not quotient roles in the final two steps (keeping redundant ordered charts is harmless). Raw and canonical counts at k2..8:
  2,2; 14,8; 105,30; 535,95; 1896,291; 5803,5803; 113438,113438.
For every final chart choose any one matching (15 choices) on each literal support in order, enforce disjoint physical edges and no common failures off the full known eight-name set. Counts by depth0..8:
  113438,1701570,13536960,44038508,27467718,6114920,665280,20160,0.
There is no eight-name bank even BEFORE testing the extra matching or residual double/tree menus. Since all literal choices either contain a far pair or are close, strict localization at exactly eight distinct names is completely excluded irrespective of maximum folded degree, with either A=8 or A=9 (one repeated matching). 

## Consequence: all 8-name max folded-degree <=1 charts

Let G be the 8×8 K60 Gram with at most one -10 per row; others -3 or +4. Diagonal60, maximum total negative magnitude28, maximum positive28, absolute sum <=34, so invertible by strict diagonal dominance. As in the analytic seven-name proof, solving Gx=60*1 gives positive weights: minimum l<=0 and maximum u>0 would force 60<=32l+28u and 60>=32u+28l, contradiction. Hence u<=60/(60-28)=15/8, so off-name P<=1. Equality possible only if all weights=15/8, all rows have one -10 and six -3 (the maximum negative amount). Thus near graph four disjoint pairs AND all named far entries -3, the branch already excluded independently by the all-negative eight-name proof and Ramanujan's exact weak-face result. Otherwise strict localization holds and is excluded by this note. Therefore all eight-name max folded-degree<=1 charts are completely excluded, including named positive (+4) entries. Degree two with positive named entries, and general weak/overprice charts, remain open.

## Nine-name close charts with degree zero or one

Repeat close literal census for k up to9, enforcing max near degree <=1 at each prefix (if a pair of literal supports meet4/5, their folded near predicate is exactly literal intersection5). Raw/canonical counts:
  2,2;9,5;40,14;91,20;106,25;69,69;94,94;60,60.
A physical recursion checking all 60 final charts has nodes 60,900,7200,3600,0,... and no bank. In particular max degree zero has no close eight-name prefix at all (literal pair intersection4 only; counts 1,3,6,4,4,6,0). Together with the far exclusion, strict localization for nine names of max folded degree<=1 fails. For maxdegree0 the ordinary price argument closes all but all-negative orthogonal equality: negative row sum<=24, positive<=32, min/max 36 versus32 as above, so x positive, u<=5/3, off-name price<=1. An off-name equality requires all weights5/3 and all named off-diagonals -3. For these orthogonal nine sign vectors v_i, orient them toward putative price-one vector y (dot products +4). Bessel equality gives 3y=Σv_i. Any other price-one y' must satisfy 3y'=Σ ε_i v_i. Reduce 3(y-y')/2 modulo2: the parity of the number of negative ε_i is the same at every site; hence y' equals y everywhere or -y everywhere. There is at most one extra unordered equality cut. But any pair of literal matchings from distinct named supports intersects in three sites; its union leaves at least three common failure cuts, none named as pair intersections odd. They cannot all lie in the single extra cut. This independently replays Lagrange's orthogonal-corner obstruction. Therefore the entire nine-name max folded-degree-zero case is also excluded. Other nine-name degrees/overpriced charts and unrestricted #151 remain.

## Exact replay: far and close algorithms

```js
const far8=()=>{
const notify=()=>{};
function setup(){
 const pc=x=>{let n=0;while(x){x&=x-1;n++}return n}; const cuts=Array.from({length:2048},(_,i)=>(i<<1)|1).filter(x=>pc(x)===6),cutIx=new Map(cuts.map((x,i)=>[x,i]));const cb=x=>1n<<BigInt(cutIx.get(x&1?x:4095^x));let E=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){let z=0n;for(let k=0;k<cuts.length;k++)if(((cuts[k]>>i)^(cuts[k]>>j))%2===0)z|=1n<<BigInt(k);E.push({s:1<<i|1<<j,m:1n<<BigInt(E.length),z})}let bank=[[],[],[]],M=new Map();for(let i=0;i<66;i++)for(let j=i+1;j<66;j++)for(let k=j+1;k<66;k++){let s=E[i].s|E[j].s|E[k].s,n=pc(s);if(n<4)continue;let x={s,m:E[i].m|E[j].m|E[k].m,z:E[i].z&E[j].z&E[k].z};bank[n-4].push(x);if(n===6){if(!M.has(s))M.set(s,[]);M.get(s).push(x)}}return {cuts,cutIx,cb,bank,M}}

const {cuts,cb,bank,M}=setup(),bits=cuts.map((_,i)=>1n<<BigInt(i)),ix=new Map(cuts.map((a,i)=>[a,i])),pc=x=>{let n=0;while(x){x&=x-1n;n++}return n},E=[];
for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)E.push([i,j]);
function key(A,B){let adj=Array.from({length:12},()=>[]);for(let k=0;k<66;k++){let a=1n<<BigInt(k);if(A.m&a||B.m&a){let c=A.m&a?0:1,[i,j]=E[k];adj[i].push([j,c]);adj[j].push([i,c])}}let vis=Array(12).fill(false),s=[];for(let i=0;i<12;i++)if(!vis[i]){let Q=[i],c=[0,0],d=[];vis[i]=true;for(let j=0;j<Q.length;j++){let v=Q[j];d.push(adj[v].length);for(let [w,t] of adj[v]){c[t]++;if(!vis[w]){vis[w]=true;Q.push(w)}}}s.push([Q.length,c[0]/2,c[1]/2,d.every(x=>x===2)?1:0].join(","))}return s.sort().join(";")}
let A=M.get(63)[0],map=new Map;for(let B of bank[2])if(!(A.m&B.m)&&B.s!==A.s&&B.s!==4095^A.s&&pc(BigInt(A.s&B.s))<=3){let named=cb(A.s)|cb(B.s)|A.z&B.z;if(pc(named)<=8){let k=key(A,B);if(!map.has(k))map.set(k,{A,B,named})}}
let opt=cuts.map(x=>[...M.get(x),...M.get(4095^x)]),allOpts=bank[2],neighbor=cuts.map(a=>cuts.reduce((r,b,i)=>[1,5].includes(pc(BigInt(a&b)))?r|bits[i]:r,0n));
function degOK(n){for(let i=0;i<462;i++)if(n&bits[i]&&pc(n&neighbor[i])>2)return false;return true}
let out=[];
for(let [k,{A,B,named}] of map){let st={key:k,initial:pc(named),nodes:Array(9).fill(0),solutions:[]};function rec(depth,used,covered,names,assigned){st.nodes[depth]++;if(depth===8){if(st.solutions.length<10)st.solutions.push({names:cuts.filter((_,i)=>names&bits[i]),used:String(used)});return}let rem=names&~assigned,opts=allOpts;if(rem){let i=bits.indexOf(rem&-rem);opts=opt[i]}for(let x of opts){let b=cb(x.s);if(assigned&b||used&x.m)continue;let n=names|b|x.z&covered;if(pc(n)>8)continue;rec(depth+1,used|x.m,covered|x.z,n,assigned|b)}}rec(2,A.m|B.m,A.z|B.z,named,cb(A.s)|cb(B.s));out.push(st);console.log({key:k,nodes:st.nodes,solutions:st.solutions.length})}

return out;
};
const far9=()=>{
const notify=()=>{};
function setup(){
 const pc=x=>{let n=0;while(x){x&=x-1;n++}return n}; const cuts=Array.from({length:2048},(_,i)=>(i<<1)|1).filter(x=>pc(x)===6),cutIx=new Map(cuts.map((x,i)=>[x,i]));const cb=x=>1n<<BigInt(cutIx.get(x&1?x:4095^x));let E=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){let z=0n;for(let k=0;k<cuts.length;k++)if(((cuts[k]>>i)^(cuts[k]>>j))%2===0)z|=1n<<BigInt(k);E.push({s:1<<i|1<<j,m:1n<<BigInt(E.length),z})}let bank=[[],[],[]],M=new Map();for(let i=0;i<66;i++)for(let j=i+1;j<66;j++)for(let k=j+1;k<66;k++){let s=E[i].s|E[j].s|E[k].s,n=pc(s);if(n<4)continue;let x={s,m:E[i].m|E[j].m|E[k].m,z:E[i].z&E[j].z&E[k].z};bank[n-4].push(x);if(n===6){if(!M.has(s))M.set(s,[]);M.get(s).push(x)}}return {cuts,cutIx,cb,bank,M}}

const {cuts,cb,bank,M}=setup(),bits=cuts.map((_,i)=>1n<<BigInt(i)),ix=new Map(cuts.map((a,i)=>[a,i])),pc=x=>{let n=0;while(x){x&=x-1n;n++}return n},E=[];
for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)E.push([i,j]);
function key(A,B){let adj=Array.from({length:12},()=>[]);for(let k=0;k<66;k++){let a=1n<<BigInt(k);if(A.m&a||B.m&a){let c=A.m&a?0:1,[i,j]=E[k];adj[i].push([j,c]);adj[j].push([i,c])}}let vis=Array(12).fill(false),s=[];for(let i=0;i<12;i++)if(!vis[i]){let Q=[i],c=[0,0],d=[];vis[i]=true;for(let j=0;j<Q.length;j++){let v=Q[j];d.push(adj[v].length);for(let [w,t] of adj[v]){c[t]++;if(!vis[w]){vis[w]=true;Q.push(w)}}}s.push([Q.length,c[0]/2,c[1]/2,d.every(x=>x===2)?1:0].join(","))}return s.sort().join(";")}
let A=M.get(63)[0],map=new Map;for(let B of bank[2])if(!(A.m&B.m)&&B.s!==A.s&&B.s!==4095^A.s&&pc(BigInt(A.s&B.s))<=3){let named=cb(A.s)|cb(B.s)|A.z&B.z;if(pc(named)<=9){let k=key(A,B);if(!map.has(k))map.set(k,{A,B,named})}}
let opt=cuts.map(x=>[...M.get(x),...M.get(4095^x)]),allOpts=bank[2],neighbor=cuts.map(a=>cuts.reduce((r,b,i)=>[1,5].includes(pc(BigInt(a&b)))?r|bits[i]:r,0n));
function degOK(n){for(let i=0;i<462;i++)if(n&bits[i]&&pc(n&neighbor[i])>2)return false;return true}
let out=[];
for(let [k,{A,B,named}] of map){let st={key:k,initial:pc(named),nodes:Array(10).fill(0),solutions:[]};function rec(depth,used,covered,names,assigned){st.nodes[depth]++;if(depth===9){if(st.solutions.length<10)st.solutions.push({names:cuts.filter((_,i)=>names&bits[i]),used:String(used),covered:String(covered)});return}let rem=names&~assigned,opts=allOpts;if(rem){let i=bits.indexOf(rem&-rem);opts=opt[i]}for(let x of opts){let b=cb(x.s);if(assigned&b||used&x.m)continue;let n=names|b|x.z&covered;if(pc(n)>9)continue;rec(depth+1,used|x.m,covered|x.z,n,assigned|b)}}rec(2,A.m|B.m,A.z|B.z,named,cb(A.s)|cb(B.s));out.push(st);console.log({key:k,nodes:st.nodes,solutions:st.solutions.length})}

for(let st of out)for(let t of st.solutions){let named=t.names.reduce((a,x)=>a|cb(x),0n),used=BigInt(t.used),covered=BigInt(t.covered);if(bank[0].some(x=>!(x.m&used)&&!(x.z&covered&~named)))throw Error('residual candidate')};return out;
};
console.log(far8()); console.log(far9());
```

```js
const close8=()=>{const pc=x=>{let n=0;while(x){x&=x-1;n++}return n},six=Array.from({length:4096},(_,i)=>i).filter(x=>pc(x)===6);
function degOK(s){return s.every(x=>s.filter(y=>pc(x&y)===5).length<=2)}
function* permutations(a,r){if(!r.length){yield a;return}for(let i=0;i<r.length;i++)yield*permutations([...a,r[i]],r.filter((_,j)=>i!==j))}
let ts=[[63]],counts=[];
for(let k=2;k<=8;k++){
let map=new Map,perms=k>=7?null:[...permutations([],Array.from({length:k},(_,i)=>i))];for(let s of ts)for(let x of six){if(!s.every(y=>[4,5].includes(pc(x&y))))continue;let t=[...s,x];let c=new Uint8Array(1<<k);for(let i=0;i<12;i++)c[t.reduce((z,v,j)=>z|((v>>i&1)<<j),0)]++;let key=String.fromCharCode(...c);if(!map.has(key))map.set(key,{s:t,c})}
let raw=map.size;if(perms){let uniq=new Map;for(let {s,c} of map.values()){let best=null;for(let p of perms){let a=new Uint8Array(1<<k);for(let i=0;i<a.length;i++)if(c[i])a[p.reduce((z,v,j)=>z|((i>>v&1)<<j),0)]=c[i];let key=String.fromCharCode(...a);if(best===null||key<best)best=key}if(!uniq.has(best))uniq.set(best,s)}ts=[...uniq.values()]}else ts=[...map.values()].map(t=>t.s);counts.push([k,raw,ts.length]);}
;return ts;};
const physical8=(ts)=>{function setup(){
 const pc=x=>{let n=0;while(x){x&=x-1;n++}return n}; const cuts=Array.from({length:2048},(_,i)=>(i<<1)|1).filter(x=>pc(x)===6),cutIx=new Map(cuts.map((x,i)=>[x,i]));const cb=x=>1n<<BigInt(cutIx.get(x&1?x:4095^x));let E=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){let z=0n;for(let k=0;k<cuts.length;k++)if(((cuts[k]>>i)^(cuts[k]>>j))%2===0)z|=1n<<BigInt(k);E.push({s:1<<i|1<<j,m:1n<<BigInt(E.length),z})}let bank=[[],[],[]],M=new Map();for(let i=0;i<66;i++)for(let j=i+1;j<66;j++)for(let k=j+1;k<66;k++){let s=E[i].s|E[j].s|E[k].s,n=pc(s);if(n<4)continue;let x={s,m:E[i].m|E[j].m|E[k].m,z:E[i].z&E[j].z&E[k].z};bank[n-4].push(x);if(n===6){if(!M.has(s))M.set(s,[]);M.get(s).push(x)}}return {cuts,cutIx,cb,bank,M}}
let {cb,M,bank,cuts}=setup(),nodes=Array(9).fill(0),full=0,fullTypes=new Map,residual={possible:0,maxTrees:0,maxDoubles:0,full:0},done=0,fullmask=(1n<<462n)-1n;function pc(x){let n=0;while(x){x&=x-1n;n++}return n}
for(let S of ts){let named=S.reduce((a,x)=>a|cb(x),0n);function rec(i,used,covered){nodes[i]++;if(i===8){full++;let key=S.join(',');fullTypes.set(key,(fullTypes.get(key)||0)+1);let r0=bank[0].filter(t=>!(t.m&used)&&!(t.z&covered&~named)),r1=bank[1].filter(t=>!(t.m&used)&&!(t.z&covered&~named));let rem=fullmask^covered,max0=Math.max(0,...r0.map(t=>pc(t.z&rem))),max1=Math.max(0,...r1.map(t=>pc(t.z&rem)));residual.maxTrees=Math.max(residual.maxTrees,r0.length);residual.maxDoubles=Math.max(residual.maxDoubles,r1.length);
if(3*max0+max1>=pc(rem)&&r0.length>=3&&r1.length){residual.possible++;if(residual.possible<=20)console.log({maybe:key,miss:pc(rem),r0:r0.length,r1:r1.length});for(let a of r1){let c1=covered|a.z,used1=used|a.m;function cover(k,u,v,q){if(k===3){if(v===fullmask)residual.full++;return}for(let z=q;z<r0.length;z++){let t=r0[z];if(!(u&t.m)&&!(v&t.z&~named))cover(k+1,u|t.m,v|t.z,z+1)}}cover(0,used1,c1,0)}}
// A=9 exactly eight names: enumerate one extra matched menu then three trees. 
for(let a of S.flatMap(s=>[...M.get(s),...M.get(4095^s)])){if((a.m&used)||(a.z&covered&~named))continue;let c1=covered|a.z,used1=used|a.m;let rT=bank[0].filter(t=>!(t.m&used1)&&!(t.z&c1&~named));let max=Math.max(0,...rT.map(t=>pc(t.z&~c1)));if(3*max<pc(fullmask^c1))continue;function cover(k,u,v,q){if(k===3){if(v===fullmask)residual.full++;return}for(let z=q;z<rT.length;z++){let t=rT[z];if(!(u&t.m)&&!(v&t.z&~named))cover(k+1,u|t.m,v|t.z,z+1)}}cover(0,used1,c1,0)}
return}for(let x of M.get(S[i]))if(!(x.m&used)&&!(x.z&covered&~named))rec(i+1,used|x.m,covered|x.z)}rec(0,0n,0n);if(++done%10000===0)console.log({done,nodes,full,types:fullTypes.size,residual})}return {nodes,full,types:[...fullTypes],residual}};
console.log(physical8(close8()));
const close9degree1=()=>{const pc=x=>{let n=0;while(x){x&=x-1;n++}return n},six=Array.from({length:4096},(_,i)=>i).filter(x=>pc(x)===6);
function degOK(s){return s.every(x=>s.filter(y=>pc(x&y)===5).length<=2)}
function* permutations(a,r){if(!r.length){yield a;return}for(let i=0;i<r.length;i++)yield*permutations([...a,r[i]],r.filter((_,j)=>i!==j))}
let ts=[[63]],counts=[];
for(let k=2;k<=9;k++){
let map=new Map,perms=k>=7?null:[...permutations([],Array.from({length:k},(_,i)=>i))];for(let s of ts)for(let x of six){if(!s.every(y=>[4,5].includes(pc(x&y))))continue;let t=[...s,x];if(t.some(a=>t.filter(b=>pc(a&b)===5).length>1))continue;let c=new Uint8Array(1<<k);for(let i=0;i<12;i++)c[t.reduce((z,v,j)=>z|((v>>i&1)<<j),0)]++;let key=String.fromCharCode(...c);if(!map.has(key))map.set(key,{s:t,c})}
let raw=map.size;if(perms){let uniq=new Map;for(let {s,c} of map.values()){let best=null;for(let p of perms){let a=new Uint8Array(1<<k);for(let i=0;i<a.length;i++)if(c[i])a[p.reduce((z,v,j)=>z|((i>>v&1)<<j),0)]=c[i];let key=String.fromCharCode(...a);if(best===null||key<best)best=key}if(!uniq.has(best))uniq.set(best,s)}ts=[...uniq.values()]}else ts=[...map.values()].map(t=>t.s);counts.push([k,raw,ts.length]);console.log({k,raw,rep:ts.length});}
return ts;};
const physical9=(ts)=>{function setup(){
 const pc=x=>{let n=0;while(x){x&=x-1;n++}return n}; const cuts=Array.from({length:2048},(_,i)=>(i<<1)|1).filter(x=>pc(x)===6),cutIx=new Map(cuts.map((x,i)=>[x,i]));const cb=x=>1n<<BigInt(cutIx.get(x&1?x:4095^x));let E=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){let z=0n;for(let k=0;k<cuts.length;k++)if(((cuts[k]>>i)^(cuts[k]>>j))%2===0)z|=1n<<BigInt(k);E.push({s:1<<i|1<<j,m:1n<<BigInt(E.length),z})}let bank=[[],[],[]],M=new Map();for(let i=0;i<66;i++)for(let j=i+1;j<66;j++)for(let k=j+1;k<66;k++){let s=E[i].s|E[j].s|E[k].s,n=pc(s);if(n<4)continue;let x={s,m:E[i].m|E[j].m|E[k].m,z:E[i].z&E[j].z&E[k].z};bank[n-4].push(x);if(n===6){if(!M.has(s))M.set(s,[]);M.get(s).push(x)}}return {cuts,cutIx,cb,bank,M}}
let {cb,M,bank,cuts}=setup(),nodes=Array(10).fill(0),full=0,fullTypes=new Map,residual={possible:0,maxTrees:0,maxDoubles:0,full:0},done=0,fullmask=(1n<<462n)-1n;function pc(x){let n=0;while(x){x&=x-1n;n++}return n}
for(let S of ts){let named=S.reduce((a,x)=>a|cb(x),0n);function rec(i,used,covered){nodes[i]++;if(i===9){full++;let key=S.join(',');fullTypes.set(key,(fullTypes.get(key)||0)+1);let r0=bank[0].filter(t=>!(t.m&used)&&!(t.z&covered&~named));let rem=fullmask^covered,max0=Math.max(0,...r0.map(t=>pc(t.z&rem)));residual.maxTrees=Math.max(residual.maxTrees,r0.length);if(3*max0>=pc(rem)&&r0.length>=3){residual.possible++;for(let i=0;i<r0.length;i++)for(let j=i+1;j<r0.length;j++){let a=r0[i],b=r0[j];if(a.m&b.m||a.z&b.z&~named)continue;for(let k=j+1;k<r0.length;k++){let c=r0[k];if(c.m&(a.m|b.m)||c.z&(a.z|b.z)&~named)continue;if((a.z|b.z|c.z|covered)===fullmask)residual.full++}}}return}for(let x of M.get(S[i]))if(!(x.m&used)&&!(x.z&covered&~named))rec(i+1,used|x.m,covered|x.z)}rec(0,0n,0n);if(++done%10000===0)console.log({done,nodes,full,types:fullTypes.size,residual})}return {nodes,full,types:[...fullTypes],residual}};
console.log(physical9(close9degree1()));
```

## Additional max-degree-two nine-name closure under strict localization

Extending the close literal census to max folded degree<=2 gives raw/canonical counts 2,2;14,8;81,24;298,56;572,105;805,805;6434,6434;50794,50794. The exact physical eight-coordinate-prefix recursion at nine names has depth0..9 counts
  50794,761910,5480832,5565484,339168,0,0,0,0,0.
Thus no bank reaches five names, and strict localization at nine names of maximum folded degree<=2 is entirely closed (far cases already excluded with no degree cap). This does not exclude general weak-price/overprice nine-name charts of degree1 or2.

Replay extension, in the second code block replace the near-degree guard in close9degree1 from >1 to >2 and run physical9 on the resulting list. All physical recursion and residual rules unchanged.
