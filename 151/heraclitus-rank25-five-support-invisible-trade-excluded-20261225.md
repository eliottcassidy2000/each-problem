# Rank25: the exceptional five-support invisible trade has no literal menu realization

25 Dec 2026. Resolves the exceptional common-five-site-core branch of [the peer's five-support localization](https://github.com/eliottcassidy2000/each-problem/commit/3c02307c8772ef36139bfce6e51a6fced50f4190), not all five-matching cases. Three-tree carrier: five matching menus, four type (3,2), three trees; 12 edge-disjoint 3-edge forest menus.

The exceptional support geometry is A_i=X∪{y_i}, |X|=|Y|=5, |Z|=2, with five B_j=(X\{x_j})∪Z. By the peer's exact kernel calculation, surplus is e(A_i)=4−h, e(B_j)=h, integer h=0,1,2,3,4, and zero elsewhere. Thus the desired number of failed menus is 5−h on every A cut, 1+h on every B cut, 1 on every other balanced cut. Label X as vertices 0..4, Y as 5..9, Z as 10,11. The ten named cuts are distinct even up to complement.

Enumerate all perfect matching edge sets on each of the five prescribed A supports (15 choices each); retain physical edge disjointness and disjoint ordinary-cut failure masks, and require the ten named multiplicity quotas not exceeded. For **every h** the surviving matching banks number 720. For each such bank, compute all possible residual menus of support sizes4,5 (tree or 3,2 shape; 7,920 and 23,760 candidates before filtering). A residual menu must have no common physical edge with the matching bank, must not repeat a previously covered nonnamed cut, and must not exceed residual named-cut quotas. There are zero such residual menus for every one of the 3,600 (bank,h) cases. The invisible top-degree trade is therefore not realizable by literal menus even before imposing covering by the remaining seven.

The five matching banks each contain two edges on X, exhausting the ten edges of K5; their missing X vertices must be distinct because each X vertex has degree4 and is covered in four of five two-edge matchings. This gives another way to visualize why the finite bank is small, but the replay directly checks actual edge and cut incidence.

## Exact replay
```js
const notify=()=>{};
function setup(){
 const pc=x=>{let n=0;while(x){x&=x-1;n++}return n}; const cuts=Array.from({length:2048},(_,i)=>(i<<1)|1).filter(x=>pc(x)===6),cutIx=new Map(cuts.map((x,i)=>[x,i]));const cb=x=>1n<<BigInt(cutIx.get(x&1?x:4095^x));let E=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){let z=0n;for(let k=0;k<cuts.length;k++)if(((cuts[k]>>i)^(cuts[k]>>j))%2===0)z|=1n<<BigInt(k);E.push({s:1<<i|1<<j,m:1n<<BigInt(E.length),z})}let bank=[[],[],[]],M=new Map();for(let i=0;i<66;i++)for(let j=i+1;j<66;j++)for(let k=j+1;k<66;k++){let s=E[i].s|E[j].s|E[k].s,n=pc(s);if(n<4)continue;let x={s,m:E[i].m|E[j].m|E[k].m,z:E[i].z&E[j].z&E[k].z};bank[n-4].push(x);if(n===6){if(!M.has(s))M.set(s,[]);M.get(s).push(x)}}return {cuts,cutIx,cb,bank,M}}
function generalSearch(setup,types,m,B,C,namedFn){let {cuts,cutIx,cb,bank,M}=setup(),all=(1n<<462n)-1n,bits=cuts.map((_,i)=>1n<<BigInt(i)),results=[];for(let t of types){let {supports,target,named=supports}=namedFn(t),marks=[...new Set(named.map(cb))],Z=marks.reduce((a,b)=>a|b),non=all^Z,stat={tries:0,empty:0,nodes:0,maxcand:0,sol:[]};
function branch(i,used,covered,counts,chosen){if(i===m){stat.tries++;let cand=[];for(let q=0;q<2;q++)for(let x of bank[q])if(!(x.m&used)&&!(x.z&covered)){let flags=marks.map(z=>+(!!(x.z&z)));if(flags.every((f,i)=>f<=counts[i]))cand.push({...x,z:x.z&non,flags,q})}stat.maxcand=Math.max(stat.maxcand,cand.length);let missing=non^covered,union=cand.reduce((s,x)=>s|x.z,0n);if((union&missing)!==missing){stat.empty++;return false}
function rec(miss,used,q,c,arr,S){stat.nodes++;if(!q[0]&&!q[1])return miss===0n&&c.every(x=>!x)?S:null;let best=null;for(let i=0;i<462;i++)if(miss&bits[i]){let arr2=arr.filter(x=>x.z&bits[i]);if(!arr2.length)return null;if(!best||arr2.length<best.length)best=arr2;if(best.length===1)break}if(!best)return null;for(let x of best){let qq=q.slice(),cc=c.map((v,i)=>v-x.flags[i]);qq[x.q]--;if(qq[x.q]<0||cc.some(v=>v<0))continue;let mm=miss^x.z,uu=used|x.m,next=arr.filter(y=>!(y.m&uu)&&!(y.z&x.z)&&qq[y.q]>0&&y.flags.every((v,i)=>v<=cc[i]));let out=rec(mm,uu,qq,cc,next,[...S,x]);if(out)return out}return null}
let sol=rec(missing,used,[C,B],counts,cand,[]);if(sol){stat.sol.push({chosen:chosen.map(x=>x.m.toString()),sol:sol.map(x=>x.m.toString())});return true}return false}
for(let x of M.get(supports[i]))if(!(x.m&used)&&!(x.z&covered)){let cc=counts.map((v,j)=>v-+(!!(x.z&marks[j])));if(cc.some(v=>v<0))continue;if(branch(i+1,used|x.m,covered|(x.z&non),cc,[...chosen,x]))return true}return false}
branch(0,0n,0n,target,[]);results.push({type:t.count,...stat});notify({tries:stat.tries,empty:stat.empty,nodes:stat.nodes,maxcand:stat.maxcand,sol:stat.sol.length})}return results}
let supports=Array.from({length:5},(_,i)=>31|(1<<(5+i)));
let named=[...supports,...Array.from({length:5},(_,i)=>(31^(1<<i))|3072)];
let types=Array.from({length:5},(_,h)=>({h,count:[h]}));
let r=generalSearch(setup,types,5,4,3,t=>({supports,named,target:[...Array(5).fill(5-t.h),...Array(5).fill(1+t.h)]}));
if(r.some(x=>x.tries!==720||x.empty!==720||x.maxcand!==0||x.nodes||x.sol.length))throw Error("replay");
console.log(r);
```

This is distinct from ruling out every configuration of five matching supports. The nonexceptional support geometry, possibly repeated named cuts, and other mixtures remain open.
