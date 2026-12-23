# S166: the dyadic gluing defect and signed spanning-tree tariff of the path-line metagraph

Archive pass 31/5413, chronological index 5180. Source: [S166](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S166.md), especially [reflection voltages](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session166_planar_metagraph_20261103/reflection_voltages/REFLECTION_VOLTAGES.md). We retain its actual **fixed Hamilton-path line multigraph**, not its single-arc flip graph, and its individual black reflection pairs. S166 already proved the real signed/invariant adjacency split; here is the integral obstruction and its effect on tree complexity. The algebraic principles are standard; no priority claim for them.

## Exact integral gluing (all finite connected lifts with a fixed vertex)

Let G be the original multigraph with involution J, fixed SC vertices and v free pairs NS. Ground one fixed vertex. Let L be its reduced integer Laplacian, ignoring loops in the usual electrical convention (incidence adjacency counts a loop twice, canceled in D-A). On the integer lattice V=Z^(|V(G)|-1), put W=V^+ + V^-: fixed coordinates, free-pair sums e_u+e_Ju, and differences e_u-e_Ju. These form an integral basis of W, but W has index 2^v in V. In that basis L|W is block diagonal P⊕N; precisely P_{uv}=L_{uv}+L_{u,Jv} for free v, P_{uv}=L_{uv} for fixed v, and N_{uv}=L_{uv}-L_{u,Jv} for free u,v. The grounded L is nonsingular, as are P and N, by positive definiteness and invariant subspaces.

The quotient V/W is F2^v, measured by the parity of the sum in each free pair. Its L-induced map T equals N mod 2 (also the free/free principal block of P mod 2). This follows directly from JL=LJ: the sum of the two output coordinates at u is the corresponding row of P on the input pair sums, and fixed-vertex contributions are even. Signs vanish mod 2, so T is determined by the unsigned black quotient, including boundary degrees; no spectral or sign reconstruction is needed to compute it.

Apply the snake lemma to 0→W→V→F2^v→0 with vertical maps L. The exact result is
```
0 → ker(T) → coker(P) ⊕ coker(N) → K(G) → coker(T) → 0.
```
Here K(G)=coker(L), the rooted critical group. On an element x in ker(T), the first map takes any integral representative y of its pair-sum parity to [Ly] in W/LW. Different choices differ by LW. This gives an explicit connecting map and is injective by nonsingularity. All odd-primary parts split. If T is invertible, the **entire** critical group splits, not merely its order. Otherwise the exact sequence controls a purely dyadic defect; singular T alone does not guarantee an abstract nonsplit group. Determinants always multiply, tau(G)=det(P)det(N), regardless of defect. The same proof works on a disconnected graph by grounding one fixed vertex in each component when such roots exist.

## A signed forest formula and exact minimum

Write Q for the black quotient of S166. Contract all SC vertices to a single ground *for the purpose of the anti-invariant block only*. NS–NS edges acquire the S166 signs s, NS–SC edges become ground ports, and edges between SC vertices disappear. A positive NS loop gives zero; a negative one contributes 4 to its vertex's diagonal. Thus N=BB^t with column e_u-s e_v for an NS–NS line pair, e_u for a ground port, and the same formula for a loop. In particular N is a symmetric integer grounded signed Laplacian. Distinct parallel edges and self-loops retain literal identity.

By Cauchy–Binet, det(N) is the sum over v-element edge subsets of det(B_I)^2. A nonzero determinant requires every non-ground component to have equal numbers of edges and vertices, and the ground component to have one fewer edge than vertices. (Each row-block needs at least as many columns as rows; equality follows globally.) Hence the ground component is a tree, and every other component is unicyclic. Leaf elimination gives absolute factor 1 for the ground tree, factor |1-product(s)| for each other cycle, including length 1 or 2. It follows that
```
det(N) = sum over grounded cycle-rooted spanning forests
         4^(# non-ground cycles) · 1[all those cycles have negative holonomy].
```
In the balanced signing only ordinary rooted trees survive. Every signing has at least that term, with equality iff all NS cycles are positive. To see strictness, any negative simple cycle is a permissible unicyclic component; extend the chosen cycle and ground as disjoint trees-with-roots by a multi-source spanning forest (every NS vertex can reach some ground or the chosen cycle), then restore the cycle. This produces a strictly positive extra term. Thus for a fixed quotient the balanced gauge class uniquely minimizes tree complexity (up to switching). Every signing has det(N) congruent to balanced det(N) modulo 4. Averaging over independent fair signs weights each k-cycle rooted forest by 2^k: the cycles have disjoint edge sets and independent holonomies. This is an exact mean, not an assumption about real tournament signs. P is independent of the signing. Consequently all tree complexities over the same quotient agree modulo 4 det(P). This is the spanning-tree price of retaining monodromy.

## Actual metagraph census

Exact independent regeneration of S166 through n=7: all fixed-path tilings (2^((n-1)(n-2)/2)), permutation canonicalization, converse classes, every individual complement line. All five graphs connected. Ground the transitive class (canonical 0). 2-primary Smith exponents (exponent j means C_(2^j), omitted zero):
 
| n | original classes | free pairs | K(G) | coker(P) | coker(N) | dim ker T |
|---:|---:|---:|---|---|---|---:|
|3|2|0|none|none|none|0|
|4|4|1|none|none|none|0|
|5|12|2|1|1|none|0|
|6|56|22|1,1,1,1,2|1,1,1,1|1,1|2|
|7|456|184|1,1,1,1,1,1,1,1,2,2,2|1,1,1,1,1,1,1,1,2,2,2|none|0|

At order six the two real sectors give (C2)^6, but the actual dyadic critical group is C4×(C2)^4. **This is a genuine nonsplit integral obstruction**; its order remains 64, so counting or spectral factorization misses it. At order seven the dyadic obstruction vanishes completely (and the whole critical group splits); no assertion about larger orders. This fits S166's first nonzero NS cycle rank at six but does not claim cycle rank determines dyadic defect.

For n=6, actual det(N)=446870541815427495287468, all-positive det(N)=63155840440769849474316. Their ratio is about 7.07568. det(P)=2306196845020440395914260723044752 and full tree count is 1030571433667313672755338609403569309352783597788468767936. For n=3,4 both signed factors equal 1; at 5 both equal 5 with det(P)=10274. Counts do NOT refer to the wiggly graph/flip graph.

## Exact replay (Node/JS, no packages)

The integral determinant check uses Bareiss elimination; the Smith check uses elimination over Z/2^64 by an odd pivot, unit row/column operations, or division of the remaining matrix by 2 if all entries are even. The finite computation terminates before precision is exhausted. Six Newton iterations recover the inverse of an odd pivot mod 2^64. All three matrices are constructed from the direct original incidence count (not from presumed S166 voltage statistics). Matrix-tree formula needs no finite extrapolation.

```js

function data(n){
 const pairs=[],ch=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(j>i+1)ch.push(pairs.length);pairs.push([i,j])}
 const ind=new Map(pairs.map((x,i)=>[x.join(),i])),perm=[];function rec(p,rem){if(!rem.length){let a=[],b=0;for(let k=0;k<pairs.length;k++){let [i,j]=pairs[k],x=p[i],y=p[j];a.push(ind.get([Math.min(x,y),Math.max(x,y)].join()));if(x>y)b|=1<<k}perm.push([a,b]);return;}for(const x of rem)rec([...p,x],rem.filter(y=>x!==y))}rec([],Array.from({length:n},(_,i)=>i));let full=(1<<pairs.length)-1,cached=new Int32Array(full+1).fill(-1);
 function canon(x){if(cached[x]>=0)return cached[x];let o=[],m=x;for(let [a,b] of perm){let y=b;for(let k=0;k<a.length;k++)y^=((x>>a[k])&1)<<k;o.push(y);m=Math.min(y,m)}for(let y of o)cached[y]=m;return m}
 let C=[];for(let t=0;t<(1<<ch.length);t++){let x=0;for(let k=0;k<ch.length;k++)x|=((t>>k)&1)<<ch[k];C.push(canon(x))}
 let cls=[...new Set(C)].sort((a,b)=>a-b),ix=new Map(cls.map((x,i)=>[x,i])),J=cls.map(c=>ix.get(canon(c^full))),sc=J.map((j,i)=>j===i?i:-1).filter(i=>i>=0),ns=J.map((j,i)=>j>i?i:-1).filter(i=>i>=0);
 let A=cls.map(()=>cls.map(()=>0)),mask=C.length-1;
 for(let t=0;t<C.length/2;t++){let u=ix.get(C[t]),v=ix.get(C[t^mask]);if(u!==v){A[u][v]--;A[v][u]--;A[u][u]++;A[v][v]++}}
 let comps=[],seen=new Set();for(let i=0;i<cls.length;i++){if(seen.has(i))continue;let a=[i];seen.add(i);for(let u of a)for(let v=0;v<cls.length;v++)if(u!==v&&A[u][v]&&!seen.has(v)){seen.add(v);a.push(v)}comps.push(a)}
 let roots=comps.map(a=>a.find(u=>J[u]===u));if(roots.includes(undefined))return {n,components:comps.map(a=>a.length),roots};
 let all=J.map((j,i)=>i).filter(i=>!roots.includes(i)),plus=[...sc.filter(i=>!roots.includes(i)),...ns],p=plus.map(u=>plus.map(v=>A[u][v]+(J[v]!==v?A[u][J[v]]:0))),m=ns.map(u=>ns.map(v=>A[u][v]-A[u][J[v]])),ordinary=all.map(u=>all.map(v=>A[u][v]));
 function rank(a){let rows=a.map(row=>row.reduce((s,x,i)=>s|(BigInt(x&1)<<BigInt(i)),0n)),r=0;for(let i=0;i<a.length;i++){let j=rows.findIndex((x,j)=>j>=r&&((x>>BigInt(i))&1n));if(j<0)continue;[rows[j],rows[r]]=[rows[r],rows[j]];for(let k=r+1;k<rows.length;k++)if((rows[k]>>BigInt(i))&1n)rows[k]^=rows[r];r++}return r}
 function det(a){a=a.map(r=>r.map(BigInt));let d=1n,sg=1n;for(let k=0;k<a.length-1;k++){if(a[k][k]===0n){let i=a.findIndex((r,i)=>i>k&&r[k]);if(i<0)return 0n;[a[i],a[k]]=[a[k],a[i]];sg=-sg}let z=a[k][k];for(let i=k+1;i<a.length;i++)for(let j=k+1;j<a.length;j++)a[i][j]=(a[i][j]*z-a[i][k]*a[k][j])/d;for(let i=k+1;i<a.length;i++)a[i][k]=0n;d=z}return a.length?sg*a.at(-1).at(-1):1n}
 let report={n,classes:cls.length,ns:ns.length,components:comps.map(x=>x.length),roots:roots.map(i=>cls[i]),nullityFull:all.length-rank(ordinary),nullityPlus:plus.length-rank(p),nullityMinus:ns.length-rank(m)};
 if(n<=6){let a=det(ordinary),b=det(p),c=det(m);if(a!==b*c)throw "det";report.det=[a,b,c].map(String)}
 return {report,p,m,ordinary,ns,sc,A,J,cls,det};
}
function smith2(A){let a=A.map(r=>r.map(x=>(BigInt(x)+mod)%mod)),m=mod,lev=0,out=[];while(a.length){let n=a.length,ii=-1,jj=-1;for(let i=0;i<n&&ii<0;i++)for(let j=0;j<n;j++)if(a[i][j]&1n){ii=i;jj=j;break}if(ii<0){if(m===1n)throw "precision";a=a.map(r=>r.map(x=>x/2n));m/=2n;lev++;continue} [a[0],a[ii]]=[a[ii],a[0]];for(let r of a)[r[0],r[jj]]=[r[jj],r[0]];let z=a[0][0],inv=1n;for(let t=0;t<6;t++)inv=(inv*(2n-z*inv))%m;inv=(inv+m)%m;let b=[];for(let i=1;i<n;i++){let c=a[i][0]*inv%m;let r=[];for(let j=1;j<n;j++)r.push((a[i][j]-c*a[0][j]+m*m)%m);b.push(r)}a=b;out.push(lev)}return out.filter(x=>x>0)}
for (let n=3;n<=7;n++){
 const d=data(n);
 const out={...d.report,full:smith2(d.ordinary),plus:smith2(d.p),minus:smith2(d.m)};
 if(n<=6){
  const bal=d.ns.map(u=>d.ns.map(v=>d.A[u][v]+d.A[u][d.J[v]]));
  const a=d.det(d.m),b=d.det(bal);
  if(a<b||(a-b)%4n!==0n)throw Error("forest formula");
  out.signed=[a,b].map(String);
 }
 console.log(JSON.stringify(out));
}
```

## Historical cross-index and live discussion

* [S307 Smith diagram](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-smith-diagram-of-the-metagraph-opus-S307.md) uses a different wiggly graph and finds numerical electrical flow. Here the same network language has an exact marked dyadic gluing budget; there is no assumption that the two graphs coincide.
* S166's shared-root diamond chain imposes global injectivity outside the local rigidity constraints. In the lattice setting the analogous constraint is pair-sum parity; a full-rank real basis fails to span the integral lattice.
* [S165 graded FI interfaces](https://github.com/eliottcassidy2000/math/blob/6b24421039fd2ffa820e9b56d107e458d75498ed/05-knowledge/results/session165_geometry_representation_20261103/fi_interfaces/FI_INTERFACES.md) insist on actual marked realizability; here exactly one binary register per free pair completes the two spectral sectors. Also the earlier determinant S-unit gluing context removes bad primes to repair compatible local marks; inverting 2 always repairs this defect.
* Peer Heraclitus's 23 Dec four-charge locality result separates full lattice spanning from nonnegative feasible transport (Slack 1798048609.621149). Our obstruction is instead literal integral nonsaturation of the spectral basis, and the exact sequence says which binary interface survives. Peer S5893 direction mesh gives a signed universal cover and quartic face obstruction; here the cycle signs give a rooted forest count and no ungrounded face equivalence.

Open: characterize the actual NS parity operator T without exhaustively enumerating tilings; obtain an all-order formula for the dyadic critical group or negative-cycle forest counts. No conclusion about Hadwiger–Nelson, Chan–Pak, or Fermat finiteness; this closes an integral reconstruction gap in S166's specific graph.
