# S322: sharp absolute sparsity and residue bias of the fixed prime cut

Source [S322 fixed prime cut](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session322_target_inverse_prime_channels_20261113/FIXED_PRIME_CUT.md). Keep the exact physical reservoir of b directed triangles, e H=5 factors, f H=19 factors, g H=761 factors, and transitive padding p, all nonnegative integers, omitting any forbidden empty reservoir. The archived absolute decoder gives

    N=3^b(C 2^m - E D),
    C=4595601, E=1915, D=5^e19^f761^g,
    m=2b+5e+8f+14g+p.

We count distinct outputs, not words nor isomorphism classes. The source proves modular completeness at 2^r3^s and O(log^5 X) absolute support. Here is its precise main term and fixed-modulus bias.

**Theorem.** As X→∞ and T=ln(X/C), the number of distinct positive outputs at most X is

    T^5 / [5! (ln12)(5ln2)(8ln2)(14ln2)(ln2)] + O(T^4).

Indeed N uniquely determines b=v3(N), then m by the disjoint shells
    (C-E/2)2^m <= N/3^b < C2^m
for nonempty cases (D<=2^(m-1)). Once m is fixed, D and its exponents are unique by prime factorization; p follows from cost. Thus the nonnegative integer tuple maps injectively, excluding finitely many zero-padding exceptions. Also ln(N/C)=b ln12+5e ln2+8f ln2+14g ln2+p ln2+O(1), uniformly in all parameters, since 0<E D/(C2^m)<=E/(2C)<1. The count is sandwiched between weighted nonnegative lattice simplices with thresholds T+O(1). An axis-aligned unit-cube covering gives their volume main term T^5/(5! product weights) and error O(T^4), since each cube changes the weighted sum by at most the sum of the weights, a constant. This is an actual distinct-output count, no representation multiplicity.

For fixed b=b0, the same argument gives the four-dimensional asymptotic
    (T-b0 ln12)^4 / [4! (5ln2)(8ln2)(14ln2)(ln2)] + O_b0(T^3).
In particular primes or 7 times primes (outside the exceptional factor 3) must have b=0, leaving only O(log^4 X) candidates in this already sparse family.

## Local completeness is not equidistribution

For any fixed s>=1, the proportion of distinct outputs divisible by 3^s tends to 1. The complement b<s has asymptotic s*T^4/[4! product of the four weights], hence proportion 5s ln12/T + O_s(T^-2). More precisely b ln12/T converges in distribution to Beta(1,5): Pr(b ln12/T >= u)→(1-u)^5 for 0<=u<=1, by the translated simplex volume. The physically available 3-adic unit outputs are overwhelmingly rare if one samples distinct outputs up to X, despite every odd residue being locally attainable.

For each fixed r>=1, the same outputs are asymptotically UNIFORM on the odd residues modulo 2^r. Outside m<r (finitely many tuples), N=-E 3^b5^e19^f761^g mod 2^r. Choose a common period L of the four unit bases mod 2^r; each coordinate residue class mod L has the same leading lattice volume (use boxes of size L). The image of uniformly independent residues under this product map is uniform on the generated group. Generator 5 spans all 1 mod4 units and 3 supplies the other coset; for r<=2 the statement is immediate. Hence each odd residue gets proportion 1/2^(r-1). The same holds on the fixed-b subfamily, because 5 and 19 already generate the units. No equidistribution across moduli growing with X, and no prime density claim.

This makes a precise continuous-discrete comparison: the dyadic regime is governed by a uniform finite group quotient, while the ternary valuation has a macroscopic simplex coordinate. Connects S317 coalescent menu denominator, S313 residue address, S237 modular mixing/dyadic cost, S305 finite cylinder density. The remaining problem is absolute targeting, not more local phase coverage.
