# Weighted OCF Walsh coefficients by a two-species atom EGF

Transfer [S35c4](https://github.com/eliottcassidy2000/math/commit/2ec0342397eb05711cc155c4dfc81bbb75cce8e3), which already completed the general-r proof at weight 2. Extend the [odd-atom contraction](https://github.com/eliottcassidy2000/each-problem/commit/748244f4bb62d17f0e4177b0eb39100b940c8f9b) to arbitrary cycle weight x.

For I(Omega(T),x), consider any Walsh monomial S consisting of r disjoint nontrivial even-edge paths, d required edges, b=n-d atoms, and m=b-r ordinary singleton atoms. Let u mark path atoms and v ordinary atoms. Every contracted odd cycle of length l contributes x2^-l after factoring 2^(r-d) and the common Walsh sign epsilon. A singleton path atom represents a closed actual odd cycle. A singleton ordinary atom represents an unused vertex and must instead have weight 1. All covering configurations are permutations of both kinds of distinguishable atoms with odd cycles, precisely as previously proved. The bivariate labeled exponential generating function is therefore
```
F_x(u,v) = exp((1-x/2)v) ((1+(u+v)/2)/(1-(u+v)/2))^(x/2).
hat I_x[S] = epsilon 2^(r-d) r! m! [u^r v^m] F_x(u,v).
```
Proof of the EGF: for all odd atom cycles of length l, the cycle EGF is x(u+v)^l/(l 2^l); sum and exponentiate for unordered disjoint cycles. Correct precisely the ordinary singleton by adding (1-x/2)v. Coefficient extraction supplies separate factorials for the two labels. The formula is formal in x with rational coefficients, so requires no analytic fractional-power branch. Outside even-path supports the same reversal/no-cover cancellation proves zero at all x. In particular x=2 recovers the one-variable rational EGF and known H identity; x=0 gives only the empty collection. The derivative at x=2 counts the genuine cycle-multiplicity response at each named Walsh support. This solves a weighted extension of S35c4, not a new OCF identity or Hamilton extremal theorem.
