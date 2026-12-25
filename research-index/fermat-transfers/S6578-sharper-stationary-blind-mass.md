# S6578 — A sharper all-depth stationary blind-residue contraction

Source: [negative-cycle shadows and blind mass](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_negative_cycle_positive_shadows_20261202/README.md). **Proved in the source's fair parity stationary walk, not deterministic orbit mixing.** Let M_a=max_{r≡2 mod3} π_a(r), with π_a the stationary shortcut law. By the last-odd equation the other unit class has maximum M_a/2 and nonunits have mass zero. The source used M_a≤(4/7)M_(a−1). An exact two-layer coefficient calculation improves it to
    M_a ≤ (23285/87381) M_(a−2)  (a≥3),
and one layer to 11/21 for a≥2. In fact a five-layer certificate gives M_a≤(509/1000)^5 M_(a−5) for a≥6. Thus the blind mass b_a=π_a(−1/2)≤M_a/2 is O((0.509)^a), compared with the old O((4/7)^a). The inherited lower bound remains (1/3)2^(−(a−1)); the exact asymptotic exponent is still open.

Proof: to bound b levels at once, initialize the test vector g on Z/3 by g(0)=0,g(1)=1/2,g(2)=1, so π_(a−b)(r)≤M_(a−b)g(r mod3). Apply b steps of the positive last-odd transfer, with phase lengths 2·3^i at the i-th lift from 3^i to 3^(i+1). The result depends only on r mod3^(b+1). Maximize its value over r≡2 mod3. With integer numerator vector A=(0,1,2), denominator Q=2, modulus P=3, the exact update is
    A'_r=Σ_{1≤j≤2P : 2^j r≡1 mod3} 2^(2P−j) A_(((2^j r mod3P)−1)/3),
    Q'=Q(2^(2P)−1).
The argument is nonnegative in 0,…,P−1; all operations are exact. For b=1 the maximum numerator 66 at r=8 over 126 gives 11/21. For b=2 the maximum numerator 8801730 at r=26 over 33030018 reduces to 23285/87381. Iterating to b=5 gives a maximum at r=728 with ratio about .034006137723 < (509/1000)^5 (verified exact integer cross multiplication). All maxima occur at −1 in these finite transfers, not asserted for all b. No assumption of independence between the lower-level arguments is made; the inequality uses the entire chained positive transfer. Remainder depths use the one-step bound, giving the exponential estimate. The recurrence itself is reproduced below.

    A=[0n,1n,2n]; Q=2n; P=3
    repeat b times:
      N=3*P; L=2*P; vector V of N zeros
      for r=0..N-1:
        z=r
        for j=1..L:
          z=(2*z)%N
          if z%3==1: V[r]+=2^(L-j)*A[(z-1)/3]
      Q*=2^L-1; A=V;P=N
    max = max(A[r] for r=2,5,...,P-1)
All powers and entries are BigInt. This sharpens a finite marginal used in the modular entropy analogy, not the existence of an escape orbit.
