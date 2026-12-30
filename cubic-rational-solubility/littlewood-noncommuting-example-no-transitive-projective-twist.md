# Intrinsic polar invariant rules out every transitive projective twist of the explicit noncommuting example

2026-12-30. This answers a narrow follow-up to [the rational noncommuting bijective 15-node conic grid](https://github.com/eliottcassidy2000/each-problem/commit/934829a5d8f4bce23e6fec23314d37cc17710f05) and [its full rank-six contact certificate](https://github.com/eliottcassidy2000/each-problem/commit/e13926fff2d9a89904da61292791354f4e34b841): can the same geometric cubic be turned into a transitive fifteen-node parent by a projective descent twist? **No.** The statement is specific to this concrete geometric cubic, not to all noncommuting grids.

## 1. A semilinearly invariant node statistic

Let T be the polarized trilinear form of the cubic F (T(P,P,P)=F(P)). For a marked singular point P_i and an unordered four-set {P_j,P_k,P_l,P_m} of other nodes, consider the three products
    T(i,j,k) T(i,l,m),
    T(i,j,l) T(i,k,m),
    T(i,j,m) T(i,k,l).
They are intrinsically unordered. Rescaling homogeneous representatives multiplies all three by the same nonzero factor s_i² s_j s_k s_l s_m. A projective change carrying the cubic to itself multiplies also by the common square of its cubic scaling. A field automorphism preserves equality and nonvanishing. Therefore the number e_i of four-sets on which two of those three products coincide nontrivially is a node invariant under every projective or semilinear automorphism of the embedded cubic.

In the explicit rational example the exact invariant is
    marked coordinate vertices:  e_i=10 (3 points)
    p1-p2 projection block:      e_i=0  (4 points)
    p1-p3 projection block:      e_i=1  (4 points)
    p2-p3 projection block:      e_i=0  (4 points).
So its 15 nodes split into invariant classes of sizes 3,4,8 distinguished by this statistic, regardless of any additional automorphisms. Any projective twist over any characteristic-zero base field of this particular embedded geometric cubic must preserve the same invariant partition. Thus it cannot have a transitive 15-node Galois action. This does not classify its full automorphism group, but already rules out the requested transitive twist. No assertion about a different cubic in the noncommuting parameter family follows.

## 2. Exact coordinate bank

The required coordinates of the twelve outside nodes are in the multiquadratic field L=Q(√−2,√3,√10). The three square classes are independent (use the valuations at 5 and 3 first), so the eight squarefree products are a basis. Use homogeneous scale 216 at every node. The next code constructs the three marked coordinates and the twelve critical nodes. In the p1-p2 block u=±√−2, v=±2, z=1 and the critical X coordinates were given in the full contact certificate. In p1-p3, u=(e√−6+f√10)/2, v=(e√−6−f√10)/2 with e,f=±1. In p2-p3 take u=f(√30−8e√3)/9, v=2f(√30+e√3)/9. These satisfy the corresponding p-p equations and produce the critical X values from the previous formulas. All are distinct, with the twelve z=1 representatives separated by their base coordinates.

The code works entirely in the integer subring spanned by the eight basis elements after clearing the common scale. It checks all 15 node equations and gradients by symmetric finite differences of the cubic, all 105 pair sums have F=0, and all 455 triple polar evaluations are nonzero. Because the endpoints of each pair are singular the pair sum vanishes, and hence the polarization identity gives 6T(P_i,P_j,P_k)=F(P_i+P_j+P_k) for distinct nodes. The code uses 18F rather than F to clear coefficients; this common scalar is irrelevant to pair-product equality.

## 3. Standalone exact JavaScript replay

```js
const Z=()=>Array(8).fill(0n);
const K=n=>[BigInt(n),0n,0n,0n,0n,0n,0n,0n];
const basis=(i,n=1)=>{let x=Z();x[i]=BigInt(n);return x};
const add=(a,b)=>a.map((x,i)=>x+b[i]);
const sc=(a,n)=>a.map(x=>x*BigInt(n));
const S=(...v)=>v.reduce(add,Z());
const zero=a=>a.every(x=>x===0n);
const eq=(a,b)=>a.every((x,i)=>x===b[i]);
function mul(a,b){
 let c=Z();
 for(let i=0;i<8;i++)if(a[i])for(let j=0;j<8;j++)if(b[j]){
  let k=i&j,g=1n;
  if(k&1)g*=-2n;if(k&2)g*=3n;if(k&4)g*=10n;
  c[i^j]+=g*a[i]*b[j];
 }return c;
}
const N=[];
for(let i=0;i<3;i++){
 let x=Array.from({length:6},Z);x[i]=K(216);N.push(x);
}
for(let e of [-1,1])for(let f of [-1,1]){
 let s=basis(1,2*e*f);
 N.push([S(sc(s,36),K(-72)),S(sc(s,-144),K(288)),
  S(sc(s,108),K(216)),basis(1,216*e),K(432*f),K(216)]);
}
for(let e of [-1,1])for(let f of [-1,1]){
 let s=basis(7,e*f);
 N.push([S(K(-108),sc(s,18)),S(K(216),sc(s,36)),
  S(K(324),sc(s,-54)),S(basis(3,108*e),basis(4,108*f)),
  S(basis(3,108*e),basis(4,-108*f)),K(216)]);
}
for(let e of [-1,1])for(let f of [-1,1]){
 let s=basis(4,e);
 N.push([S(K(72),sc(s,-72)),S(K(96),sc(s,96)),
  S(K(72),sc(s,72)),S(basis(6,24*f),basis(2,-192*e*f)),
  S(basis(6,48*f),basis(2,48*e*f)),K(216)]);
}
function F([a,b,c,u,v,z]){ // 18 times the polynomial
 let u2=mul(u,u),v2=mul(v,v),z2=mul(z,z),uv=mul(u,v);
 return S(sc(mul(mul(a,b),c),18),
  mul(a,S(sc(u2,18),sc(v2,18),sc(z2,-108))),
  mul(b,S(sc(u2,9),sc(v2,18),sc(z2,-36))),
  mul(c,S(sc(u2,14),sc(v2,14),sc(uv,-8),sc(z2,-36))),
  sc(mul(z,S(u2,sc(uv,-2),sc(v2,3))),-12),sc(mul(z,z2),72));
}
if(N.length!==15||new Set(N.map(x=>x.join())).size!==15)throw Error("nodes");
for(let x of N){
 if(!zero(F(x)))throw Error("node value");
 for(let k=0;k<6;k++){
  let e=Array.from({length:6},Z);e[k]=K(1);
  let plus=x.map((a,j)=>add(a,e[j])),minus=x.map((a,j)=>add(a,sc(e[j],-1)));
  if(!zero(S(F(plus),sc(F(minus),-1),sc(F(e),-2))))throw Error("gradient");
 }
}
for(let i=0;i<15;i++)for(let j=i+1;j<15;j++){
 if(!zero(F(N[i].map((x,k)=>add(x,N[j][k])))))throw Error("pair");
}
let T={};
for(let i=0;i<15;i++)for(let j=i+1;j<15;j++)for(let k=j+1;k<15;k++){
 let t=F(N[i].map((x,l)=>S(x,N[j][l],N[k][l])));
 if(zero(t))throw Error("zero triple");
 T[[i,j,k]]=t;
}
const t=(i,j,k)=>T[[i,j,k].sort((a,b)=>a-b)];
let E=[];
for(let i=0;i<15;i++){
 let V=Array.from({length:15},(_,j)=>j).filter(j=>i!==j),count=0,total=0;
 for(let a=0;a<14;a++)for(let b=a+1;b<14;b++)
  for(let c=b+1;c<14;c++)for(let d=c+1;d<14;d++){
   let [j,k,l,m]=[V[a],V[b],V[c],V[d]];
   let A=mul(t(i,j,k),t(i,l,m));
   let B=mul(t(i,j,l),t(i,k,m));
   let C=mul(t(i,j,m),t(i,k,l));
   if(eq(A,B)||eq(A,C)||eq(B,C))count++; // all nonzero by previous check
   total++;
  }
 if(total!==1001)throw Error("quadruple census");
 E.push(count);
}
if(E.join()!==[10,10,10,0,0,0,0,1,1,1,1,0,0,0,0].join())throw Error("invariant");
console.log(E);
```

The finite check is exact algebraic arithmetic in the specified number field, not numerical closeness or a spectrum-based heuristic. It proves that the split example with genuine noncommuting grid, full rank-six determinant chart and ordinary nodes cannot be made transitive merely by selecting another projective descent datum. This is compatible with the actual transitive concurrent Petersen form being diagonal. Other split geometric examples with different parameters remain possible candidates, and no generic simultaneous-diagonalization or unrestricted PR theorem follows.
