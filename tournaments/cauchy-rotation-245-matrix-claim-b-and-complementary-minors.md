# Matrix-valued Claim B: reciprocal boundary registers and all complementary exterior minors

2026-12-24 · Cauchy rotation 245/5413. Source [March5 S10 THM-016](https://github.com/eliottcassidy2000/math/commit/6f4b270b34cc581fa3901d68d4ade10234eaf1db) proved scalar alternating path-start/end identity. Rotation243 gave squarefree reciprocal resolvent; here lift it to arbitrary number of marked boundary modes, with exact defect.

Let X=diag(x_1,...,x_n), x_i²=0; P=(I−XA)^−1X; Q=P(−X). Let B be symmetric completion of A+A^T off diagonal. For supplied n×r matrices U,V with E=B−UV^T (diagonal free), define
M_−=I_r+V^TQU, N_+=I_r+V^TP^TU.
Then exact matrix identity
**M_− N_+ = I_r− V^T Q E P^T U.**
Indeed reciprocal resolvent Q+P^T+QBP^T=0 (rotation243); sandwich with V^T,U and add identity, splitting B=UV^T+E. This uses only finite nilpotent algebra. A diagonal defect vanishes automatically because factors on each side share the same vertex variable.

If B=UU^T offdiagonal, take V=U, and M(X)=I_r+U^TP(X)U. Then **M(−X) M(X)^T=I_r**. More general symmetric completion U C U^T with invertible symmetric C gives weighted transpose reciprocity by conjugating C. The original scalar Claim B is r1 and u=1: extract the coefficient containing marked v from u^TQ+u^TP^T+u^TQu·u^TP^T=0 (or transpose). The matrix identity also retains every named boundary cross-mode, not only the scalar H.

**Exterior dictionary.** For arbitrary equally sized row/column sets I,J⊂[r], Jacobi complementary-minor identity gives
det(M(−X)_{I,J}) det M(X) = (−1)^(ΣI+ΣJ) det(M(X)_{I^c,J^c}).
For full-rank I=J=[r], det M(−X) det M(X)=1. Consequently every exterior boundary order has a reciprocal complementary one with the common scalar determinant as the denominator. Since M has identity constant term, all inverse factors are well posed. The determinant is exactly weighted odd-cycle/path-cover generating series of rotation240; smaller minors retain specific boundary labels instead of marginalizing them. This is a concrete finite algebraic Hodge-duality analogue, not a shtuka or Frobenius descent theorem. With genuine complement defect, the exact sandwich above prices failure of the reciprocal matrix identity; no claim that small residual implies perturbatively small physical gap without norms.

**Exact finite replay.** 192 weighted boards n2..5 rank1..3, half constructed with B=UU^T and half arbitrary. All 13,440 matrix squarefree coefficients satisfy the defect identity.
```javascript
let seed=2468;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}let ct=0,bc=0;
for(let n=2;n<=5;n++)for(let r=1;r<=3;r++)for(let trial=0;trial<16;trial++){const N=1<<n,U=Array.from({length:n},()=>Array.from({length:r},()=>BigInt(rnd(4)))),B=U.map(a=>U.map(b=>a.reduce((z,c,i)=>z+c*b[i],0n))),A=Array.from({length:n},()=>Array(n).fill(0n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(trial&1){A[i][j]=BigInt(rnd(Number(B[i][j])+1));A[j][i]=B[i][j]-A[i][j]}else{A[i][j]=BigInt(rnd(5));A[j][i]=BigInt(rnd(5))}}
let E=A.map((a,i)=>a.map((x,j)=>i===j?0n:x+A[j][i]-B[i][j]));let P=Array.from({length:N},()=>Array.from({length:n},()=>Array(n).fill(0n))),sign=Array.from({length:N},(_,s)=>s.toString(2).replace(/0/g,"").length%2?-1n:1n);
function dfs(s,a,b,z){P[s][a][b]+=z;for(let j=0;j<n;j++)if(!(s>>j&1)&&A[b][j])dfs(s|1<<j,a,j,z*A[b][j])}for(let i=0;i<n;i++)dfs(1<<i,i,i,1n);
let M=P.map((p,S)=>Array.from({length:r},(_,i)=>Array.from({length:r},(_,j)=>{if(S===0)return i===j?1n:0n;let z=0n;for(let a=0;a<n;a++)for(let b=0;b<n;b++)z+=U[a][i]*p[a][b]*U[b][j];return z})));
let C=P.map((p,S)=>Array.from({length:r},(_,i)=>Array.from({length:n},(_,j)=>U.reduce((z,u,a)=>z+u[i]*p[a][j],0n))));
for(let S=0;S<N;S++)for(let i=0;i<r;i++)for(let j=0;j<r;j++){let z=0n,h=0n;for(let T=S;;T=(T-1)&S){let R=S^T;for(let l=0;l<r;l++)z+=sign[T]*M[T][i][l]*M[R][j][l];for(let a=0;a<n;a++)for(let b=0;b<n;b++)h+=sign[T]*C[T][i][a]*E[a][b]*C[R][j][b];if(!T)break}if(z!==(S===0&&i===j?1n:0n)-h)throw Error("matrix");ct++}bc++}console.log({bc,ct})
```

Roots: [March Claim B proof](https://github.com/eliottcassidy2000/math/commit/6f4b270b34cc581fa3901d68d4ade10234eaf1db), [shared signed Fibonacci minor lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ramanujan_matrix_tiling_shared_fibonacci_minor_lift_20261212.md), [gate/doubling OCF](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4900-gate-and-doubling-in-the-marked-resolvent-golden-towers-and-tower-ocf.md). Peer Euclid's [joint common-shift interval law](https://github.com/eliottcassidy2000/each-problem/commit/9b2ec59d4251ceea2569d8588cd2605dfd19f194) similarly replaces independent scalar extrema by exact coordinated state; here complementary minors recover all cross-boundary modes. Not proof of global automorphic descent or Chan–Pak.
