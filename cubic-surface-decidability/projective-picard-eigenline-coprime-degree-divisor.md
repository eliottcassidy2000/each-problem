# A projective Picard class yields a bounded coprime-to-three zero-cycle without splitting a Brauer algebra

2026-12-30. Continuation of Euler's [bounded common twists](https://github.com/eliottcassidy2000/each-problem/commit/9e5a763914feedf9454a9d0478d0872414805f13) and Astra's [common-twist evaluation, Proposition common-twist-evaluation](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex#L1184-L1191). This is an explicit output module given the indicated algebraic certificate. It does not bound the discovery of a rational Picard point, prove BSD/Sha, or complete PR point production on cubic surfaces.

## 1. Statement

Let C/K be a smooth projective geometrically integral curve of genus g over a number field. Suppose a K-rational geometric divisor class L of degree one is marked, not necessarily an actual K-line bundle or K-divisor. Let Z be a finite forbidden geometric subset (stable under Galois). Put d0=max(1,2g) and d in {d0,d0+1,d0+2}. For each d there is an effective K-divisor supported on C-Z of degree

    D(d)=d(d-g+1).

Thus one of these three degrees is prime to 3 and in fact the gcd of the three degrees is gcd(g,2). This strengthens the input interface in Astra's evaluation: one needs only the rational Picard classes, not actual degree-one divisors, to get the required coprime-degree cycle.

The construction is primitive recursive on a finite algebraic certificate consisting of a Galois field M/K, a divisor D over M representing L, comparison functions for its Galois conjugates, Riemann-Roch bases for dD, and the section evaluations at Z, together with finite defining equations for the curve and the forbidden set. It can be carried out without solving a rational-point problem on a Severi-Brauer variety or finding a splitting of a central simple algebra over K. The quantitative claim is relative to these explicit data, rather than to the input cubic alone.

## 2. Projective descent, literal algebra

Write V=H^0(C_M,O(dD)), r=d-g+1 by Riemann-Roch. The choice d>=2g ensures basepoint freeness, also when g=0. Comparison functions give invertible semilinear maps T_sigma on V for all sigma in Gal(M/K). Their products differ from the maps for sigma*tau by nonzero scalars because two rational functions with the same divisor differ by a constant. Hence

    A -> T_sigma A T_sigma^(-1)

is a genuine semilinear action on End_M(V): the scalar ambiguity disappears. Its invariant K-space E is the descended central simple algebra, but only its underlying vector space and multiplication are needed. Ordinary Galois descent gives E tensor_K M = End_M(V); equivalently compute E by K-linear equations in an explicit field basis. In particular its dimension is r^2.

Choose a K-basis B_1,...,B_(r^2) of E. Write A(u)=sum u_i B_i. The characteristic polynomial of A has coefficients in K. Its discriminant is a nonzero polynomial in u: after scalar extension E spans the whole matrix algebra, which contains diagonal matrices with distinct entries. Its degree is r(r-1). We will select a matrix whose r geometric eigenlines give sections vanishing nowhere on Z.

For each z in Z, after choosing a trivialization of the fiber of O(dD), let l_z be the nonzero evaluation row. This is nonzero by basepoint freeness. Define

    O_z(A)=det(rows l_z, l_z A, ..., l_z A^(r-1)).

For A with distinct eigenvalues this determinant is nonzero exactly when every eigenline has nonzero evaluation at z: in an eigenbasis the determinant is the product of the r evaluations and the Vandermonde in the r eigenvalues. It is a nonzero polynomial even before imposing the discriminant condition. To see this, choose a basis of V consisting of vectors with nonzero l_z evaluation, then declare these vectors to be distinct eigenvectors. Such a basis exists over the infinite algebraic closure. Its degree in the entries of A is r(r-1)/2. These nonzero polynomials remain nonzero after the invertible scalar-extended change to u coordinates.

The product of the discriminant and O_z for all z is nonzero, with degree at most

    H = r(r-1) + |Z| r(r-1)/2.

The integer grid {0,...,H}^{r^2} therefore has a point where every factor is nonzero (successive univariate root bounds). This is deterministic finite enumeration even if the factors at z are only defined over a finite extension: exact zero tests suffice. For r=1 the same statements use determinant 1 and a nonzero evaluation row, and H=0 is allowed.

Each geometric eigenline of the selected A gives a nonzero section, hence effective divisor of degree d. Although the eigenvectors need not be rational or have prescribed linearization, their *zero divisors* are permuted by Galois: the projective descent action takes sections to sections and zero divisors to their conjugates. Summing the r divisors thus gives an effective divisor over K, avoiding Z, of degree dr. No choice of eigenvalue orbit, null Brauer class, or rational basis of the twisted section space is necessary.

## 3. Exact degree law

For f(d)=d(d-g+1), the second finite difference equals 2. The common gcd of three consecutive values divides 2. If g is even, all values are even; if g is odd, one of the three d is odd and f(d) is odd. Hence gcd is exactly gcd(g,2). For the cubic application choose the least d in the three-slot bank for which 3 does not divide f(d). Equivalently exclude only d=0 and d=g-1 modulo 3. This is a three-residue selection, not a search over degrees of closed points. Arithmetic replay checked all g=0,...,10000.

The same proof gives a signed divisor of degree gcd(g,2) by a bounded Bezout combination, though positivity is not guaranteed for that smaller degree. A genus-zero non-split conic warns that geometric degree one does not in general descend to an actual degree-one divisor: g=0 gives 2, correctly. No such splitting is needed here.

## 4. Output encoding and exact scope

With the stated Riemann-Roch/comparison data, all operations prior to choosing A are finite linear algebra and rational function arithmetic. The eigenvalues can be represented in one finite splitting field of the degree-r characteristic polynomial, whose extension degree is at most r!. Eigenvectors are kernels of A-alpha I, by Gaussian elimination. Sections give effective Cartier divisors via their zero schemes in the known curve charts. Their sum descends by invariant ideal equations (linear descent on each coefficient module), or may be represented by the Galois-stable closed-point multiset with multiplicities. No unbounded arithmetic search is needed in that descent. Finite algebraic factorization, elimination and polynomial-system operations can use standard bounded degree/height algorithms; the bounds depend on the supplied presentation. One can obtain the required Riemann-Roch data from a marked divisor by bounded pole clearing and jet linear equations in a projective chart, with an effective section-degree/regularity bound. This note makes the data interface explicit, rather than claiming such a bound for the whole Astra construction.

Even if the marked Picard class is supplied only as a point in an explicit Picard model, an explicitly presented Abel map from a large symmetric power allows a geometric representative via finite algebraic elimination on its nonempty fiber after translating by a known divisor over a finite extension. This does not search for a K-rational point in the fiber. The required explicit Abel map, or an equivalent Riemann-Roch certificate, is still an input dependency.

For Astra's C^u and Y^u over k, use the construction on both degree-one Picard classes, avoiding the exceptional locus of the incidence on Y. Let the two positive degrees be d_C r_C and d_Y r_Y, both coprime to 3. The exterior product pulls back across the degree-N finite etale incidence and pushes to X_k with degree N d_C r_C d_Y r_Y. Trace to F multiplies by [k:F], also prime to 3 in the source. Consequently the source's CSD implication applies exactly as before. If one needs an individual closed point, a finite positive cycle with degree prime to 3 has at least one constituent with degree prime to 3. The hard remaining uniform PR steps are to FIND bounded representatives of the final marked rational Picard classes at the end of the Selmer/Sha proof, and to reduce the resulting coprime-degree point to a rational point with a PR height bound. A degree-4/5 supplied-point module is [here](https://github.com/eliottcassidy2000/each-problem/commit/5441eb61a01f11d53c6cb6748f15529271ba2c0f); it does not yet handle all degrees.

## 5. Three inspected archive links

- [THM-2868](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/01-canon/theorems/THM-2868-two-origin-endpoint-projector-and-projective-kummer-carry-descent.md): its branch ratio cancels the common coefficient, retaining only projective transport. Here conjugation cancels the scalar projective cocycle, which is a literal algebraic descent rather than an analogy of phases.
- [Connell-Dujella long eigenline](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/connell-dujella-longer-eigenline-quadratic-extension-mean.md): that calculation keeps eigenline stabilizer and determinant separately; here we keep all lines and their section evaluations so no splitting field degree is mistaken for a divisor degree.
- [Gilbreath wide Newton bank](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/gilbreath-index-one-wide-newton-bank-cubic-coefficient-cost.md): saturation can hide a large Bezout cost. Here a second difference bounds the gcd, and an explicit three-slot residue menu replaces an unpriced Bezout/minimization problem. Compare [projected Newton atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/projected-newton-lattice-for-unequal-moment-precision.md); the degree and geometric availability of its generators are both certified in this setting.
