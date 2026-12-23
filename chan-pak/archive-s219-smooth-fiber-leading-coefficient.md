# Leading coefficients of the (3,7)-smooth tournament fibers

Source: [math Session 219](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session219_fermat_totient_chanpak_20261107/README.md). It finds the maximum number of nonsingleton strong components at fixed path count 3^a 7^b, using the available blocks 3,49,63,343 and the gaps 7,21. Here that optimum determines not just the eventual polynomial degree but also its leading coefficient.

Write s_j for the number of strong tournament isomorphism types with path count j and at least two vertices, summed over all orders. These numbers are finite by the inherited strong-order bound. Let f_{a,b}(n) count tournament types on n vertices with that path count. Let M=w(3^a 7^b) be the optimum from the source. With the usual convention that a zero power is one, the leading coefficient of f_{a,b}(n) as a polynomial in n is:

- b=2k: s_3^a s_49^k/(a! k!).
- b=2k+1≥3: s_3^a s_49^(k−1) s_343/(a! (k−1)!).
- b=1 and a≥2: s_3^(a−2) s_63/(a−2)!.

To see why these are the only highest-degree terms, charge a component of count 3^u7^v the amount u+floor(v/2), at least one, since 7 is missing and a nonsingleton strong tournament has more than one Hamilton path. If o components have odd v, the total charge is a+(b−o)/2. For even b, an optimum list has o=0 and every charge exactly one: only 3 and 49. For odd b≥3, optimality forces o=1 and every charge one, so the odd component must be 343: 7 and 21 are missing. For b=1 the unique odd component has count 3^u7 and u≥2. Attaining M=a−1 forces u=2 and all other components to have count 3.

For each ordered list of M nonsingleton strong types on a total of d vertices, the singleton components can be placed in its M+1 gaps in binom(n−d+M,M) ways. The tournament condensation has a unique linear order, so these are nonisomorphic and there is no further quotient by reversal. For large n all lists fit; shorter lists contribute only lower powers. The multinomial count of optimum lists divided by M! gives the displayed coefficients. The b=0,a=0 case recovers the single transitive class. For 63^k with k≥2, this identifies the top-degree shapes even when the cheapest decomposition of an isolated 63 uses neither 49 nor 343. This does not enumerate the finite strong constants s_j or prove an ambient spectrum theorem.
