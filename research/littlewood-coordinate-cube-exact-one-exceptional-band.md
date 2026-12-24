# Exact one-exceptional anisotropy band on the complete-coordinate cube

Source: [December 22 sharp anisotropy threshold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_coordinate_cube_anisotropy_threshold/README.md). In that source the bad-head local Hall criterion proves the universal threshold, and an explicit top-minus-one switch proves sharpness. Its listed sharp-family gains were previously finite controls. The new theorem closes that family's exact optimum for every dimension, and one more exceptional multiplicity band.

Write m=n+1 (n>=2), common multiplicities a on n coordinates, and exceptional multiplicity b. Assume integers a>=n, b>=max(1,n-2). Use the archived support-invariant reduction to upward Boolean edges S->S+i of weight w(S+i)=product of multiplicities in the head. Let Good be the bank of edges whose head height has parity m, and Bad the other. Good is satisfiable (alternating vertex labels), and each bad edge conflicts only with good edges sharing a consecutive endpoint. The archive gives the total weight W and the Good weight G.

**Theorem.** The optimum number of saved nonzero marks is exactly
G + max(0, a^(n-1)*[(n-b)a - n(n-1)]).
Thus for b=n-1, the previous exhibited gain is the exact global optimum whenever positive, for all n. For b=n-2 (when positive) the gain threshold is a>n(n-1)/2. For b>=n there is no gain. No arbitrary anisotropic multiexception claim is made.

## Exact Hall defect rather than a guessed local switch

Let T be the support of all n common coordinates, omitting the exceptional one. It is a bad-head vertex. Let E* denote its n incoming bad edges, each of weight a^n, whose tails are P_j=T-j, j common. Its full Good neighborhood G* consists of
- the single outgoing edge from T to the full set, weight b a^n;
- all good edges entering the P_j, each of weight a^(n-1), n-1 distinct edges per j.

A crucial capacity separation: *all remaining Bad can be paid for by Good outside G**.* Indeed, for any other bad-head R, route its entire incoming bad weight |R|w(R) to outgoing Good at R, avoiding G*. Different heads use disjoint outgoing edges. If R contains the exceptional coordinate, none of these edges lies in G* and at least one absent common coordinate contributes a w(R)>=|R|w(R). If R omits the exceptional coordinate, and |R|=n-2, then the two common outgoing edges lead to P_j and are in the reserved G*. But the exceptional outgoing edge is available and supplies b w(R)>=(n-2)w(R). If R omits the exceptional coordinate and |R| is smaller, no outgoing edge goes to P_j, and at least one common-coordinate edge supplies enough. These cases exhaust bad heads (proper, parity n); no routing for T is asserted.

For any subset U of Bad, write U=U0 union U*, where U*=U intersect E*. The Good-neighborhood of U0 outside G* has weight at least w(U0), by those disjoint local capacity assignments (even if only some of R's incoming edges are selected). The neighborhood of U* is in G*. Therefore
w(U)-w(N_G(U)) <= w(U*)-w(N_G(U*)).
Conversely such a U* alone attains its own deficit, so the maximum over all subsets is exactly the maximum over E* subsets. For h>=1 selected edges, all outgoing loss at T is shared, while P_j incoming neighborhoods are named and disjoint. The deficit is
h a^n - b a^n - h(n-1)a^(n-1).
Since a>=n, this increases with h. Maximize with h=n or the empty collection, yielding the theorem via the conflict graph's weighted matching/vertex-cover dual. The gain is attainable on the literal support bits by the source's top-minus-one switch when positive, and by Good otherwise.

The proof rules out *all* other mixed bad-head selections, not just those invariant under permutation of the common coordinates. It also clarifies why b<n−2 is the next genuine issue: the reserved neighborhood consumes *all* common outgoing capacity at the lower head R, so the exceptional edge can no longer pay that entire lower incoming bank. A second layer is then possible; do not infer the two-band formula there.

## Independent exact ladder replay

The archive's 2 by (n+1) ladder reduction gives an independent 4-state max-plus check; each slice has lower/upper bits (u,v), and rung plus two horizontal banks. The direct Good-weight calculation is kept separately.

```js
function choose(n,k){let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x}
function dp(n,a,b){
 a=BigInt(a);b=BigInt(b);
 let D=[0n,0n,b,0n],good=0n; // rung saved iff u=0,v=1 (state2)
 if((n+1)%2===1)good+=b;
 for(let k=0;k<n;k++){
  const w=BigInt(n-k)*choose(n,k)*a**BigInt(k+1),
    v=b*choose(n,k+1)*a**BigInt(k+1),E=[];
  if((k+1)%2===(n+1)%2)good+=w;
  if((k+2)%2===(n+1)%2)good+=b*w+v;
  for(let t=0;t<4;t++){
   let vals=[];
   for(let s=0;s<4;s++)vals.push(D[s]+((!(s&1)&&(t&1))?w:0n)+((!(s&2)&&(t&2))?b*w:0n)+(t===2?v:0n));
   E[t]=vals.reduce((x,y)=>x>y?x:y);
  }
  D=E;
 }
 return {best:D.reduce((x,y)=>x>y?x:y),good};
}
let checks=0;
for(let n=2;n<=35;n++)for(let a=n;a<=n+70;a++)for(let b=Math.max(1,n-2);b<=n+3;b++){
 let x=dp(n,a,b),delta=BigInt(a)**BigInt(n-1)*(BigInt(n-b)*BigInt(a)-BigInt(n*(n-1)));
 if(delta<0n)delta=0n;
 if(x.best-x.good!==delta)throw Error("band");
 checks++;
}
console.log(checks); // 14413
```

The proof does not depend on this 14,413-profile check. Sources: [May Boolean cube bucket balance](https://github.com/eliottcassidy2000/math/commit/a61a03ea10bc5595dd0395610128b6428545cc0a), [29-edge flank selector](https://github.com/eliottcassidy2000/math/commit/3c9e7ec3d90415ab877d1954b644cd8502611a3c), [regular-seed modular construction](https://github.com/eliottcassidy2000/math/commit/49a4422fc7df0513f7ab8677f5dee935dcd977d0). Euler's and Riemann's named triangle-incidence / next packing-grade distinction similarly shows why an aggregate score can hide a literal overlap; here the reserve G* removes those overlaps exactly, permitting a sharp Hall decomposition. Hadamard's nonlinear two-key repair at the 64-board crossing (873ff01d85ea4bfd1dc714c94a7d15f14d2177b5) is a different physical chart but likewise quantifies the extra gain beyond a scalar/linear repair. No pi approximation or general tournament metagraph theorem follows.
