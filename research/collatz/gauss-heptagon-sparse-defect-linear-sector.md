# Sparse defective heptagons: uniform first-price sector beyond exact balance

The [balanced-heptagon theorem](https://github.com/eliottcassidy2000/each-problem/commit/1b0152f55b27638ebdb2d0d56d7deee37ddab831) prices the whole physical 35-word zero-winding sector. This extension allows arbitrary nonbalanced heptagons at a small positive density, without assuming that each defective block independently descends. It is not a proof that any bad Collatz orbit lies in such a sector.

Let T(x)=x/2 (even) or (3x+1)/2 (odd). For inverse histories of length 7m, call one nonoverlapping block defective if its parity word has a number of odd sites other than 4. Weight a legal whole word by its affine gain G=3^o/2^(7m). Then for every ternary target y, the total G of histories having at most m/270 defective heptagons is at most **2(999/1000)^m**. This is an actual residue-uniform bound including every physical legal history, rather than a Bernoulli average.

## Proof

Use positive inverse transfer operators B (balanced) and D (all other 93 seven-letter words) on bounded nonnegative functions of the ternary target. In the balanced sector the gain factor is g=81/128 and the earlier exact multiplicity maxima 3,4,6,7,8 imply
```
 ||B^j||_infinity <= 2 alpha^j,   alpha=24/25,
```
for all j>=0. Indeed the depth-five norm is <=8g^5<alpha^5, and for residual depths i=0..4 the bounds M_i g^i<=2 alpha^i are direct rational comparisons.

For a word with k odds and intercept C, its legal target cylinder is 128y=C mod3^k and its gain is 3^k/128. Exhaust over y mod3^7 and the 93 nonbalanced words. The maximum gain sum is 3532/128, attained at y=2186. Thus ||D||<28. With b defects among m ordered blocks, split into the b+1 maximal balanced runs (possibly empty). Each specific pattern has norm <=2^(b+1) alpha^(m-b) 28^b <=2 alpha^m 59^b. No independence of neighboring residues is assumed; it is an operator-product estimate on actual cylinders.

For z=1/18000, by the binomial theorem,
```
sum_(b<=m/270) binom(m,b) 59^b <= z^(-m/270)(1+59z)^m.
```
The resulting exponential rate alpha(1+59z)z^(-1/270)<999/1000 is certified by exact 270th powers below. This proves the claimed uniform exponential first-power tariff. Restricting to literal positive integer paths only removes terms.

For an injective physical history of length 7m with endpoint y and start x, the actual ratio y/x=G times the product of (1+1/(3x_i)) over odd starts. The x_i are distinct positive integers in an injective history, so this product is <=exp((1+log(7m))/3), which is polynomial and absorbed by the exponential margin. Thus its actual reciprocal-height forest has finite sum at every fixed positive root when restricted to injective histories satisfying the given defect cap. In a hypothetical nonperiodic escaping component all finite segments are injective. The affine debt identity gives the gain bound directly for reciprocal debt if that identity is available at the root. This is a marked partial sector, not a proof for arbitrary cycle repetitions.

## Replay
```js
let W=[];
for(let s=0;s<128;s++){
 let a=1,B=0,k=0;
 for(let i=0;i<7;i++)if((s>>i)&1){a*=3;B=3*B+2**i;k++}
 if(k!==4)W.push({a,B});
}
let m=0,at=0;
for(let y=0;y<3**7;y++){
 let z=0;for(let {a,B} of W)if((128*y-B)%a===0)z+=a;
 if(z>m){m=z;at=y}
}
if(W.length!==93||m!==3532||at!==2186)throw Error("defect row");
let A=81n,Q=128n;
if(8n*A**5n*25n**5n>=Q**5n*24n**5n)throw Error("balanced five");
for(let i=0;i<5;i++)if(BigInt([1,3,4,6,7][i])*A**BigInt(i)*25n**BigInt(i)>2n*Q**BigInt(i)*24n**BigInt(i))throw Error("residual");
if(18000n*(24n*18059n*1000n)**270n>=(25n*18000n*999n)**270n)throw Error("tilt");
```

This must not be confused with the entire nonpositive-winding fixed-length language (at most four odd steps in a heptagon): an unrestricted one-block row already has max 409/128, and a direct three-block row has max 9068506/128^3>4.32 (dense ternary recursion through 3^12). The simple small-norm attempt for that language fails at these depths; no claim that it cannot eventually contract. The new sparsity test instead admits both overfull and underfull defects but charges their positions.

Archive lenses: [two-ended named gap chains](https://github.com/eliottcassidy2000/math/blob/35ea5ed9f011535640032cead5f6d21c355ccb27/research/collatz-ordered-gap-graph-dyadic-band-exclusion.md), [inverse carry width](https://github.com/eliottcassidy2000/math/blob/89bb1b598e59e5371f20614fb6ab222f2e5ee012/research/collatz-marked-gap-chain-exact-primitive-width.md), and [Moore Platonic 3-to-5](https://github.com/eliottcassidy2000/math/blob/1001c3d6f77c64816a884bbebad3911fb0b13290/research/moore-platonic-3-to-5-and-marked-pythagorean-ports.md). The peer's [subcritical unit-valuation sector](https://github.com/eliottcassidy2000/each-problem/commit/6890692f916a090b438317f8a642443ef68c95fc) pays another set of physical histories; marked overlap of the sectors and the actual owner assignment still need separate proof.
