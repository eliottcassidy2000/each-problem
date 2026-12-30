# Mass-five cubic witness height is at least 56

Continue the [completed coefficient-mass-four result](https://github.com/eliottcassidy2000/proven-conjectures/commit/2d8c42830a602f92fac830a8d013090ea7131557). The mass-five affine cubic **2+x²−x³−y³** has minimum rational witness height exactly 56. At height at most 56 its only witness is (−53/9,56/9). It follows that H₃(5)≥56. This does not settle H₃(5), the inverse-exponent bound or the general primitive-recursive problem.

## Shared-denominator compression

If x=A/D, y=C/F are reduced and for a prime p one denominator has strictly higher valuation k>0 than the other, its cubic has p-adic valuation −3k and every other term has valuation greater than −3k, including x² if x has the larger denominator. A unique minimum cannot cancel. Thus D=F. It suffices to test
```
C³ = 2D³ + A²D − A³,     gcd(A,D)=gcd(C,D)=1, D>0.
```
This same denominator guard holds for monic or signed-monic pure-cubic heads in two variables whose remaining monomials have degree at most two, and fails without additional checks for nonunit heads or mixed degree-three terms. It turns a height cutoff from a pair of rational-coordinate searches into a quadratic integer scan.

Standalone exact replay, including the first attainment:
```js
const H=56;
const gcd=(x,y)=>y?gcd(y,x%y):Math.abs(x);
const cubes=new Map();
for(let c=-H;c<=H;c++) cubes.set(c*c*c,c);
const roots=[]; let trials=0;
for(let d=1;d<=H;d++) for(let a=-H;a<=H;a++) if(gcd(a,d)===1){
  ++trials;
  const c=cubes.get(2*d*d*d+a*a*d-a*a*a);
  if(c!==undefined && gcd(c,d)===1) roots.push([a,c,d]);
}
if(trials!==3855 || JSON.stringify(roots)!=="[[-53,56,9]]")
  throw Error(JSON.stringify({trials,roots}));
```
All integers here are exact in JavaScript's safe integer range. Also independently checked by testing all pairs of reduced fractions at height at most 56 without using shared denominators.

## Broader finite screen

A separate sign/swap canonical scan of all degree-at-most-three exact-mass-five bivariate forms with nonzero constant, both variables marked by a monomial of degree at least two in that variable, gives 530 orbits (the exact-cubic-only subset has a different count). For each rational x up to height 60, clear its denominator, specialize to an integer polynomial in y, test y=0 separately, then use the rational-root divisibility of numerator into its nonzero constant and denominator into its actual leading coefficient. The histogram of first heights is 1:282, 2:56, 3:11, 4:7, 5:2, 6:3, 10:1, 11:2, 13:1, 14:1, 15:1, 17:2, 25:1, 35:1, 36:1, 56:1; 157 orbits remain unresolved by that bounded screen. No unresolved form is declared insoluble. The proof of the height-56 example does not rely on completeness of this enumeration.

Archive comparisons: [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) motivates preserving the common denominator place by place; [necessary triangle coefficient](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e) suggests testing the unique named term that cannot cancel; [sparse carousel repair](https://github.com/eliottcassidy2000/math/commit/3f76ac17a902764040df64505a61fe71f285c75c) separates a sharp example from a family-wide upper bound.
