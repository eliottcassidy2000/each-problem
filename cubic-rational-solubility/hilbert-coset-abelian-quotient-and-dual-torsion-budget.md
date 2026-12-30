# The Abel-fiber Hilbert register also compiles abelian quotients and dual torsion budgets

2026-12-30. This extends [Hadamard's actual Abel-fiber construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798615868004819) and its [blockwise Gotzmann bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798615891780549). The relevant source is Astra's quotient A=J/pi^*J_0 and norm kernel B in [§10.1](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex#L1194-L1210). This is a uniform geometric presentation compiler on finite algebraic input varieties/group-law graphs, not a seed-height theorem.

## 1. Cosets as Hilbert points

Let J/K be a presented projective abelian variety in P^N, with explicit addition/inversion graphs. Let H be a presented abelian subvariety (connected), h=dim H. The degree of H in the embedding is E, computable from its Hilbert polynomial. Every coset x+H is isomorphic to H, and the restriction to H of the translated O_J(1) is algebraically equivalent to O_J(1)|_H because translations act trivially on numerical divisor classes. By Riemann-Roch for an abelian variety (tangent bundle trivial), every coset has the SAME Hilbert polynomial
    P_H(t) = (E/h!) t^h.
For h=0 (the singleton identity subgroup) this means P_H=1. One may also use the direct Hilbert polynomial of H rather than the degree formula.

The quotient J/H exists as an abelian variety, J->J/H is smooth proper with geometric fibers the reduced cosets. The corresponding flat family defines a map into Hilb(P^N). This map is a closed immersion. Geometric injectivity follows because distinct cosets are disjoint and never define the same subscheme. Its differential at a geometric point is the map from the quotient tangent space to H^0 of the normal bundle of the fiber, and the normal bundle is the pullback of the tangent space of the quotient. The differential is the constant-section inclusion (an isomorphism for the connected H since H^0(O_H)=Kbar). Thus it is unramified. Properness and universal injectivity imply closed immersion. Applying the usual Hilbert-Grassmannian embedding therefore makes this actual quotient into a presented projective variety, even though a rational point of J/H may not lift to a rational point of J.

For arbitrary smooth closed subgroup with finitely many components the same argument holds with the derivative a diagonal injection into the direct sum of component sections, and the Hilbert polynomial equals the sum over component cosets. This is useful for a finite isogeny kernel as well.

## 2. Direct Gotzmann cutoff and equations

Use Gotzmann's regularity theorem for the saturated fiber ideal (one source is [Dellaca, Theorem 2.7 and the preceding representation](https://arxiv.org/pdf/1410.8612#page=3)). Compute its representation
    P(t)=sum_(i=1)^s binom(t+a_i-i+1,a_i),  a_1>=...>=a_s>=0.
For each residual degree k descending from deg P to zero, take n_k=k! times its coefficient of t^k, append n_k terms whose a_i=k, subtract them by the hockey-stick identity, then update the index. The actual Hilbert polynomial is admissible, so these are nonnegative integers and the process has at most h+1 stages; polynomial coefficient manipulation is primitive recursive even if a number of terms is huge. Its output s is the saturated-ideal regularity bound. One can use degree s+1 conservatively in the Hilbert embedding.

Let m=s+1 and V be the space of ambient homogeneous forms of degree m. At x, the marked Grassmannian point is the subspace
    I(x+H)_m={F in V : forall y in H, F(x+y)=0}.
It has known dimension dim V-P_H(m). On each Grassmannian chart use an RREF basis matrix of that rank, impose the displayed universal polynomial-vanishing checks for every row, and impose the literal group-operation graph. These are bounded first-order formulas over algebraically closed fields. Effective elimination/polynomial algebra computes equations for the graph of x->I(x+H)_m and its image. Scheme structure: the image is proper, reduced, isomorphic to the quotient by Section 1 and the Hilbert scheme embedding; taking the reduced closed image yields exactly that variety. ACF formula elimination here has PR complexity in the finite input sizes (standard effective elimination and projection with degree bounds); it does not seek rational points on it.

Similarly the addition graph of the quotient is the reduced closed image of
    (x,y) -> (I(x+H)_m, I(y+H)_m, I((x+y)+H)_m)
and the inverse graph comes from -x. The actual quotient map and identity are given by the same formulas. These are images of proper varieties, and every geometric quotient point has a geometric lift, so the graph images are literally correct. Requiring a K-rational lift instead would lose possible quotient points and is NOT the algorithm.

The quotient-torsor of degree-one Picard classes can use exactly the same construction after translating by a geometric divisor in the universal Hilbert representation; again its descended point is a parameter for all geometric effective representatives, not an assumed K-rational divisor.

## 3. Apply to the two Astra isogenies

With the curve models supplied, Hadamard's Abel-fiber chart gives J=Jac(Y) and J_0=Jac(D), together with norm and pullback maps. Take H=image pi^* computed by closed image. Take B=ker(pi_*) computed from the given graph, retaining the connected component when required; source §10.1 establishes connectedness in the actual ramified triple-cover situation. Section 2 now provides A=J/H, and quotient map q:J->A. The map psi=q|_B is explicit. Let lambda_J=rho-rho^(-1). By the source, lambda_J annihilates H and lands in B. Thus the graph of phi:A->B is exactly the closed image
    J -> A × B,    x -> (q(x),lambda_J(x)).
All identities phi psi=lambda_B and psi phi=lambda_A are testable by polynomial identities on the actual group graphs. This bypasses constructing the dual quotient by a moduli search and yields precisely the group equations/morphism charts required by the finite etale Selmer/Kummer test. The degree/type of the polarization must still be read on the actual resulting projective model, not guessed from a decomposition.

## 4. No explicit dual-variety model for the torsion product

Suppose polarization lambda:A->A^vee has degree D, on A of dimension a. A symmetric ample line bundle M from the projective symmetric Segre embedding gives D=(M^a/a!)², the square of the leading Hilbert coefficient; this is not an assertion that the induced polarization is principal. The finite kernel of lambda is killed by D (characteristic zero), so [D] factors through lambda giving the reverse isogeny mu:A^vee->A, over K, with mu lambda=[D] and lambda mu=[D], the latter by surjectivity. Thus ker(mu) is contained in A^vee[D], of geometric size D^(2a). If T bounds the known A(K)-torsion order using two good residue primes, then mu maps A^vee(K)_tors to A(K)_tors, and
    |A^vee(K)_tors| <= D^(2a) T,
    |A(K)_tors| |A^vee(K)_tors| <= D^(2a) T².
This closes the mixed-regulator torsion budget without constructing A^vee or computing any of its reductions. It suffices for [Shannon's first-vector lemma](https://github.com/eliottcassidy2000/each-problem/commit/87b60e4aa5f599e6df9d1c0478032b5ec714c82c) and [the period-Tamagawa bound](https://github.com/eliottcassidy2000/each-problem/commit/40e659bda888f8da3bd4a6eb1cb50efa8748f330). The actual central L-value cap still has not been supplied without the additional analytic hypothesis, and constructing the earlier cyclic curves/morphism inputs remains a separate obligation.

## Archive lenses
- [Riesel A2 polarization and three-torsion gluing](https://github.com/eliottcassidy2000/math/blob/ff6757f89d39f258f23cf3d81a3f8e27f7a2cb89/research/hadamard-riesel-prym-A2-polarization-and-three-torsion-gluing.md): a quotient must retain actual gluing and polarization, not just a rational product up to isogeny.
- [Nonprimitive fixed Prym](https://github.com/eliottcassidy2000/math/blob/ff6757f89d39f258f23cf3d81a3f8e27f7a2cb89/research/hadamard-riesel-nonprimitive-fixed-prym-polarization.md): disconnected kernels have genuine component data; the coset Hilbert polynomial sums all components rather than identifying them with the connected geometry.
- [Actual kernel Voronoi chart](https://github.com/eliottcassidy2000/math/blob/ff6757f89d39f258f23cf3d81a3f8e27f7a2cb89/05-knowledge/results/gauss_cyclotomic_ideal_voronoi_progression_free_20261211.md): naming the actual quotient fiber is stronger than choosing an arbitrary ambient representative. Here the marked degree-m annihilator space names the whole algebraic coset, including rational quotient points with no rational lift.
