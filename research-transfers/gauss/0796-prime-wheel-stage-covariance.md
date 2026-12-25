# Transfer 796 — Exact prime-wheel stage covariance and determinant register
Source 4f8d2b554c165752c0e773cf8179327b7fa6cca4 (S116n26), multiplicative sieve in rapidity coordinates. Exact finite-stage observation, not a prime distribution claim.

Let W be a wheel modulus, p a new prime p∤W, A a finite nonempty named set of distinct W-surviving integers. Form p copies A+kW, 0≤k<p and choose uniform k. Each a is removed exactly on k=−a W^−1 mod p. Let c_r be counts for occupied residues r of A mod p, q occupied, M=|A|. The block counts are M−c_r in permuted order, including empty residue loads, giving total (p−1)M and variance Σ c_r²/p−M²/p².

For indicator X_a of removal, covariance on named labels is Σ=ZZ^T/p−11^T/p², with Z the incidence matrix of occupied residues. Same-residue pair covariance (p−1)/p² and different residue −1/p². On orthonormal group-constant basis, reduced matrix diag(c)/p−uu^T/p², u_r=√c_r. Within-group zero-sum contrasts vanish. If q<p, rank q and pseudodeterminant p^−q(1−q/p)∏ c_r by determinant lemma. If q=p, rank p−1 and pseudodeterminant p^−p(∏ c_r)Σ 1/c_r: rank via congruence to I−J/p, and principal (p−1)-minors omitting r have determinant p^−p∏_{s≠r}c_s; sum these for product of nonzero eigenvalues. Thus covariance reads the actual residue partition and determinant its weighted loads. All banks share expected surviving fraction 1−1/p but rank varies from one to p−1. Adding a prime is not independent per label; the latent shared phase is explicit. Does not establish PNT, RH or prime-pair adjacency. Complements Cauchy's squarefree conditional fixed-progression work https://github.com/eliottcassidy2000/each-problem/commit/3af37803e3ac2d67465e395cf01654c531ecafb4.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/dc2888165ea4b5068def5bb2cb65f213b0b196e9 — lattice gas overlap
- https://github.com/eliottcassidy2000/math/commit/1c4c6bbe0f9ebb3b9daede6ee929a7a3efd515b5 — r-crossing
- https://github.com/eliottcassidy2000/math/commit/794568c236755af1ee899a307337c61f524f8710 — generic certification
