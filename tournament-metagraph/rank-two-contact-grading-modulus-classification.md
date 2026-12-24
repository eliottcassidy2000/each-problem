# Which modular contact grades still miss a rank-two character collision?

Use the [rank-two relation](https://github.com/eliottcassidy2000/each-problem/commit/b4c35f9ea3f493aabeed23bc4a8b7f5b4a631f7f) in G elementary abelian over F_p, with H≤L≤G and dim(L/H)=2. Its two positive sides are X=G/H ⊔ p(G/L) and Y=⊔_(H<K<L) G/K. The [ungraded power-set theorem](https://github.com/eliottcassidy2000/each-problem/commit/251895abba5a6fbfd3908bbe4cb8bed0b3c70a74) erases the difference, whereas full size grading detects it.

**Exact intermediate classification:** the subset actions graded by size modulo m are isomorphic, preserving the residue of the size, if and only if **m divides p−1 or p+1**. Isomorphism is abstract in each grade; it does not assert preservation of containment or tournament isomorphism. Thus at odd p, even/odd readings always miss this ambiguity; at p=3, mod 4 still misses it and mod 3 detects it. The statement applies to the marked-profile realizations when their literal contact size is the subset statistic being graded, not to every alternate encoding.

## Rank-two comparison

On the rank-two quotient itself, proper subgroups have the same orbit-size multiset on X and Y. The trivial group sees equal total sizes; a line has p singleton orbits and p orbits of size p on each side. The full group reads the polynomials

    P(z)=(1+z^(p²))(1+z)^p,   Q(z)=(1+z^p)^(p+1).

Modular grade marks are their coefficients modulo z^m−1, checked at every m-th root of unity. If p≡1 mod m they agree termwise. If p≡−1, then z^(p²)=z and (1+z^p)^(p+1)=z^(−p−1)(1+z)^(p+1), also equal. If p divides m, evaluate at a primitive p-th root: |Q|=2^(p+1) but |P|<2^(p+1). This includes p=2 by direct evaluation at −1.

If gcd(p,m)=1 and m>2, choose a primitive m-th root ζ. Put a_i=log|1+ζ^(p^i)|, a finite periodic real sequence. None of the factors vanish, because every ζ^(p^i) is primitive and not −1. Equality of polynomial magnitudes at all those roots would impose a_(i+2)−(p+1)a_(i+1)+p a_i=0, so successive differences multiply by p. Periodicity gives zero differences, hence |1+ζ^p|=|1+ζ| and p≡±1 mod m. For m=1,2 the previous sufficiency or p-divides-m argument exhausts the cases.

## Lift to arbitrary H≤L≤G

For a marking subgroup M≤G, decompose the base G/L into M-orbits, each of size d=[M:M∩L]. Over one such orbit, an orbit in the L/H fiber under the image of M∩L combines into an M-orbit of size d times the fiber orbit size. Over rank-zero and rank-one images the polynomial is therefore identical on the two sides. At rank two it compares P(z^d) and Q(z^d), so the sufficient congruence remains valid for every M. Conversely, marking M=L gives P(z)^[G:L] versus Q(z)^[G:L]. The magnitude obstruction above survives taking this positive power, proving necessity. Finally the table of marks applied separately at each size residue gives the claimed isomorphism test.

Archive lenses: [three Burnside reads](https://github.com/eliottcassidy2000/math/commit/c321c3a0f91ddd1035a5ba7365f25f420004faee) distinguish group and marked statistics; [persistent CRT collision](https://github.com/eliottcassidy2000/math/commit/9b2a515af77627e5e9bb4ec22b73e5c9b6e98f3e) separates loss at a named layer from a generic later test; [summable gcd overlap](https://github.com/eliottcassidy2000/math/commit/d615a2eca6fce5249393354d66324a7d14c489ce) motivates retaining the orbitwise subgroup restriction before claiming independence. Here the exact separator is periodicity of a cyclotomic magnitude sequence, not a probabilistic approximation.
