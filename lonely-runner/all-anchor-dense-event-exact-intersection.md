# Transfer 2421 — exact all-anchor sector/dense equivalence and the optimal marked anchor

Source: [codex S84](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50740-L50749) and the conditional Bonferroni/p0 bridge, which uses dense-event inclusion in the anchored sector event. The following strengthens that inclusion to an exact intersection while preserving the anchor register.

## Pointwise all-anchor theorem

For any nonempty finite phase set X on R/Z, let h=1/m with positive integer m≥2. For a∈X let C_a be the property that every half-open arc [a+jh,a+(j+1)h) modulo one (j=0,...,m−1) contains a point of X. Let D be max cyclic gap(X)≤h. Then

    D iff C_a holds for EVERY a∈X.

Indeed D means any half-open interval of length h meets X. Otherwise the gap between consecutive points surrounding that arc would exceed h (if the gap equals h, its left endpoint belongs to the half-open arc). Conversely, if a gap (b,a) preceding a point a has length >h, the last sector [a−h,a) contains no point, since its whole interval is strictly after b, and excludes a. This detects the gap at a literal anchor, without a shift approximation and including all endpoint cases. Repeated phases can be merged without changing the event.

In the integer-speed problem, write C_i(t)=full anchored sector coverage of the translated phase bank (E−e_i)t, where e_i is one of the original named speeds, and p_i=meas C_i. The exact bad witness event is D(t)=∩_i C_i(t). Thus

    rhoGlob(P,E) = meas(G_P ∩ union_i C_i^c)
    >= meas(G_P)−min_i p_i.

A better bound uses min_i meas(G_P ∩ C_i). No fixed anchoring assumption is needed; the optimal anchor may depend on E and P. The exact intersection also shows why an unmarked average of p_i cannot in general determine D. This is a named observer improvement to S84's one-anchor Bonferroni route, not a replacement for the remaining physical witness implication.

## Complete bounded anchor bank

For all 9,892 primitive E⊂[0,14] with 0∈E and |E|=8,...,13, use D=2,522,520 and 448 common endpoint cells cut at every j/(7d), d≤14. On each cell phase differences and all anchored sector labels are constant as combinatorial data. Integrate every anchor's full-coverage indicator and their intersection; independently sort actual phases and test the literal largest gap on every cell.

|k|rows|strict improvement of best anchor over original 0|max original p0|max optimal-anchor min_i p_i|max actual dense event|
|---:|---:|---:|---:|---:|---:|
|8|3431|3322|481/1470|1091/8820|44/735|
|9|3003|2925|2447/5880|5/21|47/294|
|10|2002|1954|8899/17640|31/84|11/49|
|11|1001|973|3419/5880|16/35|824/2205|
|12|364|353|11381/17640|59/105|10432/24255|
|13|91|89|12023/17640|719/1176|601/1078|

The best-anchor p0 maximum is not always at a consecutive shape: at k8 it occurs at E=(0,2,3,4,5,6,7,9), at k13 at E=(0,1,2,3,4,5,6,7,8,9,10,11,13). The actual dense event maximum is attained by the consecutive shape in every listed row, reproducing the earlier bounded pure-good minimum. In total 9,616 of the 9,892 rows have strictly improved single-anchor bounds; only 184 rows have the optimal single-anchor equal to the true joint dense-event measure. Thus even selecting the best scalar anchor does not replace retaining their intersection.

The exact pointwise identity was verified in all 4,431,616 physical open cells. The finite maxima are exact on this bounded bank only. Translating a speed vector is legitimate here because the max-gap event is phase-global, whereas a fixed anchored sector event itself need not be translation-invariant. Accordingly a one-anchor p0 bound proved only for nonnegative speed banks cannot automatically be reused on all translated banks.

The immediate unbounded target is to exploit a few preselected anchors to lower p0 tail margins for generalized doublets and higher relation depth; the all-anchor identity is valid without any span bound. Analogues of the HN proof's named observer/finite forcing principle arise here without identifying the two problems. No global LRC14 result or Lean replay.
