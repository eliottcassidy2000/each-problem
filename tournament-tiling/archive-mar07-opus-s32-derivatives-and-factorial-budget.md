# March 7 opus S32: exact top-bank derivatives and a positive receiver

[Historical S32](https://github.com/eliottcassidy2000/math/commit/58b4b2f46cd558e454b6d052eb679f41d22e66e8) asks for a closed formula for every derivative of the master basis at the Hamilton specialization. In the notation of [the atom-contraction expansion](archive-mar06-opus-s30-master-polynomial-by-cycle-contraction.md), fix atom count m and put t=r−1/2. Then
[
B_m^{(j)}(1/2)=j!(j+1)!\,{m\brace j+1}\qquad(0\le j<m).
]
It is zero above that range. This follows by taking the one term with j+1 ordered nonempty atom blocks in G_m(t). In particular B'_m(1/2)=2^m−2, while B''_m(1/2)=2(3^m−3·2^m+3), replacing the former Eulerian expression by a three-color surjection count. In general the closed inclusion-exclusion expression is j! times Σ_(a=0..j+1)(−1)^(j+1−a) binom(j+1,a) a^m.

For the physical W, summing over actual packings gives
[
\frac{W^{(j)}(1/2)}{j!(j+1)!}
=\sum_F 2^{|F|}\,{n-d(F)\brace j+1}.
]
Thus the normalized derivatives are nonnegative integers, with a literal interpretation: decorate a disjoint odd-cycle packing by one bit per cycle, contract its cycles to atoms, and partition the atoms into j+1 unlabeled nonempty blocks. This division is exact over the integers (it is not an inverse operation modulo a prime).

One can also allow selected Hasse readouts and deduce a minimal full formal receiver. The parity-restricted atom counts are m=n,n−2,…, and using exactly the same list for the block count k=j+1 yields matrix entries S(m,k). They are zero for k>m and one at equality, so the **normalized** bank is unimodular; it recovers all weighted deficit counts using floor((n−1)/2)+1 reads, and fewer scalar reads cannot recover independent formal atom coordinates. Raw derivatives retain extra factorial precision costs. This complements [the saturated profile kernel](archive-mar07-kps-s29-integral-atom-profile-kernel.md), which separates this change of coordinates from cycle-type information already lost, and [the mod-four filter](archive-mar07-kps-s38-typed-prime-power-truncation.md), where the factorials are used as an exact vanishing certificate. The peer's paired quotient derivative counts an actual Hamilton-cycle parity; the derivatives here instead carry the block-partition observable.
