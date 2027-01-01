# S59c: integral Morgan–Voyce fold and squarefree DRT Smith rigidity

Historical [S59c receipt](https://github.com/eliottcassidy2000/math/commit/8b73fd950c1442dc91cfdda4413718d46d084087) and actual [esf_proof.py](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/esf_proof.py) leave the interval spectral elementary symmetric and discriminant identities open, with numerical resultant tests. The solution is a literal integral fold, giving both those identities and stronger Smith statements. Applies to all odd orders n=2m+1, including composite n.

Let P be the cyclic shift on the n-site permutation lattice, Y=P^(m+1), J the all-ones matrix, A=Σ_{j=1}^m P^j the interval adjacency (the transpose convention gives equivalent statements), and S=A−A^T. Directly in the cyclic group ring,
(I+Y)A=J−Y, (I+Y)S=I−Y.
Indeed the exponents of A and YA exhaust 0..n−1 except m+1; the transpose identity follows by multiplying by Y and subtracting. On the zero-sum lattice Λ, I+Y is unimodular: its full determinant is 2 (n odd) and the augmented quotient map is multiplication by 2. Thus on Λ, A=−(I+Y)^(-1)Y is unimodular, and S is integrally equivalent to I−Y. Also S(Z^n)=Λ since (I−Y)Z^n=Λ and (I+Y) preserves Λ unimodularly. Hence full interval skew Smith is n−1 units and a zero, and Λ/SΛ≅Z/n (by the index of Λ+Z·1 in Z^n). Full ordinary A has Smith 1 repeated n−1 times and m: quotient by Λ is multiplication by m, with AΛ=Λ.

The folded lattice consists of f_i=e_i−e_{−i}, i=1..m, in the Y-clock coordinates. On this lattice AA^T=(2I+Y+Y^(-1))^(-1), by the first group-ring equation. The integer matrix 2I+Y+Y^(-1) restricts to tridiagonal diagonal (2,...,2,1) with offdiagonals +1, because f_(m+1)=−f_m and f_0=0. Alternating diagonal signs changes the offdiagonals to −1; call the resulting matrix L_m. Therefore the half spectrum Q of squared nonconstant adjacency eigenvalues is realized by L_m^(-1) on an actual integral sublattice, not just a coincident numerical characteristic polynomial. (One from each conjugate-frequency pair occurs.) Its eigenvalues are reciprocals of t_j=2−2cos((2j−1)π/n), j=1..m, as follows either from the cyclic Fourier eigenvalues of 2+Y+Y^(-1), or the finite difference recurrence with a reflecting terminal condition.

Let b_m(z)=det(L_m+zI). Expanding along the first row gives b_0=1, b_1=1+z, b_m=(2+z)b_(m−1)−b_(m−2); Pascal's identity yields
b_m(z)=Σ_{j=0}^m binom(m+j,2j) z^j.
In particular det L_m=1 and ∏_j(1+zQ_j)=b_m(z), proving the ESF formula. At z=1 recurrence and initial values give F_(2m+1). For integer z, the Smith of L_m+zI has m−1 units and one |b_m(z)| (a zero if determinant vanishes): take rows 1..m−1, columns 2..m for a triangular unit minor. This is a full integral shifted polynomial law, not merely the spectral identity.

**Discriminant.** D_m(t)=det(tI−L_m) obeys
D_m(2−2cos θ)=(-1)^m cos(nθ/2)/cos(θ/2)
by the same recurrence and initial values. At its m distinct roots, the derivative magnitudes are n/[4 sin θ_j cos(θ_j/2)]. Moreover ∏sin(θ_j/2)=2^(-m), using det L_m=1; ∏cos(θ_j/2)=√n·2^(-m), using det(4I−L_m)=n (the θ→π limit of the cosine ratio). Hence the product of derivative magnitudes is n^(m−1). This is the discriminant. Reciprocal roots have the same discriminant because ∏t_j=1. No primality is needed.

**Peer Smith question: squarefree orders cannot distinguish DRTs.** For any doubly regular tournament n=4q+3 with skew S, the elementary identity S²=J−nI follows from its common out-neighbor counts. On Λ, S²=−nI, so |det(S|Λ)|=n^m, and the finite quotient Λ/SΛ is killed by n. If n is squarefree, each prime component is elementary abelian of rank m by its order; consequently Λ/SΛ≅(Z/n)^m. For full image S Z^n we have [SZ^n:SΛ]=n because the rational kernel is constants, so Λ/S Z^n≅(Z/n)^(m−1) (it too is killed by n and has this order). Thus full skew matrix Smith has m+1 unit entries, m−1 copies of n, and one zero, independently of the particular DRT. At n19 this gives ten units and eight 19's, no distinction whatsoever between the two DRT founders. The interval full skew lattice is saturated, a different comparison. Repeated-prime DRT orders are not classified by this argument; higher exponents may require additional marked arithmetic.

## Exact replay
For all odd n from3 through33, verify the two literal cyclic identities, the polynomial recurrence at eight integer shifts, and the exact discriminant via a BigInt Sylvester determinant.
```js
function C(n,k){if(k<0||k>n)return 0n;let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r}
function bareiss(A){A=A.map(r=>r.slice());let n=A.length,d=1n,sgn=1n;if(!n)return 1n;for(let k=0;k<n-1;k++){if(A[k][k]===0n){let j=k+1;while(j<n&&A[j][k]===0n)j++;if(j===n)return 0n;[A[k],A[j]]=[A[j],A[k]];sgn=-sgn}
let x=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let u=A[i][j]*x-A[i][k]*A[k][j];if(u%d)throw Error('div');A[i][j]=u/d}for(let i=k+1;i<n;i++)A[i][k]=0n;d=x}return sgn*A[n-1][n-1]}
function resultant(a,b){let n=a.length-1,m=b.length-1,M=Array.from({length:n+m},()=>Array(n+m).fill(0n));for(let i=0;i<m;i++)for(let j=0;j<=n;j++)M[i][i+j]=a[n-j];for(let i=0;i<n;i++)for(let j=0;j<=m;j++)M[m+i][i+j]=b[m-j];return bareiss(M)}
function run(n){
let m=(n-1)/2,y=m+1, A=Array.from({length:n},(_,i)=>BigInt(i>=1&&i<=m)),S=A.map((x,i)=>x-A[(n-i)%n]);for(let i=0;i<n;i++){let rhs=1n-(i===y?1n:0n);if(A[i]+A[(i-y+n)%n]!==rhs)throw Error('A');let t=(i===0?1n:0n)-(i===y?1n:0n);if(S[i]+S[(i-y+n)%n]!==t)throw Error('S')}
let a=Array.from({length:m+1},(_,j)=>C(m+j,2*j)*(j%2?-1n:1n)),b=a.slice(1).map((x,j)=>x*BigInt(j+1)),disc=resultant(a,b);if(disc<0n)disc=-disc;if(disc!==BigInt(n)**BigInt(m-1))throw Error('disc');
for(let z=-3;z<=4;z++){let v=a.reduce((s,c,j)=>s+c*(-BigInt(z))**BigInt(j),0n);let L=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>BigInt(i===j?z+(i===m-1?1:2):Math.abs(i-j)===1?-1:0)));if(v!==bareiss(L))throw Error('poly')}
return n}
for(let n=3;n<=33;n+=2)console.log(run(n));
```

The older spectral-extremality/maximal-H relation is not implied by this fold. It establishes the characteristic polynomial, discriminant and integral lattice laws; no unrestricted Hamilton or Chan–Pak proof.
