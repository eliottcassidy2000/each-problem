# Mass six has four everywhere-locally-soluble flexless projective classes

30 December 2026. The exact mass-five result removed all nontrivial torsor candidates from its unresolved bivariate bank; at mass six this method genuinely changes. This is a partial classification, **not** a proof that these curves have no rational points or that H_3(6)=63.

## Bounded search and first partition

Use the same canonical signed-bivariate search as [the mass-five rational-root bank](https://github.com/eliottcassidy2000/each-problem/commit/a3f4ada883e799ada1f009b384c92b3dc7969dce): exact degree3, nonzero positive constant, both variables appearing with exponent >=2. Coefficient mass6 gives 2,145 x/y sign/swap classes. 1,886 have a witness by height30; scan the remaining 259 through height300, obtaining 11 more witnesses (1,897 solved, 248 still unclassified at that point). The largest new verified least height is 63, independently found by [Parmenides](https://github.com/eliottcassidy2000/each-problem/commit/d4bc6a5f51e5da689013618d61f6ac72a53aa355), for 1−2x−y²−x³−y³ at (25/63,−46/63). The exact integer search uses 54,700 root tests through height30 and 17,391,770 through300 on the remaining bank. At H=300 the unreduced evaluation bound 6H^6 < 2^53 ensures exact JS integer evaluation.

Among the remaining 248:
- 226 have rational flexes at original infinity and nonzero Weierstrass discriminant, using the exact flex coordinate compiler from [mass-five torsion audit](https://github.com/eliottcassidy2000/each-problem/commit/aa0de9fb2cad25e4a85931a2c3300d2ba42d7b60).
- 22 have no rational point at infinity, by rational-root theorem for their binary leading cubic. Of these, six have no primitive projective solution mod9 and four none mod4. Hence 10 are genuinely locally insoluble. The 12 remaining are ALL everywhere locally soluble, smooth, and have NO rational flex anywhere.

The ten exclusions (coefficient order constant,x,y,x²,xy,y²,x³,x²y,xy²,y³) are:
```
1,-1,-1,0,0,0,-2,0,0,1 | 3^2
1,-1,0,0,0,-1,-1,-1,0,1 | 2^2
1,-1,0,0,0,-1,1,-1,0,-1 | 2^2
1,-1,0,0,0,0,1,0,0,-3 | 3^2
1,-1,0,0,0,1,-1,-1,0,-1 | 2^2
1,-1,0,0,0,1,1,-1,0,1 | 2^2
1,0,0,-1,0,0,-1,-1,0,-2 | 3^2
1,0,0,-1,0,0,-1,0,0,-3 | 3^2
2,0,0,0,0,1,-1,0,1,-1 | 3^2
3,0,0,0,0,0,-1,-1,0,1 | 3^2
```

## Four marked projective classes, not twelve separate torsors

Under signed coordinate permutations of the three homogeneous coordinates (now allowing Z to permute with X/Y and multiplying the whole equation by −1), the 12 collapse to exactly four signed-permutation orbits, each of size three within this bank:
```
1,-1,-1,0,0,0,-1,0,-1,1 : 1,-1,-1,0,0,0,-1,0,-1,1 ; 1,-1,0,0,0,-1,-1,0,-1,-1 ; 1,0,0,1,0,1,-1,-1,0,1
1,-1,0,0,-1,0,-1,0,0,-2 : 1,-1,0,0,-1,0,-1,0,0,-2 ; 1,0,0,0,-1,1,-2,0,0,-1 ; 2,0,0,0,-1,0,-1,-1,0,-1
1,-1,0,0,0,-1,-2,0,0,-1 : 1,-1,0,0,0,-1,-2,0,0,-1 ; 1,-1,0,0,0,0,1,-1,0,-2 ; 2,0,0,0,0,1,-1,-1,0,1
1,-1,0,0,0,-1,1,0,0,-2 : 1,-1,0,0,0,-1,1,0,0,-2 ; 1,0,0,-1,0,0,-1,0,1,-2 ; 2,-1,0,0,0,0,1,-1,0,1
```
An affine solution on any is a projective solution, and conversely since there is no rational point at its designated infinity. This identifies four arithmetic problems; it does not assert that no larger projective equivalence might relate the four.

## Everywhere-local and flexless certificates

For each form, assemble the 18 rows consisting of the three homogeneous partial quadratics multiplied by the six degree-two monomials, indexed by the fifteen degree-four monomials. A full-rank 15x15 minor implies there is no common projective gradient zero: all degree-four monomials lie in the ideal. A nonzero integer minor certifies smoothness in characteristic zero and every finite characteristic not dividing it. At every such prime the smooth genus-one curve has a finite-field point by the Hasse bound, and it lifts. At the finitely many prime divisors listed below we explicitly give a smooth projective residue point, hence a local point by Hensel. Odd homogeneous degree ensures a real point, and smoothness gives a real projective local solution. Thus every completion of Q is covered, not merely primes below a chosen cutoff.

For no rational flex, select the listed good primes 5,7,11. The homogeneous Hessian determinant in characteristic different from 2,3 detects flexes of a smooth plane cubic. Exhaust all projective points over that field: no common zero of the cubic and Hessian. Any rational flex would reduce to such a point under good reduction, impossible.

Each row below gives F coefficients | exact integer Macaulay minor | all distinct prime factors with coordinates of an explicit smooth point | good no-flex prime. Divisor candidates are factored by trial division, including 67049. Minor selected by modular pivoting and evaluated by Bareiss.
```
1,-1,-1,0,0,0,-1,0,-1,1 | -10222281 | 3:2,0,1 23:0,13,1 31:2,17,1 59:0,17,1 | 11
1,-1,0,0,-1,0,-1,0,0,-2 | -32585814 | 2:1,1,1 3:2,0,1 67049:0,17484,1 | 5
1,-1,0,0,0,-1,-2,0,0,-1 | 788812992 | 2:1,0,1 3:1,1,0 11:0,2,1 29:1,9,1 53:0,43,1 | 7
1,-1,0,0,0,-1,-1,0,-1,-1 | -10222281 | 3:2,0,1 23:0,7,1 31:1,27,1 59:0,15,1 | 11
1,-1,0,0,0,-1,1,0,0,-2 | -304756992 | 2:0,1,1 3:2,1,0 23:0,20,1 71:2,56,1 | 5
1,-1,0,0,0,0,1,-1,0,-2 | -29215296 | 2:1,1,1 3:0,2,1 11:0,8,1 29:0,19,1 53:0,3,1 | 7
1,0,0,-1,0,0,-1,0,1,-2 | -67723776 | 2:0,1,0 3:0,2,1 23:0,13,1 71:0,29,1 | 5
1,0,0,0,-1,1,-2,0,0,-1 | 391029768 | 2:1,1,1 3:0,2,1 67049:0,13402,1 | 5
1,0,0,1,0,1,-1,-1,0,1 | -30666843 | 3:0,1,1 23:0,6,1 31:0,21,1 59:4,3,1 | 11
2,-1,0,0,0,0,1,-1,0,1 | 22574592 | 2:0,0,1 3:0,1,1 23:0,7,1 71:0,22,1 | 5
2,0,0,0,-1,0,-1,-1,0,-1 | -21723876 | 2:1,1,1 3:0,2,1 67049:0,27730,1 | 5
2,0,0,0,0,1,-1,-1,0,1 | -14607648 | 2:0,1,1 3:2,0,1 11:1,2,1 29:0,10,1 53:1,32,1 | 7
```

## A conditional rank-zero exclusion without computing a Kummer torsor

Let C be one of these smooth curves, E=Jac(C). At a good prime p, #C(F_p)=#E(F_p) since a finite-field point trivializes the genus-one torsor. For the four chosen representatives, exact point counts at good primes are recorded below. In each case at one good prime the count is not divisible by 3, so rational E[3] is trivial by prime-to-p torsion injection. If E(Q) has rank zero, multiplication by 3 is therefore bijective on its finite rational group. Were C(Q) nonempty, choose a rational origin P. The rational hyperplane divisor H of degree3 gives the element [H−3P] in E(Q). Divisibility by 3 yields rational Q on C with H linearly equivalent to 3Q. By the complete plane degree-three embedding that means a rational flex Q: a line cuts out precisely 3Q. Contradiction. Thus **rank zero implies global insolubility for all four**, despite local solubility. Establishing rank zero (or finding a point if rank positive) is now the separate arithmetic task. No assumption of BSD or Sha finiteness is made.
```
1,-1,-1,0,0,0,-1,0,-1,1 | p=5,7,11,13,17,19,29,37,41,43,47,53,61,67,71,73,79,83,89,97 | #=2,4,12,11,21,14,22,42,32,40,56,59,68,80,80,73,81,70,108,93 | excludes rational 3-torsion at 5
1,-1,0,0,-1,0,-1,0,0,-2 | p=5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97 | #=3,4,12,9,26,18,30,35,34,39,36,49,54,57,61,68,76,82,71,66,75,96,79 | excludes rational 3-torsion at 7
1,-1,0,0,0,-1,-2,0,0,-1 | p=5,7,13,17,19,23,31,37,41,43,47,59,61,67,71,73,79,83,89,97 | #=2,6,8,21,24,28,27,46,40,43,48,59,72,52,74,66,84,72,84,96 | excludes rational 3-torsion at 5
1,-1,0,0,0,-1,1,0,0,-2 | p=5,7,11,13,17,19,29,31,37,41,43,47,53,59,61,67,73,79,83,89,97 | #=3,4,12,15,17,16,24,37,35,38,38,56,66,46,56,61,72,80,66,86,97 | excludes rational 3-torsion at 7
```

## Replay of the finite certificates

The same exact coefficient vectors from the bounded rational-root bank are evaluated by the following routines; all integer residue evaluations at these primes lie safely within exact Number range, while the determinant uses BigInt.

```js

const mon=[[0,0,3],[1,0,2],[0,1,2],[2,0,1],[1,1,1],[0,2,1],[3,0,0],[2,1,0],[1,2,0],[0,3,0]];
const ms=d=>{let a=[];for(let i=0;i<=d;i++)for(let j=0;j<=d-i;j++)a.push([i,j,d-i-j]);return a};
function mac(F){let G=[0,1,2].map(j=>mon.map((m,i)=>{let q=m.slice(),a=q[j]--;return {q,c:a*F[i]}}).filter(z=>z.c)),keys=new Map(ms(4).map((m,i)=>[m.join(""),i]));return G.flatMap(g=>ms(2).map(t=>{let row=Array(15).fill(0);for(let {q,c}of g){let k=q.map((x,j)=>x+t[j]).join("");row[keys.get(k)]+=c}return row}))}
function minor(R,p){let M=R.map(r=>r.map(x=>(x%p+p)%p)),ids=R.map((_,i)=>i),mod=x=>(x%p+p)%p,r=0;for(let j=0;j<15;j++){let k=M.findIndex((x,i)=>i>=r&&x[j]);if(k<0)continue;[M[k],M[r]]=[M[r],M[k]];[ids[k],ids[r]]=[ids[r],ids[k]];let iv=1;while(mod(M[r][j]*iv)!==1)iv++;M[r]=M[r].map(x=>mod(x*iv));for(let i=r+1;i<M.length;i++){let a=M[i][j];M[i]=M[i].map((x,k)=>mod(x-a*M[r][k]))}r++}if(r!==15)return null;return ids.slice(0,15).map(i=>R[i].map(BigInt))}
function det(M){M=M.map(r=>r.slice());let prev=1n,s=1n,n=M.length;for(let k=0;k<n-1;k++){let j=M.findIndex((r,i)=>i>=k&&r[k]);if(j<0)return 0n;if(j!==k){[M[j],M[k]]=[M[k],M[j]];s=-s}let a=M[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let x=M[i][j]*a-M[i][k]*M[k][j];if(x%prev)throw Error("Bareiss");M[i][j]=x/prev}for(let i=k+1;i<n;i++)M[i][k]=0n;prev=a}return s*M[n-1][n-1]}
function factors(n){n=n<0n?-n:n;let ans=[];for(let p=2n;p*p<=n;p+=(p===2n?1n:2n)){if(n%p===0n){ans.push(Number(p));while(n%p===0n)n/=p}}if(n>1n)ans.push(Number(n));return ans}
const val=(F,t)=>F.reduce((s,c,i)=>s+c*mon[i].reduce((q,k,j)=>q*t[j]**k,1),0);
function grad(F,t){return [0,1,2].map(j=>F.reduce((s,c,i)=>{let m=mon[i].slice();if(!m[j])return s;let k=m[j]--;return s+c*k*m.reduce((q,k,j)=>q*t[j]**k,1)},0))}
function findSmooth(F,p){for(let a=0;a<p;a++)for(let b=0;b<p;b++){let t=[a,b,1];if(val(F,t)%p===0&&grad(F,t).some(x=>x%p!==0))return t}for(let a=0;a<p;a++){let t=[a,1,0];if(val(F,t)%p===0&&grad(F,t).some(x=>x%p!==0))return t}let t=[1,0,0];if(val(F,t)%p===0&&grad(F,t).some(x=>x%p!==0))return t;return null}
function hess(F,t){return [0,1,2].map(i=>[0,1,2].map(j=>F.reduce((s,c,k)=>{let m=mon[k].slice();if(!m[i])return s;let a=m[i]--;if(!m[j])return s;let b=m[j]--;return s+c*a*b*m.reduce((q,k,j)=>q*t[j]**k,1)},0)))}
function d3(A){return A[0][0]*(A[1][1]*A[2][2]-A[1][2]*A[2][1])-A[0][1]*(A[1][0]*A[2][2]-A[1][2]*A[2][0])+A[0][2]*(A[1][0]*A[2][1]-A[1][1]*A[2][0])}
function noFlex(F,p){for(let a=0;a<p;a++)for(let b=0;b<p;b++){let t=[a,b,1];if(val(F,t)%p===0&&d3(hess(F,t))%p===0)return false}for(let a=0;a<p;a++){let t=[a,1,0];if(val(F,t)%p===0&&d3(hess(F,t))%p===0)return false}return !(val(F,[1,0,0])%p===0&&d3(hess(F,[1,0,0]))%p===0)}

```

Three archive lenses: [native paired cofactor field](https://github.com/eliottcassidy2000/math/commit/f2f8f8166f1987f3caf362b7cfe4f52ee2dba10b) keeps the tangent mark; [marked Zeckendorf–Ferrers split-line cube](https://github.com/eliottcassidy2000/math/commit/7760b5b795ff60d6657f6b7aaf068307ef8d6c2e) separates finite orbit coordinates from actual gluing; [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) suggests retaining the small independent local signatures. Unlike the previous mass-five flex bank, these exact previously unresolved representatives need a genus-one arithmetic argument, not just an affine infinity exclusion. No unrestricted cubic PR algorithm is supplied.
