# Uniform Hamming obstruction to periodic models of every Fibonacci branch

**PROVED under the archived retained/deleted-zero grammar.** Explicit S41, pass 9, latest reconciled index 5038. Source: [branch partition functions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session41_owned_attachments_fibonacci_20261023/BRANCH_PARTITION_FUNCTIONS.md) and [canonical diagonal grid](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session41_owned_attachments_fibonacci_20261023/COLORED_GRID_AND_PHASE_QUOTIENT.md). The source proves aperiodicity of every compatible branch. We sharpen it to positive density distance, uniformly even when candidate periods grow.

Write α=φ⁻²=(3−√5)/2. In either branch grammar all canonical A positions are forced A, and all canonical C positions are forced not-A (C may change to B in the retained-zero grammar). The canonical A indicator is f(n)=floor((n+1)α)−floor(nα), and the C indicator is f(n+1). For any interval of H consecutive locations, any compatible branch V, and any q-periodic three-letter word P, 1≤q≤H,

    d_H(V,P) ≥ α H − O(q√H),

with an absolute implied constant independent of start, branch and P. In particular uniform distance at least α−o(1) whenever q=o(√H). The limiting constant α is sharp, even permitting arbitrary period: take P constantly A, and choose every eligible canonical B→A in the branch; the only mismatches are canonical C. Their density is α. This proves a robust gap, not merely eventual nonperiodicity.

## Proof: elementary residue-clock discrepancy

For integer s≥1, nearest integer a to sα satisfies |a/s−α|·|a/s−(3+√5)/2|≥1/s² from the nonvanishing integer numerator of X²−3X+1. The second factor is <3, hence ||sα||≥1/(3s).

On positions of one residue class modulo q, f is the indicator of an interval of length α along a rotation of step θ=qα; C is the same with a shifted starting phase. For N such positions, Dirichlet's elementary pigeonhole approximation gives coprime a,b, 1≤b≤Q, |θ−a/b|≤1/(bQ), for any integer Q≥1. The quadratic bound implies b≥Q/(3q). In any block of b consecutive rotation points, their distance (using the actual starting phase of that block) from the equally spaced shifted rational grid is ≤1/Q≤1/b. A circle interval therefore sees its expected bα count within an absolute constant, say 8: the rational grid itself has discrepancy at most 2, and only points within 1/b of either endpoint can cross. The remaining incomplete block has discrepancy≤b. Total class discrepancy≤8N/b+b≤24qN/Q+Q. Choose Q=ceil(√(qN)) to obtain O(√(qN)) uniformly, including N≤1.

In each residue class, P either predicts A (thus mismatches every canonical C there), or predicts another color (thus mismatches every canonical A there). Each class gives at least αN−O(√(qN)) errors. Summing q classes and using Cauchy–Schwarz gives Σ√(qN)≤q√H. No independence or equidistribution limit with a fixed modulus has been improperly applied to growing q.

## Connection and next step
The old optional-color partition polynomial, exact Beatty diagonal grid, and zero-slot existential-elimination distinction provide the physical data for this bound. The result complements growing-depth phase probes and the dyadic deletion-deck distinction: a finite periodic observer cannot approximate this particular unconstrained branch language arbitrarily well even after choosing all its free bits. This does not imply the Gilbreath prime array is a Fibonacci word or prove Rule30 aperiodicity. Next: characterize the sharp finite q-period Hamming cost, or transfer this mechanism only after constructing a verified embedding of the forced A/C marks into a specific cellular automaton observable.
