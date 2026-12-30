# Mass six, pure-cubic heads: 312 of 316 normalized inputs decided, four locally soluble survivors

30 December 2026. Extends [weighted denominator port](https://github.com/eliottcassidy2000/each-problem/commit/44d79d66e046c06f89547eee689a83381ca6c705) and independently confirms [the height-63 example](https://github.com/eliottcassidy2000/each-problem/commit/d4bc6a5f51e5da689013618d61f6ac72a53aa355). The full mass-six bivariate bank is not decided.

Take F=a x³-b y³+A x²+B xy+C y²+D x+E y+F0, normalized a,b>0,a<=b,F0>0 and coefficient mass exactly6. Sign changes, overall sign and variable swap reduce every nonzero-constant binary pure-head cubic to this bank (316 signed normalized rows, not claimed distinct modulo all sign symmetries). The peer denominator theorem bounds coprime relative ports u,v by uv|lcm(a,b), and the common denominator d is the remaining unknown.

## Tangent compiler for equal heads
For a=b the unique rational infinity point is [1:1:0]. With s=A+B+C, tangent y=x+s/(3a). Substitution cancels degree three and two. Set
    L=s(C-A)+3a(D+E)
    K=s²(2C-A-B)+9a E s+27a² F0.
If L!=0, the affine witness is x=-K/(9a L), y=(-K+3sL)/(9aL). If L=0,K=0 the tangent is a line component, hence contains rational affine points. If L=0,K!=0 the point is a flex. For unequal a,b at mass six no rational infinity root, since a/b is not a rational cube (both <8). Thus tangent testing never produces a hidden rational line at infinity in that branch.

For a=b=1, A=-1,B=C=D=0,E=-2,F0=1 gives (46/63,25/63). All 4,911 coprime numerator/denominator inputs through height63 give precisely this witness, proving H3(6)>=63. The full normalized bank search using shared/weighted denominator ports up to height300 gives 301 soluble inputs; largest least height among these is 63. Integer cubic monotonicity uses the finite difference, a quadratic with at most two sign transitions, independently verified on 10,000 cubics. Three other inputs fail primitive projective mod9. Fifteen were not solved by bounded search; eight of these are equal-head flexes, as below.

## The eight flexes are globally affine-insoluble
In the flex case set original homogeneous coordinates (Xold,Yold,Zold)=(y,y+s x+z,3a x), so [1:1:0] maps to the new point [0:1:0]. Substituted ternary cubic has coefficients of x³,x²z,xz²,z³,xyz,yz²,y²z respectively
    ap=aK, bp=3a(-s²+2Cs+3aE), cp=-3a(A+B), dp=-a,
    ep=-3a(2A+B), fp=-3a, gp=-3a.
With affine X=-ap gp x/z and Y=-ap gp² y/z the Weierstrass coefficients are
    [ep,-bp gp,-ap gp fp,ap gp² cp,-ap² gp³ dp].
gcd and scale invariants c4,c6 match the following literal integral minimal models in [Cremona allcurves, blob baab5801d7f81e1d5c44f5eb5acf4f1e100bc90b](https://github.com/JohnCremona/ecdata/blob/master/allcurves/allcurves.00000-09999). Only model and conductor columns are used in rank proof. Each match has c4'=c4/u^4,c6'=c6/u^6 (u=3 except final u=6); this is an exact rational isomorphism of the elliptic curves by the short Weierstrass invariant form.
```
(a,A,B,C,D,E,F0)  label     minimal a-invariants       midpoint lower*1000; L(1)/2 lower*1000
(1,-1,-1,-1,0,0,1) 234e1   [1,-1,1,4,-7]             1652;1004
(1,0,-1,0,0,0,3)   246f2   [1,0,1,13,-58]            1028;665
(1,0,0,0,-1,1,2)   1656b1  [0,0,0,-3,-25]            4054;1369
(1,0,0,0,0,0,4)    108a2   [0,0,0,0,-108]            616;556
(1,0,1,0,1,-1,1)   1003b1  [1,0,1,-8,-11]            2951;1415
(1,0,2,0,0,0,2)    92a2    [0,1,0,-18,-43]            674;568
(1,1,-1,1,0,0,1)   1566r1  [1,-1,1,4,-11]            5364;1806
(2,0,1,0,0,0,1)    214d2   [1,0,0,-18,-112]           1677;1023
```
The strict lower bounds come from direct integer point counts through primes<=500; good prime-power coefficients by a_p^k recurrence, bad prime powers by multiplicative local factor, all a_n by multiplicativity. Use q=e^{-2pi/sqrt(N)}. Exact fixed-point rational interval width ~10^-27 (Machin alternating arctans, integer square root and exponential alternating Taylor) proves the modular form at the Fricke midpoint is positive, hence sign +1. Then sum a_n q^n/n with rigorous tail yields positive L(1). Deligne/Hasse gives |a_n|<=2n; q<.9, tail beyond 500 has absolute value <10^-10 in both sums. By modularity and Kolyvagin analytic rank zero implies rank zero; no BSD assumption, only the published conductor as input.

Good-prime torsion gcd through 97 is 1 for 1656b1,1003b1,1566r1 and 3 for the five others. For those five, transform to Y²=X³-27c4 X-54c6. Nagell-Lutz integral torsion test enumerates y=0 and positive y with y²|4A_short³+27B_short²; then exact monotone integer cubic bisection for x. Counts 51,85,100,99,85 for labels 234e1,246f2,108a2,92a2,214d2; NO finite candidates. Thus torsion is trivial and each original cubic has only its unique rational flex at infinity. This decides all eight affine failures.

## Three modular exclusions, four everywhere locally soluble remaining
The three primitive projective mod9 obstructions are coefficient tuples (a,b,A,B,C,D,E,F0):
    (1,2,0,0,0,-1,-1,1), (1,3,-1,0,0,0,0,1), (1,3,0,0,0,-1,0,1).
For each, direct check of all projective primitive triples mod9 gives zero. The four remaining pure-head forms have NO rational infinity, none found through height300, and here is a complete **everywhere local** certificate, not just small-prime evidence.

For each homogenized F, form the degree-four Macaulay map on its three first partials (18 rows, 15 columns, degree-two shifts). A nonzero maximal minor implies no geometric common zero of the partials since evaluation at a common zero kills the image. Therefore every potentially bad prime divides the gcd of all maximal minors. The exact gcds below were computed over all 816 minors by integer Bareiss elimination. The gcds are nonzero, so the curves are smooth over Q. At each prime in the gcd, the displayed primitive projective point has nonzero gradient modulo p, hence Hensel lifts. At every other prime smooth plane cubic reduction has an Fp-point by the genus-one Weil bound. Over R, holding y fixed and varying x gives a real affine root since a!=0.
```
tuple (a,b,A,B,C,D,E,F0)     gcd       bad prime : smooth point [x,y,z]
(1,2,-1,0,0,0,-1,1)         7303824   2:[0,1,1];3:[2,1,0];11:[3,10,1];29:[0,26,1];53:[2,25,1]
(1,2,0,0,-1,-1,0,1)         5643648   2:[0,1,1];3:[2,1,0];23:[0,20,1];71:[2,56,1]
(1,2,0,1,0,1,0,1)           10861938  2:[1,1,1];3:[1,0,1];67049:[0,17484,1]
(1,2,1,1,0,0,0,1)           10861938  2:[1,1,1];3:[0,2,1];67049:[0,17484,1]
```
Factored gcds: 2^4*3^3*11*29*53; 2^7*3^3*23*71; 2*3^4*67049 (prime by trial division). The two p3 infinity points are smooth with nonzero z-derivative; the infinitude of local smooth neighborhoods means an affine point exists nearby. These are genuine everywhere locally soluble *candidates*, not proved nontrivial Tate-Shafarevich elements. No rational point known from this finite search.

## Archive crosswalk
[THM-2946 maximal-minor gcd](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2946-full-macaulay-maximal-minor-gcd-and-chart-free-resultant.md) motivates keeping all minors rather than a prime-dependent pivot; the specialized gcd is only a finite bad-place superset, which suffices.
[Independent S25 elliptic audit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/experiments/audit_S25_20261013.md) checks exact c4/c6 coordinate equivalences and marks torsion; here the infinity divisor must remain excluded.
[Fair torsion sheet circuits](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/bsd_fair_torsion_sheet_circuits_20261203/README.md) separates arithmetic Euler readout from the rank inference; here explicit positivity plus Kolyvagin supplies an unconditional rank-zero inference for this finite list.

The pure-head bank is now 301 positives, 11 exclusions, 4 locally soluble unresolved; no general H3(6) upper bound or primitive-recursive algorithm. The replay appendix data are literal normalized signed forms.

## Exact bank and certificate data (JSON)

```json
{
 "rows": [
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": -2,
   "F": 1,
   "solution": {
    "x": 46,
    "dx": 63,
    "y": 25,
    "dy": 63,
    "H": 63
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": -1,
   "D": 2,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -25,
    "dx": 63,
    "y": -46,
    "dy": 63,
    "H": 63
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 0,
   "C": 1,
   "D": -1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 31,
    "dx": 27,
    "y": 49,
    "dy": 27,
    "H": 49
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 0,
   "C": 1,
   "D": 0,
   "E": 1,
   "F": 1,
   "solution": {
    "x": -49,
    "dx": 27,
    "y": -31,
    "dy": 27,
    "H": 49
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 0,
   "C": 0,
   "D": 1,
   "E": 1,
   "F": 1,
   "solution": {
    "x": -19,
    "dx": 45,
    "y": -34,
    "dy": 45,
    "H": 45
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": -1,
   "D": -1,
   "E": -1,
   "F": 1,
   "solution": {
    "x": 34,
    "dx": 45,
    "y": 19,
    "dy": 45,
    "H": 45
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 1,
   "C": 1,
   "D": 1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -31,
    "dx": 45,
    "y": -1,
    "dy": 45,
    "H": 45
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 1,
   "C": 0,
   "D": 0,
   "E": -1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 45,
    "y": 31,
    "dy": 45,
    "H": 45
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 2,
   "D": -1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -43,
    "dx": 9,
    "y": -37,
    "dy": 9,
    "H": 43
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 2,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 1,
   "F": 1,
   "solution": {
    "x": 37,
    "dx": 9,
    "y": 43,
    "dy": 9,
    "H": 43
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 1,
   "D": -1,
   "E": 1,
   "F": 1,
   "solution": {
    "x": -38,
    "dx": 9,
    "y": -35,
    "dy": 9,
    "H": 38
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 0,
   "C": 0,
   "D": -1,
   "E": 1,
   "F": 1,
   "solution": {
    "x": 35,
    "dx": 9,
    "y": 38,
    "dy": 9,
    "H": 38
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 2,
   "D": 0,
   "E": 0,
   "F": 2,
   "solution": {
    "x": -35,
    "dx": 18,
    "y": -23,
    "dy": 18,
    "H": 35
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 2,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 2,
   "solution": {
    "x": 23,
    "dx": 18,
    "y": 35,
    "dy": 18,
    "H": 35
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 1,
   "D": -1,
   "E": 0,
   "F": 2,
   "solution": {
    "x": 28,
    "dx": 9,
    "y": 31,
    "dy": 9,
    "H": 31
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 1,
   "F": 2,
   "solution": {
    "x": -31,
    "dx": 9,
    "y": -28,
    "dy": 9,
    "H": 31
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 1,
   "C": 1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -29,
    "dx": 18,
    "y": -23,
    "dy": 18,
    "H": 29
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 1,
   "C": -1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 23,
    "dx": 18,
    "y": 29,
    "dy": 18,
    "H": 29
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -1,
   "C": 1,
   "D": 0,
   "E": 0,
   "F": 2,
   "solution": {
    "x": -4,
    "dx": 3,
    "y": 5,
    "dy": 3,
    "H": 5
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": -1,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 2,
   "solution": {
    "x": -5,
    "dx": 3,
    "y": 4,
    "dy": 3,
    "H": 5
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": -1,
   "E": -2,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 3,
    "y": 1,
    "dy": 3,
    "H": 3
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": -1,
   "E": 0,
   "F": 3,
   "solution": {
    "x": -1,
    "dx": 2,
    "y": 3,
    "dy": 2,
    "H": 3
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 1,
   "F": 3,
   "solution": {
    "x": -3,
    "dx": 2,
    "y": 1,
    "dy": 2,
    "H": 3
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 2,
   "E": 1,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 3,
    "y": -1,
    "dy": 3,
    "H": 3
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 1,
   "D": 0,
   "E": 0,
   "F": 3,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 2,
    "dy": 1,
    "H": 2
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 1,
   "D": 0,
   "E": 1,
   "F": 2,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 2,
    "dy": 1,
    "H": 2
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 0,
   "C": 0,
   "D": -1,
   "E": 0,
   "F": 2,
   "solution": {
    "x": -2,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 2
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 3,
   "solution": {
    "x": -2,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 2
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 0,
   "C": 1,
   "D": 0,
   "E": 0,
   "F": 2,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 2,
    "dy": 1,
    "H": 2
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 0,
   "C": 2,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -2,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 2
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 2,
   "B": 0,
   "C": 1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 2,
    "dy": 1,
    "H": 2
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -3,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -2,
   "B": -1,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -2,
   "B": 0,
   "C": -1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -2,
   "B": 0,
   "C": 0,
   "D": -1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -2,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": -1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -2,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 2,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -2,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -2,
   "B": 0,
   "C": 0,
   "D": 1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -2,
   "B": 0,
   "C": 1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -2,
   "B": 1,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": -2,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": -1,
   "C": 0,
   "D": -1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": -1,
   "C": 0,
   "D": 0,
   "E": -1,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": -1,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 2,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": -1,
   "C": 0,
   "D": 0,
   "E": 1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": -1,
   "C": 0,
   "D": 1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": -1,
   "C": 1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 0,
   "C": -2,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 0,
   "C": -1,
   "D": -1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 0,
   "C": -1,
   "D": 0,
   "E": -1,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 0,
   "C": -1,
   "D": 0,
   "E": 0,
   "F": 2,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 0,
   "C": -1,
   "D": 0,
   "E": 1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 0,
   "C": -1,
   "D": 1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 0,
   "C": 0,
   "D": -2,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 0,
   "C": 0,
   "D": -1,
   "E": -1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 0,
   "C": 0,
   "D": -1,
   "E": 0,
   "F": 2,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 0,
   "C": 0,
   "D": -1,
   "E": 1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": -1,
   "F": 2,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 3,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 1,
   "F": 2,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 2,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 0,
   "C": 0,
   "D": 1,
   "E": -1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 0,
   "C": 0,
   "D": 1,
   "E": 0,
   "F": 2,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 0,
   "C": 0,
   "D": 2,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 0,
   "C": 1,
   "D": -1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 0,
   "C": 1,
   "D": 0,
   "E": -1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 0,
   "C": 1,
   "D": 0,
   "E": 0,
   "F": 2,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 0,
   "C": 1,
   "D": 0,
   "E": 1,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 0,
   "C": 1,
   "D": 1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 0,
   "C": 2,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 1,
   "C": -1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 1,
   "C": 0,
   "D": -1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 1,
   "C": 0,
   "D": 0,
   "E": -1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 1,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 2,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 1,
   "C": 0,
   "D": 0,
   "E": 1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 1,
   "C": 0,
   "D": 1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": 2,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -3,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -2,
   "C": -1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -2,
   "C": 0,
   "D": -1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -2,
   "C": 0,
   "D": 0,
   "E": -1,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -2,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 2,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -2,
   "C": 0,
   "D": 0,
   "E": 1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -2,
   "C": 0,
   "D": 1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -2,
   "C": 1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -1,
   "C": -2,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -1,
   "C": -1,
   "D": -1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -1,
   "C": -1,
   "D": 0,
   "E": -1,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -1,
   "C": -1,
   "D": 0,
   "E": 0,
   "F": 2,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -1,
   "C": -1,
   "D": 0,
   "E": 1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -1,
   "C": -1,
   "D": 1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -1,
   "C": 0,
   "D": -2,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -1,
   "C": 0,
   "D": -1,
   "E": -1,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -1,
   "C": 0,
   "D": -1,
   "E": 0,
   "F": 2,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -1,
   "C": 0,
   "D": -1,
   "E": 1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -1,
   "C": 0,
   "D": 0,
   "E": -2,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -1,
   "C": 0,
   "D": 0,
   "E": -1,
   "F": 2,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -1,
   "C": 0,
   "D": 0,
   "E": 1,
   "F": 2,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -1,
   "C": 0,
   "D": 0,
   "E": 2,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -1,
   "C": 0,
   "D": 1,
   "E": -1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -1,
   "C": 0,
   "D": 1,
   "E": 0,
   "F": 2,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -1,
   "C": 0,
   "D": 1,
   "E": 1,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -1,
   "C": 0,
   "D": 2,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -1,
   "C": 1,
   "D": -1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -1,
   "C": 1,
   "D": 0,
   "E": -1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -1,
   "C": 1,
   "D": 0,
   "E": 1,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -1,
   "C": 1,
   "D": 1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -1,
   "C": 2,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": -3,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": -2,
   "D": -1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": -2,
   "D": 0,
   "E": -1,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": -2,
   "D": 0,
   "E": 0,
   "F": 2,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": -2,
   "D": 0,
   "E": 1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": -2,
   "D": 1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": -1,
   "D": -2,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": -1,
   "D": -1,
   "E": 0,
   "F": 2,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": -1,
   "D": -1,
   "E": 1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": -1,
   "D": 0,
   "E": -2,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": -1,
   "D": 0,
   "E": -1,
   "F": 2,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": -1,
   "D": 0,
   "E": 0,
   "F": 3,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": -1,
   "D": 0,
   "E": 1,
   "F": 2,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": -1,
   "D": 0,
   "E": 2,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": -1,
   "D": 1,
   "E": -1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": -1,
   "D": 1,
   "E": 0,
   "F": 2,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": -1,
   "D": 1,
   "E": 1,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": -3,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": -2,
   "E": -1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": -2,
   "E": 0,
   "F": 2,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": -2,
   "E": 1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": -1,
   "E": -1,
   "F": 2,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": -1,
   "E": 2,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": -3,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": -2,
   "F": 2,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": -1,
   "F": 3,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 2,
   "F": 2,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 3,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 1,
   "E": -2,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 1,
   "E": -1,
   "F": 2,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 1,
   "E": 0,
   "F": 3,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 1,
   "E": 1,
   "F": 2,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 1,
   "E": 2,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 2,
   "E": -1,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 2,
   "E": 0,
   "F": 2,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 3,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 1,
   "D": -2,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 1,
   "D": -1,
   "E": -1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 1,
   "D": 0,
   "E": -2,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 1,
   "D": 0,
   "E": -1,
   "F": 2,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 1,
   "D": 0,
   "E": 2,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 1,
   "D": 1,
   "E": -1,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 1,
   "D": 1,
   "E": 0,
   "F": 2,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 1,
   "D": 2,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 2,
   "D": 0,
   "E": -1,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 2,
   "D": 0,
   "E": 1,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 2,
   "D": 1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 3,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 1,
   "C": -2,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 1,
   "C": -1,
   "D": -1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 1,
   "C": -1,
   "D": 0,
   "E": -1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 1,
   "C": -1,
   "D": 0,
   "E": 0,
   "F": 2,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 1,
   "C": -1,
   "D": 0,
   "E": 1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 1,
   "C": -1,
   "D": 1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 1,
   "C": 0,
   "D": -2,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 1,
   "C": 0,
   "D": -1,
   "E": -1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 1,
   "C": 0,
   "D": -1,
   "E": 0,
   "F": 2,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 1,
   "C": 0,
   "D": -1,
   "E": 1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 1,
   "C": 0,
   "D": 0,
   "E": -2,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 1,
   "C": 0,
   "D": 0,
   "E": -1,
   "F": 2,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 1,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 3,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 1,
   "C": 0,
   "D": 0,
   "E": 1,
   "F": 2,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 1,
   "C": 0,
   "D": 0,
   "E": 2,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 1,
   "C": 0,
   "D": 1,
   "E": 0,
   "F": 2,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 1,
   "C": 0,
   "D": 1,
   "E": 1,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 1,
   "C": 0,
   "D": 2,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 1,
   "C": 1,
   "D": -1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 1,
   "C": 1,
   "D": 0,
   "E": -1,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 1,
   "C": 1,
   "D": 0,
   "E": 0,
   "F": 2,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 1,
   "C": 1,
   "D": 0,
   "E": 1,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 1,
   "C": 2,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 2,
   "C": -1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 2,
   "C": 0,
   "D": -1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 2,
   "C": 0,
   "D": 0,
   "E": -1,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 2,
   "C": 0,
   "D": 0,
   "E": 1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 2,
   "C": 0,
   "D": 1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 2,
   "C": 1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 3,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": -2,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": -1,
   "C": -1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": -1,
   "C": 0,
   "D": -1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": -1,
   "C": 0,
   "D": 0,
   "E": -1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": -1,
   "C": 0,
   "D": 0,
   "E": 1,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": -1,
   "C": 0,
   "D": 1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 0,
   "C": -2,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 0,
   "C": -1,
   "D": -1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 0,
   "C": -1,
   "D": 0,
   "E": -1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 0,
   "C": -1,
   "D": 0,
   "E": 0,
   "F": 2,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 0,
   "C": -1,
   "D": 0,
   "E": 1,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 0,
   "C": -1,
   "D": 1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 0,
   "C": 0,
   "D": -2,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 0,
   "C": 0,
   "D": -1,
   "E": -1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": -2,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": -1,
   "F": 2,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 2,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 0,
   "C": 0,
   "D": 1,
   "E": -1,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 0,
   "C": 0,
   "D": 1,
   "E": 0,
   "F": 2,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 0,
   "C": 0,
   "D": 1,
   "E": 1,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 0,
   "C": 0,
   "D": 2,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 0,
   "C": 1,
   "D": 0,
   "E": -1,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 0,
   "C": 1,
   "D": 1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 1,
   "C": 0,
   "D": -1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 1,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 2,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 1,
   "C": 0,
   "D": 0,
   "E": 1,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 1,
   "C": 0,
   "D": 1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 1,
   "C": 1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": 2,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 2,
   "B": -1,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 2,
   "B": 0,
   "C": -1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 2,
   "B": 0,
   "C": 0,
   "D": -1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 2,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": -1,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 2,
   "B": 0,
   "C": 0,
   "D": 1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 2,
   "B": 1,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 3,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": -2,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": -1,
   "B": -1,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": -1,
   "B": 0,
   "C": -1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": -1,
   "B": 0,
   "C": 0,
   "D": -1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": -1,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 2,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": -1,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": -1,
   "B": 0,
   "C": 0,
   "D": 1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": -1,
   "B": 0,
   "C": 1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": -1,
   "B": 1,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": -2,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": -1,
   "C": -1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": -1,
   "C": 0,
   "D": -1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": -1,
   "C": 0,
   "D": 0,
   "E": -1,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": -1,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 2,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": -1,
   "C": 0,
   "D": 0,
   "E": 1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": -1,
   "C": 0,
   "D": 1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": -1,
   "C": 1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": -2,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": -1,
   "D": 0,
   "E": -1,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": -1,
   "D": 0,
   "E": 0,
   "F": 2,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": -1,
   "D": 0,
   "E": 1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": -1,
   "D": 1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": -2,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": -1,
   "E": 0,
   "F": 2,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": -1,
   "E": 1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": -2,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": -1,
   "F": 2,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 3,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 1,
   "F": 2,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 2,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 1,
   "E": -1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 1,
   "E": 0,
   "F": 2,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 1,
   "E": 1,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 2,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": 1,
   "D": -1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": 1,
   "D": 0,
   "E": -1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": 1,
   "D": 0,
   "E": 0,
   "F": 2,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": 1,
   "D": 0,
   "E": 1,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": 1,
   "D": 1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": 2,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 1,
   "C": -1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 1,
   "C": 0,
   "D": -1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 1,
   "C": 0,
   "D": 0,
   "E": -1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 1,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 2,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 1,
   "C": 0,
   "D": 0,
   "E": 1,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 1,
   "C": 1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 2,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 1,
   "B": -1,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 1,
   "B": 0,
   "C": -1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 1,
   "B": 0,
   "C": 0,
   "D": -1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 1,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": -1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 1,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 2,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 1,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 1,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 1,
   "B": 0,
   "C": 0,
   "D": 1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 1,
   "B": 0,
   "C": 1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 2,
   "A": 2,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 3,
   "A": 0,
   "B": -1,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 3,
   "A": 0,
   "B": 0,
   "C": -1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 3,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": -1,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 3,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 2,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 3,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 3,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 3,
   "A": 0,
   "B": 0,
   "C": 1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 3,
   "A": 0,
   "B": 1,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 3,
   "A": 1,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 4,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 2,
   "b": 2,
   "A": -1,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 2,
   "b": 2,
   "A": 0,
   "B": -1,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 2,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": -1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 2,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": -1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 2,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": -1,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 2,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 2,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 2,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 1,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 2,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 1,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": -1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 2,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": 1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 0,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 2,
   "b": 2,
   "A": 1,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": -1,
    "dx": 1,
    "y": 0,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 2,
   "b": 3,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": {
    "x": 1,
    "dx": 1,
    "y": 1,
    "dy": 1,
    "H": 1
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": -1,
   "C": -1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": null
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -1,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 3,
   "solution": null
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": -1,
   "E": 1,
   "F": 2,
   "solution": null
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 4,
   "solution": null
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 1,
   "C": 0,
   "D": 1,
   "E": -1,
   "F": 1,
   "solution": null
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 2,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 2,
   "solution": null
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": -1,
   "C": 1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": null
  },
  {
   "a": 1,
   "b": 2,
   "A": -1,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": -1,
   "F": 1,
   "solution": null
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": -1,
   "D": -1,
   "E": 0,
   "F": 1,
   "solution": null
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": -1,
   "E": -1,
   "F": 1,
   "solution": null
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 1,
   "C": 0,
   "D": 1,
   "E": 0,
   "F": 1,
   "solution": null
  },
  {
   "a": 1,
   "b": 2,
   "A": 1,
   "B": 1,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": null
  },
  {
   "a": 1,
   "b": 3,
   "A": -1,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": null
  },
  {
   "a": 1,
   "b": 3,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": -1,
   "E": 0,
   "F": 1,
   "solution": null
  },
  {
   "a": 2,
   "b": 2,
   "A": 0,
   "B": 1,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": null
  }
 ],
 "equalHead": [
  {
   "a": 1,
   "b": 1,
   "A": -1,
   "B": -1,
   "C": -1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": null,
   "obs": [],
   "s": -3,
   "L": 0,
   "K": 27,
   "W": [
    9,
    -27,
    -243,
    1458,
    -19683
   ],
   "c4": "-16767",
   "c6": "3562623",
   "disc": "-10072932714",
   "min": {
    "N": 234,
    "label": "234e1",
    "A": [
     1,
     -1,
     1,
     4,
     -7
    ],
    "r": 0,
    "t": 1,
    "u": 3
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": -1,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 3,
   "solution": null,
   "obs": [],
   "s": -1,
   "L": 0,
   "K": 82,
   "W": [
    3,
    -9,
    -738,
    2214,
    -181548
   ],
   "c4": "-52407",
   "c6": "37082043",
   "disc": "-879058683864",
   "min": {
    "N": 246,
    "label": "246f2",
    "A": [
     1,
     0,
     1,
     13,
     -58
    ],
    "r": 0,
    "t": 1,
    "u": 3
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": -1,
   "E": 1,
   "F": 2,
   "solution": null,
   "obs": [],
   "s": 0,
   "L": 0,
   "K": 54,
   "W": [
    0,
    27,
    -486,
    0,
    -78732
   ],
   "c4": "11664",
   "c6": "15746400",
   "disc": "-142570739952",
   "min": {
    "N": 1656,
    "label": "1656b1",
    "A": [
     0,
     0,
     0,
     -3,
     -25
    ],
    "r": 0,
    "t": 1,
    "u": 3
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 4,
   "solution": null,
   "obs": [],
   "s": 0,
   "L": 0,
   "K": 108,
   "W": [
    0,
    0,
    -972,
    0,
    -314928
   ],
   "c4": "0",
   "c6": "68024448",
   "disc": "-2677850419968",
   "min": {
    "N": 108,
    "label": "108a2",
    "A": [
     0,
     0,
     0,
     0,
     -108
    ],
    "r": 0,
    "t": 1,
    "u": 3
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 1,
   "C": 0,
   "D": 1,
   "E": -1,
   "F": 1,
   "solution": null,
   "obs": [],
   "s": 1,
   "L": 0,
   "K": 17,
   "W": [
    -3,
    -36,
    -153,
    -459,
    -7803
   ],
   "c4": "29241",
   "c6": "6376563",
   "disc": "-9061600491",
   "min": {
    "N": 1003,
    "label": "1003b1",
    "A": [
     1,
     0,
     1,
     -8,
     -11
    ],
    "r": 0,
    "t": 1,
    "u": 3
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 0,
   "B": 2,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 2,
   "solution": null,
   "obs": [],
   "s": 2,
   "L": 0,
   "K": 46,
   "W": [
    -6,
    -36,
    -414,
    -2484,
    -57132
   ],
   "c4": "71280",
   "c6": "23258016",
   "disc": "-103456682352",
   "min": {
    "N": 92,
    "label": "92a2",
    "A": [
     0,
     1,
     0,
     -18,
     -43
    ],
    "r": 0,
    "t": 1,
    "u": 3
   }
  },
  {
   "a": 1,
   "b": 1,
   "A": 1,
   "B": -1,
   "C": 1,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": null,
   "obs": [],
   "s": 1,
   "L": 0,
   "K": 29,
   "W": [
    -3,
    9,
    -261,
    0,
    -22707
   ],
   "c4": "-16767",
   "c6": "6082047",
   "disc": "-24134861574",
   "min": {
    "N": 1566,
    "label": "1566r1",
    "A": [
     1,
     -1,
     1,
     4,
     -11
    ],
    "r": 0,
    "t": 1,
    "u": 3
   }
  },
  {
   "a": 2,
   "b": 2,
   "A": 0,
   "B": 1,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": null,
   "obs": [],
   "s": 1,
   "L": 0,
   "K": 107,
   "W": [
    -6,
    -36,
    -7704,
    -46224,
    -19783872
   ],
   "c4": "1121040",
   "c6": "4454294976",
   "disc": "-10666607852961792",
   "min": {
    "N": 214,
    "label": "214d2",
    "A": [
     1,
     0,
     0,
     -18,
     -112
    ],
    "r": 0,
    "t": 1,
    "u": 6
   }
  }
 ],
 "rankCertificates": [
  {
   "label": "234e1",
   "N": 234,
   "A": [
    1,
    -1,
    1,
    4,
    -7
   ],
   "midLowerMilli": "1652",
   "LhalfLowerMilli": "1004",
   "torGCD": 3,
   "q": [
    0.6631562317215036,
    0.6631562317215036
   ]
  },
  {
   "label": "246f2",
   "N": 246,
   "A": [
    1,
    0,
    1,
    13,
    -58
   ],
   "midLowerMilli": "1028",
   "LhalfLowerMilli": "665",
   "torGCD": 3,
   "q": [
    0.6699171281524768,
    0.6699171281524768
   ]
  },
  {
   "label": "1656b1",
   "N": 1656,
   "A": [
    0,
    0,
    0,
    -3,
    -25
   ],
   "midLowerMilli": "4054",
   "LhalfLowerMilli": "1369",
   "torGCD": 1,
   "q": [
    0.8569284477338744,
    0.8569284477338744
   ]
  },
  {
   "label": "108a2",
   "N": 108,
   "A": [
    0,
    0,
    0,
    0,
    -108
   ],
   "midLowerMilli": "616",
   "LhalfLowerMilli": "556",
   "torGCD": 3,
   "q": [
    0.5462930158736014,
    0.5462930158736014
   ]
  },
  {
   "label": "1003b1",
   "N": 1003,
   "A": [
    1,
    0,
    1,
    -8,
    -11
   ],
   "midLowerMilli": "2951",
   "LhalfLowerMilli": "1415",
   "torGCD": 1,
   "q": [
    0.8200463658682695,
    0.8200463658682695
   ]
  },
  {
   "label": "92a2",
   "N": 92,
   "A": [
    0,
    1,
    0,
    -18,
    -43
   ],
   "midLowerMilli": "674",
   "LhalfLowerMilli": "568",
   "torGCD": 3,
   "q": [
    0.5194070786309899,
    0.5194070786309899
   ]
  },
  {
   "label": "1566r1",
   "N": 1566,
   "A": [
    1,
    -1,
    1,
    4,
    -11
   ],
   "midLowerMilli": "5364",
   "LhalfLowerMilli": "1806",
   "torGCD": 1,
   "q": [
    0.8531877220492329,
    0.8531877220492329
   ]
  },
  {
   "label": "214d2",
   "N": 214,
   "A": [
    1,
    0,
    0,
    -18,
    -112
   ],
   "midLowerMilli": "1677",
   "LhalfLowerMilli": "1023",
   "torGCD": 3,
   "q": [
    0.6508281140931853,
    0.6508281140931853
   ]
  }
 ],
 "torsion": [
  {
   "label": "234e1",
   "A": "5589",
   "B": "-263898",
   "E": "2578670774784",
   "fac": [
    [
     "2",
     9
    ],
    [
     "3",
     18
    ],
    [
     "13",
     1
    ]
   ],
   "ys": 51,
   "candidates": []
  },
  {
   "label": "246f2",
   "A": "17469",
   "B": "-2746818",
   "E": "225039023069184",
   "fac": [
    [
     "2",
     11
    ],
    [
     "3",
     13
    ],
    [
     "41",
     3
    ]
   ],
   "ys": 85,
   "candidates": []
  },
  {
   "label": "108a2",
   "A": "0",
   "B": "-5038848",
   "E": "685529707511808",
   "fac": [
    [
     "2",
     16
    ],
    [
     "3",
     21
    ]
   ],
   "ys": 100,
   "candidates": []
  },
  {
   "label": "92a2",
   "A": "-23760",
   "B": "-1722816",
   "E": "26484910682112",
   "fac": [
    [
     "2",
     12
    ],
    [
     "3",
     12
    ],
    [
     "23",
     3
    ]
   ],
   "ys": 99,
   "candidates": []
  },
  {
   "label": "214d2",
   "A": "-23355",
   "B": "-5155434",
   "E": "666662990810112",
   "fac": [
    [
     "2",
     10
    ],
    [
     "3",
     12
    ],
    [
     "107",
     3
    ]
   ],
   "ys": 85,
   "candidates": []
  }
 ],
 "localBadPrimes": [
  {
   "a": 1,
   "b": 2,
   "A": -1,
   "B": 0,
   "C": 0,
   "D": 0,
   "E": -1,
   "F": 1,
   "solution": null,
   "obs": [],
   "exception": [],
   "first": [
    0,
    1,
    6,
    "-43822944"
   ],
   "minorGCD": "7303824",
   "nonzero": 90,
   "fac": [
    [
     "2",
     4
    ],
    [
     "3",
     3
    ],
    [
     "11",
     1
    ],
    [
     "29",
     1
    ],
    [
     "53",
     1
    ]
   ]
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 0,
   "C": -1,
   "D": -1,
   "E": 0,
   "F": 1,
   "solution": null,
   "obs": [],
   "exception": [],
   "first": [
    0,
    1,
    6,
    "-101585664"
   ],
   "minorGCD": "5643648",
   "nonzero": 90,
   "fac": [
    [
     "2",
     7
    ],
    [
     "3",
     3
    ],
    [
     "23",
     1
    ],
    [
     "71",
     1
    ]
   ]
  },
  {
   "a": 1,
   "b": 2,
   "A": 0,
   "B": 1,
   "C": 0,
   "D": 1,
   "E": 0,
   "F": 1,
   "solution": null,
   "obs": [],
   "exception": [],
   "first": [
    0,
    2,
    6,
    "586544652"
   ],
   "minorGCD": "10861938",
   "nonzero": 139,
   "fac": [
    [
     "2",
     1
    ],
    [
     "3",
     4
    ],
    [
     "67049",
     1
    ]
   ]
  },
  {
   "a": 1,
   "b": 2,
   "A": 1,
   "B": 1,
   "C": 0,
   "D": 0,
   "E": 0,
   "F": 1,
   "solution": null,
   "obs": [],
   "exception": [],
   "first": [
    0,
    2,
    6,
    "586544652"
   ],
   "minorGCD": "10861938",
   "nonzero": 139,
   "fac": [
    [
     "2",
     1
    ],
    [
     "3",
     4
    ],
    [
     "67049",
     1
    ]
   ]
  }
 ],
 "localWitnesses": [
  {
   "o": [
    1,
    2,
    -1,
    0,
    0,
    0,
    -1,
    1
   ],
   "g": "7303824",
   "checks": [
    {
     "p": 2,
     "pt": {
      "x": 0,
      "y": 1,
      "z": 1,
      "grad": [
       0,
       1,
       1
      ]
     }
    },
    {
     "p": 3,
     "pt": null
    },
    {
     "p": 11,
     "pt": {
      "x": 3,
      "y": 10,
      "z": 1,
      "grad": [
       10,
       4,
       7
      ]
     }
    },
    {
     "p": 29,
     "pt": {
      "x": 0,
      "y": 26,
      "z": 1,
      "grad": [
       0,
       3,
       9
      ]
     }
    },
    {
     "p": 53,
     "pt": {
      "x": 2,
      "y": 25,
      "z": 1,
      "grad": [
       8,
       12,
       2
      ]
     }
    }
   ]
  },
  {
   "o": [
    1,
    2,
    0,
    0,
    -1,
    -1,
    0,
    1
   ],
   "g": "5643648",
   "checks": [
    {
     "p": 2,
     "pt": {
      "x": 0,
      "y": 1,
      "z": 1,
      "grad": [
       1,
       0,
       0
      ]
     }
    },
    {
     "p": 3,
     "pt": null
    },
    {
     "p": 23,
     "pt": {
      "x": 0,
      "y": 20,
      "z": 1,
      "grad": [
       22,
       21,
       17
      ]
     }
    },
    {
     "p": 71,
     "pt": {
      "x": 2,
      "y": 56,
      "z": 1,
      "grad": [
       11,
       29,
       58
      ]
     }
    }
   ]
  },
  {
   "o": [
    1,
    2,
    0,
    1,
    0,
    1,
    0,
    1
   ],
   "g": "10861938",
   "checks": [
    {
     "p": 2,
     "pt": {
      "x": 1,
      "y": 1,
      "z": 1,
      "grad": [
       1,
       1,
       0
      ]
     }
    },
    {
     "p": 3,
     "pt": {
      "x": 1,
      "y": 0,
      "z": 1,
      "grad": [
       1,
       1,
       2
      ]
     }
    },
    {
     "p": 67049,
     "pt": {
      "x": 0,
      "y": 17484,
      "z": 1,
      "grad": [
       17485,
       50908,
       3
      ]
     }
    }
   ]
  },
  {
   "o": [
    1,
    2,
    1,
    1,
    0,
    0,
    0,
    1
   ],
   "g": "10861938",
   "checks": [
    {
     "p": 2,
     "pt": {
      "x": 1,
      "y": 1,
      "z": 1,
      "grad": [
       0,
       1,
       1
      ]
     }
    },
    {
     "p": 3,
     "pt": {
      "x": 0,
      "y": 2,
      "z": 1,
      "grad": [
       2,
       0,
       0
      ]
     }
    },
    {
     "p": 67049,
     "pt": {
      "x": 0,
      "y": 17484,
      "z": 1,
      "grad": [
       17484,
       50908,
       3
      ]
     }
    }
   ]
  }
 ]
}
```
