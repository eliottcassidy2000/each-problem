# Complementary orientation/defect axes: exact paired alternating rank law

Conversation chunk 74 (27729–28129), read in full. It includes the binary square pair dictionary, Gaussian unit coordinates (orientation versus defect), matching-defect alternating rank, and convex ordering of Hamilton counts. We retain the complementary defect/orientation rank registers jointly rather than just counting a single rank. This is a uniform-matrix theorem, not a Hamilton-count realization.

For n even and any prime-power q, let S be a fixed nondegenerate alternating bilinear form on F_q^n. Let F be a uniform alternating form. Write ν0=dim ker F, ν1=dim ker(F+S); both are even. For the binary square at uniform independent opposite cell pairs, F=A+A^T and S=J+I, so F+S is exactly the complementary defect graph. This is the θ=1/2 model, not arbitrary θ.

## 1. Exact mixed subspace count

Use Gaussian binomial [n a]_q. For prescribed subspaces U,V of dimensions a,b, the joint constraints U⊂ker F, V⊂ker(F+S) are possible iff U∩V=0 and S(U,V)=0. Necessity follows from nondegeneracy of S and symmetry up to sign. Sufficiency: on U×whole space prescribe F=0, on V×whole space prescribe F=−S, consistent by the conditions, then extend freely as an alternating form on a complementary (n−a−b)-space. Exactly q^binom(n−a−b,2) forms realize this pair.

Fix U and put r=dim(U∩U^⊥). Its allowed V lie in U^⊥ and avoid the radical R=U∩U^⊥. Project onto U^⊥/R: choose a b-space there, then a graph to R, giving [n−a−r b]_q q^(rb).

Number of a-spaces with radical dimension r is

I(n,r) |Sp(n−2r,q)| / (|Sp(a−r,q)| |Sp(n−a−r,q)|),

where r≤min(a,n−a), a−r even, and I(n,r)=∏_(i=0)^(r−1)(q^(n−i)−q^i)/(q^r−q^i) counts isotropic r-spaces by successive basis choices. Indeed first choose R, then choose the nondegenerate (a−r)-space U/R in the symplectic quotient R^⊥/R. The symplectic group acts transitively on these nondegenerate spaces with stabilizer product on it and its orthogonal complement (extend symplectic bases). Then U is the complete inverse image of that quotient space. Standard group size |Sp(2m,q)|=q^(m²)∏_(i=1)^m(q^(2i)−1) follows by counting ordered symplectic bases.

Therefore the exact mixed Gaussian-binomial moments are

E([ν0 a]_q [ν1 b]_q) =
q^(binom(n−a−b,2)−binom(n,2)) Σ_r I(n,r) |Sp(n−2r,q)|/[|Sp(a−r,q)||Sp(n−a−r,q)|] · [n−a−r b]_q q^(rb)

for a+b≤n, and zero otherwise. This triangular moment matrix determines the exact joint law by finite descending inversion. The allowed radical range and actual orthogonality are essential, not just the two dimensions.

## 2. Exact negative covariance

Put X=q^ν0, Y=q^ν1, t=q^n. Each nonzero vector lies in either kernel with probability q^(−n+1), so E(X−1)=q(t−1)/t. For ordered nonzero x,y, compatibility means y∈x^⊥ but y∉span(x). There are (t−1)(t/q−q) such pairs, each allowed with probability q^(−2n+3). Subtracting the product of means gives

**Cov(X,Y)=−q²(q²−1)(t−1)/t².**

At q=2 this is −12(2^n−1)/4^n, exactly negative at every even order but exponentially small. This is the kernel-size covariance, distinct from Hamilton path count or edge covariance.

## 3. Asymptotic independence despite the literal complement constraint

For fixed a,b and n→∞ through even values, the above conditional V count is asymptotic to q^(b(n−a−b))/D_b uniformly over r≤a, with D_j=∏_(i=1)^j(1−q^(-i)). Sum over U, using [n a]_q~q^(a(n−a))/D_a. The mixed moments tend to

q^(−a(a−1)/2−b(b−1)/2)/(D_a D_b),

the product of marginal moment limits. Moreover the same counting estimates give the uniform joint upper bound C_q q^(−a(a−1)/2−b(b−1)/2), including varying a,b. This bounds the joint tail because a Gaussian binomial is at least one when the corresponding dimension is large enough.

One must justify passing from these moments to a probability law; a formal infinite q-binomial inversion is not sufficient. Here dimensions are even. Set X=q^ν0, whose possible values are q^(2j), j≥0. For any fixed index k let P_(M,k)(x) be the Lagrange polynomial equal to 1 at q^(2k) and zero at the other q^(2j) for 0≤j≤M. For j>M its absolute value is at most C_(q,k) q^(2Mj−M(M+1)), since the denominator's factors with indices >k contribute q^(M(M+1)−k(k+1)) times a bounded-away-from-zero product. The tail bound above at a=2j is O(q^(−2j²+j)). Summing the product for j>M tends to zero with M, uniformly in n. The mixed product bound similarly controls the two-variable interpolation error on either exterior tail (factor the two decaying bounds). For fixed M, polynomial expectations converge and factor because the Gaussian-binomial polynomials form a basis for ordinary polynomials in q^ν, and all mixed moments converge to products. Then let M→∞ to conclude asymptotic independence at every pair of even nullities, with tightness from the same tail bounds.

Explicitly the limiting marginal at even r is

p_r = q^(−r(r−1)/2) ∏_(j≥1)(1−q^(−(2j−1)))/D_r,

and zero at odd r. To see this, choose the r-dimensional radical and a nondegenerate alternating form on the quotient; their number is [n r]_q |GL(n−r,q)|/|Sp(n−r,q)|, divided by q^binom(n,2). Simplification gives the displayed limit. Thus the complementary rank pair becomes independent in distribution, despite its nonzero finite covariance and exact incompatible subspace pairs.

## Inheritance

[Alternating pencil rank budget](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/hadamard-rotation-211-projective-alternating-pencil-rank-budget.md) retains a whole projective rank pencil; here two values already require compatibility. [Paired rank maximizer census](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/hardy-crypto-note-108-paired-rank-maximizer-census-threefold-defect.md) concerns the different (generally nonalternating) B and B+I, with quadratic restrictions; the present law has no such polarization restriction. [Quarter trace square/tiling transport](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/quarter_traces_matrix_tiling_transport_20261209/SQUARE_AND_PRODUCT.md) keeps the actual opposite cells. Peer [arbitrary-defect rank and Hamilton fluctuations](https://github.com/eliottcassidy2000/each-problem/commit/ea0c25c86a39f4814a90fd545e8dfedd2d0a7fa6) distinguishes the signed Hamilton read from alternating rank. Next: nonuniform defect probability, where the alternating form is no longer uniform and the symplectic basis reduction changes its law. No unrestricted Chan–Pak or Moore57 proof.

## Exact replay

49,196 forms, 151 mixed-moment comparisons, q=2,3,5 over the specified even orders. Rank is computed by elimination modulo each prime; S is the standard symplectic matrix. [{"q":2,"n":2,"forms":2,"checks":9},{"q":2,"n":4,"forms":64,"checks":25},{"q":2,"n":6,"forms":32768,"checks":49},{"q":3,"n":2,"forms":3,"checks":9},{"q":3,"n":4,"forms":729,"checks":25},{"q":5,"n":2,"forms":5,"checks":9},{"q":5,"n":4,"forms":15625,"checks":25}].

```js
function run(q,n){const Q=BigInt(q),pow=n=>Q**BigInt(n),bin2=n=>n*(n-1)/2;
function G(n,k){if(k<0||k>n)return 0n;let r=1n,s=1n;for(let i=0;i<k;i++){r*=pow(n-i)-1n;s*=pow(k-i)-1n;}return r/s;}
const sp=n=>{let x=pow((n/2)**2);for(let j=1;j<=n/2;j++)x*=pow(2*j)-1n;return x;};
function iso(n,r){let x=1n,y=1n;for(let i=0;i<r;i++){x*=pow(n-i)-pow(i);y*=pow(r)-pow(i);}return x/y;}
const mod=x=>(x%q+q)%q;function rank(A){let a=A.map(r=>r.slice()),r=0;for(let j=0;j<n;j++){let i=r;while(i<n&&!a[i][j])i++;if(i===n)continue;[a[i],a[r]]=[a[r],a[i]];let v=1;while(mod(v*a[r][j])!==1)v++;for(i=r+1;i<n;i++){let c=mod(a[i][j]*v);for(let k=j;k<n;k++)a[i][k]=mod(a[i][k]-c*a[r][k]);}r++;}return r;}
let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);let hist=Array.from({length:n+1},()=>Array(n+1).fill(0n)),forms=q**edges.length;for(let mask=0;mask<forms;mask++){let A=Array.from({length:n},()=>Array(n).fill(0)),x=mask;for(let [i,j] of edges){A[i][j]=x%q;A[j][i]=mod(-A[i][j]);x=Math.floor(x/q);}let r=n-rank(A);for(let i=0;i<n;i+=2){A[i][i+1]=mod(A[i][i+1]+1);A[i+1][i]=mod(A[i+1][i]-1);}let s=n-rank(A);hist[r][s]++;}
let checks=0;for(let a=0;a<=n;a++)for(let b=0;b<=n;b++){let m=0n;for(let r=0;r<=n;r++)for(let s=0;s<=n;s++)m+=hist[r][s]*G(r,a)*G(s,b);let target=0n;if(a+b<=n){for(let r=0;r<=Math.min(a,n-a);r++){if((a-r)%2)continue;let u=iso(n,r)*sp(n-2*r)/(sp(a-r)*sp(n-a-r));target+=u*G(n-a-r,b)*pow(r*b)*pow(bin2(n-a-b));}}if(m!==target)throw Error("moment");checks++;}
return {q,n,forms,checks};}
return [[2,2],[2,4],[2,6],[3,2],[3,4],[5,2],[5,4]].map(([q,n])=>run(q,n));
```
