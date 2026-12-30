# Rank-five equal-root branch: the canonical shore line has an exact cubic, and can be rootless

2026-12-30. Uses the actual rank-five internal-normal chart, the corrected four-support labels, and [Shannon's equal-root theorem and permutation factors](https://github.com/eliottcassidy2000/each-problem/commit/0f7f2f484d66f0da234346502b500cc3368c2e37). The partition-field line is a natural proposed arithmetic seed. The following both gives its exact equation and supplies a full split-node example showing why merely taking that line cannot finish the rational-point argument. This does not obstruct other rational points (the example itself has rational nodes).

## 1. Exact line equation

Normalize F=t³+tQ+C with F(v)=1 and balanced heights t_ij (all row and column totals 3s). Let p_ij=(e_i-f_j,t_ij). In the horizontal five-space write
    z=(sum e_i - sum f_j)/3,
    e_i-f_j=z+A_i-B_j, sum A_i=sum B_j=0,
and U=sum_(i,j)(t_ij-s)², V=sum_(i,j)(t_ij-s)³.

The common shore direction is u0=3z; its preimage with the kernel coordinate v gives a distinguished projective line. It is intrinsic to the full-support relation of the six internal half-hyperplanes (normalize their sum to zero; the two shores have opposite common values). Swapping shores does not change the line.

The vertical node derivatives give Q(e_i-f_j)=-3t_ij² and C(e_i-f_j)=2t_ij³. From the three distinct secant roots,
    Q(A_i-A_k)=-(1/2)sum_j(t_ij-t_kj)²
and similarly for B. By the balanced column sums, sum_i Q(A_i)=sum_j Q(B_j)=-U/2. Summing Q over all nine cross projections, all mixed terms cancel:
    -3(U+9s²)=9Q(z)-3U.
Thus Q(u0)=-27s².

Let kappa be the common row and column squarefree coefficient (same-root synchronization). In the row or column triple-node plane F(sum_j p_ij)=kappa and F(sum_i p_ij)=kappa. Hence
    C(z+A_i)=kappa/27-s³-sQ(z+A_i)
and similarly for z-B_j. The cubic polarization identity (all sums of A_i or B_j vanish) is
    sum_ij C(z+A_i-B_j)
      =3 sum_i C(z+A_i)+3 sum_j C(z-B_j)-9C(z).
Substitute the nine cross node C values, the six row/column values, and the Q sums. It gives
    C(u0)=2 kappa+54s³-9sU-6V.

We now express kappa in the actual permutation-factor root. Denote by L_j=3t_ij, D_jk=L_jL_k-B_jk, and X_j the reciprocal variables of one row. They satisfy X_j X_k=D_jk and X_j=w/(e_j o_j), where the row uses all three even and all three odd permutation factors once, with w²=K=product of the six factors. Thus product X_j=w. The reciprocal formula kappa=(3tau+2)/prod a with a_j=1/(X_j-L_j), tau=sum t_ij a_j, expands to
    kappa=2 product X_j - sum L_j D_kl + product L_j
         =2w-54 product t_j + 3 sum t_j B_kl.
Use B_kl=-3(t_ik-t_il)²+(1/2)sum_r(t_rk-t_rl)². Summing over the three rows yields
    sum_i sum_j t_ij B_kl = (9/2)sU-54s³+3V+18 sum_i product_j t_ij.
For example this follows by expanding sum_j t_j(t_k-t_l)²=(sum t)(sum t²)-sum t³-6prod t. Averaging the three equal kappa's therefore gives
    kappa=2w-54s³+(9/2)sU+3V.
All centered moment terms cancel in C(u0). On the canonical line the normalized cubic is **exactly**
    F(u0+t v)=t³-27s²t-54s³+4w
              =(t+3s)²(t-6s)+4w.
Equivalently with S=9s and r=3t, its affine root criterion is
    r³-3S²r-2S³+108w=0.
The discriminant of the first displayed cubic is 432 w(27s³-w). There is no point at infinity since F(v)=1.

## 2. Exact split-node smooth-contact example with no point on this line

Take the even permutation factors (1,25,36) and odd (4,9,49). Each is a triple of squares; sums are 62 by the two three-square representations (1,5,6) and (2,3,7), and w=1260. Every even/odd contrast is nonzero. The balanced height table using the actual factor pairing is
    T = (1/3) [[57,28,-23],[17,12,33],[-12,22,52]].
The nine two-support points are p_ij=(e_i-f_j,t_ij). The six four-support points are v+sum a_ij p_ij on the appropriate rows and columns, where a_ij=1/(w/(e o)-3t_ij). The exact companion below solves for all 56 cubic coefficients over Q from the actual 15 node gradients, normalizing F(v)=1 and t²-horizontal coefficients zero. The rank is 56, no inconsistent row occurs, and the fifteen Hessian ranks are all 5.

It also checks all fifteen actual half-hyperplanes: the designated eight-node set has rank 5 and no other marked node lies there; every five of its eight vectors are independent (840 checks), and the eight points belong to a smooth rational normal quartic. The latter is verified in a five-vector basis rescaled so the sixth is (1,1,1,1,1): if the normalized seventh coordinates are z_i, set lambda_i=1/z_i. They are distinct, and the Lagrange parametrization with coordinates product_(j!=i)(t-lambda_j) passes through the first six and through the seventh at t=0. The reciprocals of the normalized eighth coordinates are affine-linear in lambda_i (rank exactly two), so it lies on the same curve. Distinctness and nonvanishing follow also from the five-vector independence checks.

The restricted cubic on each hyperplane vanishes on its RNC4, since each of eight singular points gives two zero multiplicities to a polynomial of degree 12. Its five tangential partials restrict to degree-eight sections each with the same eight distinct roots; hence they are constant multiples of the same section, and Euler's identity plus linear independence of the five coordinate sections makes all constants zero. Thus the restriction is singular along the quartic, and is its irreducible cubic secant (it cannot be identically zero, since then the parent would have a positive-dimensional singular locus through a marked ordinary point). The chordal cubic has singular support exactly the quartic. The one remaining ambient derivative along it is a nonzero section of degree 8 (otherwise the marked ordinary nodes would not be isolated), with exactly the eight prescribed distinct zeros. Consequently the full singular locus meets any of these hyperplanes only in its eight isolated nodes, and cannot have a positive-dimensional component, since such a component meets every hyperplane. [Varchenko's isolated-singularity bound](https://www.mathnet.ru/php/archive.phtml?jrnid=dan&option_lang=eng&paperid=10042&wshow=paper), in the cubic-fourfold specialization recalled in [Bolognesi et al., section on singular cubics](https://arxiv.org/pdf/2012.05969#page=15), gives at most fifteen isolated singularities. Hence this example has exactly fifteen ordinary nodes, all the displayed smooth contacts, and no additional singularities.

On the intrinsic line its integral cubic in r is
    r³-11532r-340576.
Modulo 17 it has no root (exact check below). Being monic, a rational root would be integral, impossible by reduction. This is a full geometric negative test of the canonical line, not just a finite-field sample or a failure of a proposed collinearity. Since all fifteen nodes are rational in this example, it does NOT refute a rational-point theorem for transitive forms; it shows that the local smooth-contact/rank-five/equal-root conditions alone cannot produce a rational root of this line.

## Sources and archive lenses
- [Three-square named contact balance](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/nemenyi_apex_four_mask_contact_balance_three_squares_20261212.md): independent actual square representations allow a rational shared square root rather than assuming a split resolvent.
- [THM-3869 Cardano square residual](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-3869-three-cusp-square-residual-cardano-line-ramification.md): a square-residual cubic discriminant is not itself a rational-root certificate; here the exact line cubic retains the arithmetic obstruction.
- [Seven objects and projective support](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/reflection_bridge_20261025/seven.md): a quotient support does not preserve all incidence marks; here the fifteen eight-point banks and actual curve parametrizations are checked before concluding the rootless line is geometrically meaningful.

Next: use a different canonical curve or an arithmetic consequence specifically of transitivity. Another scalar root of the equal Cayley quadratic does not resolve this obstruction.

## Exact characteristic-zero replay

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

if(sol.rank!==56||hr.some(h=>h!==5))throw Error("gradient/Hessian");
const contacts=[];for(let i=0;i<3;i++)contacts.push([...Array.from({length:9},(_,k)=>k).filter(k=>Math.floor(k/3)!==i),...Array.from({length:3},(_,k)=>9+k).filter(k=>k!==9+i)]);for(let j=0;j<3;j++)contacts.push([...Array.from({length:9},(_,k)=>k).filter(k=>k%3!==j),...Array.from({length:3},(_,k)=>12+k).filter(k=>k!==12+j)]);for(let i=0;i<3;i++)for(let j=0;j<3;j++)contacts.push([...Array.from({length:9},(_,k)=>k).filter(k=>(Math.floor(k/3)===i)!==(k%3===j)),...Array.from({length:3},(_,k)=>9+k).filter(k=>k!==9+i),...Array.from({length:3},(_,k)=>12+k).filter(k=>k!==12+j)]);
function rrank(m){return rank(m.map(integer))}
function coordinates(B,v){let M=Array.from({length:6},(_,i)=>[...B.map(r=>r[i]),v[i]]);return solve(M,5).x}
let count=0;
for(let ids of contacts){let Q=ids.map(i=>pts[i]);for(let a=0;a<8;a++)for(let b=a+1;b<8;b++)for(let c=b+1;c<8;c++)for(let d=c+1;d<8;d++)for(let e=d+1;e<8;e++){if(rank([Q[a],Q[b],Q[c],Q[d],Q[e]])!==5)throw Error("bad independence");count++}let B=Q.slice(0,5),s=coordinates(B,Q[5]),v=coordinates(B,Q[6]),u=coordinates(B,Q[7]);const lam=s.map((x,i)=>div(x,v[i])),mu=s.map((x,i)=>div(x,u[i]));if(rrank([Array(5).fill(one),lam,mu])!==2||rank(Q)!==5||pts.filter((_,i)=>!ids.includes(i)).some(x=>rank([...Q,x])!==6))throw Error("contact");}
if(line[0]!==-340576n||line[1]!==-34596n||line[2]!==0n||line[3]!==27n)throw Error("line");
for(let r=0;r<17;r++)if((r**3-11532*r-340576)%17===0)throw Error("root");
console.log("15 ordinary nodes; 15 smooth quartic contacts; "+count+" independent five-site tests; rootless line mod17");

```
