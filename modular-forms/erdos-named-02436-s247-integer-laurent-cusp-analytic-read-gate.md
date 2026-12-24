# S247: replace coefficient-identity Hurwitz gate by a quantitative analytic gate

Source [actual Lean ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCModularCuspLedger.lean). HasOnlyFiniteNegativePowers is existential uniform cutoff, and the source HurwitzQExpansionGate assumes complete coefficient_identity rather than proving analytic convergence. The following is a non-tautological mathematical replacement under explicit analytic and integrality hypotheses, plus an exact finite-read receipt. No Lean compilation claim is made.

## Uniform circle gate
Let f_i be holomorphic on 0<|q|<R0 with integer Laurent coefficients, converging locally uniformly to f on that punctured disk. Fix any 0<r<min(R0,1). Then f has only finitely many negative Laurent powers, and in fact the principal parts of f_i are eventually IDENTICAL to that of f.

Proof: uniform convergence bounds every f_i on circle r by a common B (increase B for the finite initial exceptions). Cauchy's Laurent coefficient formula gives |a_{-k}|≤B r^k. Integer a_{-k} therefore vanishes whenever B r^k<1. Thus each principal part has pole order at most max(0,floor(log B/−log r)); if B=0 the function vanishes. Uniform convergence gives convergence of each coefficient by the same integral, hence limiting coefficients integral. Stronger: if two such functions have sup circle-r difference strictly less than 1/r, then all their negative coefficients agree, since |Δa_{-k}|<r^(k−1)≤1 for every k≥1. For locally uniform convergence apply this to f_i,f after sufficiently large i. The distance threshold 1/r is sharp, attained by difference q^-1.

No uniform analyticity/integrality may be silently omitted: Laurent polynomials Σ_{k=1}^i q^-k converge coefficientwise to an infinite formal negative tail. Without integral coefficients, Σ_{k=0}^i q^-k/k! converge locally uniformly to exp(1/q), which has essential singularity. Thus finite-tail preservation needs a physical analytic guard or a discrete coefficient lattice, not mere finite truncations.

## Exact finite sampling with a certified outer bound
Suppose one f has integer Laurent coefficients and a certified bound |f(q)|≤B on |q|=R, 0<r<R<1. Then K=max(0,floor(log B/−log R)) bounds its principal part. Read m>K equispaced samples at q_j=r ζ^j, ζ=exp(2πi/m), each approximated by y_j with absolute complex error ≤δ. For 1≤k≤K, define
 C_k=(r^k/m)Σ_j y_j ζ^(kj).
The root-of-unity filter yields exactly a_{-k}+Σ_{l≥1}a_{lm−k} r^(lm), plus sample error ≤δ r^k. No further negative alias exists because m>K. Cauchy on R gives
 |C_k−a_{-k}| ≤ δ r^k + B R^k (r/R)^m/(1−(r/R)^m).
Consequently if δr+B R(r/R)^m/(1−(r/R)^m)<1/2, rounding the real parts of these m DFT reads gives the entire exact principal part simultaneously. This is a finite quantitative gate, independent of unrestricted positive-tail length. With no certified B, even exact finite equally spaced samples are inadequate: q^-1(b^m q^m−a^m) has nonzero principal part and vanishes on |q|=a/b at those m points.

## Actual-style witness with huge positive coefficients
Use the S246 j-tail values as positive tail and a synthetic principal part q^-3−7q^-1; explicitly
```json
{
  "R": 0.5,
  "r": 0.25,
  "coeff": {
    "0": 744,
    "1": 196884,
    "2": 21493760,
    "3": 864299970,
    "4": 20245856256,
    "5": 333202640600,
    "-3": 1,
    "-1": -7
  },
  "B": 11791458679,
  "K": 33,
  "m": 35,
  "recovered": [
    [
      -1,
      -7,
      -7.000000024480479,
      -1.4901161193847656e-8
    ],
    [
      -3,
      1,
      1.000000002168651,
      2.394829477582659e-10
    ]
  ]
}
```
The coefficient vector is a controlled Laurent polynomial, not claimed modular. On R=1/2, exact triangle bound B=11791458679; 2^33≤B<2^34 gives K=33. With r=1/4, m=35, any sample noise ≤1 gives total alias-plus-noise bound
  1/4 + B/[2(2^35−1)] < 1/2.
So 35 reads recover both real debts −7q^-1 and q^-3 and certify absence of all other negative powers, despite huge positive tail and an a priori 33-pole budget. The numeric DFT shown in the fixture is illustrative only; the inequality uses exact integers and mathematically certifies rounding given the error bound.

## Ledger input replacing the source identity
Instead of the source's all-coefficient identity, suitable theorem-bearing fields are punctured-domain radius, uniform circle norm/error certificate, integer coefficient lattice witness, sampling radius, alias inequality, and correctly typed negative coefficient exit. Modular invariance is still a separate opaque obligation; finite poles at infinity do not prove it. For Lean, the analytic Cauchy/Fourier theorem and exact rounding require formalization, and packet-to-series construction remains missing.

Historical roots S34 smooth prime-denominator witness, S239 parallel contrast and actual observation lengths, S245 terminal halfspace debt. Peer [Euclid S6018](https://github.com/eliottcassidy2000/each-problem/commit/3516913ff2bc8b6a09ec11b689920d9715184bcd) gives literal noisy channel budgets; here a uniform coefficient lattice and root-of-unity alias tariff give an analogous exact finite-read guarantee. [S246](https://github.com/eliottcassidy2000/each-problem/commit/33e958eb692b02d09cf6179fe936191ac0b94716) shows that the poorly chosen deep log-derivative channel cannot replace these physical reads.
