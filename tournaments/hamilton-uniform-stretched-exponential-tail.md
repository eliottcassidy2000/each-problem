# Uniform Hamilton fixed-deviation tail is stretched exponential, with explicit q~sqrt(n) moment range

Strengthens transfer 581 bf60adb9cadf390901fbf21e04f2d3bf27f58e76 without assuming deterministic Fourier bounds. Normalize Y=H/EH, U=Y−1, homogeneous Walsh part U_(2k) with variance e_k. The corrected forest expression gives
e_k=[z^k]((1+z)/(1−z))^(n−2k)/(n)_(2k).
For EVERY 1<=k<=floor((n−1)/2), evaluate coefficient bound at z=k/(2n)≤1/4, using log((1+z)/(1−z))≤3z. The numerator is at most (2n/k)^k exp(3k/2). The geometric mean of the largest 2k integers in 1,...,n is at least the geometric mean of all n, which is ≥n/e since log(n!)≥∫_1^n log x dx. Hence (n)_(2k)≥(n/e)^(2k) and
e_k≤(C/(kn))^k, C=2 exp(7/2).
This unified bound includes the high-degree shell and is not restricted to k≪n.

By Bonami hypercontractivity ||U_(2k)||_q≤(q−1)^k sqrt(e_k) for q≥2. Minkowski and the exact bound give
||U||_q ≤ Σ_{k>=1} [A(q−1)/sqrt(kn)]^k ≤ z/(1−z)
whenever z=A(q−1)/sqrt(n)<1, A=sqrt(C). In particular for 0<u≤1 and u sqrt(n)≥4A, choose q=1+u sqrt(n)/(4A), so ||U||_q≤u/(4−u)≤u/3. Markov then gives the explicit unconditional tail
Pr(|H/EH−1|≥u) ≤ 3^(−1−u sqrt(n)/(4A)).
For smaller u the bound is unnecessary; for fixed u>1 use u=1. The q~sqrt(n) allowed moment range is the main extra. It improves the prior superpolynomial result to stretched exponential in sqrt(n), more than enough for the log transformation on a fixed deviation event. It is NOT a sharp Gaussian large deviation bound or a statement about all deterministic tournaments.

One caveat: this uses hypercontractivity separately at each degree and a triangle inequality. It loses signs and cancellations between degrees, so a stronger tail with exponent of order n would require genuinely different information (e.g. concentration of degree-four and higher parts beyond generic Walsh hypercontractivity). The calibrated Gaussian central limit theorem remains compatible with this nonoptimal large-deviation tail. This does not bound extreme regular boards, prove a Hamilton maximum, or settle Chan–Pak.

Archive lenses: Fourier–Toeplitz dual session-log lines 47855–47865 at 6cb892f2cb39cf37057a0d2aaa992a4e45574c3f; degree-sensitive moments 0c76311af1051674bd37327f0042f53b247db033; reverse-Markov max-gap read 0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0.
