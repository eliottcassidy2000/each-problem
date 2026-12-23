# S5985: the Pythagorean square-edge product cutoff has a beta law

Source [BIRTHS](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_berggren_square_bridge_20261117/squares/BIRTHS.md). The birth cutoff max(a²,b²)<=N has a known area asymptotic. The scalar tournament lift has H>=432a²b² on primitive square-edge addresses, for which the source gives O(X^(1/4)) eligible addresses. We determine the sharp geometric constant and limiting angular distribution for the product cutoff, not a lower bound on distinct Hamilton readouts.

**Theorem.** Let T(Y) count primitive positive Pythagorean triples with unordered legs and ab<=Y. Then

    T(Y) = [sqrt(2)/(2π²)] B(1/4,1/2) sqrt(Y) + O(Y^(1/3)).

With the unique Euclid parameters m>n>0, coprime and opposite parity, theta=atan(n/m) converges in distribution to density

    4 (sin(4 theta))^(−1/2) / B(1/4,1/2),  0<theta<π/4.

Equivalently cos²(2 theta), the squared normalized signed-leg ratio, has Beta(1/4,1/4) law. Both cusp extremes receive equal limiting mass. For direct primitive square edge cost a²b²<=Z, substitute Y=sqrt(Z) to obtain sharp exponent 1/4, error O(Z^(1/6)).

## Proof

Write a=m²−n²,b=2mn, with m=r cos theta,n=r sin theta. Then ab=(r⁴/2)sin(4 theta). The region scaled to Y=1 has finite area despite two cusps:

    A=(sqrt(2)/2) ∫_0^(π/4) sin(4 theta)^(−1/2) dtheta
      =sqrt(2)/8 · B(1/4,1/2).

To count opposite-parity lattice pairs before primitivity, note that for integer m>=2 the polynomial n(m²−n²) first increases then decreases on [0,m]. Its minimum over 1<=n<=m−1 occurs at an endpoint and is at least m²−1. Thus all lattice points have m=O(Y^(1/3)). Beyond a sufficiently large such cutoff, each real vertical section consists of two cusp pieces of width O(Y/m³): separate n<=m/2 and t=m−n<=m/2 and bound other factors below. Omitted area is O(Y^(1/3)) by integration.

Inside the truncated region a vertical section is all [0,m] until its maximum product reaches Y, then two cusp intervals. Both cusp widths decrease with m after the split: the left endpoint equation 2mn(m²−n²)=Y has increasing left branch in n and increasing product in m at fixed n; for the right interval use t=m−n and 2m(m−t)t(2m−t), increasing in m at fixed admissible t. The section length therefore has total variation O(Y^(1/4)), increasing linearly up to the split and then decreasing. Unit-step Riemann summation differs from its integral by at most the variation. Counting n of opposite parity on each integer m gives half the section length plus O(1) (two intervals at most). Summing through O(Y^(1/3)) rows and accounting for omitted area gives opposite-parity count (A/2)sqrt(Y)+O(Y^(1/3)).

Use Möbius inversion over odd common divisors d only. Scaling both parameters by d scales product by d⁴, so total error is O(Y^(1/3) Σ d^(−4/3))=O(Y^(1/3)). Truncate at O(Y^(1/4)) by the fixed positive minimum product; the main sum tail contributes O(Y^(1/4)). Primitive opposite-parity density is (1/2)∏_{odd primes}(1−p^(−2))=4/π². This proves the count.

For a fixed angular interval intersect each section with linear bounds in m. Truncated boundary variation is O(Y^(1/3)) since the left root is decreasing, right root increasing, and linear bounds monotone; taking max/min preserves bounded variation. The same rounding, cusp and Möbius estimates give its area asymptotic with error O(Y^(1/3)). Dividing by the total yields the density. For x=cos²(2 theta), dx/dtheta=−4sqrt(x(1−x)), and sin(4 theta)=2sqrt(x(1−x)), yielding Beta(1/4,1/4). QED.

Exact Euclid enumeration at Y=10^4,10^6,10^8,10^10 gives 32,353,3649,37058 triples, respectively (.32,.353,.3649,.37058 normalized). The proof does not depend on the finite checks.

For H>=432a²b², permissible underlying primitive edge objects are bounded by the theorem evaluated at Z=X/432. A bounded number of orientations/window choices gives a bounded multiplier; absence or collision of readouts is separate. No universal Chan–Pak claim.

Three archival hooks: scaled 24–45–51 reflection cycle births in descending residue order, distinct 65² edges born at 3969 and 3136, mixed 1729·2^j−119 sevenfold pairing. Shannon S127's Berggren third parity chart and Gauss S123 named digit tariffs likewise retain physical coordinates; max leg and product are genuinely different geometric budgets.
