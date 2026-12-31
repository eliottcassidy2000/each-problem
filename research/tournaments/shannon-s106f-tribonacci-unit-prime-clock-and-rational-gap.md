# S106f — the tiny tribonacci overshoot is an exact algebraic unit, with three prime clocks

Read actual [S106f](https://github.com/eliottcassidy2000/math/commit/c0473e72d07195e24d63e35acb7f6ca4b9138866) script and output. Set τ>1 the real root of τ³=τ²+τ+1. The source's near equality τ³−6≈2/9 is not just a numerical echo. There is a sharp exact identity:
```
9 τ³ − 56 = τ^(-13)
τ³ = 56/9 + τ^(-13)/9.
```
Reduction in Z[t]/(t³−t²−t−1) gives τ^(-1)=τ²−τ−1 and τ^(-13)=−47+9τ+9τ². Thus rational denominator 9, a 56=7×8 numerator, and a 13-step clock have a literal shared certificate. This is unrelated to the claim that ordinary tournament parity has this period.

## Exact next rational improvement

Write α=τ³, R=τ^13. Integer evaluation at 1839286755/10^9 and 1839286756/10^9 isolates τ and gives 2757<R<2758. The cubic for α is x³−7x²+5x−1; it has value −1/729 at 56/9, agreeing with the norm-one residual. Continued fraction begins [6;4,2,305,...], because its complete quotient after 56/9 is (R−4)/9.

Stronger explicit proof for first better denominator: If p/q differs from 56/9 and is closer in absolute rational error to α, it lies in (56/9,56/9+2/(9R)). Therefore 0<9p−56q<2q/R. For 1≤q≤1380 this forces 9p−56q=1 and q>R/2>1378.5. But the congruence q≡4 mod9 first succeeds at q=1381. Indeed 8593/1381=(56·153+25)/(9·153+4) lies in the required interval. (Numerator 8593, since 8568+25=8593.) Thus 56/9 is the unique best distinct rational approximation by absolute error through denominator1380.

For the numerator residual |qα−p|, the corresponding first improvement is denominator2749: if 9p≠56q and residual <1/R then |9p−56q|<(q+9)/R, forcing q>R−9>2748. At q=2749, p=17105 and |qα−p|=(R−2749)/(9R)<1/R. Multiples of 56/9 cannot have a strictly smaller numerator residual. Hence the two notions of best approximation have different, explicitly proved cutoffs.

## All powers of 2,3,7: physical vs projective clocks

Let M be multiplication by τ in the integral basis 1,τ,τ², a determinant-one companion matrix. The unit relation is exactly 9M^16−56M^13=I. The respective orders in GL3(Z/p^e) and modulo scalar units are
| prime | literal order | projective order |
|---|---:|---:|
|2|2^(e+1)|2^(e+1)|
|3|13·3^(e−1)|13·3^max(0,e−2)|
|7|48·7^(e−1)|16·7^(e−1)|

Proof: mod2, M has order4 and M^4=(1,2,2) in the power basis; M^8=(13,20,24), so its nonconstant coefficient valuations are exactly2. Mod3, M^13=(274,423,504), congruent to1 with literal first valuation1, but its nonconstant coefficients have minimum valuation2. No smaller projective power modulo3 since 13 is prime and τ itself is nonscalar. Mod7, M^16=(1705,2632,3136)≡4 scalar, M^8 is not scalar; hence projective period16 and literal48. The nonconstant coefficients of M^16 have min valuation1 at 7, and M^48≡(29,14,0) mod49, so literal defect valuation1. For p odd, if U≈aI modulo p^s with a a scalar unit and the nonconstant part has exact p-valuation s≥1, ordinary binomial expansion shows U^(p^j) has exact nonconstant valuation s+j. Likewise for U−I and literal order. Powers coprime to p do not change the valuation. At p=2 start at M^8 with depth2 and use the same binomial argument for p=2,s≥2, with first doubling checked directly. Thus all displayed orders follow, not a finite-period extrapolation. For composite conductors take lcm by CRT separately for the two notions (e.g. mod504 literal624, projective208).

The [reverse-skip Hamilton count](https://github.com/eliottcassidy2000/each-problem/commit/b814a18f54c5cfe476b55fa7ca3080d52f134c78) has recurrence H_{n+3}=H_{n+2}+H_{n+1}+H_n with H_0=H_1=H_2=1. For this actual tournament family the unit identity gives 9H_{n+16}−56H_{n+13}=H_n. The initial state v=(1,1,1) is cyclic over every odd modulus (det(v,M'v,(M')²v)=−4 up to column convention, M' the state companion). Therefore its literal sequence periods at 3^e and 7^e equal the corresponding companion matrix orders. At 2^e the sequence has period1 for e=1, and exactly 2^e for e≥2 (one binary clock slower than the full companion). Indeed state at4 is (5,9,17), difference from v has exact valuation2; state at8 is (57,105,193), difference has exact valuation3. Period2 fails mod4. Since (M')^8≡I mod4, subsequent doublings increase the valuation of the state difference exactly one: factor I+U=2(I+2B) when U≡I mod4, the second factor invertible mod2. All possible periods are divisors of the matrix order, hence these are exact. This is a named constructive Hamilton family, not all H values.

## The base-τ representation is not the integer Tribonacci digit string

The archive conflates the greedy integer Tribonacci weights with algebraic powers: 274+81+4+1=360 is true, but τ^10+τ^8+τ³+τ≠360. Actual finite binary Laurent representations have exact minimal fractional depths for four selected numbers:
| n | minimum exponent allowed | max exponent | count at this window | minimum weight in this window | one support |
|---|---:|---:|---:|---:|---|
|360|-20|9|2|14|-20,-18,-16,-14,-12,-9,-7,-4,0,1,3,6,7,9|
|189|-17|8|6|11|-17,-15,-12,-8,-4,-1,0,3,4,6,8|
|21|-9|4|1|9|-9,-8,-6,-3,-2,0,1,3,4|
|7|-6|3|2|5|-6,-5,-3,-1,3|
The immediately shorter fractional window has zero representations in all four cases; nonnegative coefficients force the upper exponent ≤floor(log_τ n), so no deeper positive index could repair it. In particular the actual greedy expansion of 360 is 1011001011.00010010100101010101, containing 14 ones with twenty fractional positions. The palindrome (2,5,2) is a property of an integer Tribonacci-address convention, not the real base expansion. Supplied code establishes exact exhaustive Laurent window counts; it does not assert an unrestricted minimum Hamming weight over deeper windows.

```javascript
function mul(a,b){let c=Array(5).fill(0n);for(let i=0;i<3;i++)for(let j=0;j<3;j++)c[i+j]+=a[i]*b[j];for(let k=4;k>=3;k--)for(let j=1;j<=3;j++)c[k-j]+=c[k];return c.slice(0,3)}
let powers=new Map([[0,[1n,0n,0n]]]);
for(let i=1;i<=30;i++){powers.set(i,mul(powers.get(i-1),[0n,1n,0n]));powers.set(-i,mul(powers.get(1-i),[-1n,-1n,1n]))}
if(powers.get(-13).join()!=="-47,9,9")throw Error("unit");
function bank(a){let v=[{s:[0n,0n,0n],mask:0,w:0}];for(let i=0;i<a.length;i++){let t=powers.get(a[i]);v.push(...v.map(x=>({s:x.s.map((y,j)=>y+t[j]),mask:x.mask+(1<<i),w:x.w+1})))}return v}
function test(n,L,H){let E=Array.from({length:H-L+1},(_,i)=>L+i),a=E.slice(0,E.length>>1),b=E.slice(E.length>>1),B=new Map;for(let x of bank(b)){let k=x.s.join(",");if(!B.has(k))B.set(k,{c:0,w:x.w,m:x.mask});let r=B.get(k);r.c++;if(x.w<r.w){r.w=x.w;r.m=x.mask}}let count=0,best=999,witness=[];for(let x of bank(a)){let k=[BigInt(n)-x.s[0],-x.s[1],-x.s[2]].join(","),r=B.get(k);if(!r)continue;count+=r.c;if(x.w+r.w<best){best=x.w+r.w;witness=[...a.filter((_,i)=>x.mask>>i&1),...b.filter((_,i)=>r.m>>i&1)]}}return {n,L,H,count,best,witness}}
for(let x of [[360,-19,9],[360,-20,9],[189,-16,8],[189,-17,8],[21,-8,4],[21,-9,4],[7,-5,3],[7,-6,3]])console.log(test(...x));
```

Three archive lenses:
- [Lucas/Mersenne separate returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) distinguishes a scalar proximity from literal inverse clock.
- [Physical seven-power returns](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60) keeps the actual exponent cost rather than merely unit residue (no Collatz implication here).
- [Weil's five-slot tribonacci zero stencil](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/weil-chan-pak-tribonacci-five-slot-zero-stencil.md) tracks projective and ordinary clocks separately.

The [peer odd mod16 decoder](https://github.com/eliottcassidy2000/each-problem/commit/d8ae8ed58d96f8df6d6a4932711dd3d77eb86fc3) likewise identifies actual distinct modular information. Neither the recurrence nor its periods give a proof of the unrestricted Chan–Pak conjecture or of Collatz. The archive's comparison of real periods treats an approximation as an identity; the polynomial τ³=6 is solved by 6^(1/3), not the root of τ²+τ−5=0.
