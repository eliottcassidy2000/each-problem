# A primitive-recursive p-adic precision tree for arbitrary projective polynomial systems

This extends the actual cubic local interfaces in [Astra v1.0.0 Appendix D](https://github.com/elliotglazer/astra-6-3-math/blob/ac3fe6a13173d0ddde1ccba7588583a0d5f36a86/cubic-surfaces/manuscript/cubic-surfaces.tex). The [nonconical cubic shortcut](https://github.com/eliottcassidy2000/each-problem/commit/4c6fa7c8ec213d6b395447ba6037f79b65dc6f4d) is much cheaper for a single cubic. Here a finite smooth-chart tree gives a uniform explicit precision for **any finite system** on integral affine coordinates, hence for projective equations. It is independent of global BSD and does not use p-adic quantifier elimination. It is not yet a compiler for arbitrary noncompact affine Q_p torsor equations.

## 1. The finite chart certificate

At a node let F=(F_1,...,F_s) be integer polynomials in N variables. A chart consists of c polynomials f=(f_1,...,f_c) and a polynomial h containing as a factor a selected c-by-c Jacobian minor of f. (For c=0 the minor is 1.) The required algebraic conditions over algebraically closed characteristic zero are
```
V(F) intersect D(h) subset V(f),
V(f) intersect D(h) subset V(F).
```
Retain explicit integer polynomial identities for each inclusion. In particular for each chart and f_k compute
```
a_k (h f_k)^(e_k) = sum_i A_ki F_i,   a_k != 0, e_k >= 1.
```
For the reverse inclusion interchange F and f. All these identities are obtained by applying the arithmetic Nullstellensatz to F_i and 1 - w h f_k, since that system has no geometric point. Substitute w=1/(h f_k) in the identity and clear its denominator. For a zero polynomial constraint one can directly record the trivial identity with a=1,e=1. The explicit Krick--Pardo--Sombra degree bound 4m d^m in m variables suffices to obtain the original certificates by bounded rational linear algebra; multiply by a common denominator. Source: [Sharp estimates for the arithmetic Nullstellensatz, Theorem 1](https://mate.dm.uba.ar/~krick/KrPaSoWait01.pdf). No computation of a p-adic root is used in this compilation.

Attach one residual child with equations F together with all the h's. Choose the charts so the child's geometric dimension is strictly smaller than that of V(F). A leaf is either the entire affine space (all equations zero), or an empty geometric variety with explicit certificate a = sum A_i F_i, a nonzero integer. This tree is finite.

## 2. Precision recursion

At a full-space leaf set B=1. At an empty leaf set B=v_p(a)+1; no integral approximate solution to that precision exists. At a non-leaf let K be the precision of its residual child, T=K-1, and set
```
B = max(K, max_k [v_p(a_k) + e_k (3T+1)])
```
where the inner maximum covers every first-inclusion identity at every chart. If charts with c=0 occur, their Jacobian is empty and no first-inclusion identity is needed; an approximate point with h nonzero directly gives a true point via the second inclusion. For a prime-independent integer precision, replace every v_p(a) in these formulas by ceil(log_2 |a|), which is an upper bound even when a=±1.

**Theorem:** an approximate zero of all F_i modulo p^B at a vector x in Z_p^N implies an actual integral zero (not necessarily in the same residue class).

Proof by induction. If all v_p(h(x))>=K, the point is a child approximate solution and the induction hypothesis gives an actual zero of the child, hence of F. Otherwise choose a chart with v_p(h(x))<=T. Its identities imply
```
e_k v_p(f_k(x)) >= B - v_p(a_k) - e_k v_p(h(x)) >= e_k(2T+1).
```
Thus all f_k have valuation at least 2T+1. Every polynomial coefficient is integral; the selected Jacobian determinant has valuation at most T since it divides h. Multivariate Hensel (fix all free coordinates) gives a zero y of f with every coordinate congruent to x modulo p^(T+1). This version follows by adjugate Newton iteration from v_p(f)>2v_p(det J). Polynomial h changes by an element of p^(T+1)Z_p, so h(y) remains nonzero. The second inclusion gives F(y)=0. In the c=0 case take y=x. Converse is immediate by reducing a genuine integral zero. All thresholds are explicit; no convergence speed of an actual singular point enters. The runtime decision merely enumerates vectors modulo p^B. An actual p-adic point may be described by the Hensel iteration, but no bounded-height rational point is implied.

This is a Boolean precision, NOT a claim that every approximate solution is close to an actual solution. The proof deliberately allows the residual child to find a different point. Its recursion replaces the unbounded compactness argument by a dimension-decreasing precision budget.

## 3. Bounded construction from any integer polynomial system

Here are the details of how to obtain the required charts by primitive recursive arithmetic. Use [Chistov, An improvement of the complexity bound for solving systems of polynomial equations, Theorem 1(a), 2011](https://www.mathnet.ru/links/51c2af5a5e6864fcb2d7b1d98f26582a/znsl4555.pdf): the algorithm computes rational irreducible components, equations and separable generic-point presentations, with explicit elementary bounds in variable number, degrees and coefficient lengths. Apply to homogenizations and discard components wholly in the infinity hyperplane, then dehomogenize. It may be reapplied over Q(t), as its actual statement allows finitely generated coefficient fields. These are classical algorithmic inputs, not newly proved here.

For each rational irreducible component W of affine dimension d<N, choose d of the input coordinates algebraically independent on W: test the finitely many d-subsets by computing the generic fiber of W with the chosen coordinates equal to indeterminates t_i over Q(t). At least one fiber is nonempty since the coordinate functions generate Q(W). Its generic fiber is zero dimensional and is irreducible over Q(t), with function field K=Q(W), a finite separable extension of Q(t). The same algorithm gives its primitive presentation and coordinate values. Change the remaining coordinates linearly so one of them, z, is a primitive element of K/Q(t). Indeed the determinant of columns 1,z,...,z^(e-1) in a supplied basis of K is a polynomial of degree e(e-1)/2 in the coefficients of a linear combination of the remaining coordinates (e=[K:Q(t)]). It is not identically zero by separability and the primitive element theorem for a finite collection of field generators. A fixed nonvanishing grid finds a combination; if e=1 choose any remaining coordinate. Make the coordinate transformation invertible by retaining all except one with nonzero coefficient. Clear rational denominators throughout.

Write the other coordinates as rational functions A_i(t,z)/D_i(t) and let Phi(t,z) denote the cleared minimal polynomial of z. The c=N-d equations
```
Phi(t,z)=0,   D_i(t) x_i - A_i(t,z)=0
```
vanish on W, and their transverse Jacobian has nonzero determinant generically, by separability and nonzero denominators. In original coordinates choose a nonzero Jacobian minor by checking at the generic point. Let h be the product of that minor, the presentation denominators, the leading coefficient of Phi, and the following extra factors:

- For each other rational component choose one of its defining polynomials not vanishing identically on W (test it at the generic point), and multiply it into h. This ensures all other components are excluded without deleting the generic point of W.
- Substitute the coordinate rational expressions into each original F_i. These are zero in Q(t)[z]/(Phi). Clear the finitely many denominators in the exact polynomial divisibility identities; include their nonzero denominator factors in h. Thus the chart equations on D(h) imply every F_i=0.

All operations are exact bounded number/rational-function arithmetic. The first inclusion holds by vanishing on W and the separation of other components; the second by the displayed divisibility identities. The required chart certificates now come from the effective Nullstellensatz procedure above. There is one chart per rational component, with h not identically zero on its component. The residual child therefore has strictly smaller dimension. If a full-dimensional component occurs, the zero set is the entire affine space and all F_i are identically zero; if the zero set is empty, use the same bounded Nullstellensatz certificate. Iterate at most N+1 levels with the stated bounded algebraic routines. This proves the uniformity of the precision construction, not only validity of a supplied tree. Geometry may grow extremely quickly, but the number of levels and all algebraic subroutines are primitive-recursively bounded.

For homogeneous projective equations apply the integral-precision test to the N+1 affine charts obtained by setting one coordinate to 1; every Q_p point admits a primitive integral vector, and a unit coordinate can be normalized to 1. Taking the maximum of the finitely many chart precisions is safe. This handles positive-dimensional singular loci and nonreduced schemes without assuming good reduction. For arbitrary noncompact affine Q_p systems integral coordinates need not suffice, so Cohen's ring decision procedure still covers that broader case. A finite cutoff on the bad rational primes is separately required for everywhere-local solubility; the [all-field nine-node grid result](https://github.com/eliottcassidy2000/each-problem/commit/aba2c74e21e644bdf99cd45be6c591e3fe5fc0c1) provides it for the auxiliary family, and the nonconical cubic shortcut does so for single cubic forms.

## 4. Archive connections and qualification

[Intrinsic Hensel root jets](https://github.com/eliottcassidy2000/math/commit/662d6bc6e68be7041b652b28bb810d1372181ff2), [adjugate precision quotient](https://github.com/eliottcassidy2000/math/commit/94c59cc47f6b3ed1db6c1e3f8ced0cd3419b81c8), [exact extreme-fold residue budget](https://github.com/eliottcassidy2000/math/commit/0baba769757cec940c861d932f0c8b1ac1954012) suggest retaining the actual denominator and branch data. The bound is on the literal chart determinant, not a global scalar derivative bound. The recent Witt coefficient-clearing construction is a related finite implicit-retraction mechanism, not a dependency. The proof above is classical mathematics using the named effective algebraic geometry theorem; no IΣ1 formalization or global rational solubility conclusion is asserted. It is an alternate finite local compiler for the conditional general cubic decision assembly.
