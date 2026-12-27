# Transfer 460 / 5415 (main S248): exact physical observer threshold for EVERY binary linear-code bank

Source pinned math 7aa86d85a019c1b5744e217af7c38e608234b470, 05-knowledge/results/session248_recursive_symmetry_20261110 (README, SYNTHESIS, birth, modules, bridges, oscillator and observers). S248 distinguishes actual group symmetry, hierarchy action, invariant modes and ensemble means. Its observer construction proves sharp parity and affine-address sectors, and asks explicitly for other code banks. This note closes the arbitrary binary linear-code case in that same six-vertex physical family, allowing a separate quotient arrangement per experiment just as S248 does.

## Setup and exact arbitrary-pair theorem

Use k independent equal-full-path-cover-profile six-vertex arc-switch modules M_i^0,M_i^1 of S170/S247, h=15. For arbitrary binary linear code C⊂F2^k with dual D=C^⊥, define literal uniform coset ensembles a+C. Given two distinct cosets a+C,b+C, let

d(a,b)=min{|w|: w∈D, w·(a+b)=1}.

The minimum number of exceptional vertices needed to distinguish the mean Hamilton-path counts of these two ensembles, over all fixed incidence templates and quotient orientations, is EXACTLY ceil(d(a,b)/2).

Lower bound is inherited S248: any q-root experiment has Walsh support on weights at most2q; averaging on cosets retains only D. Below the claimed threshold no surviving character distinguishes.

For the upper bound take a minimum separating word w, support W of size l. Partition W into floor(l/2) pairs and at most one singleton. Form the ordinal join of the inherited one-root two-module templates (H table 4161,4297,4933,5085, top Walsh coefficient +4), the one-root one-module template if l odd (41,43, coefficient −1), and all other modules unrooted (count15 regardless of bit). All templates are literal tournaments and their arcs are fixed independent of b. The resulting response F has Fourier support inside W and top coefficient

Fhat(w) = (−1)^l 4^floor(l/2) 15^(k−l).

Every proper support inside W has smaller weight. Even when it belongs to D, it evaluates equally on the chosen two cosets by minimality of w. Thus exactly the top term distinguishes:

E_a F − E_b F = 2 Fhat(w) (−1)^(w·a).

This is nonzero with exactly ceil(l/2) exceptional vertices. It works without the affine-bank hypothesis that there is only one nonzero dual word supported in W: lower-weight dual terms may survive but cancel in the DIFFERENCE.

## Complete sector identification with an exact budget threshold

For fixed q let D_q=span{w∈D:|w|≤2q}. All q-root experiments identify exactly the restriction of the syndrome character to D_q, no more and no less. Necessity is the Fourier degree bound. For sufficiency, pick a basis of D_q greedily in increasing weight, taking each new word independent of preceding words. For each basis word w use the same literal paired-template construction. Every lower-weight dual word in its support already lies in the span of previous basis words (by greedy choice). Thus its sign is known from earlier observations, and the scalar mean after subtracting those known terms recovers the remaining top sign, as the coefficient is nonzero. Ties of equal weight cannot contribute different words supported in W. This gives a nonadaptive bank of dim D_q templates, each requiring at most q exceptional vertices, with a sequential exact decoder. Not a claim that this number of templates is minimal.

In particular all cosets are identified using bounded per-experiment q iff D_q=D; the least such budget is ceil(t*/2), where t* is the least weight threshold whose low-weight dual words span D. This can greatly exceed half the minimum dual distance. At each q the observable equivalence classes are exactly the cosets of D_q^⊥ (each contains 2^(dim D−dim D_q) original sectors).

The construction may change the quotient order between experiments. It neither proves that one fixed order attains every threshold nor that all the ensemble laws are determined by these means. Arithmetic charge remains: the 15-factor in the construction is real, and no prime coverage follows.

## Exact controls

Enumerated every distinct binary dual subspace on k=1..5, counts 2,5,16,67,374 (464 total), via closure adjoining independent vectors. For each nonzero coset difference, chose a minimum separating dual word, built the product response from the literal inherited small tables, and summed over both cosets. All 2359 exact integer comparisons agree with the signed top coefficient formula (1,6,35,240,2077 respectively). The proof establishes arbitrary k; this is not a new census of the six-vertex modules.

## Archive transfer
- 07-reflections/tournaments-as-codes.md: here the code lives on literal module choices, not an arbitrary score class.
- 07-reflections/the-self-similar-object-is-the-operation-congruence-not-the-count-codex-S16.md: the actual kernel D_q^⊥ says which response quotient is legitimate.
- 01-canon/theorems/THM-4524-selfie-tournaments-loop-gauge-arc-parity-and-the-odd-mallows-sloane-partner.md: named Walsh support versus total.
- Peer 06c78c31e8a53710b9a22d829a102e9ed48b453a: substitution entropy adds only over suitable quotient components; here an ordinal join really does multiply the response polynomials.

S248's arbitrary-code observer question is answered in its physical six-vertex switch family with variable experiment quotient. Chan–Pak, LRC(14), all fixed-quotient thresholds and full response laws remain open.
