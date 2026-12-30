# April 2 S3: the two-green Bayer diamond is reversible; raw clipping is not
Transfer 1419. Source [archived benchmark code](https://github.com/eliottcassidy2000/math/blob/93180689d6cf6454b8831597c2c48bcd837dad04/04-computation/tic/bench_raw.py). No private imagery was opened. The archived comparisons encode raw-derived 8-bit RGB, not the original sensor bytes or the camera container. The Bayer measurements are empirical symbol entropies on clipped crops, not complete lossless Bayer files.

## Four-site lifting law
For green samples x,y in {0,…,Q−1}, retain a=floor((x+y)/2), d=x−y. Then
x=a+ceil(d/2), y=a−floor(d/2).
This is an exact integral bijection onto its feasible lattice diamond. There is no extra parity bit once d is kept; the parity of x+y equals the parity of d. Appending r=R−a and b=B−a preserves all four sensor values by R=a+r, B=a+b. For each a, the number of green-difference labels is
N_a = min(2a+1,2Q−1−2a) + min(2a+2,2Q−2−2a).
The two terms count sums 2a and 2a+1 respectively; at a=Q−1 only the first term remains. For each d with |d|<Q, there are Q−|d| pairs. Hence the joint (a,d) support has Q² points, not a Cartesian product of the two marginal supports. This is the actual parity gluing; the two green measurements are not assumed to be interchangeable.

## Exact loss under clipping
Suppose a raw channel has admissible range 0,…,M−1 and calibration 0≤black<white<M. The source code uses
c(x)=min(max(x−black,0),white−black).
For a recorded clipped array with z zero values and t values at the upper cap, the number of admissible original arrays is exactly
(black+1)^z (M−white)^t.
All intermediate values have exactly one preimage. If unrestricted values in the stated raw alphabet are possible, a fixed conditional lossless supplemental index costs at least ceil(log₂ of this fiber size); mixed radix attains it, given the calibration and clipped tape. For a uniform input over the fiber, the entropy is the log before ceiling. This separates reversible color lifting from irreversible calibration. Per-site calibrated black levels can be handled by a product of the corresponding factors. Known physical restrictions may shrink the fiber; no claim about frequencies on the actual samples.

## Independent uniform-green case: exact marginal tax, not “noise independence”
For independent uniform x,y the pair (a,d) has entropy 2 log₂Q. The marginal histograms give exact H(a)=−Σ (N_a/Q²)log₂(N_a/Q²) and H(d)=−Σ ((Q−|d|)/Q²)log₂((Q−|d|)/Q²). The surcharge for separately entropy-coding the two transformed symbols instead of a joint code is I(a;d)=H(a)+H(d)−2log₂Q. It is nonnegative and asymptotically
I(a;d)→1/ln 2−1≈0.442695 bits per green pair.
Indeed the normalized triangular difference distribution has differential entropy 1/2 natural units on [−1,1]; the normalized midpoint has the same triangular shape compressed in width by factor2, differential entropy 1/2−ln2. Riemann summation gives the two discrete entropies after subtracting log₂Q, with the continuous function u log u extending by zero at the boundary. Thus even independent green noise acquires marginal dependence after the reversible diamond lift. There is no universal theorem that this transformation saves marginal entropy.

## Verification
Every green pair for Q=2,…,128 checked by the inverse and both marginal formulas (sum Q²=707263 checks). Uniform entropy tax at Q=256 is computed directly by its histograms, not an image measurement. The archived two crop estimates on decorrelated Bayer+MED average to about 6.42 and 6.715 bpp, respectively, which exceed their separated per-channel MED estimates 6.26 and 6.60. Thus that specific comparison does not support the claim that adding decorrelation improved these two Bayer estimates. The archived source also hardcodes channel label order rather than applying the camera's raw pattern; the four parity classes exist regardless of color assignment. Its tic_size function extracts a size without validating a byte-perfect roundtrip in that script. These are limitations of the evidence, not proof that the raw-derived RGB benchmark sizes are false.

Three archive structures: the marker-loss fiber at S350, the unsigned lifting correction at S1, and the hidden diagonal period at S2b. The [period-four scalar–Gaussian gluing](https://github.com/eliottcassidy2000/each-problem/commit/f78e68f847546218cd71ea4df081f244fdf3f895) has a distinct index-two seam; both require keeping the actual parity label before splitting. No sensor-model universality or new benchmark claimed.
