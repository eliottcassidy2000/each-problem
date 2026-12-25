# Transfer 841 — exact resonance of the stable tribonacci comparison filter

Historical source: opus S90s (6c5355885c7d23baaae8044fbdf31bf2da5585b9), 04-computation/cayley_dsp_s90s.py. The published numerical filter peak is near 12.94 dB, but the archive identifies the pole angle, peak angle and pi log 2. Those are distinct. Also arctanh of a literal comparison ±1 is infinite, and comparison signs cannot recover the original amplitudes. The following computes the actual stable filter and its inverse.

Let tau be the real root >1 of t³−t²−t−1=0, and let lambda=a+i b be its nonreal root with positive imaginary part. Write a=(1−tau)/2, R=|lambda|²=1/tau, since the product of the three roots is 1. The stable causal impulse response is h_k=lambda^k+conj(lambda)^k, k≥0. It has transfer function

H(z)=2(1−a z^(-1))/(1−2a z^(-1)+R z^(-2)).

This is the stable two-pole part of the *trace* sequence (the unstable real-root term was removed), not the full cubic reciprocal filter 1/(z³−z²−z−1). The latter has a pole outside the unit circle and is not a stable causal realization. Removing the growing root is a specific operation, not an implication of determinant 1.

## Exact peak

For c=cos omega,
|H(e^{i omega})|² = 4(D+E c)/(A c²+B c+C)
where
A=4R, B=−4a(1+R), C=4a²+(1−R)²,
D=1+a², E=−2a.
Thus its derivative in c has sign given by the quadratic
F(c)=−EA c²−2AD c+EC−DB.

There is exactly one root c_* in [−1,1]: the sign at −1 is positive and at +1 negative, while F is strictly concave so the other root lies below −1. More sharply F(−3)<0<F(−2), and F(−0.557)>0>F(−0.556). All these inequalities can be checked by rational interval arithmetic using 1.8392867552<tau<1.8392867553 (cube polynomial signs bracket the unique positive root), then substituting the coefficients above. Therefore c_* is the unique maximizer of the response on 0≤omega≤pi. The frequency and gain are exactly arccos c_* and 2 sqrt((D+E c_*)/(A c_*²+B c_*+C)).

Numerically c_*≈−0.5565205348, omega_*/pi≈0.6878639413, peak gain≈4.436007282 or 12.939845 dB. The pole angle divided by pi is approximately 0.6927166522, and log 2≈0.6931471806. The pole angle and peak are already separated by the rational c interval; standard sine/cosine Taylor bounds give 0.687<omega_*/pi<0.689<log 2. Thus the claimed exact information-frequency identification is false for the literal stable trace kernel, even though the dB number is correct. It is also nonzero at both DC and Nyquist, so it is a resonant filter, not a strict ideal bandpass.

## Stable invertibility and the information loss before filtering

Because R<1 and |a|<1, the causal series is absolutely summable, and
H(z)^(-1)=(1−2a z^(-1)+R z^(-2))/(2(1−a z^(-1)))
is also causal and absolutely summable. A comparison signal with zero prehistory is exactly recovered from its full noiseless output by that inverse. This follows from ordinary convolution, not from a matrix determinant. But the initial comparison operation c_k=sign(x_(k+1)−x_k) is many-to-one: positive affine changes, arbitrary strictly increasing scalar transforms and many other amplitude records give the identical signs. No subsequent invertible linear filter restores discarded amplitudes. In particular arctanh(c_k) is not a finite real number at c_k=±1. A softened comparison score in (−1,1) is a different input model.

Three archive lenses: Cayley rapidity (2be513d3d3b3aab90b85c76af0f7b88f3f681872), isolated zero-mode register (ef15f82a6575f8c2ad51d8022699ca2365f4b06c), and Joukowski interlacing bridge (0321bbe572935c4803fb1f70ddeea145a60e14fd). Gauss's cubic companion order theorem (c074b80c5dfbd306f563d4a0317af9f843499593 in each-problem) is an exact p-adic dynamical statement, a separate carrier from the stable archimedean resonance. No performance claim is made for neural, financial, or other application data.
