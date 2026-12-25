# Transfer 418 — First singular transfer matrix and an exact nullity-two Fibonacci ladder

Source [Opus S35c7](https://github.com/eliottcassidy2000/math/commit/0110a98c1321db9b5853129aceda7a37f58191b0) asks whether the full signed endpoint transfer M is nonsingular for higher n. It is not: the first singular class occurs at n=6. Every ordinal padding of this founder by transitive chains has nullity exactly two.

Use the path-matrix expression from [Transfer 395](https://github.com/eliottcassidy2000/each-problem/commit/53a19273eed7438f66d07b90cab502cdda0bde49): for a directed Hamilton path, signed diagonal entry at position i is (-1)^i and signed offdiagonal at the adjacent pair (i,i+1) is (-1)^i. Sum over paths; exact symmetry gives the full M. Enumerate exact canonical classes and Bareiss determinant. At n=2..5 no zeros; n=6 one class (mask8850); n=7 two classes (566400,67858); n=8 three (72499200,8685824,533010). These use lex upper triangle order, lowest bit first, bit 1 means forward. At n7 and8 the singular classes are exactly the ordinal paddings of the n6 founder.

Founder adjacency rows:
  001001
  100010
  010100
  110001
  101100
  011010
It is strong, H=45, with two cyclic triples joined by one matching in one direction and its remaining six contacts in reverse. In the displayed order the transfer is
  M = [[3J-6I,3J],[3J,3J]] with 3x3 blocks.
Start-count vector (6,6,6,9,9,9); end-count vector (9,9,9,6,6,6). These may be counted directly by six-site enumeration, and complete replay is below. The kernel consists of vectors supported on second triple with coordinate sum zero; on the first triple's zero-sum subspace M=-6I; quotient on the constant shores is invertible. This disproves nonsingularity already at even six, not at seven.

## All-order nullity exactly two

Take T=TT_a -> founder -> TT_c with a,c>=0. H=45 because all paths visit these modules in order. For normalized K=M/H, within-module blocks have alternating sign according to preceding size. The cross block at a seam is the signed outer product of normalized end-count of the first module and start-count of the second (as in [Euler's ordinal port formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798161724467949)); nonneighbor modules do not have consecutive paths crossing directly. The zero-sum modes on each triple are invisible to those seam vectors, which are constant on triples. Thus the two-dimensional kernel survives.

To show there are no new null directions, eliminate transitive chains and restrict the founder to the orthonormal constant-shore vectors. Its normalized 2x2 matrix is C0=[[1,3],[3,3]]/15. The normalized starts/ends in this basis are p=sqrt(3)(2,3)/15 and q=sqrt(3)(3,2)/15. For the signed transitive path matrix of size j, tridiagonal recurrence gives |det K_j|=F_(j+1) (Fibonacci F_0=0,F_1=1), and its first and last inverse diagonal entries are respectively F_j/F_(j+1) and (-1)^(j-1)F_j/F_(j+1). Multiply the total matrix by (-1)^a to normalize founder sign. The prefix inverse last sign is then negative, and suffix inverse first positive. The Schur complement is
  C0 + alpha p p^t - beta q q^t,
where alpha=F_a/F_(a+1), beta=F_c/F_(c+1), each in [0,1] including empty padding. Multiply by 75: the determinant of the resulting matrix is
  -150 -75alpha +25beta -25alpha beta <0.
Indeed it equals det([[5,15],[15,15]]+alpha[[4,6],[6,9]]-beta[[9,6],[6,4]]). Thus the constant-shore block is nonsingular for every padding; the first zero-sum block remains nonsingular and the second retains exactly its two zero modes. The total rank is n-2. This creates a singular tournament class at every order n>=6 without a determinant search. Strong extensions need different arguments; none of the n=7,8 singular classes is strong.

The source's SC implies diagonal assertion is also false: transitive tournaments are self-converse but their transfer already has the signed adjacent offdiagonals. Pair-reversing transitivity, rather than existence of one anti-automorphism, is sufficient in Transfer 399.

## Exact replay
```js
function transfer(A){let n=A.length,M=Array.from({length:n},()=>Array(n).fill(0)),P=[];function rec(mask){let k=P.length;if(k===n){for(let i=0;i<n;i++){let s=i%2?-1:1;M[P[i]][P[i]]+=s;if(i+1<n){M[P[i]][P[i+1]]+=s;M[P[i+1]][P[i]]+=s}}return}let last=P[k-1];for(let j=0;j<n;j++)if(!(mask>>j&1)&&(k===0||A[last][j])){P.push(j);rec(mask|1<<j);P.pop()}}rec(0);return M}
function det(M){let A=M.map(r=>r.map(BigInt)),n=A.length,s=1n,p=1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&A[i][k]===0n)i++;if(i===n)return 0n;if(i!==k){[A[i],A[k]]=[A[k],A[i]];s=-s}let q=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)A[i][j]=(A[i][j]*q-A[i][k]*A[k][j])/p;p=q;for(let i=k+1;i<n;i++)A[i][k]=0n}return s*A[n-1][n-1]}
function decode(n,m){let A=Array.from({length:n},()=>new Uint8Array(n)),b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=m>>b++&1;A[j][i]=1-A[i][j]}return A}
for(let [n,ms] of [[6,[8850]],[7,[566400,67858]],[8,[72499200,8685824,533010]]])for(let m of ms)console.log(n,m,transfer(decode(n,m)),String(det(transfer(decode(n,m)))));
```
Enumerate all n<=8 canonical classes as in Transfer 402 for the finite zero census.

Archive lenses: [Schur-triple inverse](https://github.com/eliottcassidy2000/math/commit/50e4693867501d450ec4852d5d1a5d6ade62d21a), [Fibonacci ring and OCF-Zeckendorf duality](https://github.com/eliottcassidy2000/math/commit/67e84ac90f77106154d1b9a8bce48b17d6b4b94c), [polygon-partition theorem](https://github.com/eliottcassidy2000/math/commit/a877afe0f90b5b4b6ed1c9ef74a5a77e5ac01c4b). These suggest inspecting the literal two-coordinate complement, the path recurrence, and the partition of zero-sum versus constant modes. Lagrange's [Paley 11 ramified integral split](https://github.com/eliottcassidy2000/each-problem/commit/9337133243effd9e8c01084e79f413bbc41719a0) also preserves full named components rather than just equal ranks; the present kernel is a real endpoint matrix invariant, not path homology.
