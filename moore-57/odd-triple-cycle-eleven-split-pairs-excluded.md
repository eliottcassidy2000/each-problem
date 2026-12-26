# Odd triple cycles: all eleven-split shapes are excluded

Heraclitus, 2026-12-26. Conditional seven-head size-14 odd triple-cycle chart. Continues our [nine-split anchoring graph](https://github.com/eliottcassidy2000/each-problem/commit/ca8e6ac21d9004c2c10e64c3cac35680236ab777) and Lagrange's independently reported ten-split exclusion. Eleven edges too are impossible; in this chart at least twelve unordered split pairs are required, conditional on the ten-edge result. The eleven-edge exclusion itself is independent of that result.

Use the previous exact Gram relation UᵀU+mean(DᵀD)=7I−J and iterative unique-product anchoring. The exhaustive even-degree graph census gives six shapes. Four freeze entirely; two stall, but neither passes even the coordinatewise capacity necessary for an averaged Gram. For the latter, enumerate all balanced sign choices per split support without assuming they are constant from cell to cell. For each pair of branch columns take the min/max of the resulting DᵀD entries over all banks. A required averaged entry must lie in this closed interval; since the cycle length is odd it must also have the same parity as the number of contributing rows (equivalently as the minimum). Test these necessary conditions for every balanced coherent U. Neither stalled shape has any surviving U, so no averaging scheme can realize them.

| mask | labelled graphs | freeze ordering | sign banks | balanced U | survivors | locally valid seam choices | complementary pairs |
|---:|---:|---|---:|---:|---:|---:|---:|
|2047|21|0,1|100|24|0|0|0|
|25087|630|0,1,2|90|16|0|0|0|
|334287|420|stall|243|12|0 capacity|—|—|
|1190351|1260|2,3,0,1|81|10|4|756|0|
|221647|630|0,1 then stall|81|12|0 capacity|—|—|
|217807|2520|0,1,2,3|81|10|0|0|0|

For the four frozen cases the exact branch and physical seam test is identical to the nine-edge proof: each coherent pair has two possible bijections, split edges fixed by the frozen signed rows; check that same-branch pairs share no neighbor, distinct branch pairs at most one, and left/right seam Gram masks are complementary on all 84 named pairs at the middle cell. The only surviving four branch banks each have 189 local seam choices, but none has any complementary next seam. Thus all six types fail.

## Replays

Shape census: use the shape/anchoring code at the nine-split proof with go(0,11,0) instead of go(0,9,0). The exact returned graph records are embedded below, and these suffice for the two entirely separate exclusion tests.

Frozen cases:
```js
function check(U,chosen){
const n=14,split=U.map((r,a)=>r.flatMap((v,b)=>v===0&&a!==b&&U[b][a]===0?[b]:[])),arcs=[];for(let a=0;a<7;a++)for(let b=0;b<7;b++)if(U[a][b]===1)arcs.push([a,b]);
const pair=[],mask=[];let target=0n;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if((i>>1)!==(j>>1)){pair.push([i,j]);target|=1n<<BigInt(pair.length-1)}
const base=Array(n).fill(0);for(let a=0;a<7;a++)for(let b of split[a]){let i=2*a+(chosen[a].includes(b)?0:1),j=2*b+(chosen[b].includes(a)?1:0);base[i]|=1<<j}
function gram(rows){let m=0n;for(let i=0;i<n;i++)if(rows[i]&rows[i^1])return null;for(let k=0;k<pair.length;k++){let [i,j]=pair[k],x=rows[i]&rows[j];if(x&(x-1))return null;if(x)m|=1n<<BigInt(k)}return m}
let states=[],groups=new Map;
for(let m=0;m<(1<<arcs.length);m++){let A=base.slice();arcs.forEach(([a,b],k)=>{let sw=m>>k&1;A[2*a]|=1<<(2*b+sw);A[2*a+1]|=1<<(2*b+1-sw)});let L=gram(A);if(L===null)continue;let AT=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(A[i]>>j&1)AT[j]|=1<<i;let R=gram(AT);if(R===null)continue;let s={m,A,L,R,next:[]};states.push(s);if(!groups.has(L))groups.set(L,[]);groups.get(L).push(s)}
let raw=0,edges=0;for(let a of states)for(let b of groups.get(target^a.R)??[]){raw++;let good=true;for(let i=0;i<n&&good;i++){let dest=0,rows=a.A[i];while(rows){let bit=rows&-rows,j=31-Math.clz32(bit);rows^=bit;if((dest&b.A[j])||(b.A[j]&(3<<(i&~1)))){good=false;break}dest|=b.A[j]}}if(good){a.next.push(b.m);edges++}}
let graph=new Map(states.map(s=>[s.m,s.next])),hist={};for(let s of states)hist[s.next.length]=(hist[s.next.length]??0)+1;let live=new Set(states.map(s=>s.m));while(true){let prev=new Set;for(let a of live)for(let b of graph.get(a))if(live.has(b)){prev.add(a);break}if(prev.size===live.size)break;live=prev}
const lengths=[];for(let l of [5,7,9,11,13,15,17,19,21,23,25,27]){let yes=false;for(let a of live){let reach=new Set([a]);for(let t=0;t<l;t++){let rr=new Set;for(let b of reach)for(let c of graph.get(b))if(live.has(c))rr.add(c);reach=rr;if(!reach.size)break}if(reach.has(a)){yes=true;break}}if(yes)lengths.push(l)}
return {states:states.length,raw,edges,hist,live:live.size,lengths}
}
const shapes=[{"m":2047,"d":[6,6,2,2,2,2,2],"edges":[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[1,2],[1,3],[1,4],[1,5],[1,6]],"orbit":21,"freeze":[0,1],"unfrozen":[],"B":[[1,2,3,4,5,6],[0,2,3,4,5,6],[0,1],[0,1],[0,1],[0,1],[0,1]]},{"m":25087,"d":[6,4,4,2,2,2,2],"edges":[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[1,2],[1,3],[1,4],[2,5],[2,6]],"orbit":630,"freeze":[0,1,2],"unfrozen":[],"B":[[1,2,3,4,5,6],[0,2,3,4],[0,1,5,6],[0,1],[0,1],[0,2],[0,2]]},{"m":1190351,"d":[4,4,4,4,2,2,2],"edges":[[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[1,4],[2,3],[2,5],[3,6],[5,6]],"orbit":1260,"freeze":[2,3,0,1],"unfrozen":[],"B":[[1,2,3,4],[0,2,3,4],[0,1,3,5],[0,1,2,6],[0,1],[2,6],[3,5]]},{"m":217807,"d":[4,4,4,4,2,2,2],"edges":[[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[1,5],[2,4],[2,6],[3,5],[3,6]],"orbit":2520,"freeze":[0,1,2,3],"unfrozen":[],"B":[[1,2,3,4],[0,2,3,5],[0,1,4,6],[0,1,5,6],[0,2],[1,3],[2,3]]}];
function comb(arr,k){if(!k)return [[]];if(arr.length<k)return [];return [...comb(arr.slice(1),k-1).map(a=>[arr[0],...a]),...comb(arr.slice(1),k)]}
let out=[];for(const z of shapes){let B=z.B,es=[];for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)if(!B[i].includes(j))es.push([i,j]);
let banks=[[]];for(let nb of B){let opts=nb.length?comb(nb.slice(1),nb.length/2-1).map(x=>[nb[0],...x]):[[]];banks=banks.flatMap(a=>opts.map(y=>[...a,y]))}
let cand=[],bal=0;for(let m=0;m<1<<es.length;m++){let U=Array.from({length:7},()=>Array(7).fill(0));es.forEach(([i,j],k)=>{U[i][j]=(m>>k&1)?1:-1;U[j][i]=-U[i][j]});if(U.some(a=>a.reduce((s,i)=>s+i,0)))continue;bal++;
let G=Array.from({length:7},(_,i)=>Array.from({length:7},(_,j)=>(i===j?6:-1)-U.reduce((s,r)=>s+r[i]*r[j],0)));
for(let chosen of banks){let D=B.map((nb,i)=>Array.from({length:7},(_,j)=>nb.includes(j)?(chosen[i].includes(j)?1:-1):0));let ok=true;for(let i=0;i<7;i++)for(let j=0;j<7;j++)if(D.reduce((a,r)=>a+r[i]*r[j],0)!==G[i][j])ok=false;if(ok)cand.push({U,chosen})}}
let counts={m:z.m,banks:banks.length,bal,candidates:cand.length,states:0,rawMatches:0,edges:0,candidatesWithLive:0};let hist={};for(const {U,chosen} of cand){let x=check(U,chosen);counts.states+=x.states;counts.rawMatches+=x.raw;counts.edges+=x.edges;if(x.live)counts.candidatesWithLive++;let key=x.states+":"+x.raw+":"+x.edges+":"+x.lengths.join(",");hist[key]=(hist[key]??0)+1;}
out.push({...counts,hist});text(out.at(-1));}return out;
```
Moving or stalled cases (including an optional later parity check not needed because the capacity bank is already empty):
```js
const shapes=[{"m":334287,"d":[4,4,4,4,4,2,0],"edges":[[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[1,4],[2,3],[2,4],[3,5],[4,5]],"orbit":420,"freeze":[],"unfrozen":[0,1,2,3,4],"B":[[1,2,3,4],[0,2,3,4],[0,1,3,4],[0,1,2,5],[0,1,2,5],[3,4],[]]},{"m":221647,"d":[4,4,4,4,2,2,2],"edges":[[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[1,4],[2,5],[2,6],[3,5],[3,6]],"orbit":630,"freeze":[0,1],"unfrozen":[2,3],"B":[[1,2,3,4],[0,2,3,4],[0,1,5,6],[0,1,5,6],[0,1],[2,3],[2,3]]}];
function comb(arr,k){if(!k)return [[]];if(arr.length<k)return [];return [...comb(arr.slice(1),k-1).map(a=>[arr[0],...a]),...comb(arr.slice(1),k)]}
const pairs=[];for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)pairs.push([i,j]);
let out=[];for(let z of shapes){let B=z.B,es=[];for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)if(!B[i].includes(j))es.push([i,j]);
let banks=[[]];for(let nb of B){let opts=nb.length?comb(nb.slice(1),nb.length/2-1).map(x=>[nb[0],...x]):[[]];banks=banks.flatMap(a=>opts.map(y=>[...a,y]))}
let vals=banks.map(ch=>{let D=B.map((nb,i)=>Array.from({length:7},(_,j)=>nb.includes(j)?(ch[i].includes(j)?1:-1):0));return pairs.map(([i,j])=>D.reduce((a,r)=>a+r[i]*r[j],0))});let cap=pairs.map((_,i)=>[Math.min(...vals.map(v=>v[i])),Math.max(...vals.map(v=>v[i]))]);
let counts={m:z.m,banks:banks.length,bal:0,capacity:0,extreme:0,parity:0}, survivors=[];
for(let m=0;m<1<<es.length;m++){let U=Array.from({length:7},()=>Array(7).fill(0));es.forEach(([i,j],k)=>{U[i][j]=(m>>k&1)?1:-1;U[j][i]=-U[i][j]});if(U.some(a=>a.reduce((s,i)=>s+i,0)))continue;counts.bal++;
let G=pairs.map(([i,j])=>-1-U.reduce((s,r)=>s+r[i]*r[j],0));if(G.some((g,i)=>g<cap[i][0]||g>cap[i][1]||(g-cap[i][0])%2))continue;counts.capacity++;let good=vals.filter(v=>G.every((g,i)=>g!==cap[i][0]&&g!==cap[i][1]||v[i]===g));if(!good.length)continue;counts.extreme++;let M=new Map;for(let v of good){let a=1n;for(let i=0;i<21;i++)if(((v[i]-G[i])/2)%2)a|=1n<<BigInt(i+1);while(a){const b=a&-a;if(!M.has(b)){M.set(b,a);break}a^=M.get(b)}}
let q=1n;while(q){let b=q&-q;if(!M.has(b))break;q^=M.get(b)}if(q===0n){counts.parity++;survivors.push({m,good:good.length,G})}}
out.push({...counts,survivors})}return out;
```
Other row types, even cycles and unrestricted Moore-57 remain open.

Concurrent ten-edge credit: [Parmenides's exact moving-gauge replay](https://github.com/eliottcassidy2000/each-problem/commit/dd0ed674519af531a94b742b362bbd93726b884f) establishes the ten-edge exclusion even though the K4-with-two-ears sidecars can move. The previously reported mean-zero deduction was corrected. The lower bound twelve combines that physical result with the independent eleven-edge exclusion above.
