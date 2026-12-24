# S20cd: adjacency ambiguity survives complete endpoint descriptors at every order ≥5

Archive transfer 48/5413, chronological row 849, [actual S20cd source](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0). The archived 320-line program and 81-line output give four ambiguous difference-feature tuples on G_5 (ordinary, unmerged arc-flip class graph). They do not test equality of the complete endpoint descriptors posed in the source header. The source also speculates G_5 is perfect from its global clique/chromatic equality, which alone is insufficient. We settle both questions in their stated scope.

Encode a tournament by the integer b whose bit k in lexicographic pairs (i,j), i<j, is 1 iff i→j, else j→i. On five vertices there are 12 ordinary classes, 6 strong. Three strong representatives A=8, B=10, C=40 have the following literal descriptors:

    A,B: H=9, sorted outdegrees (1,1,2,3,3), Aut order 1;
    C: H=15, sorted outdegrees (1,2,2,2,3), Aut order 3.

Triangle count is determined by the sorted score list, hence ties for A,B. All automorphism cycle data also tie for the two rigid boards. Arc-flip adjacency A—C holds, whereas B—C does not. The exhaustive orbit calculation below verifies nonisomorphism and each flip with all relabelings; no converse identification is used. At six vertices further rigid collisions occur, e.g. A'=18, B'=146 and C'=149 with H(A')=15, H(B')=H(C')=31 and B',C' scores (1,2,2,3,3,4); A'—B' true, A'—C' false.

## Uniform padding preserves the failure, not only the numbers

For any n≥5 put the same transitive prefix of n−5 vertices before each of A,B,C, all arcs from prefix to core. Every Hamilton path is the forced prefix followed by a Hamilton path in the core. Directed triangles stay entirely within the core. The score list is the 5-vertex core scores followed by n−1,n−2,...,5, and the automorphism group is that of the core. The core is the unique nonsingleton strongly connected component. Hence the full endpoint descriptor pairs still coincide.

A padded A—C edge is given by the same flipped core arc. Conversely a flip wholly inside the core of padded B can match padded C only if its core is isomorphic to C (which fails). A flip inside the prefix cannot change its intact B strong component into C. A flip between prefix and core reverses one arc p→x; as the intact strong core has another vertex y with p→y and a path y→x, the new edge x→p puts p in the core's SCC, of size at least six. The target has no such SCC. Thus B—C remains impossible for every prefix size. This gives an all-order impossibility for the complete endpoint numeric descriptors, even retaining component size lists and automorphism cycle index. It is not an all-strong padding theorem or a statement that no other invariant can decide adjacency.

## G_5 perfectness

For each subset M of the twelve ordinary class vertices, compute the exact clique number omega(M)=max(omega(M minus v), 1+omega((M minus v) intersect N(v))). Compute the exact chromatic number chi(M)=min over independent I subset M containing v of 1+chi(M minus I). These recurrences follow respectively by including/excluding v and the color class containing v. All 4,095 nonempty subsets give equality, with both global values 4. Thus G_5 is indeed perfect; the global equality is no longer the only evidence. No claim G_n perfect for all n.

## Deterministic replay

```js
function run(n){
const p=[];let e=Array.from({length:n},()=>Array(n).fill(-1));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){e[i][j]=e[j][i]=p.length;p.push([i,j])}const m=p.length,N=1<<m,perms=[];function perm(a,l){if(!l.length)perms.push(a);else for(let j of l)perm([...a,j],l.filter(x=>x!==j))}perm([],Array.from({length:n},(_,i)=>i));
const has=(b,i,j)=>i!==j&&Boolean((b>>e[i][j]&1)^(i>j?1:0));const seen=new Int32Array(N).fill(-1),rows=[];
function tr(b,P){let z=0;for(let k=0;k<m;k++)if(has(b,P[p[k][0]],P[p[k][1]]))z|=1<<k;return z}
for(let b=0;b<N;b++)if(seen[b]<0){let orb=new Set(perms.map(P=>tr(b,P)));let idx=rows.length;for(let x of orb)seen[x]=idx;let H=0;for(let P of perms)if(P.slice(1).every((v,i)=>has(b,P[i],v)))H++;let score=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>has(b,i,j)?1:0).reduce((a,b)=>a+b)).sort((a,b)=>a-b);let aut=perms.length/orb.size;let strong=true;for(let i=1;i<n;i++)if(score.slice(0,i).reduce((a,b)=>a+b,0)===i*(i-1)/2)strong=false;
rows.push({b,H,score,aut,strong,inv:[H,score.join("."),aut].join(":")});}
const edges=rows.map(r=>new Set(p.map((_,k)=>seen[r.b^(1<<k)])));let map=new Map,hits=[];
for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++)if(rows[i].strong&&rows[j].strong){let key=[rows[i].inv,rows[j].inv].sort().join("|"),yes=edges[i].has(j);if(map.has(key)&&map.get(key).yes!==yes)hits.push({old:map.get(key),new:{i,j,yes}});else map.set(key,{i,j,yes})}
let hole=null;function find(path,used){if(hole)return;if(path.length===5){for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)if(edges[path[a]].has(path[b])!==((b===a+1)||(a===0&&b===4)))return;hole=path.slice();return}for(let j=0;j<rows.length;j++)if(!used.has(j)&&(!path.length||edges[path.at(-1)].has(j))){used.add(j);find([...path,j],used);used.delete(j)}}
let perfect=null,odd=[];if(n===5){const L=1<<rows.length,clique=Array(L).fill(false),ind=Array(L).fill(false),omega=Array(L).fill(0),chi=Array(L).fill(0),pop=x=>{let j=0;while(x){x&=x-1;j++}return j};clique[0]=ind[0]=true;let cmp=0;for(let mask=1;mask<L;mask++){let first=mask&-mask,i=31-Math.clz32(first),rest=mask^first,neighbors=0;for(let j of edges[i])if(j!==i)neighbors|=1<<j;clique[mask]=clique[rest]&&(rest&~neighbors)===0;ind[mask]=ind[rest]&&(rest&neighbors)===0;omega[mask]=Math.max(omega[rest],1+omega[rest&neighbors]);chi[mask]=rows.length;for(let t=mask;t;t=(t-1)&mask)if((t&first)&&ind[t])chi[mask]=Math.min(chi[mask],1+chi[mask^t]);if(omega[mask]!==chi[mask])throw Error('imperfect');cmp++}perfect={cmp,chi:chi[L-1],omega:omega[L-1]};for(let mask=0;mask<1<<rows.length;mask++){let I=rows.map((_,i)=>i).filter(i=>mask>>i&1);if(I.length<5||I.length%2===0)continue;for(let complement of [false,true]){let ad=(i,j)=>i!==j&&(edges[i].has(j)!==complement);if(!I.every(i=>I.filter(j=>ad(i,j)).length===2))continue;let reached=new Set([I[0]]);for(let i of reached)for(let j of I)if(ad(i,j))reached.add(j);if(reached.size===I.length)odd.push({complement,bits:I.map(i=>rows[i].b)})}}}
return {perfect,odd,n,count:rows.length,strong:rows.filter(x=>x.strong).length,hits:hits.slice(0,2).map(x=>({old:[rows[x.old.i],rows[x.old.j],x.old.yes],new:[rows[x.new.i],rows[x.new.j],x.new.yes]})),hole:hole?.map(i=>rows[i])}
}
console.log([run(3),run(4),run(5),run(6)])
```

Archive lenses: [position clock restores Rédei–Berge invariant](https://github.com/eliottcassidy2000/math/commit/aeb4a9d4bc9906901944672539afcfc8a6892fa2) retains actual positions rather than just forward totals; [Jacobian collision persists under composition tower](https://github.com/eliottcassidy2000/math/commit/495db01201a7e8b487bfed01b400d7d94624b82c) illustrates a collision lift with a separate distinguishing invariant; [eight-guard perfect-graph law](https://github.com/eliottcassidy2000/math/commit/e8294eec9005c439c8db2b4188b3c5133773b07f) gives a structurally different perfect graph, from two-shore cover incidence. Compare [Gauss's new logarithmic neutral observer](https://github.com/eliottcassidy2000/each-problem/commit/bbc86398620595e9318bec4a033eb53fff1b9ff2): a small mark bank may recover a specific difference while still not encoding a full adjacency class. 
