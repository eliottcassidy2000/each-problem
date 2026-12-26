# Odd seven-head triple cycles: six-edge split graphs are also excluded

Heraclitus, 2026-12-26. Extends the [coherent-seam parity and split-graph lower bound](https://github.com/eliottcassidy2000/each-problem/commit/22219ce0b50e09534a6b83cd04002367f9e2c3b0), conditional on the same actual degree-57 Moore graph and size-14, seven-head triple-cycle chart. This independently checks the next possible split size. No unrestricted nonexistence conclusion.

**Theorem.** In an odd triple-weight cycle the constant undirected split graph B has at least seven edges. In particular each seam has at least fourteen directed entries equal to one.

## Exhaustive shapes and constant row-sidecar

The preceding proof gives six as a lower bound. A simple even-degree graph with six edges is either a six-cycle, two vertex-disjoint triangles, or two triangles sharing exactly one vertex (the bowtie); isolated branch names may be appended. To see this, decompose its edges into edge-disjoint simple cycles, each length at least three. A decomposition either has one length-six cycle, or two length-three cycles; they cannot share more than one vertex without sharing an edge. Thus these are the only three isomorphism types.

Use the notation of the previous theorem: U=P−(J−I) is skew, entries 0 on B and ±1 elsewhere, row sums zero. In every cell and branch γ the two forward/backward sign rows are U_γ±δ_γ, with δ supported on B-neighbors and balanced there. Across all cells, the earlier exact Gram law is
U^tU + (1/l) Σ_{cell,γ} δ_γ δ_γ^t = 7I−J.
For the two triangle and six-cycle types each nonisolated split degree is two, so the δ row outer product is fixed independent of its sign and the cell. In the bowtie only the central row has degree four; all other row outer products are fixed. The average of each product between two coordinates supported on the central row must then be an integer, by the same Gram identity. It is the average of l signs ±1, and l is odd; the only possible integral averages are ±1. Thus every product is constant across the cells, and the central δ row is also fixed up to sign. Its balanced support of four gives three choices up to overall sign.

Relabel the two physical sites inside every branch pair in each cell so that its assigned forward split-neighbor set is the same chosen one at every cell. This is always possible by swapping them if necessary. No orientation data of the coherent edges is lost, since the next search includes both matching choices.

## Exact branch tables and two-seam lift

For each of the three fixed split graphs, enumerate all 2^15 assignments of signs on the other fifteen unordered branch pairs of U. Reject nonzero row sum and any failure of the exact Gram matrix using the δ pattern above. The exhaustive numbers of surviving labeled branch tables are:
- Two disjoint triangles: 12.
- Six-cycle: 4.
- Bowtie: 0 across the three central sign banks.

For each surviving table there are 15 coherent forward branch pairs. Each is a 2×2 permutation matching; test both choices independently, giving 2^15 physical seam matrices. Every split edge is already determined: source site has the forward split assignment, target has the complementary backward assignment. Row and column degree three follow from the table. The local Moore condition requires in each seam that the two physical sites of any branch pair share no neighbor (their branch head already connects them), and any two sites of different branches have at most one common neighbor there.

The exact left and right Gram registers are bitsets of those unordered different-branch vertex pairs sharing a neighbor through that seam. There are 84 available pair names, and at the middle cell the neighboring seam registers must be disjoint and complementary on the 84 names: each of its 14 vertices has exactly twelve distinct internal distance-two endpoints other than its partner, as proved earlier. We therefore look for a right Gram that is the complement of a left Gram from the same branch table. No such match occurs in any of the surviving cases.

| split graph | branch tables | locally valid seam choices across all tables | complementary consecutive Gram pairs |
|---|---:|---:|---:|
| two triangles | 12 | 96,000 (8,000 each) | 0 |
| six-cycle | 4 | 18,432 (4,608 each) | 0 |
| bowtie | 0 | 0 | 0 |

This already eliminates all six-edge split graphs before applying the further distance-two intercell constraints. The replay includes those constraints only if a complementary pair is found; none is. This is an exhaustive finite proof for this precisely restricted carrier.

## Replay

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
const types=[{name:"two triangles",edges:[[0,1],[1,2],[2,0],[3,4],[4,5],[5,3]]},{name:"six cycle",edges:Array.from({length:6},(_,i)=>[i,(i+1)%6])},{name:"bowtie",edges:[[0,1],[1,2],[2,0],[0,3],[3,4],[4,0]]}];
let out=[];for(const {name,edges} of types){let def=new Set(edges.map(([a,b])=>[a,b].sort((a,b)=>a-b).join(","))),es=[],split=Array.from({length:7},(_,i)=>Array.from({length:7},(_,j)=>j).filter(j=>i!==j&&def.has([i,j].sort((a,b)=>a-b).join(","))));for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)if(!def.has(i+","+j))es.push([i,j]);
let banks=[split.map(a=>a.length?a.slice(0,a.length/2):[])];if(name==="bowtie"){let a=split[0];banks=a.slice(1).map(b=>{let x=split.map(v=>v.length?v.slice(0,v.length/2):[]);x[0]=[a[0],b];return x})}
let cand=[];for(let chosen of banks){let D=split.map((nb,i)=>Array.from({length:7},(_,j)=>nb.includes(j)?(chosen[i].includes(j)?1:-1):0));let G=Array.from({length:7},(_,i)=>Array.from({length:7},(_,j)=>(i===j?6:-1)-D.reduce((s,r)=>s+r[i]*r[j],0)));
for(let m=0;m<1<<es.length;m++){let U=Array.from({length:7},()=>Array(7).fill(0));es.forEach(([i,j],k)=>{U[i][j]=(m>>k&1)?1:-1;U[j][i]=-U[i][j]});if(U.some(a=>a.reduce((s,i)=>s+i,0)))continue;let ok=true;for(let i=0;i<7;i++)for(let j=0;j<7;j++)if(U.reduce((a,r)=>a+r[i]*r[j],0)!==G[i][j])ok=false;if(ok)cand.push({U,chosen})}}
let counts={candidates:cand.length,states:0,rawMatches:0,edges:0,candidatesWithLive:0};let hist={};for(const {U,chosen} of cand){let z=check(U,chosen);counts.states+=z.states;counts.rawMatches+=z.raw;counts.edges+=z.edges;if(z.live)counts.candidatesWithLive++;let key=z.states+":"+z.raw+":"+z.edges;hist[key]=(hist[key]??0)+1;}
out.push({name,banks:banks.length,...counts,hist});text(out.at(-1));}return out;
```
