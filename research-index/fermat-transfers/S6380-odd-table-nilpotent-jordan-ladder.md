# S6380: Exact ranks and nilpotent block sizes of the odd-table operator

Source: [chronological archive record](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_odd_table_weighted_inverse_20261130/README.md), pinned 2026-11-30.

Status: proved in the stated model.

Write q=3^a m, gcd(3,m)=1. Let F(d) be functions of the input residue mod d, for d|q. The geometric averaging K from the source restricts to an invertible operator on every F(d), because doubling is a permutation mod d and K^(-1)=2 U_D^(-1)-I preserves F(d). Pullback U_L by L(x)=3x+eps maps F(d) onto exactly F(d/gcd(3,d)): the input map factors through that quotient and is injective from the quotient onto its image. Any desired function on the quotient extends arbitrarily to the unused residues of d. Since P=U_L K, induction gives im(P^t)=F(q/3^min(t,a)) and rank P^t=q/3^min(t,a), all t≥0.

Consequently the nilpotent generalized zero eigenspace has dimension q-m, with index a if a>=1. Over C the number of Jordan blocks of size >=j is rank P^(j−1)−rank P^j=2q/3^j for 1<=j<=a. Exact sizes: 4q/3^(j+1) blocks of size j<a, and 2m blocks of size a. The terminal image F(m) has precisely the invertible coprime-table operator. Thus the singular ternary register is a completely determined finite Jordan ladder, while mixing on m is a separate nonzero spectral problem. The rank identity also holds over any field where 2 and the denominators 2^ell−1 of the doubling cycle inverses are units. This is the spatial Markov operator, not a fixed trajectory or universal Collatz descent.
