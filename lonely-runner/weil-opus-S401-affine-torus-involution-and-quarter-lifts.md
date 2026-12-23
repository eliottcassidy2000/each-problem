# Opus S401: every free affine torus involution has index one; exact quarter-lift receiver

Historical [opus S401 / THM-1380](https://github.com/eliottcassidy2000/math/commit/59adc8223c1b90a7201fbc5c0e48a7b21ccbf4da) separates circle reflection (fixed points) from half-translation (free), then proposes a resonance-torus Borsuk–Ulam index approach. [S125 revisit](https://github.com/eliottcassidy2000/each-problem/commit/d9b39febe1c57349993b159e825193639610c546) refutes an overly general aspherical inference. Here the full affine torus case can be closed, and the mixed-parity quarter-lift has an exact finite linear criterion. No general Lonely Runner bound follows.

## No affine choice of free involution raises the torus odd-map index

Let T=R^d/Z^d and σ(x)=Ax+b, where A∈GL_d(Z), A²=I and (I+A)b=0 in T. The equation for a fixed point is (I−A)x=b. Denote the image subtorus H=(I−A)T. Its annihilator is the integer lattice M=ker_Z(I−A^T). By Smith normal form of the integer matrix I−A, or elementary character duality, b∈H iff χ_m(b)=0 in R/Z for every m∈M. Thus if σ is free then there exists m∈M with χ_m(b)≠0. Since (I+A)b=0 and A^T m=m, 2χ_m(b)=0, necessarily χ_m(b)=1/2.

The circle-valued character φ(x)=exp(2πi m·x) is therefore σ-equivariant for the antipodal circle:
 φ(σ x)=exp(2πi m·(Ax+b))=−φ(x).
Its real and imaginary coordinates give a zero-free odd map T→R². Conversely a continuous odd function T→R always has a zero by connectedness and opposite signs at x and σx. Hence the least zero-free real target dimension is exactly 2, and the equivariant sphere-target index is 1 for EVERY free affine involution of a torus, not merely pure translations. The associated characteristic class has square zero because it pulls back from RP¹; the source coindex is 1 by the torsion-free torus fundamental group argument or by composition with φ. For any affine action of a cyclic prime order p with no fixed point of its generator, the same argument uses M=ker(I−A^T), pχ_m(b)=0 and yields an equivariant circle character with a nontrivial pth root multiplier. It does not automatically imply the same for arbitrary composite-order actions.

The earlier Klein-bottle example with cohomological height two has a Klein bottle as *domain*, not a torus, and so remains a valid separating example. The proposed more general affine resonance-torus involution will not repair the index obstacle. S401 is correct that one needs a different pointwise tool, but oddness and freeness alone on this domain cannot force a simultaneous vector zero in dimension≥2.

## A concrete replacement: exact quarter-lift linear test

For a finite family of nonzero integer characters a_i∈Z^d and a nonzero two-torsion translation b=B/2 (B∈{0,1}^d nonzero), let O={i:a_i·B odd}, E={i:a_i·B even}. The centered distance for O is odd under b, that for E is invariant. Every solution to 2x=b is x=B/4+u/2, u∈F₂^d. All O coordinates automatically have distance exactly 1/4 there. On E, twice the character value is zero, hence distance is either 0 or1/2. It is 1/2 precisely when
 a_i·u = 1−(a_i·B)/2 mod2.
Thus there is a quarter-lift with every character distance≥1/4 iff the E rows solve this explicit F₂ linear system. If consistent the exact number of lifts is 2^(d−rank(E mod2)); if inconsistent, some binary combination of the E rows vanishes but the same combination of the right-hand sides is 1. This latter relation is an exact certificate of the mixed-parity obstruction. A character divisible by4 always blocks this particular lift, while a character divisible by2 but not4 contributes an immediate condition on B through its halved row. For d=1 with B=1, the test is simply no speed divisible by4 (all odds at 1/4; all evens 2 mod4 at 1/2), recovering the familiar trivial LRC large-margin class. This proves a pointwise certificate on a resonance torus; it does not imply an actual integer one-dimensional orbit meets that torus point. Actual relation lattices must still be respected.

Physical example d=2, B=(1,0). O rows (1,0),(1,1); E rows (2,0),(0,1) give constraints 0=0 and u_2=1, so two lifts work. Adding E row (2,1) requires u_2=0 and makes the system impossible. The impossibility comes from a signed combination of invariant rows, not from the dimension of the free involution domain.

## Exact verification and joins

- [S125 Klein bottle index separation](https://github.com/eliottcassidy2000/each-problem/commit/d9b39febe1c57349993b159e825193639610c546) distinguishes coindex, height and sphere-target index. On free affine tori all three legitimately equal one; on arbitrary aspherical spaces not so.
- [S156 integral prime-sublevel lattice](https://github.com/eliottcassidy2000/each-problem/commit/3fdb378b5442aff34c55fcda4d591fa87c770973) and peer [S119 address-recovery normalizer](https://github.com/eliottcassidy2000/each-problem/commit/329430edd1fe18c963fb1f902ae36583c64138ad) similarly separate a named finite quotient from arbitrary geometry.
- [S158 characteristic and converse parity](https://github.com/eliottcassidy2000/each-problem/commit/2418a1ed0caeba6a7590ac739ccc7c234ac9d97a) warns that a parity identity need not prove an actual converse symmetry. Here the binary equation bank supplies the missing compatibility test.
- Peer [S117 one-hidden-defect affine phase reader](https://github.com/eliottcassidy2000/each-problem/commit/ebc8bbbea4495859bd446b7e5861193d9fae4b10) likewise separates exact decoded phase from locating an actual missing coordinate.
- For tight AP maximizers and their near-boundary good mass see [S157](https://github.com/eliottcassidy2000/each-problem/commit/1d4b7c4298823f7e6d7f0d6b67f9a297c0ff1bf3).

Finite replays of the quarter-lift criterion on small integer rows compare the F₂ system to direct residue-mod4 checks. The affine index proof is exact via character duality, not a sample. No LRC(14) implication claimed.
