# Finitistic pigeonhole compiler for cubic-surface unit and class-group arithmetic

## Result and scope

From an explicit number field with integral basis and a primitive-recursive representation of its real/complex embeddings (algebraic-number arithmetic, exact comparisons), there is an elementary bounded construction of the entire unit group, principal-ideal test, class group, S-unit presentation and actual Galois actions. It uses **neither Minkowski's convex-body theorem, Dirichlet's unit theorem, a regulator formula, a linear-form-in-logarithms theorem, nor a numerical rank test**. Two finite pigeonhole arguments supply the entire arithmetic interface required in Astra §1.2. All bounds below are very coarse; their purpose is a possible finite-arithmetic translation, not performance.

Source: [Glazer's tagged cubic-solubility manuscript, §1.2 and Theorem I](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex), checked against blob 83baee2a3d3a4bcc6d16aeb62b06f9e77221d66a. The source obtains independent units by enumeration and uses Dirichlet to justify termination. [Euler's earlier bounded S-unit construction](https://github.com/eliottcassidy2000/each-problem/commit/e6affb266533dbe938be3c02c14adf1398b80746) uses Lenstra and a rational separation bound. The construction here removes both the analytic rank test and the external unit-generator theorem. It does not prove Astra's geometric/global theorem, StrongBSD, an IΣ₁ formalization, or the all-variable witness-height claim.

## 1. An elementary substitute for the ideal-class bound

Let K have degree d, integral basis b_1,...,b_d, all conjugates of every b_j bounded by an integer H>=1 (characteristic-polynomial root bounds suffice). For a nonzero integral ideal I let n=[O_K:I]. Choose the least positive integer T with T^d>=n. The (T+1)^d distinct sums sum(a_j b_j), 0<=a_j<=T, cannot all give distinct residues modulo I. Their difference alpha is a nonzero element of I with every conjugate <=dHT. Since T<=2 n^(1/d),

    N((alpha) I^(-1)) = |Norm(alpha)|/n <= (2dH)^d.

The ideal on the left is integral and represents the inverse ideal class. Thus **every class has an integral representative of norm <= D0=(2dH)^d**. Enumerate integral Hermite normal form sublattices of index <=D0, retaining ideals by the basis multiplication table. This is finite integer arithmetic. It is unnecessary to compute any regulator or a Minkowski constant to obtain this bound. In particular inverting all rational primes <=D0 kills the class group away from the inverted set.

## 2. Archimedean boxes without convex geometry

Write s=r1+r2, r=s-1, w_i=1 for a real place and 2 for a complex place. For a vector x of even integers in Z^s with sum x_i=0, set

    A=8dH+2, R_i=A*2^(x_i/w_i), T=ceil(max_i R_i).

These are positive rational numbers (T integer). Consider the (T+1)^d basis sums with coefficients 0,...,T. Each real coordinate of their embeddings, using real and imaginary coordinates for complex places, belongs to [-dTH,dTH]. In each coordinate above place i divide this interval into half-open bins of width R_i/2 (including the terminal endpoint). The number of occupied bins is at most 4dTH/R_i+1 <= (4dH+1)T/R_i; if the final endpoint is exactly a bin boundary one may use a separate singleton, which is already counted by floor(length/width)+1.

There are d real coordinates in total. Their product bound is

    product_i (((4dH+1)T/R_i)^w_i) = (T/2)^d < (T+1)^d,

because product_i R_i^w_i=A^d. Two distinct sums have the same bin address. Their difference alpha is nonzero and |sigma_i(alpha)|<=R_i (complex Euclidean norm <=sqrt(2)R_i/2). Consequently 1<=|Norm(alpha)|<=A^d. The calculation can use exact comparisons of real algebraic numbers with rational bin boundaries; no logarithms are computed. A nonzero alpha is found by bounded search through the finite bank.

For proof notation only define l_i(alpha)=w_i log_2|sigma_i(alpha)|. The box bounds and the nonzero integer norm give

    -d log_2 A <= l_i(alpha)-x_i <= d log_2 A.

The lower bound follows by summing the other upper bounds and using sum l_i>=0. We can replace log_2 A by A in all estimates. There are <= B=(A^d+1)^(d*d) integral ideals of norm<=A^d: each HNF entry has absolute value <=A^d. This single bound is independent of x.

## 3. The independent units are obtained by another finite collision

If r=0 the unit group is finite: every conjugate of every unit has absolute value 1. This case is handled by the bounded bank below with V=0.

Otherwise take L=8d^2 A (even). For each i=1,...,r, apply the box construction to x=jL(e_i-e_s), j=0,...,B. Since there are B+1 nonzero elements and at most B principal ideals of their norms, two indices j>k give the same principal ideal. Put u_i=alpha_j/alpha_k. It is an integral unit, and in the first r weighted log coordinates

    l(u_i) = t_i L e_i + e_i',   1<=t_i<=B,   |e'_(hi)|<=2dA.

In particular the diagonal lies in [L-2dA, BL+2dA], and each off-diagonal entry has absolute value <=2dA. Set V=BL+2dA. **This is a marked, diagonally dominant basis**, not merely a set of units of bounded height. For any nonzero integer vector c choose h with |c_h|=||c||_infty. Then

    |l_h(product u_i^c_i)| >= (L-2drA)||c||_infty >= ||c||_infty.

Hence the u_i are independent modulo roots of unity, and any expression in their free subgroup has an explicit exponent bound in terms of its conjugate sizes. This conclusion could equally be written as inequalities of products of algebraic absolute values raised to integer powers, with no real-log equality decision.

## 4. Integer-controlled balancing, no fundamental parallelepiped

Let beta be either a unit or a nonzero integral element of norm n. As long as |l_i(beta)|>V for some i<=r, multiply by u_i^(-sign(l_i(beta))). The chosen coordinate decreases in absolute value by at least L-2dA, since its original absolute value exceeds the diagonal entry. Every other coordinate changes in absolute value by at most 2dA. Thus P(beta)=sum_{i<=r}|l_i(beta)| drops by >= L-2drA >=1 at each step.

The test is simply whether |sigma_i(beta)|^w_i>2^V or <2^(-V). If U bounds all conjugate absolute values of beta and beta^(-1), the number of steps is <=dr U (or any larger integer bound); such U comes from the exact input characteristic polynomials. For a more literal finite proof, replace P by the algebraic product prod_{i<=r}max(|sigma_i(beta)|^w_i, |sigma_i(beta)|^(-w_i)); every step divides it by at least 2, and initially it is <=U^(dr). No logarithms, real precision or unbounded geometric search are required. The balanced element beta' has |l_i(beta')|<=V for i<=r. The final coordinate obeys

    l_s(beta') = log_2 n - sum_{i<=r} l_i(beta'),

so every embedding absolute value of beta' is <=n*2^(rV+V) (using V=0 if r=0). In particular every unit has the same coset modulo U0=<u_1,...,u_r> as a unit with every conjugate <=2^((r+1)V).

A bound on all archimedean absolute values gives a finite integral coefficient box: the trace-dual basis b_j* has effectively bounded conjugates, and a_j=Tr(beta' b_j*), so |a_j|<=d times the two conjugate bounds. Trace-dual basis, characteristic polynomials and bounds use exact rational linear algebra. Enumerating this box and checking norms ±1 gives representatives of **every** coset of the free subgroup U0. Roots of unity appear automatically in this bank; no torsion search is necessary.

For two representatives a,b, a/b lies in U0 only if it equals product u_i^{c_i} with |c_i|<=max_h |l_h(a/b)|, by diagonal dominance. A positive integer bound for that maximum follows from root bounds for a/b and b/a. Enumerate this finite exponent box and test exact equality in K. This decides the equivalence relation and allows picking one representative per coset, with identity as the representative of U0. For each pair of chosen representatives do the same test for ab/c over the list of c; it gives a unique c and exponent vector. The multiplication table, together with commuting u_i, is an actual finite presentation: every word reduces to a representative times a unique product of powers of u_i. It also computes exact coordinates of any specified unit by the same bounded membership test. No Dirichlet theorem, independent-lattice minor, unit-group rank oracle or regulator is needed.

## 5. Principal ideals and S-units

If I is integral and principal, a generator alpha has norm n=N(I) and the balancing step multiplies it only by units. Hence a generator lies in the coefficient box with conjugates <= n*2^((r+1)V). Test every element in the finite box for membership in I and absolute norm n. Membership plus equal index is exactly equality of ideals; failure of the full bank certifies nonprincipality. Clear denominators for fractional ideals.

The ideal representatives from §1 now give the entire class group by principal tests of quotients, and the multiplication table by testing each product against all representatives. For a finite prime set S_f, the valuation image of the S-unit group is precisely the kernel of

    Z^(S_f) -> Cl(O_K),  (a_p) -> [product p^(a_p)].

Compute a finite integer basis of this lattice (Smith/Hermite arithmetic in the finite class group presentation). For each basis vector find a principal generator of the specified fractional ideal by the bounded test above. This gives an S-unit presentation: free valuation basis, full ordinary unit presentation from §4, and the actual maps between these named generators. For conjugate fields and Galois transport, factor the transported ideals, subtract the named valuation lifts, then express the remaining ordinary unit by the bounded coset/exponent tests. Integer matrices for H^1 and H^2 of the finite Galois group therefore use a literal common presentation, not only invariant factors.

All loops above are bounded by expressions obtained from the explicit number-field input by integer exponentiation, bounded enumeration and ordinary matrix arithmetic. HNF, equality, norm, algebraic root isolation and comparisons can be implemented with standard primitive-recursive algebraic-number algorithms. The only archimedean inequalities used in the proof have algebraic or rational endpoints and the logarithmic notation is shorthand for multiplicative inequalities. This strengthens the finite arithmetic side of Astra's cubic-surface decision theorem, independently of the conjectural/semantic status of the global existence implications. It also gives a particularly direct target for IΣ₁ formalization: two finite pigeonhole principles, exact algebraic comparisons, and a bounded decreasing product. Establishing the uniform compiler from a cubic, the p-adic test, and especially the proof of the global equivalences in IΣ₁ remain distinct requirements.

## Connections

- [Original marked unit-phase Bezout gluing](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a): we retain integer exponent coordinates rather than only a lattice index.
- [Named physical height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): the box pigeonholes deliver actual elements; the balancing tariff controls their actual representatives.
- [Exact integral norm versus quotient](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09): preserving a named integral transport is stronger than dimension/count. The principal test retains the actual ideal norm and the S-unit presentation retains its actual permutation action.
- [Euler's conditional arbitrary-arity compiler](https://github.com/eliottcassidy2000/each-problem/commit/2a60b8c51be083b3c7e6e4ecc0cbe3de7fb39e45): this is a replacement for one substantive number-field interface, not a new proof of all its global correctness dependencies.
