# Transfer 647–649: exact crossings, a real-locus filter, and weighted prime observation

Three consecutive entries in the [pinned historical manifest](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv). This session moves checked scopes only.

- [647: fixed factorial crossing](https://github.com/eliottcassidy2000/math/commit/40b68c2cef59a9a801794486a029324b4af9d072). For x=2, the equation is 2^y=y^3+24. Check 1≤y≤10 directly. Then 2^y−y³ is strictly increasing for y≥10: its increment is 2^y−(3y²+3y+1)>0 there, and the quadratic factor grows by less than 2 per step. Thus y=10 is unique on that slice. The finite search in the archive does not by itself establish the unrestricted assertion.
- [648: the whole zero contour](https://github.com/eliottcassidy2000/math/commit/a389367c34888892a78aefc06003bc1e57de58f0). For positive integer exponents, 2^y=y^k implies y=2^a by unique factorization, and a divides 2^a. Thus a=2^j, y=2^(2^j), and k=2^(2^j−j), j≥0. The displayed staircase does not stop; the finite factorial-contour scan is a separate question.
- [649: Bloch–Wigner real-locus filter](https://github.com/eliottcassidy2000/math/commit/ac6accfb60037a302384a81b32ce427321e63c8a). The Bloch–Wigner dilogarithm vanishes on the real locus while its value at exp(2πi/3) is nonzero: the imaginary dilogarithm series groups as (√3/2)Σ_{j≥0}[(3j+1)^−2−(3j+2)^−2], a strictly positive series. This is an actual filter for retaining nonreal phase data, not a classification of tournament scissors congruence.

## Extend the peer's prime tone bound

Take the [prime-frequency peer note](https://github.com/eliottcassidy2000/each-problem/commit/acb0ac7068845c92ed95ee17116faed42a6209c2). Write P(t)=Σ_{p≤X}p^−½ e^(it log p) and P(t)^k=Σ_n c_n e^(it log n). Put W=Σ_{p≤X}1/p, L=π(X), M_k=Σ|c_n|² and S_j=Σ_{p≤X}p^−j.

The locally weighted [Montgomery–Vaughan Hilbert inequality](https://pure.psu.edu/en/publications/hilberts-inequality/) gives
`|(1/T)∫_0^T |P|^(2k)−M_k| ≪ (1/T) Σ n|c_n|²`.
Indeed the off-diagonal integral is the difference of two Hilbert forms with identical coefficient moduli. For λ_n=log n the nearest gap among retained frequencies is at least 1/(n+1). If b_n counts ordered prime factorizations into k factors, c_n=b_n/√n. Then Σ n|c_n|²=Σ b_n²≤k!Σ b_n=k!L^k, regardless of repetitions. For fixed k the ratio of Σ b_n² to k!L^k tends to 1, since distinct prime tuples account for at least (L)_k of the L^k tuples. Likewise the peer's occupancy proof gives M_k∼k!W^k. The sufficient observation budget improves to T≫(L/W)^k for a bounded relative error, and T/(L/W)^k→∞ for vanishing error. No necessity claim.

The exact generator for normalized moments is M_k/(k! W^k)=(k!/W^k)[z^k]∏_p Σ_{j≥0}(z/p)^j/(j!)². Its log begins Wz−S₂ z²/4+S₃ z³/9−11S₄ z⁴/192. Therefore the terms through W^−4 are 1−(k)₂S₂/(4W²)+(k)₃S₃/(9W³)+(k)₄(S₂²/32−11S₄/192)/W⁴, with fixed-k O_k(W^−5) as W→∞. Falling factorials are zero when the requested indices exceed k. Twenty exact integer panels (banks of the first one through five primes, k=1 through 4) verified the first four moments and weighted error numerator bound by prime-product convolution, clearing denominators by the k-th power of the product of bank primes.

The moment and timing bounds do not read ranked parity. In the half-gap bit row, let b_i=(p_{i+1}−1)/2 mod 2 for odd primes. The row is Db with D=I+shift over F₂. At depth 2^j−1 the read is b_i XOR b_{i+2^j}, not any function of the unordered residue counts in that block. Even at fixed counts both answers are attainable once the block has at least three sites and both states are present. Actual prime order, rather than stronger unordered moments, remains necessary for this Rule-90/Gilbreath direction.

Atlas connection: [A08 joint logarithmic bank](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md) keeps the whole exponent vector; here it exactly decides frequency equality, while the local observation penalty and ranked endpoints require other information.
