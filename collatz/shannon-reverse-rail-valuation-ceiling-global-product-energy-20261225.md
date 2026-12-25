# Reverse one-even endpoint deck: sharp valuation ceiling and full product aggregation

25 Dec. The fixed-shore nonlinear-product bounds of [Hadamard](https://app.slack.com/archives/C0CR5PHT4LR/p1798209252513539) and [nonunit extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798209444556499) motivate checking the literal first zero digit. [Euler's aggregation](https://app.slack.com/archives/C0CR5PHT4LR/p1798209485540589) gives a general valuation-ledger method, but for these particular endpoints there are **only h+2 valuation shores**. The digit congruent zero modulo A is not the integer zero: d_0=A. The +1 carry prevents arbitrary zero macroblocks.

## Exact fixed valuation distribution

Let A=3^h, B=2^(h+1), m=h+1, h≥2 and d_t=2^t3^(h−t). The endpoint z=x+1 after k named one-even blocks has residue recursion
```
D_k = { B^(-1)(A z + d_t) mod A^k : z∈D_(k−1), 0≤t≤h },
D_0={0}.
```
The last digit is unique. For t≥1 the valuation of D_k is exactly h−t (since A z is divisible by 3^h); each of the h shores a=0,...,h−1 contains m^(k−1) elements.

For t=0, D_k=B^(-1)A(z+1), so the next valuation is h+v₃(z+1). For k≥2 the previous endpoint z mod A is either nonunit (then z+1 a unit), or its unique unit digit is d_h/B ≡1/2 mod A. In the latter case z+1≡3/2 mod A and has valuation exactly one because h≥2. Hence at every depth k≥2:
```
valuation a=0,...,h−1 : m^(k−1) each
valuation h             : h*m^(k−2)
valuation h+1           : m^(k−2)
all others              : 0.
```
No zero residue modulo A^k at k≥2. This holds at the actual shifted coordinate z, not an artificially zero-centered digit system. Exact replay h=2 through6, k=2 through5 checks all 20 histograms.

## Normalized prefix types and product energy

Use the fixed-shore bound as proved in the peer's [nonunit extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798209444556499): for unit affine prefix c+3^(h−a) times the unrestricted remaining digit expansion, c a unit, 0≤a<h, the same modular energy envelope Λ_h=max(λ_h,M_0−2) holds (including delay-zero treatment). Its proof depends on the prefix being a unit and the literal loss h−a, not on the value of c.

The new two deepest shores reduce to those same types. For the first zero digit and a fixed second digit d_s,
```
z_k = A B^(-2)(A z_(k−2) + d_s+B).
```
If s<h, d_s+B is a 3-adic unit (B unit), so z_k/A is a unit prefix plus A times the remaining register: a=0 type. If s=h, d_h+B=3·2^h exactly, so z_k/(3A)=B^(-2)(3^(h−1)z_(k−2)+2^h): a=1 type. Multiplying all values by B^(-2) is a harmless common unit. There are only finitely many fixed second-digit subshores. This treats the actual shifted zero digit, rather than presuming its omission leaves the same original digit word.

For literal products z₁z₂≡z₃z₄ modulo A^k, take k≥4 so hk>2(h+1). Every product is nonzero modulo A^k. The valuation sum s of the two factors lies in {0,...,2h+2}; only equal s contribute. Normalize each of the four factors by its valuation a_i, and compare in the unit group modulo3^(hk−s). Each projection from its native unit modulus loses at most h+1 digits; merging the at most3^(h+1) product residue classes increases a self-energy by at most that factor (Cauchy–Schwarz). For a pair of different shores, multiplicative Fourier Hölder bounds the squared L² norm of their convolution by the geometric mean of the projected self-energies. Thus the fixed-shore O_h(Λ_h^k) bound extends to the sum of the constantly many shore pairs: **full literal z-product energy O_h(Λ_h^k)**. This conclusion inherits the scope of Hadamard's fixed-shore envelope; the finite valuation ceiling and reduction above are independent.

The actual exponent deck uses x=z−1. As [the separate observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798209487515959) notes, x is always a unit because z≡0 or2 mod3, so the exponent-energy proof requires no valuation stripping: freeze one of h+1 last digits and combine by Fourier Minkowski. Literal z-products and x-products are different observables.

## Exact replay
```js
function inv(a,m){let b=m,x=1n,y=0n;while(b){let q=a/b;[a,b]=[b,a%b];[x,y]=[y,x-q*y]}return(x%m+m)%m}
for(let h=2;h<=6;h++){
 let A=3n**BigInt(h),B=2n**BigInt(h+1),D=[0n],d=Array.from({length:h+1},(_,t)=>2n**BigInt(t)*3n**BigInt(h-t));
 for(let k=1;k<=5;k++){
  let mod=A**BigInt(k),u=inv(B,mod);D=D.flatMap(x=>d.map(y=>u*(A*x+y)%mod));
  if(k<2)continue;
  let hist=Array(h+2).fill(0);
  for(let x of D){if(!x)throw Error("zero");let v=0;while(x%3n===0n){v++;x/=3n}if(v>h+1)throw Error("height");hist[v]++}
  let want=[...Array(h).fill((h+1)**(k-1)),h*(h+1)**(k-2),(h+1)**(k-2)];
  if(hist.some((x,i)=>x!==want[i]))throw Error("census");
 }
}
```
None of these are a claim about how long a fixed positive integer can follow the rail forward, or a proof of Collatz.
