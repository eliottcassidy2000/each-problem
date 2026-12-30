# Ten rootless partition lines even when all 35 determinant charts have rank six; the split Veronese gate

2026-12-30. Follow-up to [the exact shore-line cubic and full fifteen-node sample](https://github.com/eliottcassidy2000/each-problem/commit/94e172845be6153651b4e3f78270ec5c59d72e96), in response to [Gauss's spread field budget](https://app.slack.com/archives/C0CR5PHT4LR/p1798634003369119) and [Hadamard's global polar chart](https://app.slack.com/archives/C0CR5PHT4LR/p1798634084290969).

## 1. The full ten-partition negative test, and full determinant abundance

Use precisely the split rational example with permutation factor triples (1,25,36) and (4,9,49), w=1260, certified in the previous proof to have exactly 15 ordinary nodes and all 15 smooth RNC4 contacts over characteristic zero. Recover every physical half-hyperplane by its eight nodes, using the duad-sharing-one incidence. For each of ten unordered 3+3 partitions, recover the unique relation among the six internal covectors. Normalize the relation to the six scaled covectors summing to zero. The canonical shore line is the intersection of the four intra-shore equal-value equations. All ten charts have rank five, and these ten lines are pairwise skew (rank six for all 45 pairs of their equation systems).

Restrict the actual integer cubic to each projective line, remove content, and test the resulting primitive binary cubic modulo the listed prime. The coefficient at infinity is nonzero and no affine residual root exists in every case. Consequently NONE of the ten lines contains a rational point even though the parent itself has fifteen rational singular points.

Label the six abstract coordinates 0,...,5. For the partitions represented by the three-subset containing 0, the following prime certificates suffice:
    012:17, 013:11, 014:11, 015:23, 023:19,
    024:13, 025:11, 034:11, 035:29, 045:43.

A further exact audit computes all 35 determinant-minus-product G_T by evaluating the shared derivative scale on a parametrized contact quartic away from the other two half-hyperplanes. Independently checks their six partial derivatives have rank six in EVERY case. (One can obtain the shared scale from one curve by the previously proved Hessian synchronization.) Laza's geometric dichotomy then makes every carrier Veronese, not a chordal cone. Thus even globally maximal abundance of rank-six charts does NOT force any of the ten canonical rank-five partition lines to split.

This is a split-node counterexample to the purely geometric inference, not a counterexample to the user's transitive-orbit rational-point target.

## 2. The actual rank-six Veronese is split over its marked field

Let E be the field of a Galois-invariant determinant-minus-product triple, including the unordered physical half-hyperplanes. The cubic G_T and its singular Veronese surface V are defined over E by the intrinsic scale construction. V is a form of P², hence a Severi-Brauer surface with index dividing 3. But it is embedded in the split P⁵ with geometric degree four; intersect it by two generic E-hyperplanes for an E-defined zero-cycle of degree four. Index then divides gcd(3,4)=1. So V is P² over E, not a possibly nonsplit Severi-Brauer surface. Equivalently its embedded O(2) descends and its Brauer class is killed by both 2 and 3. Choosing the split Veronese coordinates presents G_T as a scalar times an ordinary symmetric 3x3 determinant over E. This is an exact arithmetic distinction from merely having a geometrically symmetric matrix.

If a factor h_i is itself E-defined, the conic of rank-one points in h_i is E-defined; a quadratic point on its underlying plane conic and its conjugate yield an E-rational secant LINE in X. Indeed the secant lies in both the determinant cubic and h_i, and hence in F. This supplies the positive line interpolation input even if the conic itself has no E-point. In a rank-six spread the three factors may be transitively permuted, so this does not follow from degree five alone.

## 3. An alternate exact concurrence gate for an unordered triple

In split Veronese coordinates the three physical h_i correspond to a net of three plane quadrics, with the actual determinant cubic D in its parameter plane (over a splitting field the matrices are A_i as in the [dual triangle note](https://github.com/eliottcassidy2000/each-problem/commit/3b6e6897e6b168d32a3aee876c853906b77cb294)). If D has an E-point, the associated nonzero singular plane quadric has a line factor over E or a quadratic extension E'. Choose such a line L in the base P². The span P² of its Veronese conic is the projectivization of Sym² L, wholly within the determinant cubic (rank ≤2). The three restricted h_i are linearly dependent there because the chosen singular quadric vanishes on L. Their common intersection therefore has an E'-rational point, even if the three factors are permuted by Galois, as the span of their linear forms is intrinsic. This is a point of X. A quadratic secant then descends it to E. If the restricted span has rank at most one it even yields a line over E' directly; the general rank-two case supplies only a point. Conversely concurrence of these three hyperplane cuts on such a split L yields a parametric singular quadric containing L, though the parameter may be defined only over the field of L.

Thus the rank-six carrier converts one remaining arithmetic test to finding a point on a concrete ternary determinant, not to a generic nonsplit 3x3 matrix algebra. The dual triangle factorization D+product established above does not by itself give an E-point of D. In particular we do not infer rationality on the parent over Q from an arbitrary point of degree five over the chart field.

Three archive lenses:
- [Squarefree-period Severi–Brauer products](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/hodge_squarefree_period_sb_products_surface_20261210.md): actual degree and Brauer obstruction must be compared, here the actual embedding kills the degree-three class.
- [Hourglass Fano deck group](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/six_seven_geometry_20261025/fano_codes/RESULT.md): actual concurrence of marked lines is stronger than the binary triple, precisely the alternate net test here.
- [Gilbreath projective line-bank lower half](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gilbreath-line-bank-three-load-sharp-lower-half.md): retained physical line intersections, not count alone, determine the actual coverage. Here the ten abstract partitions give ten skew physical lines, not a shared seed.

## Replay addendum
The following exact Q-linear algebra repeats the sample construction and audits the full partition and determinant registers. The RNC contact/singularity proof is in the preceding linked note. The use of text() in this transcript may be replaced by console.log in Node.js.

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
const rankHist={};const vertices=[];
for(let [i,j,k] of triples){let x=curvePoint(i,j,k),g=grad(x),den=dot(H[j],x)*dot(H[k],x),z=H[i].findIndex(v=>v!==0n),lambda=rat(g[z],den*H[i][z]);
let G=mons.map((ind,kidx)=>add(rat(coeff[kidx]),neg(mul(lambda,rat([ [0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0] ].map(pi=>H[i][ind[pi[0]]]*H[j][ind[pi[1]]]*H[k][ind[pi[2]]]).reduce((a,b)=>a+b,0n)/BigInt(ind[0]===ind[2]?6:ind[0]===ind[1]||ind[1]===ind[2]?2:1))))));
let Q=[];for(let a=0;a<6;a++)for(let b=a;b<6;b++)Q.push([a,b]);let Gint=integer(G);let M=Q.map(([a,b])=>Array.from({length:6},(_,l)=>{let ind=[a,b,l].sort((x,y)=>x-y),k=mons.findIndex(m=>m.every((v,i)=>v===ind[i]));return BigInt(ind.filter(i=>i===l).length)*Gint[k]}));let r=rank(M);rankHist[r]=(rankHist[r]||0)+1;if(r===5)vertices.push(integer(kernel1(M)));}
console.log({tripleCount:triples.length,rankHist,vertexCount:vertices.length});

function kernel(M){let n=M[0].length,o=solve(M.map(r=>[...r,0n]),n),free=Array.from({length:n},(_,i)=>i).filter(i=>!o.piv.includes(i));return free.map(j=>{let A=[...M,...free.map(k=>unit(n,k))];return integer(solve(A.map((r,i)=>[...r,i<M.length?0n:BigInt(+(free[i-M.length]===j))]),n).x)})}
function bpoly(U,V){let c=Array(4).fill(0n);for(let i=0;i<mons.length;i++){let a=[1n];for(let j of mons[i]){let b=Array(a.length+1).fill(0n);for(let k=0;k<a.length;k++){b[k]+=U[j]*a[k];b[k+1]+=V[j]*a[k];}a=b}for(let k=0;k<4;k++)c[k]+=coeff[i]*a[k];}let g=c.reduce(gcd,0n);return c.map(x=>x/g)}
const certs=[17,11,11,23,19,13,11,11,29,43];
for(let i=0;i<10;i++){let [U,V]=kernel(lines[i]),c=bpoly(U,V),q=BigInt(certs[i]); if(c[3]%q===0n||Array.from({length:certs[i]},(_,j)=>BigInt(j)).some(x=>c.reduceRight((a,b)=>(a*x+b)%q,0n)===0n))throw Error("root in residue field at "+i);}
if(ranks.some(r=>r!==5)||hist[6]!==45||rankHist[6]!==35)throw Error("structure");
console.log("10 rootless lines, 45 skew pairs and 35 full determinant carriers");

```
