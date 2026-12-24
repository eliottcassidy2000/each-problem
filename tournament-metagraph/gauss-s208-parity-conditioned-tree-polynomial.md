# S208 extension: exact parity-conditioned weighted spanning-tree polynomial

Status: finite-exact proof and complete integer certificate on the actual **labelled path-preserving complement** metagraph of order four, not the arc-flip graph or class-line quotient.

Source: [S208 core geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session208/core-geometry/PROOF.md), [native capacity parity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session208/native-capacity-parity/PROOF.md), [square bounds](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session208/square-bounds/PROOF.md). Earlier [reflection-paired colour tree polynomial](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_network_invariants_20261021/PROOF.md) concerns a different quotient and is inspiration only.

The source proves the minimum number of odd fundamental-cut loads among spanning trees is 40. We count all minimizers and show that a positive scalar two-colour spanning-tree measure can never concentrate on them, even in the limit.

## Minimum parity forests are precisely two cube matchings

There are 24 transitive leaves, 16 vertices of degree 3, and 24 vertices of degree 5. The 40 leaf/degree-3 vertices are independent; each high vertex has one leaf neighbor. Deleting the leaves leaves two once-subdivided cubes (48 A edges), with six disjoint squares (24 B edges) on the 24 subdivision midpoints.

For original unit capacities, the odd-load edges in a tree are exactly its unique V-join J, since each vertex has odd original degree. If |J|=40, each low or leaf vertex needs at least one incident edge; independence forces exactly one at each of these 40 vertices, and no B edges. Every leaf edge is mandatory. At each high vertex the remaining selected A edges therefore have even count (zero or two). Thus the selected A edges are pairs of edges through a midpoint, and the suppressed cube matching covers all eight low vertices in each cube. Conversely any pair of cube perfect matchings gives a 40-edge odd forest J. A cube has nine perfect matchings, so there are exactly **81** minimal J. Every extension to a spanning tree has this J as its unique odd forest. Distinct J have disjoint extension families. This proves the counting method and not merely existence.

## Weighted polynomial and sharp negative selection result

Assign A edges weight 1, B edges weight x>0, and leaves weight 1 for the tree probability; this weighting does not change the **original unit-capacity** odd-load observable. Let P(x)=sum over all trees x^b and Q(x)=sum over the trees with 40 odd loads x^b. Here b is the selected B-edge count. Both degrees at most 18 (each square contributes at most 3), with b at least 1 because the A subgraph has two components.

Contract each forest J and use the matrix-tree determinant with parallel-edge multiplicity. Every extension contributes once, and the contracted J itself has weight 1. Thus Q is the sum over the 81 contracted-tree determinants. P is the core determinant. Exact coefficients in ascending b=1 through18 (P divided by 3623878656, Q by 6144):
```
P: 1 37 637 6773 49781 268229 1096393 3470257 8605147 16802019 25818183 31028751 28797687 20201319 10342323 3641355 787320 78732
Q: 389376 8945664 94794752 614883328 2732198528 8818511936 21390939936 39797510152 57445568743 64646636702 56673417336 38455997400 19937487912 7727978016 2161943552 411271104 47503232 2509056
```
Every ratio q_b/p_b is strictly decreasing (17 exact integer cross-products in replay). Therefore Q(x)/P(x) is a strictly decreasing function of x>0: differentiate with respect to log x to obtain the covariance of b with q_b/p_b under weights p_b x^b/P(x), which is negative for a strictly decreasing function on a full support. Its exact supremum as x tends to zero is **169/256**. Even conditioning on the smallest possible B count does not guarantee minimum parity; the best limiting two-colour Gibbs ensemble fails with probability 87/256. Arbitrary distributions over trees can of course attain the minimum with probability one.

In the uniform tree measure x=1:
- all spanning trees = 547187354725515264;
- minimum-parity trees = 1972030382438400;
- fraction = 106989495575/29686813949952, about 0.360394 percent.
- The minimum forests' extension counts form this histogram (extension count : number of forests): 22649241600000:3, 23914060185600:24, 23924496960000:12, 24571330560000:24, 25165824000000:6, 25195364352000:12.

Neither the exact distance nor congestion minimax optimum from S208 follows. This is a sharp statement about weighted random tree selection with the specified two colours. The ratio is not a graph-isomorphism invariant of a merged metagraph.

## Replay (standalone JavaScript, exact integer arithmetic)

Enumerate all 24 Hamilton words and all compatible six-bit orientations, preserving the three path arcs and complementing the other three. Compute every contracted-tree determinant by Bareiss, interpolate via integer forward differences (known degree at most18), then check the monotonicity exactly.

```js
const perms=a=>a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[x,...p])):[[]];
const pairs=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)pairs.push([i,j]);
const E=[],adj=Array.from({length:64},()=>[]);
for(const p of perms([0,1,2,3])){
 let m=0,o=0;
 for(let i=0;i<3;i++){let a=p[i],b=p[i+1],k=pairs.findIndex(([x,y])=>x===Math.min(a,b)&&y===Math.max(a,b));m|=1<<k;if(a<b)o|=1<<k;}
 for(let t=0;t<64;t++)if((t&m)===o){const u=t^(63^m);if(t<u){E.push([t,u]);adj[t].push(u);adj[u].push(t)}}
}
const cls=d=>adj.map((a,i)=>a.length===d?i:-1).filter(x=>x>=0);
const low=cls(3),hi=cls(5),leaf=cls(1),lo=new Set(low),v=low.concat(hi);
if(E.length!==96||low.length!==16||hi.length!==24||leaf.length!==24)throw Error('graph');
const core=E.filter(([a,b])=>!leaf.includes(a)&&!leaf.includes(b));
const mat=hi.map(h=>[h,...adj[h].filter(x=>lo.has(x))]);
const pick=(un,a=[])=>!un.length?[a]:mat.filter(([h,u,v])=>(u===un[0]&&un.includes(v))||(v===un[0]&&un.includes(u))).flatMap(([h,u,v])=>pick(un.filter(x=>x!==u&&x!==v),[...a,h]));
const M=pick(low);if(M.length!==81)throw Error('matchings');
function det(A){
 A=A.map(r=>r.map(BigInt));let d=1n,sg=1n;
 for(let k=0;k<A.length-1;k++){
  let r=k;while(r<A.length&&!A[r][k])r++;
  if(r===A.length)return 0n;
  if(r!==k){[A[r],A[k]]=[A[k],A[r]];sg=-sg}
  const q=A[k][k];
  for(let i=k+1;i<A.length;i++){for(let j=k+1;j<A.length;j++)A[i][j]=(q*A[i][j]-A[i][k]*A[k][j])/d;A[i][k]=0n}
  d=q;
 }
 return sg*(A.at(-1)?.at(-1)??1n);
}
function tau(V,edges){
 const idx=new Map(V.map((v,i)=>[v,i])),L=V.map(()=>V.map(()=>0));
 for(const [a,b,w] of edges){let u=idx.get(a),v=idx.get(b);if(u===v)continue;L[u][u]+=w;L[v][v]+=w;L[u][v]-=w;L[v][u]-=w}
 return det(L.slice(1).map(r=>r.slice(1)));
}
const vals=[],mins=[],hist={};
for(let t=0;t<=19;t++){
 const edge=core.map(([a,b])=>[a,b,lo.has(a)||lo.has(b)?1:t]);
 vals.push(tau(v,edge));let s=0n;
 for(const ms of M){
  const f=new Map();for(const h of ms)for(const l of adj[h].filter(x=>lo.has(x)))f.set(l,h);
  const y=tau(hi,edge.map(([a,b,w])=>[f.get(a)??a,f.get(b)??b,w]));s+=y;
  if(t===1)hist[y]=(hist[y]||0)+1;
 }
 mins.push(s);
}
function interpolate(vals){
 let out=Array(vals.length).fill(0n),bas=[1n],d=1n,row=vals.slice();
 for(let k=0;k<vals.length;k++){
  if(row[0]%d!==0n)throw Error('fraction');const c=row[0]/d;
  for(let i=0;i<bas.length;i++)out[i]+=c*bas[i];
  row=row.slice(1).map((x,j)=>x-row[j]);
  const b=Array(bas.length+1).fill(0n);
  for(let i=0;i<bas.length;i++){b[i]-=BigInt(k)*bas[i];b[i+1]+=bas[i]}
  bas=b;d*=BigInt(k+1);
 }
 return out;
}
const P=interpolate(vals),Q=interpolate(mins);
if(P[0]||Q[0]||P[19]||Q[19])throw Error('degree');
for(let b=1;b<=17;b++)if(Q[b]*P[b+1]<=Q[b+1]*P[b])throw Error('monotonicity');
if(256n*Q[1]!==169n*P[1])throw Error('supremum');
console.log(P.map(String),Q.map(String),hist,vals[1].toString(),mins[1].toString());
```

## Cross-session interpretation

Littlewood's 101 pointwise-bank symmetry restriction separates an aggregate from actual affine symmetry (each-problem 4bce6c20e6d421da6f2bc8aefff6a9f02bc15787). Here all weighted tree degrees retain the same odd parity, but a global symmetric Gibbs weight cannot isolate the genuine pair-of-matchings witness. This is a finite structural obstruction to one specific symmetric sampling scheme, not a general spanning-tree approximation obstruction. The old blue/black reflection polynomial, the square ports, and the V-join parity forest are three distinct interfaces; retaining the last one is essential for this optimization.
