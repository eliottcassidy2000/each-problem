# S145: pooled-parity attachment carrier exact minimum through order nine

**Independent recovery of finite-exact results, with a degree-saturation formulation.** S145 stopped at six vertices. The immediately following archival [S146](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S146.md), read in the next chronological pass, already established these ranks, and also the order-ten minimum 345106. Thus the numerical ranks below are corroboration, not novel priority; the all-degree-profile formulation motivates the S146 extension. At n=7,8,9 it is exactly **2668, 13028, 65908** respectively (one fewer varying coordinates for normalized laws). No global all-order independence assertion follows.

Source [S145 pooled carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session145_endpoint_fence_ramsey_20261103/carrier/POOLED_PARITY_CARRIER.md), [independent audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session145_endpoint_fence_ramsey_20261103/carrier/independent/AUDIT.md). Its upper bound is the signed linear-forest parity carrier. A coordinate specifies isolated labels S, degree-two interior labels U, endpoint matching P on 2r other labels, and number-of-interiors parity vector ε. For t=|U|, feasible parities have weight ≤t and weight congruent to t mod2.

## 1. Saturation gives an exact triangular rank reduction (every n)

For each desired old degree profile D (degrees 0,1,2), attach a private two-leaf fork at every degree-zero label, no exterior edge at every degree-two label, and one exterior chain incident to every degree-one label. Endpoints can be connected in pairs by a partial matching Q, each connection implemented by a path with fresh interior labels (length 2 or 3 to achieve prescribed parity). Unmatched endpoints get private arms to distinct fresh leaves, length 1 or 2. All new labels are used, with no shared fresh labels outside the intended paths.

If an old forest F contributes to the Hamilton polynomial coefficient of F union exterior G, every old vertex has degree at most two, hence deg_F(v)≤D(v) for every v. In particular all old forests with strictly more edges than D are annihilated, and at equal edge count only the *same* degree profile can contribute.

Within the diagonal profile block the only remaining tests are:
- P union Q has no alternating cycle (including a shared P,Q edge, because the physical expanded paths form a cycle).
- Each alternating open path, after including its leaf arms, has even total edge parity.
- Its sign is the product of reversal signs: an old P edge traversed backward contributes (−1)^(1+ε), relative to its canonical signed monomial. Every outer chain can also be viewed in a chosen direction and contributes (−1)^length on reversal. The product of changes from canonical individual exterior edge variables to those chosen orientations is a **row-only** gauge.
- The number of full connected components and number of nontrivial components are fixed in the block for a given G: all old vertices degree two; all leaves are fresh, in a fixed count, with all other new vertices degree two. Thus the Hamilton coefficient's factorial and powers-of-two multiplier is constant and nonzero there. The forks at S have even edge count and fixed sign. They may be suppressed in the block calculation.

Consequently a normalized diagonal-block row has entries 0 or ±1 and needs only the 2r endpoints, not the old vertex count. The component indicator is exactly S145's matching-loop observer with open ends and specified parity. This is stronger than pairwise distinguishability: if every *nonempty* block has full column rank over Q, choose square independent rows in each block and order profiles by total old degree. The resulting rational coefficient matrix is block triangular with invertible diagonal blocks, so the entire carrier is observable. The old Boolean interpolation identity turns each coefficient query into a signed rational combination of genuine fixed attachment mean responses; no extra response operation is assumed.

The all-isolate block r=0 has one column and is read by the private two-leaf forks (for n=0 use H_0=1). Any relabeling of a fixed profile transports block coordinates with known nonzero sign changes, so only (r,t) matters.

## 2. Exact finite block certificate

Here are ranks over F_101 of the ±1 diagonal block matrices, with rows taken from all partial matchings Q and all chain parity assignments. We greedily stopped once full rank was obtained. We need only r≤4 at n≤9.

| r | t | columns | rank | rows tried before full rank |
|---:|---:|---:|---:|---:|
|1|0,2,4,6|1|1|2 each|
|1|1,3,5,7|1|1|1 each|
|2|0|3|3|20|
|2|1,3,5|6|6|26 each|
|2|2,4|6|6|25 each|
|3|0|15|15|220|
|3|1|45|45|394|
|3|2|60|60|469|
|3|3|60|60|470|
|4|0|105|105|3756|
|4|1|420|420|9322|

For every n≤9, all feasible r,t appear in this table or r=0. Nonzero rank determinants modulo 101 of the integer-normalized blocks prove rational independence. There is no need to build the full 65,908 by 65,908 matrix or rely on numerical floating-point rank. The row-normalization factorial might itself be divisible by 101 at very large n; that is immaterial, because we establish independence of normalized rational rows, not reduction of the original unnormalized coefficient matrix.

Together with S145's all-order dimension formula, this yields exact minimum dimensions from n=0 to 9:
`1,1,2,7,28,126,571,2668,13028,65908`.
The normalized source-law dimensions at n=7,8,9 are 2667,13027,65907. At n=10 the r=5,t=0 block first needs attention; r=4,t=2 also was not completed here. The new reduction applies at higher n, but not a proof of their ranks.

## 3. Exact replay code (JavaScript)

The selected row counts depend on the deterministic matching enumeration order below.

```js
function matchings(v,partial=false){
  if(!v.length)return [[]];
  let [a,...s]=v,out=[];
  if(partial)for(let Q of matchings(s,true))out.push(Q);
  for(let i=0;i<s.length;i++)for(let Q of matchings(s.filter((_,j)=>i!==j),partial))
    out.push([[a,s[i]],...Q]);
  return out;
}
function pop(x){let n=0;while(x){n+=x&1;x>>=1}return n}
function block(r,t,p=101){let E=2*r,v=Array.from({length:E},(_,i)=>i),Ps=matchings(v),Qs=matchings(v,true),cols=Ps.flatMap(P=>Array.from({length:1<<r},(_,m)=>m).filter(m=>pop(m)<=t&&pop(m)%2===t%2).map(m=>({P,m})));let n=cols.length,basis=Array(n),rank=0,tries=0;
function evalRow(Q,b){let matched=new Set(Q.flat()),G=Q.map(([u,v],i)=>[u,v,(b>>i)&1]);let z=Q.length;for(let u=0;u<E;u++)if(!matched.has(u))G.push([u,E+u,(b>>z++)&1]);return cols.map(({P,m})=>{let adj=Array.from({length:2*E},()=>[]);function edge(u,v,l){adj[u].push([v,l,1]);adj[v].push([u,l,l?-1:1])}for(let i=0;i<P.length;i++)edge(P[i][0],P[i][1],1^((m>>i)&1));for(let [u,v,l] of G)edge(u,v,l);let seen=new Set(),sg=1;for(let u=E;u<2*E;u++)if(adj[u].length&&!seen.has(u)){let cur=u,prev=-1,par=0,s=1;while(!seen.has(cur)){seen.add(cur);let next=adj[cur].find(e=>e[0]!==prev);if(!next)break;let [w,l,a]=next;par^=l;s*=a;prev=cur;cur=w}if(par)return 0;sg*=s}for(let u=0;u<E;u++)if(!seen.has(u))return 0;return sg===1?1:p-1})}
let selected=[];
for(let Q of Qs){for(let b=0;b<(1<<(E-Q.length));b++){let row=evalRow(Q,b);tries++;for(let i=0;i<n;i++)if(row[i]){if(basis[i]){let c=row[i];for(let j=i;j<n;j++)row[j]=(row[j]-c*basis[i][j]+p*p)%p}else{let inv=1;while(inv*row[i]%p!=1)inv++;for(let j=i;j<n;j++)row[j]=row[j]*inv%p;basis[i]=row;rank++;selected.push([Q,b]);break}}if(rank==n)return {r,t,n,rank,tries,selected}}}
return {r,t,n,rank,tries,selected}}
for(let r=1;r<=4;r++)for(let t=0;t<=9-2*r;t++){
  const a=block(r,t);
  if(a.rank!==a.n)throw Error("rank failure "+JSON.stringify([r,t,a.rank,a.n]));
  console.log(r,t,a.n,a.rank,a.tries);
}
```

All table entries were executed in exact small integer arithmetic (no floating-point rank tolerance; values in modular operations remain exactly representable). The block proof, rather than a sampled full response matrix, is the important new step.

## 4. Connections and boundaries

Three inherited S145 lenses: endpoint-only cactus versus theta gluing (joint closure changes feasibility), the matching-closure loop polynomial z(z+2)... (actual alternating cycles), and Paley-11's 1729 endpoint-channel sum (named arc count is 17290, a distinct read). The first dictates saturation, the second supplies the cycle-zero invariant, and the third explains why the read must retain named endpoint information. Peer S120's original-coordinate rankwidth/cross-wire bound is another exact example where a block's actual interface cost, not the aggregate support count, matters. The present diagonal-block independence is a finite exact rational linear resource theorem, not a bit-complexity bound for all arbitrary circuits, a knot invariant, a fence optimum, or an unrestricted Ramsey bound.
