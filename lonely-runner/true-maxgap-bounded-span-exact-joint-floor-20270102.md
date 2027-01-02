# S95 true-maxgap floor: exact joint bank over all span-13 clusters

Actual [S95 checkpoint](https://github.com/eliottcassidy2000/math/commit/9cebe78b1425f55e0a0fe35c3be57ea55395285d), [corrected maxgap code](https://github.com/eliottcassidy2000/math/blob/9cebe78b1425f55e0a0fe35c3be57ea55395285d/04-computation/lrc14_true_maxgap_good_kpswf13.py), and [floor scan](https://github.com/eliottcassidy2000/math/blob/9cebe78b1425f55e0a0fe35c3be57ea55395285d/04-computation/lrc14_thread2_verdict_kpswf13.py) personally read. The true maxgap correction is sound. Its consecutive census is exact, but the later random scan selects |P| independently of |E|, so the general-cluster scan is not an exhaustive admissible census. Also a ratio R'=μ(G∩H)/(μG μH) cannot be used as the actual mass μ(G∩H) without the baseline factor.

## Bounded-span certificate

Let E⊆{0,...,13} contain 0, with k=|E| in {8,...,13}. Let P⊆{1,...,13} have size 13-k. Define G={x:max cyclic gap of {e x mod1:e∈E}>1/7} and H={x:||p x||≥1/14 for all p∈P}. Across this entire finite bank (INCLUDING nonconsecutive clusters, overlaps between E and P permitted), the sharp minima are
    R' = 67053/84241,
    μ(G∩H) = 8152/24255.
Each minimizer is unique in this normalized bank. The first occurs at E=0..10, P={1,12}, with μG=1381/2205, μH=61/84 and actual intersection 3193/8820. The second occurs at E=0..7, P={1,4,5,9,11}, with μG=691/735, μH=196/495 and ratio 30570/33859. Thus the archive's 14.1-times comparison between relative ratio and absolute target is not an absolute margin; the finite-bank mass minimum is approximately 5.95 times the stated target 14249/252252.

### Threshold-only chart and subset zeta transform

A finite phase set varies continuously in circular Hausdorff distance as x varies, and its largest circular gap is continuous (moving all phases by at most ε changes the largest empty gap by at most 2ε). A change of the strict threshold predicate G requires a gap of length exactly 1/7 between two distinct named phases. Hence it occurs at (e-e')x≡±1/7 mod1. This removes the need to split at phase-order collisions or zero crossings: the predicate is constant on every open cell of the threshold-only chart. Independently, H changes only at px≡±1/14.

Use D=lcm_{d=1..13}(14d)=5,045,040. Form the union of all rational cuts for d x≡±1/7 and d x≡±1/14, endpoints 0 and 1. These 285 cells have integer lengths in units 1/D. At each midpoint find the true cyclic maximum gap for E, including the wrap, and the exact 13-bit mask A of safe speeds. All evaluation is by integers at a midpoint with denominator 2D; duplicate phases simply contribute zero gaps. Strict boundaries do not change measure.

For each E, sum cell lengths for which G holds into bins w_E[A]. Then for every P at once,
    D μ(G∩H_P)=Σ_{A⊇P} w_E[A].
Compute the full supersets zeta transform by repeatedly adding bin A∪{i} to bin A when i is absent, once for each of the thirteen named bits. The same transform applied to the complete chart gives every μ(H_P). This is an exact integer compiler rather than enumerating the cells separately for every P. The empty P has H=whole circle and R'=1 (the source prints a sentinel 10 rather than the actual value at k=13).

### Exact census
4,095 normalized E, 1,167,075 cluster/cell evaluations, and 3,356,522 admissible (E,P) banks. Direct full-bank integer cross-multiplication confirmed both claimed inequalities, with equality exactly once for each. For the mass floor the numerator on the common ruler is 1,695,616. For the ratio compare (intersection numerator)·D·84241 against (GOOD numerator)·(safe numerator)·67053 with arbitrary-precision integers. This second pass is independent of floating-point minima selection.

For comparison, consecutive-only sharp rows:
|k|min R'|P for min ratio|min actual mass|P for min mass|
|--:|--:|--|--:|--|
|8|30570/33859|1,4,5,9,11|8152/24255|same|
|9|726/893|1,10,11,12|143/420|same|
|10|203/247|1,5,12|19/49|1,11,12|
|11|67053/84241|1,12|3193/8820|same|
|12|36253/41469|1|10358/24255|same|
|13|1|empty|477/1078|empty|

This finite certificate extends the corrected consecutive result to every normalized E in the stated span, and separately identifies the actual measure floor. No unbounded-span conclusion, analytic reduction, or overall LRC14 proof follows. The invariance G(E)=G(N-E)=G(-E) is an orbit invariance, not a claim that the original clusters or lonely optimizers are pointwise symmetric.
