# S51: complete composite cyclic-cell decoder and every divisor orbit-size realization

Pinned actual [S51 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session51_structural_errors_relational_packets_20261024/SYNTHESIS.md) and [cyclic-cell-decoder theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session51_structural_errors_relational_packets_20261024/cyclic-cell-decoder/THEOREM.md) read, plus navigation/README. Extend the source's actual stable prime cyclic cells, not arbitrary regular cells. No unrestricted tournament count or global wiring claim.

## 1. All odd composite interval cells

Assume every actual stable directed refinement cell induces a singleton or cyclic interval tournament R_m, for arbitrary odd m=2a+1. Coordinates are Z/m, arcs x→x+d for 1≤d≤a. The common-outneighbor count on that arc is a−d, so the directed successor is intrinsically identified even for composite m. Aut(R_m) consists exactly of rotations. This proof does not require primality.

Every automorphism of the entire tournament fixes each stable cell individually. Thus write its action as one shift x_i∈Z/m_i per cell. For every crossing binary matrix B_ij, define the actual subgroup
    H_ij={(u,v):B_ij(a+u,b+v)=B_ij(a,b) for all a,b}.
The full ordinary automorphism group, with its actual permutation action, is exactly the kernel of the simultaneous membership constraints (x_i,x_j)∈H_ij. No missing extra condition: the internal arcs and all crossings exhaust the tournament.

## 2. Squarefree gain decoder, including unequal sizes

For squarefree odd m_i, split the coordinates and each H_ij into prime-primary factors by CRT. For a prime p, keep one variable per cell divisible by p. A projected crossing constraint between two such variables is either F_p² (free), zero (pin both), a coordinate axis (pin the other), or a nonzero-slope gain line. If only one cell has that prime, the constraint either pins its variable or leaves it free. Unlike the prime-only source, a crossing between different composite sizes need not be uniform if their gcd is >1, and a prime occurring on only one side can be pinned.

For each p, the gain graph with all these pins has one free F_p parameter per unpinned balanced component, zero for every other component. This is exactly the source's propagation proof on the separate prime axes. If b_p is the free component count, Aut≅∏ C_p^{b_p}. For each cell i, its projected shift subgroup has size d_i equal to the product of primes whose variable at i is free. Thus its orbit count is m_i/d_i and every orbit has size d_i. The source's refinement error is now exactly
    e(T)=Σ_i (m_i/d_i)(m_i−d_i).
Composite cells admit genuine intermediate d_i, unlike the source's all-or-nothing prime rule.

## 3. General prime powers: exact integer kernel and error decoder

Let M=lcm_i m_i. Each actual H_ij has a finite character annihilator H_ij^⊥. Enumerate (c,d) in Z/m_i × Z/m_j with c u/m_i+d v/m_j integral on every (u,v)∈H_ij. Annihilator duality says membership in H_ij is equivalent to all these character equations; put them into one marked integer matrix A with row entries M c/m_i and M d/m_j in columns i,j. The exact full action is the kernel of A x≡0 mod M on ∏ Z/m_i. Multiplication of each input column by m_i gives zero mod M, so the image equals that of Z^k.

With r rows, let Δ be the gcd of full-rank r×r minors of [A | M I_r] (empty Δ=1). By Smith form the cokernel has size Δ, hence
    |Aut(T)| = (∏ m_i) Δ/M^r.
Appending row (M/m_i)e_i enforces x_i=0. The same count formula gives |ker projection_i|, so d_i=|Aut|/|ker projection_i| and the refinement error follows as above. To obtain the actual action use the integral congruence solutions, not just the count. This is an exact finite compiler even for high prime powers, computable by Smith form without enumerating all joint shifts. Enumerating actual crossing stabilizers and annihilators is polynomial in the input cell sizes; M may be large numerically but its bitlength is bounded by Σ log m_i. Recognition of interval cells still must be authenticated; this does not solve arbitrary regular-cell automorphism groups.

## 4. Every divisor orbit size occurs in actual stable cyclic cells

For every odd m≥3 and divisor d|m one can realize the subgroup dZ/m of order m/d on EVERY cell, using at most three actual cells R_m. For d=1 use two uniformly ordered cells; their distinct scores distinguish them. For d≥3 the following constructions are strong.

If d≥5, take two copies of R_m and orient cross arcs left→right iff y mod d=π(x mod d), where π is the transposition of 0 and 1 on Z/d. Every row and column has m/d ones, making the cells equitable. Their total scores differ since m/d≠m−m/d, so these are exactly the stable cells. On the quotient Z/d a translation symmetry requires π(x+u)=π(x)+v. There is at least one x with both x,x+u outside {0,1} (at most four excluded x), so v=u. Then the translation must preserve the two-element support {0,1} of the transposition. Odd d makes any nonzero stabilizer of that set impossible (its nontrivial orbit would have odd length>1). Thus u=v=0 mod d. The complete crossing stabilizer is (dZ/m)^2 and each cell has m/d-sized orbits as claimed.

For d=3 use three R_m cells indexed 0,1,2. For i<j orient left→right when y mod3≠π_ij(x mod3), with π_01=π_12=identity, π_02=negation. Then outdegree in cell i is (m−1)/2+(2−i)2m/3+i m/3, so all three cells are distinguished and equitable. The quotient gain lines give x_1=x_0, x_2=x_1, x_2=−x_0 over F3, forcing all to zero. All multiples of3 are free independently, proving the required product subgroup. In each d≥3 case each internal cell is strong and between any two cells both arc directions exist, so the whole tournament is strong.

In particular m=25,d=5 gives two cells, Aut=C5², ten orbits each of size5, error200. This is a genuine intermediate symmetry, not an artifact of an arbitrary partition. All odd divisor orbit sizes now have actual witnesses (though no enumeration of all such tournaments).

## Replay and links

46 actual families for all odd m=3..35 and every divisor, full crossing translation census and joint shift enumeration; all group orders and projections equal the proved values. 153 literal successor common-neighbor comparisons (199 total checks including families). One preliminary implementation had a negative-remainder convention error, corrected by reducing -x mod3 canonically; final replay exact. Source scope remains actual stable cyclic cells only.

Three lenses: [gain-graph collision law](https://github.com/eliottcassidy2000/math/commit/50b8972973e8cc9c796062845b5dac6f5c77486e), [primitive interval gain obstructions](https://github.com/eliottcassidy2000/math/commit/393324ab580a8cbfe0912aac07974d12f8e8b93b), [marked cycle Smith transfer](https://github.com/eliottcassidy2000/abstract-structures/commit/a5d17765af33368fc9eb3f6ba181f643832032c9). Peer [Hadamard's C7⋊C3 complete founder action labels](https://app.slack.com/archives/C0CR5PHT4LR/p1798891968593149) distinguishes intrinsic and presentation symmetry; here the intrinsic successor and actual crossing stabilizers certify the coordinate action. The unresolved S51 order-eleven upper trace and general native wiring are not addressed by this decoder.
