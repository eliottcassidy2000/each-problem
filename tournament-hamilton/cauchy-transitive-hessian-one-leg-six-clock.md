# Cauchy transfer 1451 — exact six-clock inertia of one staircase leg

Source: [Opus April 4 S6](https://github.com/eliottcassidy2000/math/commit/fc4132e05bb9913bfa0ecc5f7ed11d71bb475d56). The archived full transitive-chart Hessian claim n−2 negative eigenvalues fails at order nine, as independently shown by [Gauss](https://github.com/eliottcassidy2000/each-problem/commit/9e78c14ab928ecdce9cc007bf026782eacdcf876). The full n−1 rule observed at larger finite orders remains open. Instead the named exchange leg admits a complete all-order inertia and radical law.

## Theorem

Restrict the literal Hamilton count Hessian at the all-forward chart to the m=n−2 tiles (0,j), j=2,...,n−1. Its symmetric matrix Q_m has diagonal zero and off-diagonal entry −2^(|i−j|−1)−1[|i−j|=1]. This is the same-start signed coefficient from the [verified gap compiler](https://github.com/eliottcassidy2000/each-problem/commit/5bfe293d80c78ac7b77a525d96679e7b90c779d1); the other leg is its reflection. Write m=6k+r. For k≥1 its negative index is

| r | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---:|---:|---:|---:|---:|---:|
| negatives | 2k−1 | 2k−1 | 2k | 2k | 2k+1 | 2k+1 |
| nullity | 0 | 1 | 0 | 0 | 0 | 0 |

The positive index is m minus those two entries. For m=1 the matrix is zero, and for 2≤m≤5 it has one negative and no zero eigenvalues. At every singular order m=6k+1 the integral radical has primitive generator obtained by truncating the periodic word (1,0,−2,−3,−2,0) to m entries. In particular the first nontrivial singular leg occurs at n=9, the first failure of the old full Hessian claim. The coincidence does not establish that this radical causes the full change.

## Proof by bandwidth reduction

Set D to the lower unit bidiagonal matrix with subdiagonal −2. Direct substitution gives T=DQ_m D^T/2. For m≥4, T has first diagonal 0, all other diagonal entries 4, first adjacent entry −1, all other adjacent entries −3, all distance-two entries 1, and all other entries zero. Thus inertia is unchanged. The first two kernel recurrences give x_3=x_2=A and x_1=x_2+x_4=A+B. From row 3 onward the interior equation is

    x_(i+2) −3x_(i+1)+4x_i−3x_(i−1)+x_(i−2)=0,

with terminal conditions x_(m+1)=x_(m+2)=0. Its characteristic polynomial is (z−1)^2(z²−z+1). In terms of free A,B let x_i=v_i·(A,B). The first six coefficient vectors are (1,1),(1,0),(1,0),(0,1),(−2,2),(−4,2); recurrence gives v_(i+6)=v_i−(6,0) for all i, by checking the first four shifts and then using the order-four homogeneous recurrence.

Write Δ_m=det(v_(m+1),v_(m+2)). The exact determinant is det(T)=−Δ_m. To check the sign, extend T to m+2 unknowns, use the first m equations including the two terminal unknowns, and append the rows x_(m+1)=x_(m+2)=0. Its determinant is det(T). Order the columns 3,1,5,6,...,m+2,2,4 (one-based). This permutation is even: 3 contributes two inversions, and 5,...,m+2 contribute two each. The first m pivots are 1,−1,1,...,1 by the displayed recurrence. The last two rows after elimination are precisely the two terminal coefficient vectors. Hence det(T)=−Δ_m.

For m=6k+r, the elementary two-vector determinants are respectively
    Δ_m = (6k−1, 0, −(6k−1), −(6k−2), 4, 6k+6).
At r=1 both coefficient vectors coincide and have nonzero A-coordinate when k≥1, giving exactly one zero eigenvalue and forcing A=0. The kernel x_i is the six-periodic B-coordinate list (1,0,0,1,2,2) truncated at m. Applying D^T gives the asserted primitive radical of Q_m. For other residues determinant nonzero. Finally Q_m is a principal submatrix of Q_(m+1): negative index increases by either zero or one. On nonsingular adjacent orders it increases exactly when determinant sign changes. At a singular order after an invertible predecessor the scalar Schur complement is zero, so the negative index stays the same; at the next invertible order one radical is paired with the new coordinate, adding one negative and one positive direction. Starting from m=2 (one of each), and checking m=3 directly, the displayed table follows. The m=1 kernel is immediate.

## Exact checks and scope

Integer fraction-free symmetric congruence agrees with the theorem for all m=1,...,100, including every printed radical vector via exact Qy=0. Direct Hamilton subset DP verifies all 756 pair coefficients at n=4,...,9, independently of the compiler. At the full matrix the previously reported reflection inertia at n=9..24 independently reproduces the exact peer result, not a new universal full-matrix theorem. Code to check the one-leg formulas directly:
```js
function inertia(A){A=A.map(r=>r.slice());let p=0,m=0,z=0,prev=1n;for(let k=0;k<A.length;k++){let i=k;while(i<A.length&&!A[i][i])i++;if(i===A.length){let pair;for(let a=k;a<A.length&&!pair;a++)for(let b=a+1;b<A.length;b++)if(A[a][b]){pair=[a,b];break}if(!pair){z=A.length-k;break}let [a,b]=pair;for(let t=k;t<A.length;t++)A[a][t]+=A[b][t];for(let t=k;t<A.length;t++)A[t][a]+=A[t][b];i=a}if(i!==k){[A[i],A[k]]=[A[k],A[i]];for(let t=k;t<A.length;t++)[A[t][i],A[t][k]]=[A[t][k],A[t][i]]}let q=A[k][k];if(q*prev>0n)p++;else m++;for(let i=k+1;i<A.length;i++)for(let j=k+1;j<A.length;j++){let v=A[i][j]*q-A[i][k]*A[k][j];if(v%prev)throw Error("nonexact");A[i][j]=v/prev}prev=q}return [p,m,z]}
for(let m=1;m<=100;m++){
 const Q=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>i===j?0n:-(2n**BigInt(Math.abs(i-j)-1)+BigInt(Math.abs(i-j)===1))));
 const k=Math.floor(m/6),r=m%6,z=r===1?1:0;
 const neg=m===1?0:m<=5?1:[2*k-1,2*k-1,2*k,2*k,2*k+1,2*k+1][r];
 if(inertia(Q).join()!=[m-neg-z,neg,z].join())throw Error("inertia "+m);
 if(r===1){const y=Array.from({length:m},(_,i)=>BigInt([1,0,-2,-3,-2,0][i%6]));if(Q.some(row=>row.reduce((s,x,i)=>s+x*y[i],0n)))throw Error("kernel "+m)}
}
```

Three archive lenses: [discrete fixed-score cancellation versus ambient Hessian](https://github.com/eliottcassidy2000/math/commit/406564882ff2935cf6e823a31f11bcd6cb66c808) distinguishes the extension being differentiated; [marked reflection conjugacy in the 56-clock](https://github.com/eliottcassidy2000/math/commit/a2d03826db03e48036880f1e070ebcc4cf7edc4a) keeps the two endpoint labels even when rotation is identical; [antiperiodic Rule90 from the round switching class](https://github.com/eliottcassidy2000/math/commit/8c1cd02b1d5828749074e8cebfc16bad396b433b) similarly converts dense global support into a literal short difference operator with a marked end condition. Atlas: [missed interaction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md). The six-clock here is the literal characteristic factor z²−z+1, not a claim about a symmetric-group automorphism tower or Collatz. Next question: can the two-leg cross block be brought to a comparably short recurrence and then extended to a full staircase Schur complement?
