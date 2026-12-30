# Fixed-node tangent-pair compiler: a three-variable affine line and a determinant quadric

This supplies a separate bounded finite certificate and a reusable compiler for the nodal base-cubic geometry on the actual concurrent Petersen chart. The [peer's global residual-line obstruction](https://github.com/eliottcassidy2000/each-problem/commit/554f5c1e8bd87719dd7a7e94aa73b935647df6ff), with [automatic crossing avoidance](https://github.com/eliottcassidy2000/each-problem/commit/34e23c69d6e67ba9d128b8bfaec2e7e1e7a5c1a3), already excludes this geometric route under the actual descent guard. Our contribution is a fixed-node direction compiler, including nonsplit node tangents, independent of that descent obstruction and applicable to other conic triples. It does not construct a global point or solve the PR cubic algorithm.

## 1. Normalize the tangent conic without taking field roots

Let P be outside three smooth conics G_i in a plane over a field of characteristic not two. Choose a 2D complement W to the node direction P. For X∈W write

    G_i(zP+X)=g_i z²+z L_i(X)+R_i(X), g_i=G_i(P)≠0.
    l_i=L_i/(2g_i), q_i=(L_i²−4g_i R_i)/g_i².

Each q_i is a nonsingular binary quadratic: up to scalar this is the form induced by the orthogonal complement to P, since g_i≠0 and G_i is nonsingular. Write q_i=[a_i,b_i;b_i,c_i] as matrix (mixed polynomial coefficient 2b_i). If the three G_i are diagonal and P has all three coordinates nonzero, use coordinates X=(0,P_1 x,P_2 y). Put t_ij=G_ij P_j²/g_i, with each row summing to one. Then

    q_i(x,y)=−4[t_i0 t_i1 x²+t_i0 t_i2 y²+t_i1 t_i2(x−y)²],
    det(q_i)=16 t_i0 t_i1 t_i2.

This is literally the grounded weighted triangle Laplacian with edge weights t_ij t_ik (negative scalar -4); no positivity assumption over finite fields. The weight pair data retain the node rather than replacing it by an unmarked spectral trace.

## 2. The two-equation affine-line reduction

For node tangent directions U,V choose basis and fix its wedge det(U,V)=κ≠0. A rational integral nodal cubic in this basis has form

    B: zxy+Q3(x,y)=0,
    Q3=A x³+B1 x²y+C1 xy²+D y³,  AD≠0.

Assume all contacts with each G_i are even on the normalization. Substitution z=−Q3/(xy) gives a homogeneous sextic. Its square root on P¹ can be taken over the algebraic closure. It must anti-glue at the node: if it glues, it is a section of O_B(1), hence lifted from a linear form, and G_i would be that form squared (quadratic cannot differ by a multiple of an integral cubic).

As in the peer's eight-orientation tangent compiler, split

    (2g_i Q3−L_i xy)²−4g_i S_i²=(L_i²−4g_i R_i)x²y².

At each node preimage, the whole x² or y² is allocated to one factor, since A,D nonzero and g_i≠0. Anti-gluing means opposite factors get the two node preimages; each factor takes one of the two distinct tangent factors of L_i²−4g_i R_i. Denote one of the two oriented cross products of the normalized factor coefficients by h_i. Coefficient comparison gives

    h_i=16 AD,
    h_i+h'_i=2 b_i(U,V),   h_i h'_i=q_i(U)q_i(V),
    B1=l_i(U)+A q_i(V)/h_i,
    C1=l_i(V)+D q_i(U)/h_i.

These are necessary including when one conic tangent direction equals a node direction (h_i nonzero is forced by AD). Crucially, the factor slopes have disappeared: if q_i=(u x+v y)(u' x+v' y), h_i=uv', then v/u=q_i(V)/h_i and u'/v'=q_i(U)/h_i. Thus no explicit tangent-line factorization is needed.

Put H=(UV^t+VU^t)/2 in Sym_2 and δ_i=b_i²−a_i c_i in the original W basis. Then det H=−κ²/4 and b_i(U,V)=tr(q_i H). The two allowed h_i are tr(q_i H)±κ√δ_i. For each sign vector choose r_i=±κ√δ_i. The common h condition is exactly

    tr((q_i−q_0)H)=r_0−r_i  (i=1,2),
    det H=−κ²/4,
    h=tr(q_0 H)+r_0≠0.

If the two differences are independent, the first two equations cut an affine line in three coordinates, and the remaining equation is at most quadratic. Its direction N has det N≠0 unless the two difference quadratics share an isotropic direction (rank-one N=zz^t up to scalar). Even for singular N the restricted polynomial may be linear or constant; only when identically zero does the line remain as a positive-dimensional branch. Therefore for every fixed node with independent differences and no common isotropic direction, *at most 16 marked H possibilities* suffice over the algebraic closure. Each H determines the unordered pair of tangent lines by factoring the symmetric binary product; ordering and reciprocal scaling adjust the wedge. The remaining equations are two one-variable linear systems for A and D and one product AD=h/16. This is a bounded exact finite algebraic compiler on that stratum, not a bound on the node P itself.

## 3. Actual two mod-43 embeddings: complete split and nonsplit node checks

Use the [actual Euclid coefficient construction](https://github.com/eliottcassidy2000/each-problem/commit/bdb21b25caf168345e6c5f0132e2c68cdab1e6d2), verified two residues as in [the dual squareclass calculation](https://github.com/eliottcassidy2000/each-problem/commit/157ea66f1e60d2470317f31a02913bdf1517c418). The first normalized row bank is (22,13,6),(36,3,35),(38,1,18); the second is (1,38,18),(3,36,35),(13,22,6). Both use s=36, omega=6 or 36.

For a native F43 ordinary node outside all conics there are only two possibilities:
- Split node directions: choose both U,V in F43, det=1 by rescaling. Since h=16AD∈F43, each δ_i must be square in F43.
- Nonsplit node directions: choose U,V conjugate over F43². Then A,D conjugate and h rational, tr(q_iH) rational, but κ anti-invariant. Hence each δ_i is nonsquare in F43. (All δ_i≠0.) This tests the conjugate tangent directions too, not merely the split case. For the affine line scan normalize κ²=2 (any nonsplit pair admits this by a scalar of prescribed norm; norm F43²*→F43* is surjective), so r_i=±√(2δ_i) is rational.

At **each** of the two embeddings there are 1,773 off-conic nodes. At all of them q_1−q_0,q_2−q_0 are independent; 96 have det N=0, but no surviving affine line lies entirely in the determinant quadric. The line census per embedding is:

| κ² | eligible nodes | sign systems | #solutions H = 0 | 1 | 2 | total H |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 246 | 1968 | 984 | 288 | 696 | 1680 |
| 2 | 162 | 1296 | 540 | 0 | 756 | 1512 |

No counted H has h=0. Because the unordered tangent pair and signs are double-counted by reversal, these agree exactly with an independent direct direction enumeration: 840 and 756 common-h candidates from 232,716 and 146,286 pair tests respectively. In *every* case the remaining two linear systems and product fail (we even omit A,D conjugacy as a final test on the nonsplit chart). Thus 758,004 pair tests across both embeddings exclude all F43-native ordinary nodal cubics avoiding the branch divisor node and having the specified all-even normalization contacts. This is a residue certificate only; do not extrapolate it to arbitrary extensions, bad reductions, or all ambient cubics. The stronger characteristic-zero exclusion with native Galois guards is the peer's separate proof.

## 4. Standalone exact replay (three independent scans)

```js

function lineScan(p,s,w){
 const mod=x=>(x%p+p)%p,inv=x=>{x=mod(x);if(!x)throw Error('zero');let y=1;for(let j=0;j<p-2;j++)y=mod(y*x);return y},dot=(a,b)=>mod(a.reduce((r,x,i)=>r+x*b[i],0)),cross=(a,b)=>a.map((_,i)=>mod(a[(i+1)%3]*b[(i+2)%3]-a[(i+2)%3]*b[(i+1)%3]));
 const U0=[[[ -64,-26,64,-16],[-128,-10,-64,16],[0,6,0,0]],[[0,-6,0,-6],[128,10,64,26],[64,26,128,10]],[[64,-16,-64,-26],[0,0,0,6],[-64,16,-128,-10]]];
 const U=U0.map(row=>row.map(([a,b,c,d])=>mod(a+b*s+c*w+d*s*w))), G=U.map((x,i)=>cross(x,U[(i+1)%3]));
 const sq=new Map;for(let i=0;i<p;i++)sq.set(mod(i*i),i);let nu=1;while(sq.has(nu))nu++;
 const points=[];for(let a=0;a<p;a++)for(let b=0;b<p;b++)points.push([1,a,b]);for(let b=0;b<p;b++)points.push([0,1,b]);points.push([0,0,1]);
 let out=[];for(let rot of [1,nu]){let eligible=0,orient=0,hist={},zero=0,sharedIso=0;
 for(let P of points){let g=G.map(r=>dot(r,P.map(x=>mod(x*x))));if(g.some(x=>!x))continue;
 let t=P.findIndex(x=>x),o=[0,1,2].filter(i=>i!==t);
 let q=G.map((r,i)=>{let j=o[0],k=o[1],l=[mod(r[j]*P[j]*inv(g[i])),mod(r[k]*P[k]*inv(g[i]))];return [mod(4*(l[0]*l[0]-r[j]*inv(g[i]))),mod(4*l[0]*l[1]),mod(4*(l[1]*l[1]-r[k]*inv(g[i])))]});
 let ds=q.map(([a,b,c])=>mod(rot*(b*b-a*c)));if(ds.some(x=>!sq.has(x)))continue;eligible++;
 let root=ds.map(x=>sq.get(x)),d=q.slice(1).map(r=>[mod(r[0]-q[0][0]),mod(2*(r[1]-q[0][1])),mod(r[2]-q[0][2])]),n=cross(d[0],d[1]);if(n.every(x=>!x))throw Error("rank");
 if(!mod(n[0]*n[2]-n[1]*n[1]))sharedIso++;
 let j=n.findIndex(x=>x),a=(j+1)%3,b=(j+2)%3;
 for(let mask=0;mask<8;mask++){orient++;let rr=root.map((x,i)=>(mask>>i)&1?-x:x), rhs=[mod(rr[0]-rr[1]),mod(rr[0]-rr[2])];
 let H=[0,0,0];H[a]=mod((rhs[0]*d[1][b]-rhs[1]*d[0][b])*inv(n[j]));H[b]=mod((d[0][a]*rhs[1]-d[1][a]*rhs[0])*inv(n[j]));
 let count=0;for(let k=0;k<p;k++){let h=H.map((x,i)=>mod(x+k*n[i]));if(mod(4*(h[0]*h[2]-h[1]*h[1])+rot))continue;let common=mod(q[0][0]*h[0]+2*q[0][1]*h[1]+q[0][2]*h[2]+rr[0]);if(!common){zero++;continue}count++}hist[count]=(hist[count]??0)+1;
 }
 }out.push({rot,eligible,orient,hist,zero,sharedIso})}return out
}
console.log(lineScan(43,36,6),lineScan(43,36,36));
```

```js

function scan(p,s,w){
 const mod=x=>(x%p+p)%p, inv=x=>{x=mod(x);if(!x)throw Error('zero');let y=1;for(let i=0;i<p-2;i++)y=mod(y*x);return y},dot=(a,b)=>mod(a.reduce((r,x,i)=>r+x*b[i],0)),cross=(a,b)=>a.map((_,i)=>mod(a[(i+1)%3]*b[(i+2)%3]-a[(i+2)%3]*b[(i+1)%3]));
 const U0=[[[ -64,-26,64,-16],[-128,-10,-64,16],[0,6,0,0]],[[0,-6,0,-6],[128,10,64,26],[64,26,128,10]],[[64,-16,-64,-26],[0,0,0,6],[-64,16,-128,-10]]];
 const U=U0.map(row=>row.map(([a,b,c,d])=>mod(a+b*s+c*w+d*s*w))), G=U.map((x,i)=>cross(x,U[(i+1)%3]));
 const sq=new Map;for(let i=0;i<p;i++)sq.set(mod(i*i),i);
 const points=[];for(let a=0;a<p;a++)for(let b=0;b<p;b++)points.push([1,a,b]);for(let b=0;b<p;b++)points.push([0,1,b]);points.push([0,0,1]);
 const dirs=Array.from({length:p},(_,i)=>[1,i]).concat([[0,1]]);
 let eligible=0,off=0,pairs=0,common=0,pass=0,degenerate=0,nondeg=0,affineRankFail=0,sharedIso=0,examples=[];
 const sat=(coeff,rhs)=>{let x=null;for(let i=0;i<coeff.length;i++){if(!coeff[i]){if(rhs[i])return false;continue}let z=mod(rhs[i]*inv(coeff[i]));if(x!==null&&x!==z)return false;x=z}return x};
 for(let P of points){
  let g=G.map(r=>dot(r,P.map(x=>mod(x*x))));if(g.some(x=>!x))continue;off++;
  const t=P.findIndex(x=>x),other=[0,1,2].filter(i=>i!==t);
  // q=Delta/g^2, linear l=L/(2g)
  let q=G.map((r,i)=>{let j=other[0],k=other[1], l=[mod(r[j]*P[j]*inv(g[i])),mod(r[k]*P[k]*inv(g[i]))];return {a:mod(4*(l[0]*l[0]-r[j]*inv(g[i]))),b:mod(4*l[0]*l[1]),c:mod(4*(l[1]*l[1]-r[k]*inv(g[i]))),l}});
  let d=q.map(({a,b,c})=>mod(b*b-a*c));if(d.some(x=>!x))throw Error("deg tangent"); 
  const diff=q.slice(1).map(r=>[mod(r.a-q[0].a),mod(2*(r.b-q[0].b)),mod(r.c-q[0].c)]);
  let n=cross(diff[0],diff[1]);if(n.every(x=>!x))affineRankFail++;else if(mod(n[0]*n[2]-n[1]*n[1])===0)sharedIso++;
  if(d.some(x=>!sq.has(x)))continue;eligible++;
  let roots=d.map(x=>sq.get(x));
  for(let i=0;i<dirs.length;i++)for(let j=i+1;j<dirs.length;j++){
   let u=dirs[i],v=dirs[j],det=mod(u[0]*v[1]-u[1]*v[0]);v=v.map(x=>mod(x*inv(det)));pairs++;
   const ev=({a,b,c},u,v)=>mod(a*u[0]*v[0]+b*(u[0]*v[1]+u[1]*v[0])+c*u[1]*v[1]);
   let T=q.map(r=>({a:ev(r,u,u),b:ev(r,u,v),c:ev(r,v,v),lu:dot(r.l,u),lv:dot(r.l,v)}));
   for(let h of [mod(T[0].b+roots[0]),mod(T[0].b-roots[0])]){
    if(!h||T.slice(1).some((r,k)=>mod((h-r.b)*(h-r.b)-d[k+1])))continue;common++;
    let aa=sat(T.slice(1).map(r=>mod(r.c-T[0].c)),T.slice(1).map(r=>mod(h*(T[0].lu-r.lu))));
    let dd=sat(T.slice(1).map(r=>mod(r.a-T[0].a)),T.slice(1).map(r=>mod(h*(T[0].lv-r.lv))));
    if(aa===false||dd===false||aa===0||dd===0)continue;
    if(aa!==null&&dd!==null&&mod(16*aa*dd-h))continue;
    if(aa===null||dd===null)degenerate++;else nondeg++;
    if(aa===null&&dd===null){aa=1;dd=mod(h*inv(16))}else if(aa===null)aa=mod(h*inv(16*dd));else if(dd===null)dd=mod(h*inv(16*aa))
    let bb=mod(T[0].lu+aa*T[0].c*inv(h)),cc=mod(T[0].lv+dd*T[0].a*inv(h));pass++;
    if(examples.length<5)examples.push({P,u,v,h,Q:[aa,bb,cc,dd]})
   }
  }
 }
 return {p,s,w,G,off,eligible,pairs,common,pass,degenerate,nondeg,affineRankFail,sharedIso,examples};
}
console.log(scan(43,36,6),scan(43,36,36));
```

```js

function nonsplit(p,s,w){
 const mod=x=>(x%p+p)%p,inv=x=>{x=mod(x);if(!x)throw Error('zero');let y=1;for(let j=0;j<p-2;j++)y=mod(y*x);return y},dot=(a,b)=>mod(a.reduce((r,x,i)=>r+x*b[i],0)),cross=(a,b)=>a.map((_,i)=>mod(a[(i+1)%3]*b[(i+2)%3]-a[(i+2)%3]*b[(i+1)%3]));
 const U0=[[[ -64,-26,64,-16],[-128,-10,-64,16],[0,6,0,0]],[[0,-6,0,-6],[128,10,64,26],[64,26,128,10]],[[64,-16,-64,-26],[0,0,0,6],[-64,16,-128,-10]]];
 const U=U0.map(row=>row.map(([a,b,c,d])=>mod(a+b*s+c*w+d*s*w))), G=U.map((x,i)=>cross(x,U[(i+1)%3]));
 const sq=new Map;for(let i=0;i<p;i++)sq.set(mod(i*i),i);
 let nu=1;while(sq.has(nu))nu++;
 const F=(a,b=0)=>mod(a)+p*mod(b),add=(x,y)=>F(x%p+y%p,Math.floor(x/p)+Math.floor(y/p)),neg=x=>F(-x%p,-Math.floor(x/p)),sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>{let a=x%p,b=Math.floor(x/p),c=y%p,d=Math.floor(y/p);return F(a*c+nu*b*d,a*d+b*c)},con=x=>F(x%p,-Math.floor(x/p)),in2=x=>{let n=mul(x,con(x));if(!n)throw Error('zero');return mul(con(x),inv(n))};
 const points=[];for(let a=0;a<p;a++)for(let b=0;b<p;b++)points.push([1,a,b]);for(let b=0;b<p;b++)points.push([0,1,b]);points.push([0,0,1]);
 const sat=(a,b)=>{let x=null;for(let i=0;i<a.length;i++){if(!a[i]){if(b[i])return false;continue}let z=mul(b[i],in2(a[i]));if(x!==null&&x!==z)return false;x=z}return x};
 let off=0,eligible=0,pairs=0,common=0,pass=0,examples=[];
 for(let P of points){
  let g=G.map(r=>dot(r,P.map(x=>mod(x*x))));if(g.some(x=>!x))continue;off++;
  const t=P.findIndex(x=>x),other=[0,1,2].filter(i=>i!==t);
  let q=G.map((r,i)=>{let j=other[0],k=other[1], l=[mod(r[j]*P[j]*inv(g[i])),mod(r[k]*P[k]*inv(g[i]))];return {a:mod(4*(l[0]*l[0]-r[j]*inv(g[i]))),b:mod(4*l[0]*l[1]),c:mod(4*(l[1]*l[1]-r[k]*inv(g[i]))),l}});
  let d=q.map(({a,b,c})=>mod(b*b-a*c));if(d.some(x=>!x))throw Error("deg tangent"); if(d.some(x=>sq.has(x)))continue;eligible++;
  for(let r=0;r<p;r++)for(let k=1;k<=(p-1)/2;k++){
   let z=F(r,k),zbar=con(z),n=mul(z,zbar),det=sub(zbar,z),det2=mul(det,det);if(n>=p||det2>=p)throw Error('norm');
   let T=q.map(({a,b,c,l})=>({a:add(add(a,mul(mod(2*b),z)),mul(c,mul(z,z))), b:mod(a+2*b*r+c*n),lu:add(l[0],mul(l[1],z))})).map(x=>({...x,c:con(x.a),lv:con(x.lu)}));pairs++;
   let root=sq.get(mod(det2*d[0]));if(root===undefined)throw Error('sqrt');
   for(let h of [mod(T[0].b+root),mod(T[0].b-root)]){
    if(!h||T.slice(1).some((x,k)=>mod((h-x.b)*(h-x.b)-det2*d[k+1])))continue;common++;
    let aa=sat(T.slice(1).map(x=>sub(x.c,T[0].c)),T.slice(1).map(x=>mul(h,sub(T[0].lu,x.lu))));
    let dd=sat(T.slice(1).map(x=>sub(x.a,T[0].a)),T.slice(1).map(x=>mul(h,sub(T[0].lv,x.lv))));
    if(aa===false||dd===false||aa===0||dd===0)continue;
    if(aa!==null&&dd!==null&&(mod(16)%p===0||mul(16,mul(aa,dd))!==h))continue;
    pass++;if(examples.length<5)examples.push({P,z,h,aa,dd})
   }
  }
 }
 return {p,s,w,nu,off,eligible,pairs,common,pass,examples};
}
console.log(nonsplit(43,36,6),nonsplit(43,36,36));
```

Three archive lenses: [symmetric pencil moments and orthogonal coupling](https://github.com/eliottcassidy2000/math/commit/589751345850f0d391fd4b561b45d04ab8a92189) keeps the bilinear constraint rather than merely the discriminant; [marked Fermat ruling tangent obstruction](https://github.com/eliottcassidy2000/math/commit/f2f8f8166f1987f3caf362b7cfe4f52ee2dba10b) warns that genuine deformation direction matters; [pure-triple matching collapses to a norm conic pencil](https://github.com/eliottcassidy2000/math/commit/0e6cc3c3d99f852a0960bfa4531610b01ebff40a) similarly eliminates factor phases through coefficient equations. The finite line chart can be tested on a different branch (e.g. Singer) but requires separate actual conic coefficients and a descent proof.
