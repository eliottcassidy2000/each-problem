# Rotation 346 — exact singular transfer matrix counterexample and infinite singular ordinal extensions

Source: [Opus March 7 S35c7](https://github.com/eliottcassidy2000/math/commit/0110a98c1321db9b5853129aceda7a37f58191b0). The archive repaired the missing 2^s Fourier factor (independently recovered in rotations 344–345) and then posed det(M)≠0 as an open question at order seven. It is false. The exact witness below is reducible at order seven but has a genuinely strong six-vertex core.

Encode a tournament by lexicographic bits on pairs i<j, bit1 iff i→j. The n=7 witness is mask 2086572. Its adjacency and transfer matrices are
```
A=[[0,0,0,1,1,0,1],[1,0,0,1,0,1,1],[1,1,0,0,1,0,1],[0,0,1,0,1,1,1],[0,1,0,0,0,1,1],[1,0,1,0,0,0,1],[0,0,0,0,0,0,0]]
M=[[-3,3,3,3,3,3,-9],[3,3,3,3,3,3,-6],[3,3,3,3,3,3,-6],[3,3,3,3,3,3,-6],[3,3,3,3,-3,3,-9],[3,3,3,3,3,-3,-9],[-9,-6,-6,-6,-9,-9,45]]
```
Here the diagonal is the signed Hamiltonian position count with zero-index positions, and off-diagonal uses the signed left/right split. Rows 1,2,3 (zero-index) are identical, so e1−e2 and e1−e3 are explicit nonzero kernel vectors. The trace is 45; H is positive but M is singular. The vertex 6 is a universal sink. Delete it: the six-vertex core is strong (check reachability or the displayed arcs), and
```
M_core=[[-3,3,3,3,3,3],[3,3,3,3,3,3],[3,3,3,3,3,3],[3,3,3,3,3,3],[3,3,3,3,-3,3],[3,3,3,3,3,-3]]
```
has the same repeated rows. A reachability check on the explicit adjacency establishes strongness. All 1024 labelled order-five tournaments had nonzero determinant in direct exact Bareiss replay, agreeing with the historical claim. A random search of 23896 strong order-seven tournaments found no singular example; this is not an exhaustive strong odd-order theorem. For the fixed six-core, all 64 possible one-vertex extensions were tested; the only singular ones were the two universal source/sink extensions. The broader strong odd-order question remains open.

## Ordinal extension gives infinite singular families
For an ordinal sum A→B, Hamilton paths concatenate shore paths. With the signed diagonal definition, the A-block of the full M is H(B)M_A, the B-block is (-1)^|A| H(A)M_B. For a in A and b in B, the signed split has only one admissible subset: all remaining A vertices on the left and all remaining B vertices on the right, since a path ending at a cannot traverse B, and one starting b cannot traverse A. Hence the cross block is
(-1)^(|A|−1) E(A) B(B)^T
where E(A) is the vector of Hamilton paths ending at each a and B(B) the vector starting at each b. The opposite cross block is its transpose by rotation 344's exact symmetry theorem.

If u∈ker(M_A) and u·E(A)=0, then (u,0) is a kernel vector for EVERY ordinal extension A→B. Take the exhibited six-core: its end-counts at vertices 1,2,3 coincide, as seen from the cross block of its single-sink extension (all three entries −6). Hence both kernel differences persist for arbitrarily many appended vertices, including every larger odd order. Alternatively the exhibited seven-board already has end count supported solely at its sink, so its kernel differences have the required orthogonality. This explains the infinite singular family without simulation.

The archive's n=5 invertibility is a genuine finite cutoff for this general claim, not a universal theorem. Modulo two even more singularity occurs (a sampled n5 counterexample), but integer singularity is the decisive refutation here.

## Exact reproducible transfer/determinant code
The DP records counts ending or starting at each possible marked vertex in a subset, and computes all matrix entries by signed subset convolution. Bareiss division is checked exact.
```js
function Mmat(n,A){
const N=1<<n,E=Array.from({length:N},()=>Array(n).fill(0)),B=Array.from({length:N},()=>Array(n).fill(0)),P=Array(N).fill(1);for(let m=1;m<N;m++)P[m]=-P[m&(m-1)];for(let a=0;a<n;a++)E[1<<a][a]=B[1<<a][a]=1;
for(let m=1;m<N;m++)if(m&(m-1))for(let a=0;a<n;a++)if(m>>a&1){let r=m^(1<<a);for(let v=0;v<n;v++)if(r>>v&1){if(A[v][a])E[m][a]+=E[r][v];else B[m][a]+=B[r][v]}}
let M=Array.from({length:n},()=>Array(n).fill(0));for(let a=0;a<n;a++)for(let b=0;b<n;b++){let u=(N-1)^((1<<a)|(1<<b));for(let l=u;;l=(l-1)&u){M[a][b]+=P[l]*E[l|(1<<a)][a]*B[(u^l)|(1<<b)][b];if(!l)break}}return M
}
function determinant(M){let A=M.map(r=>r.map(BigInt)),d=1n,s=1n,n=A.length;for(let i=0;i<n-1;i++){if(!A[i][i]){let j=i+1;while(j<n&&!A[j][i])j++;if(j===n)return 0n;[A[i],A[j]]=[A[j],A[i]];s=-s}let p=A[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++){let x=A[j][k]*p-A[j][i]*A[i][k];if(x%d)throw Error('nonexact');A[j][k]=x/d}for(let j=i+1;j<n;j++)A[j][i]=0n;d=p}return s*A[n-1][n-1]}

const A=[[0,0,0,1,1,0,1],[1,0,0,1,0,1,1],[1,1,0,0,1,0,1],[0,0,1,0,1,1,1],[0,1,0,0,0,1,1],[1,0,1,0,0,0,1],[0,0,0,0,0,0,0]];
console.log(Mmat(7,A),String(determinant(Mmat(7,A))));
```

Retrieval: S35c6 free block amplitude correction, S34 cycle deletion equality, S31 cyclic SCC factorization. The rank-one cross interface is the same motif appearing in the peer's prime-return constructions: adding a controlled interface cannot repair a kernel already orthogonal to the endpoint read. This is transfer-matrix singularity, not path-homology singularity or an Erdős conjecture resolution.
