# Determinant zeta with an arbitrary Smith-frequency trace clock

This extends the [full-rank trace-clock integral](https://github.com/eliottcassidy2000/each-problem/commit/d6d1246b970e4da6adcf3fec0369a88ff2a13f96) and the rank-k finite Gaussian-binomial formula. Work on M_n(O) with additive Haar mass 1 and a character ψ of conductor O. For integral B let b_i be its Smith exponents, with infinity allowed. Put t=q^(−s), Q=1/q, J_n=∏_(i=1)^n (1−Q^i)/(1−tQ^i), k=# {i:b_i<r}, a=Σ_i max(0,r−1−b_i). Then, for r≥1 and Re(s)≥0,
```
∫ ψ(π^(−r) tr(BX)) |det X|^s dX
 = q^(−(n+s)a) J_n · ∏_(i=0)^(k−1) (tQ^i−1)/(q^(n−i)−1).
```
This concerns the trivial representation coefficient only. It does not verify a rational zeta premise for arbitrary coefficients or imply automorphy.

## Higher layers

Unit changes on both sides of X preserve the integral and reduce B to Smith diagonal form (cycle the trace). When r≥2, averaging X→(I+π^(r−1)U)X enforces XB=0 mod π. This is exactly division by π of the columns whose Smith exponent is zero at this stage. Each such division costs q^(−(n+s)), increases that diagonal frequency valuation by one, and after dividing the whole frequency by π lowers the conductor. Positive exponents that have not yet hit zero each descend by one per step. A column with initial b_i thus pays max(0,r−1−b_i) and contributes to the last rank iff b_i<r.

## Rank-k base product

The conditional determinant integral on a rank-j residue is w(j)=t^(n−j)J_(n−j), by a unit Schur complement. For l≥0 set S_l=(−1)^l q^binom(l,2)(1−t)/(1−tQ^l), with S_0=1. The full-rank calculation provides the Gaussian inverse expansion w(j)=Σ_(l=0)^(n−j) [n−j l]_q S_l. Equivalently expand the residue test into one term S_(n−d) for each d-dimensional space W that contains the image of the residue matrix. The additive trace sum over matrices with image in W equals q^(nd) if W⊂ker B and zero otherwise. Writing m=n−k, the base integral is therefore
```
q^(−n²) Σ_(d=0)^m [m d]_q q^(nd) S_(n−d).
```
For |t|<1, expand the denominator and apply the finite q-binomial product in d. Using binom(n−d,2)+nd=binom(n,2)+d(d+1)/2 gives
```
(−1)^n q^(−n(n+1)/2)(1−t)
  · Σ_(h≥0) (tQ^n)^h ∏_(i=1)^m (1−q^(h+i)).
```
Rewrite the last product as (−1)^m q^(mh+m(m+1)/2) (Q;Q)_(h+m)/(Q;Q)_h. By the finite Gaussian generating identity the resulting series is (Q;Q)_m / ∏_(i=0)^m (1−tQ^(k+i)). Cancel against J_n to obtain the formula. Continuity at |t|=1 follows by dominated convergence in the original integral or by the product identity. The derivation also handles k=0 and k=n.

## Exact rank-sum comparison

```js
function gcd(a,b){a=a<0n?-a:a;return b?gcd(b,a%b):a}
function F(a,b=1n){if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]);
function bin(q,n,k){let a=1n,b=1n;if(k<0||n<k)return 0n;for(let i=0;i<k;i++){a*=q**BigInt(n-i)-1n;b*=q**BigInt(k-i)-1n}return a/b;}
let checks=0;
for(const q of [2n,3n,5n,7n]) for(let n=1;n<=8;n++)for(let k=0;k<=n;k++)for(let s=1;s<=4;s++){
 const J=[F(1n)];for(let j=1;j<=n;j++)J[j]=mul(J[j-1],F(q**BigInt(s)*(q**BigInt(j)-1n),q**BigInt(s+j)-1n));
 let z=F(0n);for(let j=0;j<=n;j++){
  let S=0n;for(let d=0;d<=j;d++){const e=j-d;S+=(-1n)**BigInt(e)*q**BigInt(e*(e-1)/2+n*d)*bin(q,n-k,d)*bin(q,n-d,j-d);}
  z=add(z,mul(F(S,q**BigInt(n*n+s*(n-j))),J[n-j]));
 }
 let b=J[n];for(let i=0;i<k;i++){const t=q**BigInt(s+i);b=mul(b,F(1n-t,t*(q**BigInt(n-i)-1n)));}
 if(z[0]!==b[0]||z[1]!==b[1])throw Error("mismatch");
 checks++;
}
console.log(checks;
```
