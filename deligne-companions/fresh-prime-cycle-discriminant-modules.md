# Fresh primes distinguish which Frobenius characters carry the pairing defect

In the [two-offset bank {6,3b}](https://github.com/eliottcassidy2000/math/commit/572b9e5e0dd3412ca0022a069a7464e43a3df7e8), let b>2 be odd. The determinant formulas refine to a full equivariant discriminant group at every prime ell≥5 not dividing b. In the following rows the group is specified by its exponent and Frobenius order, with no contribution when the displayed exponent is zero.

| Offset | Component | Exponent | Frobenius action |
| --- | --- | --- | --- |
| 1 | rank-one cyclic | v_ell(b+4) | −1 |
| 1 | rank-two over Z/ell^e | v_ell(b+1) | C_6 with polynomial X²−X+1 |
| 2 | rank-two over Z/ell^e | v_ell(b+3) | C_6 with polynomial X²−X+1 |

Here “rank-two” means the module (Z/ell^e)[X]/(X²−X+1), not one cyclic group of order ell^(2e). The two conjugate markers split over Z_ell exactly when ell≡1 mod 3.

**Derivation.** The integral discriminant group of the unit-edge cycle lattice is canonically equivariantly identified with the graph critical group as a group. In detail the lattice of integral cycles is primitive in the unimodular edge lattice, and its orthogonal complement is the primitive cut lattice (solve along a spanning tree). Their discriminant groups agree through the unimodular lattice. The boundary map identifies the quotient of the edge lattice by cycles with the degree-zero vertex lattice, and sends cuts to the image of the Laplacian, giving the critical group. There is no need to infer the discriminant group from the spanning-tree determinant.

Over Z_ell the Schur reduction of the 3b vertices of degree two is equivariant and uses only division by 2. The remaining operator on the six-vertex rail is L_k+(b/2)(I−F³), where L_k=2I−F^k−F^(−k). The augmentation-zero orbit module is the direct sum of the three cyclotomic modules for orders 2, 3 and 6: their factors are coprime over Z_ell because ell∤6. On the order-3 piece the multiplier is 3 for either k=1 or k=2. On order 2 the multiplier is 4+b at k=1 and b at k=2. On order 6 it is 1+b or 3+b, respectively. Taking the cokernel gives the table.

**Independent programming.** At a prescribed finite set of primes ell≥5 choose one of the three channels in the table and specify an exact positive exponent e_ell. Impose b≡−4, −1 or −3 modulo ell^e according to the channel and choose a nonzero next digit. The other channels at that prime are units, and the prime is absent from both degree rays. The Chinese remainder theorem, together with odd parity, realizes all choices simultaneously with infinitely many b. This is a stronger integral fixture than prescribing a determinant valuation: it controls the number of generators and their Frobenius characters. It does not produce a global lisse-system ambiguity.
