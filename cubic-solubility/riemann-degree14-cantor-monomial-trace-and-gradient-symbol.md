# The degree-14 trace compiler: a unique ternary Cantor monomial exception, excluded by a ramified gradient symbol

2026-12-30. Extension of the [trace-adaptive orbit compiler](https://github.com/eliottcassidy2000/each-problem/commit/9418585d7f0d8981ff7d87618867d1a3ba3c2175). Distinguish exact monomial trace spaces, leading-residue flags, arbitrary trace spaces and actual singular cubic geometry.

## 1. No bank of mere fractional-linear reparametrizations can solve the third drop

Let E/Q have degree 14, V the span of six point coordinates, W=V^perp for trace. For any primitive theta define the s-drop subspace U_s(theta)=sum_{j=0}^{s-1} theta^j V. The trace compiler requires U_s(theta) != E; equivalently W contains u,theta u,...,theta^(s-1)u for some u!=0.

If alpha=(A+B theta)/(C+D theta), AD-BC!=0, then multiplying U_s(alpha) by (C+D theta)^(s-1) gives U_s(theta). Indeed the s degree-(s-1) binary forms (A+B t)^j(C+D t)^(s-1-j) are a basis of polynomials of degree at most s-1, by invertible symmetric power. Thus all drop dimensions are exactly PGL2-invariant. Searching infinitely many fractional-linear replacements does not change the answer. This is the residue-interpolation analogue of our earlier fixed weighted-congruence obstruction; a genuinely new primitive-element carrier is required.

For any fixed finite bank of primitive theta's there are even rational eight-dimensional W with zero third-drop intersection for EVERY bank member. For a single theta take W=span(theta^i : i in {0,1,3,4,6,7,9,10}). Multiplication by theta or theta² involves no degree reduction (max exponent 12); the displayed exponent set has no three consecutive integers, so no u!=0 can satisfy the three powers. Equivalently the map E -> (E/W)^3, u -> (u,theta u,theta²u) mod W, has rank14. This full-rank condition defines a nonempty Zariski-open on the rational Grassmannian. The finite intersection for the bank is nonempty by irreducibility. In dual coordinates use a variable 6x14 rational constraint matrix L: each stack of L,L theta,L theta² has a 14-minor not identically zero. The product of selected minors has degree at most 14 times the bank size; include a nonzero 6-minor of L. A bounded rational grid constructs a simultaneous counterspace. This proves a fixed finite bank obstruction for arbitrary linear trace spaces, NOT that any such space is realized by a singular cubic.

## 2. A sharp monomial exception is the first three-level ternary Cantor word

Suppose theta is primitive and W is exactly the span of eight distinct powers theta^s with 0<=s<14. An arithmetic progression s,s+d,s+2d in these eight exponents gives the required u=theta^s, alpha=theta^d, provided alpha is primitive.

An exhaustive but tiny exact 2^14 census gives the complete result: the maximum 3-AP-free subset of {0,...,13} has size8, and its UNIQUE size-eight instance is
   S={0,1,3,4,9,10,12,13}={a+3b+9c : a,b,c in {0,1}}.
All other 8-subsets (3002 of 3003) contain a progression with difference at most6. There are 15 size-eight subsets avoiding ODD-difference progressions. Reproducible exhaustive test: for mask 0..2^14-1, inspect all a,d>=1 with 0<=a<a+d<a+2d<=13 (include a=0), forbid masks containing all three, and record maximal cardinality and masks. The exceptional word is recognizably a ternary Cantor digit set, not a numerological coincidence.

If E has no quadratic subfield and Tr(theta)!=0, every theta^d with 1<=d<=6 is primitive. Otherwise its field has degree1 (impossible since theta has degree14>d),2 (excluded), or7. In the latter case the nonidentity automorphism tau of the quadratic E/Q(theta^d) has tau(theta)/theta a nontrivial root of unity of order dividing d. The possible nontrivial orders up to6 have cyclotomic degrees 1,2,4; order3,4,6 would yield a quadratic subfield, order5 would require 4|14. Thus only -1 is possible, forcing relative and absolute trace(theta)=0, contradiction. Without these assumptions primitiveness can just be tested directly by the degree-14 multiplication matrix.

With any such primitive AP, apply the peer's verified residue interpolation: lambda=u m_alpha'(alpha) makes each lambda*x_i represented by degree<=10, the cubic pullback is divisible by m_alpha², and the residual degree is <=30-28=2. Factor the homogeneous residual, including infinity; a rational or quadratic point descends by the usual secant. If the whole curve is contained evaluate at a rational parameter. This is a bounded PR positive branch. It is a sufficient test on actual inputs, not an algorithm producing a monomial presentation for every W.

The exceptional set has no nonconstant GP even among polynomials supported in S before taking the field quotient. If v²=uw in Q[t], leading degrees make a numerical AP in S. Therefore their leading degrees must all agree. Subtract c*u from v to cancel its leading term, replacing w by w-2c*v+c²*u. This preserves the relation and the support. Unless v is proportional to u, the new nonzero triple has different degrees, an AP contradiction. Polynomial reduction modulo the degree14 relation can nonetheless change the conclusion, so this is not a field-level nonexistence claim.

## 3. The exceptional trace flag cannot be the symbol of a nonzero singular cubic in a tame Eisenstein chart

Let f be monic degree14 with distinct roots over characteristic zero, theta a root generating E. Put R=f'(theta)*V. The trace residue identity says Tr(theta^s r(theta)/f'(theta)) is the degree13 coefficient of theta^s r modulo f. Thus R is the orthogonal complement of W for the bilinear coefficient functional L(a b)=[t^13](a b mod f). This pairing is unimodular in any monic degree14 polynomial algebra (the power-basis Gram is anti-triangular with anti-diagonal 1), even after an inseparable reduction. No division by a possibly vanishing reduced f' is made. Global scaling of all point coordinates by f'(theta) does not change the projective singularity equations.

In the binomial symbol f=t^14-1, the exceptional S is stable under i ->13-i, so R=span(t^j : j in T), where
   T={2,5,6,7,8,11}.
Consider the 84 by 56 matrix of the evaluated six partial derivatives of a generic homogeneous cubic in six coordinates, using t^T for those coordinates and t^14=1. Columns are triples (i,j,k), 0<=i<=j<=k<6 in lex order. In row (a,b), 0<=a<6, 0<=b<14, put the number of occurrences of a in the triple whose other two exponents sum to b mod14. This is exactly the gradient evaluation, not simply the value map.

The matrix splits into 14 small blocks, indexed by total exponent w mod14. The block's columns are triples of weight w; its six relevant rows are (a,w-T_a mod14), with entry the multiplicity of a in the triple. Here are (w,number of columns,gcd of absolute maximal minors), by exhaustive <=6-row determinants:
0 3 1
1 5 3
2 4 2
3 3 1
4 5 3
5 5 3
6 5 3
7 5 3
8 3 1
9 4 2
10 5 3
11 3 1
12 3 1
13 3 1
All positive. The total nonzero maximal-minor gcd is 2^2*3^6=2916, because disjoint weight blocks factor full minors. For transparency, two explicit 56-row certificates (zero-based row 14*a+b, order as written) are
[4,7,8,9,10,13,21,11,12,24,2,23,37,0,3,38,1,55,27,5,32,63,25,26,66,16,39,40,41,30,54,15,18,69,19,22,53,14,28,31,68,42,45,17,59,36,29,43,46,57,47,50,58,61,64,78]
det 597196800
[4,7,8,9,10,13,21,11,12,24,2,23,37,0,3,38,1,55,27,5,32,63,25,26,77,16,39,40,41,30,54,15,18,69,19,22,53,67,28,31,68,42,45,17,59,36,29,43,46,57,47,50,58,61,64,78]
det -191102976.
Their gcd has only primes 2 and3. The ranks in characteristics 2 and3 are exactly 54 and50; in every other characteristic the rank is 56. Reproducing the minors needs only cubic multisets of size3 on six sites and exact fraction-free elimination. Over an algebraically closed residue field rescale t by a 14th root of any nonzero constant to obtain the same result for t^14-unit, including characteristic7 if the binomial is inseparable. A coordinate rescaling by powers of that root and an invertible algebra map preserve the gradient-kernel dimension.

Now suppose f is Eisenstein at p>3. Extend Q_p by pi with pi^14=p and set z=theta/pi. The normalized polynomial f(pi z)/p is monic integral, reducing to z^14+unit. The supplied monomial W remains exactly the span of z^S after scalar extension (multiplying each basis vector by a nonzero power of pi changes no span). More generally the argument applies to any W whose saturated normalized lattice reduces to exactly span(z^S). The coefficient-residue pairing for the normalized polynomial is unimodular, so its orthogonal coordinate lattice reduces to span(z^T). Choose an integral basis of the orthogonal lattice lifting this monomial basis. The singularity matrix in that basis has integral coefficients and its reduction has full column rank by the table. Hence its generic fibre has zero gradient kernel. A nonzero cubic singular at the marked point cannot exist with this flag.

Thus for degree14 fields with no quadratic subfield, primitive uniformizer theta with nonzero trace, and an exact monomial W presentation, either the AP compiler succeeds or the exceptional Cantor flag is impossible at any Eisenstein prime p>3 for theta. This completely closes that SCOPED presentation/ramification branch. A residue-only presentation with nonexceptional S does not itself lift an AP, so no general classification of actual 14-node fourfolds is asserted.

Additional modular controls: 100 degree14 monic polynomials mod101 with coefficients generated by seed77 LCG all had gradient rank56 in the Cantor residue-dual chart, not just binomials. For example constant-first list [99,92,10,76,23,64,76,14,70,10,56,59,61,45] and monic top term yields rank56. One can lift this polynomial to a characteristic-zero irreducible polynomial by CRT Eisenstein at2. Openness rules out the generic Cantor chart; the full-rank modular controls alone are not a universal theorem for arbitrary f.

## 4. Source and remaining gap

The actual [Astra source, isolated-singularity lemma](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex#L1876-L1932) prices classical Hasse-principle searches for surfaces and threefolds, not this fourfold branch or a PR global height. The [reviewed ten/eleven-node result](https://github.com/eliottcassidy2000/each-problem/commit/656dec13a711572470934309e962965f9e09e0de) is used only for its trace residue formula/degree bound, independently checked here. The peer's new [relative trace low-rank gate](https://github.com/eliottcassidy2000/each-problem/commit/fc61f8f2f52dde5726db46b9224dde5d81e523aa) and K3 canonical pairing discussion in Slack suggest a different route, not implied by this flag theorem. In particular a seven-secant incidence curve need not have a rational transversal. The existence of a suitable monomial presentation or arbitrary third trace progression, or descent from the original residual quintic, remains open. No unrestricted PR decision, witness bound, or IΣ1 formalization follows.

Three archive lenses: [marked Zeckendorf Ferrers split cube](https://github.com/eliottcassidy2000/math/commit/7760b5b795ff60d6657f6b7aaf068307ef8d6c2e) names three binary selections over a split cover, here literally the digits of the unique Cantor word; [weighted nilpotent-residue precision](https://github.com/eliottcassidy2000/math/commit/8c4bd530cbba8fa01d55aca636f07a02a050229a) motivates not dividing by reduced f' when p|14; [Ferrers-optimal triangular evaluation](https://github.com/eliottcassidy2000/math/commit/1232127b30cf8626665f257aa3e3cf8dd59c4f7f) explains the residue pairing as an actual marked polynomial rank test. The new exclusion comes from the whole gradient (84x56), not from AP counting alone.
