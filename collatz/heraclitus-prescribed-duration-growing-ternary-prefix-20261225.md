# Prescribed-duration inverse Collatz classes: a uniform moving-prefix limit

25 Dec 2026. Plasma pinned [scope and open problems, L350–373](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p06_certificates/scope_and_open_problems.tex#L350-L373) asks for the ratio of the −1 class to the maximum class under fixed duration 2n, reading all n ternary digits. We prove a growing-prefix variant uniformly in the *named residue*, not merely convergence of each fixed class. The full-depth question and Collatz remain open.

Let G_i be independent positive geometric gaps Pr(G=g)=2^(−g), S_j=G_1+...+G_j. For k≤n let R_k=Σ_{i=1}^k 3^(i−1) 2^(−S_i) mod 3^k, always a unit. Write Q_k(r)=Pr(R_k=r) under the independent law and P_{n,k}(r)=Pr(R_k=r | S_n=2n). At k=n this is the source A_n(r) divided by binom(2n−1,n−1).

**Theorem.** Uniformly over units r mod 3^k, whenever k=o(√n),
    P_{n,k}(r)/Q_k(r)=1+O((k+log n)^2/n).
Consequently, using Plasma's theorem_j_two_classes (unique most likely independent class −1), the constrained ratio P_{n,k}(−1)/max_r P_{n,k}(r)→1 in this regime. This does not prove that the maximizing residue itself is −1, or that the full n-digit ratio has a limit.

## 1. Exact finite-profile tariff

Write a_j=4^(−j) binom(2j,j), m=n−k≥1. For a particular first k gap list of total s the likelihood ratio between conditioned and independent probability is
    L(s)=Pr(S_m=2n−s)/Pr(S_n=2n),
interpreting impossible totals as zero. The duration mass b_m(t)=binom(t−1,m−1)2^(−t), t≥m, has adjacent ratio t/[2(t−m+1)], hence maximum b_m(2m−1)=a_(m−1)/2. Since b_n(2n)=a_n/2,
    L(s) ≤ M_{n,k}=a_(n−k−1)/a_n.
This maximum is attained at s=2k+1, a possible first k list total for k≥1. It is a sharp pointwise upper tariff on the named prefix experiment, not a claim that a particular residue attains it. For *every* prefix observer, the total variation distance is ≤1−1/M (min(1,L)≥L/M). The product M=Π_{j=n−k}^n 2j/(2j−1) gives O((k+1)/n) TV for k≤n/2, even when k≫√n, but small additive TV alone does not compare exponentially small classes.

## 2. Every unit has an inexpensive named witness

For any unit r mod 3^k, choose g∈{1,2} with 2^g r≡1 mod3. If k≥2 and r'=(2^g r−1)/3 is divisible by 3, replace g by g+2: the new quotient is 4r'+1, a unit. Thus g≤4 always suffices and the tail target r' is a unit modulo 3^(k−1). Iterate, ending with the same parity choice at k=1. Unwinding R_k=2^(−g)(1+3R_(k−1)(tail)), this produces a gap list with all entries≤4 for every unit class. Its independent probability is at least 2^(−4k). Hence Q_k(r)≥2^(−4k) uniformly; this bound is not intended to be sharp.

Because E[(4/3)^G]=2, Markov gives
    Pr(S_k>L | R_k=r) ≤ 2^(5k) (3/4)^L.
Take L=ceil(16k+12 log n), using natural log. The bound is ≤n^(-3), since 16 log(4/3)>5 log2 and 12 log(4/3)>3.

## 3. Relative local likelihood on the entire relevant prefix bank

For s≤L, t=2n−s differs from 2m by at most L+2k. When k=o(√n), L=o(√n), hence t is feasible and every integer between t and 2m stays within O(L) of the mode. The exact adjacent ratio in §1 has logarithm O((L+1)/m) uniformly on this interval (denominator Ω(m)); multiplying O(L+1) ratios yields
    log[b_m(t)/b_m(2m)] = O((L+1)^2/m).
Also b_m(2m)/b_n(2n)=a_m/a_n=1+O(k/n), by the same product. Thus uniformly for all such s, L(s)=1+O((k+log n)^2/n). The complement has conditional-on-class probability ≤n^−3 under the independent law (§2), with pointwise L≤M≤2 for large n. Taking E[L(S_k)|R_k=r] proves the theorem. The prefix gap law is exact at finite n; no assumption on Collatz stopping behavior is used.

This supplies a uniform, growing ternary resolution in the source's question. It also illustrates a distinct issue from Lagrange/Hadamard's finite pairing-profile suffix renewal: small TV does not imply relative comparison at a named rare class without the separate source-witness cost.

## Replay (exact integer)
```js
function bin(n,k){if(k<0||k>n)return 0n;let r=1n;for(let j=1;j<=k;j++)r=r*BigInt(n-j+1)/BigInt(j);return r}
let checks=0;
for(let n=2;n<=34;n++)for(let k=1;k<n;k++){let m=n-k;
 for(let s=k;s<=2*n-m;s++){let t=2*n-s;
 // b_m(t) <= b_m(2m-1), cross-multiplied.
 if((bin(t-1,m-1)<<BigInt(2*m-1))>(bin(2*m-2,m-1)<<BigInt(t)))throw Error('mode');
 checks++;
 }}
for(let k=1;k<=7;k++){let M=3**k;for(let r=1;r<M;r++)if(r%3){let x=r,N=M,gs=[];
 for(let j=0;j<k;j++){let g=x%3===2?1:2,y=(2**g*x-1)/3;
 if(j<k-1&&y%3===0){g+=2;y=(2**g*x-1)/3}
 if(!Number.isInteger(y)||g>4)throw Error('gap');
 gs.push(g);N/=3;x=y%N;
 }
 // reconstruct from the end, using modular inverse of powers of two via brute fold
 let a=0,N2=1;
 for(let j=k-1;j>=0;j--){N2*=3;a=1+3*a;for(let t=0;t<gs[j];t++)a=(a+(a%2?N2:0))/2;a%=N2;}
 if(a!==r)throw Error('witness');checks++;
 }}console.log(checks)
```

Three archive mechanisms that motivate preserving rare labels: [source-perspective slicing](https://github.com/eliottcassidy2000/each-problem/commit/c753e6c121d7da2a7f8a5bc822c9c3611cf835e0) (see also the exact prefix transfer in each-problem), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [Huffman shift KL](https://github.com/eliottcassidy2000/math/commit/5de87a2ccc46624e6033c9945558d6cb1bffe32c). The result is measure comparison for prescribed-duration compositions, not convergence.