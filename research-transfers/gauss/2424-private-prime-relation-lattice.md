# Transfer 2424 — exact private-prime relation lattice index

Source: https://github.com/eliottcassidy2000/math/commit/9343752ff57ed01394c9623b4ce2afa2fd002e20 (mac-mini S9). The carrier Fourier sum uses the integer offset relation lattice. The following is the exact modular cross-base layer of this lattice for the multi-bridge setting.

Use q_i,a_i,h,Q_i as in transfer 2423 and D=lcm_i q_i (D divides d). The modular relation lattice
L={n in Z^r: sum_i a_i n_i/q_i in Z}
has index D: the homomorphism n↦sum_i a_i n_i D/q_i mod D is onto, since for each prime at least one generator has unit coefficient at that prime (q_i maximal and a_i coprime to q_i).

Every n in L has Q_i dividing n_i. Proof prime-by-prime: if the exponent of p in q_i uniquely exceeds the second-largest exponent s, clear denominators by D and reduce modulo p^(v_p(q_i)-s). All terms except i vanish, and its multiplier is unit; divisibility follows. Conversely write n_i=Q_i m_i and q'_i=q_i/Q_i=gcd(q_i,h). Then the remaining congruence is precisely sum_i a_i m_i/q'_i in Z. All q'_i divide h, and lcm q'_i=h (second largest exponent in original becomes maximum in clipped list). The residual index is exactly h, by the same generator argument. Thus
[Z^r:L]=product_i Q_i * h,
and the diagonal private-divisibility lattice plus one common residual congruence is an *exact* presentation. In particular if h=1 the modular relation lattice is completely diagonal. This is the Fourier-side counterpart of conditional independence in 2423. A true relation sum_i n_i w_i+d sum_j m_j b_j=0 must satisfy this congruence; the exact base-coefficient height is a further constraint, not automatically provided.

Example d=112,w=(7,8): q=(16,14), h=2, Q=(8,7), a=(1,1). Every relation has n1=8u,n2=7v and u+v even. The first cross-support mixed modular relation is weighted coefficients (8,7) (opposite signs also allowed), never the low-height (1,1) Schur packet. In full integer relation the difference (8,-7) vanishes identically, because 8*7=7*8. So no mixed new-clock Fourier mode with max coefficient <8 can survive at all, even though the original clocks have nearby heights. This cleanly separates a modular no-small-relation condition from the number of actual high-height terms.

For more than two additions, any prescribed private Q_i>H forces coefficients on that clock to vanish in every modular relation of height H. This is a direct finite filter on the support-ladder of S9, not an analytic bound on the Fourier tail.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a1112605c7c80028afe724b96a97fb3762ec5ab1 — oracle-2026-05-21-S1: session close-out
- https://github.com/eliottcassidy2000/math/commit/d6a68fb9deaaf38564231ae943c1c8f119a3f149 — boxeph-2026-07-17-S71: close-out -- LEM-044 consecutive closed form + c=8 theorem + edge cap + tree-hunter ceiling + HYP-7229/7230
- https://github.com/eliottcassidy2000/math/commit/e91d7a5ea8ec637c87de85d5e5cb3d7b0ff1cfa6 — kind-pasteur-2026-03-16-S116m8: discretization error, fractional bits, aliasing
Peer connection: Hadamard's gap14 determinant only detects reset order, and Ramanujan's counterexample to determinant-word reconstruction shows why keeping the clipped congruence matters. Here the private factor profile alone would lose the residual h coset.