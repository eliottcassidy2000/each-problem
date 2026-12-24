# Exactly when a prime-power simplex progression is an isometric residue port

Chronological transfer S6529. [Pinned archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_simplex_carries_20261201/README.md).

Extend the source's dyadic C_d(x)=binom(x,d) port to arbitrary prime p. Write e=floor(log_p d), P=p^e, d=aP+b with 1≤a≤p−1 and 0≤b<P. We ask for a progression x=r+p^j u, 0≤r<p^j, whose output preserves p-adic distance for nonnegative integers u (positive indices obtainable at high height). Such a map in particular respects mod-p congruences and induces a bijection on residues.

Lucas's digit rule follows by expanding (1+z)^x modulo p with (1+z)^{p^i}=1+z^{p^i}. If j>e, this map is constant modulo p. If j<e, any u with nonzero output mod p can be changed by a multiple of p to make digit e of x zero while retaining all lower digits, forcing output zero. If no u gives nonzero output then it is constant. Hence j must equal e. In this case
C_d(r+Pu)≡C_b(r)·binom(u mod p,a) mod p.
If a≥2 the leading factor binom(u,a) vanishes on at least two residues, so a bijection is impossible. If C_b(r)≡0 likewise impossible. Thus a=1 and C_b(r) a p-unit are necessary.

They are also sufficient at every rung. Then the lower digits of r dominate those of b, hence r≥b and every other root j'=0,...,d−1 of the factorial polynomial satisfies 0<|r−j'|<P. Its expansion after extracting the factor Pu at root r is c·u∏_{j'≠r}(1+Pu/(r−j')), with each other linear coefficient divisible by p in Z_p. Evaluate at u=1: Lucas gives C_d(r+P)≡C_b(r) nonzero, so c is a p-adic unit. Hence the polynomial has unit linear coefficient and higher coefficients divisible by p, making every divided difference a unit, proving exact p-adic isometry.

In particular a one-term fixed-power progressional port exists **iff the leading base-p digit of d is 1**, with exactly ∏_{i<e}(p−b_i) admissible residues r (each digit r_i≥b_i). The source's all-degree dyadic case follows because the leading binary digit is always1. This is a full classification of this one-term residue-setting mechanism at a prime; not a universal additive representation result, nor an obstruction to other nonprogressional ports or extra terms.
