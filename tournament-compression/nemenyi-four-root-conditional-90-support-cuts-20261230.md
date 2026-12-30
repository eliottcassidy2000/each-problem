# Four marked roots: all-order integral slot feasibility via 90 support cuts

This extends the [three-root conditional 26-cut theorem](https://github.com/eliottcassidy2000/each-problem/commit/e615808c4c999e94089ee7a73b6c9f967ec554d7), independently proved by [Erdős using an intermediate-slot repair](https://github.com/eliottcassidy2000/each-problem/commit/e9ae1514ed53a10bc65d43e9e2a93f03b94c170e). The earlier four-root sample is now replaced by a complete finite obstruction replay, yielding an all-row-count theorem. The scope is conditional on the integer root-order/champion inventory.

## General finite rounding reduction

In d dimensions a prefix chain starts at zero and adds different coordinate units one at a time. In this ballot problem there are d! chains of full length d and d! of length d-1 (the latter omit the root which must already beat an outsider on a root-champion ballot).

For a bank of any number of these chains, sum their convex hulls. All facet normals of the sum arise by taking d-1 independent binary edge directions and their primitive integer cross product. Add a small positive cube then let its width tend to zero if the sum has deficient dimension. This certifies membership with a fixed d-dependent directional bank.

Take an integer x in the convex sum. Choose a vertex of the barycentric-weight feasible polytope with one sum-to-one constraint per row and d global coordinate constraints. There are at most r+d positive weights for r rows; at most d rows are mixed. After subtracting all unmixed row vertices, an integral residual belongs to the convex sum of at most d individual chains. Thus to prove saturation for arbitrarily many rows, it suffices to certify all multisets of at most d chain types.

## Exact four-dimensional result

For d=4, the 15 nonzero binary directions give exactly 90 distinct oriented primitive normals (enumerate all independent triples, collect both signs after dividing by the coordinate gcd). The 48 labeled chain types are the 24 orders with length three or four. There are exactly 270,724 nonempty multisets of at most four chain types: sum_{r=1}^4 binom(47+r,r). Modulo simultaneous permutation of the four marked labels this reduces to **11,410** representatives.

For each representative of r rows, use the integer cube [0,r]^4. Compute the exact reachable sums by adding the listed chain vertices. For every lattice point not among the reachable sums, test the 90 support inequalities. The replay below checks 6,795,162 candidate lattice points overall; **zero holes**. Every operation is integer arithmetic, and symmetry reduction is literal relabeling, not a quotient of the inequalities. With the finite rounding reduction this proves saturation in dimension four for every number of rows. In particular the four-root condition is a real polytope test with integral outcome at this local layer. No claim of total unimodularity (in fact already false in dimension three).

For the original ballot problem, let y_pi, g_pi, t_{j,pi} be the integer counts of root-order pi, root-champion rows within pi, and outsider-j champion rows within pi, respectively, for the 24 orders of four roots. Enforce champion and pair margins, and sum_j t_{j,pi}=y_pi-g_pi. Let C_pi be the full length-four prefix chain and D_pi its residual length-three prefix chain after removing the forced first root. Subtract the four root champion counts vector c from each outsider's win vector w_j. The exact remaining test is the following 90 inequalities for every outsider j:
    
    v dot (w_j-c) <= sum_pi [g_pi h_D_pi(v)
                      + (y_pi-g_pi-t_{j,pi}) h_C_pi(v)],
    
where h is the maximum dot product over chain vertices. By saturation pick actual slot assignments for each outsider; their common champion/orientation inventory lets them be combined into strict ballots. Thus all local slot variables are eliminable even at four roots. The remaining common inventory is still integer and is not shown to have an integral LP relaxation. No comparisons between outsiders are prescribed.

## Replay

This code considers all multisets, keeps exactly the lexicographically minimal orbit representative under all 24 coordinate permutations and verifies every lattice point. The base-5 coordinate encoding is injective for sums of at most four binary vectors, so addition cannot alias. Report: normals 90, all 270724, cases 11410, checks 6795162, holes [].

```js

function* perm(a){if(!a.length){yield [];return}for(let i=0;i<a.length;i++)for(const x of perm(a.slice(0,i).concat(a.slice(i+1))))yield [a[i],...x]}
function det(a){if(a.length===1)return a[0][0];return a[0].reduce((s,v,j)=>s+(j%2?-1:1)*v*det(a.slice(1).map(r=>r.filter((_,i)=>i!==j))),0)}
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
const k=4,ds=Array.from({length:15},(_,i)=>Array.from({length:k},(_,j)=>((i+1)>>j)&1)),norms=new Map();
for(let i=0;i<15;i++)for(let j=i+1;j<15;j++)for(let l=j+1;l<15;l++){let d=[ds[i],ds[j],ds[l]],v=Array.from({length:k},(_,h)=>(h%2?-1:1)*det(d.map(r=>r.filter((_,i)=>i!==h)))) ;let g=v.reduce(gcd,0);if(g){v=v.map(x=>x/g);norms.set(v.join(","),v);v=v.map(x=>-x);norms.set(v.join(","),v)}} const vs=[...norms.values()];
vs.sort((a,b)=>a.reduce((s,x)=>s+Math.abs(x),0)-b.reduce((s,x)=>s+Math.abs(x),0));
const types=[],ps=[...perm([0,1,2,3])],typemap=new Map();for(const p of ps)for(const k of [3,4]){let s=[0,0,0,0],rows=[s.slice()];for(let j=0;j<k;j++){s[p[j]]=1;rows.push(s.slice())}typemap.set(p.join("")+k,types.length);types.push(rows)}
const transforms=ps.map(p=>ps.flatMap(q=>[3,4].map(k=>typemap.get(q.map(i=>p[i]).join("")+k))));
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),supports=types.map(t=>vs.map(v=>Math.max(...t.map(x=>dot(x,v)))));
const encode=x=>x.reduce((s,v,i)=>s+v*5**i,0),encoded=types.map(t=>t.map(encode));
const points=[];for(let a=0;a<=4;a++)for(let b=0;b<=4;b++)for(let c=0;c<=4;c++)for(let d=0;d<=4;d++){let x=[a,b,c,d];points.push({key:encode(x),mx:Math.max(...x),values:vs.map(v=>dot(v,x)),x})}
let checks=0,cases=0,all=0,holes=[];
function test(ids){cases++;let s=new Set([0]);for(let i of ids){let z=new Set();for(const x of s)for(const y of encoded[i])z.add(x+y);s=z;}
 const bounds=vs.map((_,j)=>ids.reduce((z,i)=>z+supports[i][j],0));
 for(const {key,mx,values,x} of points){if(mx>ids.length)continue;checks++;if(s.has(key))continue;let ok=true;for(let j=0;j<vs.length;j++)if(values[j]>bounds[j]){ok=false;break;}if(ok)holes.push({ids,types:ids.map(i=>types[i]),x})}}
const idx=a=>a.reduce((s,i)=>s*48+i,0);
function visit(a,min){if(a.length){all++;let v=idx(a);if(transforms.every(t=>idx(a.map(i=>t[i]).sort((a,b)=>a-b))>=v))test(a)}if(a.length===4||holes.length)return;for(let i=min;i<48;i++){visit([...a,i],i);if(holes.length)return}}
visit([],0);console.log({normals:vs.length,all,cases,checks,holes:holes.slice(0,3)});
```

## Bridges and next step

- [Oriented cyclic-deck shuffle lattices](https://github.com/eliottcassidy2000/math/blob/d1060649fc18cde951d480c5a8f62e1e398fdda3/research/tournament_c3_block_fiber_shuffle_and_queries_20261214.md): actual slot constraints are chains rather than independent bits.
- [Exact anonymous ballot panel work](https://github.com/eliottcassidy2000/math/commit/eda1e0ac3644d5277f6f0381eaf3b6cdd79d01bb): the resource bound is derived from a rank restriction; here it caps the number of fractional rows rather than noisy read depth.
- [Two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): a complete set of observers must be selected for the actual residual family.

The arbitrary-d rounding reduction is general; the saturation check is exact through four roots only. Five roots have 240 chain types and far more residual banks; seek a structural slot rounding theorem before attempting another full census. The independent three-root proof shows how to replace one finite bank with an intermediate-slot argument. No full Chan–Pak or generalized pairwise rank conjecture is implied.
