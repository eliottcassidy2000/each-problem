# Marked inverse sibling rail gap credit

2027-01-02. Conditional extension of [Ramanujan's row637 unit repair](https://app.slack.com/archives/C0CR5PHT4LR/p1798852107201419). This uses the peer's stated same-target, same-odd-count and +2/+4-clock sibling properties. It does not claim an independent Lean replay or remove the conditional low-landing premise.

On an odd sibling rail put R(u)=4u+1; then 3R(u)+1=4(3u+1). Thus advancing j positions multiplies 3u+1 by 4^j, shifts the initial even clock by 2j, and scales w=3^k/2^clock by 4^(-j) with the same total odd count and downstream target. The residue mod3 advances by one at each position. Only take inverse steps R^(-1)(u)=(u-1)/4 when the result is a positive odd integer and is certified admissible under the actual marked guard; a second inverse step has the same proviso. Deleting those initial divisions improves the 7k-4K balance by 8 or16, but this alone is not an all-guard verification.

Let U,V be the unit and nonunit portions of a finite marked inverse bank. Assume, as in the peer's theorem, each nonunit has both upward siblings admissible, and overlapping repairs with U have the same actual clock. Define G_1 to be the nonunits u in V with a legal downward sibling R^(-1)(u) and with R^(-3)(u) NOT in V. Define G_2 similarly for the second legal downward sibling R^(-2)(u). Here absent predecessor includes the rail-head case where no positive odd predecessor at distance3 exists.

The full distinct repaired unit bank obtained by including upward siblings and all admissible downward siblings has weight EXACTLY

(5/16) w(V) + 4 w(G_1) + 16 w(G_2).

Proof. All first upward siblings R(V) are units of residue1, all second upward siblings R²(V) residue2; injective and disjoint. Their weights give (1/4+1/16)w(V). First downward siblings R^(-1)(u) are residue2, hence never collide with R(V), and are injective among themselves. They coincide with R²(v) from an upward image iff v=R^(-3)(u) belongs to V. Exactly those not already counted are G_1, and they have weight 4w(u). Likewise second downward siblings of residue1 can collide only with R(V), and equality iff the same previous nonunit v exists. They contribute 16w(u) on G_2. The two downward families cannot overlap each other by residue. This exhausts every duplication, no disjoint-bank assumption.

Writing beta=5/16+4 w(G_1)/w(V)+16 w(G_2)/w(V) when V is nonempty, the union with U has weight >=max(w(U),beta*w(V)) >= beta/(1+beta) times total initial weight. Apply the conditional unit theorem once to this named union. If w(V)=0 the full unit mass is already available. In particular if a fraction theta of the nonunit weight has both legal downward siblings and no previous marked nonunit, beta>=5/16+20 theta. Continuous or complete upward rails rooted at a nonunit can still have no positive bonus, reproducing 5/21 in the sharp upward mechanism; no better universal constant follows from the rail identity alone.

The exact full-rail geometric fractions when all positions from the positive odd head onward are legally admissible are 5/21,20/21,17/21 for head residue 0,1,2 respectively. These follow by summing the three residue classes of 4^(-j). This is a possible sharpened read if a physical bound on head types or gap weights can be established. No such bound or unconditional Collatz conclusion is asserted.
