# Transfer 647: asphericity controls coindex, not index; the all-torus conclusion survives by a stronger argument

Sources [death-star S59y](https://github.com/eliottcassidy2000/math/commit/ef43120bd41b18bb6f944734d7d7f159cc8274), its checkpoint [dab794c](https://github.com/eliottcassidy2000/math/commit/dab794cbe9d5c3adbefc4daf3aa9096fc5ebf938), [mac-mini THM-1385](https://github.com/eliottcassidy2000/math/commit/e0e62c04fff61b63a03eb71a954ffcdd6a670c6e). Important correction: THM-1385 identifies three distinct invariants. We distinguish them and prove its torus-specific conclusion even for non-affine free involutions (with finite-dimensional CW quotient).

## 1. Three directions, counterexample to the general claim

For a connected free C2-space X with double cover X→Y, put w in H¹(Y;F2) for its class. Define coindex = sup{d: equivariant S^d→X}, cohomological height = sup{d:w^d≠0}, and index = inf{d: equivariant X→S^d}. Always coindex≤height≤index. In particular the original torsion-free proof bounds coindex only. For connected finite-dimensional aspherical CW X and free action with quotient Y a CW of finite dimension, Y is aspherical (same universal cover) and π1(Y) torsion-free. Any S²→X equivariant would induce RP²→Y whose π1 map sends the nontrivial element of order two to an element with nonzero cover character, impossible. Conversely connect a point to its antipode by a path and double equivariantly. Thus coindex=1.

Take Y the closed nonorientable surface of odd genus g≥3 and X its orientable double cover. Both are aspherical; write π1(Y)=<a_1,...,a_g | a_1²···a_g²=1>. The orientation character sends every a_i to 1 mod2. If X→S¹ were equivariant, the quotient map Y→S¹ would lift that character to a homomorphism π1(Y)→Z. It would send every a_i to an odd integer and the relation forces their sum to be zero, impossible for odd g. Therefore index≥2. In fact index=2: map the one-skeleton into RP² by the orientation character; the attaching loop maps to zero in π1(RP²), so extend over the 2-cell. Lift the resulting map to the orientable double cover, obtaining X→S² equivariant. The usual mod-two intersection pairing on the g crosscap classes is diagonal identity; w is their sum, so w² evaluates to g mod2=1. Height=2. Consequently free aspherical spaces may FORCE zeros of odd maps to R², despite coindex one. The general zero-free claim and identification of w-height with coindex are false.

## 2. Correct torus theorem including non-affine actions

Let X be T^k with any free involution whose quotient Y is a finite-dimensional CW space. The exact sequence of π1 groups is
  0→L=Z^k→Γ→C2→1.
Write t for an element over the generator, A for conjugation on L, c=t²∈L (additive notation). A²=I, Ac=c. Since Γ is torsion-free, c∉(I+A)L: otherwise (t a)^2=c+(I+A)a could be zero for some a∈L.

On the model torus L⊗R/L consider the affine map τ'(x)=Ax+c/2. A²=I and Ac=c show τ'²=identity. It is free: a fixed point implies c/2=(I−A)x+z for some lattice z; applying I+A gives c=(I+A)z, impossible. The connected image subtorus K=(I−A)(T^k) has quotient torus T^k/K. In that quotient c/2 is a nonzero two-torsion point, since τ' free. Some integral character ℓ of this quotient takes it to −1; equivalently ℓA=ℓ, ℓ(c) odd. (Characters separate points of a torus; lift a basis of quotient characters.) Now define f:Γ→Z by f(a)=2ℓ(a) for a∈L, f(t)=ℓ(c). These assignments respect t a t⁻¹=Aa and t²=c, hence define a homomorphism. Modulo two, f is precisely the double-cover character. Realize it by Y→S¹ using that S¹=K(Z,1); pulling back the degree-two circle cover recovers X→Y. Thus lift to an equivariant X→S¹, even if the original involution is not itself given in affine coordinates. Coindex=height=index=1 on any such torus. For actual affine τ(x)=Ax+b, direct odd function exp(2πiℓ(x)) follows by choosing invariant ℓ with ℓ(b)=1/2 mod Z.

The resonance-torus topological obstruction survives, for a specific group-extension reason rather than arbitrary asphericity. This is not a Lonely Runner proof or a general prohibition on other topological, measure, or Fourier techniques.

## 3. Free, aspherical, and huge minors coexist

For d≥2 the antipodal action on the GRAPH cube Q_d is free on vertices and edges (an edge cannot be setwise antipodal for d≥2). Its quotient is a connected graph. Both have contractible universal covering trees and index one: the cover character of any connected graph lifts to an integer character because π1 is free. Nevertheless fix one binary coordinate in Q_d before quotienting: all 2^(d−1) words in that face remain distinct, adjacent along every remaining coordinate. Thus the free quotient contains Q_(d−1). The [row/column minor proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/acc74c7b78880b508ffb42afa680168088bbe35a) gives Hadwiger number ≥2^floor((d−2)/2)+1 for d≥3. Therefore free aspherical carriers can have exponential minor density. Nonfreeness is not necessary for large minors. The *solid* cube has a fixed center; its boundary sphere has free antipodal action and index d−1, while its graph has index one. These are three different topological carriers of the same binary words. A torus-embedded graph has a genus bound on its minors, but an arbitrary aspherical graph does not.

## Cross-links and boundaries

- [S59y's free-vs-non-free synthesis](https://github.com/eliottcassidy2000/math/commit/ef43120bd41b18bb6f944734d7d7d5f159cc8274) motivates distinguishing graph, filled cube and sphere.
- [Two reduced-JC invariant blocks](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa) motivate the character lattice constraint; nonfree fixed sets give a different invariant.
- [Peer tangent anchor covering tower](https://github.com/eliottcassidy2000/each-problem/commit/98d3c024193001ea92d4be96ba37b3d7eedea9e3): full covering type retains information discarded by scalar count, just as integral lifting retains more than lack of order-two elements.

This is a correction and strengthening of the stated archive theorem, not a claim of priority in equivariant topology.
