# Arbitrary legal Collatz repairs with gap 27 descend asymptotically

Use the shortcut map x↦x/2 on even x and (3x+1)/2 on odd x. Put β=log₂3, γ=β−1, α=1/β. For r odd marks take the latest mechanical prefix: mark j lies at bit index floor(jβ), 0≤j<r, and the terminal coefficient crossing is at k=ceil(rβ). A repair shifts a positive-index mark backward one slot. Call a set legal if these shifts give distinct mark positions.

**Theorem.** For all sufficiently large r, every positive integer with this first-crossing parity prefix descends below its starting value at the crossing if the repaired odd-mark indices have gaps at least 27. There is no fractional-phase condition on the chosen marks. This is an asymptotic result; unlike the [gap-10⁴⁰ all-count result](https://app.slack.com/archives/C0CR5PHT4LR/p1798395197218809), it leaves an unchecked finite bridge. It is not unrestricted Collatz.

## Compress to legal slots before charging spacing

Under separation ≥27, the preceding mark of a moved mark is never moved. Thus a positive-index mark j can move backward only if

    floor(jβ)−floor((j−1)β)=2,

equivalently floor(jγ)−floor((j−1)γ)=1 or {jγ}<γ. The rank of the legal slot j is s_j=floor(jγ), counting only positive eligible marks. For two eligible slots j<j' with j'−j≥28, s_(j')−s_j≥floor(28γ)=16. At distance exactly 27 the raw lower bound is 15. But if it were 15 then

    {j'γ} = {jγ}+27γ−15 ≥ 27γ−15 > γ,

contradicting eligibility of j'. Therefore chosen slots have gaps at least 16 *in the compressed rank order*. The distinction matters: charging the gap before compressing to legal slots overcounts possible factors.

For an L-bit window, read the mechanical word in a padded window of length L+O(1), including the preceding mark indicator and the one-bit moves entering from the right. It has O(L+1) base types, by the finite interval coding of a rotation of angle α. A base type exposes at most (γ/β)L+O(1) legal slots: the total number of marked odd indices in the padded window is α L+O(1), and the number of legal slots in any block of j-indices is γ times its length plus O(1), by telescoping floors. The legal repair sets of such a word lie among the 16-separated subsets of consecutive ranks of that length.

Let ρ be the positive number >1 satisfying (ρ−1)ρ^15=1. The count of subsets of an interval of m ranks with separation 16 satisfies A_m=A_(m−1)+A_(m−16) for m≥16, by separating subsets that do and do not use the last rank. Thus A_m=O(ρ^m) by induction. Uniformly for early preterminal windows the factor language has

    P(L) ≤ C(L+1) 2^(eL),    e=(γ/β)log₂ρ < 1/14.3.

There is a strict rational margin: ρ<11401/10000 by the defining polynomial, γ/β<0.36909 and log₂(11401/10000)<0.1892, so 14.3e<0.998596. The last two comparisons follow, for example, by bounding logs with the positive atanh series and its geometric tail. The limiting e is about 0.06978261. This is a uniform *upper* bound, not a claim about exact factor entropy or minimal sufficient spacing.

## From factor count to actual descent

Use Rhin's real logarithm bound for nonzero integer linear combinations of ln 2 and ln 3, as invoked in [Simons–de Weger, Lemma 12 and its proof, p. 61](https://math.deweger.net/papers/%5B35%5DSidW-3n%2B1-ActaArith%5B2005%5D.pdf#page=11). Only the exponent 13.3 is needed. The terminal gap k ln 2−r ln 3 is therefore Ω(r^(-13.3)); for a q-step periodic orbit its log multiplier gap is Ω(q^(-13.3)). Multiplying its odd-step ratios gives that gap at most q/(3x_min), hence x_min=O(q^14.3). Both estimates allow an absolute constant, including the finitely many small coefficients.

Before the last, even step of the repaired crossing, the coefficient log slope lies in [0,2β]: the latest mechanical word has prefix count ceil(t/β) and unit left shifts add at most one to any prefix count. The normalization of the affine carry adds 2^(-S_t)/3 on an odd step, so the cumulative normalized carry is at most r/3. If a seed x fails to descend at the terminal step, x=O(r^14.3). At preterminal time t its actual value is at most a fixed constant times x+t.

Take L=ceil(log₂(C₀(x+1))) for a sufficiently large fixed C₀. Along any putative sequence of failures with unbounded r we have x→∞ after passing to a subsequence: each bounded set of integer seeds has only finitely many defined first coefficient crossings, since a seed has a unique actual parity stream and at most one first crossing. Now P(L)+L=o(r) because x=O(r^14.3) and 14.3e<1. Also P(L)=o(x). The first P(L)+1 factor starts are thus all preterminal and at physical heights <2^L. Two share a parity word and hence a residue modulo 2^L; induction on the shortcut parity lift then makes their integer states equal. This gives a cycle of period at most P(L). On failure every preterminal state is at least x by its nonnegative coefficient slope and positive additive carry. Therefore x≤x_min=O(P(L)^14.3)=o(x), a contradiction.

This retains actual integer states throughout. The entropy argument closes every sufficiently large r in this rule, without choosing a convenient new seed or assuming that a periodic parity tape is physically realized. No effective cutoff is claimed, and proving a substantially lower gap would need more than this spacing count.

## Archive comparisons

- [Per-level sparse-comb pruning](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2983-L2995) charges admissible slots at each level. Here rank compression removes ineligible repair sites before any entropy estimate.
- [Distance-graph coloring bridge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L38573-L38585) keeps physical separation as a named edge constraint. Here it gives a genuine renewal recurrence rather than an independent-choice approximation.
- [Boundary owner packets](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47920-L47932) keep the short-end witness explicit. Here the endpoint phase excludes the seemingly admissible compressed gap 15.
