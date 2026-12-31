# GLN WeightAlgebraDigits: the weighted tail pays twice

Pinned full source read: [WeightAlgebraDigits.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/WeightAlgebraDigits.lean). No Lean kernel replay. This deduction uses its actual definitions of norm, truncation, exponent windows and signed digits.

Let w=∑_e c_e X^e be a finite Laurent polynomial with integer coefficients, norm N=∑|c_e|2^(||e||_1/D), D>0. Let tot e=∑e_j. The displayed trunc proof separates rejected terms with tot≤0 (integer value at half) and tot>H, assuming the earlier prefix constraints were satisfied. For the latter, ||e||_1≥tot e≥H+1. Consequently their **actual absolute total** is bounded by
  2^(−H−1) floor(N·2^(−(H+1)/D)).
In particular, N≤2^c implies Cong(2^(-s), kept_i(w), kept_(i+1)(w)) whenever
  (H+1)(1+1/D) ≥ c+s.
The original source sufficient condition is H≥c+s; this improved condition is ceil(D(c+s)/(D+1))−1, clipped at zero for natural H. Proof: each rejected unit coefficient costs at least 2^((H+1)/D) in total norm, so their integer absolute coefficient mass is at most the floor above; evaluating at half divides each by at least 2^(H+1). Nonpositive rejected totals remain integer-valued exactly as in source. No claim about norm of full iteration or theorem-layer proof.

The tail estimate itself is sharp whenever the previous positive prefix window permits a nonnegative exponent vector with total H+1 and no sign cancellation: take that single monomial with coefficient floor(N·2^(-(H+1)/D)). For example if all earlier heights are at least one, put e_0=1, e_i=H for i≥1, or put e_0=H+1 if i=0. Where the bound is at most 1/2 it is also the exact modular-error maximum for this abstract norm class.

## Exact digit-bank reduction
The source's digits theorem uses the whole box of exponent vectors with every coordinate in [−Dc,Dc] over r named axes, and c+1 sign digits per vector. The very same norm bound implies support lies inside the integer crosspolytope ||e||_1≤Dc, and |c_e|≤2^(c−||e||_1/D). Thus it suffices to index only those vectors, with floor(c−||e||_1/D)+1 signed binary digits per vector. The number of exponent vectors is exactly
  ∑_(j=0)^min(r,Dc) 2^j binom(r,j) binom(Dc,j).
Choose j nonzero coordinates, signs, and positive magnitudes of sum≤Dc. At length l≥1 the exact count is ∑_j 2^j binom(r,j) binom(l−1,j−1); length zero gives one. The number of digit slots is consequently the sum over l of that count times floor(c−l/D)+1. Identity after evaluation at half follows from the same signed-digit representation and the source's EvaluatesAtHalf.sum and mul statements; omit entries whose coefficient is zero. No universal smaller plain-net size is implied, since naming the nonbox index set and compiling it also has cost.

This isolates a literal arithmetic bound: the norm pays for both coefficient multiplicity and height, rather than paying the two worst margins independently. Compare [GLN Node literal slot fiber](https://github.com/eliottcassidy2000/each-problem/commit/acfaf460d320b8ffd3eaef7f3afb6c6c205c841a): there, hidden u,m were actually already determined. Here the nominal box permits impossible length combinations. The source's global abc and other conjecture claims are not audited by this local strengthening.
