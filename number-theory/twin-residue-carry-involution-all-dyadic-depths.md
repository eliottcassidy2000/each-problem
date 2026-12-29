# Twin-sandwich residue involution: exact affine-to-nonlinear carry threshold

Corpus C006 (lines 2001–2400) labels the eight units modulo24 as a binary cube, with twin residue transitions crossing the mod3-polarity tetrahedra. A coordinate distinction is important: the two Hamiltonian/twin transition types are not intrinsic Hamming distances under arbitrary linear relabeling.

For units mod24, define the involution tau(x)=x+2 if x≡-1 mod3, x-2 if x≡1 mod3. Its four pairs are (5,7),(11,13),(17,19),(23,1). The multiplicative differences (ratios, since each unit squares to 1) are respectively 11,23,11,23. These are distinct independent elements of the elementary abelian unit group F2³, both odd under the mod3 sign character. Any binary linear coordinates realizing this character as parity may assign the two independent differences to two distinct one-bit directions, or to a one-bit and the all-three-bit direction. Extend the two prescribed images to a basis preserving the character (choose a third independent vector of the required parity). Thus the one-versus-three Hamming distinction depends on the coordinate gauge, whereas the existence of two named differences is invariant. No mapping of arbitrary admissible residues to actual primes is asserted.

There is a canonical carry chart at all dyadic depths. Work in units modulo 3*2^k, k>=2. Write x mod2^k as 2j+1 with j in Z/2^(k-1), and c=0 for the lower mod3 class, c=1 for the upper. By CRT,
```
tau:(j,c)->(j+1-2c mod 2^(k-1),1-c).
```
It is a fixed-point-free involution. The nonlinear coordinate t=j-c is constant along each pair, so (t,c)->(t,1-c) is a global exact flattening. But in binary j coordinates z_i, bit z0 always flips, and for i>=1 the i-th flip is
```
delta_i = (1+c) product_(r<i) z_r + c product_(r<i)(1+z_r)
```
over F2. These are the increment carry and decrement borrow. Their highest product terms multiplied by c cancel, leaving exact degree i: the pure product z0...z_(i-1) has coefficient one and the c terms have degree <=i. The involution on (j,c) has algebraic degree max(1,k-2), so it is affine at k=2,3 and genuinely nonlinear at k>=4 in this marked digit chart. At k=3 it is not a pure affine translation: the derivative of the higher-bit flip depends on the low bit and sign. Thus no affine conjugacy can flatten it to a translation; the t=j-c carry change is required. This distinguishes a geometric cube pair from a marked arithmetic transition, and provides an all-depth prime-wheel carry test without claiming twin-prime infinitude.
