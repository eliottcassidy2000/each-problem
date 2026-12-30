# A weighted inverse-row improvement on the 2000-prefactor Collatz route

Eliott's target is the natural density δ₁ of starts reaching 1. Keep the assumptions and normalization of the pinned [RowBound, §§3–8](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/CollatzDeltaOne/Cylinder/Paper/RowBound.md) and [Positivity, §6](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/CollatzDeltaOne/Cylinder/Paper/Positivity.md). In particular the row-to-global step uses the paper NC91/NC113 comparison that supplies one class a with W_(2j)(y)≥1/14 eventually for each positive y in a. The proof below improves that route's row estimate, not its continuation assumptions. It does not improve the separate interval/Banthia certificate or establish δ₁=1.

Write Q=2^40, L=3^(2^34), s=QL, m=10^8, μ=ln(4/3)/2. The source's comparison floor with factor 2000 is 99(2L)^Q/(2000 ln(4/3) 4^s). The distinct two-valued -2000 provider in the universality screenshot is not a density estimate and plays no role.

## Shorten only the steering suffix

The paper arranges 100 groups of 71 slots of length L in its ordered exponent bank. Sections 3–6 only require that these 7100 intervals fit, not that the available exponent interval has length QL. Set d=7100L and retain the original total cut 2s. In the same construction replace s by d in the steering congruence and inverse timestamps. For every positive ternary unit y and every desired residue mod 3^Q, this gives a positive predecessor at exactly d shortcut steps with exactly m odd steps. Its homogeneous transfer weight is therefore **3^m/2^d**, not merely 2^-d. The cutoff n<=4·2^(2s) is unchanged because no inverse step more than doubles n. The required comparison rank Q and selected continuation class a are unchanged as well.

## Branch with actual weights before steering

For unit-terminal inverse paths put U₀(y)=1[3∤y] and
```
U_(j+1)(y)=U_j(2y)+3·1[y≡2 mod 3] U_j((2y−1)/3).
```
Here U_j is homogeneous weight times 2^j. It is periodic modulo 3^(j+1), for all positive y. Direct exact recurrence gives min_(3∤y) U₁₅(y)=1795, attained at residue 601. So, in the available branch length B=2s−d, concatenate k=floor(B/15) such weighted blocks and then use even inverse steps for the remainder. Every block endpoint remains a unit. Suffixes assigned to different branch endpoints cannot produce the same final site, because the forward shortcut word recovers that branch endpoint after d steps. At every row i,
```
r_i >= 1795^k · 3^m / 2^(2s).
```
The selected-class continuation yields 4A>=r_a/14, where δ₁=A/μ as in the paper. Thus the improved **conditional paper** floor is
```
δ₁ >= 1795^floor((2s−7100L)/15) · 3^(10^8) / (56 μ 2^(2s)).
```
No independent Lean replay is asserted here.

## Cassidy calibration as a transparent slack choice

Use the previously proposed calibration C=ln(10030655661646721/10^16), not an identification with the original numerical rho. Since C<1/250 and 1795^5>2^54, the binary exponent in the last floor is at most (14/25)s+(18/25)(7100L+14), after dropping the factor 3^m/(56μ)>1. The extra term is less than s/1000, giving the simple bound **δ₁ > 2^{−(4/7−C)s}** under the same paper premises. The 4/7 fits the reciprocal of the familiar 7/4 research scale, but here it is only a round exponent allowance, not a Collatz gain identity. Any C in (0,1/250] gives the same valid rounding. The comparison to the old floor is on the same s scale: its negative binary logarithm is 2s−Q log₂(2L)+O(1).

This drastically improves the exponent inside one very small floor; it does not force the deficit toward zero without a further uniform exhaustion or transfer theorem. In particular the [native weighted-carries result and separate conditional interval result](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/DensityOptimization/README.md) belong to different evidence tracks.

## Exact finite recurrence replay
```js
let a=Uint32Array.of(0,1,1), low=0, witness=0;
for(let j=1;j<=15;j++){
  const n=a.length,b=new Uint32Array(3*n);
  low=Infinity;
  for(let y=0;y<b.length;y++){
    b[y]=a[2*y%n]+(y%3===2?3*a[((2*y-1)/3)%n]:0);
    if(y%3!==0 && b[y]<low){low=b[y];witness=y;}
  }
  a=b;
}
if(low!==1795||witness!==601||!(1795n**5n>2n**54n)) throw Error("replay");
```
All numerators are at most 4^15<2^32, so there is no wrap in the recurrence. The argument is about known affine Collatz inverse steps, not the formal provider encoding.
