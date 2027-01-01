# GLn source pass: finite derived-depth and optimal local torsion-power detectors

2027-01-01. Read actual [Challenge.lean 36751–37350](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L36751-L37350), continuing the [profinite derived-limit proof](https://github.com/eliottcassidy2000/each-problem/commit/eb76771d27882ced193c393739b2b3aee2ef2b1f). Source read only: no Lean build. The range contains EigenformTheorem, AutomorphyTheorem, DeterminationTheorem, TowerTheorem, FullCurveTheorem, NormalisationTheorem, ExactMatchingTheorem, ExactTowerTheorem, pro-p reciprocity and geometric uniqueness clauses, a Shtuka existence proposition and Chevalley/adelic definitions. Most named theorems here are definitions of propositions; the visible comp_inv_left_eq_iff and matrixAt_exp proofs use sorry. We isolate two group/local algebra deductions without claiming the global anabelian or automorphic assertions.

## 1. Exact descent level for a finite kernel card

The final clause of [ExactMatchingTheorem L36915–36925](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L36915-L36925) asserts that every ambient-normal subgroup N open in the geometric kernel at the inverse limit is a comap of a subgroup in a finite tower stage.

This group-theoretic part actually needs neither asymmetry nor automorphic parameters. Let P be a topologically finitely generated pro-p group and E->G be a profinite extension by P, with a cone onto a chain E_k->G whose kernels are P/D^kP (k>=1), and compatible surjections f_k:E->E_k over G. The previous pass proves that the kernel of f_k is exactly the closed derived subgroup D^kP: it is contained in P, restriction to P is onto, and Hopficity of the finitely generated quotient forces the exact kernel. Let N be normal in E, contained in P and open relative to P. Write [P:N]=p^e.

Then the **least positive stage** through which N descends is

    k_min=max(1, derived_length(P/N)).

Moreover for e>=2,

    k_min <= ceil(log_2 e),

and for e=0,1 choose k=1. (The source's indexing begins with k=0 for the first positive derived quotient, so subtract 1 to get its index.)

Proof: the condition N=f_k^(-1)(M) is equivalent to ker f_k⊆N, i.e. D^kP⊆N. Taking its image in the finite p-group Q=P/N gives D^kQ=1. Whenever this holds, M=f_k(N) is normal in E_k, contained in the kernel of E_k->G and has relative index p^e, hence relatively open. The same equivalence follows by pulling any proposed M back. For the bound, the lower central series gamma_i(Q) has class c<=e-1 for e>=2: if nonabelian, the abelianization has size at least p² (cyclic abelianization of a finite p-group forces cyclicity by the Frattini/ maximal-subgroup argument), and every further nontrivial lower-central factor has size >=p. In the abelian case the class is one. Since D^kQ⊆gamma_(2^k)(Q) by [gamma_i,gamma_j]⊆gamma_(i+j), 2^k>=e implies D^kQ=1. This proves the explicit bound. No canonical markings or coherent choice of section of the quotient are needed.

The logarithmic order cannot be replaced by o(log e) across arbitrary finitely generated pro-p groups. Take the finite upper unitriangular group U_t(F_p) with t=2^(r-1)+1. Its kth derived subgroup consists of entries on superdiagonals >=2^k: multiplication/commutator gives inclusion, and [I+aE_ij,I+E_jl]=I+aE_il realizes every needed generator by splitting a long gap in two. Thus its derived length is r, while e=t(t-1)/2 is Theta(4^r). This sharpens the scale of the general stage compiler, not a claim of sharp constants for fixed-genus surface groups.

What remains of the source's exact matching theorem is the trace equality under the supplied geometric, eigenform and asymmetry hypotheses. Finite quotient descent alone cannot give that equality or any anabelian uniqueness assertion.

## 2. One optimal power detects torsion eigenvalues in bounded local degree

The actual [HasNonzeroWeights condition L36880–36884](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L36880-L36884) asks for a group element e with det(r(e)^j-1) != 0 for EVERY positive integer j. This universal power check says precisely that no eigenvalue of r(e) is a root of unity.

For matrices M in GL_n(Q_p) the entire infinite bank has the following **minimal universal single exponent**:

    B(p,n) = p^A * lcm_{1<=f<=n}(p^f-1),
    A=max{a>=0: phi(p^a)<=n},  phi(1)=1.

Then det(M^B-I) != 0 iff det(M^j-I) != 0 for every j>=1. No smaller positive exponent in the divisibility order works for all GL_n(Q_p) matrices. In particular the actual source's condition on a single supplied matrix can be checked by a bounded determinant operation if that matrix is defined over a specified finite local field K: use B(p,n[K:Q_p]) as a sufficient bound. No effective existence of the required group element follows.

Proof: an eigenvalue has degree <=n over Q_p. If it is a root of unity of exact order p^a m with gcd(p,m)=1, its p-power and prime-to-p parts are powers of the same eigenvalue. The prime-to-p part lies in the unramified extension of degree ord_m(p) (ord_1=1), because reduction and the unique unit-root lifting identify it with a finite-field root of unity. The p-power part generates a totally ramified cyclotomic extension of degree phi(p^a), from the shifted Eisenstein cyclotomic polynomial (the a=0, or trivial p=2 part, has degree one). These two fields are linearly disjoint. The degree of the root thus equals phi(p^a) ord_m(p). In particular each root order divides B. If any eigenvalue is a root of unity, its Bth power is one, so det vanishes; conversely if det vanishes at any power then some eigenvalue is a root of unity (triangularize over the algebraic closure; Jordan blocks cause no exception).

For minimality, every prime-to-p order p^f-1 for f<=n occurs in the unramified degree-f extension, and p^A occurs in the cyclotomic extension of degree <=n. Realize each as an eigenvalue using its minimal-polynomial companion matrix and pad to n with scalar p, not a root of unity. All conjugates have exactly the same order; hence any working exponent must be divisible by every listed order, and therefore by B. After extension of the base to K, the absolute degree of any eigenvalue is <=n[K:Q_p], giving the stated sufficient compiler (no claim this is optimal for every particular K).

This also marks an essential source limitation: r takes values in matrices over PadicAlgCl p. Without finite-degree control there is no universal fixed exponent even at n=1. Given any exponent choose a root of unity whose order fails to divide it. The single-element test remains finite once its entries' field of definition is supplied, but the source has no uniform degree or global group-element search bound in this declaration. This is not a PR solution of the full weight existence, cubic rational solubility, or normalized automorphic matching problem.

## Exact finite controls and cross-links

For p=2,3,5,7,11 and n=1,...,7 enumerate prime-to-p orders m by the union of divisors of p^f-1 for f<=n. Compute literal ord_m(p); enumerate p-power exponents a with phi(p^a)<=n and retain products with phi(p^a)ord_m(p)<=n. Compute the exact lcm of these orders independently and compare with the formula. All 35 banks, 1,919 degree comparisons pass. E.g. B(7,4)=136800, from 44 eligible orders. This tests the order compiler, not a Lean proof or the analytic Galois representation.

Three archive lenses:
- [Tail shape completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a) separates a finite test from the unscreened tail. A finite group quotient has an actual derived depth, whereas an infinite inverse limit need not have a uniform stage total.
- [Adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51) prices a marked observation by its needed order; the ceil(log2 e) bound is a genuine finite layer certificate here.
- [Lucas versus Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) keeps each finite clock separately. The lcm of p^f-1 is the literal simultaneous torsion detector; it is stronger than testing only the largest f.
- Peer Hadamard's [Paley character Smith carry law](https://github.com/eliottcassidy2000/each-problem/commit/791f5ad570cdebbf7ea08bbdde133c597adf7688) illustrates exact finite p-adic exponent registers beyond a scalar trace. The power detector is about root-of-unity eigenvalues, not Smith valuation, and the stage bound is about the finite geometric kernel quotient.

Next: can the actual section of the surface pro-p quotient supply a uniform degree field for the family of trace representations, independently of the depth N? A finitely generated compact source and a continuous representation over the algebraic closure is a natural test (a finite generating tuple itself lies in a finite coefficient extension, which is closed; the whole closure lies there), but the ambient Galois extension in this declaration is not supplied with such a finite generating tuple. No new global arithmetic dependence is filled here.

Next contiguous source audit begins L37351.
