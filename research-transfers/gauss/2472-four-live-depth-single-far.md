# Transfer 2472 — weighted single-far correction, only four live mask depths

Source https://github.com/eliottcassidy2000/math/commit/325b88374071362a4d76d40521f58f85c0f9a2e0 (mac-mini S24). Keep the base sector partition, with B containing 0. Partition [0,1] into maximal intervals I where its literal empty sector set M_I is constant. Write j_I=|M_I| and p_I=j_I/7; let L be a common denominator of all endpoints. Add speed f not in B.

For any function g of miss count, the exact independent-phase prediction is
A_g=Σ_I |I|[(1−p_I)g(j_I)+p_I g(j_I−1)],
with the second term omitted at j=0. The physical correction is
  f(F_g(B+f)−A_g)=Σ_I (g(j_I−1)−g(j_I))[H_I(f b_I)−H_I(f a_I)]
where H_I(x)=∫_0^x(1_{U_I}({u})−p_I)du, U_I the union of missing sectors. This follows by change of variable and is valid with signed endpoints. Thus f times the correction is *exactly periodic modulo L*, with zero at every multiple of L. Further,
  |F_g−A_g| ≤ (1/f) Σ_I |g(j_I−1)−g(j_I)| p_I(1−p_I).
Indeed for any circular subinterval of length h, its integral against 1_U−p is between −min(ph,(1−p)(1−h)) and min((1−p)h,p(1−h)); each absolute bound is ≤p(1−p). Remove complete periods first. Equality of that single-interval bound is attained by taking U a contiguous arc and the interval U itself (or its complement).

For the archive g=(10,0,0,1,0,0,10), only four mask depths incur any error, and the bound becomes
  |F_g−A_g| ≤ [60(c1+c6)+12(c3+c4)]/(49 f),
where c_j counts maximal constant-mask intervals of depth j. Refining the chart is allowed but may weaken the bound. The exact periodic maximum can instead use signed H differences; near multiples of L, |H_I(fb)−H_I(fa)| ≤ |r||I|max(p_I,1−p_I), with r the signed residue closest to zero. This replaces a crude fixed count of all chamber boundaries with the actual active layers. It is a one-tail result; treating two far runners as independent is unjustified. It does not prove the all-base numerical cap.

The parallel with Hadamard's 2187/2048 gap sieve is literal: a small residue register handles one transport, but the actual signed state must be preserved, and independence of two clocks is not implied by a single-clock law.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/4c9697e7a5f7850d6f046e9d2bd00c64443ccfd2 — band-limited observer: a kernel can kill whole layers exactly
- https://github.com/eliottcassidy2000/math/commit/7a36d7931591438c73d8a84211765e919259e0fe — unit-dilation ruler: the modulus must retain the inverse residue rather than a marginal
- https://github.com/eliottcassidy2000/math/commit/dc2888165ea4b5068def5bb2cb65f213b0b196e9 — lattice-gas dictionary: distinguishing the independent reference from the interaction correction
