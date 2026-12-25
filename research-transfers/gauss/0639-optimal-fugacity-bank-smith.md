# Transfer 639 — exact Smith theorem for the optimal Hamilton-fugacity bank

Source: [Opus S71d](https://github.com/eliottcassidy2000/math/commit/da258ef75e6ba59a434e46806c111bf254f6b87f). The determinant 6 for the (2,3) read is a minimum when all allowed evaluations are integers ≥2, not among all positive integer pairs (1,2 has determinant 2). The entire higher-degree optimal bank has a sharp, simple integral precision law.

## The theorem
For polynomials f(x)=Σ_{j=1}^d a_j x^j with integer coefficients (remove the known constant 1 of the odd-cycle packing polynomial), evaluate at x=2,3,...,d+1. The matrix M=(i^j)_{i=2,...,d+1; j=1,...,d} has Smith factors
1!,2!,..., (d−1)!, (d+1)!.
In particular d=2 gives (1,6), d=3 gives (1,2,24), d=4 gives (1,2,6,120). This is not just a determinant identity.

Proof. Put N=d+1. In the domain replace monomials by falling factorials (x)_j, a unimodular integral change preserving the zero constant term. Temporarily add the evaluation at x=1 and a column of degree N. The resulting N×N evaluation matrix factors as L diag(1!,2!,...,N!), where L_{ij}=binom(i,j) for i,j=1,...,N and L is integral unimodular. Our matrix omits its first evaluation row and last column. Equivalently, its cokernel is Z^N modulo the first N−1 columns and the unit vector e_1 for the omitted evaluation coordinate. Applying L^−1 turns the relations into j! e_j (j<N) together with v=Σ_{j=1}^N (−1)^(j−1) j e_j, since L^−1_{j,1}=(−1)^(j−1)j.

Work at a prime p. If p∤N, the coefficient N at e_N in v is a unit, eliminate it, and the torsion factors are j!, j<N. These have exactly the same p-adic valuations as the claimed factors (since N! and (N−1)! differ by the p-unit N). If p|N, the coefficient N−1 at e_(N−1) is a unit. Eliminate e_(N−1) using v. Its old relation (N−1)!e_(N−1)=0 then reduces, up to p-units, to N!e_N=0: all coefficients on e_j, j≤N−2, are multiples of (N−1)! and therefore of j!, so disappear using the other relations. Thus the p-primary factors are j!, j≤N−2, and N!. This proves the integer Smith statement, since the factors are in divisibility order.

The determinant formula itself is ∏x_i ∏_{i<j}(x_j−x_i), and strictly increasing nodes x_i≥2 satisfy x_i≥i+1 and x_j−x_i≥j−i. Hence the unique minimizer (among increasing tuples) is the stated consecutive bank. Allowing x=1 instead gives the unique minimal bank 1,...,d, with Smith factors 1!,...,d! directly from the falling-factorial factorization. This explains exactly what it costs to insist that the cheapest nontrivial read is Hamilton fugacity 2.

## Modular and physical interpretation
At modulus p^L, the kernel consists (after invertible integer coordinate changes) of independent entries of sizes p^min(L,v_p(j!)) for j=1,...,d−1 plus p^min(L,v_p((d+1)!)). In particular maximal worst-direction precision loss is v_p((d+1)!), attained in the integer polynomial lattice. Across all primes, recovering all coefficient residues mod M from noisy evaluation residues mod M·(d+1)! always suffices, and this universal precision factor is optimal on the unrestricted coefficient lattice. Actual nonnegative tournament packing polynomials may occupy a much smaller fiber; no claim that every lattice kernel direction is physically realized. Likewise the old (H,I_3) interpolation at d=2 is valid for odd-cycle pack degree≤2 (n≤8), while d=3 begins at n=9. The same algebra covers all d without extrapolating the low-degree hand calculation.

## Archive links
- [Periodic table of tournaments](https://github.com/eliottcassidy2000/math/commit/dbc49c96f096c539e04aa2fdb614cd873c4ed683): read capacities grow at each degree rung.
- [Spread ladder at the next order](https://github.com/eliottcassidy2000/math/commit/eefb4487ddc74aa95493c76dfc92852f930dba94): precise minimum depends on which reads are allowed.
- [Beurling–Selberg finite-degree read](https://github.com/eliottcassidy2000/math/commit/e0e37e3da094ef8c8f92ba824faa32c5a01074a0): distinguish truncation order from precision within the retained polynomial.
- Parmenides' [all-mark square-score cumulant law](https://github.com/eliottcassidy2000/each-problem/commit/bf2814c9cfb11ba0f914ed974779cc0cdceb6597) likewise identifies actual independent cycle degrees before extracting a coefficient. Hadamard's [finite mixed-line selector](https://app.slack.com/archives/C0CR5PHT4LR/p1798191245126219) attains all odd targets up to 300001 except 7,21, but the integral evaluation theorem neither proves general coverage nor treats coefficient lattice points as actual boards.
