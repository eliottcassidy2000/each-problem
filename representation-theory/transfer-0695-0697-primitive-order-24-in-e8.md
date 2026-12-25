# Transfer 695–697: a primitive order-24 orbit in the E8 root lattice

Sources: [S18i's signed simplex](https://github.com/eliottcassidy2000/math/commit/d2b5cccbfd7ade9610572232b1df5e9a946b6d03), [S18j's Coxeter +1 gap](https://github.com/eliottcassidy2000/math/commit/86430d35bad4c80f0fff28d5e1422da2499a2215), and [S18k's Cayley–Dickson doubling](https://github.com/eliottcassidy2000/math/commit/d3966cd723e5c8262c3d9fec14fa2f84ab2ebdea). Only the numerical table of exceptional Coxeter numbers is used as context, not its proposed explanation of tournament hardness or primality.

**Distinction.** Although 24 is not an exceptional Coxeter number and 24+1=25 is composite, the E8 Weyl group has a primitive order-24 element. Its characteristic polynomial is Φ₂₄(t)=t⁸−t⁴+1, it gives an integral cyclotomic orbit basis of the root lattice, and its action on the 240 roots has ten free orbits of size 24. Thus the missing 24 in the Coxeter-number table is not a missing 24-fold symmetry, even in the exceptional integral lattice itself.

## Exact integral model

Let A be the symmetric E8 Cartan matrix with 2 on the diagonal, −1 on edges of the chain 0—1—2—3—4—5—6 and the extra edge 2—7, and zero elsewhere. Let R(v)=I−v(vᵗA) for a norm-two root column v. This is its integral reflection, acting on root coordinates. Set C=R(e₀)R(e₁)…R(e₇) in that matrix order, and
```
M=C R(e₀) R(e₁+e₂+e₃).
```
The last vector is a root, for example R(e₁)R(e₂)e₃=e₁+e₂+e₃. The exact multiplication and Newton-identity replay below verifies both the characteristic polynomial of M and det[e₀,Me₀,…,M⁷e₀]=1. By Cayley–Hamilton the map 1↦e₀, t↦M gives an integral isomorphism of Z[t]-modules Z[t]/Φ₂₄≅E8. It does not claim that arbitrary cyclotomic modules have the E8 positive definite norm. All eigenvalues are primitive 24th roots, so no M^j fixes a nonzero vector for 1≤j<24. In particular 240/24=10 root orbits, and each root orbit has exact size 24.

```js
const n=8, A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?2:0));
for(const [i,j] of [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[2,7]]) A[i][j]=A[j][i]=-1;
const I=A.map((r,i)=>r.map((_,j)=>+(i===j)));
const dot=(r,s)=>r.reduce((a,c,i)=>a+c*s[i],0);
const mul=(X,Y)=>X.map(r=>Y[0].map((_,j)=>dot(r,Y.map(s=>s[j]))));
const ref=v=>{const a=A.map(r=>dot(r,v));return I.map((r,i)=>r.map((x,j)=>x-v[i]*a[j]));};
const M=mul(mul(I.map(ref).reduce(mul,I),ref(I[0])),ref([0,1,1,1,0,0,0,0]));
let X=I, tr=[8], coeff=[1];
for(let k=1;k<=8;k++){
 X=mul(X,M); tr[k]=X.reduce((s,r,i)=>s+r[i],0);
 coeff.push(-coeff.reduce((s,x,j)=>s+x*tr[k-j],0)/k);
}
if(String(coeff)!=="1,0,0,0,-1,0,0,0,1")throw Error("spectrum");
let v=I[0], P=[];
for(let k=0;k<8;k++){P.push(v);v=M.map(r=>dot(r,v));}
// Bareiss determinant, applied to the transpose, has the same determinant.
let Q=P.map(r=>r.map(BigInt)), p=1n, sign=1n;
for(let k=0;k<7;k++){
 let j=k; while(j<8&&Q[j][k]===0n)j++;
 if(j===8)throw Error("singular");
 if(j!==k){[Q[j],Q[k]]=[Q[k],Q[j]];sign=-sign;}
 const d=Q[k][k];
 for(let i=k+1;i<8;i++)for(let j=k+1;j<8;j++)Q[i][j]=(d*Q[i][j]-Q[i][k]*Q[k][j])/p;
 for(let i=k+1;i<8;i++)Q[i][k]=0n;p=d;
}
if(sign*Q[7][7]!==1n)throw Error("index");
```

## A literal connection back to the marked eight-bin discussion

The cycle exponent 24, rank 8, and the independent Clifford block's eightfold change of signed counts are inequivalent reads: one is the order of a named lattice automorphism, one is a dimension, and one is a quadratic sign transfer. The [marked Clifford test](https://github.com/eliottcassidy2000/each-problem/commit/05237ec082a5789a1e28f7b63236442b2322464c) already demonstrates that equal ranks can hide different lift feasibility; this Weyl example shows a complementary error, where a tabulated distinguished element misses another primitive action on the same lattice. In type A, the simplex identifies its own vertex-permutation representation, not all possible higher-rank structures. No equivalence between exceptional root systems, forbidding an H value, and arithmetic primality follows.
