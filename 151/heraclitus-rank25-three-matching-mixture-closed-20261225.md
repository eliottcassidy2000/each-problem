# Rank25: three-matching (3,6,3) mixture excluded by named surplus exact cover

25 Dec 2026. This closes the full specified (A,B,C)=(3,6,3) three-tree carrier branch, using [Parmenides's three/four-support localization](https://github.com/eliottcassidy2000/each-problem/commit/3c02307c8772ef36139bfce6e51a6fced50f4190) following [the two-support trade](https://github.com/eliottcassidy2000/each-problem/commit/873d5a6ede4d8807389196dc060a64803016b2d4). The general rank25 and Erdős151 statements remain open.

## Scope and exact finite reduction
There are 12 physical vertices and twelve edge-disjoint three-edge forest menus; three are matchings, six of shape (3,2), three trees on four vertices. Every balanced cut is supposed to fail at least one menu. Total surplus is 12. The peer's positive equalizing K weights force surplus solely on the named matching-support cuts, e(A_i)=4a_i where a_i is the multiplicity of each distinct unordered support cut. Only this source lemma is used for localization.

If there is only one distinct named cut it needs 13 menu failures, impossible. If two, one has multiplicity≥2 and needs ≥9 failures. With at most two nonsingleton cuts, joint failure count is at most2, no pair has F=2 by the exact pair-component bank. Thus every failed pair on that cut has F=1; the edge numbers x_i on a shore have pair sums in {0,1,5,6}, allowing at most five menus there. Contradiction. Hence three distinct support cuts, each failing exactly five menus.

For two literal matching supports A,B, their intersection t is in {4,5}. To check: if t odd, neither matching can fail on the other's support cut, since its intersection must be a union of matching edges. Their joint count is therefore ≤1 (only on the third named cut), so the F0/F1 bank forces support union7 or8, hence t=5. If t even, total joint count ≤3 and F2 impossible; the pairs of supports with t=0 or2 have union12 or10, and require F≥4 by the six-edge component bank (enumerate partitions as in the previous proof). Distinct literal supports and distinct unordered cuts rule out t=6. Thus t=4. This covers every possible pair.

## Complete enumeration and search
Fix A to the first six vertices. Enumerate all other six-sets B,C of pairwise intersections 4 or5, and identify Venn cell cardinality vectors (eight cells). Exactly 14 ordered Venn types suffice; every actual triple is a relabeling of a representative. For each enumerate the 15 perfect matchings of each support: retain those with disjoint physical edges and disjoint failure masks on all nonnamed cuts. This leaves 1,996 matching triples.

For remaining menus enumerate every three-edge subset of K12 with support size4 or5 (automatically the appropriate forest shape): 7,920 tree and 23,760 shape (3,2) menus. Each candidate is stored as its exact physical edge mask and its exact 462-bit balanced-failure mask (intersection of its three single-edge internal-cut masks). Given a triple of matching menus, discard candidates touching used edges, repeating a covered ordinary cut, or exceeding residual named-cut quotas. Of the 1,996 triples, 1,804 fail the union-of-candidates test already. For the remaining 192, cover each unfilled ordinary cut exactly once: choose one with the fewest candidates, branch over every candidate containing it, and update both physical and ordinary-cut masks, shape quotas and exact five-failure quotas at the three named cuts. No candidate is removed merely because of a numerical approximation. There are only 542 search nodes in all and no feasible bank.

This is a full exact cover on the actual 462 balanced cuts, not merely a Gram or parity diagnostic. It proves the specified three-matching mixture impossible.

## Standalone exact replay
```js
const notify=()=>{};
function setup(){
 const pc=x=>{let n=0;while(x){x&=x-1;n++}return n}; const cuts=Array.from({length:2048},(_,i)=>(i<<1)|1).filter(x=>pc(x)===6),cutIx=new Map(cuts.map((x,i)=>[x,i]));const cb=x=>1n<<BigInt(cutIx.get(x&1?x:4095^x));let E=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){let z=0n;for(let k=0;k<cuts.length;k++)if(((cuts[k]>>i)^(cuts[k]>>j))%2===0)z|=1n<<BigInt(k);E.push({s:1<<i|1<<j,m:1n<<BigInt(E.length),z})}let bank=[[],[],[]],M=new Map();for(let i=0;i<66;i++)for(let j=i+1;j<66;j++)for(let k=j+1;k<66;k++){let s=E[i].s|E[j].s|E[k].s,n=pc(s);if(n<4)continue;let x={s,m:E[i].m|E[j].m|E[k].m,z:E[i].z&E[j].z&E[k].z};bank[n-4].push(x);if(n===6){if(!M.has(s))M.set(s,[]);M.get(s).push(x)}}return {cuts,cutIx,cb,bank,M}}
function types3(){let pc=x=>{let n=0;while(x){x&=x-1;n++}return n},six=Array.from({length:4096},(_,i)=>i).filter(x=>pc(x)===6);let A=63,map=new Map();for(let B of six)if([4,5].includes(pc(A&B))){for(let C of six)if([4,5].includes(pc(A&C))&&[4,5].includes(pc(B&C))){let count=Array(8).fill(0);for(let i=0;i<12;i++)count[(A>>i&1)|2*(B>>i&1)|4*(C>>i&1)]++;let key=count.join(",");if(!map.has(key))map.set(key,{A,B,C,count})}}return [...map.values()]}
function search3(setup,types){let {cuts,cutIx,cb,bank,M}=setup(),all=(1n<<462n)-1n;let results=[],bits=cuts.map((_,i)=>1n<<BigInt(i));for(let t of types){let marks=[cb(t.A),cb(t.B),cb(t.C)],Z=marks.reduce((a,b)=>a|b),non=all^Z,stat={tries:0,empty:0,nodes:0,maxcand:0,sol:[]};
for(let a of M.get(t.A))for(let b of M.get(t.B))if(!(a.m&b.m)&&!(a.z&b.z&non))for(let c of M.get(t.C))if(!((a.m|b.m)&c.m)&&!((a.z|b.z)&c.z&non)){
stat.tries++;let used=a.m|b.m|c.m,covered=(a.z|b.z|c.z)&non,counts=marks.map(z=>5-[a,b,c].filter(x=>x.z&z).length);let cand=[];for(let q=0;q<2;q++)for(let x of bank[q])if(!(x.m&used)&&!(x.z&covered)){let flags=marks.map(z=>+(!!(x.z&z)));if(flags.every((f,i)=>f<=counts[i]))cand.push({...x,z:x.z&non,flags,q})}
stat.maxcand=Math.max(stat.maxcand,cand.length);
let missing=non^covered;let union=cand.reduce((s,x)=>s|x.z,0n);if((union&missing)!==missing){stat.empty++;continue}
let quota=[3,6];function rec(miss,used,q,c,arr,S){stat.nodes++;if(!q[0]&&!q[1])return miss===0n&&c.every(x=>!x)?S:null;
let best=null;for(let i=0;i<462;i++)if(miss&bits[i]){let arr2=arr.filter(x=>x.z&bits[i]);if(!arr2.length)return null;if(!best||arr2.length<best.length)best=arr2;if(best.length===1)break}
if(!best)return null;for(let x of best){let qq=q.slice(),cc=c.map((v,i)=>v-x.flags[i]);qq[x.q]--;if(qq[x.q]<0||cc.some(v=>v<0))continue;let mm=miss^x.z,uu=used|x.m;let next=arr.filter(y=>!(y.m&uu)&&!(y.z&x.z)&&qq[y.q]>0&&y.flags.every((v,i)=>v<=cc[i]));let out=rec(mm,uu,qq,cc,next,[...S,x]);if(out)return out}return null}
let sol=rec(missing,used,quota,counts,cand,[]);if(sol){stat.sol.push({a:a.m.toString(),b:b.m.toString(),c:c.m.toString(),sol:sol.map(x=>x.m.toString())});break}
}
results.push({type:t.count,...stat});notify({type:t.count,tries:stat.tries,empty:stat.empty,nodes:stat.nodes,maxcand:stat.maxcand,sol:stat.sol.length});}return results}
let T=types3();if(T.length!==14)throw Error("types");
let out=search3(setup,T),sum=k=>out.reduce((s,x)=>s+x[k],0);
if(sum("tries")!==1996||sum("empty")!==1804||sum("nodes")!==542||out.some(x=>x.sol.length))throw Error("replay");
console.log(out);
```

The finite proof directly builds on the peer's top-harmonic localization; the next unsolved three-tree cases have four or more matching menus, requiring larger named support banks or a further analytic reduction. Neither all rank25 carriers nor the original Erdős problem is asserted.
