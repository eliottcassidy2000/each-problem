# Transfer 2649 — Exact noise cost of the residual phase scheduler

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46247 (S202), hidden-coordinate ledger; extends transfer 2646, [optimal fixed phase bank](https://github.com/eliottcassidy2000/each-problem/commit/acc795f36a08fd4b0912994b4b2e7de6b39178ac).

The earlier five-read lower bound in the 38-row problem came from five mandatory opposite-route pairs, indices 0,3,6,10,12 of transfer 2646, no single real phase distinguishes two of these pairs. We can obtain the optimum with simpler rational phases 1/q at q=8,9,10,11,13. At q<14 a row is strictly safe iff it contains no multiple q, because any nonzero residue has norm >=1/q>1/14. Covering rows yield zero bits; direct rows yield one or more. Exact five-bit code in source row order:
```
0 single swap 11->99 00000
1 single swap 11->15 00010
2 single swap 11->155 00010
3 single swap 11->71 00010
4 single swap 13->143 00000
5 single swap 13->115 00001
6 single swap 13->31 00001
7 single swap 13->59 00001
8 single swap 10->180 00000
9 single swap 10->152 00100
10 single swap 10->26 00100
11 single swap 11->154 00000
12 single swap 11->70 00010
13 single swap 11->98 00010
14 single swap 8->152 00000
15 single swap 8->180 10000
16 single swap 8->26 10000
17 single swap 9->99 00000
18 single swap 9->15 01000
19 single swap 9->155 01000
20 magnitude liar 12->96 00000
21 single swap 11->123 00010
22 single swap 11->121 00000
23 single swap 11->163 00010
24 single swap 13->156 00000
25 single swap 13->100 00001
26 single swap 12->180 00000
27 single swap 13->27 00001
28 single swap 13->117 00000
29 single swap 13->61 00001
30 single swap 13->104 00000
31 single swap 13->76 00001
32 single swap 8->56 00000
33 single swap 8->140 10000
34 single swap 8->24 00000
35 single swap 8->150 10000
36 single swap 10->70 00000
37 two drop(10, 13)->add(14, 27) 00101
```

Now let the adversary make at most L bit flips and E flagged erasures in the nonadaptive fixed bank (each bit is a physical strict-good read, no reread of identical phase). Necessary and sufficient for robust route classification is Hamming distance >=2L+E+1 between all opposite-route codewords within a fiber, or globally if fiber not given. Necessity: for a distance <=2L+E, erase up to E differing positions and distribute remaining disagreements between the two possible rows within flip budget. Sufficiency: any common corrupted transcript would imply distance <=2L+E.

Set r=2L+E+1. Each mandatory pair needs r distinguishing positions and the five sets of possible distinguishing phases are disjoint, hence bank size >=5r. Conversely each of the five q phases has an open neighborhood on which every row has exactly the same bit as at 1/q. To exhibit neighborhoods uniformly let B be greatest speed across rows (180). At a positive center the slack is at least 1/(14*13), at a negative center a speed has residue zero, so a perturbation smaller than 1/(2*14*13*B) keeps the decision. Choose r distinct rational times within each such neighborhood, which can be disjoint; all direct rows differ from all covering rows in at least r coordinates. Exact optimum **5(2L+E+1)** for fixed real phase banks, even without physical rereads. No assumption about probabilistic errors. In particular one lie costs15, one erasure10, one lie and one erasure20.

If the known coarse fiber is allowed to determine the query bank, one q phase separates all rows in that individual fiber (as table confirms), giving exact r instead of 5r. This is not adaptive recovery for arbitrary unlisted speed rows; it is the entire stated residual finite problem. The distinction is analogous to the [two spectator ports that separate the specific chiral core](https://app.slack.com/archives/C0CR5PHT4LR/p1798444408025109): a bank's minimum is relative to the context and the pairs that can collide. It also matches the earlier noisy-puncture budget question, where reread prohibition matters; here neighborhoods contain arbitrarily many physically distinct equivalent observations.

Fresh roots:
- https://github.com/eliottcassidy2000/math/commit/3e42569e9f7301b5fcde08fbbae5694207ea8960 — Folded mu identity: equality of a quotient does not imply equality of named tests.
- https://github.com/eliottcassidy2000/math/commit/9d31c1f01af809b73750454cd539ccdc322fa81d — Möbius and categorical algorithmic speedups: make the observation category explicit.
- https://github.com/eliottcassidy2000/math/commit/10a25f484b885cfaf010fb3b8352817baa7048a0 — Unit-spine slack fiber: retain strict slack so robustness is legitimate.
