# GLn audit: exact split root/coroot phase-lift and weight-denominator register

2027-01-01. Continue [last pass](https://github.com/eliottcassidy2000/each-problem/commit/63124d15df95b9154d72f8037468cdb744e8a849). Read the actual last portion of pinned [Challenge.lean L37351–37779](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L37351-L37779); a separate request for lines 37780–37950 returns empty, confirming EOF for this file. This reaches the end of the contiguous Challenge.lean pass, not the end of the full repository. Source inspection only, no Lean kernel build.

L37351–37383 define Chevalley plane-wave/weak approximate eigenvectors and Arthur form. L37411–37424 give integral root/coroot datum and Split weight/root matrices, including spanning weight lattice and divided powers. L37430–37478 define torus, points, place, Hecke operator, split plane wave and split Arthur property. The source has literal sorry at matrixAt_torus (L37437) and exists_dual (L37498). L37530–37571 define unitary weak containment, smoothness, genericity/Iwahori vector and generic temperedness. L37592–37608 state split-reductive existence, GL specialization, measures and spectrum. L37621–37775 are Results wrappers: within this Challenge file their theorem bodies are sorry, including the literal Mathlib _root_.RiemannHypothesis conjunction at L37634–37637 and arthurForm/genericTempered at L37769–37775. This is a source-level count, not a fresh build or an audit of whether other repository files prove corresponding interfaces.

## 1. The exact arithmetic register behind the split Arthur parameters

Use the literal root/coroot pairing of L37411–37413. Let R,B be r by k integer matrices (rows roots, coroots), A=R B^T, assume A nonsingular, as in the finite-type case. q>1. At L37469–37473, the split Arthur property says that g=(g_j) is unitary on all integral vectors in ker R and that the r coroot reads of g have absolute values q^(d_i/2) for integer d_i (if the supplied Arthur form exists).

Set y_j=2 log|g_j|/log q. Then

```
R mu=0 => mu^T y=0,   B y=d;
y=R^T (A^T)^(-1) d.
```

Indeed the integral kernel spans the real kernel, so y=R^T z; applying B yields A^T z=d. This proves unique absolute-value reconstruction without claiming the existence of the Arthur form or any analytic spectrum result.

There is an exact common invariant for *both* the rational weight denominators and the full phase lift:
```
L0 = B^T Z^r + ker_Z R  inside Z^k
F = Z^k/L0  ~= R Z^k / A Z^r.
```
Here the two summands of L0 meet trivially because A is invertible. The isomorphism is the first isomorphism theorem on the image of R. In particular
```
|F|=|det A| / [Z^r:R Z^k].
e=exp(F)=min positive integer e with e A^(-1) R integral.
```
The last identity is literal: multiplication by e kills the quotient exactly when e RZ^k is contained in AZ^r. Transposition now shows that e is also the **smallest simultaneous denominator** for all vectors y=R^T A^(-T)d with d integral. For an individually specified d its denominator can be smaller. The optimality is for the integral linear model, not a statement that every such d is realized by an sl2-triple or a local automorphic spectrum.

For phases, view g/|g| as a homomorphism Z^k -> U(1). Fix every coroot phase and also its value on a Z-basis of ker_Z R. This prescribes a character on L0, since the two summands meet only at zero. Every character on L0 extends to Z^k (Smith normal form and existence of roots in U(1)); all extensions are a torsor under Hom(F,U(1)), of cardinality |F|. The exact phase ambiguity factors are the invariant factors of F, each a root-of-unity group. Largest possible ambiguity order is e. If only the source's central absolute-value test is supplied, central phases are not fixed: the coroot phase map alone has a torus kernel of dimension k-r plus the finite Smith factors of the coroot row lattice. The finite |F| statement requires the extra *marked central phase* register.

Thus the same finite lattice group gives the complete phase-lift sidecar and the optimal simultaneous rational weight denominator. Its determinant is not necessarily |det A|, and its exponent need not even equal its own order.

### Concrete rank-one and GL_n cases
R=(2), B=(1) and R=(1), B=(2) both have Cartan A=(2). The former F=0 and y=d has integral coordinates; the latter F=Z/2 and y=d/2 admits two phase lifts. Same Cartan, different integral datum.

In the source's GL_n specialization (L37595–37598), R=B has successive rows e_i-e_(i+1); R:Z^n->Z^(n-1) is surjective. A is the type-A Cartan matrix, with cokernel Z/n (the elementary consecutive-difference relations give the generator of order n). Consequently F=Z/n, and the same n is the maximal denominator and the number of possible phases after fixing successive ratios and the product of all n phases. For n=3,d=(1,0), y=(2/3,-1/3,-1/3). No ambiguity in absolute values remains, but a scalar cube-root twist survives the fixed central product.

## 2. Exact replay in general integral pairing model

For 1,500 deterministic sampled pairs R,B of 2 by 3 matrices with entries -3..3 retain the 1397 with nonsingular A. Compute the image subgroup generated by columns of adj(A)R in (Z/|det A|)^2 by literal finite BFS. This is an isomorphic presentation of F since the kernel of the adjugate map on Z^2 modulo det is AZ^2. Compare cardinality to |det A|/gcd of all 2-minors of R, and exponent from all actual subgroup elements to the lcm of coordinate denominators obtained from the generating columns. All 1397 comparisons agree, largest finite subgroup 234. Example (pure integer-model not a Cartan assertion): {"R":[[-1,-2,-1],[0,3,3]],"B":[[-1,1,2],[-1,-2,-1]],"A":[[-3,6],[9,-9]],"index":3,"size":9,"exp":3}. Here |F|=9 but exponent=3. These checks corroborate the finite arithmetic formula and do not check any Lean declaration or spectral occurrence.

## 3. Source context and scope

The plane-wave formula L37458–37461 includes a rho root normalization, determined for invertible A by A^T rho=1; its divisibility is controlled by the same integral matrix data, but rho itself is not a proof of Iwasawa decomposition or a well-defined sum over coset representatives. The source's hecke uses chosen representatives and a finite-support sum; the usual right-invariance and finite orbit facts must be established when using that interpretation. The above deduction does not convert the approximate spectral definitions into actual automorphic occurrence. The end-of-file Results sorry clauses cannot by themselves yield global RH, Langlands, abc, effective Mordell, or a cubic primitive-recursive decision theorem.

Three archive lenses:
- [AP-core integral Smith versus rational rank](https://github.com/eliottcassidy2000/math/commit/1bbabde84ed8a679e7a0462f5cf9a27614404d91): retaining the exact image lattice, not only rank, is the important step.
- [Finite Frobenius Gram rank and gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249): the common integral subgroup behind two compatible reads can change the lift multiplicity.
- [Cyclotomic unit norm signature](https://github.com/eliottcassidy2000/math/commit/75c673450c8bd843c3d348c53a5cfa874cd06efc): a real modulus/sign and phase are separate tests.
- [Shannon's actual GLn free-tag quotient](https://github.com/eliottcassidy2000/each-problem/commit/8e426f06d38c2a2e2786b418ef517af8632e6eca) is the same distinction between a free label dimension and finite constrained fibers, here with an exact finite Smith quotient.

Next: Challenge.lean EOF reached. Continue unreviewed actual library modules with a pinned path inventory, especially split reductive Arthur parameters, period rings and local/global data implementation; distinguish the actual module proof from this aggregate challenge specification. Do not repeat the contiguous file pass or infer full repository coverage from EOF.