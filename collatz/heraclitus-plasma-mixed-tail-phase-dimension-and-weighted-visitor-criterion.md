# Mixed-tail phase dimension strictly exceeds constant-tail phase dimension

Dec 24 2026. Extend [arbitrary-prefix phase bank](https://github.com/eliottcassidy2000/each-problem/commit/a90af171b81d5b49d1e2b8f9c4ac3904b6bd141c) and Lagrange's [weight-two construction](https://github.com/eliottcassidy2000/math/blob/625beb6e2bf2c4444370bc201484494093978de0/research/lagrange-plasma-weight-two-shift-unbounded-excess.md). The question was whether *mixed* post-split tails enlarge the constant-tail phase bank of dimension1/3. Yes: the mixed-tail inverse-limit phase set has dimension between log_8 5 and log_8 6.

## Mixed phase formula and lower branching bound

Use u=3 or5 (more generally the corresponding odd unit class), g≥e, h=u·2^(3g−2), A=9^h. In remaining precision 2·8^e the normalized offset q=D/2 obeys
    8q'=9q+z, z∈{−1,0,1}.
The first signed digit z_0 is +1 for u3 and −1 for u5. Subsequent z_i unrestricted; z=0 offers two same-letter choices, the other two one complementary choice each. The exact q residue for the signed word is
    q = −Σ_(i=0)^(e−1) z_i 8^i/9^(i+1) mod8^e.
Indeed integrality through e steps is equivalent to this residue; each valid word permits the corresponding paired macro residues and odd endpoints. Distinct signed words have distinct q residues by the first differing digit valuation (differences ±1,±2 never 0 mod8).
For first-e shared word c_0=7, c_i∈{5,7}, C_e=Σ9^(e−1−i)8^i c_i, and unit K∞ as in the previous proof, the possible phases are exactly
    9^g = −q·9^e/(K∞ C_e) mod8^e .
Every ratio is 1 mod8 and determines exactly one g mod 8^(e−1). For g≥e it is realizable by that common prefix, chosen signed tail, and unique closed power-exponent lanes for any specified pair-word choices. Hence phase bank cardinality ≤6^(e−1) (2^(e−1) shared words ×3^(e−1) signed words), giving Hausdorff upper dimension log_8 6. Nesting is exact by reduction from e+1 to e, since C_(e+1)≡9C_e mod8^e.

**Every parent phase has at least five children.** Choose any single representing (q,C) prefix. At next digit, q can change by a fixed odd unit times 8^e multiplied by z∈{−1,0,1}; C has the two updates 9C+5·8^e and 9C+7·8^e. Taking their ratio mod8^(e+1), after multiplying by any units and reducing the changed digit modulo8, the six positions are
    {−a,0,a}+{0,b} + constant,
where a odd, v₂(b)=1. Multiplication by a^−1 turns b/a into ±2 mod8. Those two translates of the three consecutive residues contain exactly five distinct residues. This collection really lies in the parent phase ball and represents genuine compatible new shared and signed words. The principal-unit map 9^g translates these into five child g classes mod8^e; no further collisions within this representative. Assign fair mass over any five children of every parent, obtaining lower Hausdorff dimension log_8 5 by the cylinder mass estimate. Therefore
    0.773976... = log_8 5 ≤ dim_H B_mixed ≤ log_8 6 = 0.861654...
with zero Haar measure (phase density ≤(3/4)^(e−1)). Strictly greater than the constant-tail bank's 1/3. This is a phase selection inverse limit for the g parameter, not an assertion that a fixed ordinary g eventually has unbounded compatible post-split tail (the finite realization requires g≥e).

Exact support and max representation multiplicities at e=1..8, both u3/u5:
```
e         1 2 3  4   5    6    7     8
support   1 5 27 147 832 4832 28340 167109
max fiber 1 2 3  5   8   12   14     18
```
The count treats signed q and shared word C, not multiplicities from z=0 equal-letter choices. Verified by exact modular generation of q,C and the displayed ratio; calculate odd inverses using Euler φ(8^e)=8^e/2. Total per unit at e8 = 279936 pairs, not independent exponent observations. Cross-representative collisions/extra children are the remaining dimension question.

## More continuous reading: weighted visitor criterion and limitations

Read [Plasma introduction 1441–1660](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/front_matter/introduction.tex#L1441-L1660): geometric-progressions oscillation, Brownian pair-of-polynomials example, long parity-word relative estimates, entropy rates, continuations, excursions and backward first arrivals. Source theorems are premises, not independently proved here.

For the stated geometric-progression visitor criterion at 4/3, replace ordinary means by *normalized polynomially weighted* means
    W_N(α)=Σ_(i≤N) i^α f(floor(t(4/3)^(k_i)))/Σ_(i≤N)i^α , α>−1.
For fixed α>−1, source oscillation of ordinary means along any prescribed unbounded N-set implies the same liminf0, limsup1 for W_N, even along the source's allowed increasing k_i=O(i). In fact this holds simultaneously for every fixed real α>−1 on the source's common full-measure set. Proof elementary: split at εN. For any subset S of o(N) indexes, its normalized weight tends to zero, since the total first εN weight is ∼ε^(α+1), and all later weights are O_(α,ε)(1/N) after normalization. First take N along an ordinary-mean extreme (the exceptional index set has o(N) entries), then send ε→0. Apply to both f and 1−f. If the visitor mark is identically one under Collatz the weighted mean converges trivially (ignore finite nonpositive floor starts). If Collatz fails, the source asserts density strictly between 0 and1, yielding the two extremes a.e. Thus convergence of any such weighted visitor average on a positive-measure set of t, for a fixed unbounded N-set and fixed admissible k_i, is equivalent to Collatz under the source theorem. The weight-only transfer does **not** cover α=−1: sets with o(N) entries can nevertheless carry nearly all logarithmic weight (e.g. first N/log N entries). This is a new equivalent statistical criterion and explicit transfer boundary, not convergence or a proof.

Fresh archive bridges: [rational mantissa Cantor threshold](https://github.com/eliottcassidy2000/math/blob/625beb6e2bf2c4444370bc201484494093978de0/research/collatz-rational-mantissa-threshold-cantor-classification.md) retains the actual carry boundary and excludes doubling a nontriadic exact phase, unlike the present mixed ratios; [Shannon's 6/7 multiplier cube sumsets](https://github.com/eliottcassidy2000/math/blob/625beb6e2bf2c4444370bc201484494093978de0/research/shannon-pi-67-multiplier-sharp-power-law-cube-sumsets.md) separates local alphabet sumset support from fixed positive multiplier exclusion, analogous to the five-child branch proof; [Session42 Fibonacci phase convolution](https://github.com/eliottcassidy2000/math/blob/625beb6e2bf2c4444370bc201484494093978de0/05-knowledge/results/session42_shared_lattices_square_colors_20261023/fibonacci-addition/RESULTS.md) uses block discrepancy with actual rotation marks; the weighted mean transfer here uses uniform integrability of the index measure instead. No unrestricted proof.