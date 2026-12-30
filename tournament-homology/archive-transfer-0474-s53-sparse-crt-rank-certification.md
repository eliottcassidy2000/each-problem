# Transfer 474 — a sparse two-prime rank counterexample and sharp CRT certification order

Source [KPS S53 engineering synthesis](https://github.com/eliottcassidy2000/math/commit/3bbf7192d577584fd881d032b546b7b609ae5392), especially Innovation 3, claims that agreement of two modular ranks certifies the integer rank, and bounds the determinant of a minor by a power depending only on the small column support. Both claims are false in general, even for extremely sparse signed integral matrices. We replace them with an exact CRT criterion and matching linear-order obstruction.

## 1. Any product of test primes can hide in a three-sparse matrix

For an integer N≥2, read its binary digits after the leading 1. Start with unconstrained variable x0 and z0=x0. For each bit b_i∈{0,1} introduce four new variables y_i,d_i,x_(i+1),z_(i+1) and four relations

    y_i = x_i
    d_i = x_i + y_i
    x_(i+1) = d_i + b_i z_i
    z_(i+1) = z_i .

Finally add x_last=0. The square integer relation matrix has size n=2+4 floor(log₂ N); every row and every column has at most three nonzeros, all ±1. In particular x_i appears in its defining relation, copy and doubling, and z_i in its defining relation, next copy and optional bit addition. The separate z0=x0 relation ensures the initial column also respects the cap.

Eliminate the variables in circuit order using the unit defining coefficients. All relations except the last become identity pivots; the last is exactly N x0=0. Thus the Smith form is diag(1,...,1,N), determinant ±N. Over Q its rank is n, over F_p with p|N its rank is n−1.

For the actual two test primes 89 and101, N=8989 gives a 54-by-54 matrix with row and column support≤3. Its ranks modulo89 and101 agree at 53 even though the integer rank is54, as is its rank modulo103. Neither test prime is small relative to the entries or the support cap. Any finite list of primes can be fooled in the same way by taking N to be their product. This is a general integer rank counterexample, not a claim it is an actual tournament boundary matrix.

Exact generator and modular replay:
```js
function build(N){let bits=N.toString(2).slice(1),vars=[],rows=[];function fresh(){vars.push(vars.length);return vars.length-1}function row(...pairs){rows.push(pairs)}let x=fresh(),z=fresh();row([z,1],[x,-1]);for(let bit of bits){let y=fresh(),d=fresh(),xx=fresh(),zz=fresh();row([y,1],[x,-1]);row([d,1],[x,-1],[y,-1]);row([xx,1],[d,-1],...(bit==="1"?[[z,-1]]:[]));row([zz,1],[z,-1]);x=xx;z=zz}row([x,1]);let A=rows.map(r=>{let a=Array(vars.length).fill(0);for(let[j,v]of r)a[j]=v;return a});return A}
function rank(A,p){let B=A.map(r=>r.map(x=>(x%p+p)%p)),i=0;for(let j=0;j<B[0].length;j++){let k=i;while(k<B.length&&!B[k][j])k++;if(k===B.length)continue;[B[k],B[i]]=[B[i],B[k]];let y=1;while(y*B[i][j]%p!==1)y++;for(let l=j;l<B[i].length;l++)B[i][l]=B[i][l]*y%p;for(let k=i+1;k<B.length;k++){let z=B[k][j];for(let l=j;l<B[k].length;l++)B[k][l]=(B[k][l]-z*B[i][l]+p*p)%p}i++}return i}
let A=build(89*101),n=A.length;
if(n!==54||A.some(r=>r.filter(Boolean).length>3)||
 A[0].some((_,j)=>A.filter(r=>r[j]).length>3)||
 rank(A,89)!==53||rank(A,101)!==53||rank(A,103)!==54)
 throw Error("counterexample");
```

## 2. A valid deterministic multiple-prime certificate

For an integer matrix A whose every column has Euclidean norm ≤sqrt(d), let r be the maximum observed modular rank over distinct test primes, and P their product. One witness prime gives rank_Q A≥r. Every (r+1)-minor vanishes modulo *all* test primes because each modular rank≤r; hence its determinant is divisible by P. By Hadamard, its magnitude is ≤ d^((r+1)/2). If

    P > d^((r+1)/2),

then every such minor is zero, giving rank_Q A≤r and therefore equality. If r is the full possible rank, there is no upper bound to certify. Any sharper rigorous bound on relevant minors can be substituted. This is an exact stopping condition, not a probabilistic assertion from agreement of ranks. For signed ±1 matrices with ≤d nonzeros per column, the stated Euclidean norm condition holds. The exponent depends on the minor's size r+1, not just on d.

In worst-case full-rank square 3-sparse signed matrices this CRT-only certification requires Θ(n) bits of combined modulus, up to absolute constants. Sufficiency follows by choosing enough distinct primes to make their product >3^(n/2). Necessity in order: for *any* set of test primes with product P, the sparse circuit above has size ≤2+4log₂P and common deficient modular rank. Pad by an identity block to dimension n whenever log₂P≤(n−2)/4. Thus arbitrary test choices of too-small total modulus can be fooled (for adaptive test selection this statement applies to the resulting fixed tested prime bank, not to a stronger adversarial oracle model).

## 3. Application to tournament homology

The recent [complete integral Paley11 replay](https://github.com/eliottcassidy2000/each-problem/commit/0ea0b499874f8ecde5df8eb1408b971a5af61eb2) uses a stronger kind of certificate: every actual forbidden system and boundary has explicit unit pivots until its residual is zero. This proves saturation in every characteristic, not merely rational rank. The [full affine homology classification](https://github.com/eliottcassidy2000/each-problem/commit/8e57dcefaa4730b75aeb4df3f26fdcf4e141b6cc) then uses modular character computations with a known integral lattice. A sparse input need not preserve sparsity of its Schur complements or have small determinant independent of dimension. Rank-only modular agreement and integral Smith certification must remain separate.
