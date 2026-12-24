# Primitive sharp Pollock edges: rational parametrization and elliptic counting constant

2026-12-24, transfer 6115. [Source primitive sharp edge fourth powers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_primitive_sharp_edge_fourth_powers_20261210/README.md). Here we combine every admissible offset layer into a duplicate-free rational parametrization, then count the actual primitive triples by height m. This counts only the source's rigid edge family, not all integer triples or Pollock representations.

## Exact primitive parametrization
For coprime positive integers A>B, put
[
G=16^{[A,B\ \mathrm{odd}]}27^{[3\mid B]}.
]
Then all primitive sharp-edge triples, in their unique order a<m<c<b, are exactly
[
(a,b,c)=G^{-1}(27(A²-B²)²,\ (A+B)(3A-B)^3,\ (A-B)(3A+B)^3),\quad
m=3(A²-B²)(9A²-B²)/G.
]
The parameters are recovered uniquely from z/s=A/B, where z=b-c and s=a+b+c-3m. In particular
[
s=16B^4/G,\qquad z=16AB^3/G.
]

To derive this substitute t=z/s into the source formulas. One gets 16a/s=27(t²−1)², 16b/s=(t+1)(3t−1)³, 16c/s=(t−1)(3t+1)³, and 16m/s=3(t²−1)(9t²−1). Clearing t=A/B gives the displayed polynomial tuple. Its gcd is exactly G: at p>=5, if p divides A²−B², one of A±B vanishes and the opposite cubical leg is a unit; if p divides B, A is a unit and no common factor is possible. At 3, if 3 does not divide B, one of the two cubical legs is a unit; otherwise a has valuation exactly three and both others are divisible by 27. At 2, opposite parities give odd legs. For two odd integers, one of A±B has valuation one; the corresponding cubical leg's 3A∓B has valuation one too, so that leg has valuation four while the others have at least four. This proves G and gives integer m by the product identity abc=m³. Primitivity forces the scalar to equal 1/G, and the recovery of t proves uniqueness. The formulas for s,z give the original integral edge, with z>s. They also recover the source's fourth-power classification, including the special 3 exponent and the even denominator adjustment.

## Asymptotic count across all offset layers
Let R(X) be the number of these distinct primitive ordered sharp-edge triples with m<=X. Then
[
R(X)=C\sqrt X+O(X^{1/3}\log(2X)),\quad
C=\frac{(1+\sqrt3)K(1/3)}{4\sqrt3\,\zeta(2)}
\approx0.3877336871 ,
]
where K(k)=integral_0^{pi/2}(1-k² sin² θ)^(-1/2) dθ is the complete elliptic integral. Each triple is counted once, not its permutations and not just its height.

For fixed gcd class G the scaled region is
[
A>B>0,\qquad 3(A²-B²)(9A²-B²)\le G X.
]
Its area is, by B=tA,
[
\sqrt{GX}\,(2\sqrt3)^{-1}\int_0^1\frac{dt}{\sqrt{(1-t²)(9-t²)}}=\sqrt{GX}\,K(1/3)/(6\sqrt3).
]
The cusp at t=1 is integrable. Conditional on coprimality, the two-odd class at 2 has local density 1/3; the other class has 2/3. The class 3|B at 3 has conditional density 1/4 and the other 3/4. These are exact residue densities (exclude the both-multiples pairs); prime-local classes combine by CRT and Möbius inversion at the remaining primes. Their average sqrt G is (2/3+4/3)(3/4+sqrt27/4)=3(1+sqrt3)/2. Multiply the area constant by this average and 1/zeta(2).

For the error rigor, every lattice point has A−B>=1 and m>=A³(A−B)/18, since G<=432. Thus A<=T=(18X)^(1/3). The excluded continuum cusp A>T has area O(X/T²) for each G, using the same bound and integrating the possible width in B. On A<=T the lower boundary in B is monotone (the quartic increases in A at fixed B and decreases in B at fixed A); the diagonal and boundary lengths are O(T). Count an individual allowed residue class modulo 6 after Möbius dilation by divisors coprime to 6. The region scaled by 1/d has boundary length O(T/d), so its lattice count is area/(36d²)+O(T/d+1) by the unit-grid boundary estimate. Summing d<=T gives O(T log(2T)); the omitted main-area tail is O(sqrt X/T). Adding the continuum cusp and the finitely many residue classes proves the claimed error.

## Checks
All 12231 coprime pairs A<=200 verify the gcd, cubic identity and s,z recovery by exact integers. Counts for X=10^4,10^6,10^8,10^10 are 36,368,3786,38374, approaching the stated coefficient times sqrt X. These finite checks do not replace the counting proof.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
let checks=0;
for(let A=2n;A<=200n;A++)for(let B=1n;B<A;B++)if(gcd(A,B)===1n){
 let a=27n*(A*A-B*B)**2n,b=(A+B)*(3n*A-B)**3n,c=(A-B)*(3n*A+B)**3n,m=3n*(A*A-B*B)*(9n*A*A-B*B),G=(A%2n===1n&&B%2n===1n?16n:1n)*(B%3n===0n?27n:1n);
 if(gcd(gcd(a,b),c)!==G||m**3n!==a*b*c)throw Error([String(A),String(B)]);
 let s=16n*B**4n/G,z=16n*A*B**3n/G;if((a+b+c-3n*m)/G!==s||(b-c)/G!==z)throw Error("offset");checks++
}
if(checks!==12231)throw Error(checks)
```

Three archive lenses: [Pollock Vieta denominator detours](https://github.com/eliottcassidy2000/math/commit/e60662cb6cee2c5938b742416a95b860d7adc27b), [exact Pollock overlaps](https://github.com/eliottcassidy2000/math/commit/7d1df36ee074bec28b4536219f0c82687ab1791a), [lattice/ballot diagonal](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5). The [peer adaptive denominator gate](https://github.com/eliottcassidy2000/each-problem/commit/f37b2f3393842593ad772c235fd954c2025f4f63) also retains the reduced rational carrier before counting replicas; here the literal primitive denominator and gcd remove duplicates and leave a continuous elliptic area. No unrestricted Pollock conjecture follows.
