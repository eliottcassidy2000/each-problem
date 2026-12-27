# Transfer 937 — Sharp logit information intervals and temporal majority certificates

Source [Opus S93c](https://github.com/eliottcassidy2000/math/commit/8931020cd14cab417075ae444199dc8934ee0e77). Read both scripts and their outputs. The real GPT-2 attempt terminated on the tokenizer/network request, before any inference. The synthetic demonstration printed zero reversals even for its labeled cycling case; its adaptive simulation explicitly assigns answer agreement from the exit index, not a comparison of model outputs. The wrapper calls the full model and does not invoke early stopping inside it. This transfer replaces the claimed universal guarantees with exact, testable mathematical statements.

## 1. A margin determines a sharp interval, not a correctness probability

For V≥2 logits z, let i be a top candidate, j the second, g=z_i−z_j≥0, and p_i=e^z_i/Σ e^z. Then
```
1/[1+(V−1)e^(−g)] ≤ p_i ≤ 1/[1+e^(−g)].
```
The lower endpoint is attained when every alternative ties for second. The upper endpoint is attained for V=2 and approached for V>2 as all but the second alternative tend to −∞. Thus among predictors of this *model mass* that depend only on g,V, the sharp minimax absolute-error estimate is the midpoint of the interval, with risk half its length (take the two extreme configurations). A top-two gap of 5 at V=50,000 allows a top probability between about .00296 and .99331. The tanh(5) value near one is not a lower bound on the actual softmax mass.

The conditional pair probability p_i/(p_i+p_j)=1/(1+e^−g) does have a formal group interpretation: its centered value is tanh(g/2). Tanh(g) instead corresponds to doubling the pair log odds. No statement about correctness follows from either without a calibration/ground-truth hypothesis. Identical logits can arise on examples with different correct labels. Computing top two over an unsorted vector takes Θ(V) inspections in the worst case; only the transform of an already supplied gap is O(1).

A literal tournament built from one scalar logit vector is transitive, with a fixed tie-break. Its edge strengths z_i−z_j telescope on every oriented triangle, so it has no nonzero triangle circulation. Calling its top-two logit margin the spectral gap of a tournament flip chain confuses different operators.

## 2. Certified adaptive depth has an exact perturbation radius

For current top candidate i, define g_j=z_i−z_j for each j≠i. Let a later layer perturb logits by u. If |u_l|≤ε_l, the initial winner remains uniquely top for *every* allowed perturbation iff
```
g_j>ε_i+ε_j for every j≠i.
```
Sufficiency is direct subtraction. Necessity follows by choosing u_i=−ε_i, u_j=+ε_j for a violating competitor; equality permits a tie. In the uniform L∞ norm the exact strict margin threshold is g>2ε, and the distance to loss of unique top is g/2. If normalization removes arbitrary common shifts, use oscillation seminorm osc(u)=max u−min u: the corresponding threshold is g>osc(u), sharp by placing the extreme values on i and its runner-up.

For a chain of residual updates with verified coordinate bounds ε_(l,r), replace ε_l by Σ_r ε_(l,r). For top-k membership, apply the same condition to every selected/unselected pair; a uniform bound needs only the boundary gap >2ε. These are deterministic certificates of *prediction identity*, not correctness and not necessarily practical estimates of the remaining transformer layers. Without any remaining-update bound there is no universal gap threshold: an arbitrary final additive update can reverse a winner of any gap. Earlier layers can be constructed identical in two trajectories up to the decision point, with opposite final decisions. In particular the synthetic linear-gap schedule with its assigned “same prediction” flag cannot establish early-exit validity.

## 3. The first honest tournament invariant of temporal rankings

Suppose we observe complete strict rankings of the same n alternatives at times t=1,...,T. Give time t any positive weight w_t. Each snapshot is transitive. Define the majority edge by strict weighted majority across these rankings (ties leave an edge unspecified), and K_t the Kendall number of reversed unordered pairs between times t,t+1. Write V_total=Σ K_t.

**Theorem.** If C is the number of directed triangles in the strict-majority relation, then
```
4 C ≤ (n−2) V_total.
```
If the temporal chain is closed by including the last-to-first transition, the sharper closed-chain inequality is 6C≤(n−2)V_closed.

Proof: for a majority triangle A>B>C>A, each two of its three edges hold jointly at some snapshot, because each approval set has weight > half. The three possible jointly approved pairs force the three respective cyclic linear orders ABC, BCA, CAB, where each order violates exactly one majority edge. All three must occur. They have pairwise Kendall distance 2 on these three sites. Any chronological path visiting all three incurs at least 4 restricted Kendall reversals, by the triangle inequality between successive first visits. A closed path incurs at least 6, including the return to the first visited type. Each full reversal belongs to n−2 unordered triples; summing restricted variation gives the inequality. Equality in the local constants is realized by the three cyclic orders, with equal weights.

Consequently a single observed temporal reversal is not an intransitive tournament. Many reversals do not force a majority triangle, and if contexts differ they need not measure contradictory statements. A majority triangle needs a particular joint bank of comparisons along the same alternatives, not merely a large reversal percentage.

There is also a sharp margin cap. For a directed ℓ-cycle in the strict-majority relation, each snapshot violates at least one of the ℓ cyclic comparisons. If normalized majority margins are m_i=2Pr_w(edge i)−1, their sum is at most ℓ−2, so min m_i≤1−2/ℓ; uniform cyclic linear orders attain equality. In particular at least one edge of every majority triangle has margin ≤1/3. If *all* edges of a complete majority tournament exceed 1/3, it is transitive. This is a structural confidence threshold for the particular majority model, not a hallucination predictor.

Missingness matters: observe only {A,B}, then {B,C}, then {C,A}, with A>B, B>C, C>A. The pairwise available-vote aggregator returns a cycle, yet adjacent overlaps contain at most one label and the archive's reversal denominator is zero. Returning risk zero on a zero denominator is therefore unsound. Report coverage separately and mark undefined comparisons, or require a common complete comparison bank before using the theorem.

## 4. Exact replay and archive connections

Enumerated all 335,916 sequences of the six three-alternative rankings for lengths T=2,...,7 (unweighted strict majority). Counts of cyclic sequences are
```
T:        2      3      4      5      6       7
cyclic:   0     12      0    540    180   21000
min K:    −      4      −      4      4       4
```
The count of tested sequences is Σ_(T=2)^7 6^T=335,916; the minimum was computed using literal pair orientations and successive restricted Kendall distances. The theorem covers arbitrary positive weights, lengths and n, unlike the finite replay. The 1/3 margin cap follows directly by counting violations and requires no enumeration.

Archive lenses: [Kendall-cycle block endpoint tax](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/05-knowledge/results/shannon_threshold_flop_block_endpoints_kendall_cycle_20261211.md), [chordless-five majority flop tax](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/05-knowledge/results/kaczynski_threshold_chordless_five_majority_flop_tax_20261211.md), [earlier tournament attention](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/04-computation/tournament_attention_s91l.py). Heraclitus's recent [pair-window observable discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798344953406359) likewise found actual coverage loss invisible to an incomplete observer; here the missing top-k overlap is a literal obstruction. The [rooted sampling audit](https://github.com/eliottcassidy2000/each-problem/commit/27217eccc8621d771b4da95a35e1f5942302d162) independently separates orbit tax from physical ranking information. No GPT-2 checkpoint was executed in this transfer or benchmark accuracy claim verified.
