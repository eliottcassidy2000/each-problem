# S255: the resonant beta branch itself needs a different optimum

Rotation 105/5047, index 3669. [Opus S255](https://github.com/eliottcassidy2000/math/commit/f79283d3d558bb4cb23c2aad29ef6652db8dbd93) corrected S254's unconditional large-s inequality, but proposed its restricted beta=0 form and a scalar nonzero-beta balance. We exhibit an infinite primitive divisor-complete counterfamily to the restricted inequality *at the archive's own selected optimal denominator*, and replace the local balance with an exact asymmetric interval certificate. This is not a counterexample to the target bound.

## 1. A genuine q=7, beta=0 counterfamily of primitive cores

Fix w=182, rho=14/183. Let g be any positive multiple of 660 not divisible by 7. Define
```
C_g = {g,2g,...,6g} union {g+j: 1<=j<=7, 7 does not divide g+j}.
V_g = C_g union {182}.
```
There are 12 distinct core speeds and 13 distinct full speeds. The second set contains a consecutive pair (only one of seven positions removed), so the core is primitive. Divisibility completeness holds: the multiples of g supply all divisors 2,...,12 (g is divisible by 3,4,5,11; 8 divides 2g, 9 divides 3g); the tail supplies 13 and 14. At t0=1/7 all core residues are nonzero; the scaled AP6 subcore has maximum exactly 1/7 by the elementary interval/Farey argument. Thus M(C_g)=1/7. The minimum reduced denominator of any such optimizer is 7 because its attained value is 1/7; t0 is the first primitive numerator there. This is precisely the optimum selection in S255's code (increasing pair-denominator, then numerator).

Beta=||182/7||=0. Both signed binding slopes at this optimum are at least g; even their minimum s>=g>=660. Therefore M(C_g)=1/7 < (182+s)/2379. In contrast to S255's own beta-nonzero counterexample, here we refute the purported RESTRICTED beta=0 rigidity at an actual global optimizer, even with a primitive core and DC full input.

At rho the connected core-safe interval containing t0 is unable to rescue the killer: on both sides it ends within (1/7-rho)/g of t0. The killer cannot reach rho over it because 182*(1/7-rho)/g<rho for g>=660. Thus no correct small displacement inside this component can solve the problem.

## 2. Exact global rescue on a different named lift

Take a=3+7*round((7g/(2w)-3)/7), so t=a/(7g) satisfies |t-1/(2w)|<=1/(2g), and gt=3/7 modulo 1. Hence the AP6 subcore is exactly at its maximum 1/7. Every other core coordinate (g+j)t equals 3/7+j*t modulo 1, lying in [1/7,6/7] because 0<t<=1/364+1/1320 and j<=7. The killer is at distance at least 1/2-182/(2g)>1/7. Consequently
```
M(V_g)=M(C_g)=1/7
```
for the entire infinite family. The issue is not an inadequate slope constant; it is selecting the wrong connected component from the core's actual optimizer deck. Exactly 1200 literal rational replays (g=660k, 1<=k<1400, 7 not dividing k) passed.

More generally the same sampling argument works whenever a dilated full core admits a named maximizing residue a0 mod m and the extra speeds have form bg+j with bounded offsets: sample t=(a0+mz)/(mg) nearest an anchor t*, within 1/(2g); their phases differ from b*a0/m+j*t* by at most |j|/(2g), while any fixed tail w differs by at most w/(2g). A strict margin of these explicit sizes certifies the lift. This version retains the actual common phase, not independent choices for individual runners.

## 3. Replace the scalar beta balance with the exact local two-sided criterion
Fix any core-safe time t0 at threshold 0<rho<1/2, and let p_v={v t0} in [rho,1-rho] for every core speed. Define the distances to the two ends of its connected safe component:
```
L=min_v (p_v-rho)/v
R=min_v (1-rho-p_v)/v.
```
These are exact, because until the first boundary each phase stays in its same unwrapped safe interval. Beyond a boundary an actual forbidden open interval is entered. If the extra tail is already safe, nothing is needed. Otherwise write delta=w*t0-nearest_integer(w*t0), with -rho<delta<rho. The two nearest safe tail sites in the respective directions are separated by (rho+delta)/w to the left and (rho-delta)/w to the right. Precisely,
```
one common safe time in this connected component
  iff L >= (rho+delta)/w OR R >= (rho-delta)/w.
```
This is necessary and sufficient, including all nonactive barriers that can become active before the crossing. It retains the pairing of the favorable beta direction with the corresponding slope. The source's scalar inequality uses the smaller initial active slope and |delta| independently; these may belong to opposite directions.

A literal local counterexample to that inference (not a claim about the global core maximum): t0=102/265, C={1006,1114,235,77,295,518,264,412,651,1,1318,812}, w=182. The core has local peak M0=57/265, smaller signed initial slope s=1006, delta=14/265. The scalar test w*M0+|delta|*s >= (w+s)*rho passes. But the actual component and required distances are
```
L=6721/48785970     required left=448/630435
R=6721/54023430     required right=82/630435
```
and both fail. All values exact. In a seeded sampling of 957 nonzero-beta local charts (seed255, q uniform15..349, primitive numerator, choose M0=k/q>=rho with k<q/2; choose one owner in each signed binding residue from q-lifts1..4 then fill ten distinct allowed core speeds below5q), 96 scalar-positive charts failed the component test. The actual component rule agreed with literal direct rational evaluation of the two nearest tail-safe endpoints in all 957. The sampling only diagnoses a local witness inference; it is not a global LRC census.

For arbitrary cores, one can decide the fixed threshold exactly by intersecting the finite union of intervals [ (j+rho)/v,(j+1-rho)/v ] across core owners and testing each component against the tail. A global proof must bound this component deck (or exhibit an appropriate physical lift). It cannot demand the S255 balance at a single arbitrarily chosen maximizing point.

## Fresh archive dictionary
* [Common physical words near individual guard capacity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/phase-window-common-physical-witness.md): equal-slot intersection of actual masks, not separately optimized guards. The two distances above are a literal interval version.
* [Residual section to valuation tree](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s168-residual-section-to-valuation-tree.md): retain named child lifts instead of independent packet feasibility. Our q=7 parent is resonant but a different named child is safe.
* [Rooted winding sharp grid at 14](https://github.com/eliottcassidy2000/numerology/blob/main/14/erdos-s168b-rooted-winding-sharp-grid.md): the joint orientation register remembers left and right; the scalar smaller-slope observer forgets which side receives the tail's head start.
* Peer [S30 common-shift fragmentation distribution](https://github.com/eliottcassidy2000/each-problem/commit/9b2ec59d4251ceea2569d8588cd2605dfd19f194): its simultaneous extrema use shared breakpoints. Our exact component certificate similarly never adds separate favorable observations.

The beta=0 restricted arithmetic rigidity is disproved as stated; the infinite counterfamily is rigorously safe. Deep-well uniqueness among unrestricted cores and the global 14/183 bound are not established by these local arguments.
