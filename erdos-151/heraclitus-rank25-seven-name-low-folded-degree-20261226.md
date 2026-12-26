# Rank25 C=3: seven distinct matching names require folded degree >=3

Following the [six-name all-multiplicity closure](https://github.com/eliottcassidy2000/each-problem/commit/eb38022b5d3286cc0a92f46b7c10c0c4dd5ecc7c), consider A=7,8,9 with exactly seven distinct matching names, arbitrary multiplicities, C=3. Work on the same restricted 12-site, 12 edge-disjoint three-edge forest-menu carrier; not unrestricted #151.

For seven distinct balanced cuts S, let G join folded Johnson distance-one pairs (intersection size1 or5 in any orientation). Suppose max degree<=2. On these seven names the normalized harmonic matrix has offdiagonal -1/6 at distance1, +1/15 at distance2, -1/20 at distance3. It is strictly diagonally dominant (row absolute offdiagonal sum <=2/6+4/15<1). The Cramer vector w=K_S^{-1}1 is positive: along the interpolation I+t(K_S-I), at a first zero at most six entries are positive. Summing equations on active rows bounds their sum by 6/(1−2/6−3/20)=360/31<15; any zero-coordinate equation is impossible as all positive entries are at most 1/15. For the full vector every row sum >=1−2/6−4/20=7/15, so sum w<=15. Equality would force exact degree2 and no distance-two pairs anywhere. Each two-edge path would have adjacent endpoints by the triangle inequality of the folded metric, so G would be a union of K3s, impossible on seven vertices. Therefore sum w<15, and every outside cut has price <=sum w/15<1. The harmonic surplus localizes on the seven names, independently of multiplicity. All ordinary cuts fail exactly one menu.

Choose one matching per name. We prove that no such physical bank exists, without involving the residual menus.

## Literal far support pair
Fix one perfect matching on the first six vertices. Enumerate all edge-disjoint second perfect matchings whose literal supports meet in <=3 sites, excluding the same unordered cut. Keep cases in which the union of the two cut names and the repeated-failure cuts has size <=7. Up to site relabeling the colored alternating path/cycle component multiset specifies the pair. Exactly eight types arise (one more than the six-name bank). A repeated-failure cut must be one of the seven names, even though its matching may not yet have been assigned. At every step choose an unassigned forced name first, else allow every physical matching. After adding a new matching, update the required-name union by its support and the newly repeated failure cuts. Discard if >7 names, if their folded degree exceeds2, or if edges intersect. Allow both literal orientations of each forced name. All eight types die by depth6; total recursion counts by depth2..7 are 8,28,6,6,0,0. No full bank.

## All literal pair intersections close (4 or5)
Generate literal six-set families up to relabeling by Venn cell counts and role permutations (the next family is built by all possible six-sets). Retain max folded degree<=2 at all stages. At size7 no role quotient is needed: 805 ordered extension signatures suffice. All literal orientations are already included because the enumeration is of literal supports, not unordered cuts. Enumerate all fifteen matchings per literal six-set, require edge disjointness and no ordinary repeat. The exact recursion nodes by depth are 805,12075,93864,154704,14148,0,0,0. No full bank at depth7.

Thus the seven-distinct-name branch for every A>=7 must have max folded-degree at least3. The eight- and nine-name branches and seven-name high-degree charts remain open. This is a new restricted physical result, not a proof of #151.

## Standalone exact replays
Far (assert the census):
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
for(let [k,{A,B,named}] of map){let st={key:k,initial:pc(named),nodes:Array(8).fill(0),solutions:[]};function rec(depth,used,covered,names,assigned){st.nodes[depth]++;if(depth===7){if(st.solutions.length<10)st.solutions.push({names:cuts.filter((_,i)=>names&bits[i]),used:String(used)});return}let rem=names&~assigned,opts=allOpts;if(rem){let i=bits.indexOf(rem&-rem);opts=opt[i]}for(let x of opts){let b=cb(x.s);if(assigned&b||used&x.m)continue;let n=names|b|x.z&covered;if(pc(n)>7||!degOK(n))continue;rec(depth+1,used|x.m,covered|x.z,n,assigned|b)}}if(degOK(named))rec(2,A.m|B.m,A.z|B.z,named,cb(A.s)|cb(B.s));out.push(st)}

if(out.length!==8||out.some(x=>x.nodes[7]))throw Error("far census");
console.log(out);
```
Close:
```js
const notify=()=>{};
function setup(){
 const pc=x=>{let n=0;while(x){x&=x-1;n++}return n}; const cuts=Array.from({length:2048},(_,i)=>(i<<1)|1).filter(x=>pc(x)===6),cutIx=new Map(cuts.map((x,i)=>[x,i]));const cb=x=>1n<<BigInt(cutIx.get(x&1?x:4095^x));let E=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){let z=0n;for(let k=0;k<cuts.length;k++)if(((cuts[k]>>i)^(cuts[k]>>j))%2===0)z|=1n<<BigInt(k);E.push({s:1<<i|1<<j,m:1n<<BigInt(E.length),z})}let bank=[[],[],[]],M=new Map();for(let i=0;i<66;i++)for(let j=i+1;j<66;j++)for(let k=j+1;k<66;k++){let s=E[i].s|E[j].s|E[k].s,n=pc(s);if(n<4)continue;let x={s,m:E[i].m|E[j].m|E[k].m,z:E[i].z&E[j].z&E[k].z};bank[n-4].push(x);if(n===6){if(!M.has(s))M.set(s,[]);M.get(s).push(x)}}return {cuts,cutIx,cb,bank,M}}

const pc=x=>{let n=0;while(x){x&=x-1;n++}return n},six=Array.from({length:4096},(_,i)=>i).filter(x=>pc(x)===6);
function degOK(s){return s.every(x=>s.filter(y=>pc(x&y)===5).length<=2)}
function* permutations(a,r){if(!r.length){yield a;return}for(let i=0;i<r.length;i++)yield*permutations([...a,r[i]],r.filter((_,j)=>i!==j))}
let ts=[[63]],counts=[];
for(let k=2;k<=7;k++){
let map=new Map,perms=k===7?null:[...permutations([],Array.from({length:k},(_,i)=>i))];for(let s of ts)for(let x of six){if(!s.every(y=>[4,5].includes(pc(x&y))))continue;let t=[...s,x];if(!degOK(t))continue;let c=new Uint8Array(1<<k);for(let i=0;i<12;i++)c[t.reduce((z,v,j)=>z|((v>>i&1)<<j),0)]++;let key=String.fromCharCode(...c);if(!map.has(key))map.set(key,{s:t,c})}
let raw=map.size;if(perms){let uniq=new Map;for(let {s,c} of map.values()){let best=null;for(let p of perms){let a=new Uint8Array(1<<k);for(let i=0;i<a.length;i++)if(c[i])a[p.reduce((z,v,j)=>z|((i>>v&1)<<j),0)]=c[i];let key=String.fromCharCode(...a);if(best===null||key<best)best=key}if(!uniq.has(best))uniq.set(best,s)}ts=[...uniq.values()]}else ts=[...map.values()].map(t=>t.s);counts.push([k,raw,ts.length]);}
let {cb,M}=setup(),nodes=Array(8).fill(0),full=0;
for(let S of ts){let named=S.reduce((a,x)=>a|cb(x),0n);function rec(i,used,covered){nodes[i]++;if(i===7){full++;return}for(let x of M.get(S[i]))if(!(x.m&used)&&!(x.z&covered&~named))rec(i+1,used|x.m,covered|x.z)}rec(0,0n,0n)}

if(counts.at(-1)[1]!==805||nodes.join()!=="805,12075,93864,154704,14148,0,0,0"||full)throw Error("close census");
console.log(counts,nodes);
```
