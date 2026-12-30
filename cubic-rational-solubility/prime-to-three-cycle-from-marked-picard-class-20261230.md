# Prime-to-three zero-cycle extraction from a marked Picard class

**Theorem (constructive).** Let C/k be a smooth geometrically integral projective curve over a number field, supplied with an effective rational divisor D3 of degree three, a finite Galois extension L/k, and a divisor D over L whose geometric class is fixed by Gal(\bar{k}/k). Suppose deg D is prime to three. Given a finite closed subset Z of C to avoid, a primitive-recursive exact procedure produces an effective zero-cycle on C−Z of degree prime to three. The output degree has an elementary bound depending only on genus and deg D, not on the Galois extension degree or the arithmetic height of D. This construction does **not** require an algorithm for splitting a central simple algebra, nor actual descent of the line bundle representing the Picard class.

The intended application is [Glazer/Astra, pinned 0b14f7cb, Proposition simultaneous-degree-one and Proposition common-twist-evaluation](https://github.com/elliotglazer/astra-6-3-math/blob/0b14f7cbf6266145f800932de93160943de5de23/cubic-surfaces/manuscript/cubic-surfaces.tex). That source proves existence of rational degree-one classes on its cyclic triple covers C and Y. The divisors of degree three are fibers above rational points of the base (for Y use the marked p). The correspondence only needs cycles of degree prime to three, not a particular actual divisor of degree one. Our theorem converts a *supplied representative* of each rational class into such cycles by a finite matrix register. It does not find that representative from mere existence.

## 1. Choose the complementary dimension

Let d=deg D. Since 3 does not divide d, exactly one of d,2d is congruent to 1 and the other to 2 mod 3. Choose a∈{1,2} so ad is not congruent to g−1 mod 3, where g is the genus. Choose the least integer m≥0 such that

    n = ad+3m ≥ 2g+1.

Put D'=aD+mD3. Its rational class has degree n prime to three. Riemann–Roch gives

    W=H⁰(C_L,O(D')),    h=dim_L W=n+1−g,

and 3 does not divide h. Since n≥2g+1, the complete linear system is basepoint-free. Both Astra curves actually have g≡1 mod 3: for C, g=d_branch−2, and for Y, g=3g(D_base)+s_branch−2, with both branch counts divisible by three. Thus for d=1 one can take a=1 in that application.

For d=1, choose the least n≥2g+1 in the allowed residue; n≤2g+3 (including g=0). Hence h≤g+4 and the final cycle degree is at most (2g+3)(g+4).

## 2. A projective semilinear register, no Brauer splitting

For σ in the finite Galois group, σD'−D' is principal. Compute a nonzero rational function t_σ with

    div(t_σ)=σD'−D'.

For f∈W, define T_σ(f)=t_σ σ(f), a σ-semilinear automorphism of W. Indeed div(T_σ f)+D'=σ(div(f)+D'). Its factor-set ambiguity is scalar, since two functions with the same divisor differ by a nonzero constant. Thus the T_σ define an honest projective semilinear action. In particular their conjugation action on End_L(W) is an honest semilinear Galois action. Compute

    A = {a∈End_L(W) : T_σ a T_σ⁻¹ = a for every σ}.

This is a rational linear system on h²[L:k] coefficients. Galois descent gives dim_k A=h² and A⊗_k L=End_L(W). This is the usual central simple algebra attached to the corresponding complete linear system. No assertion A≅M_h(k) is needed in the actual algorithm.

### Bounded selection while retaining all omitted places

Extend L for the test polynomial to a splitting field of the finite support of Z. At a geometric point z of Z, evaluation of sections in a chosen local generator of O(D') is a nonzero row l_z∈W^*, by basepoint-freeness. For a matrix a in A define

    P(a)=disc(det(XI−a)) · ∏_{z∈Z(\bar{k})} det([l_z a^j]_{0≤j<h}).

The matrix in each determinant has h rows, indexed by powers j. Its polynomial degree is h(h−1)/2 in the entries of a. The discriminant has degree h(h−1); consequently P has total degree at most

    B=h(h−1)+#Z(\bar{k})·h(h−1)/2.

P is not the zero polynomial on A: after scalar extension A becomes all matrices. Choose a diagonalizable matrix with pairwise distinct eigenvalues, whose h eigenvectors form a basis avoiding the finite set of proper hyperplanes ker(l_z). Such bases exist because an infinite field is not a finite union of proper linear subspaces, and a generic invertible matrix avoids all of them. In an eigenbasis the displayed determinant is a product of all evaluation values times a nonzero Vandermonde determinant. Therefore P is nonzero.

Take a k-basis a_i of A. A nonzero polynomial of total degree B over any extension field cannot vanish on the entire grid {0,...,B}^{h²} in characteristic zero, by repeated univariate interpolation. Enumerate this bounded grid and choose the first a=Σ c_i a_i with P(a)≠0. It is regular semisimple, and no eigenline vanishes at any z∈Z. Note that P itself need not have coefficients in k; the grid argument still applies, and exact tests take place in the finite splitting fields.

## 3. The marked eigenline gives an effective closed cycle

The characteristic polynomial χ_a(X) is monic of degree h and belongs to k[X], because the conjugation condition preserves it. It is squarefree by our selection. At least one irreducible factor has degree e prime to three, since the sum of factor degrees is h and 3 does not divide h.

Take a root θ of that factor and E=k(θ), so [E:k]=e. In the scalar extension LE the θ-eigenspace of a is one-dimensional, computed by Gaussian elimination. Let f be any nonzero vector on it. The divisor

    D_eff=div(f)+D'

is effective, has degree n, and avoids Z by the observability determinants above.

For every automorphism fixing E, the projective semilinear action carries the θ-eigenspace to itself. Consequently its effect on div(f)+D' fixes this divisor. Taking a common finite Galois extension of E containing all our data shows D_eff is a Galois-invariant divisor; its closed support with integral multiplicities therefore descends as an effective divisor over E. The projective ambiguity in T_σ disappears on divisors, so there is no requirement that f itself descend as a rational function over E. Trace/pushforward to k gives a cycle of degree

    n e,    with 1≤e≤h, 3∤n e.

This is the promised finite construction. In particular, even if the degree-one rational point of the Picard *scheme* does not correspond to a line bundle over k (Brauer obstruction), the prime-to-three cycle construction remains valid. In Astra, local solubility would kill that obstruction anyway.

For the common-twist evaluation of degree N prime to three, apply the construction to both supplied Picard classes, taking Z precisely the finite excluded locus on Y. Their effective cycles have prime-to-three degrees. Pull back the product cycle to the degree-N finite étale incidence and push it to the cubic surface. Its degree is N n_C e_C n_Y e_Y, still prime to three. Trace from k to Q multiplies by [k:Q], also prime to three in the source construction. The Cassels–Swinnerton-Dyer descent theorem can therefore be used exactly as before. An actual PR conversion from the resulting arbitrary-degree certificate to a rational point still requires quantitative Coray–Voisin degree reduction, except in the already [covered degree-four](https://github.com/eliottcassidy2000/each-problem/commit/f5abaded4b6e22d46a189abcd6448d125141527d) or degree-five cases.

## 4. Why the arithmetic operations are bounded

All computations with finite number fields and their conjugates are bounded exact algebra. The Riemann–Roch computations required are on *explicit divisor input*, not on an unknown rational Picard class. They can be implemented by bounded polynomial linear algebra, for example as follows. Embed the smooth curve in projective space by its supplied model. For a divisor H over a known field, choose a homogeneous form q vanishing along its positive part H_+: for each support point choose a linear form over its residue field that vanishes there but not identically on C, take its field norm and multiply with the requisite multiplicity. This gives a form nonzero on C, with div(q)≥H_+. Increase its degree by multiplying by any form nonzero on C until its degree b exceeds an effective homogeneous regularity bound of the supplied ideal (obtainable from fixed polynomial Gröbner/ideal-module degree bounds). Then every section of O_C(b) is represented by a homogeneous degree-b polynomial. The map f↦qf identifies H⁰(O_C(H)) with the subspace of these sections vanishing on the effective divisor div(q)−H. These are exact linear constraints from local jets at specified closed points. Smoothness permits a nonzero partial derivative or suitable local parameter, and truncated Taylor expansions only require the given finite vanishing orders. Quotient out the degree-b ideal component by bounded coefficient linear algebra. This constructs W and the one-dimensional spaces for the functions t_σ with no unbounded section search. It also computes the finite divisor of a resulting section by finite intersection and exact subtraction of marked divisors. For standard divisor arithmetic implementations see [Hess, Computing Riemann–Roch spaces in algebraic function fields](https://doi.org/10.1006/jsco.2001.0513) and [Khuri-Makdisi, Linear algebra algorithms for divisors on an algebraic curve](https://arxiv.org/abs/math/0105182).

The finite-scheme eliminations, field operations, polynomial factoring by coefficient bounds, and matrix-grid evaluation have primitive-recursive size bounds in these explicit input presentations. No analytic approximation, existential search through rational divisors, or splitting of A over k is involved.

## 5. The precise missing generator-bank interface

Existence of a k-point of Pic¹ is weaker than having the supplied D. Here is a distinct conditional route that would supply the latter without a search on Pic¹. Assume effective projective models for Pic¹, J=Pic⁰, the map of finite degree

    [3]_{D3}: Pic¹ → J,    x ↦ 3x−D3,

and Abel divisor-representative charts, and a primitive-recursive finite list of representatives of J(k)/3J(k). If Pic¹(k) is nonempty, the image of its rational points under this map is a coset of 3J(k). Thus at least one rational bank representative has a k-point in its inverse fiber. Each fiber is a finite scheme, and one can decide its rational points by bounded elimination and number-field factoring. A rational Pic¹ class is then explicit; the geometric Abel fiber supplies a divisor representative over a finite extension by bounded algebraic-point extraction (using a nonempty finite linear section of its projective embedding and factoring a zero-dimensional coordinate algebra). Taking a finite Galois closure is bounded. For the marked norm torsor on Y one can reduce the same bank to B(k)/3B(k), with B=ker(π_*:J(Y)→J(D)), since its degree-three reference divisor is π*p of norm 3p. The norm condition is not subsequently required by the incidence correspondence itself.

The needed bank is arithmetic, not just a finite algebraic scheme. It follows from a PR bound on the rank and regulator for a fixed effective symmetric ample height on J or B. To see this, suppose a PR height-comparison constant C gives |h−hat h|≤C. Bounded absolute projective height gives a PR bound on the number of degree-[k:Q] coordinate ratios, by the integral minimal-polynomial coefficient bound from Mahler measure. The first J multiples of a non-torsion point of canonical height ≤1/J² would then be too many distinct points in the box h≤C+1, so the nonzero lattice squared norm has a PR lower bound 1/J². Minkowski's second theorem turns the regulator cap U and rank cap R into independent vectors of length at most R^(R/2) sqrt(U) J^(R−1); reducing each fundamental-parallelepiped coefficient modulo three gives a representative of bounded norm, at most 3R times that vector length. Enumerating all k-points in the resulting projective height box therefore gives the desired quotient bank, including torsion. For an elliptic curve over Q the [full-BSD theorem](https://github.com/eliottcassidy2000/each-problem/commit/9f4b740ab476cbebc87de88635e3646343ff26d0) already supplies such bounds by the analytic leading coefficient. For general Jacobians over arbitrary number fields, the full leading-coefficient formula plus uniform analytic and period estimates would be extra inputs; general finiteness of Tate–Shafarevich groups by itself supplies no regulator bound. Even an exact finite rank or Selmer-dimension computation does not automatically make a rational point search primitive recursive.

Thus the new result removes the effective Brauer-descent/moving-divisor difficulty after a supplied rational Picard class. The remaining arithmetic gate is a bounded Picard representative bank (or a different direct construction of these specific marked classes). Neither the existence proof nor bare PR yes/no cubic solubility supplies such a bank.
