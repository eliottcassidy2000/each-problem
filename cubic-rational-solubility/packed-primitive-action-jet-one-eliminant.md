# One packed characteristic jet reads every coordinate of a finite named chart

This extends the [integral good-model interface](https://github.com/eliottcassidy2000/each-problem/commit/280cfd42de4e75fdcdac804b0c308ce25a4b23c0) and the finite incidence/primitive-coordinate compiler. The marked object is a reduced finite geometric set X of known cardinality N over a characteristic-zero field K, such as the supplied frame incidence over B(T). Let z separate its geometric points. Let y_0,…,y_(m−1) be any finite bank of K-defined functions whose simultaneous graph over X has been supplied as a constructible incidence. They may be geometric chart entries or z(hx) for named actions h. No choice of geometric root is made.

Introduce an independent variable s. With e_i=m+i, eliminate just the scalar
```
Z = z(x) + Σ_i s^e_i y_i(x),  x in X.
```
Over K(s) the scalar separates because its constant term already does. Its monic squarefree eliminant is
```
P(Z,s)=∏_(x in X) (Z−z(x)−Σ_i s^e_i y_i(x)).
```
It belongs to K[Z,s] by Galois invariance of the product. Write P₀(Z)=P(Z,0) and P_i(Z)=[s^e_i]P. Products of two perturbations have s-order at least 2m, past the entire extraction window. Consequently at Z=z(x),
```
P_i(z(x)) = −y_i(x) P₀'(z(x)).
```
One extended gcd in K[Z] inverts P₀' modulo P₀; all coordinates are the residues −P_i/P₀'. This compares functions on the same named points, not merely separate multisets of outputs. It uses one squarefree eliminant and univariate arithmetic instead of one universal ACF interpolation test for each action. The claim is about interface and finite format, not an assertion that one larger elimination is faster than m smaller ones.

A scalar-sampling variant stays over K. Each point-pair collides at at most 2m−1 distinct s values. Hence at most (2m−1)binom(N,2) integer values fail the degree-N receipt. The s-degree of each coefficient of P is at most N(2m−1). From the first 1+(2m−1)(binom(N,2)+N) nonnegative integers there are therefore enough full-degree eliminants to interpolate P. Skip each lower-degree sample rather than inserting its squarefree polynomial as if it still had multiplicity N.

The monodromy proof is still required to identify an actual connected group torsor. The denominators of the recovered maps and inverse derivative still enter the integral model and bad-prime ledger. Nothing here produces the upstream arithmetic incidence or bounds the central leading coefficient.

Archive parallels: [partial marks at the dyadic prime](https://github.com/eliottcassidy2000/math/commit/b6d53120c83e1f7f53a43bb85e5c206e6a77a03a) require a shared mark across several fields, [fourth-power sampling boundary](https://github.com/eliottcassidy2000/math/commit/744cf457a0f67795dc0e0bd81ea5d208645cde84) distinguishes a genuine window from extrapolation beyond it, and [Golay winding resultants](https://github.com/eliottcassidy2000/math/commit/c9647b290e026bd03afc2dfeffc7337276f3d98b) retain the labeled sector in an elimination.
