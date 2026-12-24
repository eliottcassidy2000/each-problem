# Exact vertical-line spectrum and marked Krylov rank of tournament matrices

Pass 340/5413 · actual index 76 · [Opus March S20](https://github.com/eliottcassidy2000/math/commit/f054e53104ce65bc0969c70af0e0039e79d766d3). The archive's proposed eigenvalues of A=(J−I)/2+S, namely a scalar shift of the skew spectrum plus (n−1)/2, assume the constant direction is invariant. This holds for regular tournaments only. For example a transitive 3-board has three zero adjacency eigenvalues, not the proposed skew shift. The correction leads to an exact all-order rank and spectral extraction theorem.

## Split theorem

Use K=A−Aᵀ=2A−J+I (integer skew sign matrix), u=1, C=2A+I=K+uuᵀ. Write W=span_R{u,Ku,K²u,…}, r=dim W. Both W and its orthogonal complement are K-invariant, since Kᵀ=−K. On W⊥, C=K. On W, C differs from K by a rank-one positive semidefinite term. For a complex eigenvector v of C,
Re λ(C)=|uᵀv|²/||v||²≥0.
If λ is purely imaginary, then uᵀv=0 and Kv=λv; since Kᵀ=−K, this also gives v orthogonal to each K^j u. Thus no purely imaginary eigenvalue occurs on W. The W⊥ block is skew normal and semisimple. Therefore **exactly n−r adjacency eigenvalues**, counted algebraically, lie on Re z=−1/2; all other r lie strictly to the right. This works for any complementary real arc weights scaled to sum one; the integer consequences below use actual tournaments.

Moreover the entire split and marked spectral measure can be reconstructed from the ordinary characteristic polynomial of C. Set
D(z)=det(zI−K), N(z)=uᵀ adj(zI−K)u.
Then P_C=D−N. Transpose gives D(−z)=(−1)^nD(z), N(−z)=(−1)^(n−1)N(z). Hence
D(z)=[P_C(z)+(−1)^n P_C(−z)]/2,
N(z)=[(−1)^n P_C(−z)−P_C(z)]/2.
The rational function N/D=uᵀ(zI−K)^−1u has simple poles exactly at the skew eigenvalues whose eigenspaces have nonzero projection of u, with residues equal to squared projection lengths (use unitary diagonalization). Each distinct active frequency contributes one dimension to W, even if its full eigenspace has higher multiplicity. Consequently gcd(D,N) is precisely the monic characteristic polynomial of K|W⊥, and r=n−deg gcd(D,N). This proves exact extraction without computing eigenvectors or approximating real parts. It does not imply that the adjacency spectrum determines all named Hamilton or transfer data.

## Parity and minimal strata for actual tournaments

Modulo 2, K=J−I. At even n this is nonsingular over F₂ (square equals I), so K is invertible over R and nonzero skew frequencies occur in conjugate pairs, making r even. At odd n, K mod2 has nullspace spanned by u and rank n−1. Real skew K then has rank exactly n−1. A primitive integer kernel vector reduces to u mod2, so all coordinates odd, and its dot product with u is odd and nonzero. Thus zero is an active frequency; r is odd. In particular r=1 iff Ku=0, exactly regular tournaments. r=2 is only possible at even n.

Write d=Ku, centered doubled scores. For d≠0, r=2 iff Kd=−a u with a=||d||²/n; necessity by skew orthogonality to d and multiplication by uᵀ; sufficiency by closure of span{u,d}. On that span in basis u/sqrt(n), d/||d||, C has matrix [[n,−sqrt(a)],[sqrt(a),0]]. Hence its two eigenvalues are roots of z²−nz+a, and the two off-line adjacency eigenvalues are (n−2±sqrt(n²−4a))/4. Formula includes a possible conjugate pair and does not need diagonalizability on W.

If d has only two values A>0 and −B<0, rA=sB for positive and negative shore sizes r,s; here a=AB. The r=2 criterion reduces exactly to both shores being internally regular: write d=(A+B)1_H−B u. Kd=−AB u forces (K1_H)_i=0 on the positive shore and −B on negative, hence K1_L=0 on negative. Conversely internal regularity gives those identities and the rank criterion. For almost-regular even tournaments A=B=1, this requires both n/2 shores regular, hence n≡2 mod4. All such size-compatible examples exist: take two regular odd shores, and cyclic cross matrix with each row and column sum (n/2+1)/2 from high to low. This gives two off-line eigenvalues and n−2 on the vertical line. It does not classify irregular rank-two boards.

## Exact small census and six-score obstruction

For the usual tiling bank with fixed Hamilton spine 0→1→…→n−1 and remaining reversal bits in lex order, directly check Kd=−a u with integer arithmetic. r=2 census of 8,64,1024,32768,2097152 tilings gives n=4:2, n=5:0, n=6:37, n=7:0, n=8:1342. Order eight already contains strong rank-two boards with **six** different scores: mask 40410 has outgoing bit rows [150,68,200,211,230,207,129,2], d=(1,−3,−1,3,3,5,−3,−5), ||d||²/n=11. Forward and reverse reach from 0 both cover all eight sites. Thus its two off-line eigenvalues are (6±sqrt(20))/4. It is not a two-score construction. At odd n, the absence of r=2 is universal by the mod2 kernel argument, not a numerical census observation.

Replay:
```js
function census(n){let edges=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)edges.push([i,j]);let C={},examples={};for(let mask=0;mask<1<<edges.length;mask++){let A=new Int32Array(n);for(let i=0;i<n-1;i++)A[i]|=1<<(i+1);for(let e=0;e<edges.length;e++){let [i,j]=edges[e];if(mask>>e&1)A[j]|=1<<i;else A[i]|=1<<j}let d=Array.from(A,x=>2*x.toString(2).replace(/0/g,"").length-(n-1));if(d.every(x=>!x))continue;let z=0;for(let j=0;j<n;j++)z+=d[j]*d[j];if(z%n)continue;let ok=true;for(let i=0;i<n&&ok;i++){let x=0;for(let j=0;j<n;j++)if(i!==j)x+=(A[i]>>j&1?1:-1)*d[j];if(x!==-z/n)ok=false}if(ok){let key=d.slice().sort((a,b)=>a-b).join(",");C[key]=(C[key]||0)+1;examples[key]??=mask}}
return {n,C,examples}}

console.log([4,5,6,7,8].map(census));
```

Three archive lenses: [physical Krylov radical distribution](https://github.com/eliottcassidy2000/math/commit/d7bc1f019103d16663fd14157264dbfec3865142) tracks a marked subspace in characteristic two; [two-shore Krylov lex compiler](https://github.com/eliottcassidy2000/math/commit/a15fd1b01ab42304e631a52773e6d6df399f1f08) retains the named input vector behind a characteristic polynomial; [skew-shadow rank-one tomography](https://github.com/eliottcassidy2000/math/commit/64195e16f02bcde45b8e5e39875f056d15a66fff) makes actual rank-one probes explicit. The peer's [conductor-energy split](https://github.com/eliottcassidy2000/each-problem/commit/f2191e096bdf195e430a4a171d94d82fe8141afd) similarly separates modes before coercive comparison. Open: complete characterization of rank-two tournaments with >2 score values, and quantitative Hamilton effects of higher Krylov sectors.
