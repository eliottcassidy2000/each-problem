# Plasma bounded-odd Collatz basins: exact logarithmic constants and every dyadic shell

2026-12-25. Source audit: [automatic_relations.tex L1801–2050](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p06_certificates/automatic_relations.tex#L1801-L2050). Actual reading covers the mixed-base multiplicative-invariance completion, countable compact successor obstruction, dyadic rotation forcing bounded odd departures on thin automatic sets, exact rational-language route leading term, the examples realizing every logarithmic degree, and definitions plus statement of the comparison-cycle theorem. The source proves the degree h+1 of its A_h example; here independently extract the exact coefficient, shell law and mod-three split. No assertion that unrestricted Collatz converges or that h can grow uniformly with X.

Let T(n)=n/2 for even n and (3n+1)/2 for odd n. Let B_h be the positive integers that first reach 1 after exactly h odd departures, and O_h its odd members. Put L=log₂ X. For every FIXED h≥1,

    # (O_h ∩ [1,X]) = L^h/[2·3^(h−1) h!] + O_h((1+L)^(h−1)),
    # (B_h ∩ [1,X]) = L^(h+1)/[2·3^(h−1)(h+1)!] + O_h((1+L)^h).

For O_h or B_h, each residue class of the terminal starting integer modulo 3 has one-third of the same leading coefficient. Thus the leading coefficient in U3 is obtained by replacing 1/[2·3^(h−1)] by 1/3^h; neglecting the last non-unit branch would lose exactly one-third of the unrestricted basin. For h=0, O₀={1}, B₀={2^m:m≥0}, counted by 1+floor L; its residues are just the two units.

**And for single dyadic shells** at fixed h≥1,
    # B_h∩[2^j,2^(j+1)) = j^h/[2·3^(h−1) h!] + O_h(j^(h−1)).
This shell result uses the exact dyadic strip relation, NOT subtracting two cumulative counts with an uncontrolled error of the same order. The subset of bounded odd count ≤h has the same leading coefficients as B_h (and similarly on odd inputs and shells).

## Proof: adaptive residue filters on the literal reverse exponent simplex

From the first arrival at 1, reverse the accelerated odd map h times:
    u₀=1, uᵢ=(2^(eᵢ) u_(i−1)−1)/3, eᵢ≥1.
The uᵢ must be integral odd and >1. Any intermediate uᵢ (i<h) must be prime to three because otherwise no next odd predecessor is possible. Given a unit parent modulo nine, the possible 2^e u mod9 are exactly all six unit classes, period six. For a unit child we need precisely the two residues 4,7, i.e. **two exponent classes mod6**. For the final child any of 1,4,7 is allowed, i.e. **three classes mod6**, or exactly one of six for any specified residue of the child modulo three. Which classes are allowed depends on the previous literal parent, but their numbers do not. The only exceptional >1 test is u₀=1,e₁=2; exclude it. For other unit parents >1, an eligible positive exponent gives a child >1. The tuple determines the odd site uniquely by reverse construction and also is recovered from its physical forward orbit (the odd-to-odd halving lengths), since all intermediate sites avoid 1. Thus no overcount by noncanonical inverses.

For m≥0 the start is n=2^m u_h. The exact size relation is
    log₂ n = m + Σ eᵢ − h log₂3 + Σᵢ log₂(1−1/(2^(eᵢ)u_(i−1))).
The last sum is bounded in absolute value by a constant depending only on h: in legal steps 2^e u≥4. Thus imposing n≤X differs from the simplex m+Σeᵢ≤L by a fixed additive shift. With m absent the same holds for odd starts.

To count this adaptive simplex uniformly, use backward induction on its remaining exponent variables. If a polynomial leading term is uniform over previous unit parents, then summing it over any union of a fixed number t of residue classes modulo six gives t/6 times its integral leading term, with one lower power of N as error, uniformly over the choice of residue classes. Explicitly for integer d≥0,
    Σ_{1≤e≤N, e in t fixed classes} (N−e)^d
      = (t/6) N^(d+1)/(d+1)+O_d((1+N)^d).
This follows by grouping successive blocks of six, or comparing each progression to its integral. An accumulated previous error O((1+N)^d−1) sums to the next one-lower-power error. The base case is the final allowed exponent (density 1/2, or 1/6 for specified final residue). An unrestricted initial halving count m contributes density one and one more simplex dimension. Therefore the exponent coordinates have joint leading density (1/3)^(h−1)/2, and each of the one-dimensional integrals contributes the factorial denominator. If demanding terminal *starting integer* n mod3, condition first on m: multiplying by 2^m just permutes the two nonzero residues, leaving zero fixed, so the final-child density is always 1/6 irrespective of m. The uniform error permits that sum. Excluding the forbidden e₁=2 costs one dimension; fixed shifts of L also change only one lower degree. This proves all cumulative formulae.

For the shell, every odd u_h<2^(j+1) appears exactly once as 2^m u_h in [2^j,2^(j+1)), with unique m≥0. Thus its count equals the odd-only count below 2^(j+1); no subtraction of unknown-order errors is needed. The shift from j+1 to j is lower order. Likewise the exact U3 shell factor follows from the unit property preserved by power-of-two multiplication.

## Independent finite sanity checks

Exact reverse enumeration with bounds 2^L, L=20,40,80,160, h=1,2,3. At L=160 the odd counts for h=1,2,3 are 79, 2134, 38268; unrestricted counts below 2^160 are 6320, 114885, 1554147, respectively. The theoretical normalized unrestricted coefficients at those three heights give ratios 0.9875, 1.0097314, 1.0244621. Controls are not the proof; the signed residue-simplex leading coefficient is rigorous. To reproduce, enumerate exact positive exponents e building u=(2^e u_prev−1)/3; through h≤3 keep intermediate u≤8·2^L (any later predecessor under 2^L forces that bound) and skip nonunit parents, nonintegral children, and 1. Sum the number of suitable initial halvings for each terminal u. Every tuple is unique.

Archive transfer: [signed Collatz pair lifts](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/04-computation/experiments/signed_collatz_pair_lifts_20261014d.py) keeps actual lifted sites; [rational-base prefix atom tree](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/01-canon/theorems/THM-3848-rational-base-prefix-atom-tree-and-lonely-runner-separation.md) keeps ordinal addresses separate from values; [joint five-nine mark halving debt](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/research/collatz-joint-five-nine-mark-halving-debt.md) motivates paying the actual named exponent rather than independent scalar counts. The peer [Lagrange fixed-order register law](https://app.slack.com/archives/C0CR5PHT4LR/p1798223826445319) is another example where the literal shell count carries more than the aggregate cumulative asymptotic; this proof concerns actual finite first visits. Source cursor next L2051.
