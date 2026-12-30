# The explicit noncommuting one-parameter full-rank contact family has no transitive rational projective twist

2026-12-30. This extends [the single noncommuting fifteen-node example](https://github.com/eliottcassidy2000/each-problem/commit/934829a5d8f4bce23e6fec23314d37cc17710f05), [its full rank-six contact chart](https://github.com/eliottcassidy2000/each-problem/commit/e13926fff2d9a89904da61292791354f4e34b841), and [its intrinsic polar invariant](https://github.com/eliottcassidy2000/each-problem/commit/624488718a7f7676d91e9f3248acd3476993ea2c). Instead of a generic specialization argument, we close every nonzero **rational** parameter of this particular full-rank family by exact univariate polynomial gcds and a rational-root test. No claim covers every noncommuting grid or irrational parameter.

## 1. Explicit family and local chart

Let k∈Q*, t=k², m=1+2t, n=1+8t, a=−2/(3m), h=(1+4t)/(3m). In base coordinates (u,v,z) set
    A=u²+v², B=u²+2v², C=A+a(u+kv)², w=−3m z²/2,
    p=(A+w, B+3w, C/(3h)+w),
    q=(A+3w, B/2+w, C+w),
    c=−z(u²−2kuv+3v²+3w).
The split norm-trace cubic is
    F=X1 X2 X3+X1 q1+X2 q2+X3 q3+c.
Its discriminant identity is
    c²+4q1 q2 q3=6h p1 p2 p3.
Indeed after expanding the difference on the right, it equals
    −2w/(3m)·(u²−2kuv+3v²+3w)².
At k=1 this is the previous rational example after replacing its z coordinate by 3z/2.

The 3×3 rank-one multiplier bank is (rows p_i, columns q_j)
    [[1,1,1],[1,1/2,1/3],[3,1,3h]].
The corresponding differences are, by rows:
    (2w, −u²/2, a(u+kv)²),
    (−v², −w/2, (2ku−v)²/(3m)),
    (a(ku−v)²/h, (u+4kv)²/(18mh), (1−3h)w).
For rational k≠0 all are rank one and nonzero. The p-pair scale ratios, respectively (1,1/2,1/3), (3,1,3h), (3,2,9h), are distinct because 1<3h<2. The same singular-pencil argument as in the first example gives transverse smooth p_i and bijective pairing maps. Their triple intersection would require u²=w,v²=−2w, uv/w=±√−2 and 1−5k²+2k uv/w=0, impossible for nonzero rational k. At each pair intersection every q_j is nonzero by the rank-two pencil/tangency contradiction from the preceding example. Thus c is nonzero there. The full gradient/Hessian argument in that example applies without change: twelve distinct ordinary invertible outside nodes, no extra ones (every outside singularity projects to a singular point of the discriminant), and the three ordinary marked vertices. The parent is geometrically integral by its isolated singularities. These statements include k=±1/2.

The full rank-six contact chart also holds. Put
    U=X1+X2/2+(1+a)X3−z,
    V=X1+X2+(1+ak²)X3−3z,
    d=k(aX3+z), T=3m/(2k²)(3X1+X2+X3−3z),
    M=[[-V,d,u],[d,−U,v],[u,v,T]],
    H1=X1+X2+X3−3z,
    H2=6X1+3X2+2X3−6z,
    H3=3m X1+m X2+(1+4k²)X3−3m z.
Then
    F=det M−H1H2H3/(4k²).
For exact verification, the u,v coefficients agree directly. Clear denominators by 24 m k²; the resultant polynomial identity has degree at most six in k and at most three in each of the six other variables. A seven-by-4^6 integer grid gives the exact certificate below.

The matrix coordinate change is invertible: writing A0=M11,B0=M22,D0=M12 and R=D0/k, put S=2k² M33/(3m). Then
    X3=−(3m/(2(7k²+1)))(S−A0+4B0+2R),
    z=R−a X3,
    X2=2(B0−A0)−2a(k²+1)X3+4R,
    X1=A0−2B0+[a(k²−1)−1]X3−R.
All denominators are nonzero for rational k≠0. The other two coordinates u,v are entries directly.

For completeness the three H trace matrices are nonsingular. Put t=k² and d0=7t+1. In the symmetric matrix coordinates (M11,M22,M12,M33), the coefficients of H1,H2,H3 respectively are
    (−(6t+1)/d0, −4t/d0, −2k/d0, −2t²/(3md0)),
    (−12t/d0, (6t−6)/d0, 24k/d0, 8t²/(md0)),
    (3mt/d0, −12mt/d0, −6mk/d0, 2t(4t+1)/(3d0)).
The upper-two-dimensional block determinants of their trace-pairing matrices (half the M12 coefficient) are respectively
    3t(8t+1)/d0², −72t(t+1)/d0², −9m²t(4t+1)/d0².
Every one and every M33 coefficient is nonzero. The contact forms are independent (their X-coefficient determinant is −2−10t). The explicit node bank below shows that H1,H2 vanish on the four p1-p2 nodes, H1,H3 on p1-p3, and H2,H3 on p2-p3. The third contact value is nonzero in each case: for block12 normalized z=1 it is (t−1)−(1+5t)k·(±√−2) (equivalently directly from the node bank, nonzero imaginary coefficient); for block13 the remaining value is a real term plus a nonzero multiple of √[−3(1+4t)]; for block23 its vanishing would require s=(1+11t)/(1+5t) with s²=2(1+4t), contradicted by the positive difference 1+6t+9t²+200t³. At marked vertices all contact values are nonzero. Hence the determinant gradient forces exactly those twelve contact nodes to have rank-one matrices; their four-point contact-conic intersections exhaust Bézout and are transverse. (The block12 value directly computed from the bank is (t−1)−(1+5t)k·ef√−2; only its nonzero imaginary coefficient is needed.) The earlier example's full physical split chart therefore persists.

Finally p1,p2 do not commute jointly with p3 after p1 normalization: p1⁻¹p2=diag(1,2,3), and p3 has nonzero uv cross term because k≠0. Thus this family is genuinely noncommuting, not a disguised diagonal deformation.

## 2. Why transitivity would force ten polar equalities at EVERY node

Use the intrinsic invariant e_i of the earlier example: among the 1001 unordered four-subsets of nodes other than i, count those with two equal nonzero products of polarized values pairing the four sites with fixed root i. This is invariant under projective and semilinear automorphisms, because every product has the same homogeneous factor at all five sites.

At every marked vertex i let j,k denote the other two marked vertices (here j,k are indices, not the parameter). Take a four-set consisting of j,k and two outside nodes P,Q in one p-pair block. Its two cross-pair products are equal precisely when X_j(P)/X_k(P)=X_j(Q)/X_k(Q): polarization at two distinct marked vertices is a common nonzero scalar times the remaining x-coordinate. The invertible critical formula X_j=−c/(2q_j) reduces this to the ratio of two q evaluations.

In each p-pair's simultaneous diagonal sign frame, the four projected points have the four even sign patterns. A q diagonal in this frame has constant values, and a q with one missing-axis block has values constant on its two selected pairs. In the present family, exactly one q fails to be simultaneously diagonal with each pair of p's, and these three exceptional q labels differ: q3 on p1,p2; q2 on p1,p3; q1 on p2,p3. These assertions follow directly from the displayed matrices: the first pair is already diagonal; q1 is scalar on the upper block of p3, q3 proportional there, whereas q2 is not; after normalizing p2 the roles switch as stated. Thus for a fixed marked vertex, one block has both of its other q labels diagonal (all six outside pairs give an equality), and each other block has one diagonal and one offdiagonal (at least the two within-pair choices give an equality). These are ten distinct four-sets, involving only nonzero x-coordinates. Consequently e_i≥10 at every marked vertex, for every rational k≠0 in the family.

If any projectively isomorphic form of this cubic were transitive on its fifteen nodes, e_i would be constant on all fifteen. In particular it must be ≥10 at the distinguished first outside node of the p1-p2 block.

## 3. Exhaustive rational exceptional parameters for that distinguished node

Use radicals b²=−2, c0²=3, g²=−(1+4k²), and α²=−6m. The following homogeneous coordinate bank (first three entries X, next u,v,z) consists of the three marked vertices and twelve outside nodes for e,f∈{−1,+1}. All denominators have been cleared by nonzero rational scales. It follows by solving the p-p intersections and substituting X_j=−c/(2q_j):
- Block12 (scale 2): with R=k ef b,
      (−1−R, 4(1+R), 3(1−R), eα, fαb, 2).
- Block13 (scale 2(1+k²)): with R=ef c0 g,
      (−k²(3−R), (1+k²)(3+R), m(3−R),
       kα(ec0−fg), α(ek²c0+fg), 2(1+k²)).
- Block23 (scale 2n): with R=ef bg,
      (n(1−R), 12k²(1+R), 3m(1+R),
       αc0(4k²eb+fg), αc0 k(−eb+2fg), 2n).
For example the block13 linear coordinates u+kv and −ku+v have squared values 3k²w and −(1+4k²)w in the z=1 chart, giving the displayed radical lifts. The block23 linear coordinates 2ku−v and u+4kv similarly have squared values −6k²w and −3(1+4k²)w. These computations also verify the contact-block vanishing claimed in §1; the nonzero third form follows from the formulas given there.

All triple polarization reads can be computed by evaluating 6m F at sums of three nodes, because every pair sum of distinct singular nodes has F=0. The common α factor in u,v cancels to α² in the cubic, which is even in the joint pair u,v. Thus the 3003 pair-product equality differences for the 1001 four-sets at the distinguished root can be computed in the eight-dimensional radical algebra Q(k)(b,c0,g), with polynomial coefficients after the displayed denominator clearing. The symbolic computation below checks node values and all pair sums identically.

For rational k≠0, Q(b,c0) is a biquadratic field with three nontrivial quadratic subfields Q(b),Q(c0),Q(bc0). Since g² is negative rational, if g lies in this field it must be either b s or bc0 s for some rational s. These are the only dependencies: Q(c0) is real and g is not rational. If not, g is a genuine quadratic extension and the eight basis elements are independent.

Write each equality difference as A(k)+g B(k) in the four-element basis of Q(b,c0). In the independent case it must have all eight coefficients zero. In a dependent case reduce it to A_j+s C_j in the four-element basis using multiplication by b or bc0, with s²=(1+4k²)/d for d=2 or6. A necessary condition is that all
    d A_j²−(1+4k²) C_j²
and all cross determinants A_j C_l−A_l C_j vanish. Take the univariate gcd of the appropriate polynomial bank for each equality. These are necessary conditions, so a larger candidate set than the exact dependencies is harmless. Remove powers of k, 1+k², 1+2k², 1+4k², 1+8k²: none has a nonzero rational real root. Exact integer polynomial gcd and primitive normalization yields the following census:

    mode                 nonconstant gcd types    max degree
    g independent                  14                 2
    g=b s                          22                 4
    g=bc0 s                        19                 4

No equality bank is identically zero. Applying the rational-root theorem to these fixed primitive polynomials leaves only **k=+1/2 or −1/2**, across all three modes. At these parameters g²=−2, so only g=±b is the actual dependency. Direct exact evaluation of the original differences gives seven quadruples with any equality for the chosen root, for both choices of parameter sign and radical sign. Counting even zero equalities is a valid upper bound on the nonzero invariant. Seven is strictly below ten, contradicting transitivity. This closes the entire nonzero rational k family.

## 4. Standalone exact replay

Run in Node. The first block verifies the determinant identity for the whole family by integer interpolation in k and all six coordinates. The second block constructs all symbolic polarization differences, computes the three exhaustive rational-dependency gcd banks, tests rational roots, and replays the only candidates. No floating-point arithmetic or unbounded search is used.

```js
const assert=q=>{if(!q)throw Error("certificate")};
// Cleared determinant identity, degree <=6 in k and <=3 in each coordinate.
for(let k=1n;k<=7n;k++){let m=1n+2n*k*k;
 for(let x=0n;x<4n;x++)for(let y=0n;y<4n;y++)for(let j=0n;j<4n;j++)
 for(let u=0n;u<4n;u++)for(let v=0n;v<4n;v++)for(let z=0n;z<4n;z++){
 let U=6n*m*x+3n*m*y+(6n*m-4n)*j-6n*m*z;
 let V=6n*m*x+6n*m*y+(6n*m-4n*k*k)*j-18n*m*z,D=-4n*k*j+6n*m*k*z;
 let S=3n*x+y+j-3n*z,A=u*u+v*v,B=u*u+2n*v*v,Q=u*u-2n*k*u*v+3n*v*v;
 let F=24n*m*k*k*x*y*j+24n*m*k*k*x*A-108n*m*m*k*k*x*z*z
  +12n*m*k*k*y*B-36n*m*m*k*k*y*z*z+24n*m*k*k*j*A
  -16n*k*k*j*(u+k*v)**2n-36n*m*m*k*k*j*z*z-24n*m*k*k*z*Q+108n*m*m*k*k*z*z*z;
 let H=(x+y+j-3n*z)*(6n*x+3n*y+2n*j-6n*z)*(3n*m*x+m*y+(1n+4n*k*k)*j-3n*m*z);
 let det=S*(U*V-D*D)+4n*k*k*(U*u*u+V*v*v+2n*D*u*v);
 assert(F===det-6n*m*H);
 }}
// Exact symbolic polynomials in k, then 8 radical components.
const trim=x=>{while(x.length&&x[x.length-1]===0n)x.pop();return x};
const pa=(a,b)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n)));
const ps=(a,n)=>trim(a.map(x=>x*n));
const pm=(a,b)=>{let c=Array(Math.max(0,a.length+b.length-1)).fill(0n);
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return trim(c)};
const P=(...a)=>trim(a.map(BigInt)),z=()=>Array.from({length:8},()=>[]);
const B=(i,p)=>{let a=z();a[i]=p;return a},K=p=>B(0,p);
const add=(a,b)=>a.map((x,i)=>pa(x,b[i])),sc=(a,p)=>a.map(x=>pm(x,p));
const S=(...v)=>v.reduce(add,z()),zero=a=>a.every(x=>!x.length);
function mul(a,b){let out=z();for(let i=0;i<8;i++)if(a[i].length)
 for(let j=0;j<8;j++)if(b[j].length){let h=i&j,f=pm(a[i],b[j]);
  if(h&1)f=ps(f,-2n);if(h&2)f=ps(f,3n);if(h&4)f=pm(f,P(-1,0,-4));
  out[i^j]=pa(out[i^j],f)}return out}
let k=P(0,1),k2=pm(k,k),m=P(1,0,2),n=P(1,0,8),r=P(1,0,1),N=[];
for(let i=0;i<3;i++){let x=Array.from({length:6},z);x[i]=K(P(1));N.push(x)}
// u,v entries below omit alpha, inserted via alpha²=-6m in F.
for(let e of [-1,1])for(let f of [-1,1]){
 let v=B(1,ps(k,BigInt(e*f)));
 N.push([S(K(P(-1)),sc(v,P(-1))),sc(S(K(P(1)),v),P(4)),
  sc(S(K(P(1)),sc(v,P(-1))),P(3)),K(P(e)),B(1,P(f)),K(P(2))]);
}
for(let e of [-1,1])for(let f of [-1,1]){
 let v=B(6,P(e*f));
 N.push([sc(S(K(P(3)),sc(v,P(-1))),ps(k2,-1n)),sc(S(K(P(3)),v),r),
  sc(S(K(P(3)),sc(v,P(-1))),m),sc(S(B(2,P(e)),B(4,P(-f))),k),
  S(B(2,ps(k2,BigInt(e))),B(4,P(f))),K(ps(r,2n))]);
}
for(let e of [-1,1])for(let f of [-1,1]){
 let v=B(5,P(e*f));
 N.push([sc(S(K(P(1)),sc(v,P(-1))),n),sc(S(K(P(1)),v),ps(k2,12n)),
  sc(S(K(P(1)),v),ps(m,3n)),S(B(3,ps(k2,4n*BigInt(e))),B(6,P(f))),
  sc(S(B(3,P(-e)),B(6,P(2*f))),k),K(ps(n,2n))]);
}
function F([a,b,c,u,v,z0]){
 let u2=sc(mul(u,u),ps(m,-6n)),v2=sc(mul(v,v),ps(m,-6n)),uv=sc(mul(u,v),ps(m,-6n));
 let z2=mul(z0,z0),A=add(u2,v2),BB=S(u2,sc(v2,P(2))),
 Q=S(u2,sc(uv,ps(k,-2n)),sc(v2,P(3))),LL=S(u2,sc(uv,ps(k,2n)),sc(v2,k2)),m2=pm(m,m);
 return S(sc(mul(mul(a,b),c),ps(m,6n)),sc(mul(a,A),ps(m,6n)),sc(mul(a,z2),ps(m2,-27n)),
 sc(mul(b,BB),ps(m,3n)),sc(mul(b,z2),ps(m2,-9n)),sc(mul(c,A),ps(m,6n)),
 sc(mul(c,LL),P(-4)),sc(mul(c,z2),ps(m2,-9n)),sc(mul(z0,Q),ps(m,-6n)),sc(mul(z0,z2),ps(m2,27n)));
}
assert(!N.some(x=>!zero(F(x))));
for(let i=0;i<15;i++)for(let j=i+1;j<15;j++)assert(zero(F(N[i].map((x,l)=>add(x,N[j][l])))));
let T={};
for(let i=0;i<15;i++)for(let j=i+1;j<15;j++)for(let k=j+1;k<15;k++)
 T[[i,j,k]]=F(N[i].map((x,l)=>S(x,N[j][l],N[k][l])));
let tt=(i,j,k)=>T[[i,j,k].sort((a,b)=>a-b)],V=Array.from({length:15},(_,j)=>j).filter(j=>j!=3),diffs=[];
for(let a=0;a<14;a++)for(let b=a+1;b<14;b++)for(let c=b+1;c<14;c++)for(let d=c+1;d<14;d++){
 let [j,k,l,m]=[V[a],V[b],V[c],V[d]],A=mul(tt(3,j,k),tt(3,l,m)),
 B0=mul(tt(3,j,l),tt(3,k,m)),C=mul(tt(3,j,m),tt(3,k,l));
 diffs.push(add(A,sc(B0,P(-1))),add(A,sc(C,P(-1))),add(B0,sc(C,P(-1))));
}
assert(diffs.length==3003&&!diffs.some(zero));
// Primitive polynomial gcd by exact pseudo-remainders.
const abs=x=>x<0n?-x:x;
const zg=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a};
const prim=a=>{a=trim(a.slice());if(!a.length)return a;let g=a.reduce(zg,0n);
 if(a[a.length-1]<0n)g=-g;return a.map(x=>x/g)};
function rem(a,b){a=a.slice();while(a.length>=b.length){let d=a.length-b.length,x=a[a.length-1],y=b[b.length-1];
 a=pa(ps(a,y),[...Array(d).fill(0n),...ps(b,-x)]);a=prim(a)}return a}
function pg(a,b){a=prim(a);b=prim(b);while(b.length){let r=rem(a,b);a=b;b=r}return prim(a)}
function divide(a,b){let c=a.slice(),q=Array(Math.max(0,a.length-b.length+1)).fill(0n);
 while(c.length>=b.length){let j=c.length-b.length,top=c[c.length-1];
 if(top%b[b.length-1])return null;let x=top/b[b.length-1];q[j]=x;
 for(let i=0;i<b.length;i++)c[i+j]-=x*b[i];trim(c)}return c.length?null:trim(q)}
function strip(a){a=prim(a);for(let b of [P(0,1),P(1,0,1),P(1,0,2),P(1,0,4),P(1,0,8)])
 while(a.length>=b.length){let q=divide(a,b);if(!q)break;a=prim(q)}return a}
let maps=[new Map(),new Map(),new Map()],max=[0,0,0];
for(let d of diffs){
 let aa=d.slice(0,4),bb=d.slice(4);
 for(let mode=0;mode<3;mode++){
 let bank;
 if(mode==0)bank=d;
 else{
  let C=Array.from({length:4},()=>[]),mask=mode==1?1:3,scale=mode==1?2n:6n;
  for(let i=0;i<4;i++){let t=i&mask,f=1n;if(t&1)f*=-2n;if(t&2)f*=3n;C[i^mask]=ps(bb[i],f)}
  bank=[];
  for(let j=0;j<4;j++)bank.push(pa(ps(pm(aa[j],aa[j]),scale),ps(pm(pm(C[j],C[j]),P(1,0,4)),-1n)));
  for(let j=0;j<4;j++)for(let l=j+1;l<4;l++)bank.push(pa(pm(aa[j],C[l]),ps(pm(aa[l],C[j]),-1n)));
 }
 let g=strip(bank.reduce(pg,[]));assert(g.length>0);if(g.length<=1)continue;
 max[mode]=Math.max(max[mode],g.length-1);
 let key=g.join();maps[mode].set(key,(maps[mode].get(key)||0)+1);
 }}
assert(maps.map(m=>m.size).join()==="14,22,19"&&max.join()==="2,4,4");
const divs=n=>{n=abs(n);let D=[];for(let j=1n;j<=n;j++)if(n%j===0n)D.push(j);return D};
let roots=new Set();
for(let m of maps)for(let s of m.keys()){
 let p=s.split(",").map(BigInt),d=p.length-1;assert(p[0]!==0n);
 for(let a of divs(p[0]))for(let b of divs(p[d]))if(zg(a,b)===1n)for(let sign of [-1n,1n]){
  let x=sign*a,v=p.reduce((s,c,i)=>s+c*x**BigInt(i)*b**BigInt(d-i),0n);
  if(v===0n)roots.add(x+"/"+b);
 }}
assert([...roots].sort().join()==="-1/2,1/2");
// Only candidates. gamma=±b. Substitute all exact coefficients.
let deg=Math.max(...diffs.flatMap(d=>d.map(p=>p.length-1)));
for(let sign of [-1n,1n])for(let gam of [-1n,1n]){
 let E=diffs.map(d=>{
 let v=d.map(p=>p.reduce((s,x,i)=>s+x*sign**BigInt(i)*2n**BigInt(deg-i),0n)),a=v.slice(0,4);
 for(let i=0;i<4;i++)a[i^1]+=gam*(i&1?-2n:1n)*v[i+4];
 return a.every(x=>x===0n);
 });
 let count=0;for(let i=0;i<E.length;i+=3)if(E.slice(i,i+3).some(Boolean))count++;
 assert(count===7);
}
console.log({gcdTypes:maps.map(m=>m.size),maxDegrees:max,rationalCandidates:[...roots],candidateEqualityCount:7});
```

## 5. Conclusion and scope

Every rational k≠0 in this explicit family gives an ordinary fifteen-node cubic with full rank-six smooth-contact chart, bijective noncommuting rank-one grid, and a Galois/projective invariant separating its marked nodes from at least one contact node. No projective twist of ANY of these rational parameters is node-transitive. This is a real family-wide negative, not a census of small k. The proof uses [the physical Latin pairing geometry](https://github.com/eliottcassidy2000/each-problem/commit/04d487d5ed0505303fdb170c6ccf85daca7b65e7), actual projective marked-plane polarity, and exact bounded polynomial gcds. It does not rule out other geometric families or irrational parameters, does not prove that transitivity in general forces simultaneous diagonalization, and does not establish the general primitive-recursive cubic decision problem.
