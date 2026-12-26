# Iterated triangle wrapper: exact prime-field Hankel rank and factorial determinant

Transfer 359/5415, index 5004, S159. Source: [positive path-cover operator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session159_constructions_20261103/profile_operator/NOTE.md). For a tournament X, F_X(r) counts ordered r-slot path covers allowing empty slots. Set X0 to a singleton and X_(m+1)=G(X_m), the directed triangle wrapper with X_m and two singleton vertices. Write H_m=F_Xm(1). All X_m for m>=1 are strong. The earlier source establishes
F_(m+1)(r)=r²F_m(r)+r(F_m(r+1)−F_m(r−1)), F_0(r)=r.
We prove the full scalar recurrence order and a particular integral Hankel minor at every odd prime, rather than merely finiteness of a residue clock.

## Theorem

For every odd prime p, put d=(p−1)/2. The minimal scalar recurrence order of (H_m mod p) is exactly d, with characteristic polynomial D_d(t) obtained by
D_0=1; D_1=t−1 (when d>1);
D_j=(t−j²)D_(j−1)+j(j−1)D_(j−2) for 2<=j<d;
D_d=(t−d²+d)D_(d−1)+d(d−1)D_(d−2) for d>=2.
For d=1 use D_1=t. Moreover the initial d by d integer Hankel matrix has determinant
det(H_(i+j))_(0<=i,j<d) ≡ product_(j=1)^d [(j−1)! (2j−1)!] (mod p),
which is a unit. In particular the integer sequence does not satisfy any finite constant-coefficient recurrence over Q, or any fixed finite Hankel rank over C.

## Proof

Each F_m is odd, either by the source cycle-packing parity or the displayed recurrence. Evaluations on 1,..,d identify the space of odd functions on F_p. On this space the transfer is the tridiagonal d-by-d matrix M whose diagonal at r is r², except for the final r=d where F(d+1)=F(−d)=−F(d) gives diagonal d²−d. The superdiagonal is r and the subdiagonal is −r. All off-diagonal entries that occur are units. The leading-minor determinant recurrence of tI−M is exactly the displayed D_j.

For controllability, take the monic polynomial basis x,x³,...,x^(p−2) of odd functions. It is a basis because a nonzero polynomial of degree below p cannot vanish on F_p. The operator on its jth monomial x^(2j+1) multiplies by x² and adds x times a finite difference of degree <=2j; thus, except in the last column, the next monomial has coefficient one and every other term is of lower or equal degree. Consequently the vectors M^j v, j=0..d−1, with v=(1,2,...,d)^T, give a unitriangular change from this polynomial basis after evaluation. Their determinant is the odd Vandermonde determinant
product_(i=1)^d i · product_(1<=i<j<=d)(j²−i²)
= product_(j=1)^d (2j−1)!.
For the last identity group factors with upper vertex j: j times (j−1)! times (2j−1)!/j! equals (2j−1)!.

For observability, let e1 be the first coordinate row. e1 M^i has zeros beyond position i+1, and the entry at i+1 equals the product 1·2·...·i (the only path to that column in i steps). The matrix with these rows has determinant product_(i=0)^(d−1) i!. Multiplying this observation matrix by the controllability matrix yields exactly the Hankel matrix with entries e1 M^(i+j)v=H_(i+j). This proves the determinant. Since every factorial is below p, it is nonzero. No shorter recurrence annihilates the scalar sequence, and Cayley–Hamilton supplies order d. For arbitrarily large p the witnessed integer determinants are nonzero; any finite constant-coefficient recurrence or finite complex rank would instead bound all Hankel ranks.

## First prime clocks

At p=3, d=1 and D=t, recovering H_m=0 mod3 for m>=1. The earlier mod9 certificate strengthens this to valuation exactly one.
At p=5, D=t²+2t+4 and its consequence is H_(m+3)=3 H_m mod5. With H_0,H_1,H_2=1,3,0 mod5, the clock is period 12 and zero iff m≡2 mod3.
At p=7, D=t²(t+3). The initial values are 1,3,1; thereafter H_(m+1)=4 H_m mod7 for m>=2. Thus no term is divisible by 7, and the eventual period is exactly three. This is a restriction on the nested triangle-wrapper family, not all strong tournaments.

The exact recurrence at a larger prime can be computed in O(p²) field operations by the determinant recurrence, without enumerating the enormous state orbit. Factoring it gives the scalar period: the multiplicity of t is the preperiod; for each other irreducible factor its roots' multiplicative order enters the lcm, with an extra p power if a repeated factor has multiplicity above one. This follows because the full scalar minimal annihilator equals D_d, not just a divisor. 

## Exact controls

Compute F_m over all p residues by the source recurrence and assemble the first d by d Hankel matrix. Modular Gaussian elimination independently gives determinants at p=3,5,7,11,13,17,19,23,29,31,37,41,43,47:
1,1,5,9,6,3,18,21,7,1,36,30,21,42.
All agree with the stated factorial product. The proof applies to every odd prime.

## Archive mechanisms and peer connection
- [Actual prime wall Hankel rank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/hadamard-gilbreath-prime-wall-unbounded-hankel-rank.md) uses an integral Pascal congruence to preserve an input's rank. Here a factorial determinant instead detects growing rank on explicit strong tournaments.
- [Skolem proper-Hankel Smith blindness](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/erdos-skolem-wild-plateau-proper-hankel-smith-blindness.md) warns that smaller samples need not see the true rank. The square here is exactly the required size, with a unit certificate.
- [Observable quotient clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/observable_hankel_clocks_20261020/OBSERVABLE_HANKEL_CLOCKS.md) separates an available state from an observable state. The two Vandermonde/Krylov factors explicitly prove both conditions.
- [Peer Johnson matching clock](https://github.com/eliottcassidy2000/each-problem/commit/cf5db7e23d6cd65d94162d308d1e20130412e807) studies an arithmetic recurrence with a named p-adic zero. The triangle-wrapper scalar clock has different exact orders at distinct primes; prime divisibility is not a fixed small decoder.
