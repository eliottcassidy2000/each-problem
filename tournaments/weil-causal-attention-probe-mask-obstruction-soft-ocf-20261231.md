# SYSTEM-S1 recovery: sharp causal-mask confound in the TournamentProbe, and exact soft OCF temperature onset

Transfer802, manifest index34 (recovered heading [SYSTEM:2026-03-05:S1](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63046)). Actual heading and uploaded-source archive [parity_tournaments_fixed.tex](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/03-artifacts/drafts/parity_tournaments_fixed.tex) introduction read. The original DISC-001 and root MISTAKES paths were not available at that snapshot; do not infer their content beyond the heading. The heading specifically lists TournamentProbe, learned Cartan balance and soft OCF as unresolved. I read the actual later [TournamentProbe v2](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/tournament_probe_v2_s94.py) CartanDecomposer, TournamentConfidence, AdelicDiagnostics and SoftTournamentConverter definitions. This is an exact mathematical audit of the existing probe, not a training run or evidence about truthfulness.

## 1. The mask sets the competition/cooperation balance

Let M be a nonnegative real row-stochastic n x n attention matrix. The actual source computes
  A=(M-M^T)/2, S=(M+M^T)/2, S_tl=S-tr(M)I/n,
and its Cartan decisiveness is ||A||_F²/(||A||_F²+||S_tl||_F²) when the denominator is nonzero.

For ANY nonnegative M, the difference
  ||S_tl||_F²-||A||_F²
  = sum_i (M_ii-mean_diag)² + 2 sum_{i<j} M_ij M_ji
is nonnegative. Therefore decisiveness <=1/2; symmetric/cooperative energy can never be smaller on raw nonnegative attention, regardless of learning. The equality conditions are a constant diagonal and no reciprocal positive off-diagonal pairs. Subtract the diagonal spread and this reciprocity term if the intent is to measure something beyond the support mask; they are literal confounds.

**Sharp causal theorem.** Suppose M is lower triangular with row sums1 (standard full causal mask). For n>=2 and M!=I its decisiveness is at most n/[2(n+1)]. Write r_i=1-M_ii (so r_0=0), E=sum_{i>j} M_ij², V=sum_i (r_i-mean r)². Then ||A||²=E/2, ||S_tl||²=E/2+V. Each row's nonnegative offdiagonal sum is r_i, so E<=sum r_i². Cauchy on the n-1 noninitial rows gives V=sum r_i²-(sum r_i)²/n>=sum r_i²/n>=E/n. Thus
  decisive=E/[2(E+V)]<=n/[2(n+1)].
Equality is attained by a constant positive offdiag mass r_i=c for every i>=1, concentrated on one earlier site per row; all other mass is diagonal. On strictly positive causal support and n>=3 equality is strict but the bound is approached by concentrating the mass. The source's denominator-zero fallback at M=I is a convention, not a measured ratio. For off-diagonals alone A and S have precisely equal squared norms for every causal matrix. This explains an apparent 50:50 balance without invoking training.

The actual hard extraction T_binary=(A>0) becomes the same transitive tournament for EVERY strictly positive lower-triangular attention matrix; its H=1, c3=0, and all residue reads are constant. If an off-diagonal entry is zero then both signs can be absent, and Rédei no longer applies unless a tie orientation is supplied; an even count may be a missing-edge bug, not degraded model reasoning. The source's soft quality 1-4 mean(T_soft(1-T_soft)) includes zero diagonal entries, so its high-temperature baseline is 1/n, not zero; average only off-diagonal pairs for the stated 0-to-1 scale.

## 2. Soft OCF is EXACT and low-temperature onset is a marked minimum

For any complementary soft pair probabilities p_ij+p_ji=1 choose all unordered edges independently, giving random tournament T. Each directed Hamilton path's presence probability is the product of its edge probabilities. The same holds for each disjoint odd-cycle packing, and its different cycles share no edge. Thus by taking the expectation of OCF the weighted Hamilton path polynomial H_soft equals the weighted sum over colored odd-cycle packings exactly, not approximately. This is the independent Bernoulli model; it does not hold for arbitrary correlated orientations if one substitutes only their marginal probabilities.

Use the actual source's sigmoid p_ij=sigma((M_ij-M_ji)/tau) on strictly positive lower-triangular attention. Let m_ji=M_ji>0 for j>i be the forward causal margins (chronological order may be reversed to match the standard ascending transitive convention). Each orientation flips away from baseline with probability 1/(1+exp(m_ji/tau)). A flip set F therefore has probability asymptotic to exp(-sum_{e in F}m_e/tau) with leading coefficient1 as tau decreases to zero. H(T_F)>=1, and H>1 iff nontransitive (a cyclic triangle adds a positive OCF term; transitive has H=1). The minimum weighted cost to create intransitivity is exactly
  Delta=min( min_{j>=i+2} m_ji, min_{0<=i<n-2}(m_(i+1,i)+m_(i+2,i+1)) ).
For any directed cyclic triple in a baseline total order, its reversal pattern is either only the long edge or both short edges. All margins are strict positive, so a minimum set contains only one such pattern. If either short edge is nonadjacent in the total order, its single reversal alone already creates a cycle at lower cost. Hence the only minimal two-edge patterns are two consecutive adjacent reversals. Conversely every listed pattern creates a directed triangle.

Consequently the **exact leading coefficient** in the soft Hamilton onset is
  lim_(tau->0) exp(Delta/tau)[H_soft(tau)-1]
  = sum_{j>=i+2: m_ji=Delta} 2^(j-i-1)
    + 2 * #{i: m_(i+1,i)+m_(i+2,i+1)=Delta}.
Indeed the first summand is H-1 of a single nonadjacent return (its odd-cycle interior subsets); the second pattern's only directed cycle is the three consecutive sites, so H-1=2. All other flip sets cost strictly more. This is an exact finite exponential asymptotic with positive leading coefficient, for n>=3; when n<=2 H_soft always 1. Thus even the soft excess over transitive counts is driven by a specific low-margin physical contact or a pair of adjacent margins, not a generic confidence score.

Independent exact replay: for n=3,4,5, 120 integer-margin banks each, enumerated every orientation and literal Hamilton endpoint subset DP. 131,520 flip-set comparisons across 360 banks reproduced BOTH minimum exponential cost and leading coefficient. Tested the causal inequality separately on 3,900 random normalized triangular arrays of orders 2..40 (floating checks; the proof above is algebraic).

## 3. Gauge-invariant comparison when both directions are observed

If reciprocal attention is available on a symmetric mask and M comes from row-softmax logits L, the reciprocal log odds are
  log(M_ij/M_ji)=L_ij-L_ji-log Z_i+log Z_j.
Row normalization contributes only an exact graph gradient. Along any directed closed cycle of the reciprocal-support graph the normalization terms telescope to zero. Thus the Hodge cycle projection of these log odds (or named cycle sums on a spanning tree's fundamental cycles) is invariant under row normalization. In particular symmetric logits can produce nonsymmetric RAW attention simply from unequal row denominators, while all reciprocal log-odds cycle sums vanish. Conversely zero cycle sums on every fundamental cycle imply the antisymmetric log odds are a vertex gradient on each connected reciprocal component. This is a concrete way to separate reciprocal interaction from gauge; under the strictly causal mask there are no reciprocal edges, and this cycle register cannot infer the missing logits. The causal hard-tournament read should not be mistaken for it.

Three prior lenses: [cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [named score vs inclusion](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2), [local triangle-flip cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3). The [previous two-return formula](https://github.com/eliottcassidy2000/each-problem/commit/37c4e9a0269b6e791abf98c108d9b7f265897a9c) supplies the discrete adjacent-return coefficient, while Shannon's [signed deletion tomography](https://github.com/eliottcassidy2000/each-problem/commit/82047ba66e83546e54acce7712cb1c03a37f61bd) keeps the physical support register instead of reducing everything to one scalar. No LLM correctness, training-shift, or hallucination-detection validation claimed. A reciprocal-logit or appropriately mask-matched empirical experiment is needed before interpreting the archived Cartan balance as learned competition.
