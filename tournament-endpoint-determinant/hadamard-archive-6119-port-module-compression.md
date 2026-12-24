# Port-module compression of triangle-wrapped ordinal sums

Source [endpoint determinant gluing law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_triangle_wrap_endpoint_determinant_20261210/README.md). Its determinant identity admits a stronger local-ring form which separates the actual Smith module from a scalar product.

Use source notation B=B_1→...→B_r, n_a=|B_a|, N=sum n_a, P=prod h(B_a), u_a=s_a/h_a, v_a=e_a/h_a, D_a=C_a/h_a. Work over any commutative local ring R in which P is a unit (in particular Z_(ell) for primes ell not dividing P). All u_a and v_a individually split off unit lines, since their entries sum to one. Set
    Q_a: ker(v_a^T) → R^(n_a)/R u_a,
    Q_a(z)=[D_a z].
This is a square (n_a-1)-dimensional map between free modules.

**Theorem.** Over R the wrapped endpoint matrix is equivalent by invertible row and column operations to I_(r+2) direct sum an upper block triangular matrix with diagonal blocks Q_1,...,Q_r. Its strict upper blocks are not in general determined by the diagonal maps. Thus over residue fields the nullity is at most the sum of the local nullities, and over a DVR, when the determinant is nonzero, the cokernel has a filtration with successive local cokernels. This does not in general give a direct sum of the local Smith factors.

Also, replace each D_a in the normalized bordered pencil K/P by an independent arbitrary perturbation D_a+T_a, retaining the ports and strict upper blocks. Exactly
    det(K/P after perturbation)=(-1)^r prod_a v_a^T adj(D_a+T_a)u_a.
This multivariate polynomial identity applies even when some local D_a are singular. In particular it preserves all mixed diagonal-response coefficients, not just the original scalar determinant.

## Proof
Pivot the wrap's x-row,y-column entry h(B)=P: it is a unit, and the remaining block is K, whose unit normalization has the form in the source. In each block choose an invertible row change taking u_a to e_1 and a column change taking v_a^T to e_1^T. Such changes exist over R because the sum functional is a retraction of u_a, while the all-one column is a section of v_a^T. Then each subdiagonal crossing is exactly a single unit entry (first row, first column), and the diagonal lower-right submatrix on the complementary coordinates represents Q_a.

Order the r+1 distinguished rows by block 1,...,r, then border; order the distinguished columns by border, block 1,...,r. The pivot submatrix is upper triangular with diagonal 1: the only crossing going below a block diagonal in the original chart was the immediate predecessor port. The pivot inverse is upper triangular. Every complementary row in block a can meet a distinguished column only at block b>=a, corresponding to pivot index b+1>a (and the border has no such entry). Every distinguished row in block c can meet a complementary column only in block d>=c; the border row has no complement entry. Thus Schur elimination through the pivot block creates only strict upper complementary blocks. This proves the stated diagonal and the r+2 unit factors, including the initial wrap pivot.

Over a field, rank of an upper block triangular matrix is at least the sum of ranks of its diagonal blocks (choose independent nonzero minors from each). Over a DVR with nonzero total determinant, each Q_a is injective; the first block inclusion into the cokernel is injective by inspecting the lower rows, and the quotient is the cokernel of the remaining blocks. Induct to obtain the filtration. The same elimination with independent diagonal perturbations retains strict triangularity, proving the determinant product up to the original constant sign; equivalently, expand the determinant on the lower-bidiagonal truncation as in the source. No invertibility of D_a is needed.

**Why the Smith warning matters.** In the abstract two-block chart choose u=v=e_1 in each size-two block and D_1=D_2=0. Let the strict upper block have the single complementary entry (2,2) equal to 1. The reduced matrix is [[0,1],[0,0]], so total nullity 1 versus local sum 2. This is an abstract chart, not a tournament counterexample. Even with nonzero determinant, replacing the zero diagonal complementary entries by ell gives reduction [[ell,1],[0,ell]], whose Smith factors are 1,ell^2 rather than ell,ell.

## Cyclic triangle example
For a cyclic triangle, h=3, u=v=(1,1,1)^T/3, D=(2/3) times the reverse cyclic permutation. On ker(v^T) its eigenvalues are (2/3)omega and (2/3)omega^2. The local scalar pencil is
    v^T adj(D+tI)u = (1/3)(t^2-2t/3+4/9).
For r copies the normalized bordered pencil factors as (-1)^r times the rth power of this quadratic divided by 3^r. At t=0 the original signed determinant law is recovered. This concerns the bordered pencil, not the full endpoint matrix's characteristic polynomial.

## Exact abstract replay
The code below verifies the multivariate determinant identity at 1,000 signed integer choices of ports, arbitrary upper blocks and perturbed diagonal blocks. It includes zero pivots and singular local factors; no division by port coordinates is used in the determinant test.
```js
function det(a){const n=a.length;if(!n)return 1n;a=a.map(r=>r.slice());let prev=1n,sign=1n;
for(let k=0;k<n-1;k++){let i=k;while(i<n&&!a[i][k])i++;if(i===n)return 0n;
if(i!==k){[a[i],a[k]]=[a[k],a[i]];sign=-sign}
for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)a[i][j]=(a[i][j]*a[k][k]-a[i][k]*a[k][j])/prev;
prev=a[k][k]}return sign*a[n-1][n-1]}
let seed=61;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>10)%n}
let count=0;
for(let trial=0;trial<1000;trial++){
 let r=2+rand(4),ns=Array.from({length:r},()=>1+rand(4)),offset=[1];
 for(let n of ns)offset.push(offset.at(-1)+n);
 let N=offset.at(-1),K=Array.from({length:N},()=>Array(N).fill(0n)),R=()=>BigInt(rand(15)-7),
 U=ns.map(n=>Array.from({length:n},R)),V=ns.map(n=>Array.from({length:n},R)),
 ds=ns.map(n=>Array.from({length:n},()=>Array.from({length:n},R)));
 let prod=1n;
 for(let a=0;a<r;a++){
 for(let i=0;i<ns[a];i++){
 if(a==0)K[offset[a]+i][0]=U[a][i];if(a==r-1)K[0][offset[a]+i]=V[a][i];
 for(let b=0;b<r;b++)for(let j=0;j<ns[b];j++)
 K[offset[a]+i][offset[b]+j]=b==a?ds[a][i][j]:(b==a-1?U[a][i]*V[b][j]:b>a?R():0n)
 }
 let Q=[[0n,...V[a]],...ds[a].map((row,i)=>[U[a][i],...row])];prod*=det(Q)
 }
 if(det(K)!=prod)throw Error('factorization');count++
}
console.log(count);
```

Three archive lenses: [deck Kirchhoff rigidity](https://github.com/eliottcassidy2000/math/blob/789e86e0a2744ce11a50afc1500e00efbde0df49/01-canon/theorems/THM-767-deck-kirchhoff-rigidity.md), [relative acyclicity through deletion](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753), and [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). The [peer's multiport exterior-power correction](https://github.com/eliottcassidy2000/each-problem/commit/10f692c214ec6d2592d20179fbef2adbc6207386) retains actual port positions; here those positions give the quotient lattice. The bad primes dividing P remain separate, and no sign/nonvanishing theorem for all strong tournaments follows.
