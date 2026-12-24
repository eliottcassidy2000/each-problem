# S239 extension: polynomial-precision Newton kernel for the even two-cycle sector

Status: proved all precisions, with exact finite arithmetic controls. Source [S239/THM-5098 precision cutoff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5098-precision-cycle-cutoff-and-normalized-tournament-congruences.md) and [THM-5097 factorial gauge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5097-factorial-gauge-integral-cycle-response-recurrence.md). The closest later result is [Neményi's all-precision two-cycle period kernel](https://github.com/eliottcassidy2000/math/blob/7c376d5226d0b6eb859ac0cf5be3cb4376848e9d/research/nemenyi-a000568-sixth-bit-two-cycle-modular-kernel.md). That kernel reads up to 2^(b-2) residue positions at b-bit precision. We replace the exponential-size bank by b/2+O(log b) consecutive reads. This is an exact sector algorithm, not a fast algorithm for every A000568 sector or a Hamilton-count support result.

## 1. The local Newton bank

For h positive integer and b>=1, write M=2^b, N=floor(h/2). In the 2-adic integer ring define

  f_h(j) = ((1+2j)(2h-1-2j))^(-1),  j>=0,
  Q_M(h) = sum_(j=0)^(N-1) f_h(j) mod M.
  d_i=Delta^i f_h(0), where Delta is the forward difference.

The denominator has the exact quadratic expansion D(j)=D0+4j(h-1-j), D0=2h-1 odd. Put

  lambda_i=2 ceil(i/2)+v2(i!).

Then for every h and i>=0,
  v2(d_i)>=lambda_i,
with equality for every even i. In particular the precision cutoff is sharp at all even columns.

Proof. Expand formally over 2-adic integers:

  f_h(j)=sum_(k>=0) (-4)^k [j(h-1-j)]^k D0^(-k-1).

For every integer j this converges 2-adically and may be truncated after any k>=ceil(b/2)-1 when reducing mod 2^b. The kth summand is 4^k times an integral-coefficient polynomial of degree at most 2k, times an odd unit. Delta^i annihilates degrees less than i, and Delta^i at zero of each integral monomial is divisible by i! (it equals i! times a Stirling number of the second kind). Thus all summands with k<ceil(i/2) vanish, and the others have valuation at least 2k+v2(i!)>=lambda_i. For i=2k the first surviving summand has leading coefficient exactly 4^k D0^(-k-1), so its difference is 4^k(2k)! times an odd unit. Every subsequent summand has valuation at least two more. Equality follows. This proves the valuation bound, including i=0. If h is even, the integer j(h-1-j) is even, which can alternatively sharpen the pointwise geometric truncation, but is not needed here.

Let K be the least i with lambda_i>=b. The sequence lambda_i is nondecreasing, so every d_i for i>=K vanishes mod M. Newton interpolation on nonnegative integers and the hockey-stick identity give exactly

  Q_M(h) = sum_(i=0)^(K-1) d_i binom(N,i+1) mod M.     (1)

For N=0 this sum vanishes; otherwise the same identity holds by defining binom(N,t)=0 for t>N. Newton interpolation is a finite identity for every given integer j and thus does not require analytic interpolation across infinite j. The valuation bound establishes the uniform truncation.

By Legendre v2(i!)=i-s_2(i), so lambda_i=2i-s_2(i)+[i odd]. Thus K=b/2+O(log b). Compute the K values f_h(0),...,f_h(K-1) by odd unit inverse, extract d_i using a forward difference triangle, then apply (1). Every even retained column has exactly the stated valuation, so one cannot uniformly truncate a Newton series before such a column merely by claiming it vanishes. We make no information-theoretic optimality claim relative to other algorithms.

Complexity: O(b²) modular additions, O(b) modular inversions and O(b) binomial updates, with integer lengths polynomial in b+log h. Exact binomial updates may use the integer binomial itself (bit length O(b log(2+h))), never divide by an even number in the modular ring. This eliminates the exponential-in-precision residue-period bank, not just the dependence on h.

## 2. Consequence for the two-cycle contribution to A000568

Keep the earlier notation U_M(m) for the unequal two-cycle sector of A000568(2m)/2^m. The inherited Möbius formula is

 U_M(m)=sum_(g odd, g|m, g<m, g-1<b) 2^(g-1)/g²
              sum_(d odd, d|m/g) mu(d)/d² Q_M(m/(gd)).

Every individual Q_M lookup now has the polynomial-precision Newton algorithm (1), with the local h determined by the divisor read. The equal two-cycle sector is still 2^(m-2)/m² if m is odd (and zero otherwise, with the small m=1 boundary evaluated separately). Consequently the entire two-cycle sector is computable in polynomial work in b and log m per relevant squarefree divisor. Factorization and divisor enumeration remain explicit inputs/costs. Larger sectors are not covered. This is the distinction between the size of an input integer and the number of requested output bits that the S239 response gauge emphasizes.

## 3. Exact replay

4,000 exact comparisons of the Newton bank with direct sums (h=1..100, b=1..40); 1,230 coefficient-valuation controls (h=1..30, i=0..40 at 120-bit precision), all satisfying the bound and exact equality for even i. The following standalone BigInt implementation reproduces the bank and direct-sum tests:

```js
const mod=(x,M)=>(x%M+M)%M, facv=n=>{let r=0;while(n){n=Math.floor(n/2);r+=n}return r};
function inv(x,M){let n=M,t=0n,u=1n;x=mod(x,M);while(x){let q=n/x;[n,x]=[x,n-q*x];[t,u]=[u,t-q*u]}if(n!==1n)throw Error("inverse");return mod(t,M)}
function Q(h,b){
 let M=1n<<BigInt(b),N=h/2n,K=0;
 while(2*Math.ceil(K/2)+facv(K)<b)K++;
 let row=Array.from({length:K},(_,j)=>{let x=1n+2n*BigInt(j);return inv(x*(2n*h-x),M)});
 let ans=0n,bin=1n;
 for(let i=0;i<K;i++){
   bin=bin*(N-BigInt(i))/BigInt(i+1);
   ans=mod(ans+bin*row[0],M);
   row=row.slice(1).map((x,j)=>mod(x-row[j],M));
 }return ans
}
for(let h=1n;h<=100n;h++)for(let b=1;b<=40;b++){
 let M=1n<<BigInt(b),s=0n;
 for(let a=1n;a<h;a+=2n)s=mod(s+inv(a*(2n*h-a),M),M);
 if(s!==Q(h,b))throw Error("kernel")
}
```

The exact floor on finite differences is the reason this finite bank is enough, not a periodic extrapolation. Three archive lenses: [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [nested certificate ladder](https://github.com/eliottcassidy2000/math/commit/ba73910579b7c9c25ba4c1019a5d10c0e05aa91b). This polynomial difference bank contrasts with [Shannon's non-automatic prime-supported bit tape](https://github.com/eliottcassidy2000/math/blob/7c376d5226d0b6eb859ac0cf5be3cb4376848e9d/research/shannon-a000568-even-bit-formal-transcendence-pascal-invariance.md): the kernel is smooth in its local index, the divisor-supported global sequence still has unbounded finite-state memory. No contradiction or Collatz inference.
