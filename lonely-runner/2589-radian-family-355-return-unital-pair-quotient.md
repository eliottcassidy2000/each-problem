# Transfer 2589 — Sharp 22→355 radian-return horizon and the 28→14 unital pairing tariff

S137 actual [script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_pi_unital_flower_carriers_codex_s137.py), [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_pi_unital_flower_carriers_codex_s137.out), [reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc14-pi-unital-flower-carriers-codex-s137.md). The source's unit-radian and full-circle distinction is correct. The two new results are about explicit quotient geometry, not an identity between a transcendental approximation and a finite design.

## 1. The exact 22-family lifetime ends at the 355th index

Let α=1/π, δ=α−7/22>0, D=22δ=22/π−7, and ε=355/π−113. Rigorous rational bounds
    333/106 < π < 355/113 < 22/7
give 0<ε<D. They can be certified by the alternating Machin series 16 arctan(1/5)−4 arctan(1/239); exact rational replay below.

In the **unwrapped angle mod one radian** (not the physical full-circle phase), order the first 22 residues φ_k=kα mod1, 0≤k<22, by their rational-grid addresses j=7k mod22. Since 7^−1=19 mod22 and kδ<1/22, this is their actual circular order. Adjacent k jumps are +19 three times and −3 nineteen times (including cyclic wrap). Their actual gaps are therefore
    g_long=1/22+19δ=17D−ε,
    g_short=1/22−3δ=16D−ε.
Subsequent visits to each residue family translate its first point by D on every 22-step layer.

For sixteen complete layers (indices 0,…,351), every family remains strictly before its following first-layer neighbor, as 15D<g_short. In layer 17 the first three extra points (indices 352,353,354) belong to the three long-gap families k=0,1,2, and still fit because 16D<g_long. The next point has index 355, belongs to the short-gap family k=3, and crosses its following neighbor (which is index 0, modulo one radian), since 16D>g_short. It arrives at φ_355=ε. Thus the 22-family noninterleaving horizon is **exactly through index 354**, and the first crossing is precisely the next familiar π-approximant index 355, not an unexplained visual resonance. This refers to ordered family clusters defined by the original rational-grid order; it is not a claim of exact equality of angles.

For the 355 points 0,…,354, the gap inventory is exactly
    333 gaps D, and 22 gaps D−ε.
Indeed there are 330 internal layer gaps plus three extra, while every inter-family gap now equals D−ε. Adding index355 splits the first D gap after zero into ε and D−ε, giving 332 gaps D, 23 gaps D−ε, and one tiny ε-gap. This is a two/three-gap phase law:
    355D−22ε=1.
The source's numerical 22-step drift is D≈0.002817496 and the next return ε≈0.000009595246. On the actual full circle the 22nd displacement from one turn is 22/π−2π≈0.719632 radians, not D. The circle rotation number is 1/(2π²); these family crossings live only in the specified unit-radian reduction. Since π is transcendental, neither rotation has an exact nonzero return.

## 2. An exact 28→14 pairing law in the order-three Hermitian unital

Construct the actual unital over F9 = F3[i]/(i²+1): take normalized projective triples satisfying Σ x_i^4=0; intersect all projective lines with this set and retain 4-point blocks. There are 28 points and 63 blocks, each pair on exactly one block and each point on 9 blocks. These constants and the unital measurement Smith form were previously audited [here](https://github.com/eliottcassidy2000/each-problem/commit/f6f18be7cd7ad5426bec1f05ca60ce7d836dcb68). We now pair the 28 points arbitrarily into 14 named pairs, and ask what the quotient actually measures.

For a block B and pair i let M_Bi count its members (0,1,2). Original incidence Gram is 8I+J; summing the two columns in each pair gives the exact weighted Gram
    M^T M=16 I_14+4 J_14.
The constant mode has eigenvalue72, all centered modes16. The quotient still has exact pair multiplicities four in the weighted sense; a binary incidence quotient need not retain that identity.

Write C_Bi=1[M_Bi>0]. Let b2 be the number of blocks wholly paired internally (two matching pairs), b1 the number with exactly one full pair, and b0 the number with none. Every matched pair belongs to one unique original block, so b1+2b2=14, b0=49+b2. The column sum of C is 17 for every pair.

For two distinct pair labels, their four cross-point pairs are each in a unique original block. If some block contains both full pairs, it accounts for all four cross-point incidences in one binary row. Otherwise at most one block can contain one full pair and a point from the other (two such blocks with opposite full pairs would share a cross-point pair and violate original pair uniqueness). Thus off-diagonal entries of C^T C are **only 1,3,4**, with exact counts
    count(1)=b2,
    count(3)=28−4b2,
    count(4)=63+3b2.
This supplies a tight labelled Gram correction for reducing the 28 unital points to 14 pair labels. The lost register is the full-pair mark in a size-three projected block, not a freely adjustable global scalar.

### Actual possible values of b2: 0,1,2,3,4,5,7 — never 6

The fully paired blocks are disjoint: if two share a point, they also share its mate and therefore coincide. Enumerate the actual 63 blocks of the Hermitian unital. There are exactly 441 six-block disjoint collections, and in **every** case their remaining four points form an original block. Thus if six blocks are wholly paired, the complementary block must be paired too (the remaining four points cannot be paired with any of the already paired 24). Consequently b2=6 is impossible. Every one of the other seven values is attained by the explicit matchings in the replay.

The same verification gives exactly 441/7=63 complete spreads (seven disjoint 4-blocks). More intrinsically each of the 63 external projective points X produces one spread: its six secant lines through X plus the polar line X^⊥ containing the four tangent contact points. The replay checks each external point has exactly those six secants and complementary polar block, and all 63 resulting spreads are distinct. The geometric relation follows from pair uniqueness and Hermitian polarity, with exhaustive census certifying that there are no other spreads at q=3. This is an actual finite pair-coverage result, not the earlier mnemonic 31=27+4.

## Exact replay (two independent pieces)

```js
// Pi bounds via rational alternating series.
const G=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a};
function F(p,q=1n){if(q<0n){p=-p;q=-q}let g=G(p,q);return [p/g,q/g]}
const addF=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],scale=(a,n)=>F(a[0]*BigInt(n),a[1]),sub=(a,b)=>addF(a,neg(b)),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
function arc(b,k){b=BigInt(b);let r=[0n,1n];for(let i=0;i<k;i++)r=addF(r,F(i%2?-1n:1n,BigInt(2*i+1)*b**BigInt(2*i+1)));let u=addF(r,F(k%2?-1n:1n,BigInt(2*k+1)*b**BigInt(2*k+1)));return cmp(r,u)<0n?[r,u]:[u,r]}
let [a,b]=arc(5,10),[c,d]=arc(239,4),lo=sub(scale(a,16),scale(d,4)),hi=sub(scale(b,16),scale(c,4));
if(cmp(lo,F(333n,106n))<=0n||cmp(hi,F(355n,113n))>=0n||cmp(hi,F(22n,7n))>=0n)throw Error("pi interval");
// GF9 projective unital.
const add=(x,y)=>(x%3+y%3)%3+3*((Math.floor(x/3)+Math.floor(y/3))%3);
const mul=(x,y)=>((x%3*(y%3)+2*Math.floor(x/3)*Math.floor(y/3))%3)+3*((x%3*Math.floor(y/3)+Math.floor(x/3)*(y%3))%3);
function pow(x,n){let r=1;while(n){if(n&1)r=mul(r,x);x=mul(x,x);n>>=1}return r}
let V=[];for(let x=0;x<9;x++)for(let y=0;y<9;y++)for(let z=0;z<9;z++){let a=[x,y,z];if(a.find(t=>t)===1)V.push(a)}
const dot=(a,b)=>a.reduce((s,x,j)=>add(s,mul(x,b[j])),0);
let P=V.filter(a=>a.reduce((s,x)=>add(s,pow(x,4)),0)===0),lines=V.map(a=>({a,B:P.map((p,i)=>dot(a,p)===0?i:-1).filter(i=>i>=0)})),sec=lines.filter(x=>x.B.length===4),blocks=sec.map(x=>x.B);
if(P.length!==28||blocks.length!==63)throw Error("design");
for(let i=0;i<28;i++)for(let j=i+1;j<28;j++)if(blocks.filter(b=>b.includes(i)&&b.includes(j)).length!==1)throw Error("pair");
const M=blocks.map(a=>a.reduce((s,v)=>s|1<<v,0)),set=new Set(M),full=(1<<28)-1;let cnt=[0,0,0,0,0,0,0],bad=0;
function go(i,d,m){cnt[d]++;if(d===6){if(!set.has(full^m))bad++;return}for(let j=i;j<M.length;j++)if(!(m&M[j]))go(j+1,d+1,m|M[j])}
go(0,0,0);if(bad!==0||JSON.stringify(cnt)!=="[1,63,945,4095,4221,1323,441]")throw Error("six-spreads");
let sp=new Set,isU=new Set(P.map(x=>x.join(",")));
for(let X of V)if(!isU.has(X.join(","))){let pencil=sec.map((x,i)=>dot(x.a,X)===0?i:-1).filter(i=>i>=0),polar=sec.findIndex(x=>x.B.every(i=>dot(X.map(y=>pow(y,3)),P[i])===0));
 if(pencil.length!==6||polar<0)throw Error("polar");
 let S=[...pencil,polar];if(new Set(S.flatMap(i=>sec[i].B)).size!==28)throw Error("spread");sp.add(S.sort((a,b)=>a-b).join(","))
}
if(sp.size!==63)throw Error("external spreads");
const witnesses=[{"k":0,"Q":[[11,4],[2,20],[15,13],[10,17],[6,16],[8,23],[1,18],[19,24],[3,22],[27,12],[7,25],[26,21],[0,5],[9,14]]},{"k":1,"Q":[[0,1],[2,3],[17,21],[4,19],[8,11],[15,16],[7,14],[27,24],[9,22],[25,10],[23,20],[5,6],[13,26],[12,18]]},{"k":2,"Q":[[0,1],[2,3],[4,5],[6,7],[26,12],[8,10],[20,11],[21,27],[17,19],[15,23],[25,16],[18,24],[9,14],[13,22]]},{"k":3,"Q":[[0,1],[2,3],[4,5],[6,7],[20,21],[26,27],[9,19],[18,22],[8,24],[15,10],[11,17],[25,12],[23,14],[16,13]]},{"k":4,"Q":[[0,1],[2,3],[4,5],[6,7],[20,21],[26,27],[8,13],[18,25],[12,23],[24,19],[22,14],[15,17],[10,9],[11,16]]},{"k":5,"Q":[[0,1],[2,3],[4,5],[6,7],[20,21],[26,27],[8,13],[18,25],[9,12],[19,24],[17,15],[10,11],[14,23],[16,22]]},{"k":7,"Q":[[0,1],[2,3],[4,5],[6,7],[20,21],[26,27],[8,13],[18,25],[9,12],[19,24],[10,15],[17,22],[11,14],[16,23]]}];
for(let {k,Q} of witnesses){
 if(Q.length!==14||new Set(Q.flat()).size!==28)throw Error("matching");
 let W=blocks.map(B=>Q.map(a=>a.filter(x=>B.includes(x)).length)),C=W.map(r=>r.map(x=>Math.min(1,x)));
 let b2=W.filter(r=>r.filter(x=>x===2).length===2).length,counts={1:0,3:0,4:0};if(b2!==k)throw Error("b2");
 for(let i=0;i<14;i++)for(let j=i;j<14;j++){let x=W.reduce((s,r)=>s+r[i]*r[j],0),y=C.reduce((s,r)=>s+r[i]*r[j],0);
 if(x!==(i===j?20:4))throw Error("weighted Gram");if(i===j){if(y!==17)throw Error("col sum")}else{if(!(y in counts))throw Error("binary Gram");counts[y]++}
 }
 if(counts[1]!==k||counts[3]!==28-4*k||counts[4]!==63+3*k)throw Error("distribution")
}
console.log({cnt,externalSpreads:sp.size,matchingTypes:witnesses.map(w=>w.k)});
```

Archive lenses: [prime-power reciprocal weights](https://github.com/eliottcassidy2000/math/commit/ac202c539b44085465e12651ca4128d2eab63ad2) distinguish the literal cycle clock, [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) keep paired physical labels, and [Frobenius rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249) motivates separating weighted from binary incidence. Neither the exact radian phase horizon nor the unital pairing result installs a geometric map from actual runner phases. They are rigorous separate transfer mechanisms, not a proof of LRC14 or a relation asserting π³=31.
