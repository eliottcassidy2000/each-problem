# S5969 — moving-cutoff rigidity at every tail depth

[Source: order-nine Vitali handoff and three square-sum rails](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_vitali_order_nine_and_ternary_three_rails_20261209/README.md). The archived four-height physical handoff fixes a moving short-cycle cutoff of two omitted vertices. What happens if the cutoff adapts arbitrarily with the growth exponent? There is an exact all-depth rigidity theorem even when the omitted depth rises with the number of new vertices. This uses the whole weighted Ferrers board, not just single long-cycle counts.

## 1. A weighted omitted-set board

Keep the source's near-sink chain of k vertices appended to marked strong seed T with root v, deletion D. Let H_k=B·2^k+C be its path count for k≥1. Define integer polynomial A(z) by
```
A_j = sum_{U subset D, |D\U|=j}
       (# Hamilton paths of U starting at an out-neighbor of v)
       * H(D\U)
```
where the empty U term is zero and H(empty)=1. This weights every omitted subset by **all** its smaller-cycle packings, via Redei–Berge; the source's unweighted A_j is correct only for j≤2. A(1)=Q−K=B, where Q is the source's second-slot register. Indeed the first slot is precisely the complementary path and the second begins at v followed by a nonempty U.

For 0≤R<k, remove from the short score all packings containing an odd cycle omitting at most R vertices. Replace R by the largest allowed parity (r≡|T|+k−1 mod2); if no such r then the removed sum is zero. Every removed long cycle meets the new chain, and hence contains v. There is exactly one such cycle in any packing (all contain v); any other cycle lies completely in omitted old vertices, since the remaining new chain cannot return without v. Its long cycle runs v→old path→nonempty ordered sublist of chain→v. Consequently the exact short score is

S_R(k)=H_k−2 [z^R] (1+z)^k A(z)/(1−z²).

This is valid far beyond the half-order cut, as long as R<k; uniqueness is from the marked root, not from length exceeding half the order.

## 2. Rigidity even for changing exponents and cutoffs

Take two equal-slope seeds of the same order, distinct intercepts C_1,C_2. Write Δ=second−first. Because A_2(1)=A_1(1), ΔA=(1−z)P(z) for an integral polynomial P. Thus

ΔS_R(k)=ΔC−2[z^R](1+z)^{k−1} P(z).

The opposite parity sums have fused into ONE binomial convolution. This is the correct higher-order carry, also an exact analogue of the double-period compiler (keep the named overlap before summing). If P=0 no equality. Otherwise let u=ord_z P, d=deg P and c=ΔC/2≠0.

**All-moving-cutoff theorem.** For all sufficiently large k, equality of scores at ANY effective R∈[0,k−1] holds only when R=u and P_u=c; additionally if P is constant, the endpoint R=k−1 has coefficient P_0 and also works when P_0=c. The permitted parity still applies.

Proof: put N=k−1. For d+1≤R≤N−d−1,
```
[z^R](1+z)^N P(z)
 = binom(N,R) sum_j P_j (R)_j / ((N−R+1)...(N−R+j)).
```
The rational sum has denominator dividing the product of d consecutive integers, at most (N+d)^d. A nonzero coefficient therefore has absolute value at least binom(N,d+1)/(N+d)^d, which tends to infinity. It cannot equal fixed c eventually. For the finitely many bottom rows R≤d the coefficient is a polynomial in N, zero for R<u, constant P_u at R=u, otherwise degree R−u with nonzero leading term. At the top R=N−s, s≤d, it is a polynomial of degree s+d with nonzero leading coefficient, by binomial symmetry. Hence only top s=d=0 can remain constant. This is effective: choose a central threshold by the displayed bound, and solve finitely many endpoint polynomials. If ΔC is odd equality is already impossible.

In particular no choice of an adaptive cutoff within the entire new tail can manufacture extra fixed-score coincidences indefinitely for any fixed unequal-count pair of equal slope. Different seeds or decorations are genuinely needed. Conversely any equal-slope pair with its first weighted mismatch exactly c yields a renewable matched fiber at its one effective cutoff. The certificate is a signed difference polynomial rather than the full score tables.

## 3. All-depth classification of the archive's literal 4-rail handoff

For the four (code,root) in the source, the complete weighted profiles (j=0..7) are

- (43089667362,1): 92,189,191,181,185,188,192,166.
- (35503211648,0): 92,190,198,208,214,193,179,110.
- (2349930497,1): 29,80,101,107,118,117,98,42.
- (2349205541,1): 29,80,102,106,103,100,112,60.

Sum of each vector equals 1384 or 692, respectively. Differences divided by (1−z):
```
P_even = z +8z²+35z³+64z⁴+69z⁵+56z⁶
P_odd  = z² −15z⁴−32z⁵−18z⁶.
```
Both c=1. On even pumped orders, effective R is odd, and at R=1 the coefficient is 1; at any larger R≤N it exceeds 1 already from binom(N,R−1) (N≥2). On odd pumped orders R is even. Put t=R−2. Coefficient is binom(N,t)−15 binom(N,t−2)−32 binom(N,t−3)−18 binom(N,t−4). For N≥200 and 5≤t≤N−5, its nonzero magnitude is ≥binom(N,5)/(N+4)^4 ≥ (N−4)^5/(120(N+4)^4)>1 (the last expression is increasing). For 1≤t≤4 direct substitution gives >1 at N≥200; for N−t≤4 the negative term −18 binom(N,N−t+4) dominates the sole positive term and the coefficient is negative. The t=0 row equals 1. Exact BigInt replay across k≤200, all even R<k, yields no other equalities in 10,100 cases. Thus the original 4-rail handoff has exactly its old effective cutoffs **at every depth**, even if the permitted omitted depth changes arbitrarily with k. This does not limit other seed families.

## 4. Finite reconstruction of the weighted overlap

For fixed R, the removed-score polynomial has binomial basis coefficients which are cumulative step-two sums of A_j, so invert by the local difference 1−z². At R+1 distinct k values with the same pumped-order parity the degree-R correction is determined (Vandermonde). If slope B is unknown, R+2 equally spaced same-parity score reads suffice: the (R+1)-st step-two finite difference kills the polynomial, and the exponential contributes B·2^k·3^(R+1). The remaining polynomial is recoverable, but its constant combines C and A_R; retain C separately to recover the complete A_j through R. This is the integral precision lesson of S5965 voltage variables and Neményi's factorial-normalized receiver: division must take place before reduction. The signed kernel is exactly the lost constant direction. No extrapolation from just one short score.

## Replay

Independent subset DP computed the eight weighted coordinates of each source seed. A second DP on the fully extended boards counted Hamilton cycles rooted at v on every subset and independently multiplied by H(complement); 24 coefficient checks for k=2..5 all passed. A two-arc-neighborhood search of each marked source board, all nine root choices (2668 distinct labeled boards, 22,896 strong marked instances), found no longer 4-rail handoff; this is bounded evidence only, not the reason for the rigidity theorem.

```js
const M=[[43089667362n,1],[35503211648n,0],[2349930497n,1],[2349205541n,1]];
function omitted(m,v){
 let n=9,F=511,D=F^(1<<v),o=Array(n).fill(0);
 for(let j=1,k=0;j<n;j++)for(let i=0;i<j;i++,k++)if(m>>BigInt(k)&1n)o[i]|=1<<j;else o[j]|=1<<i;
 let st=new Float64Array(512*n),h=new Float64Array(512);h[0]=1;
 for(let i=0;i<n;i++)st[(1<<i)*n+i]=1;
 for(let x=1;x<=F;x++)if(!(x&~D))for(let i=0;i<n;i++)if(x>>i&1){
 let z=(x^(1<<i))&o[i];while(z){let b=z&-z;st[x*n+i]+=st[(x^(1<<i))*n+31-Math.clz32(b)];z-=b}h[x]+=st[x*n+i]}
 let A=Array(8).fill(0);for(let x=D;x;x=(x-1)&D){let y=D^x,j=0,s=0;for(let z=y;z;z&=z-1)j++;for(let i=0;i<n;i++)if((x&o[v])>>i&1)s+=st[x*n+i];A[j]+=s*h[y]}return A;
}
console.log(M.map(([m,v])=>omitted(m,v)));
let checked=0;for(let k=1;k<=200;k++){let N=k-1,b=[1n];for(let j=1;j<=N;j++)b.push(b[j-1]*BigInt(N-j+1)/BigInt(j));
 const B=j=>b[j]??0n;for(let R=0;R<k;R+=2){let val=B(R-2)-15n*B(R-4)-32n*B(R-5)-18n*B(R-6);if((val===1n)!==(R===2))throw Error("cutoff");checked++}}
console.log(checked);
```

Structural roots: previous S5968 residue-wise matched holes, S5967 activation reflection equality, archived S5958 pure interaction transport. Shannon's S78 conditioned-height modular law distinguishes allocation from distinct output coverage. For the three square-sum rails, the analogous requirement is to price exact missing physical joins rather than reasoning only from balanced ternary address completeness. The all-moving-cutoff theorem resolves a specific pump route and leaves the unrestricted Chan–Pak conjecture open.
