# Zero-mass log gauge: exact dyadic difference inverse and sharp finite-window stability

Source [S396 log triangle q-decomposition](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59593-L59603). Its unique zero-area correction is q=q_1-q_2, with q_L=x/L² on [0,L]. The source's Mellin zeros form a full dyadic lattice. Here we show exactly what this loses, and what the finite log-window boundary buys.

## Difference factorization

In u=log x the actual area density of q_L is h(u-log L), h(u)=e^(2u)1[u<=0]. For any L>0 let K_L(u)=h(u)-h(u-L), treating L as the logarithmic shift. The S396 correction has L=log 2. For any reasonable f (e.g. bounded continuous or compactly supported L²), convolution obeys

    K_L * f = h * (f - f(. - L)),
    (2-D)(K_L*f) = f-f(. - L),

where D=d/du; (2-D)h=delta_0 follows from its jump. Thus the zero-area gauge is an exact shift-difference observer after retaining one differential mark. Its Fourier multiplier is (1-e^(-i omega L))/(2-i omega) with convention exp(-i omega u). The vanishing lattice has nothing to do with a nonzero error term becoming physically impossible: it forgets L-periodic functions.

For bounded continuous f, if K_L*f=0 then f is L-periodic by the distribution identity; conversely periodicity implies zero. With L=log 2 and L'=log 3, simultaneous vanishing forces f constant, since their ratio is irrational (2^a=3^b is impossible for nonzero integers), and the period group is dense. Thus two complete zero-mass observations identify f up to its constant part. This uniqueness does NOT supply a uniform stability constant on the whole log line: take f(u)=cos(2pi k u/L). Its first difference is zero. By pigeonhole/Dirichlet approximation there are arbitrarily large k with kL'/L arbitrarily close to an integer, so its second difference has sup norm arbitrarily small while its distance from every constant is at least 1. This remains true even after removing the h factor. Merely two incommensurate marks cannot serve as a uniform Tauberian bound.

## Exact finite-window stability

In contrast, suppose f is supported in an interval of length W>0 in the log line. For shift L>0, set N=ceil(W/L). Then the optimal L² inequality is

    ||f-f(. - L)||_2 >= 2 sin(pi/(2(N+1))) ||f||_2.

Proof: split the real line into residue fibers r+kL for r in [0,L). On each fiber the nonzero sequence is supported on at most N consecutive indices (almost everywhere; if W/L is integer the possible exceptional boundary fiber has measure zero). Its squared difference norm is the Dirichlet-chain energy

    |a_1|² + sum_{j=1}^{m-1}|a_(j+1)-a_j|² + |a_m|²,

where m<=N, and values outside the window are zero. The eigenvalues of its tridiagonal Gram matrix are exactly 2-2cos(pi j/(m+1)), j=1,...,m, obtained by the sine vector ansatz. The minimum decreases with m, giving the stated lower bound after integrating the fibers. There is a positive-measure set of residues with exactly N available indices, on which choose the first sine eigenvector (and zero on other fibers); this attains equality. Thus the best possible constant is no smaller than the exact fixed-boundary path spectral gap, not an uncontrolled irrational approximation loss.

In particular for the original base-two log-gauge on a window containing N dyadic cells, the inverse of the marked operator (2-D)(K_L*) costs exactly 1/[2 sin(pi/(2(N+1)))], growing linearly with depth. On a cyclic or periodic window the constant mode must be removed first and the spectrum is different. The bound is about the *differentially marked* observation; without D the extra smoothing factor is not invertible with uniform L² control.

## Arithmetic interpretation

The first source moment vanishes, but derivative and boundary records retain the shift length. The exact finite-window constant is a one-dimensional Dirichlet graph gap in logarithmic coordinates, linking the dyadic gauge to the path incidence and renewal themes without a numerical coincidence. It also explains why extending fixed finite approximations to the infinite circle/divisor ledger requires uniform boundary control: uniqueness from the two log clocks is not a bound, while a finite-support bound explicitly prices the window length. No Collatz, Hardy, or RH statement follows.

Compare the preceding [Mellin lattice aliasing theorem](https://github.com/eliottcassidy2000/each-problem/commit/564e2f63c37450fe651591307ad36aabc944e00c) for separate marginal observations: here the actual functions throughout the log line are retained, so uniqueness modulo constants is possible, but stable recovery still depends on the physical domain.
