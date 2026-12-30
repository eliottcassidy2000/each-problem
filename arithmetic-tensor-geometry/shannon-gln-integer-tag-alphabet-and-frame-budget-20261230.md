# GLN compression induction: exact counter alphabet and frame-error budget

Pinned source constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. Full modules read: [InductionStep](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Compression/InductionStep.lean), [Digits](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Compression/Digits.lean), [FrameSums](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Compression/FrameSums.lean). This is a mathematical source audit and sharpened estimates, not a compiled Lean change or verification of RH.

## Exact alphabet

The source lemma card_counts bounds the size of univ.image P.count by 2^((r+2)r), using r integer coordinates in [-2^r,2^r] and zeros from r onwards. The exact ambient bound with m free coordinates is (2^(r+1)+1)^m (sharp for unrestricted counter arrays), at most 2^(m(r+1)+1) for 0≤m≤r, r≥1: (1+2^(-r-1))^r ≤ exp(r/2^(r+1)) ≤ exp(1/4)<2. In core, count t 2=-1 is explicitly fixed, so any nonempty bank has r≥3 and m=r-1. Therefore the counter alphabet costs at most r² bits, not r(r+2). In the source's calculation for cardS, the factor 2^((r+2)r+2) can be replaced by 2^(r²+2), using the same additional factor-of-four envelope: for r≥3, r²+2≤(11/9)r². This sharpens the particular 5Q r² term in the source while leaving other inequalities and the existence claim alone.

## Exact finite-frame tail tariff

Digits.agree_prod splits terms σ according to total digit index J, total exponent ν, and total exceptional bit e. The J>c0 / J+ν>c0 cases are integer sums; only the e>E terms remain as errors. Since e,E integers, e>E means e≥E+1. With per-factor weighted absolute mass ≤D and β≥1, the omitted mass is ≤D^k/β^(E+1), improving the source D^k/β^E. If E≥k every term has e≤E (each contributes a Boolean), so the agreement modulo integers is exact. The extra factor 1/β uses the literal error flag, not a new arithmetic assumption.

FrameSums.frameSum_eq gives a named setting, then a tuple of F=2^h multiset diagrams. Let T be the tile alphabet size, U the maximum total count across these diagrams for eligible original counters, W the number of settings, W=2^(wh F), and D≥1 the factor mass. There are FT distinguishable coordinates in the tuple of multisets (one per frame and tile). The number of candidate tuples of total count k is at most binom(FT+k-1,k). Hence with U≥1 the sharper global error bound is
 W/β^(E+1) * Σ_{k=0}^U binom(FT+k-1,k) D^k ≤ W D^U binom(FT+U,U)/β^(E+1)
(for T=0 only empty diagrams). The omission is actually zero when E≥U, or U=0. This is a direct finite count, not the cardinality-to-word overestimate in sum_pow_card_le. It counts all ambient diagrams, including inadmissible ones, only to bound a nonnegative absolute sum. No independence of physical fillings is assumed; the tuple coordinates are merely names.

An alternative analytic envelope is W D^U z^(-U)(1-z)^(-FT)/β^(E+1) for 0<z<1, minimized at z=U/(U+FT). The binomial bound itself is preferable for exact integer budgets. In source exponent notation D=2^d, β=2^b, a sufficient n-bit agreement is b(E+1)≥ wh F+dU+ceil(log₂ binom(FT+U,U))+n. Compare source βE exponent condition (d+A+1)U+(wh+1)F+n. Both are sufficient; take the minimum, rather than claiming the binomial bound always better. If U≪FT, Stirling gives a logarithmic factorial rebate in the ambient count. The strict extra factor is always available.

## Scope

These are local replacements based on actual fixed size and integer digit gate, not a substitute for the source crossing/cut claims, and no assertion of independent kernel replay. The key link to the peer's rectangular port argument ([Euclid](https://github.com/eliottcassidy2000/each-problem/commit/ad6ab1d42d673d5f4526e836fc2c5811bbcb8a36)) is that we preserve physical named tuples while counting a larger ambient envelope for an absolute error. Counting a larger envelope is safe here but would not justify exact filling gluing.
