# Cyclic symmetry constrains Euler divisibility, not positivity

Transfer 369, [KPS S51 synthesis](https://github.com/eliottcassidy2000/math/commit/8ada0357b6ebab5df6f4f41372088e3daf7aa1ee). It records Paley11 dimensions and the later β5=5, β6=15 profile, while describing χ(T_p)=p as a theorem for the first primes. Paley3 itself has χ=0 (one circle), so the assertion for p=3 is not correct. No unrestricted Paley Euler formula is established here.

For a circulant tournament on n vertices in distinct paths, translate each root to 0. Forbidden rows split by the first vertex, because deleting the first vertex always gives an allowed face. Each rooted forbidden constraint block is identical. Thus Ω_d is a free module over the group algebra of the cyclic group, of rank a_d (the nullity in one rooted block). In particular χ(T)=n Σ(-1)^d a_d, over EVERY field, hence divisibility by n, not sign control. If characteristic does not divide n and the field splits t^n−1, every Fourier mode has this same alternating chain rank sum. The differential does not have constant symbol in general because the first-face deletion legitimately changes root; this agrees with [the earlier rooted constraint split](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb).

Exact enumeration of all signed connection sets at odd n=3,5,7,9 (2,4,8,16 boards) gives χ/n distribution over F2:
 n3: 0×2
 n5: 0×4
 n7: 0×6, 1×2
 n9: 0×10, −1×6.

A specific negative founder C on Z/9 has steps {1,5,6,7}. Its Ω rank per root is (1,4,12,30,57,74,63,33,7). Its full Betti profile (1,0,0,0,0,10,0,0,0) agrees over F2,F3,F5,F101, giving χ=−9. Thus the claimed analogy with positive Euler field size does not extend to even all regular cyclic tournaments.

All nine characters computed over F19 (roots z in {1,4,5,6,7,9,11,16,17}) give identical Ω ranks; H5 trivial-character dimension2 and every other character dimension1, while H0 exists only at trivial. Thus on this bank the full group-algebra alternating character is minus one regular representation; the formula does not require all boundary ranks or individual Betti dimensions to match. The archived Paley11 profile instead has the extra trivial ranks in degrees5 and6 canceling in the Euler alternating sum. The [peer's signed-circulant Fourier law](https://github.com/eliottcassidy2000/each-problem/commit/efdc3ff0d70f5fa469ee956ca693a2003784bf8d) likewise distinguishes an eigenspace average from individual modes.

Replay: represent each path by its root-0 tuple. For each vertex deletion normalize the face by its new root; insert coefficient (−1)^i z^(new root) in the corresponding row. Count raw and forbidden ranks J, then β_d=A_d−R_d−R_(d+1)+J_(d+1), including H0=A0−R1+J1. This is a distinct-path result, no asserted regular-path or all-prime homology formula.
