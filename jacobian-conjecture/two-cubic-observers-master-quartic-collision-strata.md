# Two cubic fiber observers, exact collision curves, and the exceptional prime three

Transfer 550, source [Klein S324 master-quartic script and reflection](https://github.com/eliottcassidy2000/math/commit/fcd56cc7b096e3741ac38a350b1906ca36e14d9d), [session close](https://github.com/eliottcassidy2000/math/commit/24d8faf1fd20494b0f9497026b0b4017c636d807). The master W polynomial was correct but its double-root sign, unconditional three-point trace, and conjectured surjectivity need correction. The base classification in [transfer 515](https://github.com/eliottcassidy2000/each-problem/commit/82b60acaf5866b9531cafd8b3cbbc9250f5438e6) had already found the missing curve; here we solve the additional W/X observer strata, exact finite-field counts and nonproper/cusp geometry. The [skew-field closure](https://github.com/eliottcassidy2000/each-problem/commit/bb18e108738e90519878b494d02cfe994e622758) is separate. No general conjecture on all cubic Keller maps is asserted.

## 1. Two trace-zero cubics, with correct signs

Use the same Alpöge–Fable map F=(a,b,c), W=1+xy. In the x≠0 chart T=y+1/x,
```
 P(T)=cT³-2T²+bT-2a,    x=2/P'(T),    W=2T/P'(T).
 D=27a²c²-18abc+16a+b³c-b².
 S=54a²c-18ab+b³,       U=8-9bc+27ac².
```
P has discriminant -4D. In odd characteristic, only simple roots give chart preimages; at c=0 include x=0 with (y,z)=(b,a-4b²). In the generic separable cubic, for its three T roots T_i, partial fraction interpolation gives sum 1/P'(T_i)=sum T_i/P'(T_i)=0. Also prod P'(T_i)=4D/c and prod T_i=2a/c. Thus the x and W root sums vanish, their products are respectively 2c/D and 4a/D. The reciprocal sums of x_i and W_i are respectively (4-3bc)/(2c) and (b²-12a)/(4a), by Viète in T. Hence both characteristic polynomials are explicit:
```
   D X³ + (4-3bc) X - 2c = 0,        disc_X = -4D U²;
   D W³ + (b²-12a) W - 4a = 0,       disc_W = -4D S².
```
The discriminant identities follow by squaring U and S:
U²=(4-3bc)³+27c²D, S²=(b²-12a)³+108a²D.
The polynomial identities are generic and hence hold for every actual source point by polynomial continuation. At c=0,D≠0 the extra point supplies X=0,W=1, and the same monic characteristic polys follow either by continuity of the three inverse branches or direct quadratic formulas. Over an algebraic closure in odd characteristic, for D≠0 the three actual points have these root multisets, including repeated observer values. At D=0 there are at most one actual point, so the sum-over-three trace is NOT an unconditional full-fiber trace.

The corrected repeated observer value W=r on S=0,D≠0 satisfies r³=-2a/D, not +2a/D. For the source collision (-1/4,0,0), r=-1/2 and the simple W is 1; indeed T3(W)-1=(W-1)(2W+1)². Likewise r_X³=-c/D for X. These signs follow directly from the constant term of D(W-r)^2(W+2r) or D(X-r)^2(X+2r); they are not sign conventions.

## 2. Resolve the missing locus and nonproper surface

At c≠0 the polynomial P is a cubic. If D=0 with one double root and one simple root, precisely the simple root yields an actual point. A triple root occurs exactly at
```
 c≠0, b=4/(3c), a=4/(27c²)
```
when characteristic is not 2 or3, and yields NO source point. At c=0 there is always the x=0 point and the quadratic chart gives either two or zero additional points. Thus the characteristic-zero map is NOT surjective; the missing locus is exactly that triple-root curve. The characteristic-three base map is, in contrast, surjective over the algebraic closure (the T² coefficient prevents a triple root, and the x=0 branch handles c=0). Finite-field misses are distinct from algebraic-closure misses.

Over C, the nonproper locus is exactly D=0. On D≠0 every point has exactly three preimages, and the invertible Jacobian gives disjoint local analytic inverse neighborhoods at them. Shrink the target neighborhood to their common image: the fiber-size theorem excludes any additional points, so this is a genuine three-sheet covering there, locally proper. Conversely every D=0 point has strictly fewer than three preimages; in any neighborhood generic nearby fibers have three, and the invertible Jacobian forbids two of their preimages from merging into an existing point. Therefore some preimages escape every compact set along a sequence converging to that target. This proves nonproperness there. The affine Galois monodromy calculation remains valid on the degree-three chart.

The discriminant surface itself has singular set exactly the missing triple-root curve. Indeed at a singular point D=S=0 implies b²=12a by the squared identity. If a=0 then b=0 and D_a=16, impossible for singularity. Else solving S=0 gives c=b/(9a), equivalently the triple-root parameterization above. Direct differentiation verifies the other two partials vanish there. Locally at c≠0, depress the T cubic by translation by 2/(3c); its two independent coefficients (along with c) give invertible coordinates. The discriminant equation is then the ordinary cusp 4p³+27q²=0 times the smooth c-coordinate, up to a unit factor. Thus the actual missing curve is its cusp edge, whereas the entire nonproper hypersurface is larger. In characteristic three D=a+b³c-b² has D_a=1 and is smooth; the missing curve disappears. This is a precise local geometric distinction, not an exotic-sphere assertion.

At a=b=0 the W master polynomial vanishes identically for every c. The actual fiber nevertheless consists of (x,y,z)=(c/2,0,0), W=1 (including c=0). Another exceptional observer: W=0 occurs at exactly a=0,b≠0 with x=2/b,y=-b/2,z=(5x-c)/x³. This gives q(q-1) actual W-zero points over every odd finite field of size q.

## 3. W and X collisions: exactly different pairs on a common curve

Assume characteristic not 2 or3 and D≠0. On S=0 one has a≠0 and b²≠12a. Solving gives
c=b(18a-b²)/(54a²), D=(12a-b²)³/(108a²), r_W=6a/(b²-12a), W simple = -2r_W.
Thus there is exactly one repeated W value and one distinct value, not a lost point. The simple W value is rational over the base field, and corresponds to a unique geometric point, so that point is rational over every perfect field. The other two points split iff -D is square. More explicitly for b≠0,c≠0, T0=6a/b is the simple-W branch, and the other T roots solve
```
       c T² - (b²/(9a)) T + b/3 = 0
```
whose discriminant is b²(b²-12a)/(27a²). At b=0,c=0 the x=0 branch has simple W=1 and the remaining roots satisfy T²=-a; at c=0,b≠0 the same discriminant criterion still follows from the split quadratic base chart. Thus W double-stratum splitting is the quadratic character of 3(b²-12a).

Over Q in particular every fully rational three-point fiber on this S=0,D≠0 surface is parameterized by b,t∈Q with t≠0, a=(b²-3t²)/12 nonzero, and c=b(18a-b²)/(54a²). Indeed the splitting condition is b²-12a=3t². The x coordinates of its three points are
```
   -2b/(3t²),   (b-3t)/(3t²),   (b+3t)/(3t²)
```
with the first carrying W=-4a/t² and the last two W=2a/t². Derive this by T0=6a/b and T±=6a/(b∓3t), then x=W/T; any zero denominator case is exactly the x=0 branch with y=b and z=a-4b² and can be checked directly. This gives an entire rational two-parameter surface of fully rational three-point fibers, not merely the familiar collision at a=-1/4,b=c=0.

The X collision surface U=0,D≠0 is analogous: c≠0, a=(9bc-8)/(27c²) and
D=-(4-3bc)³/(27c²). Its double X value is 3c/(4-3bc), the simple X is minus twice it; splitting is determined by the character of 3(4-3bc). The two observer collision surfaces have a common curve. On S=0 put v=b²/a; substituting gives U=(v-12)²(v+6)/108, with v≠12. Thus both S=U=0 and D≠0 precisely when
```
 b≠0, a=-b²/6, c=-8/(3b).
 (X,W) = (-2/(3b),2/3), (-2/(3b),-1/3), (4/(3b),-1/3).
```
Every geometric root on this intersection is rational over the target field. The X collision is on the FIRST TWO points, the W collision on the LAST TWO: the two marginal multiplicity patterns 2+1 coincide but their actual pairings do not. Joint (X,W) always separates every fiber, because nonzero x with W determines y=(W-1)/x then z from c, and the possible x=0 point is itself uniquely determined by the target.

Over algebraically closed characteristic zero NO fixed single nonzero linear combination of X and W separates every fiber. The pure X and pure W reads fail on their collision surfaces. For a mixed linear read choose two points on the common curve whose x and W both differ, then exploit the exact scaling x->lambda x,y->lambda^(-1)y,z->lambda^(-2)z; F scales as (lambda^(-2)a,lambda^(-1)b,lambda c), W fixed. Choosing nonzero lambda matches the desired linear combination. Hence two joint coordinate reads are necessary and sufficient within this linear projection class. No assertion about arbitrary nonlinear observers is made.

## 4. Exact counts over every odd finite field

Let q be a prime-power cardinality, with characteristic p≠2,3, and write chi for its quadratic character. There are q² discriminant-zero targets: for c≠0, choose the repeated root r and set the other root to 2/c-2r (q choices for each c), and at c=0 the quadratic discriminant-zero condition gives q choices. Exactly q-1 of these targets are the missing triple-curve; the remaining q²-q+1 have one point.

On W collision S=0,D≠0 there are (q-1)² targets. For each b, the variable u=b²-12a runs over nonzero residues omitting b² if b≠0, and the split test is chi(3u)=1. Therefore
```
 S0 targets with 3 preimages = (q-1)(q-2·1[chi(3)=1])/2,
 S0 targets with 1 preimage  = (q-1)² - previous.
```
No empty targets here. On X collision U=0,D≠0 there are exactly (q-1)² targets and half have three, half one, since for each c≠0 the nonzero variable 4-3bc is free. The common curve has exactly q-1 targets, all three-point split with the different-pair collision structure above.

In p=3, S=b³ and U=2 constant. Thus the X observer never collides on the generic three-point fiber, while S=0,D≠0 means b=0,a≠0 and all geometric W=1. Here the base equations simplify to y=0,z=a,a x³+x+c=0. The linearized additive polynomial has three-element kernel iff -1/a is a nonzero square, and then image size q/3; otherwise it is a permutation. Therefore on this W triple-collision surface,
```
 count_3=q(q-1)/6, count_1=q(q-1)/2, count_0=q(q-1)/3.
```
All q² discriminant-zero targets are singleton; no missing triple-curve and no X/W common collision. The switch at the prime three is literal algebra, not merely a numerical resemblance to the 3-cycle.

## 5. Exact independent finite-prime replay

Enumerated every source triple and every target triple for p=3,5,7,11,13,17,19,23,29,31,37,41: **201,716 input and 201,716 target triples** in each of two independent observer sweeps. The first records actual W values and counts at D=0 and S=0, tests sign and master-polynomial identities, checks the exact missing curve, all W=0 points and the identically zero master line. The second keeps ordered (X,W) values, checks the X polynomial at every preimage, X trace/collision, joint separation and common repeated-pair curve. All exact results agree with all formulas above. Illustrative rows (D0 bin 0/1/2/3; S0 means S=0,D≠0; U0 similarly):

|p| D0 bins | S0 bins | U0 bins | common split targets |
|---:|---|---|---|---:|
|3|0,9,0,0|2,3,0,1|0,0,0,0|0|
|5|4,21,0,0|0,6,0,10|0,8,0,8|4|
|7|6,43,0,0|0,15,0,21|0,18,0,18|6|
|11|10,111,0,0|0,55,0,45|0,50,0,50|10|
|13|12,157,0,0|0,78,0,66|0,72,0,72|12|
|17|16,273,0,0|0,120,0,136|0,128,0,128|16|
|19|18,343,0,0|0,153,0,171|0,162,0,162|18|
|23|22,507,0,0|0,253,0,231|0,242,0,242|22|
|29|28,813,0,0|0,378,0,406|0,392,0,392|28|
|31|30,931,0,0|0,435,0,465|0,450,0,450|30|
|37|36,1333,0,0|0,666,0,630|0,648,0,648|36|
|41|40,1641,0,0|0,780,0,820|0,800,0,800|40|

Reproduce the finite test directly: initialize a list at every target (a,b,c)∈F_p³; for each (x,y,z) compute F in integers mod p and add the pair (x,1+xy) to the corresponding list. At each target compute D,S,U in integers mod p and tally its list length, distinct first values, distinct second values and distinct ordered pairs. On D≠0, test the master polys at their actual values and require three-point fibers to have zero sums of each coordinate; compare the number of distinct X values to 2 if U=0 else3, and W values to 1 at p3,S=0, 2 at p≠3,S=0, else3. Count the D=0 missing curve by the displayed equations and check actual W-zero targets separately. This uses no solving or resultant package, just the direct map and modular arithmetic. For all field-extension cardinalities the formulas follow from the field arguments, not extrapolation from primes.

## Numerical interpretation

The familiar -1/4 collision is genuinely Chebyshev (3 roots, two equal W=-1/2 and one W=1), but not a missing fiber. The common curve has W values 2/3 and -1/3, x values scaled 4 and -2, and actual pairings differ. At b=1, the three named pairs are (-2/3,2/3),(-2/3,-1/3),(4/3,-1/3); collapsing either coordinate loses exactly one distinct point, while the other read restores it. The shared 2/3 and 1/3 ratios have a literal source here. The prime three shifts the double collision to a triple observer degeneracy; 3-dimensional polynomial map and S3 closure from preceding transfer remain separate. The user's tournament/Boolean XOR and named-pair themes are useful analogies for complementary collision pairs, but a two-coordinate algebraic observer is not by itself a tournament construction or global proof of another problem.
