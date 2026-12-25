# Collatz sparse-reset fence for piecewise periodic macro languages, even growing periods

25 Dec 2026. Extends [Hadamard's fixed expanding-word reset obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798233545590239), [Lagrange's literal factor-complexity bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798231698271879), and the [GE11 half-sum minimum](https://github.com/eliottcassidy2000/each-problem/commit/1f94794490022d24498933475fb07e36a2df356d). This is a necessary condition on restricted hypothetical unbounded integer itineraries, not general Collatz.

## General periodic-run price, no fixed word assumption

Let a physical non-repeating positive shortcut trajectory contain L consecutive repeats of a word w of length p, with any number a of odd departures. The affine map for one copy is (3^a x+c)/2^p, with integer c≥0. Direct induction on the bits bounds c≤3^p−2^p, the all-odd offset. Set h=(3^a−2^p)x+c. Each clean copy transports h by 3^a/2^p; since 3 and 2 are coprime, the physical entrance has 2^(pL)|h. If h=0 the word returns x to itself, contradicting non-repetition. Hence
    pL ≤ log₂|h| ≤ log₂(x+1)+p log₂3.
The inequality remains valid for contracting words and arbitrary p; it excludes an excessively long *literal periodic burst*, not an arbitrary length-p continuation. A partial final word costs at most p−1 extra steps.

## Equal-slope macro bank

Suppose the entire orbit is concatenated from k-shortcut macro words with the same a odd steps, so P=3^a>Q=2^k and all allowed deposits e lie in [0,e_max]. The same holds after an affine coordinate change z=x+1 if its deposits remain nonnegative (as in Plasma's GE3/GE11). Write r=P/Q>1 and C=e_max/(P−Q); then z_j+C≤r^j(z_0+C).

A repeated pattern of p macro symbols, drawn arbitrarily from this bank and allowed to be different on each run, has affine map (P^p z+E)/Q^p with
    E≤ e_max (P^p−Q^p)/(P−Q).
Its local shifted numerator h=(P^p−Q^p)z+E is positive and bounded by P^p(z+C). Thus a run comprising L repeats of this pattern at macro time j has
    Q^(pL) | h,
    pL ≤ j(log_Q P−1)+log_Q(z_0+C)+p log_Q P.
Allowing a final partial repeat of length≤p−1 gives any such periodic segment length D_j the bound
    D_j ≤ (log_Q P−1)j+(log_Q P+1)p+log_Q(z_0+C).

This extends the fixed-word delay obstruction to an unbounded family of *different* clean words whose periods satisfy p_j=o(j). In a decomposition into consecutive such runs, j_(i+1)=j_i+D_(j_i) therefore satisfies

    limsup j_(i+1)/j_i ≤ log_Q P,
    liminf #{i:j_i≤n}/log n ≥ 1/log(log_Q P).

For the second inequality, for every ε>0 all sufficiently late ratios are ≤log_Q P+ε; multiply the ratio bounds and invert. For GE3 (P,Q)=(9,8), and GE11 (2187,2048), the required renewal density coefficients are the same as Hadamard's single-word fence, but now arbitrary mixtures of the two words inside each clean period are permitted and the period may grow sublinearly with entrance time. In particular a hypothetical GE11 trajectory cannot be assembled by periodically repeating different finite code words on successive dyadic time intervals with periods o(j). There must be genuine high-complexity pieces, not just rare switches among a few periodic grammars. No requirement that the selected periods be fundamental periods.

## Robust version with defects

If exceptional individual macros outside the equal-slope bank occur at E(j)=o(j) named sites, choose C large enough for all finitely many macro types' shifted absolute growth ratios to be bounded by K. Then z_j+C≤(z_0+C)r^j max(1,K/r)^E(j). The same price has the extra term E(j)log_Q(max(1,K/r)), which is o(j). For a run cut at either an arbitrary grammar-renewal point or a defect, the same asymptotic ratio bound applies provided the run contains repetitions of a single chosen period p=o(j). This is a statement about a particular partition of a path into periodic bursts, not a proof that all paths admit such a partition.

The ant comparison now has a rigorous limitation even with many different transient periodic highways: one cannot store a very long periodic delay at an actual Collatz entrance unless the starting integer has enough binary height. The sourceful obstruction remains for general irregular macro tapes.
