# A third-phase readout recovers the anchored correction law on a short arc

The [pair-flux obstruction](https://github.com/eliottcassidy2000/each-problem/commit/d866f4e57e5249e3154a58c4aea7131d38fe85bb) recovers only a difference law. The [pinned Plasma half-period support bound](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/conditional_starts.tex#L1230-L1291) lets a third-phase read resolve this ambiguity: for both-positive-cost clocks, or a target that misses one, the correction law nu is supported in [0,h] with h<P/2. Its prescribed anchor is min supp nu=0 (the source terminal support contains the unit mark). Choose any fixed 0<delta<P/2-h.

## Observe a literal three-window statistic

For the periodic profile set
```
f_delta(z) = nu((z,z+delta])/delta
           = [(ln 2) int_z^(z+delta) Omega(u)du - (Omega(z+delta)-Omega(z))]
             /(P (ln 2) delta).
```
This is the nonnegative correction part of the finite flux, taken before squaring. It has integral one in dz, and is continuous since nu is atomless. Its single real lift is the convolution of nu on [0,h] with the uniform law on [-delta,0]; that lift has support in [-delta,h]. Let
```
B_delta(s,t) = int_0^P f_delta(z) f_delta(z+s) f_delta(z+t) dz
```
with periodic arguments. Knowing this statistic on s=omega*j,t=omega*k for all integer j,k gives the full torus function by continuity and density. This uses two named shifts jointly, not separate energy observations. On the real lift, the joint differences of three independent samples belong to [-(h+delta),h+delta]^2, strictly inside the principal square. The torus statistic is the density of those differences reduced modulo P, so unwrapping it in that square exactly recovers the real difference law. No interpolation across the wrap is necessary.

## Why three differences suffice, even with Fourier zeros

For a compactly supported real probability lambda, the characteristic function of (X_2-X_1,X_3-X_1) is phi(s)phi(t)phi(-s-t) with phi the characteristic function of lambda. If two such laws give the same triple-difference law, their characteristic functions have equal moduli by putting one argument zero. Both are nonvanishing near the origin. There the ratio A has modulus one and A(s+t)=A(s)A(t) whenever all arguments are in a small interval. Continuity and A(0)=1 imply A(s)=exp(i c s) on that interval (use a continuous local argument and the additive equation). The two characteristic functions are entire by compact support, so the translation identity extends everywhere. Thus the triple-difference law determines the real lift up to translation without needing any nonvanishing hypothesis away from zero. Fix the translation by the known left support endpoint -delta. Finally undo convolution by dividing by the box characteristic function near zero, where it is nonzero, and use the same analytic continuation on the compactly supported nu.

This determines the exact anchored correction law and hence the profile, which in principle determines tie masses at named clock shifts. It is not a finite noisy decoder or an exclusion of ties at any particular shift. For clocks whose support is only known to fit in one full period, the analogous **line** triple statistic of the marked lift has the same uniqueness but ordinary circle triples can alias and the unwrapping proof does not apply. The source already recovers the correction law from the full marked profile; this result gives a different, translation-invariant third-order observer followed by the physical anchor.
