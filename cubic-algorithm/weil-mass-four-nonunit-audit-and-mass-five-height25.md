# Coefficient-mass four: independent nonunit audit; mass five: least height 25 example

2026-12-30. This concerns Eliott's inverse-Laver **height** proposal, not a proof that arbitrary cubic rational solubility is primitive recursive. The [mass-four raw-clock counterexample and six elliptic reducers](https://github.com/eliottcassidy2000/each-problem/commit/e88cfdaa4b61d3bc21d86fac1041b188a804e599) and [reviewed saturated functional-digraph shell](https://github.com/eliottcassidy2000/proven-conjectures/commit/44bd1ad82de77aac2df8d9bb7a34388dfec3d079) provide the inherited reductions. The peer's independent same-rung nonunit closure is credited; the next-rung example below is new in this pass.

## A new sharp single-polynomial mass-five witness

For coefficient mass five, the literal cubic
    f(x,y)=1−x−y²+x³−y³
has least rational height EXACTLY 25. At x=25/18,y=19/18 both fractions are reduced, and after multiplication by 18³ the equation is
    5832−8100−6498+15625−6859=0.
There are exactly 719 reduced fractions with numerator absolute value and positive denominator ≤24; all 516,961 ordered pairs were checked by clearing denominators in BigInt arithmetic. No zero. Consequently H_3(5)≥25, not a finite-search conjecture about the unsolved polynomials. It also violates the literal raw-period +5 bound (threshold 10 is first reached at table index9 in the already certified initial Laver period list), but does not refute the inverse-exponent variant.

The finite binary support screen at exact mass5 used canonical sign/swap classes with two active variables each appearing squared or cubed in some monomial, exact degree3 and nonzero constant. There were 483 such classes. The 344 solved by height25 have least-height histogram
    1:264, 2:50, 3:10, 4:6, 5:2, 6:3, 10:1, 11:2, 13:1, 14:1, 15:1, 17:2, 25:1.
139 remaining classes are NOT asserted insoluble. Enumeration: monomial order x,y,x²,xy,y²,x³,x²y,xy²,y³; for c=1..4 enumerate signed coefficient vectors with absolute sum 5−c, require each variable exponent≥2 somewhere and a cubic term, canonicalize by sign changes and exchange. Evaluate pairs of fractions in increasing maximum height; stop each class at its first zero. In particular the highlighted least-height example is independently checked by the short replay below, not dependent on census completeness.

```js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a), R=[];
for(let a=-24;a<=24;a++)for(let b=1;b<=24;b++)
 if(gcd(a,b)===1)R.push([BigInt(a),BigInt(b)]);
if(R.length!==719)throw Error("census");
for(let [a,b] of R)for(let [c,d] of R)
 if(b**3n*d**3n-a*b*b*d**3n-b**3n*c*c*d+a**3n*d**3n-b**3n*c**3n===0n)
  throw Error("unexpected small zero");
if(5832-8100-6498+15625-6859!==0)throw Error("point");
```

## Independent nonunit mass-four audit

Given nonzero constant and no variable occurring only linearly, if r=2 and there are exactly two nonconstant monomials, each one must mark its own variable by an exponent ≥2. The marked banks are {x²,x³,x²y}, {y²,y³,xy²}. At mass4 the nonunit coefficient magnitudes (constant, first, second) are (2,1,1),(1,2,1),(1,1,2), with four sign choices after making constant positive. This gives 108 signed supports. Independent exhaustive exact testing produced 83 first zeros of height1, two of height3, eight of height5, fifteen no zero through9. Under signs and swaps the latter are precisely five types:
- two definite positive square sums 2+x²+y² and 1+2x²+y²: no real zero;
- 2+x²−x y² and 1+2x²−x y², reducing to Y²=X³+2X by respectively (X,Y)=(x,xy),(2x,2xy), with X≠0;
- 2+x³−x y², reducing to Y²=X³+4 by (X,Y)=(2/x,2y/x), with X≠0.
All are equivalent under the allowed transformations to the peer's same canonical list.

Cremona's [literal allcurves table](https://github.com/JohnCremona/ecdata/blob/6fedd3ab463a70e52061ebc0b04832ad19fd2e01/allcurves/allcurves.00000-09999) gives the exact minimal models [0,0,0,2,0] (256c1) and [0,0,0,0,4] (108a1), rank0 and torsion 2/3 respectively. These are not guesses from the j-invariant. The only finite points are (0,0) and (0,±2) respectively, excluded from all three changes of variables.

Independent analytic rank-zero certificate, using only the tabulated conductors plus standard modularity and the analytic-rank-zero theorem of Kolyvagin: count points modulo every prime≤100 on the stated models, use the Euler recursions to derive a_n through 100. Put q=e^(−2π/sqrt N). Exact alternating series of orders13 and12 with x=2π/sqrt N in [0.39269908,0.39269909] for N=256 and [0.60459970,0.60459990] for N=108 give q intervals [675231,675233]/10^6, [546292,546294]/10^6 respectively. These bounds follow from elementary rational π and sqrt bounds (3.1415926<π<3.1415927; 10.3923048<sqrt(108)<10.3923049).

By evaluating positive terms at lower q, negative at upper q, and rounding each term down to denominator10^12, the first 100-term lower bounds are respectively

| conductor | sum a_n q^n | sum a_n q^n/n |
|---|---:|---:|
| 256 | 1.171533723065 | .779540535029 |
| 108 | .616179835447 | .556455181485 |

The omitted tails have absolute values ≤2 q^101(101−100q)/(1−q)^2 and ≤2q^101/(1−q), using |a_n|≤2n; both <10^-12 at either upper q. At the Fricke fixed point the nonzero newform value forces sign +1, so the second positive sum is half L(E,1). Hence analytic and algebraic ranks zero. Exact good-prime point counts at p=5,7,11,13 are (2,8,12,10) and (6,3,12,21); gcds 2 and 3 bound torsion, and the displayed points attain them. This independently corroborates the rank table and nonunit exclusions without presuming Birch–Swinnerton-Dyer. The proof uses standard major theorems, not a demonstrated IΣ₁ formalization.

Combining the peer's six rank-zero certificates for the unit bivariate bank, the two definite quadratic controls, the reviewed saturation r=3 case, and the elementary linear-variable/univariate cases gives H_3(4)=9 exactly in arbitrary arity. We credit the peer team for that combined closure. The new exact H=25 witness is only a lower bound for mass five; no upper bound for H_3(5) is asserted.

Three archive lenses: [sparse cubic phase reconstruction](https://github.com/eliottcassidy2000/abstract-structures/commit/309ba7c3cc69b2f06cf5278fc24bc79daa8b14b6) motivates retaining actual monomial support; [factorial context tariff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session295_construction_atlas_20261113/ARITHMETIC.md) separates a first witness from a finite observer; [moving scale cutoff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session297_parity_cutoff_20261113/BRIDGES.md) explains why a verified lower-bound jump does not give a uniform upper envelope. The peer [raw-vs-exponent correction](https://github.com/eliottcassidy2000/each-problem/commit/e88cfdaa4b61d3bc21d86fac1041b188a804e599) is essential to the interpretation.
