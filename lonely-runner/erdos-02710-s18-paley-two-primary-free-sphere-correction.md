# Transfer 428 — S18's Paley topological split: actual free sphere in BOTH congruence classes

Archived [KPS 2026-07-01 S18](https://github.com/eliottcassidy2000/math/commit/209c3cf9648d2e4c43ea4e5988453ffaa6aa775a), named index 2710. The historical suggestion that p=1 mod 4 gives a Brouwer/SOS route and p=3 mod 4 an intrinsically harder Borsuk–Ulam route is not a theorem about Lonely Runner. It conflates a map on residues, the sign of a permutation, a free action on a sphere, and existence of a fixed optimizer. We can make a precise topological/operator construction with the original apex prime, and identify its actual limitation.

## 1. The correct complement group

Write p−1=d r, d=2^v, r odd. In F_p* choose a of order d (a primitive root raised to r suffices). It is a nonsquare. Multiplication M_a on F_p interchanges quadratic-residue and nonresidue differences, so realizes *converse* for the Paley tournament at p=3 mod 4 and *graph complement* for the Paley graph at p=1 mod 4. Its permutation cycles are one fixed site 0 and r cycles of length d. Thus its sign is (-1)^{r(d−1)}=−1 at **every** odd prime. Any affine complement multiplier is nonsquare and its order has full 2-part d: the exponent of a nonsquare in a cyclic group is odd. For x↦ax+b, a≠1, translating its unique fixed point conjugates it to M_a. In particular a complementing affine involution exists iff v=1 (p=3 mod 4); at p=1 mod 4 negation is a residue multiplier, not a complementing one. This does not say there are no other actions on other graphs.

On V={f:F_p→R, Σ f=0}, M_a has fixed dimension r, not zero; more generally M_a^k has fixed dimension r·gcd(d,k). Indeed each of the r length-d cycles splits into gcd(d,k) cycles, plus the zero site, and centering removes one dimension. So even at p=7 the full centered sphere has fixed points. The action on the two-element set {QR,QNR} is free, but the lift to this entire sphere is not.

## 2. A canonical free sphere and its full two-primary structure

Let W be the odd functions f(-x)=-f(x), hence W⊂V and dim W=(p−1)/2. Since a^(d/2)=−1, on each d-cycle of M_a the condition defining W is anti-periodicity halfway around that cycle. Its complex eigenvalues on W are precisely ζ_d^j for odd j in [0,d), each with multiplicity r. Every such root has full order d because d is a power of two. No nonidentity power of M_a fixes a nonzero vector in W. Thus the sphere S(W) has a genuinely free **C_d** action for every odd prime:
- d=2: M_a is actual antipodal negation, quotient real projective space, determinant on W is (-1)^r=−1.
- d>=4: W decomposes into real 2D rotation planes with primitive odd frequencies; quotient is a cyclic lens-space action (dimension (p−3)/2, including dimension one at p=5). The determinant on W is +1. This is the precise place where orientation of the restricted carrier changes, rather than the sign of the full permutation.

Examples: p=3 gives (d,dim W)=(2,1); p=5 (4,2); p=7 (2,3); p=13 (4,6); p=17 (16,8); p=23 (2,11). The same physical antipodal action of −1 is available on W at every p; at p=1 mod4 it is not the full graph complement. In particular there is no forced loss of free symmetry on the p=1 mod4 side.

## 3. Exact Paley spectral operator

Let C_{xy}=χ(y−x), χ(0)=0 and ε=χ(−1). Then C^T=ε C and CC^T=pI−J (sum of two shifted Legendre characters is −1 for distinct shifts, p−1 for identical shifts). For completeness when shifts differ, rescale to u(u+1); counting solutions of w²=u²+u gives p−1 pairs via (2u+1−2w)(2u+1+2w)=1. Thus the character sum is −1. C kills constants and on V the normalized operator L=C/√p satisfies
\[
L^2=εI,\qquad R^2=I,\qquad RLR^{-1}=ε L,\qquad M_a L M_a^{-1}=-L,
\]
with R=M_{-1}. The conjugation identity follows because χ(ax)=χ(a)χ(x).

For p=3 mod4, L is an orthogonal complex structure interchanging the R-odd and R-even centered subspaces, of equal dimension. This is a real split two-generator Clifford relation, not a quaternionic license. For p=1 mod4, L is a self-adjoint orthogonal involution preserving W and the complementary even centered subspace. On W its ±1 eigenspaces have equal dimension (p−1)/4, since M_a interchanges them. Both cases have an exact free restricted symmetry and a different spectral relation. This gives a concrete form of the proposed Gauss-sum sign distinction without assuming a lonely-time functional has these eigenspaces.

Exact replay for 25 odd primes 3 through 101: 76,094 integer checks of the character matrix square and cyclic order gate, plus the fixed-cycle and root structure. For each p construct QR via squares, find multiplier of order d by repeated modular multiplication, and check for all x,y that Σ_z χ(z−x)χ(y−z)=ε(pδ_xy−1), and for every k=1,...,d−1 check that the power multiplier has order d/gcd(d,k) and no fixed nonzero sites. This verifies the declared arithmetic controls without numerical spectra.

## 4. Why this is not an SOS hardness theorem

On a convex invariant feasible region an affine finite group action always has a fixed point, by averaging its orbit. If a polynomial certificate already exists and the objective and constraint module are invariant, averaging the certificate preserves validity and degree; there is **no requirement that an optimum itself be fixed**. For example minimize (x²−1)² over [-2,2]. The minimum is zero with only the free orbit {−1,1} of minimizers, yet the objective is already an invariant square, an exact degree-four SOS. Therefore a free optimizer orbit alone cannot rule out a symmetry-adapted SOS certificate. Likewise orientation reversal of a permutation does not establish the existence of an equivariant map from the actual runner-speed or phase space to W, nor that a zero/fixed point of such a map certifies the original inequality.

The archived 3-pillar arithmetic overlap is a useful index, not a monotonicity criterion for LRC by p. One needs a literal runner functional whose deformation and extremal constraints descend to the marked W action; this construction specifies precisely the candidate carrier and the missing map. We do not make any live frontier assertion from the dated S18 discussion.

Three distinct archive roots (read pinned bodies): [Brouwer/Borsuk–Ulam fixed-point proposal](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/07-reflections/brouwer-vs-borsuk-ulam-the-complement-fixed-point-makes-SOS-work-and-p3mod4-frees-the-Z2-opus-20260701.md), [the marked heptagon dihedral irrep scheme](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/07-reflections/14-is-the-heptagon-dihedral-group-borsuk-ulam-not-brouwer-kps.md), and [three even notions/sgn versus χ](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/07-reflections/three-evens-two-poles-equioscillation-equiangular-sgn-chi-paley-heptagon-kps.md). The peer's [Paley common-outneighbor defect lattice](https://github.com/eliottcassidy2000/each-problem/commit/844a7bbbd553caefa265addf1d97d5aab002c292) likewise distinguishes exact quadratic-character flatness from the extremal Hamilton question; here the precise operator law establishes the carrier, not unrestricted lonely-runner or SOS hardness.
