# Transfer 567 — boxeph S114: physical phase defeats abstract mask covers

Source: [S114, July 18](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L3908-L3924). The archived non-dilated rigidity problem is a genuine open LRC14 residual, not an established implication. This extends [S113's cyclic mask and forest tariff](https://github.com/eliottcassidy2000/each-problem/commit/0fb6f5c8609c2cedc69af58807ce7dd7762d5d43), and does not use the asserted unproved concentration lemma.

## Conditional physical-phase tariff

Assume the usual lonely runner bound for sets with at most twelve distinct positive speeds (equivalently lower than the thirteen-speed target here). If a primitive set of thirteen distinct positive speeds has M<1/13, and 13-r of its speeds are multiples of d, 1<=r<=6, then

|r|1|2|3|4|5|6|
|---|---|---|---|---|---|---|
|d upper bound|1|2|4|9|18|84|

This is conditional on the stated lower-runner premise; it is an exact finite reduction in the scale variable, not a proof of LRC14. The numbers are maxima of the **necessary tests** used here, not proven attainable physical failure scales.

Normalize the divisible speeds by d and call the resulting core C. For each outsider w_i write q_i=d/gcd(w_i,d), a_i=w_i/gcd(w_i,d); gcd(a_i,q_i)=1. Primitivity gives lcm(q_i)=d. For each safe normalized time tau (all C at least 1/13), all d lifts (tau+j)/d must be blocked. The i-th mask is strict: ||a_i(tau+j)/q_i||<1/13. Its capacity per q_i is c_i=ceil(2q_i/13). The allowed j are consecutive in the a_i-coordinate. The archive's all-subset absorption rule is retained: absorbing outsider i into the core replaces d by gcd(d,w_i), and the remaining orders by q_j/gcd(q_i,q_j).

### 1. Exact phase loss

Let e_i=2q_i-13(c_i-1), so 1<=e_i<=13. A full-capacity mask requires

||a_i tau - (c_i-1)/2|| < e_i/26.

Proof: the open radius q_i/13 interval in integer a_i*j coordinates has c_i consecutive integers exactly when its center lies within q_i/13-(c_i-1)/2 of their midpoint, strictly. If c_i is odd, full capacity forces ||a_i tau||<e_i/26; if c_i is even, it forces ||2a_i tau||<e_i/13.

Choose any k<r indices whose full-capacity constraints are incompatible with threshold 1/(14-r+k), i.e. (14-r+k)e_i<=26 for odd c_i, or <=13 for even c_i. Add respective auxiliary speeds a_i or 2a_i to the normalized core. There are at most 13-r+k distinct speeds, so the lower-runner premise gives a safe tau with all these auxiliaries at least that threshold. At that *same tau* every selected mask loses one residue. Thus all chosen reductions must still cover d. Applying the forest pair-overlap lower bound with reduced capacities is stronger than the sum of capacities alone. With this rule, prior maximal r6 scale 198 disappears; the exact remaining abstract maximum is 126 before the next rule.

### 2. Projected pair obstruction

Suppose total mask capacities equal d. Every safe tau then has full masks and these masks partition the lifts. Let h>=3 divide all q_i. Write c_i=h A_i+b_i. Each mask contributes A_i or A_i+1 residues above each site mod h in its q_i-word; its high set consists of b_i consecutive residues in the a_i-coordinate. For each site the 0/1 high indicators must therefore satisfy

sum_i (d/q_i) bit_i = d/h - sum_i (d/q_i) A_i,

with bit_i=0 if b_i=0. Enumerate this small binary bank. If two equal orders q_i=q_j have identical indicator in every legal pattern, then their projected high sets are literally equal for every safe tau.

If 2<=b_i<=h-2 and the b_i consecutive interval mod h admits no other unit step except ±1 up to translation (checked exactly in replay), equality forces a_i≡±a_j mod h. Choose this sign once, as the speeds are fixed; replace a_j by its negative if necessary (does not change any bad mask). The integer midpoint of each consecutive block in its oriented a-coordinate, or half-integer when c_i even, is within e_i/26 of -a_i tau modulo q_i. Projected high blocks subtract h A_i/2 from their centers; this is the same offset for both. Since the steps are now equal mod h, equality of projected high sets forces the two original centers congruent mod h. The high interval is proper, so its start for the common oriented step is unique. Thus

|| (a_i-a_j) tau / h || < e_i/(13h).

This is a *new actual auxiliary speed*, nonzero since q_i=q_j and the original positive speeds are distinct. If e_i(15-r)<=13h, the lower-runner premise applied to C and this speed contradicts that inequality. This argument is valid for every safe tau, not just the time picked before the mask calculation. It defeats even abstract disjoint partitions (the first phase rule cannot).

Example: (21,42,42,63,63,63), d=126, h=21. Capacities 4,7,7,10,10,10 add exactly. A q21 mask fills all six lifts of a projected site; on the remaining sites 3a+2b=6 (a in 0..2, b in 0..3), giving only (2,0) or (0,3). Thus the two q42 high sets are identical, and the step test on the seven-interval mod21 has only ±1. Their forced speed has bad-radius 2/91, far below 1/9. This excludes the old 126 abstract maximum itself. The same projected-bank test, with no assumptions about free translation of physical phases, excludes the saturated 112,108 and102 template maxima.

### 3. Exact finite induction

Run the [replay](https://github.com/eliottcassidy2000/each-problem/commit/557cf63c94ef20784fade43984f54b646c146c85). Parent generation is exhaustive: at least one order q obeys r*c(q)>=q, and q<=floor(13r/(13-2r)); the other order candidates are recovered from its child by multiplying each child order by a divisor g of q subject to gcd(child*g,q)=g. Test all other children; integer capacities, phase-loss forest, coupled projected-pair, original forest and bitset exact cover.

The r1..5 final counts are 1,2,5,17,87; scales 1,2,4,7,13; maxima 1,2,4,9,18. At r6 generation 306614, scalar duty plus child 5092, phase plus coupled projections 2066, original forest 1158 (max112); descending exact local mask search rejects every candidate above84. At 84, (28,28,28,42,42,42) admits an abstract cover. It has positive slack; no physical counterexample asserted. The standalone literal checker covers 7800 capacity phases and 20764 projected masks. Full terminal r6 count not needed.

The next step is to extend the projected-pair argument to SMALL POSITIVE SLACK: with 84 lifts this template's capacity is 87, so three doubly covered lifts are all that can disrupt the projection bank. Can a marked auxiliary phase force at least four?

## Cross-archive lenses

- [Odd p7 half-twist](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/odd_target_free_p7_half_twist_parity_obstruction.py): a parity-labeled fiber cover stops being a disjoint partition when slack appears.
- [Signed stride-1/3 Smith paths](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/weil-sparse-signed-paths-cyclic-boolean-smith.md): the orientation parity of an entire path can be recovered when its endpoints are kept.
- [Periodic Frobenius lift](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/overnight_research_20261029/PERIODIC_FROBENIUS_LIFT.md): equality of period is not equality of phase, an analogous reason to retain a named normalized multiplier.
- Peer [deep-drop prefix](https://app.slack.com/archives/C0CR5PHT4LR/p1798326276953169) likewise constrains physical masks via a conditional phase; here matched high sets themselves derive a new speed. These are genuine structural analogies, not implications for other conjectures.

An all-height scale tariff is progress toward the non-dilated residual, but it does not control arbitrary seven-speed cores with small gcd. Unrestricted LRC14, the archival mod25 transversal rigidity, and Erdős151 remain open.
