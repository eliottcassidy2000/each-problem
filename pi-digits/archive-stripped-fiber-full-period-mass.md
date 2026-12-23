# Stripped decimal differences: least-period mass is explicit

[Source stripped-fibre theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_stripped_decimal_period_fibers/README.md). Suppose the sign test succeeds, with stripped period t, g=gcd(h,t), and c₀ completely zero lane cycles. Put n=h/g and L=nt. The exact number of lifts of least period t d, for each d|n, is

    Σ_(e|d) μ(d/e) (2^c₀)^e.

There are no other periods. Indeed the source counts period dividing te as 2^(c₀ gcd(h,te)/g)=2^(c₀e) for e|n, and any period must be a multiple of t and divide L. Thus the entire spectrum is precisely the primitive-word spectrum on an alphabet of size A=2^c₀.

There is also a direct marked model. Rotate the free bits by t-step translation; each of the c₀ groups of free h-lanes is one n-cycle, since t/g is coprime to n. Choose one named lane in each group and read the c₀ bits after each translation. This produces a literal A-letter word of length n. Forced lanes are already t-periodic, so the orbit length of this word under ordinary one-step rotation is exactly the multiplier of the lifted least period over t. Taking the orbit quotient, if desired, divides each least-period count by d, not by td.

For c₀>0 and n>1, the fraction of lifts failing to have full period L is at most Σ_(p|n) A^(−n(1−1/p)) ≤ ω(n)A^(−n/2). A lower bound is A^(−n(1−1/p_min)), from the single subgroup of shifts by n/p_min. For prime n the two bounds coincide. If c₀=0, the full family instead consists of its single t-periodic lift. The transition depends on a named free register, not the denominator alone. This is the cyclic counterpart of the 25-block square-sum parity fibres and the moving-coset defect count; it says nothing about existence of late π approximants.
