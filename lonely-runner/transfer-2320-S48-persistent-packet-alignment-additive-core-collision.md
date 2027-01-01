# Transfer 2320 — same-sign packet bias at arbitrarily large heights and fixed additive growth

## Source and question

Read [codex June20 S48, HYP-2676/T916](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69201-L69206) and its exact signed-packet/Ruzsa scout. The source suggests positive near-speed spikes come from low-growth same-sign models, and seeks either cancellation or small mass outside these models. The new result identifies a precise limitation of using core additive growth alone: even far beyond the finite spike, positive alignment can survive at K2=4 or 33/8. The same exact core, with a different apex, can instead produce strict mixed signs at every sufficiently large height.

## 1. Three physical families, all heights

The common fixed slow set is A={0,1,2,4,8}. Take the other three core speeds and apex together as multiples of m:
```
D6:  (3m,4m,5m;6m),   m>=3
D10: (3m,4m,5m;10m),  m>=3
O:   (14m,26m,34m;38m), m>=1.
```
The odd m of O are the original doubled-odd packet; the theorem also covers even m.

For s=1,...,6 define δ_s as the physical expectation of (1_{apex in s}−1/7) on the exact core-singleton-missing-s event; Δ=Σ_sδ_s. The source's signed primitive packet is wδ_s, with the same sign.

By the previously proved rectangular scale compiler, each signed packet is exactly
```
δ_s(m)=(B_s + c_s(m mod56)/m)/N.
```
To construct the register, partition x into the fixed A sector word and y into the unscaled fast word. Fixed endpoints have denominator D=56; fast endpoints have denominator Y=7 lcm(fast speeds). For rectangle [l/D,u/D]×[a/Y,b/Y] use integer coordinates. Let wgt=6 if exactly s is missing from the core and apex hits s, −1 if exactly s is missing and apex does not hit s, 0 otherwise. Add wgt*(u−l)*(b−a) to B_s. Then for r=0,...,55 set
```
W=(b−a)D, A0=aD, L=DY,
J(z)=floor(z/L)W + clamp(z mod L−A0,0,W),
c_s(r) += wgt*(J(r*u*Y)−J(r*l*Y)−r*(u−l)*(b−a)).
```
Here N=7DY. This is the exact integral of the centered periodic fast interval indicator, not a probabilistic independence approximation. Multiplying δ_s by mN reduces every sign check to an integer inequality. The two-dimensional Haar limits are B_s/N.

## 2. Complete all-height tail sign law

The exact integer registers are
```
ray  N          B_1 ... B_6
D6   164640     358,1673,1056,499,938,201
D10  164640     316,287,510,-236,455,-366
O    161308784  594196,99848,306306,411624,148456,534486
```
Across 56 residues the worst correction against the limiting sign of each entry is:
```
D6   -9548,-12390,-15248,-9462,-18648,-10959
D10  -9880,-6853,-6360,+5600,-5278,+8868
O    -1483972,-3604412,-2719248,-2050342,-3645880,-4109440
```
Use the minimum c_s for a positive B_s and maximum c_s for a negative B_s. These certify that the limiting sign word holds uniformly at heights 55,32,37 respectively. Exact prefix comparison using the same register then gives the sharp *eventual* thresholds:

* D6 is ++++++ at every m≥48. The last exception m=47 has word +++++−.
* D10 is +++−+− at every m≥20. The last exception m=19 has word +−+−+−.
* O is ++++++ at every m≥23. The last exception m=22 has word ++++−+.

For checking the strict final exception, the six integer numerators mB_s+c_s at those heights are respectively
```
16856,73640,51632,28448,45052,-1512
7420,-1400,9016,-8148,9744,-5880
12677504,2042544,7461832,10617236,-379848,13484464.
```
Thus the absence of sign cancellation can be persistent rather than a finite near-speed phenomenon, even though the dangerous *large* Δ spike is finite and the tail magnitude is small.

## 3. Exact total deviation and ranks

The three limiting Δ are 45/1568, 23/3920 and 523729/40327196, all strictly positive. Their w|Δ| therefore grows linearly with m. (This is different from S46's negative-alignment family.) On each residue Δ is affine in 1/m; evaluating the first permitted height and the common limit gives the complete global ranks and late upper bounds:
```
ray   global maximum     global minimum        max m>=25
D6    457/3920 @4        41/3528 @3             127/3675 @60
D10   673/47040 @16      -299/17640 @3           841/82320 @28
O     483281/5761028 @1  281611/34566168 @3     2578197/167069812 @29
```
All indicated extrema are unique in their corresponding ranges. The earlier dyadic and doubled-odd *relative-tax* results used the additional varying p1 denominator; this table is the absolute signed deviation actually targeted by the amended global far-peel problem. Its tail magnitudes are comfortably below the archived k=9 margin, but this proves nothing about arbitrary other cores.

## 4. Exact additive growth and collision

For a set E of eight marked core sites with 0 included, source excess is |E+E|−15, K2=|2E|/8, K3=|3E|/8. Write the core as formal pairs (coefficient of m, fixed offset), with five at coefficient0 and three with offset0. The slow set A+A contains exactly 12 distinct integers. For D6/D10 the three mixed coefficient slabs 3,4,5 each contain the five offsets in A, and the fast sums give coefficients 6,7,8,9,10. The slabs are pairwise separated for m≥9 (also 3m>16). Hence |2E|=12+15+5=32, excess17, K2=4 at *every* such height.

For O the mixed coefficients 14,26,34, each with five offsets, and the fast sums 28,40,48,52,60,68 are separated for m≥5. Thus |2E|=12+15+6=33, excess18, K2=33/8 at every such height.

For m≥25, evaluation (b,a)→bm+a is injective on all formal sums of up to three core sites, since the fixed offsets lie in [0,24] and distinct integer coefficients differ by at least1. Counting the two-coordinate sumsets with their ordered multiplicities gives:
```
core      |2E| |3E| K3   additive energy Σ_{z∈2E}r_2(z)^2
D6=D10     32   86 43/4   136
O          33   96 12     132
```
The D6 and D10 cores are literally identical, not just equinumerous. Consequently every possible core-only additive invariant (not merely K2,K3, Freiman rank, squarefree profiles or energy) is identical between them. Nonetheless at every m≥48 their sign words are respectively ++++++ and +++−+−. Furthermore O has same-positive packets at strictly larger K2 and K3 for every m≥25. A purported core-growth-only rule forcing sign cancellation already at these thresholds is false; the apex and marked joint phase are essential. A two-branch hypothesis allowing small same-sign mass remains compatible with this theorem.

## 5. Reproducibility and scope

An independent rectangle integration checked all three six-sector banks, their sharp permanent sign thresholds, the total signed deviation extrema and late maxima, and exact pair- and triple-sum growth and energy of both cores. The near-uniform tails and the core-only observer separation do not depend on the sampling cutoff.

The exact rectangular replay uses 57 slow endpoints and respectively 85,99,743 raw fast endpoints; the counts of active singleton-missing rectangles are 1299,1495,11316. The third Y is 411502. The sign, total deviation, and rank calculations require only 56 residue classes, the integer finite-prefix sign checks, and no asymptotic extrapolation or unproved Fourier estimates. The growth table is a separate finite ordered convolution on pairs and a rigorous injectivity bound.

This proves that core-only growth data cannot characterize signed alignment on these actual infinite families; in particular any threshold requiring sign cancellation at K2=4 or 33/8 fails; it does not characterize arbitrary high-growth signed packets, establish a global cancellation/low-mass dichotomy, or prove LRC(14).
