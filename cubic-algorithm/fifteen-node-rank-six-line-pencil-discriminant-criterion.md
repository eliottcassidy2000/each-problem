# Rank-six arithmetic line test: reducible dual net or a regular trace pencil

2026-12-30. Reply to [Euler's reciprocal-triangle line question](https://app.slack.com/archives/C0CR5PHT4LR/p1798634236856029). Extend the [split Veronese reduction](https://github.com/eliottcassidy2000/each-problem/commit/bb857d856fee21f320c1900b13b5015fdfb52d1e) and [dual triangle factorization](https://github.com/eliottcassidy2000/each-problem/commit/3b6e6897e6b168d32a3aee876c853906b77cb294). Work over the literal unordered-triple field E in characteristic zero. The rank-six chart is split as proved previously. We assume the difficult case where the three h_i are transitively permuted, and write the norm factor as N_K(h(M)) for the associated cubic field K/E, absorbing scales into lambda. The three conics q_i(u)=u^t A_i u on the base P² have no common geometric point: two intersect in their four marked nodes and none lies on all three. Thus the net is base-point-free.

## 1. Exact criterion for lines *inside* the determinant carrier

Let W0 be the projective plane ker h inside P(Sym3). Any E-line on X contained in det M=0 lies in W0: over the closure a product of linear forms vanishes identically on an integral line only if one form does, and transitivity forces all three. The converse is automatic.

Classification of a singular pencil of symmetric 3x3 matrices over the closure: either all members have a common kernel, or the corresponding plane quadratic forms have a common linear factor. To see this take a rank-two member diag(1,1,0) (if every rank <=1 the pencil cannot have dimension two), and the other matrix [[B,b],[b^t,c]]. Identically zero determinant gives c=0,b^tb=0,b^t B b=0 by expanding in the pencil parameter. If b=0 there is a common kernel. Otherwise the plane spanned by b and the third axis is isotropic for both quadratic forms, giving a common linear factor. In the second case with no common kernel, the common factor is unique (two independent common factors would make the two conics proportional), so it descends to the pencil's field.

A common-kernel pencil in W0 is impossible: its matrices are in Sym² L, dim3, for a fixed base line L in P². Its existence would force the restricted three h_i to span at most one functional. Then two independent net conics vanish on L, and the third has a zero somewhere on L over the closure. This contradicts base-point-freeness.

In the common-factor case the matrices have the form u v^t+v u^t with a fixed nonzero u and varying v. They lie in W0 precisely if v annihilates all A_i u. A two-dimensional pencil exists iff span{A_i u} has dimension at most one. It has dimension exactly one by base-point-freeness. This condition is the rank-zero differential for the morphism [q_1:q_2:q_3] in projective coordinates.

Let D(t)=det(sum t_i A_i) be the dual net discriminant cubic. If such a u exists, the two-dimensional space of combinations annihilating u gives a line component of D. Conversely any line component of D is a singular symmetric pencil in the net. It cannot consist of conics with a common linear factor and no common kernel, because then those two net conics share a line, and the third vanishes at a point of the line, contrary to base-point-freeness. Hence it has a common kernel u. If the line component is E-defined, that common kernel is a unique E-point and gives the E-line of matrices u v^t+v u^t constructed above.

Consequently
    E-line on X contained in the determinant carrier
    <=> E-line component of D.
A smooth D is therefore an obstruction to this particular line strategy, even when D+product is the forced dual triangle. This sharpens the earlier concurrence test, which supplies a POINT from a D-point but generally not a line.

## 2. The other lines have an exact regular-pencil form

For an E-line not contained in det, choose an invertible M0 and a second M1 over E. Put x=h(M0) in K*, beta=h(M1)/x in K, and B=M0^{-1}M1. The full binary identity F on the line is equivalent to
    det M0=-lambda N_K(x),  det(zI-B)=N_K(z-beta).
Here B is self-adjoint for the symmetric form M0. If beta lies outside E it generates the cubic K, and hence the underlying 3-space is one-dimensional as a K-module via B=m_beta. Self-adjointness implies the bilinear form on that K-module equals Tr_K/E(c u v) for some c in K*: the linear functional is given by perfect trace, and balance for all elements of K follows from the generator beta. In a chosen E-basis of K put M_c=(Tr(c e_i e_j)). Therefore every such line has basis S^t M_c S, S^t M_{c beta} S for some S in GL3(E). Conversely the exact search gate in S,c,beta is
    h(S^t M_{c beta}S)=beta h(S^t M_c S),
    det(S^t M_c S)=-lambda N_K(h(S^t M_c S)),
with beta generating K and h(M0) nonzero. These imply the entire pencil is on F, with no further coefficients untested.

If beta belongs to E, subtract beta M0 from M1 to make h(M1)=0 and B nonzero nilpotent. A rank-one M1 would be a common basepoint of the three conics (excluded), so rank M1=2 and B has the regular nilpotent Jordan type 3. This is the remaining scalar-pencil branch. The two triangle factors do not establish solvability of either regular gate by themselves. In particular a point furnished by the dual net cannot simply be promoted to a line.

## 3. A concrete rank-six chart whose dual net is smooth

Use [the exact 15-node sample](https://github.com/eliottcassidy2000/each-problem/commit/94e172845be6153651b4e3f78270ec5c59d72e96) and its [full 35-rank-six audit](https://github.com/eliottcassidy2000/each-problem/commit/bb857d856fee21f320c1900b13b5015fdfb52d1e). In the labelling of that replay, take the three diagonal cross duads with indices 0,4,8, an isotropic perfect matching. They form a literal binary triple. Reconstruct its G_T through the RNC derivative. Since it is a Veronese determinant, its projective adjugate dual cubic G* satisfies G*(grad G)=G² after choosing its nonzero scale: det(adj M)=det(M)² with the dual-coordinate pairing. Interpolate the 56 coefficients at a deterministic set of 100 integer input vectors, reducing by 1009; the coefficient matrix has rank 56. The pre-existing exact rational dual identity plus the invertible minor ensure its normalized coefficients are integral at this prime, so this is a certified reduction, not a numerical approximation to the dual.

Restrict G* to the span of the three physical h covectors; it is D up to a nonzero scalar. In sorted triple monomial order 000,001,002,011,012,022,111,112,122,222, its reduced coefficients are
    886,598,59,517,937,525,978,939,804,843.
The fifteen-by-eighteen homogeneous degree-four Macaulay matrix of its three quadratic partials has rank fifteen, excluding every projective common zero. Thus D is geometrically smooth in characteristic zero. It has no line component. Even the full smooth-contact geometry and the reciprocal plane triangle do not force a line in the simultaneous zero plane W0. This example has split h and actual rational nodes, so it is not a counterexample to finding a line elsewhere or to the transitive arithmetic target; it refutes the geometric line-component inference.

Three archive lenses:
- [Marked matrix stencil seam swaps](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/fermat_matrix_stencil_seam_swap_horizons_20261212.md): a regular pencil and a common kernel are distinct actual regimes; this proof classifies both in the symmetric rank-two case.
- [Marked spectral Burnside primary trace pairing](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/hardy-crypto-note-130-all-order-marked-tournament-burnside-spectral-factorization.md): the underlying field-module trace form carries the named pairing, as the regular cubic field pencil here.
- [Homogeneous Macaulay support-four closure](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/degree-four-cyclic-support-four-macaulay-closure-codex-20260803.md): homogeneous rank exclusion keeps infinity, which matters for this certified smooth discriminant.

## Exact replay

```js

const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
const rat=(a,b=1n)=>{if(!b)throw Error("zero");let g=gcd(a,b);if(b<0n)g=-g;return [a/g,b/g]};
const add=([a,b],[c,d])=>rat(a*d+b*c,b*d), neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>rat(a*c,b*d),div=([a,b],[c,d])=>rat(a*d,b*c),zero=[0n,1n],one=[1n,1n];
const integer=v=>{let q=v.reduce((p,x)=>p*x[1]/gcd(p,x[1]),1n);let y=v.map(([a,b])=>a*(q/b)),g=y.reduce(gcd,0n);return g?y.map(x=>x/g):y};
const mons=[];for(let i=0;i<6;i++)for(let j=i;j<6;j++)for(let k=j;k<6;k++)mons.push([i,j,k]);
const E=[1n,25n,36n],O=[4n,9n,49n],S=62n,w=1260n;const eidx=[[0,1,2],[2,0,1],[1,2,0]],oidx=[[0,1,2],[1,2,0],[2,0,1]];
const T=eidx.map((row,i)=>row.map((j,k)=>rat(S-E[j]-O[oidx[i][k]],3n)));
const R=[],a=[],pts=[];
for(let i=0;i<3;i++){R.push([]);a.push([]);for(let j=0;j<3;j++){let v=Array.from({length:6},()=>zero.slice());v[i]=one;if(j<2)v[3+j]=[-1n,1n];v[5]=T[i][j];R[i][j]=v;pts.push(integer(v));a[i][j]=div(one,add(rat(w,E[eidx[i][j]]*O[oidx[i][j]]),neg(mul(rat(3n),T[i][j]))));}}
for(let k=0;k<2;k++)for(let i=0;i<3;i++){let v=Array.from({length:6},()=>zero.slice());v[5]=one;for(let j=0;j<3;j++){let I=k?j:i,J=k?i:j;for(let l=0;l<6;l++)v[l]=add(v[l],mul(a[I][J],R[I][J][l]));}pts.push(integer(v))}
function solve(A,n){A=A.map(r=>r.slice());let k=0,piv=[];for(let j=0;j<n;j++){let i=A.findIndex((r,i)=>i>=k&&r[j]!==0n);if(i<0)continue;[A[i],A[k]]=[A[k],A[i]];for(let l=k+1;l<A.length;l++){let b=A[l][j],a=A[k][j];if(!b)continue;let f=gcd(a,b);a/=f;b/=f;A[l]=A[l].map((x,h)=>a*x-b*A[k][h]);let d=A[l].reduce(gcd,0n);if(d)A[l]=A[l].map(x=>x/d)}piv.push(j);k++}if(A.slice(k).some(r=>r[n]!==0n))return null;let x=Array.from({length:n},()=>zero.slice());for(let i=k-1;i>=0;i--){let j=piv[i];let z=rat(A[i][n]);for(let l=j+1;l<n;l++)z=add(z,neg(mul(rat(A[i][l]),x[l])));x[j]=div(z,rat(A[i][j]))}return {x,rank:k,piv}}
let eq=[];for(let x of pts)for(let k=0;k<6;k++)eq.push([...mons.map(ind=>ind.reduce((sum,j,ix)=>j===k?sum+x[ind[(ix+1)%3]]*x[ind[(ix+2)%3]]:sum,0n)),0n]);
for(let i=0;i<56;i++)if(mons[i][1]===5){let r=Array(57).fill(0n);r[i]=1n;r[56]=mons[i][0]===5?1n:0n;eq.push(r)}
let sol=solve(eq,56);let coeff=integer(sol.x);
const rank=mat=>solve(mat.map(r=>[...r,0n]),mat[0].length).rank;
const Hess=x=>Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>mons.reduce((s,ind,k)=>s+coeff[k]*ind.reduce((v,h,a)=>v+(h===i?ind.reduce((z,g,b)=>z+(g===j&&a!==b?x[ind[3-a-b]]:0n),0n):0n),0n),0n)));
const hr=pts.map(x=>rank(Hess(x)));
const line=Array(4).fill(0n),x=[1n,1n,1n,-1n,-1n,1n];mons.forEach((ind,i)=>{let k=ind.filter(j=>j===5).length;line[k]+=coeff[i]*ind.reduce((a,j)=>a*x[j],1n)});

const labels=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)labels.push([i,3+j]);
for(let i=0;i<3;i++)labels.push([0,1,2].filter(k=>k!==i));for(let j=0;j<3;j++)labels.push([3,4,5].filter(k=>k!==3+j));
const meet=(a,b)=>a.filter(x=>b.includes(x)).length;
const unit=(n,j)=>Array.from({length:n},(_,i)=>BigInt(+(i===j)));
const kernel1=M=>{let o=solve(M.map(r=>[...r,0n]),M[0].length);let j=Array.from({length:M[0].length},(_,i)=>i).find(i=>!o.piv.includes(i));let X=M.concat([unit(M[0].length,j)]);return solve(X.map((r,i)=>[...r,i===X.length-1?1n:0n]),M[0].length).x;};
const H=labels.map(L=>integer(kernel1(pts.filter((P,i)=>meet(L,labels[i])===1))));
const partitions=[];for(let i=1;i<6;i++)for(let j=i+1;j<6;j++)partitions.push([0,i,j]);
const lines=[],ranks=[];
for(let P of partitions){let I=labels.map((L,k)=>[L,k]).filter(([L])=>meet(P,L)===0||meet(P,L)===2).map(([L,k])=>k), h=I.map(i=>H[i]);let r=rank(h);ranks.push(r);if(r!==5){lines.push(null);continue;}let A=h[0].map((_,i)=>h.map(r=>r[i]));let rel=kernel1(A);let h2=h.map((row,k)=>row.map(x=>mul(rat(x),rel[k])));let a=I.map((l,k)=>[l,k]).filter(([l])=>meet(P,labels[l])===2).map(x=>x[1]),b=I.map((l,k)=>[l,k]).filter(([l])=>meet(P,labels[l])===0).map(x=>x[1]);const sub=(r,s)=>integer(r.map((v,j)=>add(v,neg(s[j]))));let V=[...a.slice(1).map(k=>sub(h2[k],h2[a[0]])),...b.slice(1).map(k=>sub(h2[k],h2[b[0]]))];lines.push(V);}
let hist={};for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)if(lines[i]&&lines[j]){let r=rank([...lines[i],...lines[j]]);hist[r]=(hist[r]||0)+1}console.log({ranks,hist,partitions});

function coords(B,v){return solve(Array.from({length:6},(_,i)=>[...B.map(r=>r[i]),v[i]]),5).x}
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function grad(x){return Array.from({length:6},(_,j)=>mons.reduce((s,ind,k)=>s+coeff[k]*ind.reduce((u,i,ix)=>i===j?u+x[ind[(ix+1)%3]]*x[ind[(ix+2)%3]]:u,0n),0n))}
function curvePoint(hidx,j,k){let ids=labels.map((L,i)=>i).filter(i=>meet(labels[hidx],labels[i])===1),B=ids.slice(0,5).map(i=>pts[i]),c=coords(B,pts[ids[5]]),d=coords(B,pts[ids[6]]),lam=c.map((x,i)=>div(x,d[i]));
for(let t=0n;t<20n;t++){let W=Array.from({length:6},()=>zero.slice());for(let i=0;i<5;i++){let P=one;for(let l=0;l<5;l++)if(l!==i)P=mul(P,add(rat(t),neg(lam[l])));let z=mul(c[i],P);for(let l=0;l<6;l++)W[l]=add(W[l],mul(z,rat(B[i][l])));}
let x=integer(W);if(dot(H[j],x)&&dot(H[k],x))return x;}
}
let triples=[];for(let i=0;i<15;i++)for(let j=i+1;j<15;j++)for(let k=j+1;k<15;k++){let common=labels[i].concat(labels[j],labels[k]);let distinct=new Set(common).size;if(distinct===6||distinct===3)triples.push([i,j,k]);}

const p=1009n,mod=a=>(a%p+p)%p,inv=a=>{a=mod(a);let b=1n,e=p-2n;while(e){if(e&1n)b=mod(b*a);a=mod(a*a);e>>=1n}return b};
function solver(A,n){A=A.map(r=>r.map(mod));let k=0,piv=[];for(let j=0;j<n;j++){let i=A.findIndex((r,i)=>i>=k&&r[j]!==0n);if(i<0)continue;[A[i],A[k]]=[A[k],A[i]];let v=inv(A[k][j]);A[k]=A[k].map(x=>mod(x*v));for(let l=0;l<A.length;l++)if(l!==k&&A[l][j]){let b=A[l][j];A[l]=A[l].map((x,h)=>mod(x-b*A[k][h]));}piv.push(j);k++}if(A.slice(k).some(r=>r[n]))throw Error("inconsistent");let x=Array(n).fill(0n);piv.forEach((j,i)=>x[j]=A[i][n]);return {rank:k,x}}
const mon3=[];for(let i=0;i<3;i++)for(let j=i;j<3;j++)for(let k=j;k<3;k++)mon3.push([i,j,k]);
const [i,j,k]=triples[3];
let X=curvePoint(i,j,k),g=grad(X),den=dot(H[j],X)*dot(H[k],X),z=H[i].findIndex(v=>v!==0n),lambda=rat(g[z],den*H[i][z]);
let G=integer(mons.map((ind,kidx)=>add(rat(coeff[kidx]),neg(mul(lambda,rat([ [0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0] ].map(pi=>H[i][ind[pi[0]]]*H[j][ind[pi[1]]]*H[k][ind[pi[2]]]).reduce((a,b)=>a+b,0n)/BigInt(ind[0]===ind[2]?6:ind[0]===ind[1]||ind[1]===ind[2]?2:1)))))));
let GE=x=>mod(mons.reduce((s,m,k)=>s+G[k]*m.reduce((v,j)=>mod(v*x[j]),1n),0n)),GG=x=>Array.from({length:6},(_,j)=>mod(mons.reduce((s,ind,k)=>s+G[k]*ind.reduce((u,i,ix)=>i===j?u+x[ind[(ix+1)%3]]*x[ind[(ix+2)%3]]:u,0n),0n)));
let seed=1234567;const rnd=()=>BigInt((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%1009);let eqD=[];
for(let n=0;n<100;n++){let x=Array.from({length:6},rnd),y=GG(x);eqD.push([...mons.map(m=>m.reduce((v,j)=>mod(v*y[j]),1n)),mod(GE(x)**2n)]);}
let dual=solver(eqD,56);let D=Array(10).fill(0n);

const hs=[H[i],H[j],H[k]];for(let l=0;l<56;l++){let m=mons[l];for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++){let ind=[a,b,c].sort((a,b)=>a-b),idx=mon3.findIndex(q=>q.every((v,s)=>v===ind[s]));D[idx]=mod(D[idx]+dual.x[l]*hs[a][m[0]]*hs[b][m[1]]*hs[c][m[2]]);}}
let m2=[],m4=[];for(let a=0;a<3;a++)for(let b=a;b<3;b++){m2.push([a,b]);for(let c=b;c<3;c++)for(let d=c;d<3;d++)m4.push([a,b,c,d]);}
let M=Array.from({length:15},()=>Array(18).fill(0n));mon3.forEach((m,l)=>{for(let j=0;j<3;j++){let count=m.filter(v=>v===j).length;if(!count)continue;let r=m.slice();r.splice(r.indexOf(j),1);m2.forEach((s,k)=>{let ix=[...r,...s].sort((a,b)=>a-b),h=m4.findIndex(v=>v.every((x,i)=>x===ix[i]));M[h][6*j+k]=mod(M[h][6*j+k]+BigInt(count)*D[l]);});}});
let sm=solver(M.map(r=>[...r,0n]),18);console.log({triple:[i,j,k],dualRank:dual.rank,modulus:String(p),D:D.map(String),smoothRank:sm.rank});

if(dual.rank!==56||sm.rank!==15)throw Error("net not certified smooth");

```
