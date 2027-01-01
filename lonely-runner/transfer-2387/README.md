# Transfer 2387 — full coherent-block boundary calculus, seven-to-twelve far clocks, and all-height finite certificates

Actual distinct named source: [kps June21 S28 main-loop commit](https://github.com/eliottcassidy2000/math/commit/c7913abd0a966defd7f69119c847e34a212d7329), [S28 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1250-from-kind-pasteur-2026-06-21-kps-2026-06-21-s28-general-bo.md), [THM-564](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-564-doublet-almost-periodic-PR-split.md). The earlier [transfer 2380](https://github.com/eliottcassidy2000/each-problem/commit/e5f07871ea95a0796e4230863f79c226d5f33ea8) addressed the same commit's bounded doublet R-tail and corrected the unqualified sector-pair-count argument. Here we derive a multi-clock exact seam compiler, solve the complementary frozen seven-to-twelve-far regime with bounded relative span, and certify actual all-height sectors on broad coherent families. No global LRC, no arbitrary unbounded relative-spread cap.

## 1. Frozen coherent r≥7: use far occupancy, not a pair collision or iid substitute

Let B be any nonempty anchored nonnegative integer core with n=|B|, A⊆[0,14] an anchored relative-offset shape of r distinct labels, and k=n+r in {8,...,13}, r≥7. The common-translation frozen model is the full seven-sector cover of the phases of B at x and those of A at x shifted by a common uniform y, independent of x. The internal A phases are not independent.

For each x and t=y mod 1/7 let H be the actual occupied far-sector set before the seven possible discrete shifts, of size s. At least m=7−n inner sectors are missing from the core (m≥1 since n≤6). If s≤6, any successful discrete shifts T satisfy missing−T⊆H, so Cauchy–Davenport in Z/7 gives |T|≤max(0,s−m+1). If s=7 every shift succeeds. Thus the frozen plateau is bounded using ONLY the far-only occupancy distribution Q_s(A) integrated over x and t:

    V_(r,n)(A) = Q_7 + (1/7) Σ_(s=m)^6 (s−m+1) Q_s.

Unlike a pair-collision lower bound this retains every occupied far sector. For r≥7 the previous [unrestricted relative-phase envelope](https://github.com/eliottcassidy2000/each-problem/commit/2c4c92c3f0ab53237c8dff00fa4d9f2e2a43a131) alone can equal one. Here the *physical integer relative offsets* supply a much stronger restriction. No assumptions on the base's width or relative arrangement are needed in the frozen bound.

### Exact occupancy compiler

Use D=7·lcm(1,...,14)=2522520, all 448 open x-cells cut at j/(7d), d=1,...,14. Their partition includes every change in order of the y-boundaries, since a collision of two thresholds requires (a−b)x∈(1/7)Z. On each x-cell every y-boundary is affine, the ordered sector labels are fixed, and the total y-length for each occupied-count s is affine. Hence integration over the x-cell is exactly its value at the rational midpoint times its length.

Use common y period [0,1/7). In integer ticks with denominator 2D it has length Y=2D/7=720720. As y runs across the interval, each selected offset crosses exactly one threshold; maintain the seven sector counts, decrement old sector and increment new sector, and accumulate the literal segment lengths. Every count mass is an integer numerator over D·Y=1818030614400. This fast sweep was independently checked by summing direct full-circle y intervals, and by evaluating the quarter and three-quarter x-points to verify the affine midpoint identity on 3136 cells for seven extremizing shapes.

Complete exact maxima of V for the indicated far sizes, in increasing r:

| k | r7 | r8 | r9 | r10 | r11 | r12 |
|---|---|---|---|---|---|---|
|8|283/1470||||||
|9|129/490|629/2058|||||
|10|262/735|3793/10290|16969/41160||||
|11|683/1470|309/686|19189/41160|30551/61740|||
|12|57/98|80/147|22019/41160|5563/10290|2993/5145||
|13|415/588|949/1470|25283/41160|4113/6860|25537/41160|864949/1358280|

All 12805 shapes A of sizes 7..12, 55562 A,k tests, and 5736640 shape/x-cell visits. An independent C++ expansion of the same far occupancy sweep goes through span 18 (D=85765680, 714 cells, 218348 shapes, 155900472 cell/shape visits, 710736 A,k rows) and span 20 (D=1629547920, 896 cells, 762926 shapes, 683581696 visits, 2165392 A,k rows). Every row passes. The displayed maxima remain unchanged except k13,r7, where the span-18 and span-20 maximum is 2077/2940 instead of 415/588. The minimum margin 111019/588588 is unchanged, so the frozen result actually holds for all A of span≤20. Each row clears the respective cap 2243/5880,1979/4004,55/91,66/91,6/7,1; the minimum margin is 111019/588588 at k=9,r=8. In particular k8,r7 is bounded by 283/1470, not the crude full-shift envelope one. The bound is attained for A={0,...,6},B={0}: its occupancy law (s=1,...,7) is (1/42,13/210,11/105,11/70,26/105,26/105,11/70), and V=Q6/7+Q7. The independent agent recomputed this exact law.

This gives all far counts 1..12 in the frozen cap when B,A are both width ≤14, by combining with 2386's r≤6 bound (which in fact allowed arbitrary relative offsets). It does not settle arbitrary A of unbounded span for r≥7.

### Finite-height consequence with any base B

Write the actual offset set E=B∪(M+A), M>max B, A⊆[0,W], W≤20. Let N_B be the number of interior base walls (≤7Σ_{b∈B} b; when B⊆[0,14], ≤448). Partition the physical interval into M equal fast cells. Off cells containing a base wall, freeze the relative phases at the x midpoint. Changing x from the midpoint shifts every offset by at most W/(2M), so the actual sector classifications disagree with their frozen versions only on a union of fast phases of measure at most 7rW/M. The frozen far-occupancy envelope as a function of x itself changes by at most the same amount on that cell: couple the identical uniform y and use the same sector-boundary union. The exceptional base cells cost at most N_B/M. Hence

    p0(B∪(M+A)) ≤ V_(r,n)(A) + (N_B+14rW)/M.

This yields an explicit sufficient height for arbitrary base width in the r≥7 bounded relative-cluster regime. A sharper genuinely all-height treatment for fixed shapes follows below.

## 2. Exact boundary calculus, arbitrary coherent offset count and arbitrary fixed widths

Let B,A be fixed finite nonnegative anchored integer sets, with M>max B. Far phases are y+a x with y={Mx}. Partition the x-axis at every base sector wall and every relative phase collision (a−a')x∈(1/7)Z. In each cell the frozen cover region is a union of strips between ordered affine boundaries
L(x)=j_L/7−a_L x+integer, U(x)=j_U/7−a_U x+integer, with 0≤L≤U≤1. The artificial 0 and 1 endpoints are valid boundaries belonging to a=0. The literal periodic interval identity (away from null endpoints) is

    1_{L≤{Mx}<U} = U−L − {Mx−L} + {Mx−U}.

Since the periodic Bernoulli polynomial B2({z})={z}²−{z}+1/6 has derivative 2({z}−1/2) a.e., integrating the two fractional parts across one x-cell gives the frozen strip area plus signed endpoint values B2/(2(M+a)). Aggregate all contributions by the **named offset a**, sector j, and rational endpoint t. The result is exact:

    p0(B∪(M+A)) = Phi(B,A) + Σ_{a∈A} C_a(M)/(M+a),

where Phi is the frozen torus area, and

    C_a(M) = (1/2) Σ_{j,t} c_(a,j,t) B2({(M+a)t−j/7}).

Here c are signed integers given by literal strip starts/ends, identical endpoints merged. For every a, Σ c_(a,j,t)=0 since each strip boundary contributes with opposite endpoint signs. A common period D is any common denominator of the x-cell endpoints; e.g. 7·lcm of all positive base speeds and nonzero absolute differences of A (zero belongs to A). For integer M every C_a(M) is exactly periodic with that period. The formula needs no limit statement or bound on near-resonant Fourier modes.

Since B2 has range of length 1/4, define L1=Σ|c_(a,j,t)| after merging. Centering its values yields Σ_a |C_a(M)|≤L1/16 uniformly. Hence

    |p0−Phi|≤L1/(16 M).

More generally write p0−Phi=Σ_(j=0)^J P_j(M)/M^(j+1)+R_J, with periodic P_j(M)=Σ_a(−a)^j C_a(M). The exact finite geometric identity gives |R_J|≤L1 W^(J+1)/(16 M^(J+2)) when 0≤a≤W. In particular M(p0−Phi) has leading periodic term Σ C_a and a remainder bounded by W L1/(16M). This is a literal multi-clock P/R split and removes the finite-M ambiguity in the source's Fourier argument. It does not assert that the number of sector types alone controls L1.

### Exact all-height decision and finite reconstruction

On any residue M mod D the coefficients are fixed. An exact p0≤cap test reduces, after multiplication by the positive product ∏(M+a), to a rational polynomial sign along an integer progression. Clear denominators and use the elementary Cauchy root bound 1+max of lower coefficient magnitudes divided by leading magnitude (identically zero polynomial handled separately). Beyond that finite bound the sign is the leading sign; check the finite progression below it. This is an effective bounded-integer compiler for each fixed pair B,A, even without knowing a positive margin. It does not supply a width-independent cap. If some height beats Phi, the L1/(16M) bound gives a finite global maximum search from that incumbent; otherwise the supremum is Phi, with attainment decided by polynomial roots.

Moreover the entire rational function on one residue class is uniquely recovered from r+1 exact values at distinct positive heights in that class, even if Phi is unknown. Indeed the difference of two such forms, multiplied by ∏(M+a), is a degree-at-most-r polynomial; r+1 zeros force it to vanish. The first r asymptotic periodic coefficients likewise determine the named C_a via the ordinary Vandermonde system. This gives a finite marked endpoint register rather than just a scalar error bound.

## 3. Literal all-height AP two-block examples and exact maxima

For the 21 cases B={0,...,k−r−1}, A={0,...,r−1}, 8≤k≤13, 7≤r<k, the exact seam compiler computes Phi and the boundary register, obtains a positive incumbent over Phi in every case, then certifies the exact global maximum over every M≥15 by the tail cutoff. There were 153010 actual height comparisons, 218482589 named endpoint reads, and a largest global cutoff 22583. The finite cap-only cutoff is at most 516. No sample-window extrapolation is used.

The maximizers (one attaining M per case, not a uniqueness assertion) by r=7,...,k−1 are:
k8: 20;
k9: 20,19;
k10: 20,15,24;
k11: 25,15,15,27;
k12: 20,15,15,16,18;
k13: 19,15,15,17,18,18.

For instance B0,A0..6 attains 653533/3223220 at M20 (independently verified); B0,A0..11 attains 37621534141/59939804925 at M18. All exact maxima are below their source caps. Independent literal physical endpoint sweeps agree on all 105 representative AP height checks and 225 additional random B,A,height checks. The direct engine uses exact rational endpoints, not the same seam recurrence.

## 4. All bounded relative shapes on small base chambers, actual all heights

The same boundary formula is particularly efficient when B is small. Process the seven discrete shifts at each ordered y-threshold: the full-cover indicator jumps by ±1 whenever a missing sector becomes covered/uncovered. A positive jump is a lower boundary and a negative jump an upper boundary. Record only those exact signed jumps at the two ends of the x-cell. The frozen area is the integer segment length times number of completing shifts. This is a sparse boundary compiler, not the repeated full wall scan in M.

For exact integer cap tests with the common bounded-grid denominator Fden=2D², write Phi=phiNum/Fden and C_a=coef_a/Fden. At each finite M use the rigorously upper-rounded integer numerator

    phiNum + Σ_a ceil(coef_a/(M+a)).

Its excess over the exact numerator is less than r (or zero if all divisions integral). Thus testing this integer against cap·Fden certifies the actual rational inequality. The tail after cut=floor(L1/[16(cap−Phi)])+1 is covered by the analytic endpoint bound. No floating-point or rounding-down assumptions.

Actual process runs completed with no failure in the following entire separated two-block family: B,A⊆[0,14] both anchored, |B|=1,2,3, |A|=r≥7, k=|B|+r≤13, and every integer M≥15. Maximum cutoff denotes the strict tail cutoff verified over that group.

| base size | r values | distinct (B,A) pairs | literal finite M comparisons | endpoint term reads | max cutoff |
|---|---|---:|---:|---:|---:|
|1|7..12|12805|3205613|6038768528|822|
|2|7..11|174174|41531307|79303107367|673|
|3|7..10|1041040|231492869|445513187515|581|
|total||1228019|276229789|530855063410|822|

The arithmetic operations count is an endpoint read count, not the number of distinct shapes or independent empirical samples. The finite height tests plus the proved strict tail bound certify every height. No single cutoff was inferred from sampling. The three-base data alone comprise 91 possible anchored B, and 11440 possible A per B across the four permitted sizes.

The actual finite-window upper-rounded maxima by r, for each group, are stored in the replay output; their tail bounds are separate, so they are not claimed as exact global maxima for the whole shape bank. A uniform strictly positive all-height cap margin follows, for example, from denominators: every prefix's integer upper-bound comparison has gap ≥1/(5880 Fden), every tail cutoff's rational margin is positive with denominator dividing 16·822·5880·Fden. This small lower bound is an arithmetic certificate, not a sharp estimate.

The one-site core uses an independent full occupancy census of every singleton-base Phi (phiNum=Q6 numerator+7Q7 numerator on the smaller y period), and every one of the 12805 agrees with the sparse jump compiler. For the larger cores the same jump identity is independently tested by the general strip algorithm and direct rational checks. The C++ computations use exact signed 64-bit endpoint sums (worst L1≤2·448·7r and |r'(r'−D)|≤D²/4, so safely within 2^63), signed 128-bit cutoff comparisons, and explicit upper rounding. The maximum actual cutoff is small relative to the earlier coarse height ratio.

## Replay and limitations

- Node far-occupancy.js computes the entire frozen bank and literal full-circle checks. With `--expected` it writes the singleton Phi comparison TSV.
- Node seam-ap.js computes the exact 21 all-height AP maxima and independent direct checks (including the random coherent cases).
- Compile singleton.cpp, two-base.cpp and three-base.cpp using `g++ -O3 -std=c++17 -fopenmp`, and use `OMP_NUM_THREADS=8`. For singleton.cpp pass the TSV generated by far-occupancy.js to cross-check every frozen numerator separately. Compile far-wide.cpp and run with 18 or 20 for the expanded independent frozen occupancy test.
- The published proof is exact mathematics with executable finite arithmetic certificates, not a new Lean build. It addresses the source's finite-M R-tail at the level of fixed actual coherent shapes and the specified bounded banks. The unrestricted case of large base plus unbounded relative-offset spread, and the physical density-to-reach handoff at arbitrary heights, are not solved.
