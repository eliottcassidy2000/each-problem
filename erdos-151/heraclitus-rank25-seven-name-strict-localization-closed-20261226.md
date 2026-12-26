# Rank25 C=3 seven names: strict localization is impossible at every folded degree

Extends [seven-name low-degree closure](https://github.com/eliottcassidy2000/each-problem/commit/a48ab7b34e9e282229cef815bfa7262bdd4f8092). Restricted 12-site, 12 edge-disjoint three-edge forest menus, C=3,A=7,8,9, exactly seven distinct balance cuts among matching supports. Assume all surplus is localized to the seven named cuts, i.e. every ordinary cut fails exactly once. We eliminate this assumption regardless of multiplicity or folded support-graph degree.

Select one matching per named support (seven menus). For literal supports meeting in ≤3 sites, the previous eight colored alternating component types are still exhaustive: the two named cuts and all common failure cuts must fit in seven names. Remove the previous folded-degree restriction entirely. Replaying the dynamic required-name search yields exactly the same eight node vectors and no full bank; the degree predicate had not pruned any surviving step.

For all literal support pairs meeting in 4 or5, remove the folded-degree restriction from the full literal Venn enumeration (no complement restriction on the original universe of literal six-sets). At sizes 2–6 there are 2,8,30,95,291 canonical types. Extending to seven without final role quotient gives 5,803 ordered Venn signatures. Keep physical edges disjoint and every ordinary-cut failure unique. Recursion nodes by depth0..7:
```
5803 87045 692544 2234188 1291320 241644 21120 960
```
All 960 full banks have one literal support type: the seven six-subsets of the seven-site set {0,...,6}, representative bitmasks (63,95,111,119,123,125,126). Their combined 21 physical matching edges exhaust K_7. On each bank independently enumerate every possible residual double or tree menu (all 3-edge physical forests of support size4 or5), rejecting any used edge or repeated ordinary cut. There are **zero** residual candidates across all 960 banks. Also enumerate both literal orientations of every named cut for additional matching menus, again retaining edge disjointness and ordinary uniqueness. There are **zero** additional matching candidates. This eliminates A=7,8,9, including arbitrary repeat profiles, with no residual full exact cover search at all.

Consequently every remaining seven-name carrier must have genuinely nonlocalized harmonic surplus; the low folded-degree theorem now follows as a special case. The eight- and nine-name branches, C<=2, and unrestricted Erdős #151 remain open.

## Replay
Run the following far chart, and independently the close chart; the helper names are reused only across separate code blocks.
```js
const notify=()=>{};
function setup(){
 const pc=x=>{let n=0;while(x){x&=x-1;n++}return n}; const cuts=Array.from({length:2048},(_,i)=>(i<<1)|1).filter(x=>pc(x)===6),cutIx=new Map(cuts.map((x,i)=>[x,i]));const cb=x=>1n<<BigInt(cutIx.get(x&1?x:4095^x));let E=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){let z=0n;for(let k=0;k<cuts.length;k++)if(((cuts[k]>>i)^(cuts[k]>>j))%2===0)z|=1n<<BigInt(k);E.push({s:1<<i|1<<j,m:1n<<BigInt(E.length),z})}let bank=[[],[],[]],M=new Map();for(let i=0;i<66;i++)for(let j=i+1;j<66;j++)for(let k=j+1;k<66;k++){let s=E[i].s|E[j].s|E[k].s,n=pc(s);if(n<4)continue;let x={s,m:E[i].m|E[j].m|E[k].m,z:E[i].z&E[j].z&E[k].z};bank[n-4].push(x);if(n===6){if(!M.has(s))M.set(s,[]);M.get(s).push(x)}}return {cuts,cutIx,cb,bank,M}}

const {cuts,cb,bank,M}=setup(),bits=cuts.map((_,i)=>1n<<BigInt(i)),ix=new Map(cuts.map((a,i)=>[a,i])),pc=x=>{let n=0;while(x){x&=x-1n;n++}return n},E=[];
for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)E.push([i,j]);
function key(A,B){let adj=Array.from({length:12},()=>[]);for(let k=0;k<66;k++){let a=1n<<BigInt(k);if(A.m&a||B.m&a){let c=A.m&a?0:1,[i,j]=E[k];adj[i].push([j,c]);adj[j].push([i,c])}}let vis=Array(12).fill(false),s=[];for(let i=0;i<12;i++)if(!vis[i]){let Q=[i],c=[0,0],d=[];vis[i]=true;for(let j=0;j<Q.length;j++){let v=Q[j];d.push(adj[v].length);for(let [w,t] of adj[v]){c[t]++;if(!vis[w]){vis[w]=true;Q.push(w)}}}s.push([Q.length,c[0]/2,c[1]/2,d.every(x=>x===2)?1:0].join(","))}return s.sort().join(";")}
let A=M.get(63)[0],map=new Map;for(let B of bank[2])if(!(A.m&B.m)&&B.s!==A.s&&B.s!==4095^A.s&&pc(BigInt(A.s&B.s))<=3){let named=cb(A.s)|cb(B.s)|A.z&B.z;if(pc(named)<=7){let k=key(A,B);if(!map.has(k))map.set(k,{A,B,named})}}
let opt=cuts.map(x=>[...M.get(x),...M.get(4095^x)]),allOpts=bank[2],neighbor=cuts.map(a=>cuts.reduce((r,b,i)=>[1,5].includes(pc(BigInt(a&b)))?r|bits[i]:r,0n));
function degOK(n){for(let i=0;i<462;i++)if(n&bits[i]&&pc(n&neighbor[i])>2)return false;return true}
let out=[];
for(let [k,{A,B,named}] of map){let st={key:k,initial:pc(named),nodes:Array(8).fill(0),solutions:[]};function rec(depth,used,covered,names,assigned){st.nodes[depth]++;if(depth===7){if(st.solutions.length<10)st.solutions.push({names:cuts.filter((_,i)=>names&bits[i]),used:String(used)});return}let rem=names&~assigned,opts=allOpts;if(rem){let i=bits.indexOf(rem&-rem);opts=opt[i]}for(let x of opts){let b=cb(x.s);if(assigned&b||used&x.m)continue;let n=names|b|x.z&covered;if(pc(n)>7)continue;rec(depth+1,used|x.m,covered|x.z,n,assigned|b)}}rec(2,A.m|B.m,A.z|B.z,named,cb(A.s)|cb(B.s));out.push(st)}

if(out.length!==8||out.some(s=>s.nodes[7]))throw Error("far");
```
```js
const notify=()=>{};
function setup(){
 const pc=x=>{let n=0;while(x){x&=x-1;n++}return n}; const cuts=Array.from({length:2048},(_,i)=>(i<<1)|1).filter(x=>pc(x)===6),cutIx=new Map(cuts.map((x,i)=>[x,i]));const cb=x=>1n<<BigInt(cutIx.get(x&1?x:4095^x));let E=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){let z=0n;for(let k=0;k<cuts.length;k++)if(((cuts[k]>>i)^(cuts[k]>>j))%2===0)z|=1n<<BigInt(k);E.push({s:1<<i|1<<j,m:1n<<BigInt(E.length),z})}let bank=[[],[],[]],M=new Map();for(let i=0;i<66;i++)for(let j=i+1;j<66;j++)for(let k=j+1;k<66;k++){let s=E[i].s|E[j].s|E[k].s,n=pc(s);if(n<4)continue;let x={s,m:E[i].m|E[j].m|E[k].m,z:E[i].z&E[j].z&E[k].z};bank[n-4].push(x);if(n===6){if(!M.has(s))M.set(s,[]);M.get(s).push(x)}}return {cuts,cutIx,cb,bank,M}}

const pc=x=>{let n=0;while(x){x&=x-1;n++}return n},six=Array.from({length:4096},(_,i)=>i).filter(x=>pc(x)===6);
function degOK(s){return s.every(x=>s.filter(y=>pc(x&y)===5).length<=2)}
function* permutations(a,r){if(!r.length){yield a;return}for(let i=0;i<r.length;i++)yield*permutations([...a,r[i]],r.filter((_,j)=>i!==j))}
let ts=[[63]],counts=[];
for(let k=2;k<=7;k++){
let map=new Map,perms=k===7?null:[...permutations([],Array.from({length:k},(_,i)=>i))];for(let s of ts)for(let x of six){if(!s.every(y=>[4,5].includes(pc(x&y))))continue;let t=[...s,x];let c=new Uint8Array(1<<k);for(let i=0;i<12;i++)c[t.reduce((z,v,j)=>z|((v>>i&1)<<j),0)]++;let key=String.fromCharCode(...c);if(!map.has(key))map.set(key,{s:t,c})}
let raw=map.size;if(perms){let uniq=new Map;for(let {s,c} of map.values()){let best=null;for(let p of perms){let a=new Uint8Array(1<<k);for(let i=0;i<a.length;i++)if(c[i])a[p.reduce((z,v,j)=>z|((i>>v&1)<<j),0)]=c[i];let key=String.fromCharCode(...a);if(best===null||key<best)best=key}if(!uniq.has(best))uniq.set(best,s)}ts=[...uniq.values()]}else ts=[...map.values()].map(t=>t.s);counts.push([k,raw,ts.length]);}
let {cb,M}=setup(),nodes=Array(8).fill(0),full=0,fullBanks=[];
for(let S of ts){let named=S.reduce((a,x)=>a|cb(x),0n);function rec(i,used,covered,chosen=[]){nodes[i]++;if(i===7){full++;fullBanks.push({S,used:String(used),covered:String(covered),chosen:chosen.map(x=>({s:x.s,m:String(x.m),z:String(x.z)}))});return}for(let x of M.get(S[i]))if(!(x.m&used)&&!(x.z&covered&~named))rec(i+1,used|x.m,covered|x.z,[...chosen,x])}rec(0,0n,0n)}

if(fullBanks.length!==960||new Set(fullBanks.map(t=>t.S.join(","))).size!==1||nodes.join()!=="5803,87045,692544,2234188,1291320,241644,21120,960")throw Error("close");
let {bank}=setup();
for(let t of fullBanks){let S=t.S,named=S.reduce((a,s)=>a|cb(s),0n),used=BigInt(t.used),covered=BigInt(t.covered),other=(x)=>!(x.m&used)&&!(x.z&covered&~named);
if(bank[0].some(other)||bank[1].some(other)||S.flatMap(s=>[...M.get(s),...M.get(4095^s)]).some(other))throw Error("residual");
}
```
