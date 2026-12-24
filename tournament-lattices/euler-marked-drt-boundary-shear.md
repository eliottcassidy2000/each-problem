# The change of vertex is a critical-group translation with a named shear

Use the notation of the [split boundary lines](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9). Set s_i=e_i−1/n, u=[Lh s_i] and v_i=[h s_i] in D(L), where h≡1 mod n and h≡0 mod m. The first generator u is independent of i. Write κ_i for the critical-group summand obtained by pairing against the converse boundary span at i. For i≠j put d=e_j−e_i. Then the exact transition is

    v_j = v_i + κ_i(h[d]) + b_ij u,
    b_ij = (h²/m)(L_ii − L_ji) mod n.

Here [d] is the class in K(L). Indeed v_j−v_i=[hd] belongs to Λ/LΛ and projects to h[d]. Thus subtracting κ_i(h[d]) gives a unique multiple b of u. Pair it against the left-side generator [h s_i]. Its pairing with u is −1/n; it pairs trivially with the critical summand by construction. Since L⁻¹=Lᵀ/(nm) on the zero-sum space, the pairing of [h s_i] with [hd] equals h²(L_ji−L_ii)/(nm). Multiplying by −n gives the formula above. The factor h²/m is integral and equals m⁻¹ mod n, so this is independent of the chosen CRT representative.

For the out-Laplacian L=D_out−A and a doubly regular tournament, L_ii=2m−1. Accordingly b_ij=2 if j→i, and b_ij=2−m⁻¹=−2 mod n if i→j, because 4m=n+1. Thus the extra coefficient is just **±2 read from the arc between the two marks**, in addition to the projected critical class. In particular the named critical class gives the transition modulo u; it should not silently be substituted for the full transition with the chosen split.

One can track the changing critical-group complement too. For k∈K(L), let x=κ_i(k), and on the converse write d̂=[hd]∈D(Lᵀ), using the same integral vertex difference. Then κ_j(k)=x+n⟨d̂,x⟩u, with the coefficient read mod n: x already annihilates the fixed left line, and adding this shear cancels its pairing against the new left generator v_j^T=v_i^T+d̂. This is a change-of-mark formula, not a claim of a canonical global complement.

Archive parallels: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [normalized flip cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3), and [zero inclusion versus equal ranks](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9) all distinguish a named transition from its coarse group or dimension.