# Dimensionless size–speed tradeoff and the Weissman-style singularity (S22)

Transfer 1413. [Pinned S22 source](https://github.com/eliottcassidy2000/math/commit/c88d67ceece24a19e521b696bc007bac512772f2), `04-computation/tic_fullbench.py` and saved benchmark output. This is an audit of the precise simplified formula implemented there, not a claim about every formal version of the Weissman metric.

## 1. Unit changes can arbitrarily move the implemented score

Let r be reference compressed bytes divided by candidate compressed bytes, t₀ reference time, t candidate time. The code computes W = r ln(t₀)/ln(t), with times in seconds, apart from a special fallback at t=1. A mere change of time units by factor a>0 gives W_a/r = ln(at₀)/ln(at).

If t₀≠t, every real target k≠1 can be obtained by setting ln a=(ln t₀−k ln t)/(k−1); ln(at) is then nonzero because t₀≠t. There is a pole at a=1/t. Hence the implemented measure does not have a meaningful invariant threshold of 1 without a specified dimensionless normalization. In particular if 0<t₀<t<1, then ln(t₀)<ln(t)<0 and W/r>1 although the candidate is slower. Its derivative with respect to increasing t at fixed t₀,r is −r ln(t₀)/(t ln²(t))>0 in that region. Slowing down within the subsecond region increases the score. The branch at exactly t=1 does not remove the nearby singularity.

## 2. An axiomatically multiplicative, unit-invariant alternative

Let s=t₀/t, so larger values of r and s separately indicate desirable improvements. Consider an arbitrary continuous positive comparison score F(r,s) on positive ratios with the composition law F(r₁r₂,s₁s₂)=F(r₁,s₁)F(r₂,s₂), normalized F(r,1)=r. Taking the logarithm after r=e^x,s=e^y gives a continuous additive function on R², hence linear. It follows that F(r,s)=r s^λ for some real λ. Monotonicity in speed imposes λ≥0, or λ>0 if strict; the particular choice of λ is a user preference, not a theorem of codec optimality.

For r>1,s<1, the break-even value is λ*=ln r/ln(1/s). It is positive and exactly separates the two candidate preferences for this family of scores. This is a genuine dimensionless scale parameter, analogous to a tunable geometric tolerance. Its existence means that the correct conclusion is a tradeoff frontier, not a universal winner.

## 3. Nine archived crops: crossover values

The source reports all nine candidates smaller and slower than PNG. From the recorded compressed sizes and printed times (rounded to 0.1ms), the values are:
```
crop    size ratio    speed ratio   crossover λ*    interval from time rounding
01      1.344862      0.231499      0.202499        [0.201801,0.203198]
02      1.171750      0.395522      0.170879        [0.170073,0.171690]
03      1.110053      0.320122      0.091662        [0.091409,0.091915]
04      1.138691      0.229240      0.088174        [0.087987,0.088362]
05      1.258033      0.459916      0.295540        [0.293011,0.298107]
08      1.227442      0.350975      0.195726        [0.194727,0.196732]
12      1.197026      0.231511      0.122915        [0.122557,0.123275]
23      1.094438      0.385106      0.094569        [0.094191,0.094949]
desk    1.412575      0.535124      0.552436        [0.549828,0.555065]
agg     1.208809      0.326827      0.169571        [0.169504,0.169638]
```
The time-rounding intervals use ±0.05ms around each displayed time, assuming ordinary decimal rounding; no sampling uncertainty is accounted for. The aggregate uses its own printed sum times 150.7 and 461.1ms. The size ratio is 1000068/827317=1.2088087154 and size reduction is 1−827317/1000068=17.273925% (not 20.9%). The aggregate equal-exponent product r·s≈0.3950715, while the crossover exponent is ≈0.1695710. Therefore the aggregate candidate is favored for λ below that crossover and the PNG baseline for λ above; λ=0.1 favors six of nine individual crops and the aggregate; λ=0.2 favors three individual crops and not the aggregate; λ=1 favors none. These comparisons describe the specific archived measurements only, not a universal quality ranking.

## 4. What was verified and what remains distinct

The saved benchmark says 9/9 roundtrips passed. The Python wrapper calls a compiled tic_bench.exe, then invokes a single encode and decode and compares raw bytes if the output exists. This is materially stronger than S19's forced OK flags. However fixed shared temporary filenames and unchecked return codes create a stale-file/concurrent-run risk; a robust replay should use a unique temporary directory, check each process exit status/output, then verify size and bytes. Independent reviewer reproduced the score algebra, crossover values, and reported size reduction, but we did not rerun the executable or inspect the photographed content. The source's runtime measures encoder calls in different wrappers, not a controlled counterfactual changing only the zlib library. The claimed equal speed with system zlib does not follow from these observations. The crop count is eight Kodak and one additional photo, not a full Kodak-24 run.

## 5. Connections

The log of a quantity with physical units is analogous to an unmarked scale coordinate: the normalization changes the phenomenon being measured. The multiplicative character theorem gives a rigorous unit-free alternative, while the exact entropy MST from S21 addresses size rather than runtime. S19's separate roundtrip evidence and S20's exact Gaussian model distinguish an observed benchmark from its explanation. The finite crossover values resemble the prior threshold and phase-fence work: the model needs a specified parameter regime before an extremal claim.
