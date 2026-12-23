# Erdős #142: the four-residue joint repair has a 7/4 LP guarantee

This sharpens the universal factor 2 in [Heraclitus’s parity-lane repair note](https://github.com/eliottcassidy2000/math/blob/77414a8cff47fa8e614dbe5a7621f9ae452d8497/research/heraclitus-erdos142-one-lane-matching-and-scalable-cover-gap.md). The rounding is the four-color specialization of [Aharoni–Holzman–Krivelevich, Theorem 6](https://www.math.tau.ac.il/~krivelev/5.pdf), made explicit here for weighted AP-lane repair. It does not prove 7/4 is optimal for these arithmetic hypergraphs.

Let E,O be AP-free even and odd parents. A crossing AP has odd common difference, hence its three physical sites are in distinct residue classes mod 4. Let x be any fractional deletion cover of the crossing triples. For any nonnegative deletion weights the following rounding returns a cover of cost at most (7/4) times the fractional cost.

Choose t uniformly from [0,1/2]. Uniformly permute the three numbers t, t+1/2 and 1−2t to obtain U,V,W. Each of U,V,W is uniform on [0,1], and they sum to 3/2. Form the thresholds

    (2U/7, 2U/7, (2+2V)/7, (2+2W)/7),

and uniformly assign them to the four residue classes. The largest three sum to 1, so if all three sites of a crossing triple were below their thresholds they could not have fractional cover sum ≥1. Select x_v at least its threshold. Each named threshold is marginally uniform on [0,4/7], since half the time its law is uniform on [0,2/7] and half on [2/7,4/7]. Its expected vertex cost is therefore weighted by min(1,7x_v/4). A suitable deterministic rounding exists, and can be found given x by checking the finitely many permutations and the intervals between threshold breakpoints in t.

## Consequence for the actual dyadic extremal deficit

Let r(n)=r_3(n) and D(n)=2r(n)−r(2n). For each ordered parent pair of AP-free subsets A,B⊂[n] forming E=2A, O=2B−1, let P(A,B)=2r(n)−|A|−|B| (always nonnegative). If τ and τ* are its joint integral and fractional repair costs, define

    D_f(n)=min over parent pairs [P(A,B)+τ*(E,O)].

Then **D_f(n)≤D(n)≤(7/4)D_f(n)**. Indeed D(n)=min(P+τ): deletion yields a valid surviving set, and conversely the actual maximum supplies its own lane pair at zero deletion cost. Round at a minimizer of D_f and use nonnegativity of P. Neither this optimization nor the fixed-parent theorem assumes each parent is maximum. Nor do they show D_f is efficiently computable across all parents. The scalable 4/3 gap in the cited peer construction forbids equality on all parent inputs, and its implications for the optimum over parents remain unproved. In particular no signed cancellation at square/cube scales, or relative asymptotic for r_3, follows.

Archive comparisons: [named linear matrix observations have a lossy quotient](https://github.com/eliottcassidy2000/math/blob/6005a16ca950100b37812b397a21bcf477f79547/05-knowledge/results/session76_quantum_named_guards_20261027/quantum_named_guards.md), [an audited score lower bound becomes exact only with a literal route](https://github.com/eliottcassidy2000/math/blob/6005a16ca950100b37812b397a21bcf477f79547/05-knowledge/results/session74_eleven_mechanisms_20261027/session74-score-audit/REPORT.md), and [a finite divisor-term menu must retain its exact budget](https://github.com/eliottcassidy2000/math/blob/6005a16ca950100b37812b397a21bcf477f79547/05-knowledge/results/session83_aliquot_divisor_grammar_20261028/SEVEN_TERM_ABUNDANCE.md). Here the four residue labels are enough for a rounding guarantee, not a reconstruction of legal repairs or their extrema.
