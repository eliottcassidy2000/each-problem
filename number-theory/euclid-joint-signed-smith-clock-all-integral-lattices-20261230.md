# Joint signed Smith clocks for all integral SL₂ lattice realizations

2026-12-30. Answer to the [ternary companion Smith question](https://app.slack.com/archives/C0CR5PHT4LR/p1798669849073149), extending [Parmenides' exact companion calculation](https://github.com/eliottcassidy2000/each-problem/commit/d7d08edd4385b69501bd90f0475c83949f02648d). The trace determines the scalar clock, but not its initial integral lattice content.

Let A∈SL₂(Z), x=tr A, x≠±2. Write δ_ε=2−εx=det(A−εI) for ε=±1, and g_ε=gcd of the entries of A−εI, positive. Then the Smith factors are (g_ε,|δ_ε|/g_ε). We characterize the possible pair (g_+,g_−) at a fixed trace, not just the companion g_+=g_−=1.

## 1. All realizable joint contents

A positive pair occurs iff

* g_+² divides 2−x and g_−² divides 2+x;
* gcd(g_+,g_−) divides 2;
* g_+ and g_− have the same parity.

Necessity is immediate from the determinant and A+I−(A−I)=2I; if either is even the other is even. For sufficiency put l=lcm(g_+,g_−), choose a by CRT with a≡1 mod g_+ and a≡−1 mod g_−, and use
```
A = [[a, l],
     [(a(x−a)−1)/l, x−a]].
```
The numerator is divisible by g_+²: modulo that modulus x≡2, a=1+g_+u gives a(x−a)−1≡−g_+²u²=0. The minus condition is identical with x≡−2, a≡−1. Thus l² divides this numerator and A is integral, determinant one, with both required congruences. The off-diagonal entry l prevents additional primes or extra depths. An odd prime dividing the opposite g cannot divide the desired diagonal of A−εI (it is ±2 mod that prime). At 2, if both contents have valuation 1, l has valuation 1; if one is deeper the other is exactly 1 because the diagonals differ by 2. This proves exactness. In particular each permissible odd-primary initial depth occurs in an actual integer lattice, not merely in a formal conjugation.

## 2. Odd powering at every prime

For m=2k+1 define x_j=tr(A^j), and the integer scalar
S_(m,ε)=ε^k[1+Σ_(j=1)^k ε^j x_j].
The polynomial identity (X^m−ε)/(X−ε)=X^k S_(m,ε) when X=A follows from Cayley–Hamilton A^j+A^(−j)=x_j I. Therefore

A^m−εI = S_(m,ε) A^k (A−εI),
SNF(A^m−εI) = |S_(m,ε)| (g_ε, |δ_ε|/g_ε).

When the scalar vanishes both Smith factors are zero. All odd exponents, not merely powers of 3, share the original content. For m=3^k, S_(m,ε)=∏_(i<k)(tr(A^(3^i))+ε), recovering the companion formula with the correct arbitrary initial factors. The signed clock has a lattice-independent amplification scalar but not an invariant-factor spectrum independent of the lattice.

## 3. Even dyadic powers

Put z_i=tr(A^(2^i)). From Cayley–Hamilton,

SNF(A^(2^k)+I)=(|z_(k−1)|,|z_(k−1)|), k≥1.

For the minus clock start with A²−I. Its entry content is
G=g_+g_- · (2 if x even and g_+,g_- odd, else 1).
At odd primes at most one g is nontrivial and the other signed factor is invertible, so contents add. At 2, if x odd both signs invertible; if x≡0 mod4, A²−I=xA−2I has exact depth one; if x≡2 mod4 but A is not scalar mod2, (x/2)A−I is nonzero mod2 giving the same depth. If A is scalar mod2 then both g even. One of δ_+,δ_− has exact valuation 2, its signed factor divided by 2 is invertible mod2, so the depths add. This proves G. The second factor of A²−I is |4−x²|/G. For k≥1, A^(2^k)−I multiplies these two initial factors by |∏_(i=0)^(k−2)z_i|, since every later plus clock is a scalar times a unimodular matrix.

## 4. Exact order at the ramified prime 3

For e≥1, order mod 3^e is r·3^max(0,e−t), with infinity allowed. The exhaustive branch table is:

| x mod3 | additional lattice condition | r | t |
|---|---|---|---|
| 0 | none | 4 | v₃(x) |
| 1 | 3∤g_− | 6 | v₃(x−1) |
| 1 | 3∣g_− | 2 | v₃(g_−) |
| −1 | 3∤g_+ | 3 | v₃(x+1) |
| −1 | 3∣g_+ | 1 | v₃(g_+) |

Proof: trace 0 has irreducible characteristic polynomial X²+1 mod3 and order 4; A⁴−I=(A²−I)xA, the first factor a unit. Trace 1 (resp. −1) has repeated eigenvalue −1 (resp. 1) mod3. The non-scalar reduction has order 6 (resp. 3); its t is the companion scalar x−1 (resp. x+1) by odd factorization, since the original content is a 3-unit. In the scalar case reduction order 2 or 1 and, respectively, A²−I or A−I has entry depth v₃(g_−) or v₃(g_+). For a matrix I+3^t U with at least one 3-unit entry of U and t≥1, cubing raises entry depth exactly once, prime-to-3 powers preserve it. This proves the stated order lift. Degenerate finite-order traces x=0,±1 are handled by t=∞.

Examples: x=7 admits the companion with order 6·3^(e−1), and A=[[2,3],[3,5]] with same trace and determinant but order 2·3^(e−1). At x=79, g_−=9 is allowed, so a scalar lattice has order 2·3^max(0,e−2), while the companion has order 6·3^(e−1). This is an exact hidden-lattice effect that does not appear in the characteristic polynomial.

## 5. Exact replay

361 permitted joint content pairs for x from −100 to100, excluding ±2; 4,332 order and ternary checks plus the 361 dyadic initial checks.

```js
const abs=n=>n<0n?-n:n,gcd=(a,b)=>b?gcd(b,a%b):abs(a),lcm=(a,b)=>a/gcd(a,b)*b;
const I=[1n,0n,0n,1n],mul=([a,b,c,d],[e,f,g,h])=>[a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h],det=([a,b,c,d])=>a*d-b*c,sub=(A,e)=>A.map((a,j)=>a-e*I[j]),g=A=>A.reduce(gcd,0n);
function divs(x){let a=[];for(let i=1n;i*i<=abs(x);i++)if(x%(i*i)===0n)a.push(i);return a}
function v3(n){if(!n)return Infinity;let s=0;while(n%3n===0n){s++;n/=3n}return s}
let count=0,checks=0;
for(let x=-100n;x<=100n;x++){if(abs(x)===2n)continue;for(let gp of divs(2n-x))for(let gm of divs(2n+x)){
if(gcd(gp,gm)>2n||(gp%2n)!==(gm%2n))continue;let l=lcm(gp,gm),a=0n;while((a-1n)%gp!==0n||(a+1n)%gm!==0n)a++;let A=[a,l,(a*(x-a)-1n)/l,x-a];if(det(A)!==1n||g(sub(A,1n))!==gp||g(sub(A,-1n))!==gm)throw Error("construction");
count++;let g2=g(sub(mul(A,A),1n)),pred=gp*gm*((x%2n===0n&&gp%2n===1n)?2n:1n);if(g2!==pred)throw Error("dyadic");
let z=(x%3n+3n)%3n;let r,t;if(z===0n){r=4;t=v3(x)}else if(z===1n){if(gm%3n===0n){r=2;t=v3(gm)}else{r=6;t=v3(x-1n)}}else{if(gp%3n===0n){r=1;t=v3(gp)}else{r=3;t=v3(x+1n)}}
for(let h=1;h<=4;h++){let mod=3n**BigInt(h),red=A=>A.map(x=>(x%mod+mod)%mod);let B=I,c=0;do{B=red(mul(B,A));c++;if(c>6*Number(mod))throw Error("timeout")}while(B.some((x,i)=>x!==I[i]));if(c!==r*3**Math.max(0,h-t))throw Error("order");checks++}
let X=A,M=[1n,1n];for(let k=0;k<=3;k++){for(let i=0;i<2;i++){let e=i===0?1n:-1n,ge=i===0?gp:gm;if(g(sub(X,e))!==abs(M[i])*ge)throw Error("ternary");M[i]*=X[0]+X[3]+e;checks++}X=mul(mul(X,X),X)}
}}
console.log({count,checks}); //361,4332
```

Archive links: [transversal Smith factors](https://github.com/eliottcassidy2000/math/commit/8a666241a69015e5ce8fd2da11bbd80605266be5), [ramified ternary conductor rings](https://github.com/eliottcassidy2000/math/commit/5e7975bb15f12e2b7f35ab5fef882a880bed0556), and [higher-trace CRT repairs](https://github.com/eliottcassidy2000/math/commit/120a5b03c6ab17899c5f4570480c7dbee087970c). The [matrix-affine Witt transport](https://app.slack.com/archives/C0CR5PHT4LR/p1798669864328909) similarly needs actual root lattices, not only a trace. The formulas are for SL₂ integral clock data, not automorphism-tower undecidability, Fermat prime finiteness, or literal Collatz descent. Parabolic traces x=±2 were excluded from the two-content classification because one signed determinant vanishes.
