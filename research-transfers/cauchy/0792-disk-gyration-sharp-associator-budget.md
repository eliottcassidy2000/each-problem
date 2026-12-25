# Transfer 792 — the disk's exact nonassociativity budget

Source opus:2026-03-16:S90ch, [marathon recap](https://github.com/eliottcassidy2000/math/commit/a515249796bbd68311101a24f14207627e448604). The recap calls the Poincare disk one group. The real diameter is an additive rapidity group; the full complex disk with Möbius addition is not associative. Its missing state is a rotation, with the exact budget below. The recap also repeats the Fisher identification corrected in transfer 791, and empirical claims about primes and Möbius sums that do not constitute global theorems.

Let u⊕v=(u+v)/(1+conj(u)v) on the open complex unit disk. T_u(z)=u⊕z is a hyperbolic isometry for curvature -1. A direct rational composition yields
 T_u T_v = T_(u⊕v) R_g,  g=(1+u conj(v))/(1+conj(u)v), |g|=1.
Thus u⊕(v⊕w)=(u⊕v)⊕(g w). For u,v,w with fixed moduli a,b,c<1, the exact maximum hyperbolic distance between the two ordinary bracketings is
  2 asinh(2abc/(1-c²)).
Proof: by the isometry T_(u⊕v), their distance is d(w,g w). The disk distance identity sinh(d(z,z')/2)=|z-z'|/sqrt((1-|z|²)(1-|z'|²)) gives sinh(d/2)=2c |sin(arg(g)/2)|/(1-c²). Now g is the ratio of a complex conjugate pair: put z=conj(u)v, |z|=ab. The maximum absolute argument of 1+z is arcsin(ab), since the ray from zero tangent to the circle centered at 1 of radius ab meets it at a right angle. Equivalently cos(arg(z))=-ab. Hence |sin(arg(g)/2)|≤ab, with equality at the tangency, proving the formula.

In particular if all three moduli ≤r, the worst distance is 2 asinh(2r³/(1-r²))=4r³+O(r⁵). The local order is cubic, but the exact defect diverges near the boundary. For a fixed nonzero w, equality of bracketings holds exactly when u,v are collinear with zero (including zero itself), since |z|<1 and g=1 iff Im(z)=0. Any nontrivial subset of the disk on which ⊕ is closed and associative lies on a single real diameter: choose nonzero w in the subset and apply the preceding condition to any u,v in it. Conversely each real diameter is an associative group via t↦atanh t. In particular there is no finite nontrivial closed subset; iterating any nonzero element on its diameter produces distinct points.

Keeping the rotation as a register gives an associative lifted law: pairs (u,g) represent isometry T_u R_g; multiply by ordinary composition. The extra factor is the exact phase above, with v first rotated by g. This is the natural semidirect-style coordinate chart of the orientation-preserving disk isometry group, not the disk alone. A cyclic/rotation phase cannot simply be discarded in an associative tournament or arithmetic tensor observer.

Connections:
- [Two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa): two coordinates may contribute distinct information rather than a single scalar.
- [Dihedral recursion modes](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L40437-L40443): reflected and rotational phases are distinct from magnitude.
- [Normalized cocycle of a flipped board](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3): the phase correction is a literal composition cocycle, not an informal analogy.
- [Peer's finite parliament averaging theorem](https://github.com/eliottcassidy2000/each-problem/commit/e590735bcd712f147fb7f08947c8ddf661a88e99): associative linear rapidity averaging is valid along a real diameter; this correction quantifies why the complex chart requires extra data.

This is a deterministic geometry result, no claim about global arithmetic conjectures.
