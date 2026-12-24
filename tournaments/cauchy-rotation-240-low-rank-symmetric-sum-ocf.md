# Odd-cycle formula beyond tournaments: exact low-rank symmetric-sum path-cover dictionary

2026-12-24 · Cauchy rotation 240/5413. Source [March5 S5 PROP-001 arc-flip approach](https://github.com/eliottcassidy2000/math/commit/9a8253c4c69664f5a3069920d8b1d234442d3b70). The original OCF was later proved (archive THM-002, Grinberg–Stanley / Irving–Omar); we extend the determinant mechanism, not claim the old theorem as new.

**Theorem.** Given any zero-diagonal weighted directed adjacency A over a field, let B be any symmetric matrix satisfying B_ij=A_ij+A_ji for i≠j, with freely specified diagonal b_i. For any vertex set S, write
\[
\sum_{\mathcal C}\prod_{i\text{ uncovered}} b_i\prod_{C\in\mathcal C}2w_A(C)
=\sum_{\mathcal P}\det(B_{e(P_i),s(P_j)})_{i,j}\prod_{P\in\mathcal P}w_A(P).
\]
Left: all vertex-disjoint directed odd-cycle packings (length≥3) of S, with singleton weights b_i. Right: all unordered directed path covers of S including singleton paths, with start/end labels s,e (any common ordering of paths gives same determinant). In particular if rank(B)≤r, only covers by at most r paths contribute. This is an exact structural equivalence between the rank of the symmetrized adjacent weights and the maximum required endpoint determinant order.

For rank1 B=uu^T, right reduces to weighted Hamilton paths Σ_P u_start u_end w(P), left odd-cycle packings with singleton u_i². The ordinary tournament formula is u=1. For rank2 B=uu^T+vv^T, the two-path correction is exactly the product of exterior endpoint brackets
(u_(e1)v_(e2)−v_(e1)u_(e2))(u_(s1)v_(s2)−v_(s1)u_(s2)).
It can have either sign even with nonnegative adjacency; rank-two endpoint memory cannot generally be replaced by scalar Hamilton count. This is a concrete bridge to S275's marked two-cover, not a claim they are identical observables.

## Proof in the squarefree ring
Work first over characteristic0 in R=K[x_i:i∈S]/(x_i²), X=diag(x_i), D=diag(b_i). Set M=I−XA. Since A^T=B−D−A and XDX=0,
I+XA^T=(I−XD)M+XB.
Taking determinants, det(I+XA^T)=det(I+XA) (transpose and Sylvester),
\[
\det(I+XA)/\det(I-XA)\,\prod_i(1+b_i x_i)=\det(I+M^{-1}XB).
\]
Indeed (I−XD)^−1 X=X and det(I−XD)^−1=∏(1+b_ix_i). All inverses are finite since X is nilpotent.

Log of the determinant ratio is 2Σ_{odd j≥1} tr((XA)^j)/j. Each nonzero monomial of a closed walk uses distinct vertices, so only simple odd cycles survive and each appears j times; the ratio is precisely product over odd cycles (1+2 w(C)∏_{i∈C}x_i), with products sharing a vertex vanishing. Hence the coefficient of ∏x_i on left is stated weighted odd-cycle packing sum.

On right M^−1X is the finite sum over directed simple paths of w(P)∏_{i∈P}x_i e_start e_end^T. Each is rank-one. The determinant of identity plus sum of rank-one terms expands by principal minors of their mutual pairing matrix (Sylvester determinant identity), giving coefficient for a family P_i the determinant of pairings B_{end_i,start_j}. Nilpotence kills overlaps; coefficient ∏x_i requires a cover. Rank bound is immediate from the determinant. Both sides are integer polynomial expressions in independent A_ij and b_i (B_ij=A_ij+A_ji), so identity extends to any commutative ring by polynomial identity, without characteristic-zero division in the final statement. The rank conclusion is over fields or a supplied rank-r factorization.

## Finite exact checks
216 constructed weighted boards: n1..6, B=VV^T with r1,2,3 and nonnegative integer A split respecting B offdiagonal; enumerate both all permitted odd-cycle packs and all unordered path covers up to r, exact BigInt. All agree. Replay:
```javascript
let seed=2450;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}
function det(A){if(!A.length)return 1n;let s=0n;for(let j=0;j<A.length;j++)s+=(j%2?-1n:1n)*A[0][j]*det(A.slice(1).map(r=>r.filter((_,i)=>i!==j)));return s}
let ct=0;for(let n=1;n<=6;n++)for(let rank=1;rank<=3;rank++)for(let trial=0;trial<12;trial++){let V=Array.from({length:n},()=>Array.from({length:rank},()=>BigInt(1+rand(3)))),B=V.map(a=>V.map(b=>a.reduce((s,x,i)=>s+x*b[i],0n))),A=Array.from({length:n},()=>Array(n).fill(0n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=BigInt(rand(Number(B[i][j])+1));A[j][i]=B[i][j]-A[i][j]}
let M=1<<n,paths=Array.from({length:M},()=>[]),cycles=Array(M).fill(0n);function dfs(s,path,w){let a=path[0],b=path.at(-1);paths[s].push([a,b,w]);if(path.length>=3&&path.length%2&&(s&((1<<a)-1))===0)cycles[s]+=w*A[b][a];for(let j=0;j<n;j++)if(!(s>>j&1)&&A[b][j])dfs(s|1<<j,[...path,j],w*A[b][j])}for(let i=0;i<n;i++)dfs(1<<i,[i],1n);let memo=[1n];function lhs(s){if(memo[s]!==undefined)return memo[s];let bit=s&-s,i=31-Math.clz32(bit),v=B[i][i]*lhs(s^bit);for(let t=s;t;t=(t-1)&s)if((t&bit)&&cycles[t])v+=2n*cycles[t]*lhs(s^t);return memo[s]=v}
let rhs=0n,ps=[];function cover(s,w){if(!s){rhs+=w*det(ps.map(([a,b])=>ps.map(([c,d])=>B[b][c])));return}if(ps.length===rank)return;let bit=s&-s;for(let t=s;t;t=(t-1)&s)if(t&bit)for(let [a,b,z] of paths[t]){ps.push([a,b]);cover(s^t,w*z);ps.pop()}}cover(M-1,1n);if(lhs(M-1)!==rhs)throw Error("mismatch");ct++}console.log(ct)
```

Three archival roots: [OCF theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-002-ocf.md); [Hamilton Walsh needle/stalk](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-848-hamiltonian-path-walsh-needle-stalk.md); [gate and doubling tower OCF](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4900-gate-and-doubling-in-the-marked-resolvent-golden-towers-and-tower-ocf.md). Shannon/Lagrange's marked circuit length work retains named endpoints; here endpoint determinant supplies the exact algebraic pricing of path covers at each symmetric rank. General weighted complementary-rank identity, neither proof of Chan–Pak nor absolute shtuka.
