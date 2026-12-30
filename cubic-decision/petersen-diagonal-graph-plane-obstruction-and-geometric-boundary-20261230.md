# No sparse graph plane, and the concurrent Petersen model has no plane meeting its marked norm plane

2026-12-30, Lagrange. Continue the [concurrent rank-five Petersen parameter theorem](https://github.com/eliottcassidy2000/each-problem/commit/2b423e11da3f5bfccf3c4662f71bbd739a9163c3), [Euclid's exact three-conic model](https://github.com/eliottcassidy2000/each-problem/commit/bdb21b25caf168345e6c5f0132e2c68cdab1e6d2), and [biquadratic Plücker seam](https://github.com/eliottcassidy2000/each-problem/commit/9fd9fc5ceb2a9655b1f5d54f59ee26d5b291c82a). The conclusions are literal plane obstructions/finite arithmetic tests, NOT a proof of rational insolubility of X or a general PR decision.

## 1. Entire zero-diagonal graph class is impossible

Let the split cubic be
    F = v L0 L1 L2 + sum_(i,j) L_i q_ij w_j² + c0 w0 w1 w2
with v,c0 and all nine q_ij nonzero in characteristic not two. This is the actual simultaneous diagonal sector, not a general three-conic chart. A graph plane L=A w lies on X iff its ten cubic coefficients vanish.

Suppose a_ii=0. The three pure cube coefficients require
    a_(j+1),j=q_(j+2),j u_j,    a_(j+2),j=-q_(j+1),j u_j
(indices mod3). If any u_j=0 the whole column is zero, so its permanent is zero; the coefficient of w0w1w2 is then c0!=0. Otherwise consider w_j² w_k, where k!=j and l is the third index. Dividing that coefficient by a_jk gives
    -v q_kj q_lj u_j² + q_jj - q_lj q_jk/q_lk = 0.
The two choices of k give the same first two terms, forcing the off-diagonal cycle equality
    P=q01 q12 q20=q02 q21 q10.
The two surviving terms in per(A) are then -P u0u1u2 and +P u0u1u2. So again the coefficient of w0w1w2 is c0 and cannot vanish. This argument works for ANY all-nonzero diagonal Q, regardless of whether the conic grid itself is Latin, and for every permutation of the two axis banks.

**Full-support consequence.** If both planes are anisotropic cubic norm planes over E, any E-plane in X projects injectively to both summands, hence is an invertible graph. If both axis triples are Galois transitive, the joint action on their labels contains an element acting as a 3-cycle on BOTH: project its Sylow-3 group onto the two respective C3 groups, then choose an element outside the union of the two proper projection kernels. One zero graph entry therefore creates three zero entries at distinct row and column indices, a zero perfect matching. The preceding result excludes it. Thus every E-plane in the diagonal chart with both anisotropic norm planes must use **ALL NINE** mixed entries, not a diagonal, permutation, or sparse paired graph. This is a genuine support restriction, not a demand to search non-equivariantly over a larger field.

In fact after assuming all two-by-two minors of Q nonzero, every geometric graph plane has at most one zero in any column (the pure-cube equation excludes a sole nonzero entry; a fully zero column kills per(A)) and at most one in any row. If two zeros lie in row i in cols j,k, the column k pure-cube equation and its cross-polar equation against column j force the same two remaining entries into the kernels of two independent rows, contradicting that minor. Three zeros would then be a perfect matching, already excluded. Thus even geometrically a putative plane graph is at most two entries short of full support.

## 2. Native-scale minus-one Kummer seam for third norm-triangle graphs

In Ramanujan's two-parameter normalized diagonal Latin grid write
    Q0=(1,1,1), Q1=(1,x,y), Q2=(1,y,y/x),
    G0=(1,y,y), G1=(1,x,1), G2=(1,1,y/x).
The products in the square variables X=w0²,Y=w1²,Z=w2² differ by Delta XYZ, where
    Delta=(x-1)(y-1)(x-y)/x;
in native coordinates the factors are scaled so that prod(G)-prod(Q)=Delta XYZ and c0²=4 Delta/v. Assume Delta!=0.

Although a zero-diagonal graph cannot make F vanish identically, one can ask for it to leave ONLY the norm term c0 w0w1w2. Put M_j=q_jj q_lk-q_lj q_jk, k=j+1,l=j+2. The six mixed coefficients vanish precisely when
    u_j² = M_j/(v q_kj q_lj q_lk).
In the normalized grid P=y, M=(y-1,x-y,y(1-x)/x), and prod M=-P Delta. This last equation is valid at the NATIVE scales: if Q is row-scaled by r_i and column-scaled by s_j, P and Delta multiply by R S=(prod r_i)(prod s_j) and prod M by (RS)². The G row factors may be chosen with the same product as Q's row factors. No spatial square roots are needed to write this equality in the native coefficient field.

Since prod_j (q_kj q_lj q_lk)=P³, it follows that
    prod u_j² = -Delta/(v³ P²) = -c0²/(4v² P²).
Consequently the all-nonzero zero-diagonal third norm-triangle graphs, even though they exist geometrically after square roots, require sqrt(-1) in their coefficient field. The minus-one condition is for this specific chart and graph class, not for arbitrary points on X. In the actual concurrent Petersen splitting field with sign field Q(sqrt13), adjoining omega only gives quadratic subfields with squareclasses 13,-3,-39, so sqrt(-1) is absent. The native scale formula, not an unjustified normalization by square roots, is essential to this restriction.

## 3. Exact full-support graph-plane compiler

For columns a_j of an arbitrary A, let a_j# denote its componentwise quadratic adjugate, N(a_j) their coordinate product, Q_j the jth coefficient column, and P_j=v a_j#+Q_j. The pure and pair cubic coefficients are exactly
    v N(a_j)+a_j dot Q_j=0,
    a_k dot P_j=0 (k!=j).
Together with the triple coefficient v per(A)+c0=0, these are necessary and sufficient for a graph plane. If A is invertible they equivalently read
    Q = 2v A^(-T) diag(N(a_j)) - v A#,
    v per(A) = -c0.
This follows from a_j dot P_j=2vN(a_j) and the six vanishing off-diagonal pair reads. If every entry is nonzero, scale A=D_r M D_s where M has first row and column all 1. With R=prod r_i and n_j=N(M_j) put
    H_ij(M)=2(M^(-T))_ij - 1/M_ij,
    alpha_i=vR/r_i, beta_j=s_j² n_j.
Then Q=D_alpha H(M) D_beta. Thus four cross-ratio equations in the four free entries of M are the entire projective shape test. For any solution M, row/column matching gives alpha,beta up to one scalar gauge. The remaining scale-free condition is
    v c0² = (prod alpha_i beta_i) per(M)²/(prod n_j).
It is necessary and sufficient over an algebraic closure: choose R²=prod alpha/v³, recover r_i=vR/alpha_i, choose s_j²=beta_j/n_j, and choose signs to realize c0=-vR prod(s_j) per(M). Actual coefficient-field descent still requires its square roots/Galois compatibilities. This is a small exact graph-plane equation register, not a solved four-variable Diophantine problem.

## 4. Actual concurrent parameter reduced at 43: no F43-plane

In the split coefficient specialization p=10, omega=6 mod43, v=p³=11 and c0=16+2v=38. Euclid's explicit normal form gives
    Q=[[41,39,11],[28,9,14],[23,31,19]]
(all nine 2x2 minors nonzero).

The exact column-bank enumeration in section 7 below exhausts ALL graph matrices, invertible or not, with zero entries or not. The three pure-cube banks have 1807 columns each; the first two compatible polar banks have 1753 ordered pairs, the full triple bank has just one tuple (the zero matrix); that tuple fails the permanent gate. Hence no F43 graph plane. An independent scan of (F43*)^4 for the full-support shape equations gives precisely four matrices with (a,b,c,d)=(14,6,6,25),(17,8,37,3),(17,37,8,3),(41,37,37,30), using M=[[1,1,1],[1,a,b],[1,c,d]]. Their scalar right sides are 39,40,40,40 respectively; v c0²=17. None passes. This scan agrees with but is not needed for the exhaustive column method.

## 5. Stronger: geometrically NO plane meeting the marked node plane

This part works over the algebraic closure of F43. Let U be L-space, whose section is the triangle v N(L)=0; let W be spatial w-space. If a contained geometric plane has nonzero intersection with U, its vector-space intersection has dimension one or two (three is impossible).

- Dimension two: its projective line in the norm triangle is one coordinate side, say L_i=0. Expanding F on the two free coordinates and a remaining vector with w!=0 forces a_i(w)=0, q_j(w)=q_k(w)=0, c(w)=0. Since c0!=0, some spatial coordinate vanishes. Nonzero two-by-two minors of Q forbid these two quadratic zeros on any coordinate side. Contradiction.
- Dimension one with its point in U not a vertex: the point has exactly two nonzero L entries. The coefficient of the squared line parameter again forces its complementary L coordinate to vanish throughout the plane, and the next coefficient requires the projected two-space W' to be totally isotropic for a nontrivial combination of two of the q_i. All two-by-two minors are nonzero, so this combination has rank at least two; rank three cannot have an isotropic two-space. In rank two the plane contains the radical coordinate axis, and the other direction uses the remaining two coordinates nontrivially. In their coordinate basis (s,t), c is a nonzero multiple of s t². Each of those two q_i restricts to A s²+B t² with A,B nonzero (B=0 would make the two rows share a zero on the coordinate edge, forbidden by the minors). The residual cubic equation asks this binary quadratic to divide the monomial, impossible.

It remains dimension one at a marked vertex e_i. In a graph over a base line W', take complementary L coordinates a_j(w),a_k(w) linear on W' and use e_i as the free direction. Coefficient vanishing is exactly
    q_i = -v a_j a_k,    a_j q_j+a_k q_k+c=0 on W'.
In particular D|W'=(a_j q_j-a_k q_k)², where D=c²+4 prod q_i/v.

The three literal discriminant conics at this reduction have square-coordinate rows
    G=[[1,35,22],[1,2,27],[1,8,16]].
Their pairwise crossings are all rational over F43, the twelve points listed in the replay below. The three dual conic rows are [1,16,2],[1,22,8],[1,27,35], with determinant 3. Therefore no line is tangent to all three conics even geometrically (the squared coordinates of its dual point would all vanish). To have D square on a line, its intersection multiplicity with the union is even everywhere. If it meets none of the transverse crossings, this would require a tritangent. At a crossing it cannot be tangent to either component, since that gives total multiplicity 3. Thus a line with square restriction necessarily contains at least two of the twelve crossings (one crossing contributes 2 but each participating conic has one further intersection requiring an additional crossing). Consequently it is already an F43-line. Among the 58 distinct pair-joining lines, just FOUR have square restriction:
    [1,36,6], [1,7,37], [1,7,6], [1,36,37]
(the vectors are line normals). These are the only geometric candidates, not a scan limited to rational W' without reason.

On each line, factor -q_i/v as l*m over F43² (all binary quadratic factors are present there). Set a_j=lambda*l,a_k=lambda^(-1)*m. The remaining condition is the vector equation
    lambda A + lambda^(-1) B + C=0,
where A=l q_j, B=m q_k, C=c as binary cubics. For all 24 ordered factor choices at the four lines and three vertices, A,B are independent. Solve two coordinates for lambda and nu, then test lambda*nu=1 and all four coordinates. NONE succeeds (including over algebraic closure, since the uniquely determined lambda,nu would already be in F43²).

This proves no geometric plane meeting U in the reduction. The incidence of a contained plane meeting U is a closed subscheme of a proper Grassmannian. Any such geometric plane in characteristic zero would specialize after a finite extension to a geometric plane in this reduction, a contradiction. Thus **no geometric plane meeting the marked node plane in the actual characteristic-zero concurrent model**. All geometric planes, if any, are graphs, and the whole plane scheme is finite: it is projective but entirely contained in the affine graph chart. This does not prove the plane scheme is empty. The explicit F43 graph census proves no F43-plane at all.

## 6. Arithmetic scope

At a prime of the label splitting field extending this p,omega specialization with residue field exactly F43, in particular if 43 splits completely in L(omega), every plane defined over the marked field would specialize in the split coordinate model. The combined results obstruct it, even though the original cubic point question can still be soluble. Without full splitting, arithmetic Frobenius acts on the coordinates, and no F43-plane in the split model is not by itself an obstruction. The geometric exclusion of planes meeting U and finiteness of the remaining plane scheme hold without any splitting of the actual label field; finding its geometric points/degrees is the next algebraic test.

## 7. Exact F43 and geometric boundary replay

```js
const p=43,md=x=>(x%p+p)%p,iv=Array(p);for(let i=1;i<p;i++)for(let j=1;j<p;j++)if(i*j%p===1){iv[i]=j;break}
const Q=[[41,39,11],[28,9,14],[23,31,19]],v=11,c0=38;
const cols=[0,1,2].map(j=>Q.map(r=>r[j]));
const dot=(a,b)=>md(a[0]*b[0]+a[1]*b[1]+a[2]*b[2]),adj=a=>[a[1]*a[2],a[0]*a[2],a[0]*a[1]],N=a=>md(a[0]*a[1]*a[2]);
const polar=(a,q)=>adj(a).map((x,i)=>md(v*x+q[i]));
const banks=cols.map(q=>{let out=[];for(let x=0;x<p;x++)for(let y=0;y<p;y++)for(let z=0;z<p;z++){let a=[x,y,z];if(md(v*N(a)+dot(q,a))===0)out.push({a,p:polar(a,q)})}return out});
let pairs=0,triples=0,graph=0;
const per=(a,b,c)=>md(a[0]*(b[1]*c[2]+c[1]*b[2])+a[1]*(b[0]*c[2]+c[0]*b[2])+a[2]*(b[0]*c[1]+c[0]*b[1]));
for(let A of banks[0])for(let B of banks[1])if(!dot(A.p,B.a)&&!dot(B.p,A.a)){pairs++;
 for(let C of banks[2])if(!dot(A.p,C.a)&&!dot(B.p,C.a)&&!dot(C.p,A.a)&&!dot(C.p,B.a)){triples++;if(!md(v*per(A.a,B.a,C.a)+c0))graph++}
}
console.log({banks:banks.map(x=>x.length),pairs,triples,graph});
if(graph||pairs!==1753||triples!==1)throw Error("graph");
for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(let k=0;k<3;k++)for(let l=k+1;l<3;l++)if(!md(Q[i][k]*Q[j][l]-Q[i][l]*Q[j][k]))throw Error("minor");
const G=[[1,35,22],[1,2,27],[1,8,16]],V=[[1,16,40],[1,14,9],[1,24,35],[1,29,34],[1,19,8],[1,27,3],[1,19,35],[1,27,40],[1,29,9],[1,16,3],[1,14,34],[1,24,8]];
const det=(a,b,c)=>md(a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]));
if(det(...G.map(r=>r.map(x=>iv[x])))!==3)throw Error("dual");
if(new Set(V.map(v=>v.join(","))).size!==12||V.some(w=>G.filter(g=>!md(g.reduce((z,c,i)=>z+c*w[i]*w[i],0))).length!==2))throw Error("crossings");
// Over F43² = F43[t]/(t²-2), represent elements by a+43b.
const ext=(a,b=0)=>md(a)+p*md(b),lo=x=>x%p,hi=x=>Math.floor(x/p),
add=(x,y)=>ext(lo(x)+lo(y),hi(x)+hi(y)),neg=x=>ext(-lo(x),-hi(x)),sub=(x,y)=>add(x,neg(y)),
mul=(x,y)=>ext(lo(x)*lo(y)+2*hi(x)*hi(y),lo(x)*hi(y)+hi(x)*lo(y)),
inv=x=>{let n=md(lo(x)**2-2*hi(x)**2);if(!n)throw Error("zero");return ext(lo(x)*iv[n],-hi(x)*iv[n])};
if(iv[2]===undefined||Array.from({length:p},(_,i)=>i*i%p).includes(2))throw Error("nonsquare");
function poly(a,b){let z=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)z[i+j]=add(z[i+j],mul(a[i],b[j]));return z}
function qres(q,u,w){return [md(q.reduce((s,x,i)=>s+x*u[i]*u[i],0)),md(2*q.reduce((s,x,i)=>s+x*u[i]*w[i],0)),md(q.reduce((s,x,i)=>s+x*w[i]*w[i],0))]}
function factors(Q){let [a,b,c]=Q,ans=[];if(!a&&!b&&!c)throw Error("zero form");if(!a)ans.push({l:[0,1],m:[b,c],key:"inf"});
 for(let r=0;r<p*p;r++){let m=[a,sub(b,mul(r,a))];if(mul(r,m[1])===c)ans.push({l:[1,r],m,key:String(r)})}return ans}
function norm(a){let z=a.find(x=>x);return a.map(x=>md(x*iv[z]))}
function cross(a,b){return [md(a[1]*b[2]-a[2]*b[1]),md(a[2]*b[0]-a[0]*b[2]),md(a[0]*b[1]-a[1]*b[0])]}
let lines=new Map();for(let a=0;a<V.length;a++)for(let b=a+1;b<V.length;b++){let n=norm(cross(V[a],V[b]));lines.set(n.join(","),n)}
let squares=[],choices=0,indep=0,success=0;
for(let normal of lines.values()){
 let j0=normal.findIndex(x=>x!==0),other=[0,1,2].filter(j=>j!==j0);
 let [w0,w1]=other.map(k=>{let u=[0,0,0];u[k]=1;u[j0]=md(-normal[k]*iv[normal[j0]]);return u});
 let counts=new Map();for(let g of G){let keys=factors(qres(g,w0,w1)).map(f=>f.key);if(keys.length===1)keys.push(keys[0]);if(keys.length!==2)throw Error("factor");for(let key of keys)counts.set(key,(counts.get(key)||0)+1)}
 if([...counts.values()].some(x=>x%2))continue;
 squares.push(normal);let qs=Q.map(q=>qres(q,w0,w1)),C=poly(poly([w0[0],w1[0]],[w0[1],w1[1]]),[w0[2],w1[2]]).map(x=>mul(c0,x));
 for(let i=0;i<3;i++){let j=(i+1)%3,k=(i+2)%3,rr=qs[i].map(x=>md(-x*iv[v]));for(let {l,m} of factors(rr)){choices++;
  let A=poly(l,qs[j]),B=poly(m,qs[k]),pair=null;for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)if(sub(mul(A[a],B[b]),mul(A[b],B[a])))pair=[a,b];
  if(!pair)throw Error("unexpected dependence");indep++;
  let [a,b]=pair,D=sub(mul(A[a],B[b]),mul(A[b],B[a])),lam=mul(inv(D),sub(mul(B[a],C[b]),mul(B[b],C[a]))),nu=mul(inv(D),sub(mul(A[b],C[a]),mul(A[a],C[b])));
  if(mul(lam,nu)===1&&A.every((x,j)=>!add(add(mul(lam,x),mul(nu,B[j])),C[j])))success++;
 }}
}
console.log({lines:lines.size,squares,choices,indep,success});
if(lines.size!==58||squares.length!==4||choices!==24||indep!==24||success)throw Error("boundary");
```
Direct coefficient expansion verified D=32 prod G mod43. In the order X³,X²Y,X²Z,XY²,XYZ,XZ²,Y³,Y²Z,YZ²,Z³ the coefficient vector of D is (32,21,16,16,12,21,32,21,16,32), exactly 32 times the vector of prod G. This independently verifies the literal discriminant factorization rather than depending on the point census. The argument uses the verified transverse pair intersections, and distinct twelve points each lying on two conics ensure exactly the twelve pair intersections by degree 2*2 for each pair.

## Archive crosswalk

- [Coupled squareclass reads](https://github.com/eliottcassidy2000/abstract-structures/commit/ddf79283f91d222636a7fbd9ec6f232f93afdc16) illustrate why a joint product rather than independent square choices matters: the native scaled product here is minus a square.
- [Global norm-one plane in noncyclic wild cubics](https://github.com/eliottcassidy2000/abstract-structures/commit/80ece9b58c2ef67b7fa42396a37b8c0c542be23a) keeps the global plane distinct from a local digit: the split finite-field obstruction here cannot automatically determine a twisted arithmetic plane.
- [Signed permanent and rank-cycle dilation](https://github.com/eliottcassidy2000/abstract-structures/commit/fa331f87ac628e8ed379c30abd29c28942416f82) distinguishes a genuine permanent read from linear rank; here all cross-ratios can pass but the permanent scalar rejects all four candidates.

The [peer's fixed-base-line genus-seven result](https://github.com/eliottcassidy2000/each-problem/commit/8953766b5b4a5fd3e192c55c65615c0f90951d0d) supplies a separate positive local line test, consistent with no plane at this good reduction. The present result rules out planes meeting U geometrically and all planes in the split F43 model, not lines or points.
