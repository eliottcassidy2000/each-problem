# Full geometric nine-orbit Gale classification: singular plane cubics and the Veronese pencil

2026-12-30. Closes the remaining geometric degeneration in the [smooth Gale-plane normal-bundle result](https://github.com/eliottcassidy2000/each-problem/commit/26bf3f04d165fb601948e3a0d92f02034ea93736). This is the classification of the full-span transitive nine-site *carrier*, not the arithmetic solution of the polar/determinant fourfolds.

**Theorem.** Let nine distinct actual isolated singular sites of a cubic in P^5 form one Galois orbit and span P^5. Their rank-three Gale dual Z is simple and has no four collinear marks by the [prior rank-three fence](https://github.com/eliottcassidy2000/each-problem/commit/5ac97a2f2a479bf3a0c9aba2a8ccea0f2a3ed5e9). Exactly the following alternatives suffice geometrically:
1. The dual marks lie on a conic, giving the already proved [rational-normal quintic residual seed](https://github.com/eliottcassidy2000/each-problem/commit/cedbaf9fff0cfee2a301beb637fae4cdfd798761).
2. They are a reduced complete intersection of two coprime plane cubics defined over the ground field. The [split Veronese ambient lift](https://github.com/eliottcassidy2000/each-problem/commit/f39b46cd5aa099e36605591360c8de425bb60b62) applies.

In particular a unique plane cubic through the dual marks is impossible, without any smoothness hypothesis on that cubic. Proof below of the previously missing singular/reducible cases.

## Setup: a smooth locus computation on a possibly singular plane cubic

Suppose D is the unique plane cubic through Z; it is Galois invariant. Its singular locus cannot contain a marked site, since then transitivity would force all nine into that singular locus. A reduced plane cubic has at most three singular points. Nonreduced cases are impossible because their reduced support is at most two lines, containing at most six marked sites. If D is reducible as a line plus a smooth conic, its unequal-degree components are Galois invariant. Transitivity forces all the marks into one of them, either impossible (line) or the conic alternative, inconsistent with uniqueness. The only remaining reduced reducible D consists of three distinct lines, a triangle or concurrent, each with three marks. Integral singular D is nodal or cuspidal.

Work over the algebraic closure. Write H=O_D(1), L=O_D(Z) H^{-1}. In the integral cases deg L=6, in the three-line cases it has multidegree (2,2,2). All the nine marks are smooth Cartier points. The dualizing sheaf of the reduced plane cubic D is trivial by adjunction. The same residue pairing as in the smooth branch identifies the primary embedding with that given by L: the 3-dimensional H0(H) evaluation space and the 6-dimensional H0(omega_D(Z) H^{-1}) space are orthogonal complements under the residue trace at the nine smooth sites. This is also the Serre-duality connecting map for the evaluation exact sequence; all residue weights are nonzero after choosing fibre trivializations. Evaluation is injective on the six-dimensional space since L(-Z)=H^{-1} has negative degree on every component. The dimensions follow by Riemann–Roch and vanishing of sections of negative degree.

Choose a square root M of L with degree three (integral D) or multidegree (1,1,1) (three-line D). Such a root exists over the algebraic closure: take any fixed line bundle of that degree and divide the residual degree-zero class by 2 in Pic^0, which for a nodal curve or triangle is G_m and for a cusp or concurrent triple is G_a. These descriptions follow from the normalization gluing: multiplicative gluing at two branches or around the three-component cycle, additive gluing of first derivatives at the cusp or ordinary triple point. Multiplication by 2 is surjective in characteristic zero. The degree-three M embeds integral D as a plane cubic (Riemann–Roch for an integral Gorenstein genus-one curve), and in the reducible case embeds the lines as a triangle or concurrent triple. For a triangle sections are determined freely by their values at the three nodes; each line maps to the line joining its two endpoint evaluations. For concurrency, the three branch values coincide and the three first derivatives have one linear compatibility relation with all coefficients nonzero; sections of zero common value have their two-dimensional space of derivatives, producing three distinct tangent directions, while another section has nonzero common value. Thus every component maps isomorphically to its line and the embedded scheme has the same gluing. The product map Sym² H0(M)→H0(L) is an isomorphism (both dimensions six and no quadratic equation of the plane cubic). The primary curve C is therefore the Veronese image of this D in a smooth Veronese plane V of P^5.

The uniqueness hypothesis is precisely
    U=O_D(Z) H^{-3} is nontrivial.
In fact a second plane cubic through Z is equivalent to a nonzero section of H³(-Z) by the restriction exact sequence for D. On a connected reduced curve a line bundle of degree zero on every component has a nonzero section only if trivial: where nonzero it has no zeros, and connectedness forces matching nonzero values on adjoining components. Likewise on the integral cases. Since L³(-2Z)=U, every primary cubic F double at the nine sites vanishes on C.

## The conormal test

The embeddings C⊂V⊂P^5 are regular (C Cartier in the smooth surface V). Write K=Omega^1_(P²)(1)|_D, the restricted Euler kernel of the evaluation of the three sections of M. The Veronese conormal identity N^*_(V/P5)=Sym² Omega^1_(P²) is stated in [Laza, Lemma 4.8 proof](https://annals.math.princeton.edu/wp-content/uploads/annals-v172-n1-p14-p.pdf#page=27). Tensor the conormal sequence for C by L³(-Z):

    0 -> Sym² K tensor B
      -> N^*_(C/P5) tensor L³(-Z)
      -> M³(-Z) -> 0,       B=M^4(-Z).

The right term has no sections: if M³=O(Z), then U=M^6(-2Z) trivial, impossible. Notice that B has the same degree/multidegree as M. It remains to check that H0(Sym² K tensor B)=0. The four explicit gluing computations below show it can have sections only if (B/M)^2 is trivial. That would imply U trivial, since (B/M)^2=M^6(-2Z). This contradicts uniqueness.

In each computation K is a subbundle of a constant 3-space by the Euler sequence; hence matching values (and derivatives at nonseminormal points) can be tested inside the constant symmetric square, with only the scalar B gluing. Coordinates are over the algebraic closure. The symbol vw denotes the ordinary symmetric product; all its coefficients here have characteristic-zero interpretation.

### Nodal integral cubic

Normalize with branches t=0 and infinity. Scale t so the degree-three M gluing is 1 (a nonzero scalar can be rescaled by a cube). The sections of M are represented by (1+t³,t,t²), as degree-three polynomials with equal constant and top coefficients. Its Euler kernel on the normalization splits into the two explicit line subbundles O(-1), O(-2) with polynomial syzygies
    v=(0,-t,1),     w=(t,-1,-t²).
They are independent in every fibre, including infinity, by their leading coefficients, so this is the full kernel. The pullback of Sym² K tensor B is O(1)⊕O(0)⊕O(-1). Every possible section is
    (r+s t)v² + q vw.
At 0 its coefficient vector is r e_2² - q e_1 e_2, at infinity it is s e_1²+q e_1 e_2 (compare leading degree-three coefficient). If B has gluing factor beta in these degree-three trivializations, the two values must match up to beta. This forces r=s=0 and q=-beta q. Hence nonzero sections require beta=-1; their existence implies (B/M)^2 trivial.

### Cuspidal integral cubic

Normalize at the cusp t=0. Choose M coordinates with first-derivative gluing zero, giving (1,t²,t³); changing the normalization's fractional-linear coordinate preserving 0 sets the additive parameter of a degree-three bundle to zero. Kernel syzygies are
    v=(0,-t,1),     w=(-t²,1,0).
Again all sections on the normalization have form (r+s t)v²+q vw. At 0 the value is r e_2²+q e_1e_2, and the derivative is s e_2²-2r e_1e_2-q e_1². The cusp condition for B says derivative = beta times value. Coefficients force q=r=s=0 for every beta. Indeed the cusp local ring consists of functions with zero linear term in the normalization, and a locally free B changes that condition only by its scalar logarithmic derivative. This is stronger than the necessary 2-torsion condition.

### Three lines in a triangle

Use the plane coordinates given by M so the lines are coordinate lines. On z=0 the two syzygy generators are the degree-one v_z=(-y,x,0) and constant e_z. On x=0 use v_x=(0,-z,y) and constant e_x, on y=0 use v_y=(z,0,-x) and constant e_y. With deg B=1 on each line, every possible section on z=0 is q_z v_z e_z + (a_z x+b_z y)e_z², with cyclic analogues. At the node [1:0:0], the two values span the monomials e_y e_z and their respective e_z² or e_y². Matching forces the endpoint square coefficients zero and identifies the q values up to a minus sign times the B/M gluing factor at that node. The same argument at the other two nodes kills all six endpoint square coefficients and relates the three q values by three negative signs. A nonzero q can close the circuit only if the product of the relative scalar gluing factors is -1. This product is the coordinate on Pic^0 of the triangle, hence once again (B/M)^2 trivial.

### Three concurrent lines

Let the common point be [1:0:0] in the plane of M, branches parameterized by [s:t] along three distinct directions d_i in the y,z-plane. A degree-one syzygy v_i on branch i can be chosen so its value at t=0 is independent of the constant syzygy w_i (which is perpendicular to d_i in that plane). A possible section on each branch has form q_i v_i w_i+(a_i s+b_i t)w_i². Its common value at the intersection must be divisible in Sym² span(e_y,e_z) by each of three distinct linear vectors w_i. It is therefore zero. This forces q_i=a_i=0, leaving only b_i t w_i².

At the ordinary triple point, functions on the normalization have common value and a first-derivative relation with three nonzero coefficients (the relation among the three pairwise nonproportional tangent directions in a two-dimensional plane). Higher coefficients are independent because the conductor contains t² on each branch. Twisting by B adds only a multiple of the common value to this relation; the common value is already zero. Thus descent requires sum lambda_i b_i w_i²=0. The three distinct squares are independent in the three-dimensional symmetric square of a two-space (degree-two Vandermonde). Since every lambda_i is nonzero, every b_i vanishes. No sections exist for any B gluing.

## Conclusion

In every singular plane cubic sector the conormal section of a double primary cubic vanishes identically, so F is singular along the positive-dimensional curve C, contradicting isolated singularities. The smooth D case is the prior four-normal-summand proof. Hence uniqueness of the plane cubic is impossible for the transitive isolated orbit.

There are at least two plane cubics through nine points by this exclusion (one always exists by dimension 10 vs 9). If the entire plane-cubic system has a nonzero fixed divisor, it is Galois invariant and has degree at most two. Transitivity puts all nine marks either on it or off it. In the first case they lie on a conic, and in the second all residual equations have degree at most two, again putting them on a conic. Thus outside the conic alternative the system has no fixed curve. Choose one rational cubic; for each of its finitely many geometric components choose the nonempty linear-open condition that a second cubic not vanish on that component. A finite rational grid finds a second rational cubic satisfying them. Their proper intersection has length nine and contains the nine distinct marks, so is exactly the reduced marked scheme. This proves the stated dichotomy and supplies the coprime rational pencil effectively.

The proof has used only fixed-degree algebraic operations and geometric tests and thus is primitive recursive over Q. It does not imply any local-solubility condition on the selected roots: the exact transitive split-root failure and rank-two arithmetic obstruction remain. It does not solve the proper-span nine-site isolated rank-five case or the larger full-span orbit cases.

Three archive lenses: [relative inclusion tests](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9) motivate keeping the derivative in its actual conormal subspace; [named Kummer chains](https://github.com/eliottcassidy2000/math/commit/26a926a9e03164f87a3816ee9c8a7913624579c9) distinguish nontrivial 2-torsion from degree zero; [same-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) motivate the actual node/cusp/concurrency compatibility rather than trusting component dimensions. The literal triple-line gluing signs supply the needed square-class boundary.
