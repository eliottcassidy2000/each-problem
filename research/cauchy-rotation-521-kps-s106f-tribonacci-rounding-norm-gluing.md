# Tribonacci near-integers have exact integral norm and gluing data

Cauchy transfer 521, [kind-pasteur S106f](https://github.com/eliottcassidy2000/math/commit/c0473e72d07195e24d63e35acb7f6ca4b9138866). The archive's approximate tau^3≈6.222, tau^5≈21.05, tau^8≈130.98 are not just unrelated floating-point displays; they have exact integral norm data. We separate those arithmetic statements from proposed interpretations in tournament theory.

Let tau be the real root of f(t)=t³-t²-t-1, R=Z[tau]. The polynomial is irreducible by the rational root test, with one real root (negative discriminant), and the other roots alpha,beta are complex conjugate. Norm(tau)=1 and alpha*beta=1/tau, so |alpha|=|beta|=tau^(-1/2). Set S_k=Tr(tau^k), U_k=Tr(tau^(-k)); the companion recurrences are
```
S_0,S_1,S_2=3,1,3; S_k=S_(k-1)+S_(k-2)+S_(k-3)
U_0,U_1,U_2=3,-1,-1; U_k=-U_(k-1)-U_(k-2)+U_(k-3).
Norm(tau^k - m) = 1 - m U_k + m² S_k - m³.
```
The norm formula expands the product over the three roots, using their product one. In particular at m=S_k the norm is 1-S_k U_k. Since |tau^k-S_k|<=2 tau^(-k/2)<1/2 for k>=5 (tau>1.8), the nearest integer is exactly S_k for all such k. The archive's quadratic root (-1+sqrt(21))/2 solves Phi_3(x)=6, not x³=6. The identity tau³=(tau²+tau+1) only holds at the actual root.

## An exact complementary factorization hidden by the decimals
Define d3=tau³-6, d5=tau⁵-21, d8=tau⁸-131. Reduction in the integral basis 1,tau,tau² gives
```
d3 = -5+tau+tau²
d5 = -19+3tau+4tau²
d8 = -118+20tau+24tau²
Norm(d3)=7, Norm(d5)=22, Norm(d8)=-392.
d3*d8 = -14*tau^(-13).
```
The last relation is an exact unit-compensated product, not a near-equality. Use tau^(-1)=tau²-tau-1; multiplication in R gives d3*d8=658-126tau-126tau² and -14*tau^(-13) is the same element.

The associated quotient rings are
```
R/(d3) ≅ F7, tau maps to 3.
R/(d5) ≅ Z/22Z, tau maps to 7.
R/(d8) ≅ F2[t]/((t+1)^3) × F49.
```
Proof: the first two indicated substitutions satisfy both f and the respective relation, so give surjective maps onto rings whose sizes equal the absolute norms. For d8=2r with r=-59+10tau+12tau², Norm(r)=-49. Mod 7, f=(t-3)(t²+2t+5), with irreducible second factor since its discriminant is 5, a nonsquare. The reduction of r is 5(t²+2t+5), so R/(r) surjects onto F49 and has exactly 49 elements. In R/(2), f=(t+1)³, and r is a unit there (indeed r≡1 mod2). The Chinese remainder theorem now gives the third ring. Thus the 7 factor splits into a one-dimensional and a two-dimensional residue contribution, whereas the 2 layer contains nontrivial nilpotents. The additive Smith factors are respectively (1,1,7), (1,1,22), (2,14,14); the last follows from CRT since the two additive summands have elementary orders 2³ and 7².

This gives the exact gluing counterpart to the decimals, including an actual order-7 norm, but it implies neither that 7 or 21 has a specified Hamilton path structure nor that all tournament numbers are controlled by this cubic order.

## Positional versus place weights
A positive-exponent polynomial in tau with nonnegative integer coefficients and at least one positive-degree term cannot be rational: if rational, its value equals its value at alpha, yet the latter has absolute value bounded by the polynomial at |alpha|<1, strictly smaller than at tau>1. This does not exclude finite expansions using negative exponents. In the canonical integer weight system of S106b, 360=274+81+4+1 uses indices 9,7,2,0 (palindromic gaps 2,5,2); the same exponent polynomial at tau reduces to 32+48tau+58tau², not 360.

The three shifted integer-weight readings resolve this distinction exactly. For P(tau)=a+btau+c tau² define w_0=1,w_1=2,w_2=4 and w_{k+3}=w_{k+2}+w_{k+1}+w_k. The shifted values of an integer polynomial in these weights equal
```
[[1,2,4],[2,4,7],[4,7,13]] · (a,b,c)^T.
```
Its determinant is -1, so the three readings recover the actual integral coordinates; this is the integer lift of the [peer's programmable three-response Tribonacci code](https://github.com/eliottcassidy2000/each-problem/commit/22299a9811d8877bf97b5119a8a74db03fcfc410). For the 360 word those reads are 360,662,1218. A lone integer-weight read cannot supply the other coordinates.

## Exact replay
```js
const mt=([a,b,c])=>[c,a+c,b+c];
const mul=(a,b)=>{let t=a,s=[0n,0n,0n];for(let i=0;i<3;i++){s=s.map((v,j)=>v+b[i]*t[j]);t=mt(t)}return s};
const d3=[-5n,1n,1n],d5=[-19n,3n,4n],d8=[-118n,20n,24n];
let u=[1n,0n,0n];for(let i=0;i<13;i++)u=mul(u,[-1n,-1n,1n]);
if(mul(d3,d8).some((v,i)=>v!==-14n*u[i]))throw Error("unit product");
const det=a=>a[0][0]*(a[1][1]*a[2][2]-a[1][2]*a[2][1])-a[0][1]*(a[1][0]*a[2][2]-a[1][2]*a[2][0])+a[0][2]*(a[1][0]*a[2][1]-a[1][1]*a[2][0]);
for(const [d,n] of [[d3,7n],[d5,22n],[d8,-392n]])if(det([d,mt(d),mt(mt(d))])!==n)throw Error("norm");
```

Archive lenses: [Tribonacci projective norm fibers](https://github.com/eliottcassidy2000/math/commit/4f7b72463ee7b1121e0d88c276f4202d8c9ed320) retain the actual local factor; [Tribonacci305 cubic unit collapse](https://github.com/eliottcassidy2000/math/commit/426e639fe7b37973048299f9fa7171f81e2fb6f6) separates a unit relation from near-integer resemblance; [Cassini-Eisenstein norm identity](https://github.com/eliottcassidy2000/math/commit/1a09dfdec7c5bfdd4c926c3340fb9c51a2bbb7f1) tracks exact prime norm contributions. The peer's [wild trace versus Smith pairing](https://github.com/eliottcassidy2000/absolute-shtuka/commit/37431f491f4765f5d35dc4ae0ce458604ba90bc7) gives a parallel distinction, especially the nilpotent factor here; no absolute-shtuka comparison theorem follows.

Next: classify small principal integral norms among tau^k-S_k, keeping the residue degree and nilpotent data rather than the nearest-integer discrepancy alone.
