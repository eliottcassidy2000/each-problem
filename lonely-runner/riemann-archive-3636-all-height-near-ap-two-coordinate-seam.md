# Archive 3636 — ALL-height near-progression extremality, two-coordinate marked seam

**Source:** [Opus S222](https://github.com/eliottcassidy2000/math/commit/4942d763aae28e4cb29315a8ee39d5650fe8a8cb). It retargets to Phi=p0+p1/3, with six possibly missing sectors and a stationary zero. It claims an AP of length k-1 plus one point has finitely many shapes up to dilation, which is false (e.g. {0,...,k-2,w} for all w>k-2); also the archived script aborts on k10 because cap11 is absent from its table. We close the actual infinite near-AP branch for Phi, not the unproved inverse-Freiman claim on arbitrary short progressions.

**Theorem (proved with exact finite certificate):** For k=8,9,10,11, every nonnegative k-element set containing 0 and containing a (k-1)-term AP satisfies Phi(E)<=Phi({0,...,k-1}), with equality precisely positive dilations of the consecutive set. This includes genuinely translated APs not containing 0, arbitrary steps and arbitrary positive displaced singleton. For k11 this is a *near-AP* theorem only: exact direct sweep verifies the source's perforated E=(0,2,3,4,5,6,7,8,10,12,14) has Phi=11159/17640, exceeding consecutive by 1/378. Its longest AP is shorter than 10. Thus global AP extremality is not inferred.

## Two physical cases and a finite, provably exhaustive reduction

Put l=k-1. After dividing by gcd, either
A: E={0,d,...,(l-1)d,a} (anchor in AP, a outside that AP),
or T: E={0,a,a+d,...,a+(l-1)d} (translated AP, a>0).
Here a,d>0, gcd(a,d)=1. Use x={dt}, y={at}. Let F(x,y)=g(N(x,y)), g(0)=1,g(1)=1/3,g(n>=2)=0. In case A use sector labels of jx and y; in T use labels of y+jx and 0. In both cases P=double integral F dxdy is a rational plateau independent of a,d.

Partition the x-circle at all j/(7e), 1<=e<=l-1, 0<=j<=7e. Inside each open cell the circular order of the y-boundaries is constant. In A these boundaries are s/7 (s=0..6); T has s/7-i x (0<=i<l). Write U_(i,s)(x) for the jump of F as y increases across that boundary; in A use i=0 irrespective of label. It is constant in each x-cell. Use the actual wraparound jump from the last y-interval to the first, not an artificial edge. The average in y on each x-cell is affine, hence its integral exactly equals its value at the x-midpoint times the cell length.

Let B1(z)={z}-1/2, H(z)=({z}^2-{z}+1/6)/2. The jump formula is F(x,y)-mean_y F=-sum U_(i,s)(x) B1(y+i x-s/7). Conditional on x, y runs through the translated d-grid (a x/d)+r/d, r=0..d-1 because gcd=1. The centered B1 grid average is B1(d z)/d. Therefore, with V=integral sum |U| dx,
|Phi(E)-P|<=V/(2d).
This already eliminates all sufficiently large steps at a fixed target T>P.

Integrating the averaged B1 in x and joining neighboring cells gives the **exact seam**:
Phi(E)-P = (1/d) sum_(x0,i,s) [U_after-U_before] H((a+i d)x0-d s/7)/(a+i d).
The sum includes the circular x=0 seam, since a+i d is integral. This is valid for both cases, all a,d, no mixing hypothesis. For each (i,s) the signed jump changes sum to zero. H has oscillation 1/8, so define
C_i=(1/2)sum_(x0,s)|U_after-U_before|.
Then the second bound is |Phi-P|<=sum_i C_i/[8d(a+i d)].
This prices the signed *change* of the jump, rather than charging every cell separately (the unmerged tariff would be much larger). It is strictly decreasing in a whenever any C_i>0.

Thus for target T>P, only gcd(a,d)=1 among
1<=d<=floor(V/[2(T-P)]),
sum_i C_i/[8d(a+i d)] >= T-P
need exact evaluation. All excluded parameters have STRICT Phi<T. Notice that both the origin-anchored and displaced AP cases are required. A mere largest-offset bound does not justify this reduction.

## Exact finite proof ledger

Target T is the exact consecutive Phi at the relevant k. All entries below are rational; candidates enumerate positive coprime a,d, rejecting duplicates/incorrect cardinality.

|k|case|P|V|d max|candidate count|max Phi|normalized maximizing (a,d)|
|---|---|---|---|---:|---:|---|---|
|8|A|46/147|43/63|3|72|901/2205|(7,1)|
|8|T|253/882|112/15|30|666|901/2205|(1,1)|
|9|A|988/2205|386/735|6|248|8647/17640|(8,1)|
|9|T|271/686|18856/2205|44|1400|8647/17640|(1,1)|
|10|A|21587/41160|2011/4410|5|241|10001/17640|(9,1)|
|10|T|12095/24696|37439/4410|54|2179|10001/17640|(1,1)|
|11|A|73481/123480|4931/13230|5|285|33337/52920|(10,1)|
|11|T|11563/20580|53953/6615|59|2889|33337/52920|(1,1)|

Total 7,980 exact seam panels, independently checked against 6,054 direct full speed-boundary sweeps, zero discrepancies. For reproducibility, the C_i vectors in A are (124/3),(142/3),48,(140/3) respectively, with all remaining entries zero. In T they are:
k8: (80,152/3,56/3,16/3,56/3,152/3,80)
k9: (274/3,244/3,146/3,14,14,146/3,244/3,274/3)
k10: (90,254/3,220/3,118/3,16/3,118/3,220/3,254/3,90)
k11: (278/3,244/3,230/3,172/3,80/3,80/3,172/3,230/3,244/3,278/3).
All reconstructed from named y jumps, before taking absolute values.

Exact replay pseudocode:
1. Iterate sorted rational x breakpoints including 0,1. On each midpoint x, make map y_boundary mod1 -> (i,s). Sort the boundaries and add 1. Evaluate each open y-cell at its midpoint using sector floors. Store values as integer 3,1,0 (three times F). Difference cyclic neighboring values to store all nonzero named jumps in integer thirds.
2. P += x_cell_width * sum_y width * (value/3); V += x_cell_width * sum_y abs(jump)/3. At every x breakpoint take the next jump map minus previous, using circular indexing; zeros omitted. C_i=sum abs integer differences /6.
3. Iterate d through bound, then a from1 while second bound >= target-P; gcd and cardinality filter. To evaluate exact seam, use D=lcm(7, denominators of the x endpoint coordinates). For every jump difference j in integer thirds let z=((a+i d) D x0-d s D/7) mod D. Accumulate by slope i the integer j*(6z^2-6zD+D^2). Divide each accumulated slope term by 36D^2 d(a+i d) and add P. Compare exact rationals. This gives the recorded finite maxima. Direct sweep uses all j/(7e) for e in the actual full E; midpoint occupancies and lengths reconstruct Phi.
4. Any excluded pair cannot tie by the strict rejection test; the listed (a,d) are the only surviving equality cases. Dilation invariance restores all unnormalized sets.

These are actual all-height results within the near-AP family; no assertion of monotonicity in longest AP outside it. The same jump algorithm applies to arbitrary polynomial missing-count weights, rather than assuming the p1-only correction.

## Three fresh historical bridges

- [Near-capacity common physical words](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/phase-window-common-physical-witness.md): keep the same affine slot and actual mask; here x and y must share a phase and cannot be resampled independently.
- [Relative gaps to anchored translation law](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/metric-gap-average-to-anchored-translation-ray.md): moving observer differs from a free observer, and signed boundary balance is the right exact correction.
- [Septenary translation-menu width49 versus two 24-panel Mondrian one-strip repair](https://github.com/eliottcassidy2000/numerology/blob/main/49/translated-menu-width-and-mondrian-one-strip-repair.md): close the restricted grammar including the translated seam without claiming unrestricted extremality. The seven-sector grid is genuinely relevant; shared 49 alone is not evidence.
- Klein's [S42 six occupancy flux receiver](https://github.com/eliottcassidy2000/each-problem/commit/5f06bbf373db95d88abdb80a6b955a093fd1b31d) preserves the signed flux directions. Here the additional moving-boundary slope labels allow a simultaneous height and step cutoff; merging the x-seams removes repeated charges before bounding.

Next: two omitted vertices and two arbitrary outliers; retain their actual phase pair rather than counting independent hits. Source global short-longest-AP Freiman estimate remains open.