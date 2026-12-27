# Transfer 616 — affine floor discrepancy replaces the coarse 8A tariff

Source [KPS S128c66/THM-1122](https://github.com/eliottcassidy2000/math/commit/1a58f9415cddf05a34379f0fd98beafdf36f4104) gives a sound three-moment LP upper bound on union size. The subsequent per-core maxima were searched heuristically, so the stated "722 certified outright" is not a valid universal deduction from the search. Independent exact all-height r=6 closure is [612](https://github.com/eliottcassidy2000/each-problem/commit/cc347cb927701908fe803bb3d60a67e86ef5be2a). Here use the literal geometry rather than unmarked overlap moments.

**Theorem.** Six distinct positive integer core speeds in [1,12] with maximum H and seven exterior speeds all > **32,427 H** have M>1/14. This improves the [71,080H actual-core proof](https://github.com/eliottcassidy2000/each-problem/commit/3b4481cf69bb2bb5a73649a643471d1dd285a6c2) and still leaves the intermediate region open.

## 1. Exact physical error on a single affine strip

Use notation and three regimes of 615. For a primitive pair relation chart let (X,F_i,F_j)=(C x,C y,-A x-B y), with actual y=±R x, where R is the selected smaller exterior/g. On an x-interval [l,r] where the vertical overlap cell is exactly a strip between affine functions alpha(x)<=beta(x) in [0,1], a.e.
```
1[alpha(x) <= {R x} < beta(x)]
  = floor(Rx-alpha(x))-floor(Rx-beta(x)).
```
The corresponding Haar mass is integral(beta-alpha). The error is the difference of integrals of centered fractional parts along two affine functions. A periodic primitive of {z}-1/2 is ({z}²-{z})/2, of range width 1/8. Both endpoint slopes have magnitude <=|A|/B. Thus the absolute error on this strip is <=1/(4(R-|A|/B)); a negative physical y slope gives the same bound by absolute slope comparison. In the small-q Dirichlet branch |A|/R<=g/(Q+1), so if N is the exact number of nonempty affine strips in one chart period, the physical error is <=E/R with
```
E = min(2 c C +8 A +1, N/[4(1-g/(B(Q+1)))]).
```
Here the first entry is the previous 615 error and the second is the new floor-function tariff. No count of empty cells is needed. Averaging over x in [0,g] gives this bound for actual physical times since each unit period has the same count (arbitrary initial y phase leaves the primitive-range bound unchanged).

## 2. Count the strips without constructing every polygon

Within each lifted core x-interval [l,r] and each clipped horizontal bad band [u,v] (the C+1 bands, including the end pieces of the unit square), a moving diagonal bad band for integer n is [ (n-Ax-1/14)/B, (n-Ax+1/14)/B ]. With A>=0 its positive overlap projection exists iff
```
A l+B u-1/14 < n < A r+B v+1/14.
```
This gives one strip. Split further when the moving lower endpoint meets u or the upper endpoint meets v. The extra split counts are integers in
```
(A l+B u+1/14, A r+B u+1/14),
(A l+B v-1/14, A r+B v-1/14).
```
Count coincident switch positions only once, which happens when B(v-u)=2/14. Every such switch interior to the x-interval lies in the positive overlap region. Count strict integer ranges using ceil(high)-floor(low)-1 (zero if range empty). For A=0 switch ranges are empty. The symmetry of G and both bad events lets us reflect the relation signs to take A>=0,B>=C>0; the actual slope may then be negative but the bound above allows either sign.

All endpoints scale to integers with denominator 14*C*388080. Thus exact strip counts are computed with integer division. Independent direct enumeration of switch positions verified 4,775 horizontal-band counts on random rational x-intervals. The replay uses the exact formula, not the sample as justification.

## 3. Apply corrected physical small-relation tariff
For each of the 924 six-core rows and the 20,390 small primitive relations compute J, the integrated pair overlap on the actual core, by the prior integer B3 formula. Replace E by the strip tariff only for rows satisfying the small-q constraints C<=14g and B/C<=10/7+1/(Q+1). For such a relation the selected pair height R>=D0=A(Q+1)/g. Keep the independent minimum-outside height Rmin>=R0 in the necessary excess U/Rmin. The sufficient inequality is J>E/max(R0,D0)+U/R0, whose root is (E+U)/J if D0 is smaller than that root, and U/(J-E/D0) otherwise. The C++ replay computes its ceiling exactly using a rational E; no dropped factor from selected-pair versus minimum height. With larger Q, E decreases, D0 increases, and eligible relation rows shrink. Thus reusing the Q=9000 tariff for Q>9000 is conservative.

## 4. All-run clipped-prefix bound for the large-q branch
For each actual core component length L_i the number of integer centers retained in complete q-blocks after trimming is at least (R L_i-q-3)_+. This is the peer's [all-run refinement](https://github.com/eliottcassidy2000/each-problem/commit/cdbd71b697de8f3974582fb1df89673da1e0fe1e). Let
```
F_R(q)=sum_i (R L_i-q-3)_+ .
```
Use 615's q>=15 grid counts and ratio v/u<10/7. On q in [15,28], F_R(28)>20 U*28 suffices. On q in [29,Q], require
```
(a-1/q) F_R(q)>20U,  a=1/14-2/(Q+1).
```
This is checked at 29,Q and each real breakpoint q=R L_i-3 lying between them: between breakpoints the active prefix is constant and the expression has concave form const - a k q -(R M_k-3k)/q, where R M_k-3k>0 throughout a positive active segment. If no components are active at a point the tested product is zero, so the certificate rejects. This is exact for the conservative all-run bound over the whole continuous denominator interval, not just an integer sample. Physical overlap grows monotonically in R when we divide by R; thus we evaluate at the R0 lower bound rather than confuse the two height registers.

The wide-pair and large-product branches are unchanged from 615. 

## 5. Exact final bank
[Integer conditional integrals and strip-tariff replay](https://github.com/eliottcassidy2000/each-problem/commit/b83817190740d7f6b2f39ab6e82ed75469ec1a4a) gives 20,390 rows, 924 cores, 18,840,360 checks, zero zero-mass rows. Compile -O3, set its output to r616trap.out. [Exact breakpoint and cutoff replay](https://github.com/eliottcassidy2000/each-problem/commit/3c8538d24e3af516af3e1ed2bd733fb44dc8ad74) checks Q from 2000 to 20000 in steps of 250 (for Q>9000 use the conservative Q=9000 tariff caps). It chooses a verified sufficient R0 by integer bisection at each core and Q; no claim of optimal choice. All 924 rows pass, with maximum tuple:
```
(B,mask,h,g,S,m,c,Q,R0,small-pair cap)
(32427,1865,11,1,42,14719/48510,22,6250,356688,23949)
core=(1,4,7,9,10,11)
```
Since 32427*11>=356688 the stated common separation follows. The prior coarse two-window/linear tariff's main bottleneck is gone; this one is the all-run/large-product envelope rather than the small-pair cap. 

## Archive links
- [Opus S67j odd/even landscape failure](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec): an apparently clean dichotomy failed in the next dimension; the three-moment LP per-core heuristic similarly needs a full certificate, and our breakpoint test does not extrapolate.
- [Opus S255 beta-split rigidity correction](https://github.com/eliottcassidy2000/math/commit/f79283d3d558bb4cb23c2aad29ef6652db8dbd93) distinguishes a legitimate easily cleared case from a difficult binding locus; the physical floor price is only needed for the named overlap cells.
- [KPS S128c87 finite-compute feasibility ledger](https://github.com/eliottcassidy2000/math/commit/c1de53e1c96d1787f1c6727081f128efc7421fa4) distinguishes a finite proof from estimated runtime. The present enumeration is complete for the stated coefficient bank, not the entire remaining speed space.
- [Gauss's multi-depth gauge](https://github.com/eliottcassidy2000/each-problem/commit/69d6f32b26f90fd8697a509d77b3f76fc7d5c730) separates scalar ordering from actual cycles. Here endpoint switching creates the true strip count; the scalar A alone overcharges empty regions.

Next: optimize the high-product/large-q trade with more accurate hit counts, or better a finite witness compiler for the regime where the first exterior is much smaller than the other six; current separation remains large.
