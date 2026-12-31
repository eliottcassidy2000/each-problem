# S628 transfer 2031 — Hamiltonian cycles and an exponential two-contact transfer for the infinite Moser slabs

Actual source [THM-408, S628](https://github.com/eliottcassidy2000/math/commit/ce8880f63b9f23f2c578979b2871ce20b62bc493): theorem, certifier, output and reflection read. Its two infinite Moser unit-spine families are P_m^+ with 8m+6 points and P_m^- with 8m+5. Here they both admit a stronger all-order cycle certificate: exact enumeration of Hamilton cycles using **exactly two unit edges across each consecutive layer cut**, with exponential growth. This distinct restricted cycle class is not monotone Hamilton paths or the total Hamilton cycle count.

## 1. Actual local geometry

Use the archived plus layer order, numbered 0..7, at first coordinate a:
```
(a,1,1,-1),(a,1,0,-1),(a,1,0,0),(a,1,1,0),
(a,0,1,0),(a,0,0,0),(a,0,0,-1),(a,0,1,-1).
```
Minus layers are the same translated in c by −1, and the caps are respectively the first six or first five sites. Consequently both share identical full-layer adjacency A and lower-to-upper seam adjacency B, given below. These follow by literal differences into the complete 18-vector unit shell. No nonconsecutive layer edge is possible: a vector with first-coordinate magnitude≥2 has third-coordinate magnitude≥2, impossible between these slabs. Each full layer has 14 edges and each full seam 13.

```
A=[[0,1,1,1,0,0,0,1],[1,0,1,0,0,0,1,0],[1,1,0,1,0,1,0,0],[1,0,1,0,1,0,0,0],[0,0,0,1,0,1,0,1],[0,0,1,0,1,0,1,1],[0,1,0,0,0,1,0,1],[1,0,0,0,1,1,1,0]]
B=[[1,0,0,0,0,0,0,1],[0,1,0,0,0,0,1,0],[0,0,1,0,0,1,0,0],[0,0,0,1,1,0,0,0],[0,1,0,0,1,0,0,0],[0,0,0,0,0,1,0,0],[0,0,0,0,0,0,1,0],[0,0,0,0,0,0,0,1]]
```

The state is an unordered pair of distinct endpoints u<v in the most recently added layer, with an accumulated spanning unit path through the entire processed block. There are 28 states. Let p_S(a,b) count ordered Hamilton paths in the induced full-layer graph A[S], starting at a, ending at b. In a singleton p=1 and the endpoints coincide; all other impossible entries zero.

## 2. Exact cycle count

Let c_uv=p_cap(u,v), zero if either vertex off cap. Define a nonnegative integer matrix T and column h by
```
T_(uv,cd)=Σ_(a≠b) B[u,a]B[v,b] Σ_(∅≠S⊊[8])
 [p_S(a,c)p_[8]\\S(b,d)+p_S(a,d)p_[8]\\S(b,c)],
h_uv=Σ_(a≠b) B[u,a]B[v,b] p_[8](a,b).
```

Then for m≥1 the number of undirected Hamilton cycles with exactly two crossings per seam is
```
C_m = c T^(m−1) h.
```

Proof. Restrict such a cycle to the cap and any proper lower prefix. Exactly two edges leave it, so the restricted graph is one spanning path, since a disjoint interior cycle would contradict the single global Hamilton cycle. Its two endpoints lie in the newest lower layer. Adding a nonfinal full layer chooses the two crossing edges from u,v (name u<v to avoid double counting), landing at different a,b, and two disjoint spanning paths in that layer, one growing each old endpoint. Their other endpoints are the new c,d, with either assignment allowed. An endpoint that is both an incoming and outgoing site accounts for a singleton extension, which the formula admits. Distinct landing vertices are necessary because this is a proper prefix whose two new endpoints are distinct; more formally, if both crossings met the same new vertex, they would close an isolated cycle of the previous prefix plus that one vertex, impossible with the other sites still unused. All choices reconstruct the old path and the two upper paths from the final cycle restriction, and no reversal duplication survives sorting the lower endpoint pair. At the final full layer, instead of growing two paths, use one spanning path from a to b to close the old lower path. The last path must visit every node of the layer. This is exactly h. Reversing a cycle changes none of these recorded undirected choices. Conversely these transitions assemble a single Hamilton cycle with the required cuts.

The m=0 plus cap has one Hamilton cycle; the minus cap has none (its last site is a leaf). For m≥1 both have many cycles:
| m | minus cap (8m+5) | plus cap (8m+6) |
|---:|---:|---:|
|1|84|176|
|2|15356|33010|
|3|2905804|6229600|
|4|547870084|1174589638|
|5|103310048020|221493006540|
|6|19480965425804|41766290610310|
|7|3673475872154252|7875768439418792|
|8|692698279129987556|1485114074776757638|

In particular at 21 and 22 points the archived exact/near-exact slabs have respectively 15,356 and 33,010 such cycles. Thus a cycle (not only a spine) persists for these entire infinite slab families. These are restricted cycles: independent direct enumeration at m1 gives 692 total undirected Hamilton cycles on cap5 and 1,348 on cap6, of which 84 and 176 cross the unique cut exactly twice.

## 3. Exact growth constant

The actual transfer T has 761 positive entries of 784, and T² is strictly positive. Thus by Perron–Frobenius it is primitive: the two nonzero nonnegative cap vectors and positive h give C_m∼K_±λ^m with positive K_±. The exact λ is the spectral radius of the 28×28 integer matrix defined above.

A positive integer power certificate with v=T³⁰ 1 gives Collatz–Wielandt bounds min_i(Tv)_i/v_i≤λ≤max_i(Tv)_i/v_i. Literal integer comparisons at denominator 10¹⁰ give
```
188.5675216320 ≤ λ ≤ 188.5675216321.
```
Hence the exponential base per physical site for this restricted cycle family is λ^(1/8)≈1.925011648, the same for both caps. The characteristic polynomial of T yields an exact order-at-most-28 linear recurrence by Cayley–Hamilton; no fitted extrapolation. This is a lower growth bound for the full cycle count, not a claim of equality or global planar edge extremality.

## Reproducible exact finite transfer and bracket

```js
const A=[[0,1,1,1,0,0,0,1],[1,0,1,0,0,0,1,0],[1,1,0,1,0,1,0,0],[1,0,1,0,1,0,0,0],[0,0,0,1,0,1,0,1],[0,0,1,0,1,0,1,1],[0,1,0,0,0,1,0,1],[1,0,0,0,1,1,1,0]], B=[[1,0,0,0,0,0,0,1],[0,1,0,0,0,0,1,0],[0,0,1,0,0,1,0,0],[0,0,0,1,1,0,0,0],[0,1,0,0,1,0,0,0],[0,0,0,0,0,1,0,0],[0,0,0,0,0,0,1,0],[0,0,0,0,0,0,0,1]];
const P=Array.from({length:256},()=>Array.from({length:8},()=>Array(8).fill(0)));
for(let a=0;a<8;a++)P[1<<a][a][a]=1;
for(let S=1;S<256;S++)for(let a=0;a<8;a++)for(let b=0;b<8;b++){
 let c=P[S][a][b];if(!c)continue;
 for(let j=0;j<8;j++)if(A[b][j]&&!(S>>j&1))P[S|1<<j][a][j]+=c;
}
const pairs=[];for(let u=0;u<8;u++)for(let v=u+1;v<8;v++)pairs.push([u,v]);
let T=pairs.map(([u,v])=>pairs.map(([c,d])=>{
 let s=0;for(let a=0;a<8;a++)if(B[u][a])for(let b=0;b<8;b++)if(a!==b&&B[v][b])
 for(let S=1;S<255;S++)s+=P[S][a][c]*P[255^S][b][d]+P[S][a][d]*P[255^S][b][c];return s;
}));
let h=pairs.map(([u,v])=>{let s=0;for(let a=0;a<8;a++)if(B[u][a])for(let b=0;b<8;b++)if(a!==b&&B[v][b])s+=P[255][a][b];return s;});
let dot=(a,b)=>a.reduce((s,x,i)=>s+x*BigInt(b[i]),0n);
for(let cap of [31,63]){let v=pairs.map(([u,w])=>BigInt(P[cap][u][w])),out=[];
 for(let m=1;m<=8;m++){out.push(dot(v,h).toString());v=pairs.map((_,j)=>dot(v,T.map(r=>r[j])));}
 console.log(out);
}
let positives=T.flat().filter(x=>x>0).length;
if(!T.every((r,i)=>T.every((_,j)=>r.some((x,k)=>x&&T[k][j]))))throw Error("not primitive");
let v=T.map(()=>1n),mul=v=>T.map(r=>dot(v,r)),Q=10n**10n;
for(let k=0;k<30;k++)v=mul(v);
let w=mul(v),lo=w.map((x,i)=>x*Q/v[i]).reduce((a,b)=>a<b?a:b),hi=w.map((x,i)=>(x*Q+v[i]-1n)/v[i]).reduce((a,b)=>a>b?a:b);
console.log(positives,String(lo),String(hi));
```

Three archive lenses: [two-port second-color transfer](https://github.com/eliottcassidy2000/math/commit/8cf69ac9be3d05b4a80f8342a5a5f4ab2df5b2b6), [transitive seam-gadget matrices](https://github.com/eliottcassidy2000/math/commit/4b0b0c740be0d958e92ea294a367481d6dafac02), [Joukowski–Perron bridge](https://github.com/eliottcassidy2000/math/commit/d8789320f6aa717a932c1a566152994bca53af16). Gauss's [minimal four-direction monotone spine mask](https://github.com/eliottcassidy2000/each-problem/commit/1becd3b8cacfc57d2f1afda8f1e5247fc3149433) uses one crossing per cut of an open path. This new transfer uses two crossings and positive cycle closure, not a change in the claimed edge optimum.

Independent audit reproduced the geometric adjacency, exact two-path transfer, both sequences through six layers, strict positivity of T², and the sharper integer power bracket 188.567521632074 ≤ λ ≤ 188.567521632075 using T^50 1.
