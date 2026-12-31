# Full-rank trace character in the determinant zeta integral: exact conductor reduction

Read pinned [constantterm/gln Challenge.lean L15461–15660](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L15461-L15660). Its GeneralLinearForms.GodementJacquet.LocalGodementJacquetZeta integrates a matrix test function against the determinant norm with a shifted complex exponent and an arbitrary representation coefficient; WhittakerRays.TruncatedTraceCharacter₂ then uses a bounded trace-character test. The following computes the actual determinant integral for the TRIVIAL coefficient and a full-rank trace character on the integral matrix ball, not the global rational zeta premise or weak automorphy.

Let O be the integers of a nonarchimedean local field, uniformizer π, residue field of order q. Normalize additive Haar mass O=1 and choose ψ trivial on O, nontrivial on π^(-1)O. For n>=1, r>=1, Re(s)>=0, put
 I_n(r,s)=∫_(M_n(O)) ψ(π^(-r)tr X) |det X|^s dX,
 J_n(s)=∫_(M_n(O)) |det X|^s dX.
At singular matrices the value can be defined as zero; this null set does not matter. Write t=q^(-s). Then
 J_n(s)=∏_(j=1)^n (1−q^(-j))/(1−t q^(-j)),
 I_n(r,s)=q^(-(r−1)(n²+ns)) · (-1)^(n−1) q^(-n(n+1)/2) (t−1)/(1−t q^(-n)).
The exact dependence on the conductor uses only ONE rank shell at each deeper stage. The formula is a special local test and makes no claim about global Satake reconstruction.

## 1. Shell J_n and first-clock rank weights

The minimum valuation of the n entries of a Haar-uniform first column is geometric, with P(v=k)=(1−q^(-n)) q^(-nk). Conditional on that column, unimodular row operations turn it into π^k e_1 while preserving the joint uniform distribution of the remaining columns. Expand determinant along the first column, and the remaining square block is Haar. Therefore J_n=(1−q^(-n))/(1−t q^(-n)) J_(n−1), J_0=1.

Fix a residue matrix A mod π of rank k. By unit row/column transformations it may be reduced to diag(I_k,0) mod π. In the lift, the first k-square block is unit; condition on all blocks except the lower right. Schur complement, divided by π, is uniform in M_(n−k)(O). The average determinant weight on this residue class is t^(n−k)J_(n−k). The additive character at clock r=1 is constant on each residue. Its rank-k sum is
    ∑_(rank A=k) ψ(π^(-1)tr A) = (-1)^k q^(k(k−1)/2) [n k]_q,
where [n k]_q is the Gaussian binomial. To prove it, fix a k-dimensional image subspace U. The sum over all maps with image contained in U vanishes unless U=0: the trace pairing with identity is nontrivial on this subspace (take a rank-one map whose image is a nonzero u in U and functional sending u to 1). Möbius inversion on the subspace lattice gives (-1)^k q^binom(k,2) for the sum over maps with image EXACTLY U. Multiplication by the number of U gives the result.

It follows that q^(n²) I_n(1,s)=S_n(t), with
 S_n(t)=∑_(k=0)^n (-1)^k q^binom(k,2)[n k]_q t^(n−k)J_(n−k)(s).

## 2. Exact collapse of the Gaussian-binomial sum

Here S_n(t)=(-1)^n q^binom(n,2)(1−t)/(1−t q^(-n)). A direct self-contained verification uses Gaussian binomial inversion. Let Q=1/q, f_l=t^l J_l, and write the candidate S_j, with S_0=1. The inverse identity f_l=∑_[j=0..l] [l j]_q S_j follows from the q-binomial product, or by multiplication of the triangular transforms. For |t|<1, substitute the candidate and expand 1/(1−tQ^j):
    ∑_j [l j]_q S_j
    = (1−t) ∑_(h>=0) t^h ∏_(i=0)^(l−1)(1−q^i Q^h).
The first l terms vanish. With h=l+b, the product is (Q;Q)_(l+b)/(Q;Q)_b, where (Q;Q)_a=∏_(i=1)^a(1−Q^i).
The finite q-binomial generating identity
    ∑_(b>=0) (Q;Q)_(b+l)/(Q;Q)_b t^b
       = (Q;Q)_l /∏_(i=0)^l(1−t Q^i)
follows by induction on l: multiplying the coefficient for l−1 by 1−Q^(b+l) means subtracting Q^l times its generating function at Qt; simplifying the two denominators gives the numerator factor 1−Q^l. For l=0 the identity is the geometric series. Substitution yields exactly f_l=t^l J_l. Analytic continuation in t gives the identity on the domain of the integral, including |t|=1 by continuity. This proves the displayed first-clock formula. As expected, t=1 gives zero for the nontrivial additive character and constant determinant weight.

## 3. Higher conductor is an exact rescaling

For r>=2, the invertible transformations X→(I+π^(r−1)U)X, U arbitrary integral with U mod π uniform, preserve the integral ball, Haar measure, and determinant norm. The trace character picks up ψ(π^(-1)tr UX). Averaging it over U annihilates every X not divisible by π entrywise, by nondegeneracy of the finite field trace pairing. Thus the entire integral equals its restriction to πM_n(O), with no approximation. Substitute X=πY to obtain
 I_n(r,s)=q^(-n²−ns) I_n(r−1,s).
This proves the all-conductor formula. The same holds with any invertible integral frequency matrix in the trace by unimodular change of variables. Rank-deficient frequency charts retain a genuinely larger set of residues and are the next distinct problem.

## 4. Exact rational replay for the first conductor

For q=2,3,5,7, n=1,...,8, s=1,...,4, compute J_l and both sides of the Gaussian-binomial identity in exact fractions. This gives 128 direct checks, supplementary to the all-n proof.

```javascript
let gcd=(a,b)=>{a=a<0n?-a:a;while(b){let r=a%b;a=b;b=r}return a||1n};
let f=(a,b=1n)=>{if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
let add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
let mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]);
let qbin=(q,n,k)=>{let a=1n,b=1n;for(let i=0;i<k;i++){a*=q**BigInt(n-i)-1n;b*=q**BigInt(k-i)-1n}return a/b};
let checks=0;for(let q of [2n,3n,5n,7n])for(let n=1;n<=8;n++)for(let s=1;s<=4;s++){
 let J=[f(1n)],S=f(0n);for(let i=1;i<=n;i++)J[i]=mul(J[i-1],f(q**BigInt(s)*(q**BigInt(i)-1n),q**BigInt(i+s)-1n));
 for(let k=0;k<=n;k++){let l=n-k;S=add(S,mul(f((k%2?-1n:1n)*q**BigInt(k*(k-1)/2)*qbin(q,n,k),q**BigInt(s*l)),J[l]))}
 let target=f((n%2?-1n:1n)*q**BigInt(n*(n-1)/2+n)*(q**BigInt(s)-1n),q**BigInt(s+n)-1n);
 if(S[0]!==target[0]||S[1]!==target[1])throw Error("bad");checks++
}console.log(checks)
```

Three archive lenses: [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f) (rank and valuation must be kept distinct), [rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249) (literal residue subspace matters before pooling), [degree-sensitive moment tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) (a finite coefficient identity is not automatically an analytic global continuation). The new local formula is the determinant/trace counterpart of the [rank-lumped finite Fourier walk](https://github.com/eliottcassidy2000/each-problem/commit/b9cdaf16fa540e904cc4978482a16cb15bcd1bc1), now with exact infinite p-adic conductor cancellation. Actual pinned source read, not Lean replay.
