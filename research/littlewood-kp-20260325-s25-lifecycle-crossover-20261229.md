# Two-time tradeoff plane and repeated-decode crossover theorem (S25)

Transfer 1416, [pinned S25 source](https://github.com/eliottcassidy2000/math/commit/f87748a655356557f0aa5e96ffd84d9057bcf827), `04-computation/tic/weissman_final.py` and stored nine-row report. This extends S22's critique of the implemented, unit-dependent log-time comparison rather than reusing that formula.

## 1. Joint size/encode/decode preference region

Let r=reference size/candidate size; let s_e and s_d be reference/candidate encode and decode time ratios. Any continuous positive multiplicative comparison on the three independent ratios, normalized to r when both speeds equal one, takes the form F=r s_e^λ s_d^μ. This follows by applying logs and the linearity of continuous additive maps on R³, as in S22. Monotonicity in speed requires λ,μ≥0. The exponents express a declared tradeoff preference.

For r>1 and both speeds <1 the winning region is the exact open half-plane
`λ ln(1/s_e)+μ ln(1/s_d)<ln r.`
The boundary intercepts are λ*=ln r/ln(1/s_e), μ*=ln r/ln(1/s_d). These are unit-invariant. Using the rounded time columns of the archive:
```
crop     encode λ*   decode μ*
01       0.201457    0.910483
02       0.167255    0.487053
03       0.092195    0.177629
04       0.087826    0.244765
05       0.284864    0.420002
08       0.186068    1.192506
12       0.124156    0.986392
23       0.095153    0.494954
desk     0.547029    3.969758
agg      0.168274    0.592523
```
The aggregate from printed row sums is reference/candidate encode 150.8/465.4 ms, decode 11.4/15.7 ms, and exact size ratio 1000068/827317. The intercepts ≈0.168274 and ≈0.592523 give the explicit two-parameter frontier; the published scalar score does not identify a unique winning preference. Every archived row is smaller but slower in both stages.

## 2. A physical workload clock: encode once, decode k times

There is another unit-free comparison if one uses size ratio times total-workload speed ratio, i.e. one equal tradeoff exponent on total time. For a candidate encoded once and decoded k times, define
`F_k = r (t_e+k t_d)/(T_e+k T_d)`,
with lowercase reference times and uppercase candidate times. With A=T_e−r t_e and B=r t_d−T_d, direct multiplication by the positive denominator gives the sharp rule
`F_k>1 iff kB>A.`
All nine archived rows have A>0. If B≤0, no nonnegative k gives a win; if B>0, the first winning integer is floor(A/B)+1. For other size/time preferences the crossover changes; this is a stated workload metric, not a universal definition of compression efficiency.

At the printed midpoint timings:
```
crop     A (ms)      B (ms)      required k>
01         36.692679   -0.051679    never
02         22.103532   -0.276726    never
03         42.455871   -0.689947    never
04         63.681656   -0.561309    never
05         10.687438   -0.516163    never
08         21.370693    0.063908    334.399810
12         45.284009   -0.004460    never
23         27.362344   -0.158343    never
desk       12.114313    0.353832    34.237449
agg       283.111646   -1.919581    never
```
Thus two rows have positive midpoint B: crop 08 first wins at 335 decodes, the desk crop at 35. For the equal workload across all nine crops, aggregate B≈−1.91958 and no k wins this metric.

## 3. Which crossovers are robust to displayed precision?

A displayed time rounded to 0.1 ms permits ±0.05 ms. Thus B belongs to [B−0.05(r+1), B+0.05(r+1)] for a single row. Independent review reproduced every crossover and rounding interval. The desk crop alone has robust positive B; 01, 08, and 12 have ambiguous sign at this precision. The other five rows have strictly negative B throughout the rounding box. Desk A/B is enclosed in [25.278548,52.464657] by interval division, preserving the first winning integer only as a range; at least 53 decodes suffices throughout that box. At aggregate level the nine timing uncertainties sum to ±0.45 ms per timing total, so B lies in [−2.913545,−0.925617], still negative. Sampling variability, system load, and codec implementation changes are not covered by these intervals.

## 4. Source audit and links

The S25 source retains a raw logarithmic time score that, as S22 proved, is time-unit dependent and can reward slower subsecond execution. It also converts invalid zero time to infinity when the size ratio wins, and returns infinity at exactly one second candidate time. These branches are not reliable performance evidence. The saved benchmark reports roundtrip OK on nine center crops; neither underlying binary nor images were independently rerun here. The .1ms table is not a full timing uncertainty analysis.

This exact use of a two-dimensional winning region links prior named phase-fence work to an explicit physical workload count; the encode and decode intercepts are distinct coordinates. S22 provides the single-speed scale invariant, S21 the ideal entropy tree cost (an independent size objective), and S24 an arithmetic index threshold where a sharp cutoff is meaningful without a preference parameter. No version of a score is asserted canonical for all deployments.
