# Opus S2: convexity gives a one-node log-ratio certificate
Historical [Opus S2](https://github.com/eliottcassidy2000/math/commit/be4c4ed4f772dc931d5b742b6a6771176cf1d156) certifies the archive mass inequality M(6,2)>M(4,3) by log 2>9/13. The relation to the external unknown equation's larger argument remains separate.

For 0<t<1 set z=t², μ=1/3, σ²=4/45. Then arctanh(t)/t=∫_0^1 1/(1−z u²) du. For Y=u² uniform u∈[0,1], the exact reciprocal expansion about μ reads
  1/(1−zY) = 1/(1−zμ)+z(Y−μ)/(1−zμ)²+z²(Y−μ)²/[(1−zμ)²(1−zY)].
Integration kills the middle term. Since 1≤1/(1−zY)≤1/(1−z),
  2t[1/(1−z/3)+(4z²/45)/(1−z/3)²] ≤ log((1+t)/(1−t))
  ≤2t[1/(1−z/3)+(4z²/45)/((1−z/3)²(1−z))].
Both bounds are strict for t>0, rational for rational t. At t=1/3 the first term of this lower bound alone is exactly 9/13 (strict Jensen already certifies >). The variance correction is positive: 2t z² σ²/(1−z/3)² = 2/2535. Hence log2≥9/13+2/2535, and 26log2−18≥4/195>0. This directly certifies the desired ordering without retaining three ordinary Taylor terms. It is a different rational scheme, so does not contradict S402's minimal Taylor allocation.

This is a legitimate curvature-style identity for a reciprocal integral, unlike assuming the physical lonely-runner tent has a quadratic saddle. It connects the historical [S407 exact slopes](https://github.com/eliottcassidy2000/each-problem/commit/5d00d0092039ac1249fdfbd30f6a5a58eee750d5), the [S168 Farey weight](https://github.com/eliottcassidy2000/each-problem/commit/de807bf6665c31559d12ac40c73fb485df14a549), and [S163 formal log precision](https://github.com/eliottcassidy2000/each-problem/commit/c0d3a0aba30c1bdb0cc90ae03506055664721024). No claimed new result on uniform LRC.
