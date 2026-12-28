# Transfer 2647 — Boundary-period signed germ scheduler

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70603 (S200), 38 residual rows and the primitive-denominator deck. Transfer 2644 already explains all q<14 direct certificates via divisibility. Here we exploit the previously discarded boundary q=14 *germ*, giving an explicit strict witness even for seven rows routed to COVERING-MOMENT.

For threshold 1/N and a unit numerator a modulo N (N>=3), let Z be the speeds divisible by N, P={v: av=1 mod N}, M={v: av=-1 mod N}. At t=a/N:
- If Z is nonempty, the point is unsafe even closed.
- Otherwise it is closed-safe; if P=M=empty it is strictly safe.
- If P nonempty and M empty, every sufficiently small positive perturbation is strictly safe. If M nonempty and P empty, the direction is negative.
- If both are nonempty, neither one-sided punctured neighborhood is strictly safe.
These are exact because all other residue distances exceed 1/N by at least 1/N and local distance derivatives on P and M are respectively +v and -v. For B=max V choose epsilon=1/(4NB). In the one-sided cases, all distances stay above threshold, by the 1/N gap for nonbinding speeds and the local linearity of binding speeds. For N=3, distance to the folding cusp is 1/6, greater than B epsilon. Reflection changes the sign of the germ. No equality-only unit phase can mask an isolated contact from a one-sided one.

Thus the entire signed unit germ deck depends only on counts of signed unit classes and zero residues: inversion of a permutes the unit residue classes. For N=14 use a=1,3,5 and their reflections. X=closed-unsafe, B=both directions blocked, +=right-safe, -=left-safe, O=open. Here the exact 38-row deck, with transfer 2646 row conventions:
```
0 single swap 11->99 COVERING-MOMENT BB+
1 single swap 11->15 Q-WITNESS BB+
2 single swap 11->155 Q-WITNESS BB+
3 single swap 11->71 Q-WITNESS BB+
4 single swap 13->143 COVERING-MOMENT +BB
5 single swap 13->115 Q-WITNESS +BB
6 single swap 13->31 Q-WITNESS +BB
7 single swap 13->59 Q-WITNESS +BB
8 single swap 10->180 COVERING-MOMENT BBB
9 single swap 10->152 Q-WITNESS BBB
10 single swap 10->26 Q-WITNESS BBB
11 single swap 11->154 COVERING-MOMENT XXX
12 single swap 11->70 Q-WITNESS XXX
13 single swap 11->98 Q-WITNESS XXX
14 single swap 8->152 COVERING-MOMENT BBB
15 single swap 8->180 Q-WITNESS BBB
16 single swap 8->26 Q-WITNESS BBB
17 single swap 9->99 COVERING-MOMENT B+B
18 single swap 9->15 Q-WITNESS B+B
19 single swap 9->155 Q-WITNESS B+B
20 magnitude liar 12->96 COVERING-MOMENT BBB
21 single swap 11->123 Q-WITNESS BBB
22 single swap 11->121 COVERING-MOMENT BB+
23 single swap 11->163 Q-WITNESS BB+
24 single swap 13->156 COVERING-MOMENT +BB
25 single swap 13->100 Q-WITNESS +BB
26 single swap 12->180 COVERING-MOMENT BBB
27 single swap 13->27 Q-WITNESS BBB
28 single swap 13->117 COVERING-MOMENT +BB
29 single swap 13->61 Q-WITNESS +BB
30 single swap 13->104 COVERING-MOMENT +BB
31 single swap 13->76 Q-WITNESS +BB
32 single swap 8->56 COVERING-MOMENT XXX
33 single swap 8->140 Q-WITNESS XXX
34 single swap 8->24 COVERING-MOMENT BBB
35 single swap 8->150 Q-WITNESS BBB
36 single swap 10->70 COVERING-MOMENT XXX
37 two drop(10, 13)->add(14, 27) Q-WITNESS XXX
```
Counts BB+ 6, +BB 10, B+B 3, BBB 12, XXX 7. Every row has all three signed antipodal unit classes, so none has strict safety at q14 itself. Nevertheless 19 rows have a one-sided strict witness immediately beside q14, of which seven are COVERING-MOMENT: single swap 11->99; single swap 13->143; single swap 9->99; single swap 11->121; single swap 13->156; single swap 13->117; single swap 13->104. Use t=a/14+1/(56B) for the + symbol, with a=1,3,5 as appropriate. The remaining 8 covering rows have no such certificate (5 BBB, 3 XXX). Moreover the signed germ vector agrees within every one of the 15 coarse fibers, so even this richer local q14 diagnostic cannot read the route separation. It is a direct proof tool for those seven rows, not a route classifier. The observed split is consistent with the archive's primitive q14 mass guardrail and adds genuine directional data.

Peer connection: [Littlewood's radix descendant tree](https://app.slack.com/archives/C0CR5PHT4LR/p1798444018211799) separates count from physical cost. This q14 contact count likewise misses the direction that supplies a strict witness. 
Fresh archive lenses:
- https://github.com/eliottcassidy2000/math/commit/13d589b2d3a6ddf40963b99aa1a0c2b437ca58f2 — Escape-shape crossover and dispatch-owner audit: conditions distinguish actual proof routes.
- https://github.com/eliottcassidy2000/math/commit/3b8e5e2d6cb7b6a442e206844e689bf276be3930 — K6 mass-neutral ray: a signed weighted quantity is not raw mass.
- https://github.com/eliottcassidy2000/math/commit/e440821d72be706ea75ffcb676562f350431bb08 — Full Z/7 residue stratum localization: unit residue classes determine the local support.
