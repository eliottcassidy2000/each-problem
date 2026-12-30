# Strong BSD gives PR full Mordell–Weil basis extraction and finite-cover rational witnesses over Q

This extends the [reviewed short plane-cubic witness proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/fe37190320e96d16f8b2e7d6bb386c17cd413e74). The only unproved arithmetic premise is full numerical BSD for elliptic curves over Q, as identified by the earlier proof's source mapping. These are explicit primitive-recursive constructions, not consequences in IΣ₁ or claims about arbitrary higher-dimensional cubic varieties.

Use the notation of that proof. From an integral short model of E/Q, its modular Mellin/Jensen estimates, full numerical BSD, elementary x-height comparison and Minkowski give PR integers R,U,Q,M,C such that:

* r=rank E(Q)≤R, R≥1;
* every nonzero free lattice vector in the canonical half-x height norm has length>1/(2Q);
* the first r successive minima are at most M, with M=2 R^R max(1,U)(2Q)^R, where U bounds the numerical BSD regulator;
* `|2ĥ(P)−h(x(P))|≤C` for every P, including the projective x-value of O.

The torsion order is bounded by the integer T₀ obtained from two good primes. All these quantities are finite arithmetic bounds on the input Weierstrass coefficients; no actual basis or analytic rank needs finding to compute them.

## 1. Full PR Mordell–Weil generating set

Let Λ be the free Mordell–Weil lattice in its real Euclidean space, with norm²=ĥ. If r>0, choose r linearly independent vectors e_i∈Λ with norm≤M (successive minima). Choose rational points lifting them. Every free vector v∈Λ has unique real coordinates a_i relative to these vectors; subtracting Σ floor(a_i)e_i puts it inside their fundamental parallelepiped with norm≤rM≤RM. Thus the new vector has a rational lift represented by subtracting the same integral combinations on E(Q). Torsion does not affect height.

Take B_gen=2R²M²+C and enumerate all rational x-values a/b with |a|, b≤2^(2 B_gen), b>0, solve y²=x³+Ax+B₀ by exact rational square tests, and include O. Call the resulting finite list S. It contains every point of canonical height≤R²M², in particular all torsion, all short independent lifts e_i, and at least one point in the fundamental parallelepiped class of *every* point relative to their Z-span. It follows directly that S generates E(Q). In rank0 all rational points are torsion, so the same list contains the entire group.

This is already a primitive-recursive generating list; it does not assume or perform saturation.

## 2. Exact bounded independence and coordinate extraction

We can also remove redundancy without any numerical canonical-height comparisons.

Because the rational x-enumerator includes points up to the crude integer bound rather than an exact logarithmic inequality, every point of S still has a uniform norm bound, for example L₀=2RM+2C+2: indeed h(x)≤2B_gen and hence ĥ≤B_gen+C/2. Increase L₀ if needed to make it≥1.

Consider any k independent free vectors among S, 1≤k≤R, and their real span V. The saturation Λ_V=Λ∩V is a rank-k lattice; it is discrete and contains the k chosen independent vectors. Its shortest nonzero length exceeds 1/(2Q). As in the lattice packing proof, its covolume is at least (1/(2Q√k))^k (an inscribed cube in the disjoint ball radius1/(4Q)). With respect to any lattice basis of Λ_V the chosen vectors and any other vector in S∩V have integer coordinate columns. Cramer's rule expresses the latter in the chosen independent basis as a_i/d with integers d≠0,a_i. By Hadamard's inequality, the absolute determinants of the chosen columns, and of each replaced-column matrix, in geometric coordinates are at most L₀^k. Dividing by covolΛ_V therefore gives the integer bound

    1≤|d|≤J, |a_i|≤J,     J=(2Q R L₀)^R.

Choose positive d by reversing signs if necessary. This bound also covers a free-zero point (d=1, a_i=0). It does not require knowing Λ_V or the basis used in the existence proof.

Let F=T₀! and consider a finite subset of S. If the free vectors are dependent, take a maximal independent subset and one vector in its span. The above bound gives a nontrivial integer relation modulo torsion with coefficients of absolute value≤J. Multiplying by F kills torsion and makes an actual relation in E(Q), with coefficients≤FJ. Conversely any nonzero actual integer relation implies free dependence. Hence free independence of a subset of size at most R+1 is decided by enumerating all coefficient tuples in [−FJ,FJ], excluding all zero, and evaluating exact elliptic group sums. A larger subset is automatically dependent by the rank bound. In the zero-dimensional case a torsion point itself supplies the bounded relation F P=O. All operations are PR, with no hidden relation-lattice enumeration.

Greedily choose a maximal independent sublist v_1,...,v_r⊆S by this test (since S generates, it spans the entire free space). For each P∈S, enumerate positive d≤J and integers |a_i|≤J until

    F (d P−Σ_i a_i v_i)=O.

The existence proof ensures success within this finite range. The resulting rational coordinate vector (a_i/d)_i of P in the free quotient is unique by independence. Thus the finite list of coordinates is computed exactly, not through approximated heights.

The additive subgroup of Q^r generated by these coordinate vectors is precisely the whole free lattice in the chosen real basis. Clear denominators by a common positive integer, compute an integral column-Hermite normal form while tracking unimodular column combinations, and divide by the denominator. This gives a Z-basis of the free lattice and explicit integer combinations of S lifting its elements to E(Q). All standard HNF/Euclidean steps are bounded integer operations. The torsion subgroup is exactly the subset of S with F P=O, again by the previous inclusion of all torsion.

Thus full numerical BSD implies a PR algorithm returning **actual rational point lifts of a Mordell–Weil basis and the full rational torsion group for E/Q**. In particular the rank computation is an output, not a premise. Different output lifts can differ by torsion, as expected. The proof uses no effective Faltings-height bound, Lang–Silverman conjecture, analytic zero separation, or separate saturation algorithm.

## 3. General finite-morphism genus-one witness compiler

**Theorem.** Assume full numerical BSD over Q. Suppose the input consists of:

1. a smooth geometrically integral projective genus-one curve C/Q and elliptic target E/Q, with finite projective equations;
2. a supplied finite nonconstant morphism π:C→E defined over Q and its degree d≥1 (or an integer upper bound on d);
3. an optional forbidden effective divisor Z on C, presented by equations for its support, with supplied degree upper bound b≥0 (so it has at most b geometric support points).

Then an actual Q-point of C outside Z can be found by a PR algorithm if one exists, or its absence decided. This applies to variable d,b, under the stated finite graph/model input; it does not assert that a bounded cover map can be constructed for an arbitrary higher-dimensional cubic.

Proof. If C(Q)≠∅, choose some rational P₀ for the existence proof (the algorithm need not know it). The pointed curve (C,P₀) identifies with its Jacobian J over Q. Subtract π(P₀) from π: the resulting origin-preserving nonconstant morphism J→E is an isogeny φ by elliptic-curve rigidity, with degree d. Its dual isogeny over Q satisfies φφ̂=[d], so dE(Q)⊆φ(J(Q)). Consequently π(C(Q))=π(P₀)+φ(J(Q)) contains the entire coset π(P₀)+dE(Q). Equality with that smaller coset is not asserted. In the special case of an explicit n-cover, the sharper inclusion/equality holds with n in place of d, since π(P+T)=π(P)+nT. Use k=d in general, k=n for the n-cover case, or k=D! if only a degree upper bound D is supplied (d divides D!). Reduce free coordinates of π(P₀) modulo k using the r short independent vectors e_i from the existence estimate. This gives a representative P' of a contained coset with norm≤krM. If rank is positive, the b+1 distinct points

    P', P'+k e₁, P'+2k e₁, ..., P'+b k e₁

all belong to that coset and have norm≤k(R+b)M. Each fiber has a rational point, and the fibers are disjoint, so at least one fiber has a rational point outside the at most b forbidden support points. If rank zero, all points of E(Q) are torsion and have height zero, so every rational image point is covered by the same bound. (This also handles an insoluble complement when every rational point lies on Z.)

Consequently the integer x-height bound

    B_cover = 2 k² (R+b)² M² + C

suffices. Enumerate rational E-points by the same bounded x/y search with numerator and denominator ≤2^(2 B_cover); include O. No rank decision is needed. For every target point, enumerate all rational points of its finite fiber and check they lie outside the forbidden support.

The fiber operation is uniformly primitive recursive in the supplied presentation. If the graph is supplied by projective equations, take it directly. If π is supplied by rational coordinate formulas on a dense open, in each product of projective charts adjoin inverse variables to enforce the nonzero denominators, equate target coordinates to the formulas, and eliminate the inverse variables to obtain the closure of the generic graph. The actual morphism graph is closed and irreducible, and its intersection with any nonempty chart is the closure of that dense generic subset. Thus apparent denominator zeros, including the target origin, are not dropped. Effective field ideal membership ([Hermann bound in Aschenbrenner](https://arxiv.org/abs/math/0305172)) and [Dubé's Gröbner degree bound](https://epubs.siam.org/doi/abs/10.1137/0219053) give PR linear-algebra degree bounds in the variable input dimensions and polynomial degrees. After fixing a rational target point, each domain chart is zero dimensional because the morphism is finite of degree d. Compute univariate eliminants for each normalized free coordinate (nonzero polynomial or 1 for an empty chart), enumerate all rational roots via the rational-root test, and verify all tuples against the graph and source equations and forbidden-support polynomials. This enumerates actual rational points, not just closed points or zero-cycles. The finite graph representation and bounded enumeration do not depend on the rank.

This proves the general supplied-finite-morphism compiler (the degree-d image-coset extension independently suggested by Ramanujan in the team's discussion). Standard explicit models such as binary quartic 2-covers, ternary cubic 3-covers, and quadric-intersection 4-covers fall in this format using their classical Jacobian and map formulas, e.g. [Fisher–Sills](https://arxiv.org/abs/1103.4944). The special plane cubic affine case is n=3,b=3. The theorem remains conditional on full numerical BSD; it does not automatically supply the requisite cover for other varieties or an effective IΣ₁ formalization.
