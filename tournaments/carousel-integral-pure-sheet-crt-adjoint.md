# Integral cyclic shift: CRT cokernel is dual to internal pure-sheet gluing

AI-assisted follow-up to [the cyclotomic order staircase](https://github.com/eliottcassidy2000/each-problem/commit/110255cf7afc7297d998094e1b5cc1849f918cd0) and the peer distinction between reduced generated order and sum-zero Fourier image. There are two distinct integral eigenvector questions, and their Smith groups differ.

Let n be odd, g=(x^n-1)/(x-1), R=Z[x]/g, R_d=Z[x]/Phi_d for d|n,d>1, O=direct sum R_d. Write Q_d=g/Phi_d, and let E:R->O be the reduced integral CRT evaluation. The physical rotation module Z^n is Z[x]/(x^n-1), with cyclic shift multiplication by x; its zero-sum lattice L is the ideal (x-1), isomorphic to R by b->(x-1)b. This holds over Z by monic division, not merely over Q.

The pure d-sheet sublattice L_d, consisting of integral vectors annihilated by Phi_d(rotation), is exactly the image of (x-1)Q_d R_d. Indeed Phi_d b divisible by g in Z[x] iff b divisible by Q_d, by cancellation in Z[x]; reduce the remaining coefficient polynomial modulo Phi_d. Thus internal gluing of all pure-sheet sublattices in L is represented by

    J: O -> R,  (b_d) -> sum Q_d b_d.

**Exact duality theorem.** J has precisely the same integral Smith factors as E, not just the same determinant.

For every monic integral polynomial f of degree m, put ell_f(a)=coefficient of x^(m-1) in its canonical representative modulo f. The pairing (a,b)->ell_f(ab) is unimodular on the free integral module: its power-basis matrix is anti-triangular with ones on the anti-diagonal (for i+j<m-1 zero, for i+j=m-1 one). For f=g or f=Phi_d these pairings therefore identify the lattices with integral duals. Since Q_d is monic, degree deg g-deg Phi_d,

    ell_g(a Q_d b)=ell_Phi_d((a mod Phi_d)b).

Indeed reduce ab modulo Phi_d before multiplying by Q_d; top coefficient is then supplied by its leading monomial. Hence J is precisely E's adjoint under two unimodular pairings. Their Smith factors match by transpose invariance. This is a proof directly from the physical cyclic shift and integer polynomial division, without assuming an integral diagonalizing Fourier basis.

In contrast the map L->O obtained by evaluating the actual vector polynomial has matrix diag(zeta_d-1) E and is the *full* CRT cokernel once the constant coordinate has been separated using the integral basis 1,x-1,...,x^(n-1)-1. Its extra index is n because prod_{d>1}Phi_d(1)=n. The internal pure-sheet sum index is the reduced CRT index, while the Fourier image index is the full one. For instance, using the peer-pinned Mahatab-Sampath CRT profile, at n=15 the internal omission is (Z/3)^4 plus (Z/5)^2, whereas the direct physical Fourier image gives (Z/3)^5 plus (Z/5)^3. The new duality does not need that external profile to establish equality with the reduced CRT cokernel for all n.

One can also read the pure integral projection directly. Let e_d in Q[x]/g be the unique rational idempotent supported on conductor d. In the physical module, its projection lies in L_d exactly when its coefficient b mod Phi_d belongs to Q_d R_d after evaluation; equivalently J has cokernel the marked gluing obstruction. The dyadic staircase of the skew generated order plays no part in either eigenvector module: affine lambda=1+2mu changes eigenvalues, not rational sheet subspaces. Because x^n-1 is squarefree mod 2 for odd n, both CRT matrices are unimodular at 2. This gives an exact separation of the dyadic spectral-order loss and odd-prime physical gluing.

This is an integral cyclic shift theorem, not a new Hamilton-count classification or global Sierpinski proof.